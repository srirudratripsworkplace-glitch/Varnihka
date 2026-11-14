import { test } from "node:test";
import assert from "node:assert/strict";
import { business, whatsapp, enquiryMessage } from "../src/lib/business";
import { enquirySchema } from "../src/lib/validation";
test("WhatsApp uses configured destination and encodes property title/reference", () => {
  const original = business.whatsapp;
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
test("Buyer details are formatted for a visitor-controlled WhatsApp message", () => {
  const data = enquirySchema.parse({
    kind: "Buy",
    name: "Test Buyer",
    phone: "9876543210",
    location: "Hyderabad",
    budget: "₹50 Lac – ₹1 Cr",
    requirements: "A quiet home & garden",
    consent: "on",
    website: "",
    reference: "VP-1001",
  });
  const text = enquiryMessage(data, { id: "VP-1001", title: "Example villa" });
  assert.match(text, /Name: Test Buyer/);
  assert.match(text, /Mobile: 9876543210/);
  assert.match(text, /Budget: ₹50 Lac – ₹1 Cr/);
  assert.match(text, /Example villa \(VP-1001\)/);
  assert.equal(text.includes("website:"), false);
  assert.equal(text.includes("consent:"), false);
  const url = new URL(whatsapp(text));
  assert.equal(url.searchParams.get("text"), text);
});
test("Seller message includes property details without pretending a submission was saved", () => {
  const data = enquirySchema.parse({
    kind: "Sell",
    name: "Test Seller",
    phone: "9876543210",
    location: "Kokapet",
    title: "Example plot",
    address: "Address shared in WhatsApp",
    city: "Hyderabad",
    district: "Rangareddy",
    state: "Telangana",
    pin: "500001",
    area: "2400",
    unit: "sq ft",
    price: "7200000",
    type: "Residential Plots",
    consent: "on",
  });
  const text = enquiryMessage(data);
  assert.match(text, /Area: 2400 sq ft/);
  assert.match(text, /Expected price \(INR\): 7200000/);
  assert.match(text, /Property address: Address shared in WhatsApp/);
  assert.match(text, /attach property photos/);
  assert.equal(text.includes("Pending Review"), false);
});
