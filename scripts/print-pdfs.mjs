// Makes cover.pdf and pages.pdf for an order.
//
//   npm run print -- NC-12345 [--force]
//
// Needs NCHETA_PRINT_KEY (the same value the site has) and Google Chrome on this computer.
// NCHETA_PRINT_FROM is the site to read from, http://localhost:3000 unless set.
// Files go to print-files/<order>/. They hold a customer's photos: don't commit or share them.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright-core";

const [order, flag] = process.argv.slice(2);
const key = process.env.NCHETA_PRINT_KEY ?? "";
const site = (process.env.NCHETA_PRINT_FROM ?? "http://localhost:3000").replace(/\/$/, "");

if (!/^NC-\d+$/.test(order ?? "") || (flag && flag !== "--force")) fail("Usage: npm run print -- NC-12345 [--force]");
if (key.length < 24) fail("Set NCHETA_PRINT_KEY (24 characters or more), here and on the site.");

function fail(message) {
  console.error(message);
  process.exit(1);
}

const out = path.join("print-files", order);
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL ?? "chrome" });
let held = false;
try {
  const context = await browser.newContext();
  // A cookie rather than a header, so the key is never sent to file storage or font hosts.
  await context.addCookies([{ name: "ncheta_print", value: key, url: site, httpOnly: true, sameSite: "Lax" }]);
  await mkdir(out, { recursive: true });

  for (const part of ["cover", "pages"]) {
    const page = await context.newPage();
    const response = await page.goto(`${site}/admin/orders/print?order=${order}&part=${part}`, { timeout: 180_000 });
    if (!response?.ok() || !page.url().includes("/admin/orders/print")) {
      throw new Error("The site would not show the print sheets. Check the order number and that both sides have the same NCHETA_PRINT_KEY.");
    }
    const ready = page.locator("[data-print-ready]");
    await ready.waitFor({ state: "attached", timeout: 600_000 });
    const problems = JSON.parse((await ready.getAttribute("data-problems")) ?? "[]");
    for (const p of problems) console.log(`${part}: ${p.blocks ? "STOP  " : "check "}${p.text}`);
    if (problems.some((p) => p.blocks) && !flag) {
      held = true;
    } else {
      const file = path.join(out, `${part}.pdf`);
      await page.pdf({ path: file, preferCSSPageSize: true, printBackground: true, timeout: 600_000 });
      console.log(`Made ${file}`);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
if (held) fail("Not made: fix the lines marked STOP, or add --force to make a proof that must not be sent to the printer.");
