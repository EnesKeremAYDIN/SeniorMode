---
id: "passkeys-and-phishing-resistant-authentication"
title: "Passkeys and phishing-resistant authentication"
category: "security"
summary: "Choose authentication methods that bind proof to the intended service when code-entry phishing is in scope."
discoveryDecision: 0
discoveryAppliesWhen: "An account needs protection against credential phishing."
discoveryCaveat: "Skipping origin or challenge validation can undermine authentication."
aliases: ["passkeys", "WebAuthn", "FIDO2", "phishing-resistant login", "security key sign-in", "passkey sign in", "passkey ile giriş", "oltalamaya dayanıklı kimlik doğrulama"]
decisions: [{"when":"An account needs protection against credential phishing","use":"Offer WebAuthn passkeys or security keys with relying-party validation and an explicit recovery path.","tradeoff":"The browser and authenticator handle more of the protocol, but supported devices and recovery options need product planning."},{"when":"A passkey is enrolled or used","use":"Validate the server challenge, origin, relying-party ID, credential ownership, and required user-presence or verification flags with a maintained WebAuthn implementation.","tradeoff":"Protocol validation is less flexible than accepting a shared code, but prevents trusting an assertion for a different service or request."}]
checks: ["Reject an assertion with a stale or reused challenge, unexpected origin, or wrong relying-party ID.","Test registration and sign-in with supported platform and roaming authenticators and the required user-verification policy.","Verify each credential maps to the correct account and revocation prevents later sign-in.","Exercise account recovery separately so it does not silently downgrade a phishing-resistant account to a weaker factor."]
sources: [{"title":"W3C Web Authentication: An API for accessing Public Key Credentials, Level 3","url":"https://www.w3.org/TR/webauthn-3/"},{"title":"NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management","url":"https://pages.nist.gov/800-63-4/sp800-63b.html"}]
related: ["totp-enrollment-and-verification", "mfa-recovery-and-factor-lifecycle", "step-up-authentication-and-session-assurance"]
---

<!-- Generated record title. -->
# Passkeys and phishing-resistant authentication

## Scenario

A service wants stronger sign-in for accounts that approve payments or hold private documents. A lookalike site should not be able to collect a passkey response that can be replayed against the real service.

## Failure modes

Treating a passkey as a password string, accepting a client-provided account identity without checking the credential, or skipping origin and challenge validation can undermine authentication. Adding a strong sign-in while leaving a weaker recovery route may preserve the attacker's easiest path.

## Explain it simply

A passkey proves possession of a private key without sending that key to the website. The browser and authenticator bind the proof to the intended site; the service still needs to validate the response and protect the recovery route.

## Implementation guidance

Use a maintained WebAuthn implementation. During registration, issue a fresh challenge and validate the returned origin, relying-party ID, challenge, credential data, and required user-verification flags before associating the credential with the authenticated account. During sign-in, verify the challenge is fresh and one-time, validate the relying-party and origin, find the credential from trusted server-side state, and enforce the product's user-presence and user-verification policy. Never trust a credential ID or account ID supplied by the browser without server-side checks.

Store public-key credential material and lifecycle metadata, not the authenticator's private key. Support multiple credentials where useful, clear revocation and replacement, and account recovery that meets the same risk policy. Explain device synchronization and recovery limits honestly; do not claim phishing resistance if the actual fallback can be phished just as easily.

## Worked example

The server creates a random challenge for the signed-in account. The browser returns an assertion after the user confirms with their authenticator. The server checks the challenge, origin, relying-party ID, signature, credential ownership, and required verification flags, then consumes the challenge before establishing the session.

## Verification details

Use protocol test vectors or a maintained library's conformance suite where available. Test wrong origins, relying-party IDs, challenges, signatures, credential owners, user-verification flags, revoked credentials, and recovery paths. Exercise supported browsers and authenticators without logging assertions or sensitive credential metadata.

<!-- Generated record details. Edit the YAML above and run npm run catalog. -->

## Decision rules

- **An account needs protection against credential phishing** Offer WebAuthn passkeys or security keys with relying-party validation and an explicit recovery path. The browser and authenticator handle more of the protocol, but supported devices and recovery options need product planning.
- **A passkey is enrolled or used** Validate the server challenge, origin, relying-party ID, credential ownership, and required user-presence or verification flags with a maintained WebAuthn implementation. Protocol validation is less flexible than accepting a shared code, but prevents trusting an assertion for a different service or request.

## Verification

- Reject an assertion with a stale or reused challenge, unexpected origin, or wrong relying-party ID.
- Test registration and sign-in with supported platform and roaming authenticators and the required user-verification policy.
- Verify each credential maps to the correct account and revocation prevents later sign-in.
- Exercise account recovery separately so it does not silently downgrade a phishing-resistant account to a weaker factor.

## Sources

- [W3C Web Authentication: An API for accessing Public Key Credentials, Level 3](https://www.w3.org/TR/webauthn-3/)
- [NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management](https://pages.nist.gov/800-63-4/sp800-63b.html)

## Related decisions

- [TOTP enrollment and verification](totp-enrollment-and-verification.md)
- [MFA recovery and factor lifecycle](mfa-recovery-and-factor-lifecycle.md)
- [Step-up authentication and session assurance](step-up-authentication-and-session-assurance.md)

<!-- End generated record details. -->
