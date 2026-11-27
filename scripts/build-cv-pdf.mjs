// © 2024-2026 Himanshu Sahni. Licensed under CC BY-NC 4.0.
// https://github.com/hsahni55h/hsahni55h.github.io — Attribution required.

// Prints the /cv page to a PDF with headless Chrome (puppeteer-core + a
// system Chrome, so CI doesn't download a browser).
//
//   node scripts/build-cv-pdf.mjs              serve ./out (after `next build`)
//   node scripts/build-cv-pdf.mjs --url URL    print a running server, e.g. next dev
//
// Writes out/<name>.pdf (when ./out exists) and public/<name>.pdf (gitignored)
// so `next dev` can serve the download too.
// Set CV_PDF_REQUIRED=1 to fail instead of skipping when Chrome is missing.

import { createServer } from "node:http";
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join, resolve } from "node:path";
import puppeteer from "puppeteer-core";

const FILE_NAME = "Himanshu_Sahni_CV.pdf";
const ROOT = resolve(import.meta.dirname, "..");
const OUT = join(ROOT, "out");
const required = process.env.CV_PDF_REQUIRED === "1";

const urlArg = process.argv.indexOf("--url");
const externalUrl = urlArg > -1 ? process.argv[urlArg + 1] : null;

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ];
  return candidates.find((p) => p && existsSync(p));
}

function skip(reason) {
  if (required) {
    console.error(`✖ CV PDF: ${reason}`);
    process.exit(1);
  }
  console.warn(`⚠ CV PDF skipped: ${reason}`);
  process.exit(0);
}

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".txt": "text/plain",
  ".pdf": "application/pdf",
};

/** Minimal static server for the export (maps /cv → cv.html). */
function serveOut() {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const candidates = [path, `${path}.html`, join(path, "index.html")];
    for (const c of candidates) {
      const file = join(OUT, c);
      if (file.startsWith(OUT) && existsSync(file) && statSync(file).isFile()) {
        res.writeHead(200, { "Content-Type": TYPES[extname(file)] ?? "application/octet-stream" });
        res.end(readFileSync(file));
        return;
      }
    }
    res.writeHead(404).end();
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

const executablePath = findChrome();
if (!executablePath) skip("no Chrome found (set CHROME_PATH).");
if (!externalUrl && !existsSync(join(OUT, "cv.html"))) skip("out/cv.html not found; run `next build` first.");

const server = externalUrl ? null : await serveOut();
const url = externalUrl ?? `http://127.0.0.1:${server.address().port}/cv`;

const browser = await puppeteer.launch({ executablePath, headless: true, args: ["--no-sandbox"] });
try {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  await page.setViewport({ width: 1280, height: 1000 });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60_000 });
  // The paper is rendered client-side only after "View CV" is clicked.
  await page.waitForSelector("[data-cv-view]");
  await page.click("[data-cv-view]");
  await page.waitForSelector(".cv-paper", { timeout: 30_000 });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMediaType("print");

  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
  const pages = (Buffer.from(pdf).toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? []).length;

  const targets = [join(ROOT, "public", FILE_NAME)];
  if (existsSync(OUT)) targets.unshift(join(OUT, FILE_NAME));
  for (const t of targets) {
    mkdirSync(resolve(t, ".."), { recursive: true });
    writeFileSync(t, pdf);
  }
  console.log(`✔ CV PDF: ${pages} page(s), ${(pdf.length / 1024).toFixed(0)} KB → ${targets.map((t) => t.replace(`${ROOT}/`, "")).join(", ")}`);
  if (pages > 1) console.warn(`⚠ CV is ${pages} pages; trim the selection in src/content/cv.ts to fit one page.`);
} finally {
  await browser.close();
  server?.close();
}
