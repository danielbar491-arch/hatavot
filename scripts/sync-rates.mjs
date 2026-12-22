// Saves the Bank of Israel representative rates to rates.json (shekels per 1 unit of each currency).
// Public data, no login. Bad or partial answers never replace the saved file.
import fs from "node:fs";

const URL_BOI = "https://boi.org.il/PublicApi/GetExchangeRates";
const res = await fetch(URL_BOI, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(30000) });
if (!res.ok) throw new Error(`Bank of Israel answered ${res.status}`);
const list = (await res.json()).exchangeRates;
if (!Array.isArray(list)) throw new Error("unexpected answer");

const rates = {};
for (const r of list) {
  const v = r.currentExchangeRate / (r.unit || 1);
  if (/^[A-Z]{3}$/.test(r.key) && v > 0 && v < 20) rates[r.key] = +v.toFixed(6);
}
if (!(rates.USD > 1 && rates.USD < 10 && rates.EUR > 1 && rates.EUR < 10)) throw new Error("USD/EUR missing or out of range");

const at = new Date(list.find(r => r.key === "USD").lastUpdate);
const il = o => at.toLocaleString("en-CA", { timeZone: "Asia/Jerusalem", ...o });
const out = {
  source: "Bank of Israel, representative rates",
  date: il({ year: "numeric", month: "2-digit", day: "2-digit" }),
  time: il({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }),
  rates
};
const old = fs.existsSync("rates.json") ? JSON.parse(fs.readFileSync("rates.json", "utf8")) : null;
if (old && old.date > out.date) throw new Error(`older than saved: ${out.date} < ${old.date}`);
fs.writeFileSync("rates.json", JSON.stringify(out, null, 1) + "\n");
console.log(out.date, out.time, "USD", rates.USD, "EUR", rates.EUR, Object.keys(rates).length, "currencies");
