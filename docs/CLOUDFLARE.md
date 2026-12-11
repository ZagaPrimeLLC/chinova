# Deploying to Cloudflare Workers

The app runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`).

## Commands

- `npm run preview` builds the Worker and serves it locally in the Workers runtime.
- `npm run deploy` builds and deploys with Wrangler.

In Workers Builds use:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`
- Preview command: `npx opennextjs-cloudflare populateCache remote && npx wrangler preview`

Every branch other than the production branch builds to its own preview URL. Preview bindings live in the `previews` block of `wrangler.jsonc`.

## Settings

`NEXT_PUBLIC_SITE_URL` is set as a build variable in Cloudflare and in `wrangler.jsonc`.

`DATABASE_URL` and `AUTH_SECRET` are optional for now:

- Without `DATABASE_URL` the public site is built from `src/content/placeholders.ts` (the same content the seed script writes). The booking and contact forms answer with a "please call" message, newsletter signup is closed, and `/admin` redirects to the home page.
- With both set (as build variables and as Worker secrets) the site reads from the database and `/admin` and the forms work.

For local preview, create `.dev.vars` (not committed) with `NEXTJS_ENV=production` plus any of the keys above.

## Notes

- Cache Components (`cacheComponents`, `"use cache"`) are turned off on this branch. With them on, any page whose cached prerender had expired was rendered at request time, and that render hangs in the Workers runtime (Cloudflare error 1101). Public pages are now plain static pages, and detail pages are prerendered with `generateStaticParams`.
- Workers KV (`NEXT_INC_CACHE_KV`) stores the prerendered pages.
- The compressed Worker is about 2.4 MiB with minification on. The Workers Free limit is 3 MiB. The social preview image is a static PNG because generating it at runtime added about 0.6 MiB.
- No tag cache is configured yet, so content edited in `/admin` appears when the cache entry expires, not instantly. Add a D1 tag cache to fix that.
- Image uploads in `/admin/content` still use Vercel Blob and fall back to pasting a URL when `BLOB_READ_WRITE_TOKEN` is unset.
