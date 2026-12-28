# Al Amin Hossain Jibon — Portfolio

A responsive full-stack developer portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. It includes project case studies, a downloadable resume, technical notes, and a contact form backed by a separate Express API and MongoDB.

## Project previews

| MentorLagbe | BookNook |
| --- | --- |
| ![MentorLagbe marketplace](./src/assets/projects/mentorlagbe.webp) | ![BookNook library](./src/assets/projects/booknook.webp) |

| Bazar Dor | IronPulse |
| --- | --- |
| ![Bazar Dor market prices](./src/assets/projects/bazardor.webp) | ![IronPulse gym website](./src/assets/projects/ironpulse.webp) |

## Stack

- **Portfolio:** Next.js App Router, React, TypeScript (strict), Tailwind CSS
- **Contact API:** Node.js, Express, Zod validation, rate limiting, Helmet
- **Storage:** MongoDB; optional SMTP email notifications
- **Deployment:** Next.js on Vercel and the API on a Node.js host

## Run locally

Use Node.js 20 or newer. Run the website and API in separate terminals.

### Website

```powershell
npm install
Copy-Item .env.example .env.local
npm run dev
```

The site runs at `http://localhost:3000`. `.env.local` can use the defaults in `.env.example` for local development; set `NEXT_PUBLIC_SITE_URL` to the canonical URL you use when deploying.

### Contact API

```powershell
Set-Location ..\portfolio-server
npm install
Copy-Item .env.example .env
npm run dev
```

The API runs at `http://localhost:5000`; check `http://localhost:5000/api/health` to see its storage and email status.

### Persisting contact messages

Set `MONGODB_URI` in `portfolio-server/.env` to a MongoDB Atlas connection string and, optionally, set `MONGODB_DB` (defaults to `portfolio`). The API creates the messages collection indexes when it connects. Keep `.env` files private; never put a MongoDB URI or admin token in a `NEXT_PUBLIC_*` variable or commit it.

If MongoDB is not configured, submissions are rejected unless `ALLOW_MEMORY_STORE=true` is explicitly enabled outside production. In-memory submissions are temporary and disappear when the API restarts; use MongoDB for durable messages.

To read the inbox, set a long random `ADMIN_TOKEN` in the API environment, then call the protected endpoint from a trusted terminal or server:

```powershell
$headers = @{ Authorization = "Bearer $env:ADMIN_TOKEN" }
Invoke-RestMethod -Headers $headers -Uri "http://localhost:5000/api/admin/messages"
```

The endpoint returns the newest messages (up to 200). Never expose the admin token to browser code or a public page.

Email notifications are optional. Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, and `MAIL_TO` to receive an email after a message is stored. Without SMTP, messages still persist in MongoDB and remain available in the inbox endpoint.

## Deploy

1. Deploy the portfolio app to Vercel and set `NEXT_PUBLIC_SITE_URL` to its canonical HTTPS URL.
2. Deploy `portfolio-server` to a Node.js host with `MONGODB_URI`, `MONGODB_DB`, `ADMIN_TOKEN`, and a unique `IP_HASH_SALT` configured as server-side environment variables.
3. Set the API's `CLIENT_ORIGINS` to the exact deployed portfolio origin (for example, `https://your-domain.dev`). Keep `ALLOW_MEMORY_STORE` disabled in production.
4. Set the portfolio app's server-side `API_URL` to the deployed API origin, without a trailing slash. The same-origin `/api/contact` route forwards form submissions to it.
5. Configure SMTP if email alerts are wanted, then submit a real test message and verify it appears at `GET /api/admin/messages`.

The backend health endpoint reports whether MongoDB and SMTP are configured. A successful form response means the message was stored; SMTP delivery is a separate, optional notification.

## Quality checks

```powershell
npm run lint
npm run build
```

For the API:

```powershell
Set-Location ..\portfolio-server
npm run check
```

## Portfolio pages

- `/` — introduction, skills, featured work, services, work process, and contact CTA
- `/projects` and `/projects/[slug]` — project listings and detailed case studies
- `/blog` and `/blog/[slug]` — technical notes
- `/contact` — validated, spam-protected contact form and direct contact options
- `/resume` — printable resume; the PDF download is also linked from the hero

## Contact

[GitHub](https://github.com/Jibon369-cyber) · [LinkedIn](https://www.linkedin.com/in/alamin-hossain-jibon-857304435) · [X](https://x.com/AHJibon331730) · [Email](mailto:ahjibon466@gmail.com)
