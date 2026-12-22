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
  const he = c => /[\u0590-\u05FFA-Za-z0-9]/.test(c || "");
  const k = known.find(m => { if (m.length < 3) return false; const i = t.indexOf(m); return i > -1 && !he(t[i - 1]) && !he(t[i + m.length]); });
  if (k) return k;
  return clean(t.replace(/^(תו|שובר|כרטיס)( קנייה| דיגיטלי| מתנה)?( בשווי)? ?\d*[\s₪]*(ל?רשת( חנויות)?|ל?רשתות|ב?חנויות|ל-|ב-|ל|ב)?\s*/, "")) || t;
}
function voucher(title, pay) { // "...בשווי 200 ₪..." + paid 150
  const v = num((title.match(/(\d[\d,]*)\s*₪/) || [])[1]); const p = num(pay);
  if (v > 0 && p > 0 && p < v) { const pct = Math.round((1 - p / v) * 100); return { discount: `${pct}% (שובר ${v} ₪ ב-${p} ₪)`, value: pct }; }
  return null;
}
const sources = {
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
          const p = num(pay), w = num(worth); let pct = p && w && p < w ? Math.round((1 - p / w) * 100) : 0;
          const pm = (r.r + " " + r.t).replace(/100\s*%/g, "").match(/(\d+(?:\.\d+)?)\s*%/);
          if (!pct && pm) pct = num(pm[1]); // "100% cotton/vegan" is not a discount
          if (!pct) continue; // listing without a stated discount
          out.push({ program: "corporate", merchant: clean(r.t).replace(/^(.{3,40}?)\s+-\s+.*$/, "$1"), title: clean(r.t + " - " + r.r), discount: p && w && p < w ? `${pct}% (${w} ₪ ב-${p} ₪)` : `${pct}% הנחה`, value: pct, type: p && w && p < w ? "voucher" : "club",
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
  async mizrahi(page) {
    // Public list of the Mizrahi-Tefahot customer club ("הכרטיס" / כתום). Read only, no login.
    await page.goto("https://www.mizrahi-tefahot.co.il/hacartis/all/", { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.waitForTimeout(4000);
    for (let i = 0; i < 12; i++) { // load everything: scroll, and press "load more" if the page has one
      await autoScroll(page);
      const more = await page.$("text=/טען עוד|הצג עוד|עוד הטבות/");
      if (!more) break;
      await more.click().catch(() => {}); await page.waitForTimeout(1500);
    }
    const rows = await page.$$eval("a[href*='/hacartis/']", els => els.map(a => ({ h: a.href, t: a.innerText })));
    const CATS = { fashion: "אופנה", culture: "בילוי ותרבות", tourism: "חופשות וטיסות", restautants: "מסעדות", restaurants: "מסעדות", home: "בית", elctricity: "אלקטרוניקה", electricity: "אלקטרוניקה", insurance: "ביטוח" };
    const out = [], seen = new Set();
    for (const r of rows) {
      const m = r.h.match(/\/hacartis\/([a-z-]+)\/([^/?#]+)\/?$/); if (!m || seen.has(r.h)) continue;
      const lines = r.t.split("\n").map(clean).filter(l => l && !/^(קוד הטבה|רוצה את ההטבה|שחזור קוד)$/.test(l) && !/הקופונים למבצע נגמרו/.test(l));
      if (lines.length < 2 || /^כתום/.test(lines[0])) continue; seen.add(r.h);
      const only = m[1] === "katom-isracard" ? " (רק בכרטיס ישראכרט של הבנק)" : m[1] === "katom-max" ? " (רק בכרטיס מקס של הבנק)" : "";
      const merchant = lines[0], offer = lines.slice(1).join(" ").replace(/\s*למחזיקי MAX$/, "") + only;
      const t = merchant + " " + offer;
      let value = 0, discount = "";
      const pm = offer.match(/(\d+(?:\.\d+)?)\s*%/);
      const gift = offer.match(/(\d[\d,]*)\s*₪\s*הטבה\s*ברכישה\s*מעל\s*(\d[\d,]*)/);
      const v = voucher(offer, (offer.match(/ב-?\s*(\d[\d,]*)\s*₪/) || [])[1]);
      if (pm) { value = num(pm[1]); discount = `${value}% הנחה`; }
      else if (gift) { value = Math.round(num(gift[1]) / num(gift[2]) * 100); discount = `${num(gift[1])} ₪ הנחה (מעל ${num(gift[2])} ₪)`; }
      else if (v) ({ value, discount } = v);
      else discount = "מחיר מיוחד";
      out.push({ program: "mizrahi", merchant, title: offer, discount, value, type: /קוד/.test(r.t) ? "coupon" : "club",
        category: CATS[m[1]] || catOf(t), howToRedeem: "נכנסים לאתר מועדון הלקוחות של מזרחי-טפחות, לוחצים על ההטבה ומממשים לפי ההוראות (לרוב קוד הטבה או תשלום בכרטיס של הבנק).",
        source: "מזרחי-טפחות - הכרטיס", url: r.h, online: /אונליין|באתר|eSIM|online/i.test(t) });
    }
    // fixed discounts page: blocks of "name / description / N%"
    try {
      await page.goto("https://www.mizrahi-tefahot.co.il/hacartis/fixeddiscounts-all/", { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.waitForTimeout(4000); await autoScroll(page);
      const L = (await page.evaluate(() => document.body.innerText)).split("\n").map(clean).filter(Boolean);
      for (let i = 2; i < L.length; i++) {
        if (!/^\d+(\.\d+)?%$/.test(L[i])) continue;
        const merchant = L[i - 2], desc = L[i - 1], value = num(L[i]);
        if (merchant.length > 40 || /^(הנחות קבועות|נמצאו)/.test(merchant)) continue;
        out.push({ program: "mizrahi", merchant, title: `${value}% הנחה קבועה. ${desc}`, discount: `${value}% הנחה`, value, type: "club",
          category: catOf(merchant + " " + desc), howToRedeem: "הנחה קבועה ללקוחות מזרחי-טפחות: משלמים בכרטיס האשראי של הבנק ומציגים אותו בקופה או מזמינים דרך אתר המועדון.",
          source: "מזרחי-טפחות - הכרטיס", url: "https://www.mizrahi-tefahot.co.il/hacartis/fixeddiscounts-all/", online: false });
      }
    } catch (e) { console.log("mizrahi fixed failed:", e.message.slice(0, 80)); }
    return out;
  },
};
async function autoScroll(page) { for (let i = 0; i < 25; i++) { await page.mouse.wheel(0, 2500); await page.waitForTimeout(400); } }

const browser = await chromium.launch();
const page = await (await browser.newContext({ locale: "he-IL", userAgent: undefined })).newPage();
let changed = false; const report = [];
for (const [prog, fn] of Object.entries(sources)) {
  const SRC = { corporate: "מועדון Corporate", behatzdaa: "בהצדעה - Be-Plus", mizrahi: "מזרחי-טפחות - הכרטיס" }[prog];
  const mine = b => b.program === prog && b.source === SRC;
  const before = data.benefits.filter(mine);
  let got = [];
  try { got = await fn(page); } catch (e) { report.push(`${prog}: error ${e.message.slice(0, 100)}`); continue; }
  const uniq = new Map(); got.forEach(b => uniq.set(b.merchant + "|" + b.title, b)); got = [...uniq.values()];
  if (got.length < Math.max(5, Math.floor(before.length * 0.6))) { report.push(`${prog}: skipped, got ${got.length} vs ${before.length} before`); continue; }
  const keep = new Map(before.map(b => [b.merchant + "|" + b.title, b]));
  got = got.map(b => { const old = keep.get(b.merchant + "|" + b.title) || {}; return { ...old, ...b, keywords: old.keywords || [b.merchant], validUntil: old.validUntil || "", seen: today }; });
  data.benefits = data.benefits.filter(b => !mine(b)).concat(got);
  changed = true; report.push(`${prog}: ${before.length} -> ${got.length}`);
}
await browser.close();
console.log(report.join("\n"));
if (changed) { data.lastSync = new Date().toISOString(); fs.writeFileSync(FILE, JSON.stringify(data, null, 1)); }
fs.writeFileSync("sync-report.txt", report.join("\n") + "\n");
