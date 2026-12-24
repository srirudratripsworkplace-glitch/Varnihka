// Hostinger's Node.js entry point: prepare the MySQL schema and preview content,
// then serve the static Next.js export together with the API.
await import("./scripts/migrate.mjs");
await import("./scripts/seed-admin-projects.mjs");
await import("./node-api.mjs");
