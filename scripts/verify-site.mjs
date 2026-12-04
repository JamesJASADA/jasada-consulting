#!/usr/bin/env node
/**
 * Lightweight content and link verification for the public site.
 * Uses only Node built-ins. Usage:
 *
 *   npm run build && npx next start -p 3100   # in another terminal
 *   BASE_URL=http://localhost:3100 npm run verify:site
 *
 * Checks: routes return 200, links resolve, home anchors exist, no form controls
 * on the product pages, required SMS and privacy disclosures are present, and no
 * placeholder text, private identifiers or unsupported compliance claims appear.
 */

const BASE = (process.env.BASE_URL ?? "http://localhost:3100").replace(/\/$/, "");
const CONTACT = "contact@jasada.com";

const PRODUCT_ROUTES = [
  "/youth-sports-site",
  "/youth-sports-site/privacy",
  "/youth-sports-site/terms",
  "/youth-sports-site/sms-terms",
  "/youth-sports-site/sms-opt-in",
  "/youth-sports-site/support",
];
const ALL_PAGES = ["/", ...PRODUCT_ROUTES];

let failures = 0;
const pass = (m) => console.log(`  PASS  ${m}`);
const fail = (m) => {
  failures += 1;
  console.log(`  FAIL  ${m}`);
};
const check = (cond, m) => (cond ? pass(m) : fail(m));

async function get(path) {
  const res = await fetch(`${BASE}${path}`, { redirect: "manual" });
  return { status: res.status, body: await res.text() };
}

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const pages = {};

console.log(`Verifying ${BASE}\n\n[1] Routes`);
for (const path of [...ALL_PAGES, "/robots.txt", "/sitemap.xml"]) {
  const r = await get(path);
  check(r.status === 200, `${path} returns 200`);
  pages[path] = r.body;
}

console.log("\n[2] Page structure and metadata");
for (const path of ALL_PAGES) {
  const html = pages[path];
  check(/<title>[^<]+<\/title>/.test(html), `${path} has a <title>`);
  check((html.match(/<h1[\s>]/g) ?? []).length === 1, `${path} has exactly one <h1>`);
  check(/<meta name="description"/.test(html), `${path} has a meta description`);
  if (path !== "/") {
    check(
      html.includes(`rel="canonical" href="https://jasada.com${path}"`),
      `${path} has the expected canonical URL`,
    );
  }
}

