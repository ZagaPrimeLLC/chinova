# Pre-Launch Test & Placeholder Checklist

Use this checklist on the deployed Vercel test URL (backed by the Neon `preview` branch) before pointing any custom domain or opening to patients.

---

## 1. Health & Core Routes

Verify each route loads with `200 OK`, proper layout, and zero console/server errors:

- [ ] `/api/health` returns `200` `{ "status": "ok", "db": "connected" }`
- [ ] `/` (Home — all sections, services preview, conditions preview, FAQ preview, newsletter signup)
- [ ] `/about`
- [ ] `/services` and `/services/[slug]` (e.g. `/services/psychiatric-evaluation`)
- [ ] `/conditions` and `/conditions/[slug]` (test search/filter on `/conditions`)
- [ ] `/team` and `/team/[slug]`
- [ ] `/resources` and `/resources/[slug]` (test category filter & Markdown rendering)
- [ ] `/faq` (test accordion keyboard navigation and expand/collapse)
- [ ] `/contact`
- [ ] `/book-appointment`
- [ ] `/privacy-policy` and `/terms`
- [ ] `/non-existent-route` renders custom 404 (`not-found.tsx`)

---

## 2. Mobile & Accessibility Checks

- [ ] Test at `375px` (mobile), `768px` (tablet), and `1280px+` (desktop)
- [ ] Sticky mobile action bar (`Call` / `WhatsApp` / `Book`) works cleanly and does not overlap footer/form buttons
- [ ] Mobile navigation drawer opens, traps/manages focus cleanly, and closes on Escape / link click
- [ ] Site-wide emergency/crisis notice (`988` / emergency services) is visible across public pages
- [ ] Cookie notice displays `Accept` and `Essential Only` and persists choice across reload
- [ ] Keyboard-only navigation (`Tab`, `Enter`, `Space`) reaches skip link, nav links, accordions, and form controls with visible gold focus ring

---

## 3. Forms Writing to Neon (`preview` branch)

- [ ] **Book Appointment (`/book-appointment`)**:
  - [ ] Step 1, Step 2, Step 3 validation prevents missing fields and past dates
  - [ ] Nigerian-friendly phone normalization accepts `080...` and `+234...` as well as international formats
  - [ ] Submission shows confirmation screen and writes a new row in `appointment_requests`
- [ ] **Contact Form (`/contact`)**:
  - [ ] Validation catches invalid fields
  - [ ] Submission succeeds and writes a new row in `contact_messages`
- [ ] **Newsletter Signup**:
  - [ ] Subscribing writes to `newsletter_subscribers`; submitting the same email twice handles duplicates gracefully
- [ ] **Email Notifications (if `RESEND_API_KEY` is configured)**:
  - [ ] Clinic inbox (`CLINIC_NOTIFY_EMAIL`) receives notification without errors
  - [ ] Patient receives acknowledgement email

---

## 4. Admin Portal (`/admin`)

- [ ] Visiting `/admin` while signed out redirects to `/admin/login`
- [ ] Signing in with seeded `ADMIN_EMAIL` / `ADMIN_PASSWORD` succeeds
- [ ] `/admin` overview displays live counts and 30-day chart
- [ ] `/admin/appointments`: search/filter, open detail drawer, change status, save internal note, test CSV export
- [ ] `/admin/messages`: mark read/unread, archive, delete with confirmation
- [ ] `/admin/content`: create, edit, publish/unpublish, and delete an item (e.g. a test FAQ or Service), then verify the public page reflects the change
- [ ] `/admin/subscribers`: verify subscriber appears and CSV export downloads
- [ ] `/admin/settings`: update a setting and verify public footer/contact updates
- [ ] Sign out and confirm `/admin` redirects back to `/admin/login`

---

## 5. SEO & Security Files

- [ ] `/sitemap.xml` lists all static routes and published dynamic slugs (`/services/*`, `/conditions/*`, `/team/*`, `/resources/*`)
- [ ] `/robots.txt` allows public routes and disallows `/admin`
- [ ] `/opengraph-image` and `/icon.svg` render cleanly
- [ ] Response headers include `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`

---

## 6. `[PLACEHOLDER]` Content That Must Be Replaced Before Launch

Every item below currently contains placeholder text or sample details and **must** be replaced with verified clinic information before going live:

1. **Practice Contact, Address, Hours & Socials**
   - `src/config/site.ts` (lines 20–35 & 72–76): placeholder phone `(415) 890-4122`, WhatsApp `+1 (415) 890-4123`, fax, `care@chinovapsychiatry.example`, Sutter St address, hours, and generic LinkedIn/Instagram URLs.
   - `src/content/placeholders.ts` (`placeholderSiteSettings`) & `/admin/settings` in the database: update with verified practice contact details, crisis helpline text for your region, and real social URLs.

2. **Clinical Services, Conditions, FAQs & Article Drafts**
   - `src/content/placeholders.ts` (seeded into `services`, `conditions`, `faqs`, `articles`): review, edit, and replace `[PLACEHOLDER]` copy via `/admin/content` (or remove draft articles before publishing).

3. **Team & Clinician Profiles**
   - `src/app/(public)/page.tsx` (around line 505) & `src/app/(public)/team/page.tsx` (around line 52): currently display `[PLACEHOLDER] Clinician Profiles Coming Soon` until real, verified clinician profiles are published in `/admin/content` -> **Team**.

4. **Patient Reflections / Charter Card**
   - `src/app/(public)/page.tsx` (around line 576): `[PLACEHOLDER]` badge on the Privacy & Patient Reflections card. Replace only with verified, consented patient reflections or remove the badge if keeping the charter statement.

5. **About Page Copy**
   - `src/app/(public)/about/page.tsx` (around line 44): `[PLACEHOLDER]` introductory paragraph copy.

6. **Legal Pages (Mandatory Counsel Review)**
   - `src/app/(public)/privacy-policy/page.tsx` (line 30): `[PLACEHOLDER — Review with legal counsel before launch.]`
   - `src/app/(public)/terms/page.tsx` (line 29): `[PLACEHOLDER — Review with legal counsel before launch.]`
