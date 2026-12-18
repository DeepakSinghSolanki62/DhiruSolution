# DhiruSolution — Full-stack starter

Bilingual tax consultancy platform for Indore, Madhya Pradesh. Includes a Next.js public website, admin workspace, client portal, and Express/MongoDB API.

## Requirements
- Node.js 20.9+
- MongoDB 7+ (local or Atlas)

## Run locally
1. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL`.
2. Copy `frontend/.env.example` to `frontend/.env.local`.
3. In one terminal: `cd backend && npm install && npm run dev`
4. In another: `cd frontend && npm install && npm run dev`
5. Open http://localhost:3000. API health: http://localhost:5000/api/health

## Demo workflow
- Public enquiries are saved through the API when the backend is running.
- Admin/client screens are UI foundations. Create real users through the API register endpoint; assign roles securely through a controlled admin process.
- The API supports JWT authentication, public service listing, enquiries, blog posts, application status updates and admin enquiry/service/content foundations. The current UI uses seeded editorial content as its initial display; connect the admin CMS data to the public rendering before treating every section as CMS-driven.

## Important production checklist
- Replace all example branding/contact details and have a qualified professional approve tax/legal content. Do not claim CA/audit credentials unless appropriately authorized.
- Add verified email/SMS/WhatsApp provider credentials and payment gateway integration before enabling those workflows.
- Configure private object storage for documents; this starter deliberately does not expose uploaded tax documents publicly.
- Add CAPTCHA, rate limiting at edge, backups, monitoring, malware scanning, retention/deletion policy, consent records and security review.
- Review India DPDP Act obligations, GST/Income Tax rules, consumer terms and professional advertising rules with counsel.
- Configure real domain, HTTPS, analytics consent, Search Console and Business Profile.

## Architecture
- `frontend`: Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, bilingual dictionary routing (`/en`, `/hi`).
- `backend`: Express, Mongoose, JWT, bcrypt, Zod validation, Helmet, CORS and rate limiting.

This is a runnable starter implementation, not a certified tax filing system or a substitute for professional/legal/security review.
