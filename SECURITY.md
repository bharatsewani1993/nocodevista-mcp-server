# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in the NoCodeVista MCP client bridge, public examples, or the NoCodeVista Zero-Ops AI Web Cloud platform, please report it responsibly.

- **Email:** `support@nocodevista.com`
- **Subject:** `[SECURITY] Brief summary of the issue`

Please include:
1. A clear description of the vulnerability and potential impact.
2. Steps to reproduce the issue (without exploiting user data).
3. Any relevant HTTP request/response logs with sensitive tokens redacted.

We aim to acknowledge reports within 48 hours and coordinate a fix before any public disclosure.

## API Key & Token Safety

- Never commit `ncv_ak_...` or `ncv_ak_guest_...` keys to public repositories.
- Always pass API keys via environment variables (`NOCODEVISTA_API_KEY`) or OAuth 2.1 + PKCE.
- Static `.zip` deployments are scanned for disallowed file types and active server-side scripts before publishing.
