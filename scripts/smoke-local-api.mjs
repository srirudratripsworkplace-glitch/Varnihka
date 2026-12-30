import { spawn } from "node:child_process";
import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { createConnection, mysqlOptions } from "../backend/src/mysql.mjs";

for (const line of readFileSync("backend/.env", "utf8").split(/\r?\n/)) {
  const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
  if (match && process.env[match[1]] === undefined) process.env[match[1]] = match[2].replace(/^("|')(.*)\1$/, "$2");
}

const port = 18137;
const databaseConfig = mysqlOptions();
if (process.env.NODE_ENV === "production" || !["localhost", "127.0.0.1", "::1"].includes(databaseConfig.host)) {
  throw new Error("This smoke test is restricted to a local MySQL database.");
}
const origin = `http://127.0.0.1:${port}`;
const uploadDir = mkdtempSync(join(tmpdir(), "varnikha-api-smoke-"));
const email = `api-smoke-${randomBytes(5).toString("hex")}@example.invalid`;
const password = randomBytes(24).toString("base64url");
const scrypt = promisify(scryptCallback);
const salt = randomBytes(16).toString("hex");
const hash = Buffer.from(await scrypt(password, salt, 64)).toString("hex");
const db = await createConnection();
let api;
let enquiryId;
let propertyId;
let sessionCookies = new Map();

function absorbCookies(headers) {
  for (const value of headers.getSetCookie()) {
    const [pair] = value.split(";");
    const separator = pair.indexOf("=");
    if (separator > 0) sessionCookies.set(pair.slice(0, separator), pair.slice(separator + 1));
  }
}
function cookieHeader() { return [...sessionCookies].map(([key, value]) => `${key}=${value}`).join("; "); }
async function json(response) {
  const body = await response.json();
  if (!response.ok) throw new Error(`${response.status} ${body.error || "Request failed"}`);
  return body;
}
async function request(path, { method = "GET", body, authenticated = true, isForm = false } = {}) {
  const headers = {};
  if (authenticated && method !== "GET") headers["X-CSRF-Token"] = sessionCookies.get("csrf") || "";
  if (authenticated && sessionCookies.size) headers.Cookie = cookieHeader();
  if (body && !isForm) headers["Content-Type"] = "application/json";
  const response = await fetch(`${origin}/api${path}`, { method, headers, body: body && !isForm ? JSON.stringify(body) : body });
  absorbCookies(response.headers);
  return { response, body: await json(response) };
}

try {
  await db.execute("INSERT INTO admins(name,email,password_hash,is_active) VALUES(?,?,?,1)", ["Local API Smoke", email, `scrypt$${salt}$${hash}`]);
  api = spawn(process.execPath, ["node-api.mjs"], { cwd: process.cwd(), env: { ...process.env, NODE_ENV: "development", PORT: String(port), API_PORT: String(port), UPLOAD_DIR: uploadDir }, stdio: "inherit" });
  let ready = false;
  for (let attempt = 0; attempt < 50; attempt++) {
    try { const response = await fetch(`${origin}/api/health`); if (response.ok) { ready = true; break; } } catch { /* wait for startup */ }
    await new Promise((resolveWait) => setTimeout(resolveWait, 200));
  }
  if (!ready) throw new Error("Local API did not become ready.");
  const home = await fetch(origin);
  const categoryPage = await fetch(`${origin}/properties?type=Apartments`);
  const categoryApi = await fetch(`${origin}/api/properties?type=Apartments`);
  const detailRoute = await fetch(`${origin}/properties/a-property-reference/`);
  if (!home.ok || !(await home.text()).includes("VARNIKHA")) throw new Error("The Node server did not serve the exported homepage.");
  if (!categoryPage.ok || !categoryPage.headers.get("content-type")?.includes("text/html")) throw new Error("Category navigation did not return the website page.");
  if (!categoryApi.ok || !categoryApi.headers.get("content-type")?.includes("application/json")) throw new Error("Category API did not return JSON.");
  if (!detailRoute.ok || !(await detailRoute.text()).includes("__property-details-require-api-routing__")) throw new Error("Dynamic property pages were not routed to the exported detail shell.");
  console.log("Static homepage and dynamic property route: passed");

  const csrfResponse = await fetch(`${origin}/api/csrf`);
  absorbCookies(csrfResponse.headers);
  const csrf = (await csrfResponse.json()).csrfToken;
  sessionCookies.set("csrf", csrf);
  const login = await fetch(`${origin}/api/admin/login`, { method: "POST", headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf, Cookie: cookieHeader() }, body: JSON.stringify({ email, password }) });
  const loggedIn = await json(login);
  absorbCookies(login.headers);
  sessionCookies.set("csrf", loggedIn.csrfToken);
  console.log("Admin login: passed");

  const created = await request("/admin/properties", { method: "POST", body: { title: "Local API smoke property", description: "Temporary local verification listing.", property_type: "Villas", listing_purpose: "Buy", price: 9900000, state: "Telangana", city: "Hyderabad", locality: "Test locality", status: "Published" } });
  propertyId = created.body.data.id;
  const reference = created.body.data.reference;
  console.log("Property create: passed");

  const form = new FormData();
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jgYQAAAAASUVORK5CYII=", "base64");
  form.append("images[]", new Blob([png], { type: "image/png" }), "smoke.png");
  const uploaded = await request(`/admin/properties/${propertyId}/images`, { method: "POST", body: form, isForm: true });
  const imageUrl = uploaded.body.data.images[0];
  const imageResponse = await fetch(imageUrl);
  if (!imageResponse.ok || imageResponse.headers.get("content-type") !== "image/png") throw new Error("Uploaded property image was not served.");
  console.log("Image upload and retrieval: passed");

  await request(`/admin/properties/${propertyId}`, { method: "PUT", body: { title: "Local API smoke property edited", price: 10000000 } });
  const detail = await json(await fetch(`${origin}/api/properties/${reference}`));
  if (detail.data.title !== "Local API smoke property edited") throw new Error("Property edit did not persist.");
  console.log("Property edit and public detail: passed");

  const enquiry = await request("/enquiries", { method: "POST", authenticated: false, body: { name: "API Smoke Contact", phone: "9876543210", email: "smoke@example.invalid", property_reference: reference, message: "Temporary local smoke test." } });
  enquiryId = enquiry.body.data.id;
  const enquiries = await request("/admin/enquiries");
  if (!enquiries.body.data.some((row) => Number(row.id) === Number(enquiryId))) throw new Error("Enquiry was not listed in admin.");
  await request(`/admin/enquiries/${enquiryId}`, { method: "PUT", body: { status: "Contacted" } });
  console.log("Enquiry submit, list, and update: passed");

  await request(`/admin/properties/${propertyId}`, { method: "DELETE", body: {} });
  propertyId = undefined;
  const deleted = await fetch(`${origin}/api/properties/${reference}`);
  if (deleted.status !== 404) throw new Error("Deleted property remained publicly available.");
  console.log("Property delete: passed");
} finally {
  if (api && !api.killed) { api.kill("SIGTERM"); }
  if (enquiryId) await db.execute("DELETE FROM enquiries WHERE id=?", [enquiryId]);
  if (propertyId) await db.execute("DELETE FROM properties WHERE id=?", [propertyId]);
  await db.execute("DELETE FROM admins WHERE email=?", [email]);
  await db.end();
  rmSync(uploadDir, { recursive: true, force: true });
}
