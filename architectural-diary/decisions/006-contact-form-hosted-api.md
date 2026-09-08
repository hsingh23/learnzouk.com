# ADR 006 — Contact form on a hosted forms API (no backend)

- Date: 2024-12-05
- Commits: 377db22 (wire-up; original scaffold pre-dated it in Phase 1)
- Status: Accepted

## Context

The site needs to receive booking inquiries but has no server. Building one
for a static marketing site is disproportionate.

## Decision

POST the contact form as JSON to a hosted form-backend endpoint
(`https://celerity-forms.web.app/api/formEntries/contact-91d937` — endpoint
ID is public by design). UX pattern: controlled inputs with `required`,
optimistically clear the form on submit (stash values in a ref), restore the
values and show an error state (red border/message) on failure, show a
success message on 2xx.

## Consequences

- Working inbound inquiries with zero infrastructure.
- The endpoint ID is public in the bundle and could be spammed; accepted risk
  for a static site.
- No spam protection (no captcha/honeypot) — a future hardening candidate.
- TidyCal scheduling embeds were stubbed (commented) on the same page as a
  possible alternative/extension; currently the form is the active channel.
