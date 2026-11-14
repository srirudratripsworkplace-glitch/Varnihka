# Varnikha Properties

A modern real estate website with Manrope/Inter typography, navy and gold branding, responsive property discovery and direct WhatsApp enquiries.

## Current behaviour: WhatsApp only

All buyer, seller, general contact and site-visit forms validate details in the browser, then open a prepared WhatsApp message addressed to **7207887445**. The visitor reviews the message and taps **Send** in WhatsApp. The website cannot confirm delivery and never displays a false receipt acknowledgement.

There is no active enquiry database, authentication, file upload or admin dashboard. Supabase credentials are ignored by the website. Backend code and SQL migrations from the earlier implementation remain as inactive reference material; they are not deployed by GitHub Pages or called by the public site.

Photos must be attached directly inside WhatsApp. There is no website photo picker or upload. Form details and shortlists are held only in page memory, not localStorage, sessionStorage or cookies. Refreshing clears them. WhatsApp handles messages after the visitor chooses to send them. Ordinary host request logs and external image/font services operate independently; the website does not send enquiry values to them.

The catalogue contains clearly labelled property inspiration. Images, locations and prices are illustrative, not verified offers for sale. Replace entries in `src/lib/data.ts` with approved actual inventory when available.

## Local development

Requires Node.js 22+.

```powershell
cd D:\Varnikha\varnikha-properties
npm.cmd install
npm.cmd run dev
```

Open http://localhost:3000. Development uses `.next-dev/` and production uses `.next/`, so builds do not overwrite an active development server's chunks.

```sh
npm run typecheck
npm test
npm run build
```

The static export is `out/`. `node scripts/serve.mjs` serves it; `PORT` selects a different preview port.

## Public GitHub website

Repository: https://github.com/srirudratripsworkplace-glitch/Varnihka

The workflow `.github/workflows/deploy.yml` builds and deploys the site on pushes to `main`. GitHub Pages must be enabled with **GitHub Actions** as its source. The workflow supplies the repository base path and canonical site URL. All navigation, form searches, fonts, images and favicon support the project subdirectory.

The expected public Pages address is https://srirudratripsworkplace-glitch.github.io/Varnihka/ after GitHub reports a successful deployment. Visitors do not need your computer running or access to your network.

For a custom domain, Vercel, or root-level Sites hosting, leave `NEXT_PUBLIC_BASE_PATH` empty. Set `NEXT_PUBLIC_SITE_URL` to the deployed origin. For a GitHub project site, set the base path to `/Varnihka` and the site URL to the full project URL. Values are applied at build time.

## Configuration

| Variable | Default / purpose |
| --- | --- |
| `NEXT_PUBLIC_BUSINESS_WHATSAPP` | `917207887445` |
| `NEXT_PUBLIC_BUSINESS_PHONE` | `+917207887445` |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Empty until an official email is provided |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, supplied automatically by Pages workflow |
| `NEXT_PUBLIC_BASE_PATH` | Empty for root hosting, `/Varnihka` for GitHub Pages |

## Validation

`npm test` checks input validation and WhatsApp message formatting; archived SQL access rules are also exercised in an in-memory PostgreSQL engine without a database service. `scripts/browser-qa.mjs` checks buyer/seller/contact/site-visit WhatsApp handoffs, privacy and responsive navigation. WhatsApp is intercepted during QA so no real messages are sent. It asserts there are no enquiry HTTP writes, storage uploads, cookies, localStorage or sessionStorage.

`node scripts/responsive-qa.mjs` checks the main pages at 11 widths from 320px to 1920px. Run against a served static export and set `QA_BASE_URL` for the correct port and optional base path. `CHROME_PATH` selects the local Chrome executable.

Photography loads from Unsplash and fonts from Google Fonts. Sample property galleries are visual examples and do not claim to represent verified Indian property listings. The privacy page describes the actual WhatsApp-only flow.
