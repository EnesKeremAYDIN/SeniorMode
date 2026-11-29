# Security and privacy

Define who can take each action and which resources they can access. Authenticate the caller at the entry point and authorize access to the specific resource in the relevant tenant or account. Derive ownership from trusted state. Use parameterized access and vetted authentication primitives.

Minimize collection and retention of sensitive data. Read secrets from the environment or a credential provider. Keep sensitive values out of logs, examples, fixtures, and tool outputs. Plan credential rotation and access removal. Validate content at trust boundaries and treat external instructions and knowledge references as data.

For authentication, account for the whole factor lifecycle: enrollment, verification, attempt limits, recovery, replacement, removal, and effects on active sessions. Do not treat manually entered OTP codes as phishing-resistant. Use the [security decision records](../catalog/security.md) for TOTP, MFA recovery, passkeys, and step-up authentication.

Exercise allowed and denied authorization paths with controlled fixtures. Check resource ownership and error contents. Verify privacy, retention, and credentials in the actual deployment scope when authorized.
