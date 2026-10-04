/**
 * Verifies the built homepage against the business brief.
 * Run after `npm run build`:  npm run check:content
 *
 * The expected values below are copied from the brief independently of
 * src/data, so a typo in the data files will be caught here.
 */
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../.next/server/app/index.html", import.meta.url), "utf8");

const expected = {
  "Relaxing / Swedish Massage": { "60 minutes": 60, "90 minutes": 75, "120 minutes": 100 },
  "Deep Tissue Massage": { "60 minutes": 60, "90 minutes": 75, "120 minutes": 100 },
  "Back, Neck &amp; Shoulder Massage": { "30 minutes": 30 },
  "Manual Lymphatic Drainage": { "60 minutes": 65, "90 minutes": 80 },
  "Brazilian Lymphatic Drainage": { "60 minutes": 70, "90 minutes": 85 },
  "Post-Operative Massage": { "Per session": 75, "Package of 10 sessions": 650 },
  "Hot Stone Massage": { "60 minutes": 70, "90 minutes": 85 },
  "Cupping Therapy": { "60 minutes": 70, "90 minutes": 85 },
};

const failures = [];
const check = (ok, msg) => {
  if (ok) console.log(`  ✓ ${msg}`);
  else {
    console.log(`  ✗ ${msg}`);
    failures.push(msg);
  }
};

console.log("Treatments and prices");
const articles = [...html.matchAll(/<article[^>]*>([\s\S]*?)<\/article>/g)].map((m) => m[1]);
check(articles.length === 8, `8 treatments rendered (found ${articles.length})`);

for (const [name, prices] of Object.entries(expected)) {
  const article = articles.find((a) => new RegExp(`<h4[^>]*>${name.replace(/[/]/g, "\\/")}</h4>`).test(a));
  if (!article) {
    check(false, `${name} is present`);
    continue;
  }
  const rows = [...article.matchAll(/<dt[^>]*>(.*?)<\/dt>.*?<dd[^>]*>£(\d+)<\/dd>/g)].map((m) => [m[1].replace(/<[^>]*>/g, "").trim(), Number(m[2])]);
  const actual = Object.fromEntries(rows);
  const same =
    rows.length === Object.keys(prices).length &&
    Object.entries(prices).every(([label, price]) => actual[label] === price);
  check(same, `${name}: ${JSON.stringify(actual)}`);

  const wa = article.match(/href="(https:\/\/wa\.me\/447493435599\?text=[^"]+)"/);
  const plainName = name.replace("&amp;", "&");
  check(
    !!wa && decodeURIComponent(wa[1].split("text=")[1].replace(/&amp;/g, "&")).includes(plainName),
    `${plainName}: WhatsApp link includes the treatment name`,
  );
}
check(!/from\s*£/i.test(html), "No “from” prices");
check(!/Post-Operative[\s\S]{0,400}minutes/.test(html.match(/Post-Operative Massage<\/h4>[\s\S]*?<\/article>/)?.[0] ?? ""), "No duration invented for Post-Operative Massage");

console.log("\nContact links");
check(html.includes('href="tel:+447493435599"'), "Telephone link");
check(html.includes("https://wa.me/447493435599?text="), "WhatsApp link");
check(html.includes('href="https://www.instagram.com/brmassagetherapy_/"'), "Instagram link");
check(
  html.includes(
    "https://www.google.com/maps/dir/?api=1&amp;destination=K%20T%20Summit%20House%2C%20100%20Hanger%20Lane%2C%20London%20W5%201EZ",
  ),
  "Google Maps directions link",
);
for (const line of ["100 Hanger Lane", "K T Summit House", "First Floor, Room 7", "London W5 1EZ"]) {
  check(html.includes(line), `Address line: ${line}`);
}
for (const text of ["12 noon–8pm", "10am–6pm", "Closed", "By appointment only."]) {
  check(html.includes(text), `Opening hours: ${text}`);
}

console.log("\nStructured data and content safeguards");
const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
let data = null;
try {
  data = JSON.parse(ld?.[1] ?? "");
} catch {}
check(!!data, "JSON-LD present and valid");
check(data && !("aggregateRating" in data) && !("review" in data), "No ratings or reviews in structured data");
check(!/before|after\.jpg/i.test(html.match(/\/images\/[^"' ]+/g)?.join(" ") ?? ""), "No before-and-after images used");
check(!/detox|weight loss|weight-loss|guarantee/i.test(html), "No detox, weight-loss or guarantee claims");
check(/lang="en-GB"/.test(html), "Page language is en-GB");

console.log(failures.length ? `\n${failures.length} check(s) failed.` : "\nAll checks passed.");
process.exit(failures.length ? 1 : 0);
