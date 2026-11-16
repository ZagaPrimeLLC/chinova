# Deployment Guide for Testing (GitHub + Vercel + Neon)

Goal: Deploy Chinova Psychiatry & Wellness to a shareable **Vercel test URL** backed by a dedicated **Neon `preview` branch**, keeping test submissions completely isolated from production data. Do not attach a custom domain yet.

---

## 1. Neon Branches Setup

Your Neon project (`flat-hall-55985423`) has two separate database branches:

- **`production`** (`br-winter-dew-bdxm6fjq`) — Reserved for live clinic data.
- **`preview`** (`br-falling-bread-bdn285e1`) — Branched from `production` for staging/testing on Vercel Preview deployments.

> **Important:** Always use the **pooled** Neon connection string (the hostname containing `-pooler` and `?sslmode=require`) for `DATABASE_URL` on Vercel.

You can copy each branch's pooled connection string from the **Neon Console -> Branches -> Connect** (select **Pooled connection**).

---

## 2. Push the Repository to GitHub

1. Initialize git (if not already initialized) and verify `.env.local` is **not** tracked:

   ```bash
   git status
   ```

   Confirm `.env.local` does not appear in the list of files to commit (`.gitignore` ignores `.env*` except `.env.example`).

2. Commit and push to a new GitHub repository:

   ```bash
   git add .
   git commit -m "chore: prepare Chinova website for Vercel preview deployment"
   git branch -M main
   git remote add origin https://github.com/<YOUR_ORG_OR_USERNAME>/chinova.git
   git push -u origin main
   ```

   *(Recommended for isolated testing)* Create a `staging` or `preview` Git branch if you want Vercel to generate a Preview deployment separate from `main`:

   ```bash
   git checkout -b preview
   git push -u origin preview
   ```

---

## 3. Import the Project in Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import your `chinova` GitHub repository.
2. Keep the framework preset as **Next.js** (root directory `./`).
3. Before clicking **Deploy** (or right after importing), configure Environment Variables as described below.

---

## 4. Connect Neon & Configure Environment Variables

You can connect Neon in either of two ways:

- **Option A — Vercel–Neon Integration (Recommended):**
  In Vercel **Project Settings -> Integrations**, add the **Neon** integration and link project `flat-hall-55985423`. Enable automatic preview branching or map **Preview** deployments to the `preview` Neon branch and **Production** to `production`.
- **Option B — Manual Connection Strings:**
  In Vercel **Project Settings -> Environment Variables**, add `DATABASE_URL` twice with different environment scopes:
  - **Preview** scope -> pooled connection string from Neon `preview` branch (`br-falling-bread-bdn285e1`)
  - **Production** scope -> pooled connection string from Neon `production` branch (`br-winter-dew-bdxm6fjq`)

Add the remaining environment variables in Vercel **Project Settings -> Environment Variables**:

| Variable | Scope | Value / Notes |
| :--- | :--- | :--- |
| `DATABASE_URL` | Preview / Production (separate values!) | Pooled Neon connection string for the matching branch |
| `AUTH_SECRET` | Production, Preview | Output of `openssl rand -base64 32` (use separate secrets if desired) |
| `AUTH_URL` | Production | Your Vercel production URL, or leave unset on Preview so Auth.js uses `VERCEL_URL` |
| `NEXTAUTH_URL` | Optional | Only needed if an external integration reads `NEXTAUTH_URL` |
| `NEXT_PUBLIC_SITE_URL` | Production, Preview | Your Vercel test URL (e.g. `https://chinova-xxx.vercel.app`) |
| `ADMIN_EMAIL` | Production, Preview | Admin login email (used by seed & fallback clinic notification) |
| `ADMIN_PASSWORD` | Production, Preview | Strong password for initial seed (not needed at runtime after seeding) |
| `CLINIC_NOTIFY_EMAIL` | Production, Preview | Email address that receives appointment/contact alerts |
| `RESEND_API_KEY` | Optional | Resend API key (leave unset during early UI testing to use non-PII console logging) |
| `RESEND_FROM_EMAIL` | Optional | Verified sender address in Resend |
| `BLOB_READ_WRITE_TOKEN` | Optional | Vercel Blob token for image uploads in `/admin/content` |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Optional | Cloudflare Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Optional | Cloudflare Turnstile secret key |

---

## 5. Run Migrations & Seed Against the Target Neon Branch

Before (or right after) triggering your first deploy, ensure the target database branch has the latest schema and seed data.

From your local terminal, temporarily pass the target branch's `DATABASE_URL`:

**PowerShell (Windows):**

```powershell
$env:DATABASE_URL="postgresql://USER:PASSWORD@ep-PREVIEW-pooler.../neondb?sslmode=require"
$env:ADMIN_EMAIL="admin@chinovapsychiatry.example"
$env:ADMIN_PASSWORD="YourStrongTestPassword!"
npm.cmd run db:migrate
npm.cmd run db:seed
```

**macOS / Linux:**

```bash
DATABASE_URL="postgresql://USER:PASSWORD@ep-PREVIEW-pooler.../neondb?sslmode=require" \
ADMIN_EMAIL="admin@chinovapsychiatry.example" \
ADMIN_PASSWORD="YourStrongTestPassword!" \
npm run db:migrate && npm run db:seed
```

Repeat with the `production` branch `DATABASE_URL` when you are ready to initialize Production.

---

## 6. Trigger & Verify the First Deploy

1. In Vercel, trigger a deployment (either by pushing a commit to your `preview` / `main` branch or clicking **Redeploy** in the Vercel dashboard).
2. Once the deployment is **Ready**, open the generated `*.vercel.app` URL.
3. Verify the database health endpoint first:

   ```text
   GET https://<your-vercel-url>/api/health
   ```

   Expected response (`200 OK`):

   ```json
   { "status": "ok", "db": "connected" }
   ```

4. Share the `*.vercel.app` test URL for stakeholder review and walk through `docs/PRE_LAUNCH_CHECKLIST.md`.
