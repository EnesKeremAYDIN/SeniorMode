---
id: "totp-enrollment-and-verification"
title: "TOTP enrollment and verification"
category: "security"
summary: "Bind authenticator apps safely and verify time-based codes without accepting easy guessing or replay."
discoveryDecision: 0
discoveryAppliesWhen: "A product accepts manually entered codes from an authenticator app."
discoveryCaveat: "Activating a factor before the person proves they scanned the right secret can lock out the account."
aliases: ["TOTP", "time-based one-time password", "authenticator app code", "authenticator app codes", "Google Authenticator setup", "MFA code", "2FA code", "TOTP kurulumu", "authenticator kodu", "tek kullanımlık kod doğrulama"]
decisions: [{"when":"A product accepts manually entered codes from an authenticator app","use":"Use a vetted RFC 6238 implementation, define a narrow documented time-drift window, and rate-limit failed attempts.","tradeoff":"Clock tolerance improves usability but expands the period in which a stolen code may work; manual codes can be relayed by phishing."},{"when":"A user is binding a new authenticator","use":"Generate a unique secret with a cryptographic random source, protect it as recoverable key material, and activate the factor only after a valid enrollment code.","tradeoff":"The verifier must retain access to the shared secret, so storage and key access need stronger controls than a one-way password hash."}]
checks: ["Run the RFC 6238 test vectors for every supported hash and digit configuration.","Inject time and test valid step boundaries, the documented drift window and a code outside that window.","Verify enrollment stays pending until a valid code is checked and that secrets never appear in logs or errors.","Submit the same accepted time-step code twice, including concurrently, and verify it succeeds only once.","Exceed the failed-code limit and verify further attempts are delayed or denied without disabling unrelated users."]
sources: [{"title":"RFC 6238: TOTP: Time-Based One-Time Password Algorithm","url":"https://www.rfc-editor.org/rfc/rfc6238.html"},{"title":"NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management","url":"https://pages.nist.gov/800-63-4/sp800-63b.html"}]
related: ["cryptographic-randomness", "secret-lifecycle", "mfa-recovery-and-factor-lifecycle", "passkeys-and-phishing-resistant-authentication"]
---

<!-- Generated record title. -->
# TOTP enrollment and verification

## Scenario

A team adds authenticator-app codes to an existing password login. A person should not be locked out by an unverified setup, while an attacker should not be able to guess or replay short numeric codes.

## Failure modes

Activating a factor before the person proves they scanned the right secret can lock out the account. A wide time window, unlimited attempts, or accepting one valid code repeatedly makes guessing and replay easier. Logging a provisioning secret exposes a credential that cannot be replaced by changing a password.

## Explain it simply

Treat setup as a pending step: show the authenticator secret through a protected session, ask for a code to confirm it, and only then enable it. During login, allow only a small documented clock-drift window and limit failed attempts.

## Implementation guidance

Use a maintained implementation of RFC 6238 rather than writing the HMAC, truncation, encoding, or time-step logic by hand. Generate a distinct secret for each authenticator with the platform cryptographic random generator. The verifier needs the secret to reproduce candidate codes, so store it as protected recoverable key material with least-privilege access; do not treat it like a password that can be checked from a one-way hash. Expose setup material only inside an authenticated enrollment flow and keep it out of logs, analytics, URLs, screenshots, and error reports.

Keep a new factor pending until the user proves control with a valid code. Make the accepted clock-drift window an explicit policy based on expected device drift and entry delay. Track the matched time step and accept that OTP only once; make the state update atomic so concurrent requests cannot both consume it. Rate-limit failures at the account and authenticator boundary while avoiding lockout rules that let an attacker deny service to the account owner. TOTP is manually entered and is not phishing-resistant; evaluate passkeys or another phishing-resistant option when the threat model requires it.

## Worked example

The user scans a QR code, enters the current six-digit code, and sees “Authenticator added” only after verification succeeds. If the code is outside the documented time window, the factor remains pending and the user can retry within the attempt limit. A second request submitting the already accepted code is rejected, including when both requests race.

## Verification details

Use the RFC 6238 published test vectors with a controllable clock. Test each supported HMAC configuration, time-step boundaries, drift tolerance, malformed input, enrollment cancellation, repeated codes, concurrent verification, rate limits, and secret redaction. These tests verify behavior and interoperability; they do not prove the underlying cryptographic library is secure.

<!-- Generated record details. Edit the YAML above and run npm run catalog. -->

## Decision rules

- **A product accepts manually entered codes from an authenticator app** Use a vetted RFC 6238 implementation, define a narrow documented time-drift window, and rate-limit failed attempts. Clock tolerance improves usability but expands the period in which a stolen code may work; manual codes can be relayed by phishing.
- **A user is binding a new authenticator** Generate a unique secret with a cryptographic random source, protect it as recoverable key material, and activate the factor only after a valid enrollment code. The verifier must retain access to the shared secret, so storage and key access need stronger controls than a one-way password hash.

## Verification

- Run the RFC 6238 test vectors for every supported hash and digit configuration.
- Inject time and test valid step boundaries, the documented drift window and a code outside that window.
- Verify enrollment stays pending until a valid code is checked and that secrets never appear in logs or errors.
- Submit the same accepted time-step code twice, including concurrently, and verify it succeeds only once.
- Exceed the failed-code limit and verify further attempts are delayed or denied without disabling unrelated users.

## Sources

- [RFC 6238: TOTP: Time-Based One-Time Password Algorithm](https://www.rfc-editor.org/rfc/rfc6238.html)
- [NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management](https://pages.nist.gov/800-63-4/sp800-63b.html)

## Related decisions

- [Random sources for tokens and product choices](cryptographic-randomness.md)
- [Secret storage, rotation and observability](secret-lifecycle.md)
- [MFA recovery and factor lifecycle](mfa-recovery-and-factor-lifecycle.md)
- [Passkeys and phishing-resistant authentication](passkeys-and-phishing-resistant-authentication.md)

<!-- End generated record details. -->
