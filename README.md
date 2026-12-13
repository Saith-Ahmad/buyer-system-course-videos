# VCision Control System: Student Lessons Portal

Next.js 16 (App Router) video course portal. Students watch for free. Signed-in users comment and ask questions. Admins upload lessons.

## Stack

| Concern | Tool |
| --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript |
| Styling | Tailwind CSS v4, light + dark theme (`next-themes`) |
| Auth | Clerk (Core 3, `@clerk/nextjs` v7) |
| Database | Neon Postgres + Drizzle ORM (`neon-http` driver) |
| Video | Cloudinary (signed, chunked, direct browser upload) |
| Hosting | Vercel |

## Setup

```bash
npm install
cp .env.example .env.local   # fill in every key
npm run db:push              # creates tables in Neon
npm run db:seed              # optional: 10 starter modules
npm run dev
```

Then sign up with the email you put in `ADMIN_EMAILS`, verify it, and open `/admin`.

## Environment variables

| Key | Where |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY` | Clerk dashboard → API Keys |
| `ADMIN_EMAILS` | Comma separated. Only **verified** emails in this list get admin |
| `DATABASE_URL` | Neon → Connection string (pooled) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Cloudinary → Settings → API Keys |
| `CLOUDINARY_FOLDER` | Optional, default `vcision/lessons` |

Add the same variables in Vercel → Project → Settings → Environment Variables.

## Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Landing page |
| `/learn` | Public | All modules |
| `/learn/[module]` | Public | Lessons in a module |
| `/learn/[module]/[lesson]` | Public (comment = signed in) | Player, module sidebar, Q&A |
| `/admin` | Admin | Stats, modules CRUD, lessons table, publish toggle |
| `/admin/upload` | Admin | Upload a lesson |
| `/docs` | Public | All guides (Homebuyer live, Seller + Referral "coming soon") |
| `/docs/buyer`, `/docs/buyer/[page]` | Public | Homebuyer System student guide (10 pages) |
| `/sign-in`, `/sign-up` | Public | Clerk |

## Architecture notes

- **Upload flow:** the browser asks a server action for a signature (`getUploadSignature`, admin-only), then sends the file straight to Cloudinary in 20 MB chunks (`X-Unique-Upload-Id` + `Content-Range`). The file never passes through Vercel, so the 4.5 MB serverless body limit does not apply. After upload, `createVideo` re-reads the asset from the Cloudinary Admin API so duration, format and size are not trusted from the client.
- **Authorization:** `src/proxy.ts` (Next 16's renamed middleware) only requires sign-in for `/admin`. The real admin check (`requireAdmin`, `src/lib/auth.ts`) runs in the admin layout **and** inside every admin server action, since server actions are public POST endpoints.
- **Comments:** one level of replies. `kind` = `question` or `comment`. Author name, avatar and admin flag are snapshotted on insert, so the list renders without Clerk API calls. Owners delete their own, admins delete any.
- **Playback:** the original file is served from Cloudinary's CDN (no on-the-fly transform, which the free plan limits for large videos). Posters are a JPG frame at 2 s.
- **Deleting** a lesson or module also destroys the Cloudinary asset(s).

## Cloudinary free plan limits

- 25 monthly credits (storage + bandwidth + transforms share them), so 10 GB storage leaves room for bandwidth.
- Max video file size on the free plan is 100 MB per file. Export lessons at 1080p H.264 to stay under it.

## Docs (student guides)

- Content lives in `src/content/docs/<track>/*.tsx`, one React component per page. The buyer guide was generated from the original HTML export with `scripts/convert-docs.mjs` (links rewritten to `/docs/buyer/...`, hard-coded colours swapped for theme variables). After that, edit the TSX directly.
- Styles: `src/app/docs/docs.css`, the original stylesheet ported to Tailwind v4 (`@apply` + the portal's theme tokens) inside `@layer components`. All classes are prefixed `d-` so they never clash with Tailwind utilities like `block` or `table`.
- Light and dark mode come from the same tokens as the rest of the site. The phone mock-ups of the forms stay light on purpose (they picture a real screen).
- `src/content/docs/registry.ts` lists the tracks and their pages (order, nav label, title). It drives the docs nav, prev/next links and static params.

### Adding the Seller or Referral guide

1. Export the guide as HTML, then run `node scripts/convert-docs.mjs <html-folder> src/content/docs/seller` (adjust the `pages` list and `BASE` at the top of the script first).
2. Import the pages in `registry.ts`, fill the `pages` array of the `seller` track and set `status: "live"`.

Lesson modules whose slug matches an entry in `moduleDocs` (in `registry.ts`) show a "Read the written guide" button.

## Planned: files per lesson

Add a `resources` table (`id`, `videoId` or `moduleId`, `title`, `publicId`, `resourceType: "raw" | "image"`, `bytes`, `position`) and reuse the same signed upload with `resource_type=raw` for PDFs.
