# Chinova Psychiatry & Wellness

Public website, appointment intake, and staff admin portal for **Chinova Psychiatry & Wellness**, built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Drizzle ORM, Neon Serverless Postgres, and Auth.js.

---

## Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables**

   Copy `.env.example` to `.env.local` and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   Required variables for local development:
   - `DATABASE_URL` — Pooled Neon Postgres connection string (`-pooler...neon.tech`)
   - `AUTH_SECRET` — Random 32+ byte secret (`openssl rand -base64 32`)
   - `AUTH_URL` — `http://localhost:3000`
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` — Initial admin account created by `npm run db:seed`
   - `NEXT_PUBLIC_SITE_URL` — `http://localhost:3000`

   See `.env.example` for the patient-portal links (`NEXT_PUBLIC_EHR_BOOKING_URL`, `NEXT_PUBLIC_EHR_PORTAL_URL`) and `BLOB_READ_WRITE_TOKEN`. The site takes no patient submissions: booking and messages happen in the clinic's EHR.

3. **Run database migrations and seed data**

   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000` for the public site and `http://localhost:3000/admin` for the staff portal.

---

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start Next.js development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate Drizzle SQL migrations from `src/db/schema.ts` |
| `npm run db:migrate` | Apply pending Drizzle migrations to `DATABASE_URL` |
| `npm run db:push` | Push schema directly to DB (development convenience) |
| `npm run db:seed` | Seed initial services, conditions, FAQs, article drafts, settings, and admin user |
| `npm run db:studio` | Open Drizzle Studio to inspect tables |
| `npm run test:unit` | Run Zod/validation unit tests (`tests/validations.test.ts`) |
| `npm run test:e2e` | Run Playwright smoke tests (`tests/e2e/smoke.spec.ts`) |

---

## Folder Structure

```text
src/
├── app/
│   ├── (public)/          # Public website routes (home, about, services, conditions, team, resources, faq, contact, book-appointment, legal)
│   ├── admin/             # Protected staff dashboard (/admin, appointments, messages, content, subscribers, settings, login)
│   ├── api/               # Route handlers (/api/health, /api/appointments, /api/contact, /api/auth/*, /api/admin/*)
│   ├── icon.svg           # Generated site icon
│   ├── opengraph-image.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── admin/             # Admin dashboard, tables, drawers, CMS forms, markdown editor
│   ├── forms/             # Public 3-step appointment form & contact form
│   ├── layout/            # Header, footer, emergency notice, sticky mobile bar, cookie notice
│   ├── shared/            # JSON-LD, newsletter signup, reveal animations, markdown renderer
│   └── ui/                # Reusable design-system primitives (Button, Card, Input, Modal, etc.)
├── config/
│   └── site.ts            # Central site config, navigation, fallback contact & crisis details
├── content/
│   └── placeholders.ts    # Seeded placeholder content (marked [PLACEHOLDER])
├── db/
│   ├── schema.ts          # Drizzle Postgres schema (10 tables)
│   └── seed.ts            # Idempotent seed script
└── lib/
    ├── auth/              # Auth.js v5 config & session helpers
    ├── db/                # Neon HTTP Drizzle client + public/admin queries
    ├── email/             # Notification mailer (Resend when configured, safe no-op otherwise)
    ├── security/          # Honeypot, min-submit-time, Turnstile, IP-hash rate limiting
    ├── env.ts             # Startup server environment validation
    └── validations/       # Shared Zod schemas & phone normalization
```

---

## How to Add & Edit Content

All public clinical content and clinic contact settings can be managed from `/admin`:

1. Sign in at `/admin/login`.
2. Open **Content** (`/admin/content`) and switch between tabs:
   - **Services**, **Conditions**, **Team**, **Articles**, **FAQs**
3. Click **New** (or edit an existing item), fill in the fields, use the live Markdown preview for rich text, toggle **Published** when ready, and save. Changes automatically revalidate the public pages.
4. Open **Settings** (`/admin/settings`) to update clinic phone, WhatsApp, email, address, opening hours, social links, and crisis helpline text.

---

## How to Change the Admin Password

`npm run db:seed` creates the initial admin user if `ADMIN_EMAIL` does not already exist in `admin_users` (`onConflictDoNothing`), so re-running the seed does **not** overwrite an existing user's password.

To change the password for an existing admin account:

1. Generate a bcrypt hash (cost factor 12) for the new password using Node.js:

   ```bash
   node -e "const b=require('bcryptjs'); console.log(b.hashSync('YOUR_NEW_STRONG_PASSWORD', 12))"
   ```

2. Update the `password_hash` column in Neon (via the Neon SQL Editor or `psql`) for your `ADMIN_EMAIL`:

   ```sql
   UPDATE admin_users
   SET password_hash = '$2b$12$PASTE_GENERATED_HASH_HERE'
   WHERE email = 'admin@chinovapsychiatry.example';
   ```

3. Sign in at `/admin/login` with the new password to verify.

---

## Deployment & Pre-Launch Docs

- [Deployment Guide (GitHub, Vercel & Neon Preview Branch)](./docs/DEPLOYMENT.md)
- [Pre-Launch Test & Placeholder Checklist](./docs/PRE_LAUNCH_CHECKLIST.md)
