// Free 24/7 refresh of PUBLIC benefit pages (no logins, no passwords).
// Runs on GitHub Actions. Each source replaces its program's entries only if the
// new pull looks healthy (>= 60% of the previous count), so a site change never wipes data.
import { chromium } from "playwright";
import fs from "node:fs";

const FILE = "benefits.json";
const data = JSON.parse(fs.readFileSync(FILE, "utf8"));
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jerusalem" });
const known = [...new Set(data.benefits.map(b => b.merchant))].sort((a, b) => b.length - a.length);
const clean = s => String(s || "").replace(/\s+/g, " ").trim();
const num = s => parseFloat(String(s).replace(/[^\d.]/g, "")) || 0;
const CAT = [[/אופנ|הלבש|נעל|תכשיט|שוברי אופנה/, "אופנה"], [/מסעד|קפה|אוכל|מזון|פיצ|המבורגר|ארוח|יקב|פאב|נשנוש|אסייא/, "מסעדות"],
  [/סופר|רשתות מזון|מרכול/, "סופר"], [/רכב|דלק/, "דלק ורכב"], [/סרט|הצג|הופע|תרבות|פנאי|אטרקצ|ספר|העשרה|ספורט/, "בילוי ותרבות"],
  [/תייר|נופש|טיס|חופש|מלון|קמפינג|נתבג/, "חופשות וטיסות"], [/חשמל|אלקטרונ|סלולר|מחשב|תקשורת/, "אלקטרוניקה"],
  [/בית|מטבח|טקסטיל|ריהוט|פרחים|משתל|גינה/, "בית"], [/קוסמט|טיפוח|בריאות|ספא|אופטיק|רפוא|פארם|יופי/, "בריאות ויופי"]];
