# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| 0.1.x   | ✅        |

## Reporting a Vulnerability

**Please do not open a public GitHub issue for security vulnerabilities.**

If you discover a security vulnerability, please report it responsibly:

1. Email the maintainers privately (use the contact details in the GitHub profile)
2. Include a description of the vulnerability, steps to reproduce, and potential impact
3. Allow up to 72 hours for an initial response

We will acknowledge the report, investigate, and coordinate a fix before any public disclosure.

## Security Practices

- All environment variables containing secrets must live in `.env.local` — never committed to version control
- HTTP security headers (CSP, X-Frame-Options, HSTS) are enforced in `next.config.ts`
- RBAC middleware enforces route-level access control
- Input sanitization via `dompurify` on all user-generated content
- Rate limiting applied to all authentication API routes
- Wallet interactions follow Starknet security best practices — private keys never leave the client wallet
