# Contact service operations

The active provider is Brevo through `/api/contact`. Secrets are server-only Pages bindings. `VITE_TURNSTILE_SITE_KEY` is intentionally public; Vite builds use it with Allen's approved public key as the local-development fallback. No real email is sent by automated tests.

## Bindings

- BREVO_API_KEY: encrypted secret.
- TURNSTILE_SECRET_KEY: encrypted secret.
- BREVO_SENDER_EMAIL, BREVO_SENDER_NAME, ENQUIRY_RECIPIENT_EMAIL: server configuration.
- CONTACT_DB: D1 binding, with separate preview/production databases and `migrations/0001_contact.sql` applied before enabling submissions.

Turnstile must allow the preview and final production hostnames. Server verification checks both the exact incoming hostname and action `contact`. Requests must be same-origin JSON, have valid bounded inputs and pass the honeypot. IP limits are five attempts per fixed 15-minute window; verified email limits are three distinct enquiries per window. Boundary bursts are possible with fixed windows. Missing database/security/provider bindings fail closed.

The async client SDK is rendered directly after script load; `turnstile.ready()` rejects async/defer scripts and must not be used on this path. The frontend-only Vite server does not host Pages Functions: live email acceptance must be tested on the Cloudflare preview, not localhost. Local widget display also depends on Turnstile's configured hostname allowlist. Do not disable server verification to make local tests pass.

D1 stores keyed fingerprints, UUID references, status and expiry, never raw IPs, email addresses or enquiry bodies. Duplicate records last 24 hours; rate-limit rows expire within 30 minutes. Expired records are removed on subsequent valid submissions, so physical deletion can occur later during inactivity. Provider-side email retention is managed separately in Brevo and the recipient mailboxes.

## Delivery states

The internal notification is sent first. Brevo acceptance requires a successful response with `messageId`; it does not prove inbox receipt. Only then is the client acknowledgement attempted. Both messages carry separate provider idempotency keys and plain-text alternatives. The visitor is Reply-To on the internal message; Allen's configured recipient email is Reply-To on the acknowledgement.

`accepted`: both accepted by provider. `partial`: internal accepted, acknowledgement not confirmed. `processing`: a prior request owns the atomic D1 claim. `uncertain`: provider/network outcome unknown. `rejected`: provider definitively rejected the internal message. Partial/processing/uncertain states tell the visitor not to resubmit. No automatic provider retry or fallback occurs; ambiguous work stays protected by the stored claim. For support, match the reference against provider logs and D1 status before any manual resend. Never clear claims merely to make a visitor retry an uncertain send.

## Manual preview acceptance

Allen submits one clearly fictional controlled enquiry from the updated preview after deployment verification. Confirm the internal message arrives at the intended Gmail address and the acknowledgement arrives at the entered client address; inspect Inbox and Spam, desktop/mobile rendering, summary, Reply-To and reference. Record provider acceptance separately from confirmed inbox receipt. Automated tests mock both Siteverify and Brevo and must not trigger live messages. Production release remains gated on this manual confirmation and outstanding CV/assets/credentials.

## Manual Formspree rollback

Previous endpoint: `https://formspree.io/f/xpqqaaek`. It is retained here as an operator reference, not an active fallback. Before rollback, verify ownership, recipient, quota and spam/domain settings. Revert the contact frontend to the Formspree implementation at checkpoint `f774f12`, including its matching privacy notice and CSP `connect-src` allowance, in a new reviewed commit. Test with mocks before deployment. Do not send the same enquiry to both providers, replay stored enquiries or automatically retry uncertain Brevo submissions through Formspree. Keep the D1 records for duplicate/support investigation until their retention period ends.

Vercel currently remains the previous deployment. A future Vercel deployment of this Pages-Function frontend would need a corresponding server endpoint; do not push the new integration to Vercel production without an explicit compatibility plan.
