# Hu & Swain Partners — DECA Coaching Website

Marketing site for Hu & Swain Partners, a one-on-one DECA coaching service.

- **Frontend:** Next.js 15 (App Router, TypeScript), custom CSS (navy & gold theme matching the poster)
- **Backend:** Python Serverless Function (`api/contact.py`) for booking inquiries
- **Hosting:** Vercel, deployed from GitHub

## Effects
Gold particle field (reacts to the cursor) · shimmering gold headline · word-by-word hero reveal ·
scroll-reveal animations · count-up stats · 3D tilt cards with glare · rotating gold borders on stats ·
infinite tickers · cursor spotlight · scroll progress bar · animated FAQ accordion.

## Run locally
Requires Node.js 18.18+ and Python 3.9+.

```bash
npm install
npm run dev          # http://localhost:3000
npm run dev:api      # in a second terminal: Python API on :5328 (proxied at /api/*)
```

## Deploy (GitHub → Vercel)
1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<you>/hu-swain-partners.git
   git push -u origin main
   ```
2. On https://vercel.com/new, import the repository. Framework preset: **Next.js** (auto-detected). Click **Deploy**.
   Vercel automatically deploys `api/contact.py` as a Python function at `/api/contact`.
3. *(Optional)* To receive form submissions by email (sent through AgentMail), add these env vars in Vercel → Settings → Environment Variables, then redeploy:
   - `AGENTMAIL_API_KEY` — an API key from the AgentMail dashboard (https://agentmail.to)
   - `AGENTMAIL_INBOX_ID` — the AgentMail inbox that sends the notification (e.g. `you@agentmail.to`)
   - `CONTACT_TO_EMAIL` — the address that receives inquiries; separate several with commas (e.g. `a@example.com, b@example.com`)

   Replying to a notification email goes straight to the person who filled in the form.

   Without them, submissions still succeed and are visible in Vercel → Logs.

## Editing content
All copy (programs, steps, universities, FAQ, form labels) lives in `lib/translations.ts`, in English (`en`) and Simplified Chinese (`zh`).
Edit both languages together; TypeScript will flag a Chinese entry that's missing.

The site defaults to English. Visitors switch with the **EN / 中文** button in the navbar (their choice is remembered),
or you can share a link that opens in Chinese: `https://<your-site>/?lang=zh`.
Photos are in `public/images/`; replace them with higher-resolution originals for best quality.
