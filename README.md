# Varnikha Properties

A responsive Indian real estate website built with Next.js App Router, TypeScript, Tailwind CSS, a shadcn-style Radix/CVA button, Lucide, Framer Motion, and Supabase. The supplied navy/gold brand reference informs a responsive vector mark and wordmark. Manrope headings and Inter body text provide modern, darker, readable typography. The original uploaded raster file was not available as a filesystem attachment; replace `Logo` in `src/components/shell.tsx` if you prefer the original image.

## Current delivery

The website includes Home, Properties, property details, Buy, Sell, About, Contact, Privacy, and Admin. Nine explicitly marked demo properties cover all seven categories. Search, filters, price sorting, browser-local saved properties, galleries, sharing, responsive navigation, conditional contact forms, image previews, and step-by-step seller intake work without credentials.

**Demo mode never claims a submission was saved.** Calls and WhatsApp use the supplied business number **7207887445** (international format +91 7207887445), with environment overrides available. Email, achievements, and customer reviews have not been invented. Demo properties are not verified or actually offered for sale. WhatsApp links open the configured conversation independently of the form backend.

The live backend is implemented but needs your Supabase project and official contact configuration. Live hosted authentication, Storage uploads, and Edge Function delivery cannot be confirmed without those credentials. Database policy, approval/publication, and validation tests can run locally without credentials.

## Run locally

Requires Node.js 22+ and npm.

```sh
npm install
cp .env.example .env.local
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env.local`; use `npm.cmd` if your execution policy blocks npm.ps1. Open http://localhost:3000.

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

The production output is `out/`. `node scripts/serve.mjs` serves it locally on port 3000. Next static export keeps the website portable; server-side submission logic runs in Supabase Edge Functions. There is no Node server to deploy.

## Configure Supabase

1. Create a Supabase project.
2. Run `supabase/migrations/001_initial.sql`, `002_approval.sql`, and `003_gallery.sql` in order using the SQL editor, or link the Supabase CLI project and run `supabase db push`.
3. Add the project URL and public anon key to `.env.local`. Leave the service-role key out of frontend environment variables.
4. Deploy the submission function:

```sh
supabase login
supabase link --project-ref YOUR_PROJECT_REF
supabase secrets set ALLOWED_ORIGIN=https://YOUR-SITE-ORIGIN
supabase functions deploy submit --no-verify-jwt
```

`SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are provided inside hosted Supabase Edge Functions. `ALLOWED_ORIGIN` must exactly match your website origin, without a trailing slash. Use a separate development project or configure a local function with origin `http://localhost:3000` for development. The function deliberately rejects other origins.

The public function validates every request with Zod, restricts actual streamed request size to 42 MB, checks a honeypot, enforces an atomic database-backed limit of five submissions per IP per ten minutes, and validates image count, MIME type, size, and byte signatures. Failed inserts trigger cleanup of newly uploaded private files. It never sends a success response before insertion succeeds.

Accepted photos: up to eight JPEG, PNG, or WebP files, 5 MB each. Ownership/identity documents are intentionally not accepted. Optional document review should occur through a separately approved private process.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key, protected by RLS |
| `NEXT_PUBLIC_BUSINESS_WHATSAPP` | Official business number in international format, e.g. country code followed by digits; no fictional default |
| `NEXT_PUBLIC_BUSINESS_PHONE` | Official phone for click-to-call |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Official email for mail links |
| `NEXT_PUBLIC_SITE_URL` | Canonical website origin for metadata and sitemap |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only Supabase function credential; never use a `NEXT_PUBLIC_` prefix |
| `ALLOWED_ORIGIN` | Server-only allowed origin for public submissions |

`NEXT_PUBLIC_*` values are embedded during build. Rebuild/redeploy after changing them. Merely setting runtime values on a static host will not change the generated site. A partial Supabase configuration stays in demo mode; a configured backend that fails shows an error and does not silently substitute demo records.

## Authorize an administrator

Create an Auth user through Supabase Dashboard → Authentication. Use a strong password, confirm the account, and copy its user UUID. Run this only in the SQL editor as the project owner:

```sql
insert into public.admin_profiles(user_id) values ('REPLACE-WITH-AUTH-USER-UUID');
```

Open `/admin/` and sign in. Visitors cannot self-promote: there is no public insert/update policy on admin membership. Disable public Auth signups if your business does not need user accounts. Restrict membership grants to trusted project operators.

