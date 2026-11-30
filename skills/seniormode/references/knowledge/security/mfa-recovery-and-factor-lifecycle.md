---
id: "mfa-recovery-and-factor-lifecycle"
title: "MFA recovery and factor lifecycle"
category: "security"
summary: "Keep lost-factor recovery, replacement, and removal from becoming a weaker route into an account."
discoveryDecision: 0
discoveryAppliesWhen: "A user may lose or replace an enrolled factor."
discoveryCaveat: "Weak recovery verification can turn a lost-factor workflow into an account-takeover path."
aliases: ["lost phone MFA recovery", "2FA backup codes", "replace authenticator", "remove MFA", "account recovery after phone loss", "kayıp telefon iki adımlı doğrulama", "telefonumu kaybettim", "kayıp telefonla hesap kurtarma", "yedek kodlar", "MFA kurtarma"]
decisions: [{"when":"A user may lose or replace an enrolled factor","use":"Define enrollment, verification, recovery, replacement, and removal as separate authenticated state transitions with explicit notifications.","tradeoff":"More lifecycle states need careful implementation, but avoid treating recovery as an informal password reset."},{"when":"A service offers backup codes","use":"Generate high-entropy single-use codes, show them once, store only a verifier, and consume each code atomically.","tradeoff":"Codes give access when a device is unavailable, so users must store them safely and the service must limit guessing."}]
checks: ["Test each factor state transition and reject removal or replacement without the required proof.","Use a backup code once, retry it, and submit it concurrently; only one request may succeed.","Verify recovery attempts are rate-limited and recovery, factor removal, and new enrollment produce appropriate notifications.","Check support-assisted recovery against the documented identity-proofing policy and audit access without logging secrets."]
sources: [{"title":"NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management","url":"https://pages.nist.gov/800-63-4/sp800-63b.html"},{"title":"OWASP Multifactor Authentication Cheat Sheet","url":"https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html"}]
related: ["totp-enrollment-and-verification", "secret-lifecycle", "authorization-object-scope", "step-up-authentication-and-session-assurance"]
---

<!-- Generated record title. -->
# MFA recovery and factor lifecycle

## Scenario

A person loses the phone holding their authenticator and needs access to payroll. The recovery path must help the legitimate account owner without becoming an easier way to take over the account.

## Failure modes

Emailing a reusable bypass link, accepting an unverified phone number, or letting support remove factors on request can turn a lost-device workflow into an account-takeover path. A backup code that can be reused or guessed weakens the second factor it was meant to protect.

## Explain it simply

Plan for the whole life of a factor: adding it, proving it works, using it, recovering when it is unavailable, replacing it, and removing it. Each route needs its own proof, limits, and confirmation.

## Implementation guidance

Model factors with explicit states such as pending, active, revoked, and replaced. Require the appropriate current proof before a self-service change; step up authentication for sensitive changes where the threat model calls for it. Generate backup codes from a cryptographic random source, display them once, store a one-way verifier, and mark each used code consumed in the same atomic operation that accepts it. Apply attempt limits without allowing one user's retries to disable unrelated accounts.

Send a notice through a previously verified channel after recovery, factor enrollment, replacement, or removal. Provide a way to report an unexpected change. Define a documented support-assisted recovery process with identity checks and audit trails; do not let a support ticket or possession of public profile information substitute for proof. Keep credentials and backup codes out of logs, analytics, URLs, and support notes.

## Worked example

During enrollment, a user saves one-time backup codes. Months later the phone is lost. They prove account control with an unused backup code, register a new authenticator, verify it, and revoke the lost factor. The old code cannot be reused, and notices identify the recovery and factor change.

## Verification details

Exercise the state machine, expired and invalid recovery attempts, one-time code races, notifications, support escalation, and factor revocation. Test the user-visible flows with synthetic accounts and ensure error messages do not reveal whether a particular factor or account exists.

<!-- Generated record details. Edit the YAML above and run npm run catalog. -->

## Decision rules

- **A user may lose or replace an enrolled factor** Define enrollment, verification, recovery, replacement, and removal as separate authenticated state transitions with explicit notifications. More lifecycle states need careful implementation, but avoid treating recovery as an informal password reset.
- **A service offers backup codes** Generate high-entropy single-use codes, show them once, store only a verifier, and consume each code atomically. Codes give access when a device is unavailable, so users must store them safely and the service must limit guessing.

## Verification

- Test each factor state transition and reject removal or replacement without the required proof.
- Use a backup code once, retry it, and submit it concurrently; only one request may succeed.
- Verify recovery attempts are rate-limited and recovery, factor removal, and new enrollment produce appropriate notifications.
- Check support-assisted recovery against the documented identity-proofing policy and audit access without logging secrets.

## Sources

- [NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management](https://pages.nist.gov/800-63-4/sp800-63b.html)
- [OWASP Multifactor Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)

## Related decisions

- [TOTP enrollment and verification](totp-enrollment-and-verification.md)
- [Secret storage, rotation and observability](secret-lifecycle.md)
- [Object-level authorization and tenancy](authorization-object-scope.md)
- [Step-up authentication and session assurance](step-up-authentication-and-session-assurance.md)

<!-- End generated record details. -->
