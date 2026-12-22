"use strict";
{
const PROGRAMS=[
 {id:"isracard",name:"ישראכרט",kind:"חברת אשראי",g:"card"},
 {id:"amex",name:"אמריקן אקספרס",kind:"חברת אשראי",g:"card"},
 {id:"cal",name:"כאל",kind:"חברת אשראי",g:"card"},
 {id:"diners",name:"דיינרס",kind:"חברת אשראי",g:"card"},
 {id:"max",name:"מקס",kind:"חברת אשראי",g:"card"},
 {id:"kochavim",name:"כוכבים (צה\"ל)",kind:"תקציב כוכבים לחיילים",g:"idf",stored:true,loadable:true,closed:true},
 {id:"fighter",name:"פייטר (מילואים)",kind:"כרטיס נטען של כאל",g:"idf",issuer:"cal",stored:true,loadable:true,closed:true},
 {id:"shabas",name:"כרטיס זכאות והנחה (שב\"ס)",kind:"נקודות לציוד אישי וספורט",g:"idf",closed:true},
 {id:"m1824",name:"מועדון 1824",kind:"מועדון של מקס",g:"org",issuer:"max",closed:true},
 {id:"ashmoret",name:"אשמורת",kind:"מועדון של ישראכרט",g:"org",issuer:"isracard",closed:true},
 {id:"behatzdaa",name:"בהצדעה",kind:"מועדון וכרטיס אשראי של מקס",g:"org",issuer:"max",closed:true},
{id:"behatzdaaload",loadable:true,name:"בהצדעה - כרטיסים נטענים",kind:"כרטיסים דיגיטליים שטוענים באפליקציית בהצדעה ומקבלים הנחה",g:"load",issuer:"max",closed:true},
{id:"tavzahav",loadable:true,name:"תו הזהב",kind:"כרטיס מתנה נטען, מכובד בהרבה רשתות",g:"load",issuer:"other"},
{id:"dreamcard",loadable:true,name:"DREAM CARD",kind:"כרטיס מתנה נטען",g:"load",issuer:"other"},
{id:"buymeall",loadable:true,name:"BuyMe",kind:"כרטיס מתנה דיגיטלי",g:"load",issuer:"other"},
 {id:"beyachad",name:"ביחד בשבילך",kind:"מועדון של מקס",g:"org",issuer:"max",closed:true},
 {id:"hever",name:"חבר - כרטיס האשראי",kind:"כרטיס אשראי של ישראכרט לחברי מועדון חבר",g:"org",issuer:"isracard",closed:true},
{id:"heverload",loadable:true,name:"חבר - כרטיס נטען",kind:"כרטיס נטען של חבר עם הנחות ברשתות",g:"load",issuer:"isracard",closed:true},
 {id:"corporate",name:"מועדון Corporate",kind:"מועדון הטבות לעובדי ארגונים",g:"org",closed:true},
 {id:"lifestyle",name:"לייף סטייל (סופר-פארם)",kind:"מועדון לקוחות של סופר-פארם",g:"other"},
 {id:"paisplus",name:"פיס פלוס",kind:"מועדון הטבות למנויי מפעל הפיס",g:"other",closed:true},
 {id:"yoter",name:"יותר",kind:"מועדון של ישראכרט",g:"idf",issuer:"isracard",closed:true},
 {id:"yachad",name:"יחד",kind:"מועדון של ישראכרט",g:"org",issuer:"isracard",closed:true},
 {id:"kranot",loadable:true,name:"קרנות השוטרים - כרטיס ההטבות הנטען",kind:"כרטיס נטען: טוענים כסף ומשלמים בהנחה ברשתות",g:"load",issuer:"max",closed:true},
{id:"kranotcc",name:"קרנות השוטרים - כרטיס האשראי",kind:"כרטיס אשראי של מקס לחברי קרנות",g:"idf",issuer:"max",net:"mastercard",closed:true},
 {id:"clalpay",name:"Clal Pay",kind:"מועדון של מקס",g:"org",issuer:"max",closed:true},
 {id:"hitechzone",name:"hitech zone",kind:"מועדון של כאל",g:"org",issuer:"cal",closed:true},
 {id:"maxbiz",name:"MAX Business",kind:"מועדון של מקס",g:"org",issuer:"max",closed:true},
 {id:"maxexec",name:"max executive",kind:"מועדון של מקס",g:"org",issuer:"max",closed:true},
 {id:"hot",name:"הוט",kind:"מועדון של ישראכרט",g:"pro",issuer:"isracard"},
 {id:"tmura",name:"תמורה",kind:"מועדון של מקס",g:"pro",issuer:"max",closed:true},
 {id:"extralaw",name:"Extra Members עורכי דין",kind:"מועדון של ישראכרט",g:"pro",issuer:"isracard",closed:true},
 {id:"hibenefit",name:"Hi-Benefit",kind:"מועדון של ישראכרט",g:"pro",issuer:"isracard",closed:true},
 {id:"p100",name:"P100",kind:"מועדון של ישראכרט",g:"pro",issuer:"isracard",closed:true},
 {id:"wincard",name:"+WINCARD",kind:"מועדון של מקס",g:"retail",issuer:"max"},
 {id:"doublew",name:"דאבל יו (W)",kind:"מועדון של ישראכרט",g:"retail",issuer:"isracard"},
 {id:"shufersal",name:"שופרסל",kind:"מועדון של כאל",g:"retail",issuer:"cal"},
 {id:"cal365",name:"Cal365 VIP",kind:"מועדון של כאל",g:"retail",issuer:"cal"},
 {id:"dreamcardvip",name:"DREAM CARD VIP",kind:"מועדון של מקס",g:"retail",issuer:"max"},
 {id:"ho",name:"H&O",kind:"מועדון של כאל",g:"retail",issuer:"cal"},
 
 {id:"powercard",name:"PowerCard",kind:"מועדון של כאל",g:"retail",issuer:"cal"},
 {id:"superfly",name:"SuperFly",kind:"מועדון של ישראכרט",g:"retail",issuer:"isracard"},
 {id:"victory",name:"VICTORY",kind:"מועדון של מקס",g:"retail",issuer:"max"},
 {id:"flycard",name:"אל על FLY CARD",kind:"מועדון של ישראכרט",g:"travel",issuer:"isracard"},
 {id:"tisot",name:"טיסות סודיות",kind:"מועדון של כאל",g:"travel",issuer:"cal"},
 {id:"flyall",name:"FlyAll",kind:"מועדון של כאל",g:"travel",issuer:"cal"},
 {id:"milesmore",name:"Miles & More",kind:"מועדון של כאל",g:"travel",issuer:"cal"},
 {id:"skymax",name:"SKYMAX",kind:"מועדון של מקס",g:"travel",issuer:"max"},
 {id:"hevercb",name:"חבר CashBack",kind:"קאשבק בקניות אונליין",g:"cash",issuer:"isracard",closed:true},
 {id:"htzonecb",name:"HTZone Cashback",kind:"כרטיס קאשבק",g:"cash",issuer:"cal"},
 {id:"cashcal",name:"CashCal",kind:"מועדון של כאל",g:"cash",issuer:"cal"},
 {id:"cashcalpro",name:"CashCal Pro",kind:"מועדון של כאל",g:"cash",issuer:"cal"},
 {id:"dinersextra",name:"Diners Extra",kind:"מועדון של דיינרס",g:"cash",issuer:"diners"},
 {id:"maxback",name:"MAX Back Total",kind:"מועדון של מקס",g:"cash",issuer:"max"},
 {id:"cashcalstud",name:"CashCal Pro סטודנטים",kind:"מועדון של כאל",g:"student",issuer:"cal"},
 {id:"tau",name:"TAU",kind:"מועדון של מקס",g:"student",issuer:"max",closed:true},
 {id:"istudent",name:"iStudent",kind:"מועדון הטבות",g:"student"},
 {id:"aguda",name:"אגודת הסטודנטים (המכללה למנהל)",kind:"מועדון הטבות",g:"student",closed:true},
 {id:"mycal",name:"My Cal",kind:"מועדון של כאל",g:"other",issuer:"cal"},
 {id:"mymax",name:"MyMAX",kind:"מועדון של מקס",g:"other",issuer:"max"},
 {id:"top",name:"TOP לאזרח הוותיק",kind:"מועדון של ישראכרט",g:"other",issuer:"isracard"},
 {id:"iai",name:"תעשייה אווירית",kind:"מועדון הטבות",g:"other",closed:true},{id:"visa",name:"Visa (כל המנפיקים)",kind:"הטבות Visa העולמיות",g:"card"},{id:"mastercard",name:"Mastercard (כל המנפיקים)",kind:"הטבות Mastercard Priceless",g:"card"},{id:"discountkey",name:"מפתח דיסקונט",kind:"מועדון ההטבות של בנק דיסקונט",g:"bank"},{id:"leumibonus",name:"לאומי בונוס",kind:"תוכנית ההטבות של כרטיסי לאומי",g:"bank"},{id:"fibi",name:"הבינלאומי",kind:"הטבות ללקוחות הבנק הבינלאומי",g:"bank"},{id:"poalimwonder",name:"Wonder (בנק הפועלים)",kind:"כרטיס של בנק הפועלים",g:"bank"},{id:"leumi",name:"כרטיסי בנק לאומי",kind:"כרטיסי אשראי של לאומי",g:"bank"},{id:"discount",name:"כרטיסי דיסקונט",kind:"כרטיסי אשראי של בנק דיסקונט",g:"bank"},{id:"mizrahi",name:"מזרחי-טפחות (מועדון כתום)",kind:"מועדון ההטבות של לקוחות מזרחי-טפחות",g:"bank"},{id:"pepper",name:"Pepper",kind:"כרטיס דיגיטלי של לאומי",g:"bank"},{id:"onezero",name:"One Zero",kind:"כרטיס של בנק וואן זירו",g:"bank"},{id:"bit",name:"bit / PayBox",kind:"אפליקציות תשלום",g:"card"},{id:"histadrut",name:"הסתדרות",kind:"מועדון חברי ההסתדרות",g:"org"},{id:"teachers",name:"הסתדרות המורים",kind:"מועדון חברי הסתדרות המורים",g:"org"},{id:"irgunmorim",name:"ארגון המורים",kind:"מועדון חברי ארגון המורים",g:"org"},{id:"naamat",name:"נעמ\"ת",kind:"מועדון חברות נעמ\"ת",g:"org"},{id:"bezeqtov",name:"בזק",kind:"מועדון לקוחות בזק",g:"other"},{id:"partner",name:"פרטנר",kind:"מועדון לקוחות פרטנר",g:"other"},{id:"cellcom",name:"סלקום",kind:"מועדון לקוחות סלקום",g:"other"},{id:"yes",name:"yes",kind:"מועדון לקוחות yes",g:"other"},{id:"pelephone",name:"פלאפון",kind:"מועדון לקוחות פלאפון",g:"other"},{id:"yellowpaz",name:"YELLOW (פז)",kind:"מועדון ההטבות של פז",g:"retail"},{id:"delek",name:"דלק",kind:"מועדון לקוחות דלק",g:"retail"},{id:"sonol",name:"סונול",kind:"מועדון לקוחות סונול",g:"retail"},{id:"doralon",name:"דור אלון",kind:"מועדון לקוחות דור אלון",g:"retail"},{id:"ramilevy",name:"רמי לוי",kind:"מועדון לקוחות רמי לוי",g:"retail"},{id:"yochananof",name:"יוחננוף",kind:"מועדון לקוחות יוחננוף",g:"retail"},{id:"osherad",name:"אושר עד",kind:"מועדון לקוחות אושר עד",g:"retail"},{id:"yeinotbitan",name:"יינות ביתן / קרפור",kind:"מועדון לקוחות קרפור",g:"retail"},{id:"castroclub",name:"קסטרו",kind:"מועדון לקוחות קסטרו",g:"retail"},{id:"golfclub",name:"גולף",kind:"מועדון לקוחות גולף",g:"retail"},{id:"renuar",name:"רנואר",kind:"מועדון לקוחות רנואר",g:"retail"},{id:"ikea",name:"IKEA Family",kind:"מועדון לקוחות איקאה",g:"retail"},{id:"aceclub",name:"ACE",kind:"מועדון לקוחות ACE",g:"retail"},{id:"homecenter",name:"הום סנטר",kind:"מועדון לקוחות הום סנטר",g:"retail"},{id:"steimatzky",name:"סטימצקי",kind:"מועדון לקוחות סטימצקי",g:"retail"},{id:"goodpharm",name:"גוד פארם",kind:"מועדון לקוחות גוד פארם",g:"retail"},{id:"israir",name:"ישראייר",kind:"מועדון הנוסע המתמיד של ישראייר",g:"travel"},{id:"arkia",name:"ארקיע",kind:"מועדון הנוסע המתמיד של ארקיע",g:"travel"},{id:"matmid",name:"מתמיד (אל על)",kind:"מועדון הנוסע המתמיד של אל על",g:"travel"},{id:"hilan",name:"חבר במקום העבודה (חילן/תלוש)",kind:"מועדון הטבות למעסיקים",g:"org"},{id:"kupat_cholim",name:"קופות החולים",kind:"מועדוני הטבות של כללית, מכבי, מאוחדת ולאומית",g:"other"},{id:"gimlaim",name:"גמלאים",kind:"מועדוני הטבות לגמלאים",g:"other"}
];
const GROUPS=[["card", "חברות כרטיסי אשראי"], ["bank", "בנקים ומועדוני בנקים"], ["load", "כרטיסים דיגיטליים נטענים"], ["idf", "צה\"ל, משטרה ושב\"ס"], ["org", "ארגונים ומקומות עבודה"], ["pro", "מקצועיים"], ["retail", "רשתות וסופרמרקטים"], ["travel", "טיסות ונוסע מתמיד"], ["cash", "החזר כספי"], ["student", "סטודנטים"], ["other", "כלליים ואחרים"]];
const PAYS=[["הכל",null],["בכרטיס אשראי",["credit","installments","points"]],["שוברים ותווי קנייה",["voucher","gift"]],["קופונים",["coupon"]],["קאשבק",["cashback"]],["חבר מועדון",["club","member","storeclub"]],["מבצעי החנות",["store"]]];let pay="הכל";
const CATS=["הכל","★ מועדפים","נגמר בקרוב","אופנה","מסעדות","סופר","דלק ורכב","בילוי ותרבות","חופשות וטיסות","אלקטרוניקה","בית","בריאות ויופי","ביטוח","אונליין"];
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>{try{const x=new URL(u);return x.protocol==="https:"?x.href:""}catch{return""}};
const norm=s=>String(s||"").toLowerCase().replace(/[\u0591-\u05C7'"׳״\-\s.()]/g,"");
// ---- same business? whole words only, so "ACE" never matches "The North Face" ----
const GENERIC=new Set(["מלון","מלונות","מסעדה","מסעדות","קנייה","קניה","תו","תוקנייה","שובר","בורגר","קפה","פיצה","שוק","בושם","מכולת","סופר","ביתמרקחת","מאפייה","קולנוע","סרט","סרטים","הצגה","תיאטרון","טיסה","טיסות","חופשה","נופש","משלוחים","משלוח","דלק","אופנה","ספורט","נעליים","גלידה","ספא","קארד","card","home","kids","shop","store","burger","pizza","cafe","market","מרקט","סושי","אופטיקה","תכשיטים","ביג","big","max","מקס","outlet","אאוטלט","אילת","ישראל","מספרה","בית","מתנה","giftcard","סופרמרקט","מינימרקט","סנדוויץבר","פלייס","כוכב","סטודיו","איטליה","זמן","קיוסק","פאב","bar","בר"]);
const SUBBRAND=/(^|[\s\-&])(home|הום|kids|קידס|ילדים|baby|junior|ג'וניור|co|אנד קו|men|women)(?=$|[\s\-,.])/i;
const LEAD=/(קנייה|קניה|שובר|רשת|אתר|נעלי|קפה|מסעדת|מותגי|חנויות|סניפי|אופנת|מלונות|[-–/])\s*[בל]?-?\s*$/;
const _edges=new Map();
function edges(s){s=String(s||"");let r=_edges.get(s);if(r)return r;let n="";const e=new Map([[0,0]]);let i=0;for(const ch of s.toLowerCase()){const k=norm(ch);
  if(!k){if(/[\s\-.()]/.test(ch))e.set(n.length,i+1)}else if(/[,/:+|–]/.test(k)){e.set(n.length,i);n+=k;e.set(n.length,i+1)}else n+=k;i+=ch.length}
 e.set(n.length,s.length);r=[n,e,s];if(_edges.size>20000)_edges.clear();_edges.set(s,r);return r}
function sameName(place,key){const P=edges(place),K=edges(key);if(P[0].length<2||K[0].length<2)return false;
 if(P[0]===K[0])return !GENERIC.has(P[0])||P[0]==="max"||P[0]==="מקס";
 const inKey=P[0].length<K[0].length,[S,big]=inKey?[P[0],K]:[K[0],P],[L,E,raw]=big;
 if(S.length<3||GENERIC.has(S)||!L.includes(S)||SUBBRAND.test(P[2])!==SUBBRAND.test(K[2]))return false;
 for(let i=L.indexOf(S);i>=0;i=L.indexOf(S,i+1)){const j=i+S.length;
  const st=E.has(i)?i:S.length>=4&&E.has(i-1)&&"בלהומ".includes(L[i-1])?i-1:-1;if(st<0)continue;
  if(!(E.has(j)||(S.length>=6&&E.has(j+1))))continue;
  if(inKey&&st===i&&st>0){const pre=raw.slice(0,E.get(st)),lat=/[a-z]/i;if(!LEAD.test(pre)&&lat.test(S)===lat.test(pre))continue}
  return true}
 return false}
// A card is "mine" only while it is in the wallet. Taking it out hides it and its deals everywhere;
// "gone" remembers that choice, so a club card can't quietly bring its issuer back.
const inWallet=p=>{const m=store.get("mine",null);return(!m||m.includes(p.id))&&!off.has(p.id)};
function setMine(ids){const before=store.get("mine",null)||[],gone=new Set(store.get("gone",[]));
 before.forEach(id=>{if(!ids.includes(id))gone.add(id)});ids.forEach(id=>gone.delete(id));
 const act=new Set(ids);ids.forEach(id=>{const p=prog(id);for(const i of[p.issuer,p.net])if(i&&!gone.has(i))act.add(i)});
 off=new Set(PROGRAMS.map(p=>p.id).filter(id=>!act.has(id)));store.set("mine",ids);store.set("gone",[...gone]);store.set("off",[...off])}
function refreshCards(){renderWallet();renderAll();renderNear();renderFx();billBanner();if(!$("abroad").hidden)renderAbroad(true)}
const prog=id=>PROGRAMS.find(p=>p.id===id)||{id,name:id,c:"#888"};
const pill=id=>{const p=prog(id);return `<span class="pill pc-${esc(p.id)}"><i></i>${esc(p.name)}</span>`};
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let billDays=store.get("billday",{});
const KINDS={credit:"זיכוי",buyme:"BuyMe",gift:"כרטיס מתנה",voucher:"תו / שובר",prepaid:"כרטיס נטען"};
let CARDS={},B=[],cat="הכל",off=new Set(store.get("off",[])),map,layer,me,stores=[];
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const fmtDate=s=>s?s.split("-").reverse().join("/"):"";
let LAST_SYNC="";
const active=()=>B.filter(b=>!off.has(b.program)&&(!b.validUntil||b.validUntil>=today()));
const dayOk=b=>!Array.isArray(b.days)||b.days.includes(new Date().getDate());
const byValue=(a,b)=>dayOk(b)-dayOk(a)||(b.value||0)-(a.value||0);
function daysText(b){const d=Array.isArray(b.days)?b.days:[];if(!d.length)return"";return d.length>1?`בכל חודש בין ה-${d[0]} ל-${d[d.length-1]}`:`רק ב-${d[0]} לכל חודש`}
function dealsFor(names){const ns=names.map(norm).filter(n=>n.length>1);if(!ns.length)return[];
 return active().filter(b=>[b.merchant,...(b.keywords||[])].some(k=>names.some(n=>sameName(n,k)))).sort(byValue)}
let sheetData=[];
const TYPES={credit:"הנחת אשראי",club:"חבר מועדון",coupon:"קופון",cashback:"החזר כספי",points:"נקודות / מיילים",installments:"תשלומים ללא ריבית",voucher:"שובר / תו מוזל",gift:"מתנה",member:"הטבת חבר",store:"מבצע כללי של החנות",storeclub:"מבצע לחברי מועדון החנות",other:"הטבה"};
const typeName=t=>TYPES[t]||TYPES.other;
const tpill=t=>`<span class="pill tp tp-${esc(TYPES[t]?t:"other")}">${esc(typeName(t))}</span>`;
const srcName=x=>x.program!=="other"&&prog(x.program)?.name||x.source||"";
function perProg(deals){const seen=new Set();return deals.filter(d=>!seen.has(d.program)&&seen.add(d.program))}
const chipsRow=deals=>{const o=perProg(deals).slice(1);return o.length?`<div class="dchips">${o.map(d=>`<span class="dchip pc-${esc(d.program)}"><i></i>${esc(srcName(d))} <b dir="ltr">${esc(dparts(d.discount).num||dparts(d.discount).pre)}</b></span>`).join("")}</div>`:""};
let LOGOS={};fetch("logos.json").then(r=>r.ok?r.json():{}).then(j=>{if(j&&typeof j==="object"){LOGOS=j;document.querySelectorAll(".av[data-ln]").forEach(el=>{const u=LOGOS[el.dataset.ln];if(u&&/^logos\/[a-z0-9_-]+\.(webp|png|jpg)$/.test(u)){el.className=el.className.replace(/ hue\d+/,"")+" img";el.innerHTML=`<img src="${esc(u)}" alt="" loading="lazy" decoding="async">`}})}}).catch(()=>{});
function logoOf(title,deals){const ok=u=>typeof u==="string"&&/^logos\/[a-z0-9_-]+\.(webp|png|jpg)$/.test(u);if(ok(LOGOS[title]))return LOGOS[title];const m=(deals||[]).map(d=>LOGOS[d.merchant]||d.logo).find(ok);return m||""}
function avatar(title,deals,big){const t=String(title||"").trim();const l=logoOf(t,deals);
 if(l)return `<span class="av${big?" big":""} img"><img src="${esc(l)}" alt="" loading="lazy" decoding="async"></span>`;
 let h=0;for(const ch of t)h=(h*31+ch.codePointAt(0))>>>0;const w=t.replace(/["'׳״.]/g,"").split(/\s+/).filter(Boolean);
 const ini=(w.length>1&&/[\u0590-\u05FFA-Za-z]/.test(w[1][0])?w[0][0]+w[1][0]:[...(w[0]||"?")].slice(0,2).join("")).toUpperCase();
 return `<span class="av${big?" big":""} hue${h%12}" data-ln="${esc(t)}"><b>${esc(ini)}</b></span>`}
// Discount as text with only the number standing out: "עד 35 אג' לליטר" -> small, big, small; "(…)" goes on its own line.
function dparts(v){const s=String(v||"").trim(),k=s.indexOf(" ("),main=k>0?s.slice(0,k):s,sub=k>0?s.slice(k+2).replace(/\)$/,""):"";
 const m=main.match(/₪\s?\d[\d,.]*|\d+\+\d+|\d[\d,.]*\s*%?\s*-\s*\d[\d,.]*\s*(?:%|₪)|\d[\d,.]*\s*(?:%|₪|אג')/);
 return m?{pre:main.slice(0,m.index).trim(),num:m[0].trim(),post:main.slice(m.index+m[0].length).trim().replace(/^הנחה$/,m[0].includes("%")?"":"הנחה"),sub}:{pre:main,num:"",post:"",sub}}
function dnum(v,cls=""){const p=dparts(v),t=x=>x?`<small>${esc(x)}</small>`:"";
 return `<span class="dn ${cls}"><span class="dnl">${t(p.pre)}${p.num?`<b dir="ltr">${esc(p.num)}</b>`:""}${t(p.post)}</span>${p.sub?`<small class="dns" dir="rtl">${esc(p.sub)}</small>`:""}</span>`}
const inAt=n=>/^[\u0590-\u05FF]/.test(n)?"ב"+n:"ב-"+n;
function item(i,title,sub,deals){const d=deals[0],hasC=/cbadge|abadge/.test(sub);
 const more=deals.length>1?`<span class="more">+${deals.length-1} הטבות נוספות</span>`:"";
 return `<button type="button" class="it${d||hasC?"":" none"}${d?" pc-"+esc(d.program):""}" data-i="${i}" ${d||hasC?"":"disabled"}><div class="ith">${avatar(title,deals)}<div><h3>${esc(title)}</h3><div class="m">${sub}</div>${d?`<div class="tps">${tpill(d.type)}${daysText(d)?`<span class="more">${esc(daysText(d))}</span>`:""}${more}</div>`:""}</div></div>${d?`<div class="best">${dnum(d.discount)}<span class="pill pc-${esc(d.program)}"><i></i>${esc(srcName(d))}</span></div>`:""}${chipsRow(deals)}</button>`}

// ---- favorites, expiring soon, savings calculator & tracker (all on-device) ----
const fkey=b=>[b.program,b.merchant,b.title].join("|");
let fav=new Set(store.get("fav",[]));
const soon=b=>{if(!b.validUntil)return false;const d=(new Date(b.validUntil)-new Date(today()))/864e5;return d>=0&&d<=7};
const num=s=>+String(s).replace(/,/g,"");
// how a deal turns into money: {p} percent, {f} fixed sum, {w,c} voucher worth w that costs c, {item:1} a specific product (no general saving)
function pctOf(x){const d=String(x.discount||""),t=String(x.title||""),all=d+" "+t;if(/עמל/.test(d))return null;if(x.partial)return{item:1};
 const N="(\\d[\\d,]*(?:\\.\\d+)?)",S="₪?\\s*",E="\\s*₪?";
 const m1=d.match(new RegExp(S+N+E+"\\s*ב-\\s*"+S+N)),m2=d.match(new RegExp(S+N+E+"\\s*במקום\\s*"+S+N));
 if(m1||m2){const w=num(m1?m1[1]:m2[2]),c=num(m1?m1[2]:m2[1]);return /שובר|תו קני|תווי קני|תו ב|תו דיגיטלי|תו מתנה|גיפט|gift/i.test(all)&&w>c?{w,c}:{item:1}}
 if(/1\s*\+\s*1/.test(d))return{item:1};
 const p=d.match(/(\d+(?:\.\d+)?)\s*%/);
 // a voucher with a known face value saves once per voucher, never a percent of the whole purchase
 if(p&&x.type==="voucher"){const g=String(x.details||"")+" "+t,q=t.match(new RegExp("משלמים\\s*"+N+E+"\\s*על תו בשווי\\s*"+N)),r=t.match(new RegExp("שובר\\s*"+N+E+"\\s*ב-\\s*"+N)),v=g.match(new RegExp("תו קני+ה\\s*"+N+"\\s*₪"));
  if(q||r){const w=num(q?q[2]:r[1]),c=num(q?q[1]:r[2]);return /תו |גיפט|שובר/.test(String(x.details||"")+(r?"שובר":""))&&w>c?{w,c}:{item:1}}
  if(v){const w=num(v[1]);return{w,c:Math.round(w*(100-p[1]))/100}}}
 if(p){const n=Math.min(100,+p[1]);if(/תוספת/.test(d))return{p:Math.round(n/(100+n)*1e4)/100};
  return new RegExp("עד\\s*"+p[1].replace(".","\\.")+"\\s*%").test(all)?{p:n,up:1}:{p:n}}
 if(!/הנחה|זיכוי|החזר|קאשבק|הטבה/.test(d)||/החל מ/.test(d))return null;const f=d.match(/₪\s*(\d[\d,]*(?:\.\d+)?)|(\d[\d,]*(?:\.\d+)?)\s*₪/);return f?{f:num(f[1]||f[2])}:null}
function minOf(x){if(+x.minSpend>0)return +x.minSpend;const m=(String(x.discount||"")+" "+String(x.title||"")).match(/(?:מעל|(?:ברכישה|בקנייה|בקניה|ברכישת|קנייה) (?:מעל|מ-|של|החל מ-))\s*₪?\s*(\d[\d,]*)\s*₪/);return m?num(m[1]):0}
const upTo=x=>!!pctOf(x)?.up;
function saveFor(x,amt){if(!dayOk(x))return null;const v=pctOf(x);if(!v||v.item||!(amt>0))return null;if(amt<minOf(x))return 0;
 let s=v.w?(amt>=v.w?v.w-v.c:null):v.p!=null?amt*v.p/100:Math.min(v.f,amt);if(s==null)return null;if(+x.cap>0)s=Math.min(s,+x.cap);return Math.round(s*100)/100}
function whyNot(x){if(!dayOk(x))return "לא בתוקף היום, "+daysText(x);const v=pctOf(x);return v&&v.w?"השובר מתאים לקנייה מ-"+nis(v.w)+" ומעלה":v&&v.item?"מחיר מיוחד למוצר מסוים, לא הנחה על כל הקנייה":"לא ניתן לחשב אוטומטית"}
let saved=store.get("saved",[]);
const ym=()=>today().slice(0,7);
function savedSum(pfx){return saved.filter(s=>s.date.startsWith(pfx)).reduce((t,s)=>t+s.saved,0)}
function renderSaved(){monthReport();const e=$("savebox");if(!e)return;const m=savedSum(ym()),y=savedSum(today().slice(0,4));
 e.innerHTML=`<div class="sv"><b>${esc(nis(m))}</b><span>חסכת החודש</span></div><div class="sv"><b>${esc(nis(y))}</b><span>חסכת השנה</span></div><div class="sv"><b>${saved.length}</b><span>פעמים שמימשת הטבה</span></div>`;
 const s=$("st-s");if(s)s.textContent=nis(m);
 const dd=$("savedetail");if(!dd)return;const mm=saved.filter(x=>x.date.startsWith(ym()));const by={};mm.forEach(x=>{const n=srcNameP(x.program);by[n]=(by[n]||0)+x.saved});
 const rows=Object.entries(by).sort((p,q)=>q[1]-p[1]);
 dd.innerHTML=(rows.length?`<h3>החודש לפי כרטיס</h3><div class="sbars">${rows.map(([n,v])=>`<div class="sbar"><span>${esc(n)}</span><i data-w="${Math.max(6,Math.round(v/rows[0][1]*100))}"></i><b>${esc(nis(v))}</b></div>`).join("")}</div>`:"")+
 (saved.length?`<h3>מימושים אחרונים</h3><div class="shist">${saved.map((x,k)=>[x,k]).slice(-8).reverse().map(([x,k])=>`<div class="sh"><div><b>${esc(x.store)}</b><span class="m">${esc(fmtDate(x.date))} · ${esc(srcNameP(x.program))} · קנייה של ${esc(nis(x.amount))}</span></div><b class="g">${esc(nis(x.saved))}</b><button type="button" class="x" data-sdel="${k}" aria-label="מחק רישום">✕</button></div>`).join("")}</div><p class="hint">החיסכון מחושב לפי תנאי ההטבה וסכום הקנייה שהקלדת, ולכן הוא הערכה.</p>`:"");dd.querySelectorAll("[data-w]").forEach(i=>i.style.setProperty("--w",i.dataset.w+"%"))}
function monthReport(){const el=$("monthrep");if(!el)return;
 const cur=ym(),d=new Date(cur+"-01T12:00:00");d.setMonth(d.getMonth()-1);const prev=d.toISOString().slice(0,7);
 const m=savedSum(cur),p=savedSum(prev);const mm=saved.filter(x=>x.date.startsWith(cur));
 const byStore={};mm.forEach(x=>byStore[x.store]=(byStore[x.store]||0)+x.saved);const top=Object.entries(byStore).sort((a,b)=>b[1]-a[1])[0];
 const months={};saved.forEach(x=>{const k=x.date.slice(0,7);months[k]=(months[k]||0)+x.saved});const best=Object.entries(months).sort((a,b)=>b[1]-a[1])[0];
 const used=new Set(saved.map(x=>norm(x.store)));
 const seen=new Set();const unused=active().filter(b=>(b.value||0)>=15&&!used.has(norm(b.merchant))).sort(byValue).filter(b=>{const k=norm(b.merchant);if(seen.has(k))return false;seen.add(k);return true}).slice(0,6);
 const delta=p?Math.round((m-p)/p*100):null;
 const lc=liveCredits().filter(c=>{const d=daysLeft(c.exp);return d!=null&&d<=45}).sort((x,y)=>x.exp<y.exp?-1:1).slice(0,2).map(c=>({t:c.kind&&KINDS[c.kind]===c.store?`זיכוי ${c.store}`:`${KINDS[c.kind]||"זיכוי"} ${inAt(c.store)}`,v:nis(c.amount),s:`פג בעוד ${daysLeft(c.exp)} ימים`,k:"c"}));
 const sk=new Set();const ld=active().filter(b=>b.validUntil&&(b.value||0)>=15&&daysLeft(b.validUntil)<=21&&!used.has(norm(b.merchant))).sort(byValue).filter(b=>{const k=norm(b.merchant);if(sk.has(k))return false;sk.add(k);return true}).slice(0,3-lc.length).map(b=>({t:b.merchant,v:b.discount,s:`${srcName(b)} · נגמר בעוד ${daysLeft(b.validUntil)} ימים`,k:"d",m:b.merchant}));
 const table=[...lc,...ld];
 const tableHtml=table.length?`<div class="mtable"><h3><i class='i i-clock' aria-hidden='true'></i>כסף שנשאר על השולחן</h3>${table.map(x=>`<button type="button" class="mr-u"${x.k==="d"?` data-um="${esc(x.m)}"`:` data-go="credits"`}><span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span>${dnum(x.v,"pb-v")}</button>`).join("")}</div>`:"";
 el.innerHTML=tableHtml+`<h3><i class='i i-chart' aria-hidden='true'></i>הדוח החודשי</h3><div class="mr-grid">
  <div class="mr"><small>החודש</small><b>${esc(nis(m))}</b>${delta!=null?`<em class="${delta>=0?"up":"down"}">${delta>=0?"▲":"▼"} ${Math.abs(delta)}% מהחודש שעבר</em>`:`<em>${p?"":"אין עדיין נתונים מהחודש שעבר"}</em>`}</div>
  <div class="mr"><small>החודש שעבר</small><b>${esc(nis(p))}</b></div>
  <div class="mr"><small>החנות שבה חסכת הכי הרבה החודש</small><b>${top?esc(top[0]):"עוד אין"}</b>${top?`<em>${esc(nis(top[1]))}</em>`:""}</div>
  <div class="mr"><small>החודש הכי טוב שלך</small><b>${best?esc(fmtDate(best[0]+"-01").slice(3)):"עוד אין"}</b>${best?`<em>${esc(nis(best[1]))}</em>`:""}</div></div>
  ${unused.length?`<h3><i class='i i-bulb' aria-hidden='true'></i>הטבות שוות שעוד לא ניצלת</h3><div class="mr-un">${unused.map(b=>`<button type="button" class="mr-u" data-um="${esc(b.merchant)}"><span><b>${esc(b.merchant)}</b><small>${esc(srcName(b))}</small></span>${dnum(b.discount,"pb-v")}</button>`).join("")}</div>`:""}
  <p class="hint">הדוח מחושב מהמימושים שסימנת ב"מימשתי את ההטבה", ונשמר רק בטלפון שלך.</p>`}
document.addEventListener("click",e=>{const b=e.target.closest("[data-um]");if(!b)return;const n=b.dataset.um;openSheet(n,active().filter(d=>d.merchant===n).sort(byValue))});
function srcNameP(p){const q=PROGRAMS.find(z=>z.id===p);return q?q.name:p}
document.addEventListener("click",e=>{const b=e.target.closest("[data-sdel]");if(!b)return;if(!b.dataset.sure){b.dataset.sure=1;b.textContent="בטוח?";return}saved.splice(+b.dataset.sdel,1);store.set("saved",saved);renderSaved()});
let sheetDeals=[],sheetTitle="";
function calcPaint(){const raw=+($("calcAmt")?.value||0);const eil=!!$("calcEilat")?.checked;const amt=eil?Math.round(raw/(1+VAT)*100)/100:raw;
 document.querySelectorAll("#sheetBody .deal").forEach((el,k)=>{const o=el.querySelector(".save");if(!o)return;const v=saveFor(sheetDeals[k],amt);
  o.innerHTML=amt>0?(v===0&&minOf(sheetDeals[k])>amt?`<span>מינימום קנייה ${esc(nis(minOf(sheetDeals[k])))}</span>`:v!=null?`<span>${upTo(sheetDeals[k])?"תחסוך עד":"תחסוך"}</span> ${esc(nis(v))} · <span>תשלם</span> ${esc(nis(Math.round((amt-v)*100)/100))}`:`<span>${esc(whyNot(sheetDeals[k]))}</span>`):""});
 const best=amt>0?sheetDeals.map((x,k)=>[saveFor(x,amt),k]).filter(z=>z[0]!=null).sort((p,q)=>q[0]-p[0])[0]:null;
 const r=$("calcRes");if(r)r.textContent=(eil&&raw>0?"באילת המחיר בלי מע\"מ הוא "+nis(amt)+" (במקום "+nis(raw)+"). ":"")+(best?"הכי משתלם בקנייה הזו: "+srcName(sheetDeals[best[1]])+", חיסכון של "+(upTo(sheetDeals[best[1]])?"עד ":"")+nis(best[0])+(eil?" נוסף על החיסכון במע\"מ":""):"")}
const VAT=0.18;
document.addEventListener("change",e=>{if(e.target.id==="calcEilat"){store.set("eilat",e.target.checked);calcPaint()}});
function trustHtml(x){const d=String(x.seen||LAST_SYNC||"").slice(0,10);if(!d)return"";const age=Math.floor((new Date(today())-new Date(d))/864e5);const ok=age<=14;
 return `<div class="trust${ok?"":" old"}"><span><span>${ok?"✓ אומת":"⚠ לא אומת לאחרונה"}</span> · <span>${esc(srcName(x))}</span> · <span>עודכן</span> <span>${esc(fmtDate(d))}</span></span><button type="button" class="bad" data-bad>ההטבה לא עבדה?</button></div>`}
function dealHtml(x,best){const u=safeUrl(x.url);
 return `<div class="deal${best?" top pc-"+esc(x.program):""}">${best?`<div class="crown">ההטבה הכי משתלמת כאן</div>`:""}
 <div class="dh"><div class="v">${dnum(x.discount)}</div><button type="button" class="star" data-fav="${esc(fkey(x))}" aria-pressed="${fav.has(fkey(x))}" aria-label="מועדף">★</button><div class="tags">${tpill(x.type)}<span class="pill pc-${esc(x.program)}"><i></i>${esc(srcName(x))}</span></div></div>
 ${x.title?`<div class="dt">${esc(x.title)}</div>`:""}
 ${daysText(x)?`<div class="dayl${dayOk(x)?" on":""}"><i class='i i-clock' aria-hidden='true'></i><span>${esc(daysText(x))}</span>${dayOk(x)?" · <b>בתוקף היום</b>":""}</div>`:""}
 ${x.comboTip?`<div class="combo"><i class='i i-bulb' aria-hidden='true'></i>${esc(x.comboTip)}</div>`:""}
 ${x.code?`<button type="button" class="code" data-code="${esc(x.code)}">קוד קופון: <b>${esc(x.code)}</b> · העתק</button>`:""}
 <dl>
 ${x.details?`<dt>פרטים</dt><dd>${esc(x.details)}</dd>`:""}
 ${x.howToRedeem?`<dt>איך מממשים</dt><dd>${esc(x.howToRedeem)}</dd>`:""}
 ${x.stacking?`<dt>כפל מבצעים</dt><dd>${esc(x.stacking)}</dd>`:""}
 ${x.limits?`<dt>מגבלות</dt><dd>${esc(x.limits)}</dd>`:""}
 ${+x.cap>0?`<dt>תקרת הנחה</dt><dd>עד ${esc(nis(+x.cap))}</dd>`:""}
 ${+x.minSpend>0?`<dt>מינימום קנייה</dt><dd>${esc(nis(+x.minSpend))}</dd>`:""}
 ${x.online!=null?`<dt>איפה</dt><dd>${x.online?(x.type==="cashback"||x.category==="אונליין"||/באתר(?! ו)/.test(String(x.title||""))?"אונליין בלבד":"בחנות וגם אונליין"):"בחנות בלבד"}</dd>`:""}
 ${x.validUntil?`<dt>בתוקף עד</dt><dd>${esc(fmtDate(x.validUntil))}</dd>`:""}
 ${x.source&&x.program!=="other"?`<dt>מקור</dt><dd>${esc(x.source)}</dd>`:""}
 </dl>${trustHtml(x)}<div class="save" aria-live="polite"></div><button type="button" class="used ghost">מימשתי את ההטבה</button>${u?`<a class="src" href="${esc(u)}" target="_blank" rel="noopener noreferrer">לעמוד ההטבה באתר המקורי</a>`:""}</div>`}
// ---- who accepts what: gift cards, prepaid cards and bit. Not a discount, so never mixed into the ranking ----
let ACC={},accFlat=[],accMemo=new Map(),accExact=new Map();
const ALIAS=[["castro","קסטרו"],["fox","פוקס"],["foxhome","פוקס הום"],["mango","מנגו"],["golf","גולף"],["golfkids","גולף קידס"],["delta","דלתא"],["renuar","רנואר"],["foot locker","פוט לוקר","פוטלוקר"],["adidas","אדידס"],["nike","נייקי"],["puma","פומה"],["laline","ללין"],["sabon","סבון"],["the body shop","הבודי שופ","בודי שופ"],["steimatzky","סטימצקי"],["minene","מיננה"],["shilav","שילב"],["terminal x","טרמינל איקס"],["factory 54","פקטורי 54"],["lee cooper","לי קופר"],["nautica","נאוטיקה"],["timberland","טימברלנד"],["emporium","אמפוריום"],["aldo","אלדו"],["gali","גלי"],["story","סטורי"],["papaya","פפאיה"],["crazy line","קרייזי ליין"],["naaman","נעמן"],["soltam","סולתם"],["dominos","דומינו'ס פיצה","דומינוס"],["golda","גולדה"],["skechers","סקצ'רס"],["flying tiger","flying tiger copenhagen","פליינג טייגר"],["american eagle","אמריקן איגל"],["tommy hilfiger","טומי הילפיגר"],["the children's place","צ'ילדרנ'ס פלייס"],["yves rocher","איב רושה"],["swarovski","סורובסקי","סברובסקי"],["clarins","קלארינס"],["yellow","ילו"],["rami levy","רמי לוי"],["isrotel","ישרוטל"],["max stock","מקס סטוק"],["urban","אורבן"],["quiksilver","קוויקסילבר"],["billabong","בילבונג"],["levi's","ליוויס"],["intima","אינטימה"],["femina","פמינה"],["zara","זארה"],["mac","מאק"],["h&o","h&o"]];
const aliasMap=new Map();ALIAS.forEach(g=>g.forEach(n=>aliasMap.set(norm(n),g)));
const withAlias=names=>[...new Set(names.flatMap(n=>[n,...(aliasMap.get(norm(n))||[])]))];
function setAcc(j){ACC=j&&j.cards&&typeof j.cards==="object"?j.cards:{};accFlat=[];accMemo.clear();accExact.clear();
 for(const[id,c]of Object.entries(ACC))if(PROGRAMS.some(p=>p.id===id)&&Array.isArray(c.list))for(const x of c.list)if(Array.isArray(x)&&typeof x[0]==="string"&&x[0])accFlat.push({id,n:x[0],on:!!x[1],c:String(x[2]||""),u:safeUrl(x[3])})}
fetch("accept.json").then(r=>r.ok?r.json():null).then(j=>{if(!j)return;setAcc(j);renderAll();if(stores.length)renderNear()}).catch(()=>{});
// different businesses whose names share a word: if only one side has the second word, it is not the same place
const DISTINCT=[[/\blee\b|לי קופר/i,/cooper|קופר/i],[/golf|גולף/i,/מועדון|קיסריה/],[/urban|אורבן/i,/giraffa|spa|ממילא/i],[/ג'ונגל/,/סיטי|הצגה|ספר /],[/המטבח/,/עולם/],[/הסוד/,/שאולי/],[/lorens/i,/lorensy/i],[/היכל הקרח/,/חולון/],[/היכל הקרח/,/באר שבע/]];
const accSame=(n,x)=>sameName(n,x)&&!DISTINCT.some(([p,w])=>p.test(n+" "+x)&&w.test(n)!==w.test(x));
// cards known to be honoured at a store: [{id, on, c, u}], one per card
function acceptFor(names){const ns=withAlias(names).filter(n=>norm(n).length>1),key=ns.join("|");let r=accMemo.get(key);if(r)return r;
 const by=new Map();for(const x of accFlat)if(ns.some(n=>accSame(n,x.n))){const ex=ns.some(n=>norm(n)===norm(x.n)),longer=!ex&&ns.every(n=>norm(x.n).length>norm(n).length+3);const o=by.get(x.id);if(o){o.on=o.on||x.on;if(!longer)o.as="";else if(o.as)o.as+=" / "+x.n;if(x.c&&!o.c.includes(x.c))o.c.push(x.c);o.u=o.u||x.u}else by.set(x.id,{id:x.id,on:x.on,c:x.c?[x.c]:[],u:x.u,as:longer?x.n:""})}
 r=[...by.values()];if(accMemo.size>3000)accMemo.clear();accMemo.set(key,r);return r}
const ACCNOTE={behatzdaaload:1,dreamcard:1};
function acceptHtml(names){const ns=withAlias(names),rows=new Map();
 for(const a of acceptFor(names))rows.set(a.id,{id:a.id,note:[a.as&&"ברשימה: "+a.as,ACCNOTE[a.id]&&a.c.join(" · "),a.on?a.id==="bit"?"באתר של העסק":"גם באונליין":"",ACC[a.id]?.unofficial?"לא מרשימה רשמית":""].filter(Boolean).join(" · "),d:null,ok:1});
 for(const b of B){if(b.validUntil&&b.validUntil<today())continue;if(!ns.some(n=>sameName(n,b.merchant)))continue;const o=rows.get(b.program);if(!o)rows.set(b.program,{id:b.program,note:daysText(b),d:b});else if(!o.d||byValue(o.d,b)>0){o.d=b;if(!o.ok)o.note=daysText(b)}}
 if(!rows.size)return"";const all=[...rows.values()].sort((x,y)=>(y.d?.value||0)-(x.d?.value||0)),mine=all.filter(x=>!off.has(x.id)),rest=all.filter(x=>off.has(x.id));
 const row=x=>`<li class="pc-${esc(x.id)}"><span class="ac-n"><b>${esc(prog(x.id).name)}</b><small>${x.ok?"<span>מכבדים כאן</span>":"<span>יש הטבה לכרטיס הזה</span>"}${x.note?` · <span>${esc(x.note)}</span>`:""}</small></span>${x.d?dnum(x.d.discount,"ac-v"):`<span class="ac-ok" aria-hidden="true">✓</span>`}</li>`;
 return `<section class="acc"><h4>אילו כרטיסים עובדים כאן</h4>${mine.length?`<ul>${mine.map(row).join("")}</ul>`:`<p class="hint">אף אחד מהכרטיסים בארנק שלך.</p>`}${rest.length?`<details${mine.length?"":" open"}><summary><span>כרטיסים שלא בארנק שלך</span> <b>${rest.length}</b></summary><ul>${rest.map(row).join("")}</ul></details>`:""}<p class="m">כרטיס שלא מופיע כאן אולי גם מתקבל, פשוט אין מקור שמאשר את זה.</p></section>`}
// stores that match the search but have no deal on the cards in the wallet
let extraStores=[];
function extraHtml(q,have){extraStores=[];if(q.length<2||!B.length)return"";const seen=new Set(have.map(norm)),m=new Map();
 const add=(n,id)=>{const k=norm(n);if(!k.includes(q)||seen.has(k))return;const o=m.get(k)||{n,ids:new Set()};o.ids.add(id);m.set(k,o)};
 accFlat.forEach(x=>add(x.n,x.id));B.forEach(b=>{if(off.has(b.program)&&(!b.validUntil||b.validUntil>=today()))add(b.merchant,b.program)});
 extraStores=[...m.values()].slice(0,40);
 return extraStores.length?`<h3 class="exh">עוד עסקים, ומה עובד בהם</h3><div class="exl">${extraStores.map((x,i)=>`<button type="button" class="exr" data-ex="${esc(x.n)}">${avatar(x.n,[])}<span><b>${esc(x.n)}</b><small>${[...x.ids].slice(0,3).map(id=>`<span>${esc(prog(id).name)}</span>`).join(", ")}${x.ids.size>3?` +${x.ids.size-3}`:""}</small></span></button>`).join("")}</div>`:""}
document.addEventListener("click",e=>{const b=e.target.closest("[data-ex]");if(b)openSheet(b.dataset.ex,dealsFor([b.dataset.ex]),[b.dataset.ex])});
// card page: what the card gives and the searchable list of places that honour it
const ABOUT={
 behatzdaaload:["כמה כרטיסים, וכל אחד נותן הנחה אחרת בזמן הטעינה: כרטיס מסעדות כ-20%, כרטיס רשתות ופנאי 15%, וכרטיס רשתות מזון כ-7%. טוענים באתר או באפליקציה של בהצדעה.","הרשימה מאתר חיצוני ולא מבהצדעה עצמה. בדוק באפליקציה לפני שטוענים."],
 buymeall:["שובר דיגיטלי שמשלמים איתו בעסקים שברשימה. זה אמצעי תשלום ולא הנחה.","הרשימה מהאתר הרשמי של BuyMe, לשובר BUYME ALL. בשוברי BuyMe אחרים הרשימה שונה."],
 tavzahav:["תו קנייה שמשלמים איתו ברשתות שברשימה.","הרשימה מאתר חיצוני שריכז את פרסומי המנפיק."],
 dreamcard:["יש שני סוגים. כרטיס שמתחיל ב-8765 עובד יחד עם מבצעים, וכרטיס שמתחיל ב-1234 לא. לא מתקבל בעודפים, ותקף ל-5 שנים.","הרשימה מהאתר הרשמי של הכרטיס."],
 bit:["עסקים שמקבלים תשלום בביט.","אין רשימה רשמית של ביט, לכן מופיעים רק עסקים שמצאתי להם מקור. ברוב העסקים האחרים כדאי לשאול בקופה."],
 kranotcc:["כרטיס Mastercard של מקס לחברי קרנות, בלי דמי כרטיס. מחזיר עד 30% ברשתות של \"קרנות הטבות\". גם ההטבות של Mastercard חלות עליו.","ההנחות של כרטיס האשראי מופיעות באתר קרנות, ועדיין לא נכנסו לאפליקציה."],
 mastercard:["ההטבות של Mastercard Day, לכל כרטיס Mastercard של כל בנק וחברה. רובן תקפות רק ב-10 לכל חודש.",""],
 visa:["לא מצאתי כרגע הטבות פעילות של Visa בישראל.",""]};
function aboutHtml(id){const a=ABOUT[id];return a?`<div class="abt"><p>${esc(a[0])}</p>${a[1]?`<p class="m">${esc(a[1])}</p>`:""}</div>`:""}
let accList=[],accShown=60;
function accRows(){const q=norm($("aq")?.value||""),r=accList.filter(x=>!q||norm(x.n+" "+x.c).includes(q));
 $("aqN").textContent=q?`${r.length} תוצאות`:"";
 $("aqL").innerHTML=r.slice(0,accShown).map(x=>`<button type="button" class="exr" data-ex="${esc(x.n)}">${avatar(x.n,[])}<span><b>${esc(x.n)}</b><small>${[x.c&&`<span>${esc(x.c)}</span>`,x.on&&`<span>${x.id==="bit"?"באתר של העסק":"גם באונליין"}</span>`].filter(Boolean).join(" · ")}</small></span></button>`).join("")+(r.length>accShown?`<button type="button" class="ghost" data-amore>הצג עוד</button>`:"")||`<p class="hint">לא נמצא עסק בשם הזה ברשימה</p>`}
function accHtml(id){const c=ACC[id];accList=accFlat.filter(x=>x.id===id).sort((x,y)=>x.n.localeCompare(y.n,"he"));accShown=60;if(!accList.length)return"";const u=safeUrl(c.url);
 return `<h2 class="vsub">איפה מכבדים <span class="vn">${accList.length.toLocaleString("en-US")}</span></h2><input id="aq" class="vq" type="search" maxlength="40" placeholder="חפש עסק" aria-label="חפש עסק שמכבד את הכרטיס" autocomplete="off"><p class="hint" id="aqN" aria-live="polite"></p><div class="exl" id="aqL"></div><p class="m"><span>עודכן</span> <span>${esc(fmtDate(c.date))}</span>${u?` · <a href="${esc(u)}" target="_blank" rel="noopener noreferrer">למקור</a>`:""}</p>`}
$("vbody").addEventListener("input",e=>{if(e.target.id==="aq"){accShown=60;accRows()}});
$("vbody").addEventListener("click",e=>{if(e.target.closest("[data-amore]")){accShown+=120;accRows()}});
function openSheet(title,deals,names,info){
 const cr=creditsFor(names||[title]);
 const types=[...new Set(deals.map(d=>typeName(d.type)))];
 sheetDeals=deals;sheetTitle=title;$("sheetBody").innerHTML=`<div class="shh">${avatar(title,deals,1)}<h3>${esc(title)}</h3></div><p class="sub">${deals.length?`${deals.length===1?"הטבה אחת":deals.length+" הטבות"} בחנות הזו · ${esc(types.join(", "))}`:"אין כרגע הנחה בכרטיסים שבארנק שלך"}</p>`+(cr.length?`<div class="banner">יש לך כאן זיכוי: ${cr.map(c=>esc(nis(c.amount))+(c.note?" ("+esc(c.note)+")":"")).join(", ")}</div>`:"")+cardsFor(title).map(([x,k])=>`<button type="button" class="ccquick" data-cc="${k}">הצג כרטיס מועדון: ${esc(x.name)}</button>`).join("")+(deals.length?`<div class="calc"><label for="calcAmt">כמה אתה עומד לשלם?</label><input id="calcAmt" type="number" inputmode="decimal" min="0" step="1" placeholder="₪"><label class="eilat"><input type="checkbox" id="calcEilat" ${store.get("eilat",false)?"checked":""}> קנייה באילת (ללא מע"מ)</label><div class="quick">${[50,100,250,500].map(n=>`<button type="button" data-amt="${n}">${n} ₪</button>`).join("")}</div><div id="calcRes" class="calcres"></div></div>`:"")+deals.map((x,k)=>dealHtml(x,k===0&&dayOk(x))).join("")+acceptHtml(names||[title])+infoHtml(info)+`<div class="brbox"><button type="button" class="ghost brbtn" data-br="${esc(title)}">סניפים קרובים, שעות וניווט</button><div class="brlist"></div></div>`;
 if(!$("sheet").open)$("sheet").showModal();$("sheet").scrollTop=0}
function renderOnline(){const q=norm($("q").value);let r=active().filter(b=>b.online===true||b.category==="אונליין"||b.site);
 if(q)r=r.filter(b=>norm([b.merchant,b.site,b.title,b.details].join(" ")).includes(q));
 const by={};r.forEach(b=>(by[b.merchant]=by[b.merchant]||[]).push(b));Object.values(by).forEach(g=>g.sort(byValue));
 const keys=Object.keys(by).sort((a,b)=>byValue(by[a][0],by[b][0]));onlineData=keys.map(k=>[k,by[k]]);
 const host=u=>{try{return new URL(u).hostname.replace(/^www\./,"")}catch{return""}};
 $("online").innerHTML=keys.length?keys.map((k,i)=>item("o"+i,k,esc(host(by[k].find(b=>b.site)?.site||"")||by[k][0].category||"אונליין"),by[k])).join(""):`<div class="empty">${B.length?"אין כרגע הטבות אונליין":"הטבות האונליין יופיעו כאן אחרי הסנכרון."}</div>`}
let onlineData=[];
function renderAll(){renderOnline();monthReport();const q=norm($("q").value);let r=active();
 if(cat==="★ מועדפים")r=r.filter(b=>fav.has(fkey(b)));else if(cat==="נגמר בקרוב")r=r.filter(soon);else if(cat!=="הכל")r=r.filter(b=>b.category===cat);
 {const pt=(PAYS.find(p=>p[0]===pay)||[])[1];if(pt)r=r.filter(b=>pt.includes(b.type))}
 if(q)r=r.filter(b=>norm([b.merchant,b.title,b.category,b.details,(b.keywords||[]).join(" ")].join(" ")).includes(q));
 const by={};r.forEach(b=>(by[b.merchant]=by[b.merchant]||[]).push(b));Object.values(by).forEach(g=>g.sort(byValue));
 const keys=Object.keys(by).sort((a,b)=>byValue(by[a].sort(byValue)[0],by[b].sort(byValue)[0]));
 sheetData=keys.map(k=>[k,by[k]]);
 const ex=extraHtml(q,keys);
 $("all").innerHTML=keys.length?keys.map((k,i)=>item("a"+i,k,`${esc(by[k][0].category||"")}${by[k].length>1?" · "+by[k].length+" הטבות":""}`,by[k])).join("")+ex:ex||`<div class="empty">${B.length?"לא נמצאה הטבה מתאימה":"ההטבות יופיעו כאן אחרי הסנכרון הראשון."}</div>`}
// ---- search by product: "נעלי ספורט" -> relevant stores, best deal, best card, nearest branch ----
const PRODUCTS=[
 {w:["נעל","נעליים","סניקרס","shoes","sneakers"],cat:"אופנה",b:["נייקי","nike","אדידס","adidas","פומה","puma","foot locker","פוטלוקר","סקופ","נעלי","אלדו","aldo","mega sport","מגה ספורט","אלוף ספורט","שוז","skechers","סקצ'רס","new balance","ניו באלאנס","קרוקס","crocs","ספורט"]},
 {w:["ספורט","כושר","ריצה","אימון"],cat:"אופנה",b:["ספורט","nike","adidas","puma","מגה ספורט","אלוף ספורט","decathlon","דקטלון","הולמס פלייס","כושר","gym","fitness"]},
 {w:["בגד","בגדים","חולצ","מכנס","שמל","ג'ינס","הלבשה"],cat:"אופנה",b:[]},
 {w:["פיצה","pizza"],cat:"מסעדות",b:["פיצה","pizza","דומינוס","domino","פיצה האט","pizza hut","פאפא ג'ונס","papa john"]},
 {w:["המבורגר","בורגר","burger"],cat:"מסעדות",b:["בורגר","burger","מקדונלד","mcdonald","בורגר קינג","burger king","בורגראנץ","מוזס","agadir","אגדיר","BBB","גולדה"]},
 {w:["סושי","sushi","אסייתי"],cat:"מסעדות",b:["סושי","sushi","ג'פניקה","japanika","גיראף","giraffe","מוזס","wok","ווק"]},
 {w:["קפה","coffee","בית קפה"],cat:"מסעדות",b:["קפה","cafe","coffee","ארומה","aroma","קפה קפה","לנדוור","landwer","גרג","greg","רולדין","roladin","קפה ג'ו","joe"]},
 {w:["גלידה","ice cream"],cat:"מסעדות",b:["גלידה","גולדה","ויקטורי","ice","אניטה","anita","בן אנד","ben &"]},
 {w:["מסעדה","ארוחה","אוכל"],cat:"מסעדות",b:[]},
 {w:["סרט","קולנוע","cinema"],cat:"בילוי ותרבות",b:["סינמה","cinema","יס פלאנט","yes planet","לב","רב חן","סינמה סיטי","הוט סינמה","סרט","קולנוע"]},
 {w:["הופעה","הצגה","תיאטרון","מופע"],cat:"בילוי ותרבות",b:["תיאטרון","הצגה","מופע","הופעה","קומדי","בר"]},
 {w:["דלק","בנזין","תדלוק","סולר"],cat:"דלק ורכב",b:["סונול","sonol","פז","paz","דלק","delek","דור אלון","ten","טן","yellow","ילו"]},
 {w:["טלפון","סלולרי","אייפון","מחשב","לפטופ","טלוויזיה","אוזניות","חשמל"],cat:"אלקטרוניקה",b:["ksp","באג","bug","איביי","מחסני חשמל","payngo","שקם","אלקטריק","idigital","איי דיגיטל","מעבדת","סלולר","אופיס דיפו","טרקלין חשמל","ביג אלקטריק"]},
 {w:["רהיט","ספה","מיטה","מזרן","כלי בית","מצעים","מטבח"],cat:"בית",b:["איקאה","ikea","הום סנטר","ace","אייס","fox home","פוקס הום","ורדינון","זארה הום","גולברי","ריהוט","עמינח","ד\"ר גב","סלטו","כלי בית","הסטוק","ביתילי","לאגו"]},
 {w:["צעצוע","צעצועים","משחק","ילדים","תינוק"],cat:"בית",b:["toys","טויס","שילב","שגב","מוצצים","קרטר","carter","בייבי","baby","כפר השעשועים","משחקים"]},
 {w:["ספר","ספרים"],cat:"בילוי ותרבות",b:["סטימצקי","steimatzky","צומת ספרים","ספר","ספרים"]},
 {w:["משקפיים","עדשות","אופטיקה"],cat:"בריאות ויופי",b:["אופטיקה","הלפרין","אופטי","עדשות","משקפ"]},
 {w:["קוסמטיקה","בושם","איפור","טיפוח"],cat:"בריאות ויופי",b:["סופר פארם","super-pharm","סופר-פארם","בי","be","לאליין","laline","סבון","sabon","מאק","mac","בושם","קוסמטיק","קיקו"]},
 {w:["תרופות","פארם","בית מרקחת"],cat:"בריאות ויופי",b:["סופר פארם","סופר-פארם","be","גוד פארם","good pharm","פארם"]},
 {w:["סופר","קניות","מכולת","מזון"],cat:"סופר",b:[]},
 {w:["מלון","צימר","חופשה","נופש"],cat:"חופשות וטיסות",b:["מלון","hotel","צימר","ישרוטל","isrotel","פתאל","fattal","דן","dan","booking","בוקינג","hotels.com"]},
 {w:["טיסה","טיסות","כרטיס טיסה"],cat:"חופשות וטיסות",b:["אל על","el al","ישראייר","israir","ארקיע","arkia","טיסה","טיסות","issta","איסתא"]},
];
function productHit(q){const n=norm(q);if(n.length<2)return null;return PRODUCTS.find(p=>p.w.some(w=>{const m=norm(w);return n.includes(m)||(n.length>=3&&m.startsWith(n))}))}
async function renderProduct(){const el=$("prodbox");if(!el)return;const q=$("q").value.trim();const P=productHit(q);
 if(!P){el.hidden=true;el.innerHTML="";return}
 if(!$("v-all").classList.contains("on"))show("all");
 const bn=P.b.map(norm).filter(x=>x.length>1),wn=P.w.map(norm);
 const rel=active().filter(d=>{const t=norm([d.merchant,d.title,d.details,(d.keywords||[]).join(" ")].join(" "));
  return wn.some(w=>t.includes(w))||bn.some(b=>norm(d.merchant).includes(b))||(!bn.length&&d.category===P.cat)});
 const by={},nm={};rel.forEach(d=>{const k=norm(d.merchant);nm[k]=nm[k]||d.merchant;(by[k]=by[k]||[]).push(d)});
 let rows=Object.entries(by).map(([k,ds])=>({m:nm[k],ds:ds.sort(byValue)}));
 const here=lastLL;let br={};if(here){try{const Pl=await places();for(const r of rows){const k=Object.keys(Pl.br).find(x=>norm(x)===norm(r.m));if(k){let best=1e9;for(const b of Pl.br[k]){const d=dist(here[0],here[1],b[0],b[1]);if(d<best)best=d}r.d=best}}}catch{}}
 const near=r=>(r.d??9e9)<3000?1:0;rows.sort((x,y)=>near(y)-near(x)||byValue(x.ds[0],y.ds[0]));
 rows=rows.slice(0,8);
 if(!rows.length){el.hidden=true;return}
 sheetData.push(...rows.map(r=>[r.m,r.ds]));const base=sheetData.length-rows.length;
 el.hidden=false;el.innerHTML=`<div class="pb-h"><span class="pb-ic"><i class='i i-bag' aria-hidden='true'></i></span><div><b>הכי משתלם לקנות ${esc(q)}</b><small>${here?"לפי ההנחה והמרחק ממך":"לפי גובה ההנחה. אשר מיקום כדי לראות גם מה קרוב"}</small></div></div>`+
  rows.map((r,i)=>{const d=r.ds[0];return `<button type="button" class="pb-r" data-i="a${base+i}"><span class="pb-n"><b>${esc(r.m)}</b><small>${r.d!=null&&r.d<50000?"סניף ב-"+distTxt(r.d)+" · ":""}${r.ds.length>1?r.ds.length+" הטבות":"הטבה אחת"}</small></span><span class="pill pc-${esc(d.program)}"><i></i>${esc(srcName(d))}</span>${dnum(d.discount,"pb-v")}</button>`}).join("")}
let nearData=[];

let mapLocked=true;
function setMapLock(v){mapLocked=v;if(!map)return;for(const h of ["dragging","touchZoom","scrollWheelZoom","doubleClickZoom","boxZoom","keyboard"])map[h]&&map[h][v?"disable":"enable"]();
 const b=$("mapLock");if(b){b.setAttribute("aria-pressed",v);b.textContent=v?"מפה נעולה":"אפשר להזיז"}}
$("mapLock")?.addEventListener("click",()=>setMapLock(!mapLocked));
$("mapCenter")?.addEventListener("click",()=>{if(map&&lastLL)map.setView(lastLL,16)});
function renderNearTable(){const el=$("neartable");if(!el)return;const rows=nearData.filter(x=>x.deals.length).slice(0,15);
 if(!rows.length){el.hidden=true;return}el.hidden=false;
 el.innerHTML=`<div class="nt-h"><span>עסק</span><span>הכרטיס הכי טוב</span><span>הנחה</span></div>`+rows.map(x=>{const d=x.deals[0];const k=nearData.indexOf(x);
  return `<button type="button" class="nt-r" data-i="n${k}"><span class="nt-n"><b>${esc(x.name)}</b><small>${x.dist<1000?Math.round(x.dist)+" מ'":(x.dist/1000).toFixed(1)+' ק"מ'}</small></span><span class="pill pc-${esc(d.program)}"><i></i>${esc(srcName(d))}</span>${dnum(d.discount,"nt-v")}</button>`}).join("")}
function accBadge(names){const a=acceptFor(names).filter(x=>!off.has(x.id)),n=a.length?a:acceptFor(names);return n.length?` · <span class="abadge"><span>מכבדים</span> ${n.slice(0,2).map(x=>`<span>${esc(prog(x.id).name)}</span>`).join(", ")}</span>`:""}
function renderNear(){const q=norm($("q").value);
 let s=stores.map(x=>({...x,deals:dealsFor(x.names)})).filter(x=>!q||x.names.some(n=>norm(n).includes(q))||x.deals.some(d=>norm(d.category).includes(q)));
 const hc=x=>creditsFor(x.names).length>0;
 s.sort((a,b)=>hc(b)-hc(a)||(b.deals.length>0)-(a.deals.length>0)||byValue(a.deals[0]||{},b.deals[0]||{})||a.dist-b.dist);
 nearData=s.slice(0,100);
 $("near").innerHTML=nearData.map((x,i)=>item("n"+i,x.name,(creditsFor(x.names).length?`<span class="cbadge">זיכוי ${esc(nis(creditsFor(x.names).reduce((t,c)=>t+c.amount,0)))}</span> `:"")+`${x.dist<1000?Math.round(x.dist)+" מ'":(x.dist/1000).toFixed(1)+' ק"מ'}`+(x.deals.length?"":accBadge(x.names)),x.deals)).join("");
 const withDeals=nearData.filter(x=>x.deals.length);
 $("nearTitle").hidden=!nearData.length;renderNearTable();
 const f=$("hero"),[b1,b2]=[document.querySelector(".back1"),document.querySelector(".back2")];
 const setPc=(el,id)=>{el.className=el.className.replace(/\s?pc(-\S+)?/g,"");if(id)el.classList.add("pc","pc-"+id)};
 if(withDeals[0]){const t=withDeals[0],d=t.deals[0];setPc(f,d.program);
  f.querySelector(".eyebrow").textContent="ההטבה הכי משתלמת לידך · "+Math.round(t.dist)+" מ'";
  f.querySelector(".hm").textContent=t.name;f.querySelector(".hp").textContent=srcName(d);f.querySelector(".hv").textContent=d.discount||"";
  f.dataset.n="0";f.tabIndex=0;f.setAttribute("role","button")}
 setPc(b1,withDeals[1]?.deals[0].program);setPc(b2,withDeals[2]?.deals[0].program);
 if(layer){layer.clearLayers();nearData.forEach(x=>L.circleMarker([x.lat,x.lon],{radius:x.deals.length?9:4,color:x.deals.length?"#d9bb7b":"#6b7680",fillColor:x.deals.length?"#c8a96a":"#6b7680",weight:2,fillOpacity:x.deals.length?.95:.5}).on("click",()=>x.deals.length&&openSheet(x.name,x.deals,x.names,x.info)).bindTooltip(x.deals.length?(dparts(x.deals[0].discount).num||srcName(x.deals[0])):x.name,{permanent:!!x.deals.length,direction:"top",offset:[0,-8],className:x.deals.length?"mtip":"mtip dim"}).addTo(layer))}}
document.addEventListener("click",e=>{const b=e.target.closest("#stats [data-go]");if(b)show(b.dataset.go)});
function renderToday(){const el=$("today");if(!el||!B.length)return;
 const top=active().filter(x=>x.merchant&&dayOk(x)&&+x.value>0&&x.program!=="other").sort((p,q)=>(+q.value)-(+p.value)).slice(0,12);
 const doy=Math.floor((new Date()-new Date(new Date().getFullYear(),0,0))/864e5);const pick=top.length?top[doy%top.length]:null;
 const soon=liveCredits().filter(c=>{const d=daysLeft(c.exp);return d!=null&&d<=30}).sort((p,q)=>p.exp<q.exp?-1:1)[0];
 let html="";
 if(pick)html+=`<button type="button" class="tday rec" data-rec="${esc(pick.merchant)}">${avatar(pick.merchant,[pick])}<span class="tl"><i class='i i-star' aria-hidden='true'></i>ההטבה המומלצת להיום</span><b>${esc(String(pick.discount).split(" (")[0])} · ${esc(pick.merchant)}</b><span class="m">${esc(srcName(pick))}</span></button>`;
 if(soon){const d=daysLeft(soon.exp);html+=`<button type="button" class="tday urg" data-go2="credits"><span class="tl"><i class='i i-clock' aria-hidden='true'></i>זיכוי שעומד לפוג</span><b>${esc(nis(soon.amount))} ${esc(inAt(soon.store))}</b><span class="m">${d===0?"פג היום":"נשארו "+d+" ימים"}</span></button>`}
 el.innerHTML=html;el.hidden=!html}
document.addEventListener("click",e=>{const r=e.target.closest("[data-rec]");if(r){const m=r.dataset.rec;openSheet(m,active().filter(x=>x.merchant===m).sort(byValue));return}const g=e.target.closest("[data-go2]");if(g)show(g.dataset.go2)});
function stats(){setTimeout(renderToday);const set=(i,v)=>{const e=$(i);if(e)e.textContent=v};set("st-b",active().length);set("st-p",PROGRAMS.filter(inWallet).length);set("st-c",typeof liveCredits==="function"?liveCredits().length:0)}
function renderMyCards(){const el=$("mycards");if(!el)return;const cnt={};active().forEach(b=>cnt[b.program]=(cnt[b.program]||0)+1);
 const mine=PROGRAMS.filter(inWallet).sort((x,y)=>(cnt[y.id]||0)-(cnt[x.id]||0));
 el.innerHTML=mine.length?mine.map(p=>`<button type="button" class="mc pc-${esc(p.id)}" data-open="${esc(p.id)}"><span class="mct">${ktype(p)[1]}</span><span class="mcn">${esc(p.name)}</span><span class="mcd"><b>${cnt[p.id]||0}</b> הטבות</span></button>`).join(""):`<button type="button" class="mc add" data-go="wallet"><span class="mcn">הוסף כרטיסים</span></button>`}
document.addEventListener("click",e=>{const c=e.target.closest("#mycards [data-open]");if(c){openViewer(c.dataset.open);return}
 const g=e.target.closest(".bal [data-go],.mch [data-go],#mycards [data-go],#monthrep [data-go]");if(g){show(g.dataset.go);return}
 const q=e.target.closest("[data-qa]");if(!q)return;const k=q.dataset.qa;
 if(k==="pay")openPay();else if(k==="near")$("loc").click();else if(k==="mall")$("mallBtn").click();else if(k==="search"){$("q").focus();$("q").scrollIntoView({block:"center"})}else show(k)});
function renderWallet(){stats();renderMyCards();const cnt={};B.forEach(b=>cnt[b.program]=(cnt[b.program]||0)+1);
 $("wallet").innerHTML=(PROGRAMS.filter(inWallet).map(p=>`<div class="cc pc-${p.id}" role="button" tabindex="0" data-open="${p.id}" aria-label="הצג את ${esc(p.name)} בתלת-ממד"><button type="button" class="rmc" data-rm="${p.id}" aria-label="הוצא מהארנק"></button><div class="cctop"><span class="ccchip" aria-hidden="true"></span><span>${ktype(p)[1]}</span></div>${billDays[p.id]?`<span class="ccbill">חיוב בעוד ${nextBill(billDays[p.id]).left} ימים</span>`:""}<div><div class="n">${cnt[p.id]||0}<small>הטבות</small></div><b>${esc(p.name)}</b></div></div>`).join("")||`<p class="empty">הארנק ריק. לחץ על "ערוך כרטיסים" כדי להוסיף.</p>`)+balanceCards()}
const dist=(a,b,c,d)=>{const r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)/2*r),y=(c-a)*r;return Math.hypot(x,y)*6371e3};

// ---- abroad mode: detected from GPS (outside Israel) + the phone's time zone; no extra servers ----
const CUR={USD:["ארה\"ב","דולר"],EUR:["אירופה","יורו"],GBP:["בריטניה","לירה שטרלינג"],CHF:["שווייץ","פרנק"],TRY:["טורקיה","לירה טורקית"],THB:["תאילנד","באט"],
 JPY:["יפן","ין"],CZK:["צ'כיה","קורונה צ'כית"],HUF:["הונגריה","פורינט"],PLN:["פולין","זלוטי"],RON:["רומניה","לאו"],BGN:["בולגריה","לב"],DKK:["דנמרק","כתר דני"],
 SEK:["שוודיה","כתר שוודי"],NOK:["נורווגיה","כתר נורווגי"],CAD:["קנדה","דולר קנדי"],AUD:["אוסטרליה","דולר אוסטרלי"],INR:["הודו","רופי"],CNY:["סין","יואן"],
 MXN:["מקסיקו","פסו"],BRL:["ברזיל","ריאל"],SGD:["סינגפור","דולר סינגפורי"],HKD:["הונג קונג","דולר הונג קונגי"],ZAR:["דרום אפריקה","ראנד"],KRW:["דרום קוריאה","וון"]};
const TZC={"America/":"USD","Europe/London":"GBP","Europe/Zurich":"CHF","Europe/Istanbul":"TRY","Asia/Bangkok":"THB","Asia/Tokyo":"JPY","Europe/Prague":"CZK",
 "Europe/Budapest":"HUF","Europe/Warsaw":"PLN","Europe/Bucharest":"RON","Europe/Sofia":"BGN","Europe/Copenhagen":"DKK","Europe/Stockholm":"SEK","Europe/Oslo":"NOK",
 "America/Toronto":"CAD","America/Vancouver":"CAD","Australia/":"AUD","Asia/Kolkata":"INR","Asia/Shanghai":"CNY","America/Mexico_City":"MXN","America/Sao_Paulo":"BRL",
 "Asia/Singapore":"SGD","Asia/Hong_Kong":"HKD","Africa/Johannesburg":"ZAR","Asia/Seoul":"KRW","Europe/":"EUR"};
function tzCur(){const z=Intl.DateTimeFormat().resolvedOptions().timeZone||"";let best="",cur=null;for(const k in TZC)if(z.startsWith(k)&&k.length>best.length){best=k;cur=TZC[k]}return cur}
const CURL={"USD": ["USA", "США"], "EUR": ["Europe", "Европа"], "GBP": ["UK", "Великобритания"], "CHF": ["Switzerland", "Швейцария"], "TRY": ["Turkey", "Турция"], "THB": ["Thailand", "Таиланд"], "JPY": ["Japan", "Япония"], "CZK": ["Czechia", "Чехия"], "HUF": ["Hungary", "Венгрия"], "PLN": ["Poland", "Польша"], "RON": ["Romania", "Румыния"], "BGN": ["Bulgaria", "Болгария"], "DKK": ["Denmark", "Дания"], "SEK": ["Sweden", "Швеция"], "NOK": ["Norway", "Норвегия"], "CAD": ["Canada", "Канада"], "AUD": ["Australia", "Австралия"], "INR": ["India", "Индия"], "CNY": ["China", "Китай"], "MXN": ["Mexico", "Мексика"], "BRL": ["Brazil", "Бразилия"], "SGD": ["Singapore", "Сингапур"], "HKD": ["Hong Kong", "Гонконг"], "ZAR": ["South Africa", "ЮАР"], "KRW": ["South Korea", "Южная Корея"]};
const curName=k=>window.LANG==="en"?CURL[k][0]:window.LANG==="ru"?CURL[k][1]:CUR[k][0];
const BOX=[["GBP",49.9,58.7,-8.2,1.8],["CHF",45.8,47.8,5.9,10.5],["TRY",36,42.1,26,44.8],["THB",5.6,20.5,97.3,105.7],["JPY",24,45.6,123,146],["CZK",48.5,51.1,12,18.9],["HUF",45.7,48.6,16.1,22.9],["PLN",49,54.9,14.1,24.2],["RON",43.6,48.3,20.2,29.7],["BGN",41.2,44.2,22.3,28.7],["CAD",49,70,-141,-52],["USD",24.4,49,-125,-66.9],["AUD",-44,-10,112,154],["EUR",35,60,-10,30]];
const boxCur=(la,lo)=>(BOX.find(([,a,b,c,d])=>la>=a&&la<=b&&lo>=c&&lo<=d)||[])[0]||null;
let lastLL=null;
const inIsrael=(la,lo)=>la>29.4&&la<33.4&&lo>34.2&&lo<35.95;
let abroadCur=store.get("abroadCur",null);
async function renderAbroad(show){const el=$("abroad");if(!el)return;if(!show){el.hidden=true;return}
 const cur=abroadCur||(lastLL&&boxCur(...lastLL))||tzCur()||"USD";el.hidden=false;
 el.innerHTML=`<div class="abh"><span class="abtag">מצב חו"ל</span><select id="abCur" aria-label="מטבע מקומי">${Object.keys(CUR).map(k=>`<option value="${k}"${k===cur?" selected":""}>${k} · ${esc(curName(k))}</option>`).join("")}</select></div><div id="abBody" class="abbody">טוען שער...</div>`;
 const r=await getRate(cur);const rows=PROGRAMS.filter(inWallet).map(p=>[p,feeInfo(p.id)]).filter(([,c])=>c&&typeof c.fxFee==="number").sort((x,y)=>x[1].fxFee-y[1].fxFee);
 const body=$("abBody");if(!body)return;
 if(!r){body.textContent="לא הצלחתי לטעון את שער המטבע כרגע.";return}
 const base=100*r.v;
 body.innerHTML=`<div class="abrate">100 ${esc(cur)} = <b>${esc(nis(Math.round(base)))}</b></div>`+
  (rows.length?`<div class="abl">איזה כרטיס לשלוף כאן:</div>`+rows.map(([p,c],k)=>`<div class="abrow pc-${esc(p.id)}${k===0?" win":""}"><i></i><span>${esc(p.name)}</span><span class="m"><span>עמלה</span> ${esc(String(c.fxFee))}%</span><b>${esc(nis(Math.round(base*(1+c.fxFee/100))))}</b></div>`).join("")+
   (rows[0][1].abroad?.length?`<div class="abl"><span>הטבות בחו"ל</span> · ${esc(rows[0][0].name)}</div><ul class="abben">${rows[0][1].abroad.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"")
  :`<p class="hint">עמלות ההמרה של הכרטיסים שלך יתווספו בסנכרון.</p>`)+
  `<p class="hint">טיפ: אם המסוף שואל, תמיד לבחור לשלם במטבע המקומי (${esc(cur)}) ולא בשקלים. ההמרה של בית העסק כמעט תמיד יקרה יותר.</p>`}
$("abroad")?.addEventListener("change",e=>{if(e.target.id==="abCur"){abroadCur=e.target.value;store.set("abroadCur",abroadCur);renderAbroad(true)}});

// ---- personal greeting (name stays on this device) ----
const LINES=["הכרטיס הנכון כבר בכיס שלך.","היום חוסכים בגדול.","כל שקל שנשאר אצלך הוא ניצחון קטן.","בוא נמצא לך את ההנחה הכי שווה.","קניות חכמות מתחילות כאן."];
function renderHello(){const el=$("hello");if(!el)return;const n=String(store.get("name","")||"").slice(0,30);const hr=new Date().getHours();
 const g=hr<5?"לילה טוב":hr<12?"בוקר טוב":hr<17?"צהריים טובים":hr<22?"ערב טוב":"לילה טוב";
 const line=LINES[(new Date().getDate()+hr)%LINES.length];
 el.innerHTML=`<b><span>${g}</span>${n?", "+esc(n):""}</b><span class="hl">${line}</span>`}
// ---- feedback: opens a pre-filled report on the app's public issue tracker; nothing is sent without the user ----
const FB_URL="https://github.com/danielbar491-arch/hatavot/issues/new";
$("fbSend")?.addEventListener("click",()=>{const t=$("fbType").value,txt=$("fbText").value.trim();if(txt.length<3){$("fbMsg").textContent="כתוב כמה מילים קודם";$("fbText").focus();return}
 const info=$("fbInfo").checked?`\n\n---\nגרסה: ${document.querySelector('script[src^="app.js"]')?.getAttribute("src")||""}\nשפה: ${window.LANG}\nמסך: ${innerWidth}x${innerHeight}\nדפדפן: ${navigator.userAgent}`:"";
 const u=FB_URL+"?labels=feedback&title="+encodeURIComponent(`[${t}] ${txt.slice(0,60)}`)+"&body="+encodeURIComponent(txt+info);
 const w=window.open(u,"_blank","noopener,noreferrer");$("fbMsg").textContent=w===null?"":"נפתח דף השליחה. לוחצים שם Submit, וזה מגיע אליי.";});
$("fbCopy")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(`[${$("fbType").value}] ${$("fbText").value}`);$("fbMsg").textContent="הועתק. אפשר להדביק בוואטסאפ או במייל."}catch{$("fbMsg").textContent="לא הצלחתי להעתיק"}});
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.fb&&$("fbType"))$("fbType").value=b.dataset.fb;else if(b.dataset.go==="feedback"&&$("fbType"))$("fbType").value="באג";show(b.dataset.go)}));

// ---- store details: contact, hours, navigation, branches (OpenStreetMap data) ----
function osmInfo(t,y,x){const ad=[t["addr:street"]&&(t["addr:street"]+(t["addr:housenumber"]?" "+t["addr:housenumber"]:"")),t["addr:city"]].filter(Boolean).join(", ");
 return{phone:t.phone||t["contact:phone"]||"",hours:t.opening_hours||"",web:t.website||t["contact:website"]||"",addr:ad,lat:y,lon:x}}
const telUrl=p=>{const d=String(p||"").split(/[;,]/)[0].replace(/[^\d+]/g,"");return d.length>=7?"tel:"+d:""};
const HDAY={Mo:"ב'",Tu:"ג'",We:"ד'",Th:"ה'",Fr:"ו'",Sa:"שבת",Su:"א'",PH:"חג",off:"סגור"};
const hoursHe=s=>String(s||"").replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su|PH|off)\b/g,m=>HDAY[m]).replace(/;\s*/g," · ");
const navLinks=(y,x)=>`<div class="navl"><a class="nbtn" href="https://waze.com/ul?ll=${+y},${+x}&navigate=yes" target="_blank" rel="noopener noreferrer">ניווט ב-Waze</a><a class="nbtn" href="https://www.google.com/maps/dir/?api=1&destination=${+y},${+x}" target="_blank" rel="noopener noreferrer">Google Maps</a></div>`;
function infoHtml(f){if(!f)return"";const t=telUrl(f.phone),w=safeUrl(f.web);
 return `<div class="sinfo"><h4>פרטי הסניף</h4>${f.addr?`<p><b>כתובת</b> ${esc(f.addr)}</p>`:""}${f.hours?`<p><b>שעות</b> <span data-raw>${esc(hoursHe(f.hours))}</span></p>`:"<p class=\"m\">אין שעות פתיחה במפה לסניף הזה.</p>"}
 <div class="srow">${t?`<a class="nbtn" href="${esc(t)}">חייג</a>`:""}${w?`<a class="nbtn" href="${esc(w)}" target="_blank" rel="noopener noreferrer">אתר החנות</a>`:""}</div>${f.lat?navLinks(f.lat,f.lon):""}</div>`}
// ---- places: server-built malls.json / branches.json first, live map server as backup ----
let PLACES=null,curMallDir=null,pkLayer=null;
const mallName=m=>m.n+(m.c&&!m.n.includes(m.c)?" · "+m.c:"");
function drawParking(m){if(!map||typeof L==="undefined")return;if(!pkLayer)pkLayer=L.layerGroup().addTo(map);pkLayer.clearLayers();
 for(const p of (m?.pk||[]))L.marker([+p[0],+p[1]],{icon:L.divIcon({className:"pkmk",html:"P",iconSize:[22,22]}),title:p[2]||"חניון"}).addTo(pkLayer)}
async function places(){if(PLACES)return PLACES;
 const g=async f=>{try{const r=await fetch(f,{cache:"no-cache"});return r.ok?await r.json():null}catch{return null}};
 const [m,b]=await Promise.all([g("malls.json"),g("branches.json")]);
 PLACES={malls:m?.malls||[],br:b?.branches||{}};return PLACES}
const brInfo=r=>({phone:r[4]||"",hours:r[5]||"",web:r[6]||"",addr:r[3]||"",lat:r[0],lon:r[1]});
async function cachedBranches(names){const P=await places();const ns=names.map(norm).filter(n=>n.length>1);const out=[];
 if(ns.length)for(const k in P.br){if(names.some(n=>sameName(n,k)))for(const r of P.br[k])if(!GENERIC.has(norm(r[2])))out.push({n:r[2]||k,k,f:brInfo(r)})}
 return out}
async function overpass(q,ms=12000){const c=new AbortController();const t=setTimeout(()=>c.abort(),ms);
 try{const r=await fetch("https://overpass-api.de/api/interpreter",{method:"POST",body:new URLSearchParams({data:q}),referrerPolicy:"no-referrer",signal:c.signal});if(!r.ok)throw 0;return (await r.json()).elements||[]}finally{clearTimeout(t)}}
const distTxt=d=>d<1000?Math.round(d)+" מ'":(d/1000).toFixed(1)+" ק\"מ";
async function findBranches(name,el){el.textContent="מחפש סניפים...";
 const here=lastLL||await new Promise(ok=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>ok([p.coords.latitude,p.coords.longitude]),()=>ok(null),{timeout:8000,maximumAge:300000}):ok(null));
 const [la,lo]=here||[32.08,34.78];
 let s=(await cachedBranches([name])).map(b=>({...b,d:dist(la,lo,b.f.lat,b.f.lon)}));
 if(!s.length){const rx=String(name).replace(/[\\^$.*+?()[\]{}|"]/g,".").slice(0,40);
  try{const els=await overpass(`[out:json][timeout:15];nwr(around:20000,${la.toFixed(4)},${lo.toFixed(4)})["name"~"${rx}",i];out center tags 30;`);
   s=els.map(e=>{const t=e.tags||{},y=e.lat??e.center?.lat,x=e.lon??e.center?.lon;return{n:t.name||name,d:dist(la,lo,y,x),f:osmInfo(t,y,x)}}).filter(b=>b.f.lat)}catch{}}
 s=s.sort((p,q)=>p.d-q.d).slice(0,12);
 const g=encodeURIComponent(name);
 el.innerHTML=(s.length?`<p class="m">${here?"הסניפים הקרובים אליך":"סניפים באזור המרכז (לא אישרת מיקום)"}:</p>`+s.map(b=>`<details class="br"><summary><span>${esc(b.n)}${b.f.addr?" · "+esc(b.f.addr):""}</span><b>${distTxt(b.d)}</b></summary>${infoHtml(b.f)}</details>`).join(""):`<p class="m">לא מצאתי סניפים במפה הפתוחה.</p>`)
  +`<div class="navl"><a class="nbtn" href="https://www.google.com/maps/search/${g}/@${la.toFixed(4)},${lo.toFixed(4)},13z" target="_blank" rel="noopener noreferrer">כל הסניפים ב-Google Maps</a></div>`}

// ---- club cards wallet with barcode (numbers stay only on this device) ----
const C128=["11011001100", "11001101100", "11001100110", "10010011000", "10010001100", "10001001100", "10011001000", "10011000100", "10001100100", "11001001000", "11001000100", "11000100100", "10110011100", "10011011100", "10011001110", "10111001100", "10011101100", "10011100110", "11001110010", "11001011100", "11001001110", "11011100100", "11001110100", "11101101110", "11101001100", "11100101100", "11100100110", "11101100100", "11100110100", "11100110010", "11011011000", "11011000110", "11000110110", "10100011000", "10001011000", "10001000110", "10110001000", "10001101000", "10001100010", "11010001000", "11000101000", "11000100010", "10110111000", "10110001110", "10001101110", "10111011000", "10111000110", "10001110110", "11101110110", "11010001110", "11000101110", "11011101000", "11011100010", "11011101110", "11101011000", "11101000110", "11100010110", "11101101000", "11101100010", "11100011010", "11101111010", "11001000010", "11110001010", "10100110000", "10100001100", "10010110000", "10010000110", "10000101100", "10000100110", "10110010000", "10110000100", "10011010000", "10011000010", "10000110100", "10000110010", "11000010010", "11001010000", "11110111010", "11000010100", "10001111010", "10100111100", "10010111100", "10010011110", "10111100100", "10011110100", "10011110010", "11110100100", "11110010100", "11110010010", "11011011110", "11011110110", "11110110110", "10101111000", "10100011110", "10001011110", "10111101000", "10111100010", "11110101000", "11110100010", "10111011110", "10111101110", "11101011110", "11110101110", "11010000100", "11010010000", "11010011100"];const C128STOP="11000111010";
function c128(s){s=String(s).replace(/[^\x20-\x7e]/g,"");let sum=104,out=C128[104];
 for(let i=0;i<s.length;i++){const v=s.charCodeAt(i)-32;sum+=v*(i+1);out+=C128[v]}
 return out+C128[sum%103]+C128STOP+"11"}

let clubCards=store.get("clubcards",[]);
function barcodeSvg(num){const bits=c128(num);const q=10,w=bits.length+q*2;let r="";for(let k=0;k<bits.length;k++)if(bits[k]==="1"){let e=k;while(bits[e+1]==="1")e++;r+=`<rect x="${k+q}" y="0" width="${e-k+1}" height="60"/>`;k=e}
 return `<svg class="bcsvg" viewBox="0 0 ${w} 60" preserveAspectRatio="none" role="img" aria-label="ברקוד">${r}</svg>`}
function showCard(k){const x=clubCards[k];if(!x)return;$("bcBody").innerHTML=`<h3>${esc(x.name)}</h3><div class="bcbox">${barcodeSvg(x.num)}<div class="bcnum">${esc(x.num)}</div></div><p class="hint">הגבר את בהירות המסך כדי שהקופה תקרא את הברקוד.</p>`;$("bcdlg").showModal()}
function renderClubCards(){const el=$("clubList");if(!el)return;
 el.innerHTML=clubCards.length?clubCards.map((x,k)=>`<div class="ccard"><button type="button" class="ccshow" data-cc="${k}"><b>${esc(x.name)}</b><span>${esc(String(x.num).replace(/.(?=.{4})/g,"•"))}</span></button><button type="button" class="ccdel ghost" data-ccdel="${k}" aria-label="מחק">✕</button></div>`).join(""):`<p class="hint">עוד אין כרטיסי מועדון. הוסף את הראשון כאן למטה.</p>`}
$("clubList")?.addEventListener("click",e=>{const s=e.target.closest("[data-cc]");if(s){showCard(+s.dataset.cc);return}const d=e.target.closest("[data-ccdel]");if(d){if(d.dataset.sure){clubCards.splice(+d.dataset.ccdel,1);store.set("clubcards",clubCards);renderClubCards()}else{d.dataset.sure=1;d.textContent="בטוח?"}}});
if("BarcodeDetector" in window){$("ccScan").hidden=false;$("ccScanIn").addEventListener("change",async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;$("ccMsg").textContent="קורא את הברקוד...";
 try{const bmp=await createImageBitmap(f);const r=await new BarcodeDetector().detect(bmp);const v=r[0]?.rawValue;if(v){$("ccNum").value=String(v).replace(/[^\x20-\x7e]/g,"").slice(0,40);$("ccMsg").textContent="הברקוד נקרא. בדוק את המספר ולחץ הוסף."}else $("ccMsg").textContent="לא זיהיתי ברקוד. נסה צילום חד יותר, או הקלד ידנית."}catch{$("ccMsg").textContent="לא הצלחתי לקרוא את התמונה. הקלד ידנית."}})}
$("ccAdd")?.addEventListener("click",()=>{const n=$("ccName").value.trim().slice(0,40),v=$("ccNum").value.replace(/[^\x20-\x7e]/g,"").trim().slice(0,40);
 if(!n||v.length<3){$("ccMsg").textContent="צריך שם ומספר כרטיס";return}clubCards.push({name:n,num:v});store.set("clubcards",clubCards);$("ccName").value=$("ccNum").value="";$("ccMsg").textContent="";renderClubCards()});
$("bcClose")?.addEventListener("click",()=>$("bcdlg").close());
const cardsFor=title=>{const t=norm(title);return clubCards.map((x,k)=>[x,k]).filter(([x])=>{const n=norm(x.name);return n&&(t.includes(n)||n.includes(t))})};

// ---- private benefits: closed-club data imported from a file, kept only on this device ----
let privB=store.get("privB",null);
function renderPriv(){const el=$("privSt");if(el)el.textContent=privB?`נטענו ${privB.benefits.length} הטבות פרטיות (${new Date(privB.t).toLocaleDateString("he-IL")})`:"אין הטבות פרטיות בטלפון הזה"}
$("privFile")?.addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());const b=(Array.isArray(j.benefits)?j.benefits:[]).filter(x=>x&&typeof x.merchant==="string"&&typeof x.program==="string");
 privB={benefits:b,cards:j.cards&&typeof j.cards==="object"?j.cards:{},t:Date.now()};store.set("privB",privB);location.reload()}catch{$("privSt").textContent="הקובץ לא תקין"}});
$("privClear")?.addEventListener("click",()=>{store.set("privB",null);location.reload()});
function locate(){
 if(!navigator.geolocation){$("nstat").textContent="המכשיר לא תומך באיתור מיקום.";return}
 $("nstat").textContent="מאתר מיקום...";$("loc").disabled=true;document.body.classList.add("scanning");
 curMallDir=null;pkLayer?.clearLayers();if($("mallInfo"))$("mallInfo").hidden=true;navigator.geolocation.getCurrentPosition(p=>nearAt(p.coords.latitude,p.coords.longitude),()=>{document.body.classList.remove("scanning");$("loc").disabled=false;$("nstat").textContent="אין הרשאת מיקום. לחץ על סמל המנעול בשורת הכתובת > הרשאות > מיקום > אפשר. אפשר גם לבחור קניון."},{enableHighAccuracy:true,timeout:15000,maximumAge:60000})}
async function nearAt(la,lo,label,rad){
  document.body.classList.add("scanning");$("loc").disabled=true;
  lastLL=[la,lo];renderAbroad(!inIsrael(la,lo));
  if(!map){map=L.map("map",{zoomControl:false,dragging:false,touchZoom:false,scrollWheelZoom:false,doubleClickZoom:false,boxZoom:false,keyboard:false,tap:false}).setView([la,lo],16);L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"© OpenStreetMap"}).addTo(map);layer=L.layerGroup().addTo(map)}else map.setView([la,lo],16);
  if(me)me.remove();me=L.marker([la,lo],{icon:L.divIcon({className:"me",iconSize:[16,16]})}).addTo(map);
  $("nstat").textContent="מחפש עסקים בסביבה...";
  const R=rad||1000;const q=`[out:json][timeout:20];(nwr(around:${R},${la.toFixed(5)},${lo.toFixed(5)})[name][shop];nwr(around:${R},${la.toFixed(5)},${lo.toFixed(5)})[name][amenity~"^(restaurant|cafe|fast_food|fuel|cinema|pharmacy|bar|ice_cream)$"];nwr(around:${R},${la.toFixed(5)},${lo.toFixed(5)})[name][leisure~"^(fitness_centre|bowling_alley)$"];);out center 500;`;
  try{let els=null;try{els=await overpass(q,14000)}catch{}
   if(!els&&rad&&curMallDir&&curMallDir.length){stores=curMallDir.map(r=>({name:r[0],names:[r[0]],lat:r[1],lon:r[2],dist:dist(la,lo,r[1],r[2]),info:{phone:r[3]||"",hours:r[4]||"",web:"",addr:"",lat:r[1],lon:r[2]}}));
    const n=stores.filter(s=>dealsFor(s.names).length).length;$("nstat").textContent=`${stores.length} חנויות במתחם. ב-${n} מהן יש לך הטבה.`;renderNear();checkCreditAlerts();return}
   if(!els){const P=await places();const R=rad||1000;stores=[];for(const k in P.br)for(const r of P.br[k]){const d=dist(la,lo,r[0],r[1]);if(d<=R)stores.push({name:r[2]||k,names:[r[2],k].filter(Boolean),lat:r[0],lon:r[1],dist:d,info:brInfo(r)})}
    $("nstat").textContent=`${stores.length} עסקים עם הטבה ${rad?"במתחם":"ברדיוס קילומטר"}.`;renderNear();checkCreditAlerts();return}
   stores=els.map(e=>{const t=e.tags||{},y=e.lat??e.center?.lat,x=e.lon??e.center?.lon;return{name:String(t["name:he"]||t.name||t.brand||""),names:[t.name,t["name:he"],t["name:en"],t.brand,t["brand:he"]].filter(Boolean).map(String),lat:y,lon:x,dist:dist(la,lo,y,x),info:osmInfo(t,y,x)}}).filter(s=>s.lat&&s.name);
   const n=stores.filter(s=>dealsFor(s.names).length).length;
   $("nstat").textContent=`${stores.length} עסקים ${rad?"במתחם":"ברדיוס קילומטר"}. ב-${n} מהם יש לך הטבה.`;renderNear();checkCreditAlerts()}
  catch{$("nstat").textContent="שירות המפות לא זמין כרגע. נסה שוב בעוד רגע."}
  finally{document.body.classList.remove("scanning");$("loc").disabled=false;$("loc").lastChild.textContent="רענן מיקום";if(label)$("nstat").textContent=label+" · "+$("nstat").textContent}
}
const MALLS=["עזריאלי תל אביב","דיזנגוף סנטר","רמת אביב","קניון איילון","ביג פאשן גלילות","שרונה מרקט","גינדי TLV","קניון מלחה","ממילא","גרנד קניון חיפה","קניון חוצות המפרץ","גרנד קניון באר שבע","עזריאלי ראשונים","קניון הזהב","קניון רננים","שבעת הכוכבים","ארנה הרצליה","קניון עופר גרנד","קניון סביונים","קניון הדר","עזריאלי חולון","קניון הקריון","קניון נתניה","עזריאלי מודיעין","ביג אילת","קניון סירקין","קניון הנגב"];
function mallCard(m){const el=$("mallInfo");if(!el)return;const y=+m.y,x=+m.x,n=encodeURIComponent(m.n),t=telUrl(m.p),w=safeUrl(m.w);
 const pk=m.pk||[];const feeTxt=f=>f===1?"בתשלום":f===0?"חינם":"";
 el.hidden=false;el.innerHTML=`<div class="mi-h"><span class="mi-ic"><i class='i i-store' aria-hidden='true'></i></span><div><h3>${esc(mallName(m))}</h3>${m.a||m.c?`<p>${esc(m.a&&m.c&&!m.a.includes(m.c)?m.a+", "+m.c:(m.a||m.c))}</p>`:""}</div><button type="button" class="ghost mi-x" id="mallX" aria-label="סגור">✕</button></div>
 ${m.h?`<p class="mi-row"><b>שעות</b> <span data-raw>${esc(hoursHe(m.h))}</span></p>`:""}
 <p class="mi-l">דרכי הגעה</p><div class="mi-go">
 <a class="nbtn" href="https://waze.com/ul?ll=${y},${x}&navigate=yes" target="_blank" rel="noopener noreferrer"><i class='i i-car' aria-hidden='true'></i>Waze</a>
 <a class="nbtn" href="https://www.google.com/maps/dir/?api=1&destination=${y},${x}&travelmode=driving" target="_blank" rel="noopener noreferrer"><i class='i i-map' aria-hidden='true'></i>נסיעה ברכב</a>
 <a class="nbtn" href="https://www.google.com/maps/dir/?api=1&destination=${y},${x}&travelmode=transit" target="_blank" rel="noopener noreferrer"><i class='i i-bus' aria-hidden='true'></i>תחבורה ציבורית</a>
 <a class="nbtn" href="https://moovitapp.com/?to=${n}&tll=${y}_${x}&lang=he" target="_blank" rel="noopener noreferrer"><i class='i i-route' aria-hidden='true'></i>Moovit</a>
 <a class="nbtn" href="https://www.google.com/maps/dir/?api=1&destination=${y},${x}&travelmode=walking" target="_blank" rel="noopener noreferrer"><i class='i i-walk' aria-hidden='true'></i>ברגל</a>
 </div>${t||w?`<div class="mi-go">${t?`<a class="nbtn" href="${esc(t)}"><i class='i i-phone' aria-hidden='true'></i>חייג לקניון</a>`:""}${w?`<a class="nbtn" href="${esc(w)}" target="_blank" rel="noopener noreferrer"><i class='i i-globe' aria-hidden='true'></i>אתר הקניון</a>`:""}</div>`:""}
 <p class="mi-l">🅿️ חניה</p>${pk.length?`<div class="pklist">${pk.map(p=>`<a class="pkrow" href="https://waze.com/ul?ll=${+p[0]},${+p[1]}&navigate=yes" target="_blank" rel="noopener noreferrer"><span class="pkic" aria-hidden="true">P</span><span><b>${esc(p[2]||(p[5]==="underground"?"חניון תת-קרקעי":p[5]==="multi-storey"?"חניון קומות":"חניון"))}</b><small>${[distTxt(p[6]),feeTxt(p[3]),p[4]?p[4]+" מקומות":""].filter(Boolean).join(" · ")}</small></span><em>ניווט</em></a>`).join("")}</div><p class="hint">החניונים מסומנים במפה באות P.</p>`:`<p class="hint">אין חניון רשום במפה ליד המתחם. כדאי לבדוק באתר הקניון.</p>`}
 <p class="hint">החנויות עם הטבה בתוך המתחם מסומנות במפה וברשימה למטה.</p><div class="mi-go"><a class="nbtn" href="https://www.google.com/maps/search/${n}/@${y},${x},17z" target="_blank" rel="noopener noreferrer"><i class='i i-search' aria-hidden='true'></i>הקניון ב-Google Maps</a></div>`}
$("mallInfo")?.addEventListener("click",e=>{if(e.target.closest("#mallX")){$("mallInfo").hidden=true}});
let MALLSHOPS=null;
async function mallDir(m){try{if(!MALLSHOPS){const r=await fetch("mallshops.json",{cache:"no-cache"});MALLSHOPS=r.ok?(await r.json()).shops:[]}}catch{MALLSHOPS=[]}
 const P=await places();const k=P.malls.indexOf(m);return k>=0?(MALLSHOPS[k]||[]):[]}
function openMall(m){$("malldlg").close();$("mallMsg").textContent="";show("near");mallCard(m);mallDir(m).then(d=>{curMallDir=d;return nearAt(+m.y,+m.x,mallName(m),250)}).then(()=>drawParking(m)).then(()=>{if(map){map.setView([+m.y,+m.x],17)}})}
async function findMall(name){const st=$("mallMsg");const P=await places();const q=norm(name);
 const hit=P.malls.find(m=>norm(m.n)===q)||P.malls.find(m=>norm(m.n).includes(q)||norm(m.en).includes(q));
 if(hit){openMall(hit);return}
 st.textContent="מחפש את "+name+"...";
 const rx=name.replace(/[^\p{L}\p{N} ]/gu,"").split(" ").filter(w=>w.length>1&&!/^(קניון|מתחם)$/.test(w)).join(".*");if(!rx){st.textContent="";return}
 try{const e=(await overpass(`[out:json][timeout:15];nwr["shop"="mall"]["name"~"${rx}",i](29.4,34.2,33.4,35.95);out center tags 5;`))[0];
  if(!e){st.textContent="לא מצאתי קניון בשם הזה. נסה שם אחר.";return}const t=e.tags||{};
  openMall({n:t.name||name,y:e.lat??e.center?.lat,x:e.lon??e.center?.lon,a:osmInfo(t).addr,p:t.phone||"",h:t.opening_hours||"",w:t.website||""})}
 catch{st.textContent="שירות המפות עמוס כרגע. נסה שוב בעוד רגע."}}
async function listMalls(){const P=await places();const q=norm($("mallQ").value);
 if(!P.malls.length){$("mallList").innerHTML=MALLS.filter(m=>!q||norm(m).includes(q)).map(m=>`<button type="button" data-mall="${esc(m)}">${esc(m)}</button>`).join("");return}
 let L2=P.malls.filter(m=>!q||norm(m.n).includes(q)||norm(m.en).includes(q)||norm(m.c).includes(q));
 if(lastLL)L2=L2.map(m=>({...m,d:dist(lastLL[0],lastLL[1],m.y,m.x)})).sort((p,r)=>p.d-r.d);
 $("mallList").innerHTML=L2.slice(0,60).map(m=>`<button type="button" data-mallk="${P.malls.indexOf(P.malls.find(z=>z.n===m.n&&z.y===m.y))}"><b>${esc(m.n)}</b><small>${esc([m.c&&!m.n.includes(m.c)?m.c:"",m.d!=null?distTxt(m.d):""].filter(Boolean).join(" · "))}</small></button>`).join("")||`<p class="hint">לא נמצא. לחץ חפש כדי לחפש במפה.</p>`}
$("mallBtn").addEventListener("click",()=>{$("mallQ").value="";listMalls();$("malldlg").showModal()});
$("mallQ").addEventListener("input",listMalls);
$("malldlg").addEventListener("click",async e=>{const k=e.target.closest("[data-mallk]");if(k){openMall((await places()).malls[+k.dataset.mallk]);return}
 const b=e.target.closest("[data-mall]");if(b)findMall(b.dataset.mall);if(e.target.closest("#mallClose"))$("malldlg").close()});
$("mallGo").addEventListener("click",()=>{const v=$("mallQ").value.trim().slice(0,40);if(v)findMall(v)});
function payChips(){$("paychips").innerHTML=PAYS.map(p=>`<button type="button" aria-pressed="${p[0]===pay}" data-p="${esc(p[0])}">${esc(p[0])}</button>`).join("")}
function chips(){payChips();$("chips").innerHTML=CATS.map(c=>`<button type="button" aria-pressed="${c===cat}" data-c="${esc(c)}">${esc(c)}</button>`).join("")}
function show(v){document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.v===v));document.querySelectorAll(".view").forEach(s=>s.classList.toggle("on",s.id==="v-"+v));if(v==="near"&&map)setTimeout(()=>map.invalidateSize(),0);store.set("tab",v)}
document.querySelector(".tabs").addEventListener("click",e=>{const v=e.target.closest("button")?.dataset.v;if(v)show(v)});
document.querySelector(".secbtn").addEventListener("click",()=>show("info"));
$("guideBtn").addEventListener("click",()=>show("help"));
const LBL={he:"עב",en:"EN",ru:"RU"};
$("langBtn").textContent=(LBL[window.LANG]||"עב");$("langBtn").setAttribute("aria-label","Language / שפה / Язык");$("pickLang").textContent=({he:"עברית",en:"English",ru:"Русский"}[window.LANG]||"עברית");
document.querySelectorAll("#langdlg [data-l]").forEach(b=>{b.setAttribute("aria-pressed",b.dataset.l===window.LANG);b.addEventListener("click",()=>{$("langdlg").close();if(b.dataset.l!==window.LANG)window.setLang?.(b.dataset.l)})});
const openLang=()=>$("langdlg").showModal();
$("langBtn").addEventListener("click",openLang);$("pickLang").addEventListener("click",openLang);
$("langClose").addEventListener("click",()=>$("langdlg").close());
$("replayPick").addEventListener("click",()=>openPicker());
$("paychips").addEventListener("click",e=>{const p=e.target.closest("button")?.dataset.p;if(p){pay=p;payChips();renderAll()}});
$("chips").addEventListener("click",e=>{const c=e.target.closest("button")?.dataset.c;if(c){cat=c;chips();renderAll()}});
$("loc").addEventListener("click",locate);
$("q").addEventListener("input",()=>{renderAll();renderNear();renderProduct()});
let undoT=0;
$("wallet").addEventListener("click",e=>{const b=e.target.closest("[data-rm]");if(!b)return;const id=b.dataset.rm,m=store.get("mine",null)||PROGRAMS.filter(inWallet).map(p=>p.id);
 setMine(m.filter(x=>x!==id));refreshCards();
 $("undo").innerHTML=`<span><b>${esc(prog(id).name)}</b> <span>יצא מהארנק</span></span><button type="button" data-undo="${esc(id)}">החזר</button>`;$("undo").hidden=false;clearTimeout(undoT);undoT=setTimeout(()=>{$("undo").hidden=true},7000)});
$("undo").addEventListener("click",e=>{const id=e.target.dataset.undo;if(!id)return;setMine([...(store.get("mine",null)||[]),id]);$("undo").hidden=true;refreshCards()});
document.addEventListener("click",e=>{const b=e.target.closest(".it[data-i],.nt-r[data-i],.pb-r[data-i]");if(!b)return;const i=b.dataset.i,k=+i.slice(1);
 if(i[0]==="a"&&sheetData[k])openSheet(sheetData[k][0],sheetData[k][1]);
 if(i[0]==="o"&&onlineData[k])openSheet(onlineData[k][0],onlineData[k][1]);
 if(i[0]==="n"&&nearData[k])openSheet(nearData[k].name,nearData[k].deals,nearData[k].names,nearData[k].info)});
$("hero").addEventListener("click",()=>{const t=nearData.find(x=>x.deals.length);if(t&&$("hero").dataset.n)openSheet(t.name,t.deals,t.names,t.info)});

$("sheetBody").addEventListener("click",e=>{const q=e.target.closest(".ccquick");if(q){showCard(+q.dataset.cc);return}const b=e.target.closest("[data-br]");if(b){b.hidden=true;findBranches(b.dataset.br,b.nextElementSibling)}});
$("sheetBody").addEventListener("input",e=>{if(e.target.id==="calcAmt")calcPaint()});
$("sheetBody").addEventListener("click",e=>{const q=e.target.closest("[data-amt]");if(q){$("calcAmt").value=q.dataset.amt;calcPaint()}});
$("sheetBody").addEventListener("click",e=>{const s=e.target.closest(".star");if(s){const k=s.dataset.fav;fav.has(k)?fav.delete(k):fav.add(k);store.set("fav",[...fav]);s.setAttribute("aria-pressed",fav.has(k));if(cat==="★ מועדפים")renderAll();return}
 const u=e.target.closest(".used");if(u){const k=[...document.querySelectorAll("#sheetBody .deal")].indexOf(u.closest(".deal"));const x=sheetDeals[k];
  let amt=+($("calcAmt").value||0);if(!(amt>0)){$("calcAmt").focus();$("calcRes").textContent="הקלד קודם את סכום הקנייה למעלה";return}
  const v=saveFor(x,amt);if(!(v>0)){$("calcRes").textContent=v===0?"הסכום נמוך ממינימום הקנייה של ההטבה הזו":whyNot(x);return}
  saved.push({date:today(),store:String(sheetTitle).slice(0,80),program:x.program,amount:amt,saved:v});saved=saved.slice(-500);store.set("saved",saved);renderSaved();
  u.textContent="נרשם! חסכת "+nis(v);u.disabled=true}});
$("sheetBody").addEventListener("click",e=>{const b=e.target.closest("[data-bad]");if(!b)return;const k=[...document.querySelectorAll("#sheetBody .deal")].indexOf(b.closest(".deal"));const x=sheetDeals[k];if(!x)return;
 const body=`חנות: ${sheetTitle}\nמקור: ${srcName(x)}\nההטבה: ${x.discount||""} ${x.title||""}\nעודכן: ${x.seen||LAST_SYNC}\n\nמה קרה? (למשל: הקופה לא הכירה, ההטבה הסתיימה)\n`;
 const u=FB_URL+"?labels=deal-report&title="+encodeURIComponent(`[הטבה לא עבדה] ${sheetTitle} - ${srcName(x)}`.slice(0,120))+"&body="+encodeURIComponent(body);
 window.open(u,"_blank","noopener,noreferrer");b.textContent="תודה! נפתח דף הדיווח";b.disabled=true});
$("sheetBody").addEventListener("click",async e=>{const c=e.target.closest(".code");if(!c)return;try{await navigator.clipboard.writeText(c.dataset.code);c.lastChild.textContent=" · הועתק"}catch{c.lastChild.textContent=" · העתק ידנית"}});
$("close").addEventListener("click",()=>$("sheet").close());
$("sheet").addEventListener("click",e=>{if(e.target===$("sheet"))$("sheet").close()});


// ---- receipt photos: IndexedDB on this device only ----
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open("kardio",1);r.onupgradeneeded=()=>r.result.createObjectStore("photos");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function photoTx(mode,fn){const db=await idb();return new Promise((ok,no)=>{const t=db.transaction("photos",mode),s=t.objectStore("photos");const r=fn(s);t.oncomplete=()=>ok(r&&r.result);t.onerror=()=>no(t.error)})}
const photoPut=(id,u)=>photoTx("readwrite",s=>s.put(u,id));
const photoGet=id=>photoTx("readonly",s=>s.get(id)).catch(()=>null);
const photoDel=id=>photoTx("readwrite",s=>s.delete(id)).catch(()=>{});
async function photoAll(){const out={};for(const c of credits)if(c.photo){const u=await photoGet(c.id);if(u)out[c.id]=u}return out}
function shrinkImg(f){return new Promise((ok,no)=>{if(!/^image\//.test(f.type)||f.size>25e6)return no(new Error("bad"));const u=URL.createObjectURL(f),im=new Image();
 im.onload=()=>{const k=Math.min(1,1100/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);ok(cv.toDataURL("image/jpeg",.72))};
 im.onerror=()=>{URL.revokeObjectURL(u);no(new Error("img"))};im.src=u})}
// ---- encrypted backup: PBKDF2-SHA256 (310k) + AES-256-GCM, all in the browser ----
const b64e=u=>{let s="";const a=new Uint8Array(u);for(let i=0;i<a.length;i+=32768)s+=String.fromCharCode.apply(null,a.subarray(i,i+32768));return btoa(s)};
const unb64e=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
async function pwKey(pw,salt){const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",salt,iterations:310000,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
async function encJSON(obj,pw){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},await pwKey(pw,salt),new TextEncoder().encode(JSON.stringify(obj)));return{app:"hatavot",enc:1,kdf:"PBKDF2-SHA256-310000",alg:"AES-256-GCM",salt:b64e(salt),iv:b64e(iv),data:b64e(ct)}}
async function decJSON(j,pw){const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64e(j.iv)},await pwKey(pw,unb64e(j.salt)),unb64e(j.data));return JSON.parse(new TextDecoder().decode(pt))}
function askPw(mode,err){return new Promise(res=>{const d=$("pwdlg");$("pwErr").textContent=err||"";$("pwIn").value="";$("pwIn2").value="";
 const nw=mode==="new";$("pwTitle").textContent=nw?"לנעול את הגיבוי בסיסמה?":"הגיבוי נעול בסיסמה";$("pwHint").textContent=nw?"מומלץ. בלי הסיסמה אף אחד לא יוכל לפתוח את הקובץ. שים לב: אם תשכח אותה, אי אפשר לשחזר.":"הקלד את הסיסמה שבחרת כשגיבית.";
 $("pwIn2").hidden=!nw;$("pwSkip").hidden=!nw;$("pwIn").autocomplete=nw?"new-password":"current-password";
 const done=v=>{d.close();$("pwForm").onsubmit=$("pwSkip").onclick=$("pwCancel").onclick=null;res(v)};
 $("pwForm").onsubmit=e=>{e.preventDefault();const p=$("pwIn").value;if(p.length<4){$("pwErr").textContent="לפחות 4 תווים";return}if(nw&&p!==$("pwIn2").value){$("pwErr").textContent="הסיסמאות לא תואמות";return}done(p)};
 $("pwSkip").onclick=()=>done("");$("pwCancel").onclick=()=>done(null);d.showModal();$("pwIn").focus()})}
// ---- credits (stored only on this device) ----
let credits=store.get("credits",[]).filter(c=>c&&typeof c.store==="string");
const askPersist=()=>{try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch{}};
const saveCredits=()=>{store.set("credits",credits);askPersist()};
const nis=n=>"₪"+Number(n||0).toLocaleString("he-IL",{maximumFractionDigits:2});
const daysLeft=d=>d?Math.ceil((new Date(d+"T23:59:59")-new Date())/864e5):null;
const liveCredits=()=>credits.filter(c=>c.amount>0&&(daysLeft(c.exp)??1)>=0);
function creditsFor(names){const ns=names.map(norm).filter(n=>n.length>1);return ns.length?liveCredits().filter(c=>names.some(n=>sameName(n,c.store))||(c.kind==="buyme"&&norm(c.store)==="buyme"&&acceptFor(names).some(a=>a.id==="buymeall"))):[]}
function cStatus(c){const d=daysLeft(c.exp);if(!(c.amount>0))return["used","מומש"];if(d!=null&&d<0)return["expired","פג תוקף"];if(c.orig&&c.amount<c.orig)return["partial","מומש חלקית"];return["active","פעיל"]}
function creditHtml(c){const d=daysLeft(c.exp);const [st,stl]=cStatus(c);const cls=st==="expired"||st==="used"?" expired":d!=null&&d<=30?" soon":"";
 return `<div class="credit${cls}" data-id="${esc(c.id)}"><div><h3>${c.kind&&c.kind!=="credit"?`<span class="ckind">${esc(KINDS[c.kind]||"")}</span> `:""}${esc(c.store)} <span class="cst st-${st}">${stl}</span></h3><div class="m">${c.exp?(d<0?"פג תוקף ב-"+esc(fmtDate(c.exp)):"בתוקף עד "+esc(fmtDate(c.exp))+(d<=30?` · נשארו ${d} ימים`:"")):"ללא תאריך תפוגה"}${c.note?" · "+esc(c.note):""}</div>${c.uses&&c.uses.length?`<div class="m uses">${c.uses.slice(-3).map(u=>`${esc(fmtDate(u.d))}: ${esc(nis(u.v))}`).join(" · ")}</div>`:""}</div><div class="amt">${esc(nis(c.amount))}${c.orig&&c.orig!==c.amount?`<small>מתוך ${esc(nis(c.orig))}</small>`:""}</div><div class="cact">${st==="active"||st==="partial"?`<button type="button" data-a="use">ניצלתי חלק</button><button type="button" data-a="all">ניצלתי הכל</button>`:""}${c.photo?`<button type="button" data-a="pic">📷 הפתק</button>`:`<label class="ghost addpic">📷 הוסף צילום<input type="file" accept="image/*" capture="environment" data-pic hidden></label>`}<button type="button" data-a="del">מחק</button></div></div>`}
function renderCredits(){setTimeout(stats);
 const list=[...credits].sort((a,b)=>(a.exp||"9")<(b.exp||"9")?-1:1);const live=list.filter(c=>{const s=cStatus(c)[0];return s==="active"||s==="partial"}),arch=list.filter(c=>!live.includes(c));
 $("clist").innerHTML=live.length?live.map(creditHtml).join(""):`<div class="empty">עוד אין זיכויים פעילים. הוסף את הראשון כאן למעלה.</div>`;
 $("carch").hidden=!arch.length;$("carchList").innerHTML=arch.map(creditHtml).join("");
 const soon=liveCredits().filter(c=>{const d=daysLeft(c.exp);return d!=null&&d<=30});
 $("expiring").hidden=!soon.length;
 if(soon.length)$("expiring").textContent=soon.length===1?`הזיכוי שלך ${inAt(soon[0].store)} (${nis(soon[0].amount)}) פג בעוד ${daysLeft(soon[0].exp)} ימים`:`${soon.length} זיכויים פגים בחודש הקרוב. כדאי לנצל.`;
}
$("cform").addEventListener("submit",async e=>{e.preventDefault();
 const c={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),store:$("c-store").value.trim().slice(0,60),amount:Math.max(0,parseFloat($("c-amount").value)||0),exp:$("c-exp").value||"",note:$("c-note").value.trim().slice(0,120),kind:$("c-kind").value,added:today()};
 if(!c.store||!c.amount)return;c.orig=c.amount;const f=$("c-photo").files[0];
 if(f){try{await photoPut(c.id,await shrinkImg(f));c.photo=1}catch{}}
 credits.push(c);saveCredits();e.target.reset();renderCredits();renderNear()});
["clist","carchList"].forEach(L=>$(L).addEventListener("click",async e=>{const b=e.target.closest("button[data-a]");if(!b)return;const id=b.closest(".credit").dataset.id,c=credits.find(x=>x.id===id);if(!c)return;
 if(b.dataset.a==="del"){if(b.dataset.sure){credits=credits.filter(x=>x!==c);photoDel(c.id)}else{b.dataset.sure=1;b.textContent="בטוח? לחץ שוב";return}}
 if(b.dataset.a==="all"){(c.uses=c.uses||[]).push({d:today(),v:c.amount});c.orig=c.orig||c.amount;c.amount=0}
 if(b.dataset.a==="pic"){const u=await photoGet(c.id);if(u){alertMsg(`<h3>${esc(c.store)}</h3><img class="cpic" alt="צילום הפתק" src="${esc(u)}">`)}return}
 if(b.dataset.a==="use"){const box=b.closest(".credit");if(box.querySelector(".usebox"))return;box.insertAdjacentHTML("beforeend",`<form class="usebox"><input type="number" inputmode="decimal" min="0" step="0.01" placeholder="כמה ניצלת?" aria-label="סכום שנוצל"><button class="ghost" type="submit">עדכן</button></form>`);box.querySelector(".usebox input").focus();return}
 saveCredits();renderCredits();renderNear()}));
["clist","carchList"].forEach(L=>$(L).addEventListener("change",async e=>{const i=e.target.closest("[data-pic]");if(!i||!i.files[0])return;const c=credits.find(x=>x.id===i.closest(".credit").dataset.id);if(!c)return;try{await photoPut(c.id,await shrinkImg(i.files[0]));c.photo=1;saveCredits();renderCredits()}catch{}}));
$("clist").addEventListener("submit",e=>{e.preventDefault();const box=e.target.closest(".credit"),c=credits.find(x=>x.id===box.dataset.id),v=parseFloat(e.target.querySelector("input").value)||0;if(c&&v>0){c.orig=c.orig||c.amount;const used=Math.min(v,c.amount);(c.uses=c.uses||[]).push({d:today(),v:used});c.amount=Math.max(0,Math.round((c.amount-used)*100)/100);saveCredits();renderCredits();renderNear()}});
const BK=["clubcards","billday","saved","fav","name","topups","mine","off","gone","privB"];
$("c-export").addEventListener("click",async()=>{const pw=await askPw("new");if(pw===null)return;let data={app:"hatavot",v:3,date:today(),credits};BK.forEach(k=>{const v=store.get(k,null);if(v!==null)data[k]=v});
 try{data.photos=await photoAll()}catch{}
 if(pw)data=await encJSON(data,pw);
 const name="kardio-backup-"+today()+(pw?"-locked":"")+".json",blob=new Blob([JSON.stringify(data)],{type:"application/json"});store.set("lastBackup",Date.now());renderBackupNag();
document.querySelector("[data-bk2]")?.addEventListener("click",()=>$("c-export").click());
 try{const file=new File([blob],name,{type:"application/json"});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name});return}}catch(err){if(err&&err.name==="AbortError")return}
 const x=document.createElement("a");x.href=URL.createObjectURL(blob);x.download=name;x.click();setTimeout(()=>URL.revokeObjectURL(x.href),1000)});
$("c-import").addEventListener("change",async e=>{const f=e.target.files[0];if(!f||f.size>40000000)return;try{let j=JSON.parse(await f.text());
 if(j&&j.enc===1){let ok=false;for(let t=0;t<3&&!ok;t++){const p=await askPw("open",t?"סיסמה שגויה, נסה שוב":"");if(p===null){e.target.value="";return}try{j=await decJSON(j,p);ok=true}catch{}}if(!ok){alertMsg("<h3>סיסמה שגויה</h3><p>לא הצלחתי לפתוח את הגיבוי.</p>");e.target.value="";return}}
 if(j&&j.photos&&typeof j.photos==="object")for(const [k,u] of Object.entries(j.photos))if(typeof u==="string"&&u.startsWith("data:image/jpeg;base64,")&&u.length<4e6)try{await photoPut(String(k).slice(0,40),u)}catch{}const arr=(j.credits||[]).filter(c=>c&&typeof c.store==="string").map(c=>({id:String(c.id||Date.now()),store:String(c.store).slice(0,60),amount:+c.amount||0,exp:/^\d{4}-\d\d-\d\d$/.test(c.exp||"")?c.exp:"",note:String(c.note||"").slice(0,120),added:String(c.added||""),kind:KINDS[c.kind]?c.kind:"credit",orig:+c.orig||undefined,photo:c.photo?1:undefined,uses:Array.isArray(c.uses)?c.uses.slice(-50).map(u=>({d:String(u&&u.d||"").slice(0,10),v:+(u&&u.v)||0})):undefined}));const typ={clubcards:Array.isArray,saved:Array.isArray,fav:Array.isArray,mine:Array.isArray,off:Array.isArray,billday:x=>x&&typeof x==="object"&&!Array.isArray(x),topups:x=>x&&typeof x==="object"&&!Array.isArray(x),name:x=>typeof x==="string"&&x.length<40,privB:x=>x&&typeof x==="object"&&Array.isArray(x.benefits)};const ids=new Set(credits.map(c=>c.id));credits=credits.concat(arr.filter(c=>!ids.has(c.id)));saveCredits();let more=0;BK.forEach(k=>{if(k in j&&typ[k](j[k])){store.set(k,j[k]);more++}});if(more){location.reload();return}renderCredits();renderNear()}catch{alertMsg("הקובץ לא תקין")}e.target.value=""});
const alerted=new Set();
function alertMsg(html){$("alertBody").innerHTML=html;if(!$("alert").open)$("alert").showModal()}
$("alertOk").addEventListener("click",()=>$("alert").close());
function checkCreditAlerts(){const hits=[];stores.filter(s=>s.dist<=150).forEach(s=>creditsFor(s.names).forEach(c=>{if(!alerted.has(c.id)){alerted.add(c.id);hits.push([s,c])}}));
 if(hits.length){if("vibrate" in navigator)try{navigator.vibrate([80,60,80])}catch{}$("alert").classList.remove("flash");void $("alert").offsetWidth;$("alert").classList.add("flash");alertMsg(`<h3>יש לך זיכוי כאן!</h3>`+hits.map(([s,c])=>`<p><b>${esc(nis(c.amount))}</b> ${esc(inAt(c.store))} · ${esc(s.name)}, ${Math.round(s.dist)} מ' ממך${c.exp?`<br><span class="m">בתוקף עד ${esc(fmtDate(c.exp))}</span>`:""}${c.note?`<br><span class="m">${esc(c.note)}</span>`:""}</p>`).join(""))}}
renderCredits();
setTimeout(()=>{if(store.get("expAlert","")===today())return;const s=liveCredits().filter(c=>{const d=daysLeft(c.exp);return d!=null&&d<=7});if(!s.length)return;store.set("expAlert",today());
 alertMsg(`<h3>זיכויים שעומדים לפוג</h3>`+s.map(c=>`<p><b>${esc(nis(c.amount))}</b> ${esc(inAt(c.store))}<br><span class="m">${daysLeft(c.exp)===0?"פג היום":"נשארו "+daysLeft(c.exp)+" ימים"}</span></p>`).join(""))},1500);

// ---- 3D card viewer ----
const v3={rx:-8,ry:-18,flip:0,drag:null,moved:0,gx:0,gy:0};
function apply3d(){$("card3d").style.transform=`rotateX(${v3.rx+v3.gx}deg) rotateY(${v3.ry+v3.gy+v3.flip}deg)`}
function openViewer(id){const p=prog(id),mine=B.filter(b=>b.program===id&&(!b.validUntil||b.validUntil>=today())).sort(byValue);
 const types=[...new Set(mine.map(b=>typeName(b.type)))];
 $("card3d").className="card3d pc-"+id;
 $("f-front").innerHTML=`<div class="chip" aria-hidden="true"></div><div class="nfc" aria-hidden="true"></div><div class="fnum" aria-hidden="true">•••• •••• •••• ••••</div><div class="frow"><div><span>${esc(p.kind)}</span><b>${esc(p.name)}</b></div><div class="fcount"><b>${mine.length||accFlat.filter(x=>x.id===id).length}</b><span>${mine.length||!accFlat.some(x=>x.id===id)?"הטבות":"עסקים"}</span></div></div>`;
 $("f-back").innerHTML=`<div class="stripe" aria-hidden="true"></div><h3>${esc(p.name)}</h3>${mine.length?`<ol>${mine.slice(0,4).map(b=>`<li><b>${esc(b.discount)}</b> ${esc(b.merchant)}</li>`).join("")}</ol><p>${esc(types.join(" · "))}</p>`:`<p>${accFlat.some(x=>x.id===id)?"רשימת העסקים מופיעה למטה.":"ההטבות יופיעו אחרי הסנכרון."}</p>`}`;
 const cats={};mine.forEach(b=>(cats[b.category||"כללי"]=cats[b.category||"כללי"]||[]).push(b));
 vList=mine;
 $("vbody").innerHTML=`<div class="vhead"><h2>${esc(p.name)}</h2><p class="hint">${mine.length?`${mine.length} הטבות פעילות · ${esc(types.join(" · "))}`:accFlat.some(x=>x.id===id)?"כרטיס לתשלום, ראה למטה איפה מכבדים אותו.":ABOUT[id]?"":"עוד אין הטבות. הן יופיעו כאן אחרי הסנכרון."}</p></div>`+aboutHtml(id)+accHtml(id)+topupHtml(id)+(["visa","mastercard"].includes(id)||p.loadable||id==="bit"?"":billHtml(id))+cbHtml(id)+(["visa","mastercard","bit"].includes(id)||(p.loadable&&!CARDS[id])?"":feeHtml(id))+(mine.length?`<h2 class="vsub">ההטבות של הכרטיס</h2><input id="vq" class="vq" type="search" maxlength="40" placeholder="חפש עסק בכרטיס הזה" aria-label="חפש עסק בכרטיס הזה" autocomplete="off">`:"")+Object.keys(cats).map(c=>`<h3 class="vcat">${esc(c)} <span>${cats[c].length}</span></h3><div class="list flush">${cats[c].map(b=>`<button type="button" class="it pc-${esc(b.program)}" data-v3="${mine.indexOf(b)}" data-q="${esc(norm(b.merchant+" "+(b.title||"")))}"><div class="ith">${avatar(b.merchant,[b])}<div><h3>${esc(b.merchant)}</h3><div class="m">${esc(b.title||b.details||"")}</div><div class="tps">${tpill(b.type)}${b.validUntil?`<span class="more">עד ${esc(fmtDate(b.validUntil))}</span>`:""}${daysText(b)?`<span class="more">${esc(daysText(b))}</span>`:""}</div></div></div><div class="best">${dnum(b.discount)}</div></button>`).join("")}</div>`).join("");
 if($("aqL"))accRows();
 v3.rx=-8;v3.ry=-18;v3.flip=0;apply3d();$("viewer").showModal();$("viewer").scrollTop=0}
let vList=[];
$("vbody").addEventListener("input",e=>{if(e.target.id!=="vq")return;const q=norm(e.target.value);let n=0;
 $("vbody").querySelectorAll(".it[data-q]").forEach(b=>{const hit=!q||b.dataset.q.includes(q);b.hidden=!hit;if(hit)n++});
 $("vbody").querySelectorAll(".vcat").forEach(h=>{const l=h.nextElementSibling;h.hidden=l&&![...l.children].some(c=>!c.hidden)});
 let m=$("vqEmpty");if(!m){m=document.createElement("p");m.id="vqEmpty";m.className="hint";e.target.after(m)}m.textContent=q&&!n?"לא נמצא עסק בשם הזה בכרטיס":""});
$("wallet").addEventListener("click",e=>{if(e.target.closest("[data-rm]"))return;if(e.target.closest("[data-goc]")){show("credits");return}const c=e.target.closest("[data-open]");if(c)openViewer(c.dataset.open)});
$("wallet").addEventListener("keydown",e=>{if(e.target.closest("[data-rm]"))return;const c=e.target.closest("[data-open]");if(c&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openViewer(c.dataset.open)}});
const sc=$("scene");
sc.addEventListener("pointerdown",e=>{v3.drag=[e.clientX,e.clientY,v3.rx,v3.ry];v3.moved=0;sc.setPointerCapture(e.pointerId);$("card3d").classList.add("live")});
sc.addEventListener("pointermove",e=>{if(!v3.drag)return;const dx=e.clientX-v3.drag[0],dy=e.clientY-v3.drag[1];v3.moved=Math.max(v3.moved,Math.abs(dx)+Math.abs(dy));v3.ry=v3.drag[3]+dx*.6;v3.rx=Math.max(-60,Math.min(60,v3.drag[2]-dy*.5));apply3d()});
const end=()=>{if(!v3.drag)return;$("card3d").classList.remove("live");if(v3.moved<6){v3.flip+=180}else{v3.ry=Math.round(v3.ry/180)*180===0?v3.ry:v3.ry}v3.drag=null;apply3d()};
sc.addEventListener("pointerup",end);sc.addEventListener("pointercancel",end);
const onTilt=e=>{if(!$("viewer").open||v3.drag||e.beta==null)return;v3.gx=Math.max(-20,Math.min(20,(e.beta-45)*.5));v3.gy=Math.max(-25,Math.min(25,e.gamma*.6));apply3d()};
{const DOE=window.DeviceOrientationEvent,b=$("tiltBtn");
 if(DOE&&typeof DOE.requestPermission==="function"){b.hidden=false;b.addEventListener("click",async()=>{try{if(await DOE.requestPermission()==="granted"){addEventListener("deviceorientation",onTilt);b.hidden=true}else b.textContent="ההטיה לא אושרה"}catch{b.hidden=true}})}
 else if(DOE)addEventListener("deviceorientation",onTilt)}
$("vclose").addEventListener("click",()=>$("viewer").close());$("vback").addEventListener("click",()=>$("viewer").close());
$("vbody").addEventListener("submit",e=>{const f=e.target.closest(".tform");if(!f)return;e.preventDefault();const v=f.querySelector("input").value.trim();if(v&&!safeUrl(v)){f.querySelector("input").setCustomValidity("צריך קישור שמתחיל ב-https://");f.reportValidity();return}if(v)topups[f.dataset.id]=v;else delete topups[f.dataset.id];store.set("topups",topups);openViewer(f.dataset.id)});
$("vbody").addEventListener("change",e=>{const s=e.target.closest("[data-bill]");if(!s)return;if(s.value)billDays[s.dataset.bill]=+s.value;else delete billDays[s.dataset.bill];store.set("billday",billDays);openViewerKeep(s.dataset.bill);billBanner();renderWallet()});
function openViewerKeep(id){const st=$("viewer").scrollTop;openViewer(id);$("viewer").scrollTop=st}
$("vbody").addEventListener("click",e=>{const b=e.target.closest("[data-v3]");if(b){const x=vList[+b.dataset.v3];if(x)openSheet(x.merchant,[x])}});
// hero card tilt
{const st=$("stack");st.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||e.buttons){const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;$("hero").style.transform=`rotateY(${x*18}deg) rotateX(${-y*14}deg)`}});
 st.addEventListener("pointerleave",()=>{$("hero").style.transform=""})}

// ---- FX rates + card fees ----
// Two sources: rates.json (Bank of Israel, saved by our server job) and a public rates service. The newer date wins;
// on the same date the Bank of Israel's own figure is used. Refreshed whenever the app is opened or returned to.
let FX=store.get("fx",null),fxBusy=null,BOI=null;
async function loadBoi(){try{const r=await fetch("rates.json",{cache:"no-store"});if(r.ok){const j=await r.json();if(j&&/^\d{4}-\d\d-\d\d$/.test(j.date)&&j.rates)BOI=j}}catch{}return BOI}
async function getRate(base){const own=BOI||await loadBoi(),mine=own&&+own.rates[base]>0?{v:+own.rates[base],date:own.date,time:own.time||"",boi:true}:null;
 if(mine&&mine.date>=isoToday())return mine;
 const tries=[`https://api.frankfurter.dev/v2/rate/${base}/ILS?providers=boi`,`https://api.frankfurter.dev/v2/rate/${base}/ILS`,`https://api.frankfurter.dev/v1/latest?base=${base}&symbols=ILS`];
 for(const u of tries){try{const r=await fetch(u,{cache:"no-store",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(8000)});if(!r.ok)continue;const j=await r.json();const v=+(j.rate??j.rates?.ILS);
  if(v>0&&v<20){const o={v,date:String(j.date||"").slice(0,10),time:"",boi:u.includes("boi")};return mine&&mine.date>=o.date?mine:o}}catch{}}return mine}
const isoToday=()=>new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Jerusalem"});
function loadFx(){return fxBusy=fxBusy||(async()=>{try{await loadBoi();const[u,e]=await Promise.all([getRate("USD"),getRate("EUR")]);
  if(u&&e&&!(FX&&FX.date>u.date)){FX={usd:u.v,eur:e.v,date:u.date,time:u.time,boi:u.boi&&e.boi,t:Date.now()};store.set("fx",FX)}}finally{fxBusy=null;renderFx()}})()}
const fxOld=()=>!!FX&&(Date.parse(isoToday())-Date.parse(FX.date))/864e5>4;
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&(!FX||Date.now()-FX.t>10*6e4))loadFx()});
setInterval(()=>{if(!document.hidden)loadFx()},30*6e4);
const r2=n=>n.toLocaleString("he-IL",{minimumFractionDigits:2,maximumFractionDigits:3});
const topups=store.get("topups",{});
function topupUrl(id){const u=(topups[id]||feeInfo(id)?.topup||"");return safeUrl(u)}
function topupHtml(){return ""}
function feeInfo(id){const c=CARDS[id];return c&&typeof c==="object"?c:null}
function renderFx(){const el=$("fx");if(!el)return;
 const rows=PROGRAMS.filter(inWallet).map(p=>[p,feeInfo(p.id)]).filter(([,c])=>c&&typeof c.fxFee==="number").sort((a,b)=>a[1].fxFee-b[1].fxFee);
 el.innerHTML=(FX?`<div class="fxr"><div><span>דולר</span><b>₪${esc(r2(FX.usd))}</b></div><div><span>יורו</span><b>₪${esc(r2(FX.eur))}</b></div></div><p class="fxs">${FX.boi?"שער יציג, בנק ישראל":"שער בינלאומי (ECB)"}${FX.date?" · "+esc(fmtDate(FX.date))+(FX.time?" "+esc(FX.time):""):""}</p>${fxOld()?`<p class="fxs fxold">השער לא מהימים האחרונים. בדוק חיבור לאינטרנט.</p>`:""}`:`<p class="fxs">לא הצלחתי לטעון שערי מטבע כרגע.</p>`)+
 (rows.length?`<h3>הכי משתלם בחו"ל</h3><div class="fxlist">${rows.map(([p,c],k)=>`<div class="fxrow pc-${p.id}${k===0?" win":""}"><i></i><b>${esc(p.name)}</b><span>עמלת המרה ${esc(c.fxFee)}%</span>${FX?`<em>$100 = ₪${esc(Math.round(FX.usd*100*(1+c.fxFee/100)))}</em>`:""}</div>`).join("")}</div>`:"");
}

function cbHtml(id){const k=feeInfo(id)?.cashback;if(!k||typeof k!=="object")return"";const row=(t,v)=>v?`<dt>${t}</dt><dd>${esc(v)}</dd>`:"";
 return `<h3 class="vcat">קאשבק</h3><div class="feebox cbbox"><dl>${row("כמה מקבלים",k.rate)}${row("תקרה",k.cap)}${row("איך מקבלים",k.how)}${row("איך משולם",k.payout)}${row("סכום מינימלי למשיכה",k.minPayout)}${row("מתי מקבלים",k.wait)}${row("על מה מחושב",k.calc)}${row("חנויות",k.stores)}</dl></div>`}
// ---- billing day countdown (stored only on this device) ----
function nextBill(day){const n=new Date(),y=n.getFullYear(),m=n.getMonth();const mk=(yy,mm)=>new Date(yy,mm,Math.min(day,new Date(yy,mm+1,0).getDate()));let d=mk(y,m);const t=new Date(y,m,n.getDate());if(d<t)d=mk(y,m+1);return{d,left:Math.round((d-t)/864e5)}}
function billHtml(id){const v=billDays[id]||"";const nb=v?nextBill(+v):null;
 return `<h3 class="vcat">יום החיוב</h3><div class="feebox billbox"><label>החיוב יורד בכל חודש ב-<select data-bill="${esc(id)}"><option value="">לא הוגדר</option>${Array.from({length:31},(_,k)=>`<option value="${k+1}"${+v===k+1?" selected":""}>${k+1}</option>`).join("")}</select> לחודש</label>${nb?`<div class="bcount"><b>${nb.left===0?"היום":nb.left}</b><span>${nb.left===0?"יום החיוב":nb.left===1?"יום לחיוב הבא":"ימים לחיוב הבא"}</span><em>${esc(nb.d.toLocaleDateString("he-IL"))}</em></div>`:""}</div>`}
function billBanner(){const el=$("billnext");if(!el)return;const l=Object.entries(billDays).filter(([id,d])=>d&&inWallet({id})).map(([id,d])=>({id,...nextBill(+d)})).sort((x,y)=>x.left-y.left);
 if(!l.length||l[0].left>3){el.hidden=true;return}const x=l[0];el.hidden=false;el.innerHTML=`<span>החיוב הבא</span><b>${esc(prog(x.id).name)}</b><em>${x.left===0?"היום":"בעוד "+x.left+" ימים"}</em>`}

function balanceCards(){const l=(typeof liveCredits==="function"?liveCredits():[]).filter(c=>c.kind&&c.kind!=="credit");if(!l.length)return"";
 return l.map(c=>`<div class="cc bal bal-${esc(c.kind)}" role="button" tabindex="0" data-goc="1"><div class="cctop"><span class="ccchip" aria-hidden="true"></span><span>${esc(KINDS[c.kind]||"")}</span></div><div><div class="n">${esc(nis(c.amount))}</div><b>${esc(c.store)}</b></div></div>`).join("")}
function feeHtml(id){const c=feeInfo(id);
 if(!c)return `<h3 class="vcat">עמלות וחו"ל</h3><div class="empty">פרטי העמלות של הכרטיס יתווספו בסנכרון.</div>`;
 const cost=(cur,rate)=>FX&&typeof c.fxFee==="number"?`<dt>100${cur} יעלו לך</dt><dd><b>₪${esc(Math.round(rate*100*(1+c.fxFee/100)))}</b> <span class="m">(שער ₪${esc(r2(rate))} + ${esc(c.fxFee)}%)</span></dd>`:"";
 const ab=Array.isArray(c.abroad)?c.abroad:[];
 return `<h3 class="vcat">עמלות וחו"ל</h3><div class="feebox"><dl>
 ${c.cardName?`<dt>הכרטיס</dt><dd>${esc(c.cardName)}</dd>`:""}
 ${typeof c.fxFee==="number"?`<dt>עמלת המרת מט"ח</dt><dd><b>${esc(c.fxFee)}%</b></dd>`:""}
 ${cost("$",FX?.usd)}${cost("€",FX?.eur)}
 ${c.monthlyFee?`<dt>דמי כרטיס</dt><dd>${esc(c.monthlyFee)}</dd>`:""}
 ${c.otherFees?`<dt>עמלות נוספות</dt><dd>${esc(c.otherFees)}</dd>`:""}
 <dt>הטבות בחו"ל</dt><dd>${ab.length?`<ul>${ab.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"עוד לא ידוע, יתעדכן בסנכרון"}</dd>
 </dl>${c.source?`<p class="m">מקור: ${esc(c.source)}${c.checked?", נבדק "+esc(fmtDate(c.checked)):""}</p>`:""}</div>`}
loadFx();

// ---- onboarding: each user picks their own cards and clubs (stored on device only) ----
const ktype=p=>p.loadable?["load","<i class='i i-prepaid' aria-hidden='true'></i>כרטיס נטען"]:/אפליקצי|ארנק/.test(p.kind||"")?["cb","<i class='i i-mobile' aria-hidden='true'></i>ארנק דיגיטלי"]:(p.g==="card"||/כרטיס אשראי/.test(p.kind||""))?["cc","<i class='i i-card' aria-hidden='true'></i>כרטיס אשראי"]:p.g==="cash"?["cb","<i class='i i-back' aria-hidden='true'></i>קאשבק"]:["club","<i class='i i-star' aria-hidden='true'></i>מועדון"];
const ktag=p=>{const k=ktype(p);return `<em class="ktype kt-${k[0]}">${k[1]}</em>`};
function renderPicker(){const sel=new Set(store.get("mine",null)||[]);
 const grp=(g,t)=>`<h3 class="pg">${t}</h3><div class="pick">${PROGRAMS.filter(p=>p.g===g).map(p=>`<button type="button" class="pk pc-${p.id}" aria-pressed="${sel.has(p.id)}" data-pk="${p.id}"><span class="pkc" aria-hidden="true"></span><b>${esc(p.name)}</b>${ktag(p)}<span>${esc(p.kind)}${p.closed?" · לחברים":""}</span></button>`).join("")}</div>`;
 $("pickBody").innerHTML=`<label class="pname"><span>איך לקרוא לך?</span><input id="pickName" type="text" maxlength="30" autocomplete="given-name" placeholder="השם שלך (לא חובה)" value="${esc(store.get("name","")||"")}"></label><input id="pickQ" class="pickq" type="search" placeholder="חפש כרטיס או מועדון" autocomplete="off">`+GROUPS.map(([g,t])=>grp(g,t)).join("");updPick()}
function updPick(){const n=document.querySelectorAll('.pk[aria-pressed="true"]').length;$("pickGo").disabled=!n;$("pickGo").textContent=n?`המשך עם ${n} ${n===1?"כרטיס":"כרטיסים ומועדונים"}`:"בחר לפחות כרטיס אחד"}
$("pickBody").addEventListener("input",e=>{if(e.target.id!=="pickQ")return;const q=norm(e.target.value);document.querySelectorAll(".pk").forEach(b=>{b.hidden=!!q&&!norm(b.textContent).includes(q)});document.querySelectorAll(".pg").forEach(h=>{h.hidden=!!q&&![...h.nextElementSibling.children].some(b=>!b.hidden)})});
$("pickBody").addEventListener("click",e=>{const b=e.target.closest(".pk");if(!b)return;b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true");updPick()});
$("pickGo").addEventListener("click",()=>{store.set("name",($("pickName")?.value||"").trim().slice(0,30));renderHello();const sel=[...document.querySelectorAll('.pk[aria-pressed="true"]')].map(b=>b.dataset.pk);
 setMine(sel);$("pick").close();refreshCards()});
function openPicker(){renderPicker();$("pick").showModal()}
$("editCards").addEventListener("click",openPicker);
$("pick").addEventListener("cancel",e=>{if(!store.get("mine",null))e.preventDefault()});

// ---- app lock: fingerprint / face / screen lock via WebAuthn (no server, nothing leaves the device) ----
const b64=buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64=s=>Uint8Array.from(atob(s),ch=>ch.charCodeAt(0));
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
async function lockAvail(){try{return !!(window.PublicKeyCredential&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable())}catch{return false}}
async function unlock(){const id=store.get("lockId",null);if(!id){$("lockscr").hidden=true;return}
 try{await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:"public-key",id:unb64(id)}],userVerification:"required",timeout:60000}});$("lockscr").hidden=true;document.body.classList.remove("locked")}
 catch{$("lockMsg").textContent="האימות לא הצליח. נסה שוב."}}
async function lockToggle(on){const st=$("lockSt");
 if(!on){store.set("lockId",null);st.textContent="כבויה";$("lockT").checked=false;return}
 if(!await lockAvail()){st.textContent="המכשיר לא תומך";$("lockT").checked=false;return}
 try{const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:"Kardio"},user:{id:rnd(16),name:"me",displayName:"Kardio"},
   pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],authenticatorSelection:{authenticatorAttachment:"platform",userVerification:"required",residentKey:"discouraged"},timeout:60000}});
  store.set("lockId",b64(c.rawId));st.textContent="פעילה";$("lockT").checked=true}
 catch{st.textContent="בוטל";$("lockT").checked=false}}
$("lockT").checked=!!store.get("lockId",null);$("lockSt").textContent=$("lockT").checked?"פעילה":"כבויה";
$("lockT").addEventListener("change",e=>lockToggle(e.target.checked));
$("lockBtn").addEventListener("click",unlock);
if(store.get("lockId",null)){document.body.classList.add("locked");$("lockscr").hidden=false;unlock()}
let hiddenAt=0;document.addEventListener("visibilitychange",()=>{if(document.hidden)hiddenAt=Date.now();else if(store.get("lockId",null)&&Date.now()-hiddenAt>120000){document.body.classList.add("locked");$("lockscr").hidden=false;$("lockMsg").textContent="";unlock()}});
function applyDisplay(){const th=store.get("theme","auto"),ts=+store.get("tsize",1)||1;const light=th==="light"||(th==="auto"&&matchMedia("(prefers-color-scheme: light)").matches);
 document.documentElement.dataset.theme=th==="black"?"black":light?"light":"dark";document.documentElement.style.setProperty("--tz",String(ts));document.documentElement.classList.toggle("tz",ts!==1);
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",th==="black"?"#000000":light?"#F6F3EC":"#171614");
 document.querySelectorAll("#themeSeg [data-th]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.th===th));document.querySelectorAll("#sizeSeg [data-ts]").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.ts===ts));
 if(map)setTimeout(()=>map.invalidateSize(),50)}
$("themeSeg")?.addEventListener("click",e=>{const b=e.target.closest("[data-th]");if(b){store.set("theme",b.dataset.th);applyDisplay()}});
$("sizeSeg")?.addEventListener("click",e=>{const b=e.target.closest("[data-ts]");if(b){store.set("tsize",+b.dataset.ts);applyDisplay()}});
matchMedia("(prefers-color-scheme: light)").addEventListener?.("change",applyDisplay);
applyDisplay();
// cards that were only switched off in the old wallet (grey) are now really out
{const m=store.get("mine",null);if(m&&m.some(id=>off.has(id)))setMine(m.filter(id=>!off.has(id)));
 else if(m&&m.some(id=>{const n=prog(id).net;return n&&off.has(n)&&!store.get("gone",[]).includes(n)}))setMine(m)}
chips();renderWallet();renderAll();renderSaved();renderHello();renderClubCards();renderPriv();billBanner();if(!store.get("mine",null))openPicker();show(["near","all","online","credits","wallet","info","guide","feedback","help"].includes(location.hash.slice(1))?location.hash.slice(1):store.get("tab","near"));
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
fetch("benefits.json",{cache:"no-store"}).then(r=>r.json()).then(j=>{
 CARDS=j.cards&&typeof j.cards==="object"?j.cards:{};LAST_SYNC=String(j.lastSync||"").slice(0,10);
 B=(Array.isArray(j.benefits)?j.benefits:[]).filter(b=>b&&typeof b.merchant==="string"&&typeof b.program==="string");
 if(privB){const pp=new Set(privB.benefits.map(b=>b.program));B=B.filter(b=>!pp.has(b.program)).concat(privB.benefits);Object.assign(CARDS,privB.cards)}
 const s=$("sync");
 if(j.lastSync){s.textContent="עודכן "+new Date(j.lastSync).toLocaleString("he-IL",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"})+" · "+B.length+" הטבות";s.classList.add("ok")}else s.textContent="ממתין לסנכרון ראשון";
 $("meta").textContent=j.lastSync?"סנכרון אחרון: "+new Date(j.lastSync).toLocaleString("he-IL"):"";
 renderWallet();renderAll();renderNear();renderFx()}).catch(()=>{$("sync").textContent="שגיאה בטעינת ההטבות"});
navigator.permissions?.query({name:"geolocation"}).then(p=>{if(p.state==="granted")locate()}).catch(()=>{});

// ---- install help + backup reminder ----
{
 const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 let deferred=null;const box=$("install");
 const hide=()=>{box.hidden=true;store.set("instDis",Date.now())};
 const dismissed=Date.now()-(store.get("instDis",0)||0)<14*864e5;
 const draw=html=>{if(standalone||dismissed)return;box.innerHTML=html+'<button type="button" class="x" data-x aria-label="סגור">×</button>';box.hidden=false};
 if(ios)draw('<b>התקן את האפליקציה</b><p>לחץ על <span class="kbd">שתף</span> ואז <span class="kbd">הוסף למסך הבית</span>. השאר את "פתח כאפליקציית רשת" מסומן.</p>');
 addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;draw('<b>התקן את האפליקציה</b><p>גישה מהירה ממסך הבית, עובדת גם בלי קליטה, והנתונים שלך נשמרים טוב יותר.</p><button type="button" class="cta" data-inst>התקן</button>')});
 addEventListener("appinstalled",()=>{box.hidden=true;askPersist()});
 box.addEventListener("click",async e=>{if(e.target.closest("[data-x]"))hide();if(e.target.closest("[data-inst]")&&deferred){deferred.prompt();await deferred.userChoice.catch(()=>{});deferred=null;box.hidden=true}});
 if(standalone)askPersist();
}
function renderBackupNag(){const n=$("bknag");if(!n)return;const has=credits.length||store.get("clubcards",[]).length;const last=store.get("lastBackup",0)||0;n.hidden=!(has&&Date.now()-last>30*864e5)}
$("bknag").addEventListener("click",e=>{if(e.target.closest("[data-bk]"))$("c-export").click();if(e.target.closest("[data-x]")){store.set("lastBackup",Date.now()-23*864e5);renderBackupNag()}});
renderBackupNag();


// ---- holographic cards: tilt + sheen follow finger / mouse (Atelier Porcelain, part 2) ----
let holo=null;const calm=matchMedia("(prefers-reduced-motion: reduce)");
const holoOff=()=>{if(holo){holo.style.transform="";holo=null}};
document.addEventListener("pointermove",e=>{const c=e.target.closest&&e.target.closest(".mc:not(.add),.cc");if(c!==holo)holoOff();if(!c)return;
 const r=c.getBoundingClientRect(),x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height));holo=c;
 c.style.setProperty("--mx",(x*100).toFixed(1)+"%");c.style.setProperty("--my",(y*100).toFixed(1)+"%");
 if(!calm.matches)c.style.transform=`perspective(900px) rotateX(${((.5-y)*14).toFixed(2)}deg) rotateY(${((x-.5)*18).toFixed(2)}deg) translateZ(6px)`},{passive:true});
["pointerup","pointercancel","scroll"].forEach(t=>document.addEventListener(t,e=>{if(t!=="pointerup"||e.pointerType!=="mouse")holoOff()},{passive:true,capture:true}));
document.documentElement.addEventListener("pointerleave",holoOff);
try{matchMedia("(prefers-color-scheme: light)").addEventListener("change",()=>store.get("theme","auto")==="auto"&&applyDisplay())}catch{}
// ---- "I'm at the register": one answer (credits first, then best card for the rest). Uses only deal data + credits the user typed; no card access ----
let payNames=null;
function openPay(){const d=$("paydlg");payNames=null;$("payStore").value="";$("payAmt").value="";$("payRes").innerHTML="";$("payOpen").hidden=true;
 const ms=[...new Set(active().map(b=>b.merchant))].sort((x,y)=>x.localeCompare(y,"he"));$("payList").innerHTML=ms.slice(0,1500).map(m=>`<option value="${esc(m)}">`).join("");
 const nb=nearData.filter(x=>x.deals.length&&x.dist<=300).slice(0,4);
 $("payNear").innerHTML=nb.length?`<small>קרוב אליך עכשיו:</small>`+nb.map((x,i)=>`<button type="button" class="chip" data-pn="${nearData.indexOf(x)}">${esc(x.name)}</button>`).join(""):"";
 d.showModal();(nb.length?$("payAmt"):$("payStore")).focus()}
function payPaint(){const names=payNames||[$("payStore").value.trim()];const amt=+$("payAmt").value||0;const r=$("payRes");
 if(!names[0]||names[0].length<2){r.innerHTML="";$("payOpen").hidden=true;return}
 const deals=dealsFor(names),cr=creditsFor(names).sort((x,y)=>(x.exp||"9")<(y.exp||"9")?-1:1);$("payOpen").hidden=!deals.length;
 if(!deals.length&&!cr.length){r.innerHTML=`<div class="pr-none">לא מצאתי הטבה או זיכוי לחנות הזו בכרטיסים שבחרת.${accBadge(names)}</div>`;return}
 if(!(amt>0)){r.innerHTML=`<div class="pr-none">${deals.length?`יש כאן ${deals.length} הטבות`:""}${deals.length&&cr.length?" ו":""}${cr.length?`זיכוי של ${esc(nis(cr.reduce((t,c)=>t+c.amount,0)))}`:""}. הקלד סכום כדי לקבל המלצה.</div>`;return}
 const steps=[];let rest=amt;
 for(const c of cr){if(rest<=0)break;const u=Math.min(c.amount,rest);rest=Math.round((rest-u)*100)/100;steps.push(`השתמש קודם ב-<b>${esc(nis(u))}</b> ${window.LANG&&window.LANG!=="he"?` · <span>${esc(KINDS[c.kind]||"זיכוי")}</span> · <span data-raw>${esc(c.store)}</span>`:`מה${esc(KINDS[c.kind]||"זיכוי")} ${esc(inAt(c.store))}`}${c.exp?` (בתוקף עד ${esc(fmtDate(c.exp))})`:""}`)}
 let best=null;if(rest>0)for(const x of deals){const v=saveFor(x,rest);if(v!=null&&(!best||v>best[1]))best=[x,v]}
 const part=cr.length?"היתרה":"הסכום",bv=best&&pctOf(best[0]);
 if(rest>0&&best&&best[1]>0&&bv.w){const more=Math.round((rest-bv.w)*100)/100;steps.push(`לפני התשלום קנה דרך <b>${esc(srcName(best[0]))}</b> שובר בשווי ${esc(nis(bv.w))} במחיר ${esc(nis(bv.c))}, חיסכון של ${esc(nis(best[1]))}`);if(more>0)steps.push(`את שאר הסכום, <b>${esc(nis(more))}</b>, שלם בכרטיס`)}
 else if(rest>0)steps.push(best&&best[1]>0?`את ${part}, <b>${esc(nis(rest))}</b>, שלם ב<b>${esc(srcName(best[0]))}</b>: ${esc(best[0].discount)}, ${upTo(best[0])?"חיסכון של עד":"חיסכון של בערך"} ${esc(nis(best[1]))}`:`את ${part}, <b>${esc(nis(rest))}</b>, שלם בכרטיס הרגיל שלך. ${deals.length?"יש כאן הטבות על מוצרים או שוברים מסוימים, אבל לא הנחה על הסכום הזה":"אין כאן הטבה ידועה"}`);
 const how=best&&best[0].howToRedeem?`<p class="hint">${esc(best[0].howToRedeem)}</p>`:"";
 r.innerHTML=`<ol class="pr-steps">${steps.map(s=>`<li>${s}</li>`).join("")}</ol>${how}`}
$("payStore").addEventListener("input",()=>{payNames=null;payPaint()});$("payAmt").addEventListener("input",payPaint);
$("payNear").addEventListener("click",e=>{const b=e.target.closest("[data-pn]");if(!b)return;const x=nearData[+b.dataset.pn];if(!x)return;payNames=x.names;$("payStore").value=x.name;payPaint();$("payAmt").focus()});
$("payClose").onclick=()=>$("paydlg").close();
$("payOpen").onclick=()=>{const names=payNames||[$("payStore").value.trim()];const t=$("payStore").value.trim();$("paydlg").close();openSheet(t,dealsFor(names),names);const v=+$("payAmt").value;if(v>0&&$("calcAmt")){$("calcAmt").value=v;calcPaint()}};

}