The exported `/admin/` HTML contains the login/setup shell only. The shell itself is public; every private read/write is authorized server-side by PostgreSQL RLS using the verified Supabase JWT. A client-side membership check improves navigation but is not the security boundary. Approval/gallery RPCs independently enforce administrator authorization. If HTTP-level protection of the route HTML is required, add host access controls or use a server-rendered deployment with a session middleware; this static export does not provide an HTTP redirect guard.

## Property and enquiry workflow

1. A seller completes the form. The function stores contact details, the exact address, and all submitted details in **private** `seller_submissions`; photos go to the private `seller-private` bucket. A unique reference acknowledges receipt. Status starts as `Pending Review`.
2. An admin can view the private payload, preview short-lived signed photos, and reject or **Approve into draft**. Approval is an atomic, idempotent database operation. It copies only public property fields. Owner contact information and exact address never enter the public property schema.
3. In Properties, edit the draft. Review the description for sensitive text, add approved public cover/gallery photographs, price, amenities, and location. Only upload photos you intend to make public. Private photos can be downloaded from the admin preview and deliberately uploaded as approved public photos.
4. Click Publish. Only published properties can be read by public visitors. Unpublish, mark sold/available, edit, and delete are available to admins.
5. Buyer, contact, and site-visit forms are stored separately. Admins can filter by type/status, record internal notes, and move leads through New → Contacted → In Progress → Closed.
6. WhatsApp is independent. Opening it never replaces saving a website form. Property messages include the title and reference ID.

`property-public` is intentionally a public bucket. Uploading there makes a photo public even before its listing is published. Do not upload private documents or unapproved photos there. Gallery references are managed transactionally. Deleting a listing removes its database gallery rows; unreferenced Storage files can be removed by project operators under your retention process.

Rental listings are not enabled. The public catalogue supports purchases only. Seller full addresses remain private; public maps search by locality/city/state. Nearby landmarks must be provided by the business; no landmark distances are fabricated.

## SEO and deployment

Every public page has metadata. Published property detail routes are generated at build time with property-specific titles, descriptions, and Open Graph imagery. Demo details are `noindex`. The sitemap includes live published properties and the main pages. Admin pages are `noindex` and disallowed in robots.

Newly published live properties are immediately accessible at `/property/?id=REFERENCE` through the live catalogue. Rebuild to generate their `/properties/REFERENCE/` SEO route and update the sitemap. Static export cannot generate new SEO routes on demand. Canonical and Open Graph content must be checked after configuring your real domain.

For Vercel, import this directory, choose Next.js, use `npm run build`, and set the output directory to `out` if it is not detected automatically. Set the public variables in Vercel before building. Set `ALLOWED_ORIGIN` in Supabase to the final Vercel/custom origin. Keep server-only function secrets in Supabase, not browser code or hosting.json. `.openai/hosting.json` is the private Sites hosting identity and is not needed by Vercel.

Photography uses Unsplash image CDN URLs; the site makes no claim that those photos depict the sample Indian locations. Replace demo content with approved actual property media before public launch. Fonts are loaded from Google Fonts with system fallbacks. Images use responsive dimensions and lazy loading except the hero. Configure your own image/CDN transformations for further live optimisation.

## Validation and verification limits

`npm test` uses a real PostgreSQL WASM engine (PGlite) to apply the actual SQL migrations against representative Auth/Storage schemas. It checks anonymous/private access denial, non-admin approval denial, admin approval, draft isolation, repeat approval, public publication, private-field exclusion, lead updates, unpublishing, and the persistent rate limit. Zod tests exercise mobile, consent, spam, seller and site-visit validation.

`scripts/browser-qa.mjs` tests the exported site using local Chrome. Serve `out/` first, then run `node scripts/browser-qa.mjs`. Set `CHROME_PATH` if Chrome is installed elsewhere. It checks desktop/mobile layout, searching, details, seller steps, demo acknowledgement, buyer/contact forms, site-visit reference forwarding, admin setup and mobile navigation. Screenshots are local QA artifacts and ignored by Git.

Local tests do not replace live verification of Supabase Auth, actual hosted Storage policies, Edge Function execution, CORS, and business WhatsApp delivery. After configuring a staging Supabase project, submit one buyer enquiry, seller submission with images, general contact, and site visit; verify they appear only to an authorized admin, approve/publish/unpublish the seller draft, and verify anonymous data access. Then confirm the official WhatsApp, phone, and email destinations.

Before a public business launch, provide actual inventory, official contacts, a confirmed privacy/retention policy, and relevant business disclosures. No client reviews, certifications, availability claims, or company history have been fabricated.

Implementation references: [Next static export](https://nextjs.org/docs/app/guides/static-exports), [Supabase Edge Function configuration](https://supabase.com/docs/guides/functions/function-configuration), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security).