const catOf = (...s) => { const t = s.join(" "); for (const [r, c] of CAT) if (r.test(t)) return c; return "בית"; };
function merchantFrom(title) {
  const t = clean(title);
  const k = known.find(m => m.length > 2 && t.includes(m));
  if (k) return k;
  return clean(t.replace(/^(תו|שובר|כרטיס)( קנייה| דיגיטלי| מתנה)?( בשווי)? ?\d*[\s₪]*(ל?רשת( חנויות)?|ל?רשתות|ב?חנויות|ל-|ב-|ל|ב)?\s*/, "")) || t;
}
function voucher(title, pay) { // "...בשווי 200 ₪..." + paid 150
  const v = num((title.match(/(\d[\d,]*)\s*₪/) || [])[1]); const p = num(pay);
  if (v > 0 && p > 0 && p < v) { const pct = Math.round((1 - p / v) * 100); return { discount: `${pct}% (שובר ${v} ₪ ב-${p} ₪)`, value: pct }; }
  return null;
}
const sources = {
  async paisplus(page) {
    await page.goto("https://www.paisplus.co.il/", { waitUntil: "networkidle", timeout: 90000 });
    await autoScroll(page);
    const rows = await page.$$eval(".card-content", els => els.map(e => ({ t: e.querySelector(".card-title")?.innerText || "", s: e.querySelector(".card-sub-title")?.innerText || "", p: e.querySelector(".price-number")?.innerText || "" })));
    return rows.filter(r => r.t).map(r => { const m = merchantFrom(r.t); const v = voucher(r.t, r.p);
      return { program: "paisplus", merchant: m, title: clean(r.t + (r.s ? ", " + r.s : "")), discount: v ? v.discount : clean(r.p), value: v ? v.value : 0, type: "voucher", category: catOf(r.t, r.s),
        howToRedeem: "קונים את התו באתר פיס פלוס ומממשים ברשת.", source: "פיס פלוס", url: "https://www.paisplus.co.il/", online: false }; });
  },
  async hot(page) {
    await page.goto("https://www.hot.co.il/%D7%93%D7%A3_%D7%94%D7%91%D7%99%D7%AA", { waitUntil: "networkidle", timeout: 90000 });
    await autoScroll(page);
    const rows = await page.$$eval(".bottom", els => els.map(e => ({ t: e.querySelector(".title")?.innerText || "", p: e.querySelector(".price")?.innerText || "", d: e.querySelector(".bottom-details")?.innerText || "" })));
    return rows.filter(r => r.t && r.p).map(r => { const pc = num((r.p.match(/(\d+)\s*%/) || [])[1]);
      return { program: "hot", merchant: merchantFrom(r.t), title: clean(r.t), discount: clean(r.p), value: pc, type: "voucher", category: catOf(r.t),
        details: clean(r.d), stacking: /כפל/.test(r.d) ? clean(r.d) : "", howToRedeem: "רוכשים באתר מועדון הוט.", source: "מועדון הוט", url: "https://www.hot.co.il/", online: false }; });
  },
  async corporate(page) {
    const ids = [83, 85, 82, 86, 84, 16, 19, 20, 21, 51, 5, 8, 15, 10, 14, 11, 9, 68, 36, 34, 33, 37, 42, 43, 26, 27];
    const out = [];
    for (const id of ids) {
      try {
        await page.goto(`https://www.mycorporate.co.il/?page=category&id=${id}`, { waitUntil: "networkidle", timeout: 60000 });
        const cat = await page.title();
        const rows = await page.$$eval("a.card.product", els => els.map(e => ({ t: e.querySelector(".product-title-bold")?.innerText || "", r: e.querySelector(".product-title-regular")?.innerText || "" })));
        for (const r of rows) {
          if (!r.t) continue;
          const pay = (r.r.match(/₪\s*([\d.,]+)/) || [])[1], worth = (r.r.match(/(?:בשווי|במקום)\s*₪\s*([\d.,]+)/) || [])[1];
          const p = num(pay), w = num(worth); const pct = p && w && p < w ? Math.round((1 - p / w) * 100) : 0;
          out.push({ program: "corporate", merchant: merchantFrom(r.t), title: clean(r.t + " - " + r.r), discount: pct ? `${pct}% (${w} ₪ ב-${p} ₪)` : clean(r.r), value: pct, type: "voucher",
            category: catOf(cat, r.t), howToRedeem: "רוכשים באתר מועדון Corporate.", source: "מועדון Corporate", url: "https://www.mycorporate.co.il/", online: false });
        }
      } catch (e) { console.log("corporate cat", id, "failed:", e.message.slice(0, 80)); }
    }
    return out;
  },
  async behatzdaa(page) {
    const cats = [36, 41, 43, 332, 53, 45, 74, 39, 78, 88, 89, 98, 219, 215, 61, 56, 66, 70, 224];
    const out = [], seen = new Set();
    for (const id of cats) {
      for (let pg = 1; pg <= 60; pg++) {
        try {
          await page.goto(`https://be-plus.co.il/component/crm/products?cat_id=${id}&bp_page=${pg}`, { waitUntil: "domcontentloaded", timeout: 60000 });
          const title = await page.title();
          const rows = await page.$$eval(".product-item", els => els.map(e => ({ id: e.id, n: e.querySelector(".name")?.innerText || "", v: e.querySelector(".price-value")?.innerText || "" })));
          if (!rows.length) break;
          let fresh = 0;
          for (const r of rows) { if (!r.n || seen.has(r.id)) continue; seen.add(r.id); fresh++;
            out.push({ program: "behatzdaa", merchant: clean(r.n), title: `${clean(r.v)} הנחה במעמד החיוב`, discount: clean(r.v), value: num(r.v), type: "credit",
              category: catOf(title.replace(/\|.*$/, "")), howToRedeem: "משלמים בכרטיס בהצדעה וההנחה ניתנת במעמד החיוב.", source: "בהצדעה - Be-Plus", url: "https://be-plus.co.il/", online: false }); }
          if (!fresh) break;
        } catch (e) { console.log("be-plus", id, pg, "failed:", e.message.slice(0, 80)); break; }
      }
    }
    return out;
  },
};
async function autoScroll(page) { for (let i = 0; i < 25; i++) { await page.mouse.wheel(0, 2500); await page.waitForTimeout(400); } }

const browser = await chromium.launch();
const page = await (await browser.newContext({ locale: "he-IL", userAgent: undefined })).newPage();
let changed = false; const report = [];
for (const [prog, fn] of Object.entries(sources)) {
  const before = data.benefits.filter(b => b.program === prog);
  let got = [];
  try { got = await fn(page); } catch (e) { report.push(`${prog}: error ${e.message.slice(0, 100)}`); continue; }
  const uniq = new Map(); got.forEach(b => uniq.set(b.merchant + "|" + b.title, b)); got = [...uniq.values()];
  if (got.length < Math.max(5, Math.floor(before.length * 0.6))) { report.push(`${prog}: skipped, got ${got.length} vs ${before.length} before`); continue; }
  const keep = new Map(before.map(b => [b.merchant + "|" + b.title, b]));
  got = got.map(b => { const old = keep.get(b.merchant + "|" + b.title) || {}; return { ...old, ...b, keywords: old.keywords || [b.merchant], validUntil: old.validUntil || "", seen: today }; });
  data.benefits = data.benefits.filter(b => b.program !== prog).concat(got);
  changed = true; report.push(`${prog}: ${before.length} -> ${got.length}`);
}
await browser.close();
console.log(report.join("\n"));
if (changed) { data.lastSync = new Date().toISOString(); fs.writeFileSync(FILE, JSON.stringify(data, null, 1)); }
fs.writeFileSync("sync-report.txt", report.join("\n") + "\n");
