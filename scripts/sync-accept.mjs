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
console.log("brands", list.length, JSON.stringify(list.slice(0, 3)), JSON.stringify(j.brands?.[0]?.categories_on_brands), JSON.stringify(j.categories?.slice(0, 2)));
const before = old.cards.buymeall?.list?.length || 0;
if (list.length >= Math.max(300, before * 0.6)) old.cards.buymeall = { url: BUYME, date: today, list: list.map(b => [b.n, b.on ? 1 : 0, b.c[0] || ""]) };

fs.writeFileSync("accept-webs.json", JSON.stringify(list.filter(b => b.web).map(b => [b.n, b.web])));
fs.writeFileSync(FILE, JSON.stringify({ ...old, updated: today }));
