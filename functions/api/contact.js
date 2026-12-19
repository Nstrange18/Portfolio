import { services, timelines } from '../../src/data/services.js';
import { enquiryEmails } from '../_lib/emails.js';

const TTL = 86400;
const json = (status, body, headers = {}) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'strict-origin-when-cross-origin', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'", ...headers } });
const reply = (state, reference) => {
  const messages = {
    accepted: 'Your enquiry was accepted by the email service. Thank you for sharing your idea.',
    partial: 'Your enquiry was accepted for Allen, but your acknowledgement email could not be confirmed. Please do not resubmit; you can follow up by email.',
    processing: 'This enquiry is already being processed. Please do not resubmit. Keep your reference and contact Allen by email if you need to follow up.',
    uncertain: 'Delivery could not be confirmed. Please do not resubmit; contact Allen by email with this reference.',
    rejected: 'The email service could not accept your enquiry. Please contact Allen directly by email with this reference.',
  };
  return json(state === 'rejected' ? 502 : 202, { status: state, reference, message: messages[state] });
};

export function validateInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return { errors: { form: 'Invalid request.' } };
  const lengths = { name: [2, 120], email: [3, 254], company: [0, 160], budget: [2, 100], message: [20, 5000] };
  const data = {}; const errors = {};
  for (const [key, [min, max]] of Object.entries(lengths)) {
    data[key] = typeof input[key] === 'string' ? input[key].trim() : '';
    const invalidControl = [...data[key]].some(char => { const code = char.charCodeAt(0); return (code < 32 && ![9, 10, 13].includes(code)) || code === 127; });
    if ((key !== 'company' && typeof input[key] !== 'string') || data[key].length < min || data[key].length > max || invalidControl) errors[key] = `Enter a valid ${key} (${min}–${max} characters).`;
  }
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(data.email)) errors.email = 'Enter a valid email address.';
  if (/[\r\n]/.test(data.name + data.email + data.company + data.budget)) errors.form = 'Single-line fields cannot contain line breaks.';
  data.service = input.service;
  data.timeline = input.timeline;
  data.currency = input.currency;
  if (![...services.map(s => s.id), 'career-other'].includes(data.service)) errors.service = 'Choose a valid service.';
  if (!timelines.includes(data.timeline)) errors.timeline = 'Choose a valid timeline.';
  if (!['NGN', 'USD'].includes(data.currency)) errors.currency = 'Choose NGN or USD.';
  if (typeof input.requestId !== 'string' || !/^[a-f\d]{8}(?:-[a-f\d]{4}){3}-[a-f\d]{12}$/i.test(input.requestId)) errors.form = 'Invalid enquiry reference. Reload the page.';
  return { data, errors };
}

async function readBody(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('body');
  const chunks = []; let size = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    size += value.length; if (size > 32768) { await reader.cancel(); throw new Error('size'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder().decode(bytes));
}

async function digest(secret, value) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value)))].map(v => v.toString(16).padStart(2, '0')).join('');
}

async function limited(db, key, maximum, now) {
  const row = await db.prepare('INSERT INTO contact_limits (key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = count + 1 WHERE count < ? RETURNING count').bind(key, now + 1800, maximum).first();
  return !row;
}

async function sendEmail(env, payload, to, id, kind, fetcher) {
  try {
    const response = await fetcher('https://api.brevo.com/v3/smtp/email', {
      method: 'POST', headers: { 'api-key': env.BREVO_API_KEY, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ sender: { email: env.BREVO_SENDER_EMAIL, name: env.BREVO_SENDER_NAME }, to, ...payload, headers: { IdempotencyKey: `${id}-${kind}` } }),
      signal: AbortSignal.timeout(8000),
    });
    // A response without the provider's acceptance identifier is uncertain.
    if (response.ok) { const body = await response.json(); return body.messageId ? 'accepted' : 'uncertain'; }
    return response.status >= 500 || response.status === 408 ? 'uncertain' : 'rejected';
  } catch { return 'uncertain'; }
}

