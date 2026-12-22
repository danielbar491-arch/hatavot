// Manual helper: open a public page with a real browser and print its visible text and links (for building new sources).
import { chromium } from "playwright";
const url = process.argv[2];
const b = await chromium.launch(); const p = await b.newPage({ locale: "he-IL" });
const r = await p.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 }).catch(e => (console.log("ERR", String(e)), null));
await p.waitForTimeout(6000);
console.log("STATUS", r && r.status(), "URL", p.url());
const t = await p.evaluate(() => document.body ? document.body.innerText : "");
console.log("TEXT_START\n" + t.slice(0, 15000) + "\nTEXT_END");
const links = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map(a => a.innerText.trim().slice(0, 40) + " | " + a.href).filter(x => /lifestyle|benefit|הטב|מבצע|club|מועדון/i.test(x)).slice(0, 80));
console.log("LINKS\n" + links.join("\n"));
await b.close();
