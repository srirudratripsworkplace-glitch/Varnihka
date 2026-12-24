# Hostinger deployment

Hostinger runs the Node application from its Git deployment checkout. The app serves the built Next.js export and `/api` from one origin; MySQL is accessed only by the server.

1. In hPanel set the app framework/runtime to Node.js 22, build command to `npm run build`, output directory to `out`, and entry file to `hostinger-start.mjs`. Hostinger currently auto-detects Next.js and starts its Next server, which does not serve this project's custom MySQL API.
2. Configure the Hostinger environment with `DATABASE_URL`, a long random `SESSION_SECRET`, and `NODE_ENV=production`. Uploads default to `$HOME/varnikha-uploads`, outside the replaceable builds; set `UPLOAD_DIR` to another absolute persistent writable path if needed. Keep storage separate from Hostinger managed `hbuilds/current`, `hbuilds/last-source`, and `public_html/.htaccess`.
3. Set `NEXT_PUBLIC_SITE_URL=https://select-cornflowerblue-cat-21.hostingersite.com` and leave `NEXT_PUBLIC_API_BASE_URL` unset so the built frontend calls same-origin `/api`.
4. `hostinger-start.mjs` applies pending migrations, inserts ten clearly labeled illustrative preview listings with varied images, then starts the API and static site server. The seed is safe to rerun and updates only its own `WEB-DEMO-*` records. Each card and detail page labels these as demo content; prices, images, and availability are examples, not verified offers.
5. Create the first admin in the same environment by temporarily setting `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` of at least 14 characters, then running `npm run admin:setup`. Remove the temporary password afterward.
6. Let the existing GitHub integration deploy the pushed `main` commit. Do not copy a separate repository into a live managed directory.
7. Verify `GET /api/health`, property browsing, individual property URLs, admin login, property CRUD, enquiries, and image upload/display over HTTPS. Check Hostinger's app logs for startup or database errors.

The database URL and session secret must stay in the server environment and never be exposed in the frontend build. Image uploads persist only when `UPLOAD_DIR` points outside Hostinger's replaceable build directories.
