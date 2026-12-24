# Database setup

1. Create a MySQL 8 database and dedicated user with access only to that database.
2. Set `DATABASE_URL` to the private MySQL connection string and `SESSION_SECRET` to a long random value in the server environment. For local development, use ignored `backend/.env`.
3. Run `npm run db:migrate` to apply migrations 001 through 004. The runner tracks applied files in `schema_migrations` and is safe to rerun after successful migrations.
4. Optionally import `database/seeders/development.sql` for local brand defaults. Property content is added through the Admin Projects screen; migrations do not add listings.
5. Create the first Node admin by setting `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique `ADMIN_PASSWORD` of at least 14 characters, then run `npm run admin:setup`. Then use `/admin/login/`.

Migrations define admins, properties, property images, enquiries, reviews, settings, activity/rate tracking, builders, builder projects, and site visits, with foreign keys and indexes. Amenities are stored as JSON on property records. MySQL 8.0.16 or later is recommended for enforced `CHECK` constraints.
