import { readFileSync } from "node:fs";
import { createConnection } from "../backend/src/mysql.mjs";

try {
  const localEnv = readFileSync("backend/.env", "utf8");
  for (const line of localEnv.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^("|')(.*)\1$/, "$2");
  }
} catch { /* production values are supplied by Hostinger */ }

const db = await createConnection();
try {
  await db.beginTransaction();
  const [result] = await db.execute("DELETE FROM properties WHERE property_reference LIKE 'VP-DEMO-%'");
  await db.execute("DELETE FROM builders WHERE email='sample-builder@varnikha-properties.invalid'");
  await db.commit();
  if (result.affectedRows) console.log(`Removed ${result.affectedRows} seeded demo properties; admin-managed listings were left intact.`);
} catch (error) {
  await db.rollback();
  throw error;
} finally {
  await db.end();
}
