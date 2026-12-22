// Weekly: pull malls and store branches in Israel from OpenStreetMap (Overpass) into
// malls.json and branches.json, so the app does not depend on a busy live map server.
import fs from "node:fs";

const EPS = [
  "https://overpass-api.de/api/interpreter",
  "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
];
const BBOX = "29.45,34.20,33.35,35.92";
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function overpass(q) {
  for (let round = 0; round < 6; round++) {
    for (const ep of EPS) {
      try {
        const c = new AbortController();
        const t = setTimeout(() => c.abort(), 240000);
        const r = await fetch(ep, { method: "POST", body: new URLSearchParams({ data: q }), signal: c.signal,
          headers: { "User-Agent": "kardio-sync/1.0 (github actions)" } });
        clearTimeout(t);
        const tx = await r.text();
        if (!r.ok) { console.log(ep, r.status); continue; }
        const j = JSON.parse(tx);
        if (j.remark && /error/i.test(j.remark) && !(j.elements || []).length) { console.log(ep, j.remark.slice(0, 120)); continue; }
        console.log(ep, "ok", (j.elements || []).length);
        return j.elements || [];
      } catch (e) { console.log(ep, "fail", String(e).slice(0, 100)); }
    }
    await sleep(20000 * (round + 1));
  }
  throw new Error("all Overpass endpoints failed");
}

