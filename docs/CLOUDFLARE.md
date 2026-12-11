# Deploying to Cloudflare Workers

The app runs on Cloudflare Workers through the OpenNext adapter (`@opennextjs/cloudflare`).

## Commands

- `npm run preview` builds the Worker and serves it locally in the Workers runtime.
- `npm run deploy` builds and deploys with Wrangler.

In Workers Builds use:

- Build command: `npx opennextjs-cloudflare build`
- Deploy command: `npx opennextjs-cloudflare deploy`

## Required settings

Set these in the Cloudflare dashboard, as build variables and as Worker secrets:

- `DATABASE_URL` (pooled Postgres connection string). The build prerenders pages from the database, so it fails without it.
- `AUTH_SECRET`

`NEXT_PUBLIC_SITE_URL` must also be set as a build variable. Runtime values that are not secret live in `wrangler.jsonc`.

For local preview, create `.dev.vars` (not committed) with the same keys plus `NEXTJS_ENV=production`.

## Notes

- Cache Components need a real incremental cache. This project uses Workers KV (`NEXT_INC_CACHE_KV`). With no cache configured, every page returns 500.
- The compressed Worker is about 3.5 MiB. The Workers Free limit is 3 MiB, so this needs the Workers Paid plan.
- No tag cache is configured yet, so content edited in `/admin` appears when the cache entry expires, not instantly. Add a D1 tag cache to fix that.
- Image uploads in `/admin/content` still use Vercel Blob and fall back to pasting a URL when `BLOB_READ_WRITE_TOKEN` is unset.
