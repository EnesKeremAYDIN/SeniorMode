---
id: "step-up-authentication-and-session-assurance"
title: "Step-up authentication and session assurance"
category: "security"
summary: "Require fresh, suitable authentication before sensitive actions without treating an old login as current proof."
discoveryDecision: 0
discoveryAppliesWhen: "A logged-in user starts a high-impact action."
discoveryCaveat: "Treating any active session as fresh proof ignores how long ago and how strongly the person authenticated."
aliases: ["step-up authentication", "reauthenticate before payment", "fresh authentication for sensitive action", "session assurance", "recent login", "ek doğrulama", "hassas işlemde yeniden doğrulama", "oturum güven seviyesi"]
decisions: [{"when":"A logged-in user starts a high-impact action","use":"Define the action's assurance requirement and require fresh, suitable proof before performing it.","tradeoff":"Extra proof can interrupt a flow, so apply it to risk-sensitive actions and make the reason clear."},{"when":"A service tracks authentication recency or strength","use":"Record verified authentication events server-side and evaluate their age and method at the protected action boundary.","tradeoff":"Assurance metadata adds session policy and expiry cases, but avoids trusting client claims or an old login alone."}]
checks: ["Verify a stale or insufficient authentication event cannot authorize the sensitive action.","Test step-up success, cancellation, expiry, and retry without performing the action twice.","Confirm authorization is rechecked at execution time and a changed account or target cannot reuse prior proof.","Ensure the session's assurance state is server-controlled and changes after factor removal, recovery, or reauthentication."]
sources: [{"title":"RFC 9470: OAuth 2.0 Step-Up Authentication Challenge Protocol","url":"https://www.rfc-editor.org/rfc/rfc9470.html"},{"title":"NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management","url":"https://pages.nist.gov/800-63-4/sp800-63b.html"}]
related: ["mfa-recovery-and-factor-lifecycle", "passkeys-and-phishing-resistant-authentication", "authorization-object-scope", "secret-lifecycle"]
---

<!-- Generated record title. -->
# Step-up authentication and session assurance

## Scenario

A person has been signed in for an hour and now wants to change the payout account. The service must decide whether that existing session is recent and strong enough for this action, then recheck that the person may change this particular account.

## Failure modes

Treating any active session as fresh proof ignores how long ago and how strongly the person authenticated. Trusting a client-provided `recentlyVerified` flag lets callers claim assurance they never obtained. Skipping authorization after step-up can still expose another account's settings.

## Explain it simply

Being signed in proves something happened earlier. For a sensitive change, ask whether the session's verified proof is recent and appropriate, confirm it again if needed, and still check access to the exact account being changed.

## Implementation guidance

Classify protected actions by impact and define the acceptable authentication methods and recency for each. Record successful authentication time and method in trusted server-side session state. At the action boundary, check that the session is active, the proof meets policy, and the user is authorized for the exact resource. If proof is stale or insufficient, pause the action and request another approved factor; bind the challenge to the session and intended transaction where supported.

After step-up succeeds, re-evaluate authorization and validate the submitted action again. Consume challenges once, limit retries, and avoid leaving a high-impact action pending indefinitely. Define how logout, factor removal, password reset, recovery, and session rotation affect assurance. Tell the user why more proof is needed and avoid presenting an MFA prompt for routine low-risk actions.

## Worked example

Before changing a payout destination, the server checks the session's verified authentication age. If it is too old, the user confirms with an approved factor. The server then rechecks ownership of the payout profile, validates the new destination, and saves exactly once. A cancelled or expired challenge changes no payout details.

## Verification details

Use a controllable clock to test freshness boundaries. Cover stronger and weaker methods, session rotation, changed resource IDs, cancelled and replayed challenges, concurrent submissions, recovery, factor revocation, and authorization changes while the challenge is pending. Verify no client-side assurance flag bypasses the server policy.

<!-- Generated record details. Edit the YAML above and run npm run catalog. -->

## Decision rules

- **A logged-in user starts a high-impact action** Define the action's assurance requirement and require fresh, suitable proof before performing it. Extra proof can interrupt a flow, so apply it to risk-sensitive actions and make the reason clear.
- **A service tracks authentication recency or strength** Record verified authentication events server-side and evaluate their age and method at the protected action boundary. Assurance metadata adds session policy and expiry cases, but avoids trusting client claims or an old login alone.

## Verification

- Verify a stale or insufficient authentication event cannot authorize the sensitive action.
- Test step-up success, cancellation, expiry, and retry without performing the action twice.
- Confirm authorization is rechecked at execution time and a changed account or target cannot reuse prior proof.
- Ensure the session's assurance state is server-controlled and changes after factor removal, recovery, or reauthentication.

## Sources

- [RFC 9470: OAuth 2.0 Step-Up Authentication Challenge Protocol](https://www.rfc-editor.org/rfc/rfc9470.html)
- [NIST SP 800-63B: Digital Identity Guidelines, Authentication and Lifecycle Management](https://pages.nist.gov/800-63-4/sp800-63b.html)

## Related decisions

- [MFA recovery and factor lifecycle](mfa-recovery-and-factor-lifecycle.md)
- [Passkeys and phishing-resistant authentication](passkeys-and-phishing-resistant-authentication.md)
- [Object-level authorization and tenancy](authorization-object-scope.md)
- [Secret storage, rotation and observability](secret-lifecycle.md)

<!-- End generated record details. -->
