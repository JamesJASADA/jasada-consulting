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

console.log("\n[6b] Homepage: structure, history and Why JASADA?");
// Tags become spaces in visibleText; close the gap before punctuation that follows a link.
const home = text("/").replace(/\s+([.,;:!?])/g, "$1");
const homeHtml = pages["/"];
const occurrences = (needle) => home.split(needle).length - 1;

// Section landmarks and navigation
for (const id of ["capabilities", "products", "history", "why-jasada", "contact"]) {
  check(new RegExp(`<section[^>]+id="${id}"`).test(homeHtml), `homepage has section #${id}`);
  check(homeHtml.includes(`href="/#${id}"`), `navigation links to /#${id}`);
}
check(/aria-label="Open navigation menu"/.test(homeHtml), "mobile navigation menu button is present");
check(/class="site-header-cta"/.test(homeHtml), "header has a Contact us call to action");

// Complete history: lead is visible once; the expandable narrative continues from it
const lead = "James A. Sanders and Diversified Associates (JASADA) was started in 1983 with the goal to deliver value to our customers.";
check(occurrences(lead) === 1, "history introduction appears exactly once");
const details = homeHtml.match(/<details class="jh-history__more">([\s\S]*?)<\/details>/);
check(Boolean(details), "complete history is a native details element");
const narrative = details ? visibleText(details[1]) : "";
check(!narrative.includes("started in 1983"), "expanded history does not repeat the introduction");
for (const phrase of [
  "The long-term goal is to make any JASADA venture the measurement by which other businesses measure their competition",
  "Ventures have included wholesaling, software with a Jeopardy controller for Desert Shadows Elementary School in Arizona, inventory control for Hazelwood Enterprises in New Mexico, and, in January 1989, JASADA, Inc. was created to become an IBM Application Specialist Firm with its first customer being Futures for Children",
  "did work for the New Mexico Horse Racing Commission",
  "This package was sold to Washington State's Horse Racing Commission",
  "JASADA, Inc. became an IBM Authorized Marketing Assistant with the contract and sale to Washington State",
  "These IBM relationships are part of JASADA, Inc.'s history and do not represent current IBM authorizations",
  "The JASADA logo represents a diversified approach with unified operating entities",
  "JASADA Trucking, Inc. was the first member of the 2012 renewed direction of the original JASADA partnership, followed by JASADA Venture Capital, LLC",
  "JASADA Trucking, Inc. was later sold, and JASADA Venture Capital, LLC was later shut down",
  "The JASADA emblem was originally registered with the State of New Mexico's Secretary of State in February 1989",
]) {
  check(
    home.includes(phrase),
    `history narrative includes "${phrase.slice(0, 60)}${phrase.length > 60 ? "..." : ""}"`,
  );
}
check(
  !/IBM Application Specialist Firm[^.]*\b(is|are) (a|an|currently)\b/i.test(home) &&
    !/(currently|is now|remains) an? IBM/i.test(home),
  "no wording presents IBM relationships as current",
);

// Timeline
const timelineItems = homeHtml.match(/class="jh-timeline__item[ "]/g) ?? [];
check(timelineItems.length === 7, `timeline has 7 milestones (${timelineItems.length})`);
check(!/jh-tag|>Historical</.test(homeHtml), "timeline has no Historical badges");
check(occurrences("was later sold") === 2 && occurrences("was later shut down") === 2, "sale of JASADA Trucking and closure of Venture Capital are stated (timeline and narrative)");
for (const phrase of ["1983", "January 1989", "February 1989", "2012", "Today"]) {
  check(
    new RegExp(`<p class="jh-timeline__when"><span>${phrase}</span>`).test(homeHtml),
    `timeline includes the ${phrase} milestone`,
  );
}
check(home.includes("Historical IBM relationships do not represent current IBM authorizations"), "timeline note states IBM relationships are not current authorizations");

