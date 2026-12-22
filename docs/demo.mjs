/**
 * The recording at the top of the README. Regenerate it from the repo root with:
 *
 *   npm run build && node docs/demo.mjs
 *
 * It serves the build with next start, walks through the page in Chromium and turns the
 * video into docs/demo.gif. Needs ffmpeg, and Playwright's Chromium once:
 * npx playwright install chromium
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { chromium } from "playwright";

const port = 4185;
const url = `http://127.0.0.1:${port}/`;
const size = { width: 1280, height: 800 };

const server = spawn("node_modules/.bin/next", ["start", "-H", "127.0.0.1", "-p", String(port)], {
  stdio: "ignore",
});
const tmp = await mkdtemp(join(tmpdir(), "br-massage-therapy-demo-"));
const video = join(tmp, "demo.webm");
const browser = await chromium.launch();

try {
  await waitForServer(url);
  const page = await browser.newPage({ viewport: size });
  await page.goto(url, { waitUntil: "networkidle" });
  await loadImages(page);

  await page.screencast.start({ path: video, size });
  await page.screencast.showActions({ duration: 300, style: { title: "display: none" } });
  await page.waitForTimeout(2000);

  // treatments and prices
  await navTo(page, "Treatments");
  await page.waitForTimeout(1500);
  await smoothScroll(page, "#group-lymphatic", 1200);
  await page.waitForTimeout(1500);

  // about, the studio, reviews
  await navTo(page, "About me");
  await page.waitForTimeout(1500);
  await smoothScroll(page, "#studio", 1000);
  await page.waitForTimeout(1500);
  await navTo(page, "Reviews");
  await page.waitForTimeout(1500);

  // how to get there, and the footer
  await navTo(page, "Find Us");
  await page.waitForTimeout(2000);
  await smoothScroll(page, "footer", 1000);
  await page.waitForTimeout(1500);

  await page.screencast.stop();
  toGif(video, "docs/demo.gif");
} finally {
  await browser.close();
  server.kill();
  await rm(tmp, { recursive: true, force: true });
}

async function waitForServer(target) {
  for (let i = 0; i < 100; i++) {
    try {
      if ((await fetch(target)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${target} didn't come up. Did you run npm run build?`);
}

// Load every photo up front, so none pops in during the recording.
async function loadImages(page) {
  await page.evaluate(() =>
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => (img.loading = "eager")),
  );
  await page.waitForFunction(() => [...document.images].every((img) => img.complete));
}

async function navTo(page, name) {
  await page.getByRole("banner").getByRole("link", { name, exact: true }).click();
  // the CSS smooth scroll to the section
  await page.waitForTimeout(800);
}

// Eased scroll that lines the element up under the sticky header, or as far as the page goes.
async function smoothScroll(page, selector, ms) {
  await page.locator(selector).first().evaluate(
    (el, ms) =>
      new Promise((done) => {
        const from = window.scrollY;
        const bottom = document.documentElement.scrollHeight - window.innerHeight;
        const to = Math.min(el.getBoundingClientRect().top + from - 88, bottom);
        const start = performance.now();
        const step = (now) => {
          const t = Math.min((now - start) / ms, 1);
          const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
          window.scrollTo({ top: from + (to - from) * eased, behavior: "instant" });
          if (t < 1) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      }),
    ms,
  );
}

// 900px wide like the README shows it. mpdecimate drops the frames where nothing moves,
// which keeps the photos from blowing up the file, and -final_delay gives back the pause
// at the end that it would otherwise cut.
function toGif(input, output) {
  const filter =
    "fps=12,scale=900:-1:flags=lanczos,mpdecimate,split[a][b];[a]palettegen=stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle";
  const args = ["-y", "-loglevel", "error", "-i", input, "-vf", filter, "-final_delay", "200"];
  execFileSync("ffmpeg", [...args, output], { stdio: "inherit" });
}
