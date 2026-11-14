import { test } from "node:test";
import assert from "node:assert/strict";
import { enquirySchema } from "../src/lib/validation";
const buyer = {
  kind: "Buy",
  name: "Sample Buyer",
  phone: "9876543210",
  email: "",
  location: "Hyderabad",
  consent: "on",
  website: "",
};
test("valid buyer enquiry passes without optional email", () =>
  assert.equal(enquirySchema.safeParse(buyer).success, true));
test("invalid mobile, consent and spam fields are rejected", () => {
  for (const patch of [
    { phone: "1234567890" },
    { consent: "" },
    { website: "spam" },
  ])
    assert.equal(
      enquirySchema.safeParse({ ...buyer, ...patch }).success,
      false,
    );
});
test("email preference requires a valid email", () => {
  assert.equal(
    enquirySchema.safeParse({ ...buyer, preference: "Email" }).success,
    false,
  );
  assert.equal(
    enquirySchema.safeParse({
      ...buyer,
      preference: "Email",
      email: "buyer@example.com",
    }).success,
    true,
  );
});
test("seller requires address, title, location details, PIN, price and area", () => {
  assert.equal(
    enquirySchema.safeParse({ ...buyer, kind: "Sell" }).success,
    false,
  );
  const seller = {
    ...buyer,
    kind: "Sell",
    address: "Private address",
    title: "A residential plot",
    city: "Hyderabad",
    district: "Rangareddy",
    state: "Telangana",
    type: "Residential Plots",
    pin: "500001",
    price: "7200000",
    area: "2400",
    unit: "sq ft",
  };
  assert.equal(enquirySchema.safeParse(seller).success, true);
  for (const patch of [
    { pin: "000000" },
    { price: "-1" },
    { area: "0" },
    { address: "" },
  ])
    assert.equal(
      enquirySchema.safeParse({ ...seller, ...patch }).success,
      false,
    );
});
test("site visit requires reference and future date", () => {
  assert.equal(
    enquirySchema.safeParse({ ...buyer, kind: "Site Visit" }).success,
    false,
  );
  assert.equal(
    enquirySchema.safeParse({
      ...buyer,
      kind: "Site Visit",
      reference: "VP-1001",
      date: "2099-01-01",
    }).success,
    true,
  );
  assert.equal(
    enquirySchema.safeParse({
      ...buyer,
      kind: "Site Visit",
      reference: "VP-1001",
      date: "2020-01-01",
    }).success,
    false,
  );
});
