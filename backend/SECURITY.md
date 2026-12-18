# Security notes
- Never commit `.env` files or production secrets.
- Do not store PAN/Aadhaar, tax returns or identity documents in public web folders.
- Add private object storage with short-lived signed URLs, malware scanning and access audit before document upload/download.
- Admin creation is intentionally not exposed as a public registration route. Provision the first admin using a secure one-time operational script or database procedure, then enforce MFA.
- JWT is returned to the client by the starter login endpoint. For production, prefer secure HttpOnly SameSite cookies, CSRF protection, refresh-token rotation and session revocation.
- Add ownership checks to all client-facing application/document/payment endpoints before implementation.
- Review authorization, input validation, logging redaction, retention and breach response before launch.