const norm = s => String(s || "").toLowerCase().replace(/[\u0591-\u05C7'"׳״\-\s.()|,&]/g, "");
const soft = s => String(s || "").toLowerCase().replace(/[\u0591-\u05C7'"׳״.()|,&]/g, "").replace(/[\s\-–]+/g, " ").trim();
const addr = t => [t["addr:street"] && (t["addr:street"] + (t["addr:housenumber"] ? " " + t["addr:housenumber"] : "")), t["addr:city"]].filter(Boolean).join(", ");
const ll = e => [e.lat ?? e.center?.lat, e.lon ?? e.center?.lon].map(v => Math.round(v * 1e5) / 1e5);
const info = (e) => { const t = e.tags || {}; const [y, x] = ll(e);
  return { n: t["name:he"] || t.name || t.brand || "", y, x, a: addr(t), p: t.phone || t["contact:phone"] || "", h: t.opening_hours || "", w: t.website || t["contact:website"] || "" }; };

// 1) Malls
const mallEls = await overpass(`[out:json][timeout:200];nwr["shop"="mall"]["name"](${BBOX});out center tags;`);
const malls = mallEls.map(e => { const t = e.tags || {}; return { ...info(e), en: t["name:en"] || "", c: t["addr:city"] || "" }; })
  .filter(m => m.y && m.n && !(m.x > 35.57 && m.y < 32.70)).sort((a, b) => a.n.localeCompare(b.n, "he"));

// 1b) City for every mall (nearest town when the mall has no addr:city) and parking nearby
const placeEls = await overpass(`[out:json][timeout:120];node["place"~"^(city|town|village)$"]["name"](${BBOX});out body;`);
const towns = placeEls.map(e => ({ n: (e.tags || {})["name:he"] || (e.tags || {}).name, y: e.lat, x: e.lon, big: /city|town/.test((e.tags || {}).place) })).filter(t => t.n && t.y);
const parkEls = await overpass(`[out:json][timeout:200];nwr["amenity"="parking"](${BBOX});out center tags;`);
const parks = parkEls.map(e => { const t = e.tags || {}; const [y, x] = ll(e);
  return [y, x, t["name:he"] || t.name || "", t.fee === "yes" ? 1 : t.fee === "no" ? 0 : -1, +t.capacity || 0, t.parking || ""]; }).filter(p => p[0]);
{
  const R2 = d => d * Math.PI / 180;
  const dd = (a, b, c, d) => { const x = R2(d - b) * Math.cos(R2((a + c) / 2)), y = R2(c - a); return Math.sqrt(x * x + y * y) * 6371000; };
  for (const m of malls) {
    if (m.c && !/[\u0590-\u05FF]/.test(m.c)) m.c = "";
    if (!m.c) { let best = null, bd = 1e9; for (const t of towns) { const d = dd(m.y, m.x, t.y, t.x) * (t.big ? 0.6 : 1); if (d < bd) { bd = d; best = t; } } if (best && bd < 12000) m.c = best.n; }
    m.pk = parks.map(p => [...p, Math.round(dd(m.y, m.x, p[0], p[1]))]).filter(p => p[6] <= 400).sort((a, b) => a[6] - b[6]).slice(0, 6);
  }
}
{ const R3 = d => d * Math.PI / 180, d3 = (a, b, c, d) => { const x = R3(d - b) * Math.cos(R3((a + c) / 2)), y = R3(c - a); return Math.sqrt(x * x + y * y) * 6371000; };
  const keep = [];
  for (const m of malls) { const dup = keep.find(k => norm(k.n) === norm(m.n) && d3(k.y, k.x, m.y, m.x) < 500);
    if (!dup) keep.push(m); else { for (const f of ["a", "p", "h", "w", "en"]) if (!dup[f] && m[f]) dup[f] = m[f]; } }
  malls.length = 0; malls.push(...keep); }
// 2) Branches of merchants that have deals
const deals = JSON.parse(fs.readFileSync("benefits.json", "utf8")).benefits || [];
// topic words are search keywords, never a business name on the map
const GENERIC = new Set(["מלון", "מסעדה", "מסעדות", "קנייה", "תו", "שובר", "בורגר", "קפה", "פיצה", "שוק", "בושם", "מכולת", "סופר", "סופרמרקט", "מינימרקט", "ביתמרקחת", "קולנוע", "סרט", "תיאטרון", "חופשה", "נופש", "דלק", "אופנה", "ספורט", "ספא", "קארד", "card", "אופטיקה"]);
const keys = new Map(); // normalized key -> merchant
for (const b of deals) for (const k of [b.merchant, ...(b.keywords || [])]) {
  const n = norm(k); if (n.length >= 3 && !GENERIC.has(n) && !keys.has(n)) keys.set(n, b.merchant);
}
const softKeys = new Map();
for (const b of deals) for (const k of [b.merchant, ...(b.keywords || [])]) { const n = soft(k); if (n.length >= 4 && !GENERIC.has(n) && !softKeys.has(n)) softKeys.set(n, b.merchant); }
const shopEls = await overpass(`[out:json][timeout:230];(nwr["shop"]["name"](${BBOX});nwr["amenity"~"^(restaurant|cafe|fast_food|fuel|cinema|pharmacy|bar|ice_cream|car_rental|theatre)$"]["name"](${BBOX});nwr["leisure"~"^(fitness_centre|bowling_alley|water_park|amusement_arcade)$"]["name"](${BBOX});nwr["tourism"~"^(hotel|attraction|theme_park|museum|zoo)$"]["name"](${BBOX}););out center tags;`);
const branches = {};
for (const e of shopEls) {
  const t = e.tags || {};
  const raw = [t.name, t["name:he"], t["name:en"], t.brand, t["brand:he"], t["brand:en"]].filter(Boolean);
  let hit = null;
  for (const r of raw) {
    const n = norm(r), sn = soft(r);
    if (keys.has(n)) { hit = keys.get(n); break; }
    for (const [k, m] of softKeys) if (k.length >= 4 && sn.startsWith(k + " ") && sn.length - k.length <= 14) { hit = m; break; }
    if (hit) break;
  }
  if (!hit) continue;
  const f = info(e); if (!f.y) continue;
  // the map sometimes holds one shop as both a point and a building
  if ((branches[hit] ||= []).some(r => Math.hypot((r[0] - f.y) * 111200, (r[1] - f.x) * 94200) < 25)) continue;
  branches[hit].push([f.y, f.x, f.n, f.a, f.p, f.h, f.w]);
}
// 3) Directory of every named place inside each mall (within 220 m of its center)
const R = 220, toRad = d => d * Math.PI / 180;
const dist = (a, b, c, d) => { const x = toRad(d - b) * Math.cos(toRad((a + c) / 2)), y = toRad(c - a); return Math.sqrt(x * x + y * y) * 6371000; };
const grid = new Map(); const cell = (y, x) => Math.floor(y * 200) + ":" + Math.floor(x * 200);
const pts = shopEls.map(info).filter(f => f.y && f.n);
for (const f of pts) { const k = cell(f.y, f.x); (grid.get(k) || grid.set(k, []).get(k)).push(f); }
const mallshops = malls.map(m => { const out = [], cy = Math.floor(m.y * 200), cx = Math.floor(m.x * 200);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const f of grid.get((cy + i) + ":" + (cx + j)) || [])
    if (dist(m.y, m.x, f.y, f.x) <= R && norm(f.n) !== norm(m.n)) out.push([f.n, f.y, f.x, f.p, f.h]);
  return out.slice(0, 250); });
console.log("mall directory entries", mallshops.reduce((s, a) => s + a.length, 0));
const nb = Object.values(branches).reduce((s, a) => s + a.length, 0);
console.log("malls", malls.length, "merchants", Object.keys(branches).length, "branches", nb);
if (malls.length < 50 || nb < 300) { console.log("too few results, keeping old files"); process.exit(0); }
const stamp = new Date().toISOString().slice(0, 10);
fs.writeFileSync("malls.json", JSON.stringify({ updated: stamp, malls }));
fs.writeFileSync("mallshops.json", JSON.stringify({ updated: stamp, cols: ["name", "lat", "lon", "phone", "hours"], shops: mallshops }));
fs.writeFileSync("branches.json", JSON.stringify({ updated: stamp, cols: ["lat", "lon", "name", "addr", "phone", "hours", "web"], branches }));
