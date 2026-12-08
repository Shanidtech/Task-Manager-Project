# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in **TaskFlow**, please report it responsibly:

1. **Do not** open a public GitHub issue for security vulnerabilities.
2. Contact the repository maintainer directly via the contact information listed in `README.md`.
3. Include a clear description of the issue, steps to reproduce, and potential impact.

## Security Best Practices in This Project

- **Client-Side Only:** TaskFlow runs entirely in the browser with no backend server or database credentials.
- **XSS Prevention:** User-supplied task titles are rendered using `.textContent` rather than `innerHTML`.
- **No Secrets:** No API keys, tokens, or sensitive credentials are stored in the repository (the DummyJSON Quotes API is public and unauthenticated).
