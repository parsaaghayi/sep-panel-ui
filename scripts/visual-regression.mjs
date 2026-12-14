import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const root = process.cwd();
const staticDir = path.join(root, "storybook-static");
const baselineDir = path.join(root, "visual-regression");
const actualDir = path.join(baselineDir, "__actual__");
const diffDir = path.join(baselineDir, "__diff__");
const update = process.argv.includes("--update");
const smokeOnly = process.argv.includes("--smoke");

if (!fs.existsSync(path.join(staticDir, "iframe.html"))) {
  console.error(
    "storybook-static/iframe.html not found. Run `npm run build-storybook` first, then `npm run test:visual`.",
  );
  process.exit(2);
}

// Baselines are platform-specific (font rendering differs between OSes), so the
// file name carries the platform: committing a baseline for your platform
// enables pixel comparison there; missing baselines bootstrap on first run.
const STORIES = [
  { name: "theme-tokens-light", id: "foundation-theme-tokens--light" },
  { name: "theme-tokens-dark", id: "foundation-theme-tokens--dark" },
];
const ALLOWED_DIFF_RATIO = 0.02;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
};

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const relative = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
    const filePath = path.join(staticDir, relative);
    if (!filePath.startsWith(staticDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404).end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME_TYPES[path.extname(filePath)] ?? "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

function candidateExecutables() {
  const candidates = [];
  if (process.env.PLAYWRIGHT_CHROMIUM_PATH) candidates.push(process.env.PLAYWRIGHT_CHROMIUM_PATH);

  const roots = [
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, "ms-playwright"),
    process.env.HOME && path.join(process.env.HOME, ".cache", "ms-playwright"),
    process.env.USERPROFILE && path.join(process.env.USERPROFILE, ".cache", "ms-playwright"),
  ].filter(Boolean);

  const relativePaths =
    process.platform === "win32"
      ? ["chrome-win64/chrome.exe", "chrome-win/chrome.exe", "chrome-headless-shell-win64/chrome-headless-shell.exe"]
      : process.platform === "darwin"
        ? ["chrome-mac/Chromium.app/Contents/MacOS/Chromium"]
        : ["chrome-linux/chrome", "chrome-linux64/chrome", "chrome-headless-shell-linux64/chrome-headless-shell"];

  for (const cacheRoot of roots) {
    if (!fs.existsSync(cacheRoot)) continue;
    for (const entry of fs.readdirSync(cacheRoot)) {
      if (!entry.startsWith("chromium")) continue;
      for (const relative of relativePaths) candidates.push(path.join(cacheRoot, entry, relative));
    }
  }

  if (process.platform === "win32") {
    candidates.push(
      "C:/Program Files/Google/Chrome/Application/chrome.exe",
      "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
      "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
      "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    );
  } else if (process.platform === "darwin") {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
    );
  } else {
    candidates.push("/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser");
  }

  return candidates.filter((candidate) => fs.existsSync(candidate));
}

async function launchBrowser() {
  try {
    return await chromium.launch();
  } catch {
    for (const executablePath of candidateExecutables()) {
      try {
        return await chromium.launch({ executablePath });
      } catch {
        // Try the next candidate.
      }
    }
    throw new Error(
      "No Chromium executable found. Install one with `npx playwright install chromium`, " +
        "install Google Chrome/Microsoft Edge, or set PLAYWRIGHT_CHROMIUM_PATH.",
    );
  }
}

function comparePngs(baselinePath, actualBuffer, name) {
  const baseline = PNG.sync.read(fs.readFileSync(baselinePath));
  const actual = PNG.sync.read(actualBuffer);
  assert.equal(actual.width, baseline.width, `${name}: width changed (${baseline.width} -> ${actual.width})`);
  assert.equal(actual.height, baseline.height, `${name}: height changed (${baseline.height} -> ${actual.height})`);

  const diff = new PNG({ width: baseline.width, height: baseline.height });
  const differingPixels = pixelmatch(baseline.data, actual.data, diff.data, baseline.width, baseline.height, {
    threshold: 0.1,
  });
  const ratio = differingPixels / (baseline.width * baseline.height);
  if (ratio > ALLOWED_DIFF_RATIO) {
    fs.mkdirSync(diffDir, { recursive: true });
    fs.writeFileSync(path.join(diffDir, `${name}.${process.platform}.png`), PNG.sync.write(diff));
  }
  return ratio;
}

fs.mkdirSync(baselineDir, { recursive: true });
fs.mkdirSync(actualDir, { recursive: true });

const { server, port } = await startStaticServer();
const baseUrl = `http://127.0.0.1:${port}`;
let browser;
const failures = [];

try {
  browser = await launchBrowser();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(String(error)));

  for (const story of STORIES) {
    const url = `${baseUrl}/iframe.html?id=${story.id}&viewMode=story`;
    await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    await page.getByRole("button", { name: "Primary" }).waitFor({ state: "visible", timeout: 30000 });
    await page.getByText("Checked option").waitFor({ state: "visible", timeout: 30000 });
    // Let fonts/layout settle so screenshots are deterministic.
    await page.waitForTimeout(750);

    const screenshot = await page.screenshot({ type: "png" });
    const baselineName = `${story.name}.${process.platform}.png`;
    const baselinePath = path.join(baselineDir, baselineName);
    fs.writeFileSync(path.join(actualDir, baselineName), screenshot);

    if (update) {
      fs.writeFileSync(baselinePath, screenshot);
      console.log(`Updated baseline ${baselineName}`);
      continue;
    }
    if (smokeOnly) {
      console.log(`Smoke capture ok: ${baselineName} (${screenshot.length} bytes)`);
      continue;
    }
    if (!fs.existsSync(baselinePath)) {
      fs.writeFileSync(baselinePath, screenshot);
      console.log(`No baseline for ${process.platform}; wrote ${baselineName}. Commit it to enable comparison here.`);
      continue;
    }

    const ratio = comparePngs(baselinePath, screenshot, story.name);
    if (ratio > ALLOWED_DIFF_RATIO) {
      failures.push(`${story.name}: ${(ratio * 100).toFixed(2)}% of pixels differ (allowed ${ALLOWED_DIFF_RATIO * 100}%)`);
    } else {
      console.log(`Match: ${baselineName} (${(ratio * 100).toFixed(3)}% differing pixels)`);
    }
  }

  if (pageErrors.length > 0) {
    failures.push(`Page errors:\n${pageErrors.join("\n")}`);
  }
} finally {
  if (browser) await browser.close();
  server.close();
}

if (failures.length > 0) {
  console.error(`Visual regression failed:\n${failures.join("\n")}`);
  console.error(
    `\nActual captures: ${actualDir} | Diffs: ${diffDir}\nIf the change is intentional, run \`npm run test:visual:update\` and commit the new baselines.`,
  );
  process.exit(1);
}

console.log(
  smokeOnly
    ? "Visual smoke passed: stories render and screenshots were captured."
    : "Visual regression passed.",
);
