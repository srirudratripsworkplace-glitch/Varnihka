// Hostinger's Node.js entry point: prepare the MySQL schema and
// then serve the static Next.js export together with the API.
await import("./scripts/migrate.mjs");
await import("./scripts/remove-demo-properties.mjs");
await import("./node-api.mjs");
