const baseURL = process.env.QA_BASE_URL || "http://127.0.0.1:3000";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(baseURL + "/", { waitUntil: "networkidle" });
await page.screenshot({ path: "qa-desktop.png", fullPage: true });
assert.ok(
  await page
    .getByRole("heading", { name: "Your Property. Our Priority." })
    .count(),
);
await page.locator(".search-widget input[name=location]").fill("Hyderabad");
await page.locator(".search-widget button").click();
await page.waitForURL("**/properties/**");
await page.waitForTimeout(700);
assert.equal(await page.locator(".property-card").count(), 4);
await page.locator(".property-card h3 a").count();
await page.locator(".property-card h3").first().click();
await page.waitForTimeout(700);
assert.ok(await page.locator(".detail-title").count());
await page.goto(baseURL + "/buy/");
await page.locator("[name=name]").fill("Example Buyer");
await page.locator("[name=phone]").fill("9876543210");
await page.locator("[name=location]").fill("Hyderabad");
await page.locator("[name=consent]").check();
await page.getByRole("button", { name: "Send enquiry" }).click();
await page.locator(".form-message[role=alert]").waitFor();
assert.match(
  await page.locator(".form-message[role=alert]").innerText(),
  /nothing has been saved or sent/,
);
await page.goto(baseURL + "/sell/");
await page.locator("[name=name]").fill("Example Seller");
await page.locator("[name=phone]").fill("9876543210");
await page.getByRole("button", { name: "Continue" }).click();
for (const [name, value] of Object.entries({
  title: "Example residential plot",
  location: "Shankarpally",
  city: "Hyderabad",
  district: "Rangareddy",
  state: "Telangana",
  address: "Private example address",
  pin: "500001",
  area: "2400",
  price: "7200000",
}))
  await page.locator(`[name=${name}]`).fill(value);
await page.locator("[name=type]").selectOption("Residential Plots");
await page.getByRole("button", { name: "Continue" }).click();
await page.locator("[name=consent]").check();
await page.locator("input[type=file]").setInputFiles({
  name: "example.png",
  mimeType: "image/png",
  buffer: Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aRZkAAAAASUVORK5CYII=",
    "base64",
  ),
});
assert.equal(await page.locator(".upload-previews img").count(), 1);
await page.getByRole("button", { name: "Submit for review" }).click();
await page.locator(".form-message[role=alert]").waitFor();
assert.match(
  await page.locator(".form-message[role=alert]").innerText(),
  /nothing has been saved or sent/,
);
await page.goto(baseURL + "/contact/?kind=Site+Visit&id=VP-1001");
await page.waitForTimeout(400);
assert.equal(await page.locator("[name=reference]").inputValue(), "VP-1001");
await page.locator("[name=name]").fill("Example Visitor");
await page.locator("[name=phone]").fill("9876543210");
await page.locator("[name=location]").fill("Hyderabad");
await page.locator("[name=date]").fill("2099-01-01");
await page.locator("[name=consent]").check();
await page.getByRole("button", { name: "Send enquiry" }).click();
await page.locator(".form-message[role=alert]").waitFor();
assert.match(
  await page.locator(".form-message[role=alert]").innerText(),
  /nothing has been saved or sent/,
);
await page.goto(baseURL + "/admin/");
assert.ok(
  await page.getByRole("heading", { name: "Admin setup required." }).count(),
);
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(baseURL + "/", { waitUntil: "networkidle" });
for (
  let y = 0;
  y < (await page.evaluate(() => document.body.scrollHeight));
  y += 700
) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(120);
}
await page.waitForTimeout(600);
await page.evaluate(() => window.scrollTo(0, 0));
await page.screenshot({ path: "qa-mobile.png", fullPage: true });
assert.equal(
  await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  ),
  true,
);
await page.getByRole("button", { name: "Toggle navigation" }).click();
await page
  .getByRole("navigation")
  .getByRole("link", { name: "Sell", exact: true })
  .click();
await page.waitForURL("**/sell/");
assert.equal(
  await page.evaluate(
    () => document.documentElement.scrollWidth <= window.innerWidth,
  ),
  true,
);
assert.deepEqual(errors, []);
console.log(
  "PASS: desktop/mobile, search, details, buyer/seller/contact demo forms, visit reference, admin setup and mobile navigation. No browser errors.",
);
await browser.close();
