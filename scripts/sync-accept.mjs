// Which businesses honour a gift card / payment app -> accept.json. Public pages only, no login.
// BuyMe ALL: the official "businesses that honour" list. bit: the business's own site names bit as a way to pay.
import fs from "node:fs";

const FILE = "accept.json";
const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : { cards: {} };
const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jerusalem" });
const clean = s => String(s || "").replace(/[\u200e\u200f]/g, "").replace(/\s+/g, " ").trim();
const UA = { "user-agent": "Mozilla/5.0 (compatible; benefits-list-check)", "accept-language": "he" };

const BUYME = "https://buyme.co.il/brands/13438757";
const res = await fetch(BUYME + "/options", { headers: { ...UA, accept: "application/json" }, signal: AbortSignal.timeout(60000) });
console.log("buyme", res.status);
const j = await res.json();
const cats = Object.fromEntries((j.categories || []).map(c => [c.id, clean(c.name)]));
const list = (j.brands || []).map(b => ({ n: clean(b.title), s: clean(b.siteSlogan), on: !!+b.online_redeem, web: clean(b.siteWeb || b.siteLink), c: (b.categories_on_brands || []).map(c => cats[c.categories_id ?? c.category_id ?? c.id]).filter(Boolean) })).filter(b => b.n);
console.log("brands", list.length);
const before = old.cards.buymeall?.list?.length || 0;
if (list.length >= Math.max(300, before * 0.6)) old.cards.buymeall = { url: BUYME, date: today, list: list.map(b => [b.n, b.on ? 1 : 0, b.c[0] || ""]) };

// ---- bit: no official list exists, so read each shop's own public home page (and its payment / FAQ page) ----
const OWN = /(?:תשלום|לשלם|שלמו|משלמים|אמצעי)[^.<>{}]{0,60}(?:ב|ה|ו)?-?ביט(?![א-ת])|(?:^|[\s,("'/])ביט\s*[,/|]\s*(?:פייבוקס|paybox|אפל|apple|google|גוגל|פייפאל|paypal|אשראי)|(?:פייבוקס|paybox|apple pay|אפל פיי|google pay|paypal|פייפאל|אשראי)\s*[,/|ו]+\s*-?(?:ביט(?![א-ת])|bit(?![a-z.]))|(?:src|alt|title|href|class)=["'](?:[^"']*[\/_\-\s])?bit(?:[-_ ]?(?:logo|icon|pay|payment|btn|button))?(?:\.(?:svg|png|webp|jpe?g)|["'])/i;
const host = u => { try { return new URL(u).hostname.replace(/^www\./, "") } catch { return "" } };
const skip = /facebook|instagram|google|wixsite|tabit|ontopo|buyme|linktr|bit\.ly|waze|youtube|tiktok/i;
const sites = new Map();
for (const [n, d] of Object.entries(JSON.parse(fs.readFileSync("scripts/store-sites.json", "utf8")))) if (!skip.test(d)) sites.set(d, [n, "https://" + d + "/"]);
for (const b of list) { const h = host(b.web); if (h && !skip.test(h) && !sites.has(h)) sites.set(h, [b.n, "https://" + new URL(b.web).hostname + "/"]) }
const get = async u => { const r = await fetch(u, { headers: UA, redirect: "follow", signal: AbortSignal.timeout(8000) }); if (!r.ok) throw r.status; return (await r.text()).slice(0, 3e6).replace(/bit\.ly/gi, "") };
const T0 = Date.now(), found = [], stats = { ok: 0, fail: 0 }, queue = [...sites.values()];
await Promise.all(Array.from({ length: 40 }, async () => {
  for (let x; Date.now() - T0 < 9 * 60e3 && (x = queue.shift());) {
    const [n, url] = x;
    try {
      const h = await get(url); stats.ok++;
      let m = h.match(OWN), at = url;
      if (!m) {
        const l = [...h.matchAll(/<a[^>]+href=["']([^"'#]+)["'][^>]*>([\s\S]{0,200}?)<\/a>/gi)].find(a => /אמצעי תשלום|שאלות (?:ו|נפוצות)|FAQ|תשלומים/i.test(a[2]));
        if (l) { const u = new URL(l[1].replace(/&amp;/g, "&"), url); if (u.protocol === "https:" && host(u.href) === host(url)) { at = u.href; m = (await get(at)).match(OWN) } }
      }
      if (m) { found.push([n, 1, "", at.split("?")[0]]); console.log("bit", n, "|", at, "|", m[0].replace(/\s+/g, " ").slice(0, 110)) }
    } catch { stats.fail++ }
  }
}));
console.log("sites", sites.size, JSON.stringify(stats), "bit", found.length, "left", queue.length);
// entries marked 1 at the end were checked by hand and always stay
const pb = old.cards.bit?.list || [], byHand = pb.filter(x => x[4]);
if (found.length >= Math.max(5, (pb.length - byHand.length) * 0.6)) old.cards.bit = { url: "", date: today, list: [...byHand, ...found.filter(f => !byHand.some(p => p[0] === f[0]))].sort((a, b) => a[0] < b[0] ? -1 : 1) };

fs.writeFileSync(FILE, JSON.stringify({ ...old, updated: today }));
process.exit(0);
