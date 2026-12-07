import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const manifest = JSON.parse(await readFile(new URL("../manifest.webmanifest", import.meta.url), "utf8"));
const studyApi = await readFile(new URL("../api/study.js", import.meta.url), "utf8");
const plannerApi = await readFile(new URL("../api/study-plan.js", import.meta.url), "utf8");
const premiumCss = await readFile(new URL("../assets/mindora-premium.css", import.meta.url), "utf8");
const uiPages = ["index.html","ai-study-tools.html","pdf-study-assistant.html","study-planner.html","study-guides.html","subjects.html","free-study-toolkit.html","dashboard.html","login.html","about.html","contact.html","privacy.html","terms.html","disclaimer.html"];
const uiDocuments = await Promise.all(uiPages.map(async (page) => ({ page, html: await readFile(new URL("../" + page, import.meta.url), "utf8") })));

const checks = [];
function check(name, condition) {
  checks.push({ name, pass: Boolean(condition) });
}
check("HTML document has a doctype", /^<!doctype html>/i.test(html.trimStart()));
check("Mindora branding is present", /<title>[^<]*Mindora[^<]*<\/title>/i.test(html) && /class=["\']brand["\'][^>]*>[\s\S]*?mind[\s\S]*?ora/i.test(html));
check("Web app manifest is valid JSON", Boolean(manifest && manifest.name && manifest.start_url));
check("PWA manifest link exists", /rel=["']manifest["']/.test(html));
check("Shared premium UI stylesheet is linked", html.includes("/assets/mindora-premium.css?v=3"));
check("Premium design tokens are present", ["--mx-bg:", "--mx-cyan:", "--mx-violet:", ".mindora-mobile-dock"].every((token) => premiumCss.includes(token)));
check("Homepage primary navigation is present", ["/subjects.html", "/study-guides.html", "/study-planner.html", "/dashboard.html"].every((href) => html.includes(href)));
check("Homepage redesigned hero is present", html.includes("mx-home-hero") && html.includes("Make every study session") && html.includes("mx-hero-product"));
check("Homepage quick-start cards are present", html.includes("mx-start-grid") && ["/subjects.html", "#ai-study", "/study-planner.html", "/dashboard.html"].every((href) => html.includes(href)));
check("Complete rebuilt stylesheet is linked on every page", uiDocuments.every(({ html: pageHtml }) => pageHtml.includes("/assets/mindora-rebuild.css?v=2") && /<body[^>]*class=["\'][^"\']*mx-rebuilt/i.test(pageHtml)));
const rebuildCss = await readFile(new URL("../assets/mindora-rebuild.css", import.meta.url), "utf8");
check("Rebuild design system covers navigation, cards, forms and mobile layouts", ["--mx-bg:", ".mindora-nav-links", ".tool-grid", "input:focus", ".mindora-mobile-dock", "@media(max-width:760px)"].every((token) => rebuildCss.includes(token)));
check("Mobile navigation stays horizontally scrollable and touch-friendly", rebuildCss.includes("repeat(6,minmax(64px,1fr))") && rebuildCss.includes("overflow-x:auto"));
check("Compact auth and planner utility buttons keep quiet styling", rebuildCss.includes(".forgot-row button") && rebuildCss.includes(".plan-item button"));
check("Mobile quick navigation is consistent", uiDocuments.filter(({ page }) => page !== "login.html").every(({ html: pageHtml }) => {
  const match = pageHtml.match(/<nav class="mindora-mobile-dock"[\s\S]*?<\/nav>/);
  return match && (match[0].match(/<a\s/g) || []).length === 6;
}));
check("Legacy stylesheet remains available for component compatibility", premiumCss.includes(".mindora-mobile-dock"));
check("Study API supports all six tools", ["summarize", "explain", "outline", "quiz", "flashcards", "mnemonics"].every((task) => studyApi.includes(task + ":")));
check("Study API has input length limit", /MAX_TEXT_LENGTH\s*=\s*12000/.test(studyApi));
check("Study API uses server-side key", /process\.env\.OPENAI_API_KEY/.test(studyApi));
check("Planner API validates daily minutes", /dailyMinutes < 15 \|\| dailyMinutes > 360/.test(plannerApi));
check("Local data backup controls exist", html.includes('id="exportMindoraBackup"') && html.includes('id="importMindoraBackup"'));
check("Study streak panel exists", html.includes('id="currentStreak"') && html.includes('id="longestStreak"'));
check("Timer controls exist", html.includes('id="timerStart"') && html.includes('id="timerFinish"'));
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
check("HTML element IDs are unique", duplicates.length === 0);
const inlineScripts = uiDocuments.flatMap(({ html: pageHtml }) => [...pageHtml.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
  .filter((match) => !/\btype=["']application\/ld\+json["']/i.test(match[1]))
  .map((match) => match[2])
  .filter((value) => value.trim()));
let inlineSyntaxOkay = true;
try {
  for (const source of inlineScripts) new Function(source);
} catch (error) {
  inlineSyntaxOkay = false;
  console.error("Inline JavaScript syntax error:", error.message);
}
check("Inline JavaScript parses on every page", inlineSyntaxOkay);

for (const item of checks) console.log((item.pass ? "PASS " : "FAIL ") + item.name);
const failures = checks.filter((item) => !item.pass);
console.log(`\nMindora validation: ${checks.length - failures.length}/${checks.length} checks passed.`);
if (failures.length) process.exitCode = 1;
