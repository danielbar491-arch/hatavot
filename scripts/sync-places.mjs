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
const addr = t => [t["addr:street"] && (t["addr:street"] + (t["addr:housenumber"] ? " " + t["addr:housenumber"] : "")), t["addr:city"]].filter(Boolean).join(", ");
const ll = e => [e.lat ?? e.center?.lat, e.lon ?? e.center?.lon].map(v => Math.round(v * 1e5) / 1e5);
const info = (e) => { const t = e.tags || {}; const [y, x] = ll(e);
  return { n: t["name:he"] || t.name || t.brand || "", y, x, a: addr(t), p: t.phone || t["contact:phone"] || "", h: t.opening_hours || "", w: t.website || t["contact:website"] || "" }; };

// 1) Malls
const mallEls = await overpass(`[out:json][timeout:200];nwr["shop"="mall"]["name"](${BBOX});out center tags;`);
const malls = mallEls.map(e => { const t = e.tags || {}; return { ...info(e), en: t["name:en"] || "", c: t["addr:city"] || "" }; })
  .filter(m => m.y && m.n).sort((a, b) => a.n.localeCompare(b.n, "he"));

// 2) Branches of merchants that have deals
const deals = JSON.parse(fs.readFileSync("benefits.json", "utf8")).benefits || [];
const keys = new Map(); // normalized key -> merchant
for (const b of deals) for (const k of [b.merchant, ...(b.keywords || [])]) {
  const n = norm(k); if (n.length >= 3 && !keys.has(n)) keys.set(n, b.merchant);
}
const shopEls = await overpass(`[out:json][timeout:230];(nwr["shop"]["name"](${BBOX});nwr["amenity"~"^(restaurant|cafe|fast_food|fuel|cinema|pharmacy|bar|ice_cream|car_rental|theatre)$"]["name"](${BBOX});nwr["leisure"~"^(fitness_centre|bowling_alley|water_park|amusement_arcade)$"]["name"](${BBOX});nwr["tourism"~"^(hotel|attraction|theme_park|museum|zoo)$"]["name"](${BBOX}););out center tags;`);
const branches = {};
for (const e of shopEls) {
  const t = e.tags || {};
  const names = [t.name, t["name:he"], t["name:en"], t.brand, t["brand:he"], t["brand:en"]].filter(Boolean).map(norm);
  let hit = null;
  for (const n of names) {
    if (keys.has(n)) { hit = keys.get(n); break; }
    for (const [k, m] of keys) if (k.length >= 4 && n.startsWith(k) && n.length - k.length <= 12) { hit = m; break; }
    if (hit) break;
  }
  if (!hit) continue;
  const f = info(e); if (!f.y) continue;
  (branches[hit] ||= []).push([f.y, f.x, f.n, f.a, f.p, f.h, f.w]);
}
const nb = Object.values(branches).reduce((s, a) => s + a.length, 0);
console.log("malls", malls.length, "merchants", Object.keys(branches).length, "branches", nb);
if (malls.length < 50 || nb < 300) { console.log("too few results, keeping old files"); process.exit(0); }
const stamp = new Date().toISOString().slice(0, 10);
fs.writeFileSync("malls.json", JSON.stringify({ updated: stamp, malls }));
fs.writeFileSync("branches.json", JSON.stringify({ updated: stamp, cols: ["lat", "lon", "name", "addr", "phone", "hours", "web"], branches }));