export async function handleContact({ request, env }, fetcher = fetch) {
  if (request.method !== 'POST') return json(405, { message: 'Method not allowed.' }, { Allow: 'POST' });
  const url = new URL(request.url);
  if (request.headers.get('Origin') !== url.origin || request.headers.get('Sec-Fetch-Site') === 'cross-site') return json(403, { message: 'Submit from this website.' });
  if (!request.headers.get('Content-Type')?.startsWith('application/json')) return json(415, { message: 'Use JSON.' });
  if (!['BREVO_API_KEY', 'BREVO_SENDER_EMAIL', 'BREVO_SENDER_NAME', 'ENQUIRY_RECIPIENT_EMAIL', 'TURNSTILE_SECRET_KEY', 'CONTACT_DB'].every(key => env[key])) return json(503, { message: 'The enquiry service is unavailable. Please email Allen directly.' });
  let input;
  try { input = await readBody(request); } catch { return json(400, { message: 'Invalid or oversized request.' }); }
  const { data, errors } = validateInput(input);
  if (Object.keys(errors).length) return json(422, { message: 'Check the highlighted fields.', errors });
  if (input._gotcha) return json(400, { message: 'The enquiry could not be submitted. Please email Allen directly.' });
  const now = Math.floor(Date.now() / 1000);
  const db = env.CONTACT_DB.withSession ? env.CONTACT_DB.withSession('first-primary') : env.CONTACT_DB;
  let claimed = false;
  try {
    const fingerprint = await digest(env.TURNSTILE_SECRET_KEY, JSON.stringify(data));
    const find = () => db.prepare('SELECT id, fingerprint, status FROM contact_submissions WHERE expires_at > ? AND (id = ? OR fingerprint = ?) LIMIT 1').bind(now, input.requestId, fingerprint).first();
    const existing = await find();
    if (existing) return existing.fingerprint === fingerprint ? reply(existing.status, existing.id) : json(409, { message: 'This reference belongs to a different enquiry. Please email Allen directly.' });
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const window = Math.floor(now / 900);
    if (await limited(db, await digest(env.TURNSTILE_SECRET_KEY, `ip:${ip}:${window}`), 5, now)) return json(429, { message: 'Too many attempts. Please wait 15 minutes or email Allen directly.' }, { 'Retry-After': '900' });
    if (typeof input.turnstileToken !== 'string' || !input.turnstileToken || input.turnstileToken.length > 2048) return json(422, { message: 'Complete the security check.', errors: { turnstile: 'Complete the security check.' } });
    let verification;
    try {
      const response = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: input.turnstileToken, remoteip: ip, idempotency_key: input.requestId }), signal: AbortSignal.timeout(6000) });
      if (!response.ok) throw new Error('verification');
      verification = await response.json();
    } catch { return json(503, { message: 'Security verification is unavailable. No email was sent. Please try again later or email Allen directly.' }); }
    if (!verification.success || verification.hostname !== url.hostname || verification.action !== 'contact') return json(422, { message: 'Security verification failed. Please complete a new check.', errors: { turnstile: 'Complete a new security check.' } });
    if (await limited(db, await digest(env.TURNSTILE_SECRET_KEY, `email:${data.email.toLowerCase()}:${window}`), 3, now)) return json(429, { message: 'Too many enquiries for this address. Please wait 15 minutes or email Allen directly.' }, { 'Retry-After': '900' });
    await db.batch([db.prepare('DELETE FROM contact_submissions WHERE expires_at <= ?').bind(now), db.prepare('DELETE FROM contact_limits WHERE expires_at <= ?').bind(now)]);
    const claim = await db.prepare('INSERT INTO contact_submissions (id, fingerprint, status, expires_at) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING').bind(input.requestId, fingerprint, 'processing', now + TTL).run();
    if (!claim.meta.changes) { const prior = await find(); return prior?.fingerprint === fingerprint ? reply(prior.status, prior.id) : json(409, { message: 'Enquiry reference conflict. Please email Allen directly.' }); }
    claimed = true;
    const service = services.find(s => s.id === data.service)?.title || 'Career or other enquiry';
    const templates = enquiryEmails(data, input.requestId, service, env.ENQUIRY_RECIPIENT_EMAIL);
    const internal = await sendEmail(env, templates.internal, [{ email: env.ENQUIRY_RECIPIENT_EMAIL, name: 'Allen Nwuba' }], input.requestId, 'internal', fetcher);
    let state = internal;
    if (internal === 'accepted') {
      // Persist internal acceptance before attempting the acknowledgement.
      await db.prepare('UPDATE contact_submissions SET status = ? WHERE id = ?').bind('partial', input.requestId).run();
      const acknowledgement = await sendEmail(env, templates.acknowledgement, [{ email: data.email, name: data.name }], input.requestId, 'ack', fetcher);
      state = acknowledgement === 'accepted' ? 'accepted' : 'partial';
    }
    await db.prepare('UPDATE contact_submissions SET status = ? WHERE id = ?').bind(state, input.requestId).run();
    return reply(state, input.requestId);
  } catch {
    // Never expose provider responses, personal details or secrets in errors/logs.
    return claimed ? reply('uncertain', input.requestId) : json(503, { message: 'The enquiry service is unavailable. No email was sent. Please email Allen directly.' });
  }
}

export const onRequest = context => handleContact(context);
