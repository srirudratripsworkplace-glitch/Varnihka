import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createConnection } from "../backend/src/mysql.mjs";

try {
  const raw = await readFile("backend/.env", "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^("|')(.*)\1$/, "$2");
  }
} catch { /* production uses the Hostinger environment */ }

const db = await createConnection();
try {
  await db.execute(`CREATE TABLE IF NOT EXISTS schema_migrations (
    migration VARCHAR(190) PRIMARY KEY,
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);
  const migrationsDir = resolve("database/migrations");
  const files = (await readdir(migrationsDir)).filter((name) => /^\d+_[a-z0-9_-]+\.sql$/i.test(name)).sort();
  const requirements = {
    "001_initial.sql": { tables: ["admins", "properties", "property_images", "enquiries", "customer_reviews", "website_settings", "admin_activity_logs", "api_rate_limits"], columns: ["properties.property_reference", "properties.slug", "properties.amenities"] },
    "002_builder_projects.sql": { tables: ["builders", "property_views", "site_visits"], columns: ["properties.builder_id", "properties.launch_status", "properties.possession_date"] },
    "003_builder_profile.sql": { tables: [], columns: ["builders.tagline", "builders.description", "builders.website_url", "builders.logo_path"] },
    "004_builder_approval_workflow.sql": { tables: [], columns: ["builders.account_status", "builders.reviewed_at", "builders.review_notes", "properties.review_status", "properties.review_notes", "properties.reviewed_at"] },
  };
  const [tableRows] = await db.query("SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = DATABASE()");
  const [columnRows] = await db.query("SELECT TABLE_NAME, COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE()");
  const tableNames = new Set(tableRows.map((row) => row.TABLE_NAME));
  const columnNames = new Set(columnRows.map((row) => `${row.TABLE_NAME}.${row.COLUMN_NAME}`));
  for (const filename of files) {
    const [applied] = await db.execute("SELECT migration FROM schema_migrations WHERE migration = ?", [filename]);
    if (applied.length) {
      console.log(`Already applied: ${filename}`);
      continue;
    }
    const required = requirements[filename];
    if (required) {
      const complete = required.tables.every((table) => tableNames.has(table)) && required.columns.every((column) => columnNames.has(column));
      const partial = required.tables.some((table) => tableNames.has(table)) || required.columns.some((column) => columnNames.has(column));
      if (complete) {
        await db.execute("INSERT INTO schema_migrations(migration) VALUES(?)", [filename]);
        console.log(`Recorded as already installed: ${filename}`);
        continue;
      }
      if (partial) throw new Error(`Existing database schema is only partially compatible with ${filename}; inspect it before applying migrations.`);
    }
    const source = await readFile(resolve(migrationsDir, filename), "utf8");
    const statements = source.split(/;\s*(?:\r?\n|$)/).map((sql) => sql.trim()).filter(Boolean);
    for (const statement of statements) await db.query(statement);
    await db.execute("INSERT INTO schema_migrations(migration) VALUES(?)", [filename]);
    console.log(`Applied: ${filename}`);
  }
} finally {
  await db.end();
}
