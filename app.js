{
const PROGRAMS=[["isracard","ישראכרט"],["cal","כאל"],["max","מקס"],["hot","מועדון הוט"],["kranot","קרנות השוטרים"],["hever","חבר"],["istudent","iStudent"],["aguda","אגודת הסטודנטים (המכללה למנהל)"],["iai","תעשייה אווירית"]];
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=s=>String(s||"").toLowerCase().replace(/[\u0591-\u05C7'"׳״\-\s.]/g,"");
const pname=id=>(PROGRAMS.find(p=>p[0]===id)||[id,id])[1];
let B=[],off=new Set(JSON.parse(localStorage.getItem("off")||"[]")),map,layer,stores=[];
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const active=()=>B.filter(b=>!off.has(b.program)&&(!b.validUntil||b.validUntil>=today()));
function dealsFor(name){const n=norm(name);if(n.length<2)return[];return active().filter(b=>[b.merchant,...(b.keywords||[])].some(k=>{const m=norm(k);return m.length>1&&(n.includes(m)||m.includes(n))})).sort((a,b)=>(b.value||0)-(a.value||0))}
function card(title,sub,deals){const d=deals[0];return `<article class="it"><div><h3>${esc(title)}</h3><div class="m">${sub}</div></div>${d?`<div class="best"><b>${esc(d.discount)}</b><span>${esc(pname(d.program))}</span></div>`:""}${deals.length?`<details><summary>${deals.length>1?deals.length+" הטבות, איך מממשים":"איך מממשים"}</summary>${deals.map(x=>`<p><span class="tag">${esc(pname(x.program))}</span><b>${esc(x.discount)}</b> ${esc(x.details)}${x.validUntil?" · עד "+esc(x.validUntil.split("-").reverse().join("/")):""}${x.stacking?`<br><b>כפל מבצעים:</b> ${esc(x.stacking)}`:""}${x.limits?`<br><b>מגבלות:</b> ${esc(x.limits)}`:""}${x.howToRedeem?`<br><b>איך מממשים:</b> ${esc(x.howToRedeem)}`:""}${x.online!=null?`<br><span class="tag">${x.online?"גם אונליין":"בחנות בלבד"}</span>`:""}${/^https:\/\//.test(x.url||"")?` <a href="${esc(x.url)}">לפרטים</a>`:""}</p>`).join("")}</details>`:""}</article>`}
function renderAll(){const q=norm($("q").value);let r=active();if(q)r=r.filter(b=>norm([b.merchant,b.title,b.category,b.details,(b.keywords||[]).join(" ")].join(" ")).includes(q));
 const by={};r.forEach(b=>(by[b.merchant]=by[b.merchant]||[]).push(b));
 const keys=Object.keys(by).sort((a,b)=>(by[b][0].value||0)-(by[a][0].value||0));
 $("all").innerHTML=keys.length?keys.map(k=>card(k,esc(by[k][0].category||""),by[k].sort((a,b)=>(b.value||0)-(a.value||0)))).join(""):`<div class="empty">${B.length?"לא נמצאה הטבה":"עוד לא היה סנכרון ראשון של ההטבות."}</div>`}
function renderNear(){const q=norm($("q").value);let s=stores.map(x=>({...x,deals:dealsFor(x.name)})).filter(x=>!q||norm(x.name).includes(q)||x.deals.some(d=>norm(d.category).includes(q)));
 s.sort((a,b)=>(b.deals.length>0)-(a.deals.length>0)||a.dist-b.dist);
 $("near").innerHTML=s.length?s.slice(0,80).map(x=>card(x.name,`${Math.round(x.dist)} מ' · ${esc(x.kind)}`,x.deals)).join(""):"";
 if(layer){layer.clearLayers();s.forEach(x=>L.circleMarker([x.lat,x.lon],{radius:x.deals.length?8:4,color:x.deals.length?"#e8251a":"#777",fillOpacity:.8}).bindPopup(esc(x.name)+(x.deals[0]?"<br>"+esc(x.deals[0].discount)+" · "+esc(pname(x.deals[0].program)):"")).addTo(layer))}}
function renderWallet(){$("wallet").innerHTML=PROGRAMS.map(([id,n])=>`<label>${esc(n)} <span class="m">${B.filter(b=>b.program===id).length} הטבות</span><input type="checkbox" data-p="${id}" ${off.has(id)?"":"checked"}></label>`).join("")}
const dist=(a,b,c,d)=>{const R=6371e3,r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)/2*r),y=(c-a)*r;return Math.hypot(x,y)*R};
async function locate(){
 $("nstat").textContent="מאתר מיקום...";
 navigator.geolocation.getCurrentPosition(async p=>{
  const {latitude:la,longitude:lo}=p.coords;
  if(!map){map=L.map("map").setView([la,lo],16);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);layer=L.layerGroup().addTo(map)}else map.setView([la,lo],16);
  L.circle([la,lo],{radius:12,color:"#1f6feb"}).addTo(map);
  $("nstat").textContent="מחפש חנויות בסביבה...";
  const q=`[out:json][timeout:20];(nwr(around:900,${la},${lo})[name][shop];nwr(around:900,${la},${lo})[name][amenity~"restaurant|cafe|fast_food|fuel|cinema|pharmacy|bar"];);out center 400;`;
  try{const r=await fetch("https://overpass-api.de/api/interpreter",{method:"POST",body:"data="+encodeURIComponent(q)});const j=await r.json();
   stores=j.elements.map(e=>{const t=e.tags,y=e.lat??e.center?.lat,x=e.lon??e.center?.lon;return{name:t["name:he"]||t.name||t.brand,kind:t.shop||t.amenity,lat:y,lon:x,dist:dist(la,lo,y,x),alt:[t.brand,t["name:en"],t.name]}}).filter(s=>s.lat);
   stores.forEach(s=>{if(!dealsFor(s.name).length){const a=s.alt.find(n=>n&&dealsFor(n).length);if(a)s.name=s.name+" ("+a+")"}});
   const n=stores.filter(s=>dealsFor(s.name).length).length;
   $("nstat").textContent=`${stores.length} עסקים בטווח 900 מ', ב-${n} מהם יש לך הטבה.`;renderNear()}
  catch(e){$("nstat").textContent="לא הצלחתי לטעון את מפת החנויות. נסה שוב."}
 },()=>{$("nstat").textContent="אין הרשאת מיקום. אפשר לאשר בהגדרות הטלפון."},{enableHighAccuracy:true,timeout:15000});
}
document.querySelector("nav").addEventListener("click",e=>{const v=e.target.dataset.v;if(!v)return;document.querySelectorAll("nav button").forEach(b=>b.setAttribute("aria-selected",b.dataset.v===v));document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));if(v==="near"&&map)map.invalidateSize()});
$("loc").addEventListener("click",locate);
$("q").addEventListener("input",()=>{renderAll();renderNear()});
$("wallet").addEventListener("change",e=>{const p=e.target.dataset.p;e.target.checked?off.delete(p):off.add(p);localStorage.setItem("off",JSON.stringify([...off]));renderAll();renderNear();renderWallet()});
fetch("benefits.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{B=j.benefits||[];$("stat").textContent=j.lastSync?"עודכן: "+new Date(j.lastSync).toLocaleString("he-IL",{dateStyle:"short",timeStyle:"short"}):"ממתין לסנכרון ראשון";renderAll();renderWallet();renderNear()});
}
