import { chromium } from "file:///C:/Users/Thou%20Le-Monde/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";

const root = "C:/Users/Thou Le-Monde/Documents/Codex/2026-06-18/bullet-point-mind-map-summarize";
const appPath = `${root}/outputs/csms-mvp/index.html`;
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];

page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});

await page.goto(`file:///${appPath.replaceAll(" ", "%20")}`);
await page.waitForLoadState("domcontentloaded");

const title = await page.locator("#pageTitle").textContent();
for (const label of ["บริษัท", "พนักงาน", "คัดกรอง", "อบรม", "Work Request", "บัตร", "Gate Scan", "รายงาน"]) {
  await page.getByRole("button", { name: label }).click();
  await page.waitForTimeout(80);
}

await page.getByRole("button", { name: "Gate Scan" }).click();
await page.locator('input[name="code"]').fill("CARD-0001");
await page.getByRole("button", { name: /Scan/ }).click();
await page.waitForTimeout(150);
const gateText = await page.locator("#gateResult").innerText();

await page.screenshot({ path: `${root}/work/csms-desktop.png`, fullPage: true });
await page.setViewportSize({ width: 390, height: 900 });
await page.getByRole("button", { name: "Dashboard" }).click();
await page.screenshot({ path: `${root}/work/csms-mobile.png`, fullPage: true });

await browser.close();

console.log(JSON.stringify({ title, gateText, errors }, null, 2));
