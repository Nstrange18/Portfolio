# Controlled Formspree test: prepared, not sent

Status: DO NOT SUBMIT until the destination is confirmed and Allen explicitly authorizes this test. This document is not imported into the application.

Endpoint found in code: `https://formspree.io/f/xpqqaaek` (public form identifier, not a credential). Public contact email shown by the portfolio: `nwubachukwuemelie@gmail.com`. The frontend does not establish that this is the configured notification recipient.

## Fictional enquiry

- Full name: Portfolio QA Test
- Email: qa@example.com (reserved example address; cannot confirm a reply path)
- Company: Fictional Cedar Studio
- Required service: Business websites & landing pages
- Estimated budget: Not sure yet
- Preferred timeline: Exploring options
- Project description: [AUTHORIZED DELIVERY TEST - FICTIONAL PROJECT] This is a controlled Strange Codes portfolio enquiry test for a fictional three-page workshop website. No paid work or quotation is requested. Please confirm receipt to Allen through the agreed review channel, including whether it arrived in Inbox or Spam. Do not reply to qa@example.com.

## Before authorization

1. The account owner confirms this form ID in their Formspree dashboard.
2. Confirm the workflow notification recipient, linked-email verified state and any workflow overrides.
3. Check allowed domains, remaining quota, spam/CAPTCHA configuration and whether AJAX requires a challenge for this form. Do not enable a paid feature as part of this check.
4. Allen confirms the destination and explicitly authorizes one labelled test. If a working reply path is needed, agree a real sender address separately rather than using the reserved example address.

## Receipt evidence after an authorized test

Check the Formspree submission record and the intended recipient's inbox/spam. Record receipt time and acceptance status without publishing message content or account secrets. A browser HTTP success alone does not verify inbox delivery. No test has been submitted in Phase 5.

## Provider references

Basic AJAX forms and the standard honeypot are documented for all plans. A paid subscription is not inherently required for this simple form; the actual account's plan, quota and configuration remain unverified.

- [AJAX submissions](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/)
- [Honeypot filtering](https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering/)
- [Changing / verifying notification destinations](https://help.formspree.io/articles/form-and-project-settings/changing-a-form-email-address/)
- [Current plans and limits](https://formspree.io/plans/)

Client-side validation, loading/error feedback, timeout/duplicate handling and the local honeypot are regression-tested with mocks. This does not prove provider-side spam filtering or email delivery. Inspect provider settings before claiming either.

## Read-only endpoint observation (19 December 2026)

A Windows HTTPS GET reached this endpoint and returned 405 Method Not Allowed, consistent with a submission endpoint. This confirms reachability only: it does not establish that the form ID is active, belongs to Allen, routes to the intended verified recipient or will accept a POST. Python's bundled TLS trust path reported an expired certificate; verification was not bypassed. Windows completed its TLS check, so this is recorded as a runtime-specific check limitation rather than a claim that the provider's public certificate is broken. The web browsing tool could not inspect the endpoint.

Recipient verification, workflow overrides, allowed domains, account quota and provider-side spam/challenge settings remain unverified without authenticated account access. The app's direct email link is not evidence of the configured recipient. No real POST was made, and no paid subscription was created or changed.
