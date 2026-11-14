import { test } from "node:test";
import assert from "node:assert/strict";
import { business, whatsapp } from "../src/lib/supabase";
test("WhatsApp uses configured destination and encodes property title/reference", () => {
  const original = business.whatsapp;
  business.whatsapp = "";
  assert.equal(whatsapp("Hello"), "/contact/?channel=whatsapp");
  business.whatsapp = "+91 00000 00000";
  const url = new URL(whatsapp("Enquiry: Example villa (VP-TEST)"));
  assert.equal(url.hostname, "wa.me");
  assert.equal(url.pathname, "/910000000000");
  assert.equal(
    url.searchParams.get("text"),
    "Enquiry: Example villa (VP-TEST)",
  );
  business.whatsapp = original;
});