// Arizona trade name (1983) and New Mexico emblem (1989) registrations
for (const phrase of [
  "The JASADA trade name was first used on September 2, 1983, and was registered with the Arizona Secretary of State on September 20, 1983",
  "The Arizona Certificate of Trade Name was issued on September 23, 1983, under trade name registration number 49709",
  "This is a historical record of the 1983 Arizona trade name registration",
  "The emblem consists of five three-dimensional figures",
  "This New Mexico emblem registration is separate from the 1983 Arizona trade name registration",
]) {
  check(home.includes(phrase), `narrative states: "${phrase.slice(0, 70)}..."`);
}
const timeline1983 = homeHtml.match(/<li class="jh-timeline__item">\s*<p class="jh-timeline__when"><span>1983<\/span>[\s\S]*?<\/li>/);
const t83 = timeline1983 ? visibleText(timeline1983[0]) : "";
for (const fact of ["September 2, 1983", "September 20, 1983", "September 23, 1983", "49709", "Arizona Secretary of State"]) {
  check(t83.includes(fact), `1983 milestone includes "${fact}"`);
}
check(/five three-dimensional figures/.test(visibleText(homeHtml.match(/<p class="jh-timeline__when"><span>February 1989<\/span>[\s\S]*?<\/li>/)?.[0] ?? "")), "February 1989 milestone describes the five three-dimensional figures");
check(occurrences("49709") === 2, "registration number appears in the timeline and the narrative only");
check(
  !/(is|remains|currently) (an? )?(active|valid|current)[^.]*registration|registration[^.]*(remains|is still|currently) (active|valid|in effect)|registered trademark/i.test(home),
  "no wording implies either registration is current or active",
);

// Presentation refinements
check(/JASADA · Established 1983/.test(home), 'hero eyebrow reads "JASADA · Established 1983"');
check(/Copyright © 1983–2026 JASADA, LLC — All rights reserved\./.test(home), "copyright reads 1983–2026 JASADA, LLC");
check(/JASADA, LLC/.test(home), "JASADA, LLC is still identified as the operating company");

// Why JASADA?
check(/<h2[^>]*>Why JASADA\?<\/h2>/.test(homeHtml), "section is titled Why JASADA?");
for (const sentence of [
  "Business partners are key—that's why when it comes to partner and client selection, we're choosy.",
  "We want to give each of you the time and guidance you deserve.",
  "Whether you're seeking a strategic alliance with the right partner or a special skillset or tool, contact us today.",
  "Together we'll create and refine your plan for success.",
  "We didn't get there alone. And neither will you.",
]) {
  check(occurrences(sentence) === 1, `original sentence kept once: "${sentence.slice(0, 50)}..."`);
}
check(!/call us/i.test(home), 'homepage does not say "call us"');
check(!/Why Us\?/.test(home), 'homepage no longer uses the "Why Us?" heading');
check(/<a[^>]+href="#contact"[^>]*>contact us today<\/a>/.test(homeHtml), '"contact us today" links to #contact');
check(!/Speciliast/i.test(home), "homepage has no known history typos");

// Products and capabilities
check(home.includes("Youth Sports Site is a JASADA platform designed to help independent youth sports organizations manage their websites, teams, rosters, schedules, documents and member communications."), "products section uses the approved Youth Sports Site description");
for (const href of ["/youth-sports-site", "/youth-sports-site/privacy", "/youth-sports-site/terms", "/youth-sports-site/sms-terms", "/youth-sports-site/support"]) {
  check(homeHtml.includes(`href="${href}"`), `homepage links to ${href}`);
}
check(/Business consulting/.test(home) && /Technology solutions/.test(home) && /Strategic alliances/.test(home), "three capability cards are present");

// Scope protection
for (const path of ALL_PAGES) {
  check(!/knockout/i.test(pages[path]), `${path} has no Knockouts reference`);
}
check(
  !/testimonial|customers served|clients served|award[- ]winning|certified|partner(ed)? with (IBM|Microsoft|Google)/i.test(home),
  "homepage makes no testimonial, customer-count, certification or partnership claims",
);

console.log("\n[7] robots.txt and sitemap.xml");
check(/Allow: \//.test(pages["/robots.txt"]), "robots.txt allows crawling");
check(/Sitemap: https:\/\/jasada\.com\/sitemap\.xml/.test(pages["/robots.txt"]), "robots.txt references the sitemap");
for (const path of ALL_PAGES) {
  const loc = `<loc>https://jasada.com${path === "/" ? "" : path}</loc>`;
  check(pages["/sitemap.xml"].includes(loc), `sitemap lists ${path}`);
}

console.log(`\n${failures === 0 ? "ALL CHECKS PASSED" : `${failures} CHECK(S) FAILED`}`);
process.exit(failures === 0 ? 0 : 1);