console.log("\n[3] Links");
const checked = new Set();
for (const path of ALL_PAGES) {
  const hrefs = [...pages[path].matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  for (const raw of hrefs) {
    const href = raw.replace(/&amp;/g, "&");
    if (/^(mailto:|https?:)/.test(href)) continue;
    if (/^\/_next\//.test(href) || /\.(css|ico|jpg|png|svg)$/.test(href)) continue;
    const [p, hash] = href.split("#");
    const target = p === "" ? path : p;
    if (!checked.has(target)) {
      checked.add(target);
      const r = pages[target] ? { status: 200 } : await get(target);
      check(r.status === 200, `link target ${target} resolves (found on ${path})`);
      if (!pages[target]) pages[target] = (await get(target)).body;
    }
    if (hash) {
      const ok = new RegExp(`id="${hash}"`).test(pages[target] ?? "");
      check(ok, `anchor ${target}#${hash} exists (found on ${path})`);
    }
  }
}
for (const path of ALL_PAGES) {
  const mail = [...pages[path].matchAll(/href="mailto:([^"]+)"/g)].map((m) => m[1]);
  check(
    mail.every((m) => m === CONTACT),
    `${path} only uses mailto:${CONTACT} (${mail.length} link(s))`,
  );
}
for (const path of PRODUCT_ROUTES) {
  for (const required of [
    "/youth-sports-site/privacy",
    "/youth-sports-site/terms",
    "/youth-sports-site/sms-terms",
    "/youth-sports-site/support",
  ]) {
    check(
      pages[path].includes(`href="${required}"`),
      `${path} links to ${required}`,
    );
  }
}
check(pages["/"].includes('href="/youth-sports-site"'), "/ links to the product");

console.log("\n[4] Required disclosures");
const text = (p) => visibleText(pages[p]);
const privacy = text("/youth-sports-site/privacy");
check(
  privacy.includes(
    "All the above categories exclude text messaging originator opt-in data and consent; this information won’t be shared with any third parties.",
  ),
  "privacy policy contains the verbatim Twilio non-sharing clause",
);
for (const phrase of ["Google", "retention", "deletion", "youth participant", CONTACT]) {
  check(privacy.toLowerCase().includes(phrase.toLowerCase()), `privacy policy mentions "${phrase}"`);
}
const sms = text("/youth-sports-site/sms-terms");
for (const phrase of [
  "informational and operational",
  "Message frequency varies",
  "Message and data rates may apply",
  "STOP",
  "HELP",
  "START",
  "UNSTOP",
  "not a condition of participation",
  "Wireless carriers are not liable for delayed or undelivered messages",
  "Privacy Policy",
  "Youth Sports Site Text Alerts",
  "practice and game reminders",
  "weather delays and cancellations",
  "mobile number verification",
  CONTACT,
]) {
  check(sms.toLowerCase().includes(phrase.toLowerCase()), `SMS terms mention "${phrase}"`);
}
const optin = text("/youth-sports-site/sms-opt-in");
for (const phrase of [
  "Demonstration mockup",
  "not screenshots of an operational",
  "Message frequency varies",
  "Message and data rates may apply",
  "Consent is voluntary and is not a condition of participation or purchase",
  "SMS Terms",
  "Privacy Policy",
  "does not collect mobile numbers",
]) {
  check(optin.includes(phrase), `opt-in demonstration mentions "${phrase}"`);
}

console.log("\n[5] The demonstration collects nothing");
for (const path of PRODUCT_ROUTES) {
  const html = pages[path];
  check(
    !/<(form|input|textarea|select)[\s>]/i.test(html),
    `${path} contains no form, input, textarea or select elements`,
  );
}
const phones = [...text("/youth-sports-site/sms-opt-in").matchAll(/\(?\d{3}\)?[ -.]\d{3}[ -.]\d{4}/g)].map((m) => m[0]);
check(
  phones.every((p) => /555/.test(p)),
  `only fictional 555 numbers appear on the demonstration (${phones.join(", ") || "none"})`,
);

console.log("\n[5b] Typography");
for (const path of ALL_PAGES) {
  const m = pages[path].match(/<\/(strong|a)>[A-Za-z(]\w{0,12}/);
  check(!m, `${path} has no missing space after an inline tag${m ? ` (found "${m[0]}")` : ""}`);
}

console.log("\n[6] Content hygiene (all pages)");
const banned = [
  [/\bTODO\b|\bTBD\b|\[CONFIRM|lorem ipsum|placeholder/i, "placeholder text"],
  [/coming soon|under construction|Add historical expertise/i, "outdated under-construction wording"],
  [/\bEIN\b|\b\d{2}-\d{7}\b/, "EIN or tax identifier"],
  [/\b\d{1,5} [A-Z][a-z]+ (Street|St\.|Avenue|Ave\.|Road|Rd\.|Blvd|Drive|Dr\.)\b/, "street address"],
  [/API Services User Data Policy|Limited Use/i, "unverified Google compliance claim"],
  [/HIPAA|SOC ?2|ISO ?27001|GDPR|CCPA|COPPA|certified|encrypt|compliant|(?<!cannot )(?<!not )guarantees? (the )?(security|deletion)/i, "unsupported compliance or security claim"],
];
for (const path of ALL_PAGES) {
  const t = text(path);
  for (const [re, label] of banned) {
    const m = t.match(re);
    check(!m, `${path} has no ${label}${m ? ` (found "${m[0]}")` : ""}`);
  }
  const emails = new Set(t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []);
  check(
    [...emails].every((e) => e === CONTACT || e.endsWith("@example.com")),
    `${path} shows no email other than ${CONTACT} (or fictional @example.com)`,
  );
}

console.log("\n[7] robots.txt and sitemap.xml");
check(/Allow: \//.test(pages["/robots.txt"]), "robots.txt allows crawling");
check(/Sitemap: https:\/\/jasada\.com\/sitemap\.xml/.test(pages["/robots.txt"]), "robots.txt references the sitemap");
for (const path of ALL_PAGES) {
  const loc = `<loc>https://jasada.com${path === "/" ? "" : path}</loc>`;
  check(pages["/sitemap.xml"].includes(loc), `sitemap lists ${path}`);
}

console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
