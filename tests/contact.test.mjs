import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { handleContact } from '../functions/api/contact.js';
import { enquiryEmails, formatBudget } from '../functions/_lib/emails.js';

globalThis.fetch = () => { throw new Error('Live network forbidden in tests'); };
const origin = 'https://phase6-preview.strange-codes.pages.dev';
const input = (overrides = {}) => ({ name: 'Client Test', email: 'client@example.com', company: 'Example Studio', service: 'mvp', budget: '750000 NGN', currency: 'NGN', timeline: 'Flexible', message: 'A fictional project enquiry for isolated automated testing.', requestId: crypto.randomUUID(), turnstileToken: 'mock-token', _gotcha: '', ...overrides });
function database() {
  const sql = new DatabaseSync(':memory:'); sql.exec(readFileSync(new URL('../migrations/0001_contact.sql', import.meta.url), 'utf8'));
  const wrap = (query, args = []) => ({ bind: (...values) => wrap(query, values), first: async () => sql.prepare(query).get(...args) || null, run: async () => ({ meta: { changes: Number(sql.prepare(query).run(...args).changes) } }) });
  return { prepare: query => wrap(query), batch: async statements => { sql.exec('BEGIN'); try { const results = []; for (const statement of statements) results.push(await statement.run()); sql.exec('COMMIT'); return results; } catch (error) { sql.exec('ROLLBACK'); throw error; } }, close: () => sql.close() };
}
function fixture(options = {}) {
  const db = database(); const calls = [];
  const env = { CONTACT_DB: db, TURNSTILE_SECRET_KEY: 'dummy-test-secret', BREVO_API_KEY: 'dummy-test-key', BREVO_SENDER_EMAIL: 'sender@example.com', BREVO_SENDER_NAME: 'Strange Codes', ENQUIRY_RECIPIENT_EMAIL: 'allen@example.com' };
  const fetcher = async (url, init) => {
    calls.push({ url, init });
    if (url.includes('siteverify')) return Response.json({ success: true, hostname: new URL(origin).hostname, action: 'contact', ...options.verification });
    const index = calls.filter(c => c.url.includes('brevo')).length;
    if (options.send) return options.send(index, init);
    return Response.json({ messageId: `mock-${index}` }, { status: 201 });
  };
  const send = (body = input(), extraHeaders = {}) => handleContact({ env, request: new Request(origin + '/api/contact', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json', 'CF-Connecting-IP': '192.0.2.10', ...extraHeaders }, body: JSON.stringify(body) }) }, fetcher);
  return { db, env, calls, send, fetcher, emails: () => calls.filter(c => c.url.includes('brevo')).map(c => JSON.parse(c.init.body)) };
}

test('accepted enquiry sends exactly two separate messages with correct Reply-To and plaintext', async () => {
  const f = fixture(); const body = input();
  try {
    const response = await f.send(body); assert.equal(response.status, 202); assert.equal((await response.json()).status, 'accepted');
    const emails = f.emails(); assert.equal(emails.length, 2);
    assert.equal(emails[0].replyTo.email, body.email); assert.equal(emails[1].replyTo.email, f.env.ENQUIRY_RECIPIENT_EMAIL);
    assert.equal(emails[0].to[0].email, f.env.ENQUIRY_RECIPIENT_EMAIL); assert.equal(emails[1].to[0].email, body.email);
    assert.ok(emails.every(e => e.textContent && e.htmlContent.includes('width=device-width') && e.headers.IdempotencyKey));
    assert.match(emails[0].textContent, /₦750,000/);
    assert.match(emails[1].textContent, /inbox and spam\/junk folder/);
    assert.match(emails[1].htmlContent, /inbox and spam\/junk folder/);
    const verify = f.calls[0].init.body; assert.equal(verify.get('secret'), f.env.TURNSTILE_SECRET_KEY); assert.equal(verify.get('remoteip'), '192.0.2.10');
  } finally { f.db.close(); }
});

test('persistent duplicate protection covers same ID, new ID with same body, and concurrent claims', async () => {
  const f = fixture(); const body = input();
  try {
    const first = await f.send(body); assert.equal((await first.json()).status, 'accepted');
    for (const value of [body, { ...body, requestId: crypto.randomUUID() }]) assert.equal((await (await f.send(value)).json()).status, 'accepted');
    assert.equal(f.emails().length, 2);
    assert.equal((await f.send({ ...body, message: body.message + ' Changed.' })).status, 409);
    const other = input({ email: 'other@example.com' });
    const responses = await Promise.all([f.send(other), f.send(other)]);
    assert.ok(responses.every(r => r.status === 202)); assert.equal(f.emails().length, 4);
  } finally { f.db.close(); }
});

test('partial delivery is terminal and never resends internal notification', async () => {
  const f = fixture({ send: async i => i === 1 ? Response.json({ messageId: 'internal' }, { status: 201 }) : Response.json({ error: 'mock refusal' }, { status: 400 }) }); const body = input();
  try {
    const result = await (await f.send(body)).json(); assert.equal(result.status, 'partial'); assert.match(result.message, /do not resubmit/i);
    assert.equal((await (await f.send(body)).json()).status, 'partial'); assert.equal(f.emails().length, 2);
  } finally { f.db.close(); }
});

test('unknown internal outcome sends no acknowledgement and is never automatically retried', async () => {
  const f = fixture({ send: async () => { throw new Error('mock timeout'); } }); const body = input();
  try {
    assert.equal((await (await f.send(body)).json()).status, 'uncertain');
    assert.equal((await (await f.send(body)).json()).status, 'uncertain'); assert.equal(f.emails().length, 1);
  } finally { f.db.close(); }
});

test('provider rejection sends no acknowledgement; no provider details leak', async () => {
  const f = fixture({ send: async () => Response.json({ secret: 'mock-private-provider-detail' }, { status: 401 }) });
  try { const response = await f.send(); assert.equal(response.status, 502); assert.doesNotMatch(await response.text(), /mock-private|dummy-test/); assert.equal(f.emails().length, 1); } finally { f.db.close(); }
});

test('invalid fields, oversized bodies, cross-origin and honeypot fail before provider requests', async () => {
  const f = fixture();
  try {
    for (const [change, status] of [[{ email: 'bad' }, 422], [{ name: 'Bad\r\nHeader' }, 422], [{ service: 'fake' }, 422], [{ currency: 'BAD' }, 422], [{ timeline: 'fake' }, 422], [{ message: 'short' }, 422], [{ requestId: 'bad' }, 422], [{ _gotcha: 'bot' }, 400], [{ message: 'a'.repeat(33000) }, 400]]) assert.equal((await f.send(input(change))).status, status);
    assert.equal((await f.send(input(), { Origin: 'https://untrusted.example' })).status, 403);
    assert.equal((await f.send(input(), { 'Content-Type': 'text/plain' })).status, 415);
    assert.equal(f.calls.length, 0);
  } finally { f.db.close(); }
});

test('Turnstile failure, wrong hostname, wrong action and missing token send no emails', async () => {
  for (const verification of [{ success: false }, { hostname: 'untrusted.example' }, { action: 'login' }]) {
    const f = fixture({ verification });
    try { assert.equal((await f.send()).status, 422); assert.equal(f.emails().length, 0); } finally { f.db.close(); }
  }
  const f = fixture(); try { assert.equal((await f.send(input({ turnstileToken: '' }))).status, 422); assert.equal(f.calls.length, 0); } finally { f.db.close(); }
});

test('atomic IP and email rate limits survive separate requests', async () => {
  const f = fixture();
  try {
    for (let i = 0; i < 5; i++) assert.equal((await f.send(input({ email: `client${i}@example.com` }))).status, 202);
    assert.equal((await f.send(input({ email: 'sixth@example.com' }))).status, 429); assert.equal(f.emails().length, 10);
  } finally { f.db.close(); }
  const g = fixture();
  try {
    for (let i = 0; i < 3; i++) assert.equal((await g.send(input({ message: 'Different valid project description number ' + i }), { 'CF-Connecting-IP': '192.0.2.' + i })).status, 202);
    assert.equal((await g.send(input(), { 'CF-Connecting-IP': '192.0.2.99' })).status, 429); assert.equal(g.emails().length, 6);
  } finally { g.db.close(); }
});

test('missing or unavailable D1 fails closed before any email', async () => {
  const f = fixture();
  try {
    delete f.env.CONTACT_DB; assert.equal((await f.send()).status, 503);
    f.env.CONTACT_DB = { prepare() { throw new Error('mock unavailable'); } }; assert.equal((await f.send()).status, 503); assert.equal(f.emails().length, 0);
  } finally { f.db.close(); }
});

test('templates escape user HTML and format explicit currency without conversion', () => {
  const body = input({ name: '<img src=x onerror=alert(1)>', company: 'A & B', message: '<script>alert(1)</script>\nA sufficiently detailed project.' });
  const emails = enquiryEmails(body, body.requestId, 'MVP', 'allen@example.com');
  for (const email of Object.values(emails)) { assert.doesNotMatch(email.htmlContent, /<script>|<img src=x/); assert.match(email.htmlContent, /&lt;script&gt;/); assert.match(email.textContent, /<script>/); }
  assert.equal(formatBudget('USD 1500', 'NGN'), '$1,500'); assert.equal(formatBudget('Not sure yet', 'NGN'), 'Not sure yet');
});
