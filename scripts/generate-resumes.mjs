/**
 * Export the /resume page variants to PDF files in public/resumes/.
 *
 * Usage (with the site running, e.g. `npm run dev`):
 *   npm run resumes                       # uses http://localhost:3000
 *   npm run resumes -- http://localhost:3003
 *
 * Uses your installed Google Chrome. Override with CHROME_PATH if needed.
 */
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer-core";

const base = process.argv[2] ?? "http://localhost:3000";
const chrome =
  process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const variants = [
  { id: "backend", file: "public/resumes/hilkiah-edem-backend-software-engineer.pdf" },
  { id: "fullstack", file: "public/resumes/hilkiah-edem-full-stack-software-engineer.pdf" },
];

await mkdir("public/resumes", { recursive: true });
const browser = await puppeteer.launch({ executablePath: chrome, headless: true });
try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  for (const v of variants) {
    await page.goto(`${base}/resume#${v.id}`, { waitUntil: "networkidle0" });
    await page.waitForSelector(".resume-sheet");
    await new Promise((r) => setTimeout(r, 600));
    await page.emulateMediaType("print");
    await page.pdf({ path: v.file, format: "A4", printBackground: true, preferCSSPageSize: true });
    await page.emulateMediaType(null);
    console.log(`✓ ${v.file}`);
  }
} finally {
  await browser.close();
}
