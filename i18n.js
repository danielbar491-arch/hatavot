"use strict";
// Lightweight UI translation. Hebrew is the source language; in English mode the DOM is
// translated in place (text nodes + placeholder/aria-label/title). Benefit data from the
// card companies stays in its original language, except names of cards, types and categories.
{
const EN={"מועדון של מקס":"Club by Max","מועדון של ישראכרט":"Club by Isracard","מועדון של כאל":"Club by Cal","מועדון של אמריקן אקספרס":"Club by Amex","מועדון של דיינרס":"Club by Diners",
// app / navigation
"ההטבות שלי":"My Benefits","לידי":"Near me","הטבות":"Deals","אונליין":"Online","זיכויים":"Credits","ארנק":"Wallet","מדריך":"Guide",
"חנות, מותג או קטגוריה":"Store, brand or category","חיפוש":"Search","טוען נתונים...":"Loading…","טוען נתונים":"Loading",
"ממתין לסנכרון ראשון":"Waiting for first sync","עודכן":"Updated","סגור":"Close","הבנתי":"Got it",
// programs
"ישראכרט":"Isracard","אמריקן אקספרס":"American Express","כאל":"Cal","דיינרס":"Diners","מקס":"Max","מועדון הוט":"HOT Club",
"חבר":"Hever","קרנות השוטרים":"Police Funds","אגודת הסטודנטים":"Student Union","תעשייה אווירית":"IAI","המכללה למנהל":"College of Management",
"כרטיס אשראי":"Credit card","מועדון צרכנות":"Consumer club","מועדון סטודנטים":"Student club","מועדון עובדים":"Employee club","לחברים":"members only","כללי":"General",
// categories
"הכל":"All","אופנה":"Fashion","מסעדות":"Restaurants","סופר":"Groceries","דלק ורכב":"Fuel & car","בילוי ותרבות":"Fun & culture","חופשות וטיסות":"Travel & flights","אלקטרוניקה":"Electronics","בית":"Home","בריאות ויופי":"Health & beauty",
// types
"הנחת אשראי":"Card discount","חבר מועדון":"Club member","קופון":"Coupon","החזר כספי":"Cashback","נקודות / מיילים":"Points / miles","תשלומים ללא ריבית":"Interest-free installments","שובר / תו מוזל":"Discounted voucher","מתנה":"Gift","הטבת חבר":"Member perk","הטבה":"Benefit",
// near
"הכרטיס הנכון. במקום הנכון.":"The right card. In the right place.","גלה איזה כרטיס לשלוף בכל חנות סביבך":"See which card to pull out at every store around you",
"מצא הטבות לידי":"Find deals near me","רענן מיקום":"Refresh location","המיקום שלך נשאר במכשיר ולא נשמר בשום מקום.":"Your location stays on your device and is never stored.",
"הטבות פעילות":"Active deals","כרטיסים ומועדונים":"cards & clubs","מאתר מיקום...":"Locating…","מחפש עסקים בסביבה...":"Searching nearby businesses…",
"עסקים ברדיוס קילומטר. ב-":"businesses within 1 km. ","מהם יש לך הטבה.":"of them have a deal for you.","עסקים סביבך":"Businesses around you","ההטבה הכי משתלמת לידך":"Best deal near you",
"שירות המפות לא זמין כרגע. נסה שוב בעוד רגע.":"The map service is unavailable. Try again in a moment.","המכשיר לא תומך באיתור מיקום.":"This device can't share its location.",
"אין הרשאת מיקום. לחץ על סמל המנעול בשורת הכתובת > הרשאות > מיקום > אפשר.":"No location permission. Tap the lock icon in the address bar > Permissions > Location > Allow.",
"מ' ממך":"m from you",
// deals
"הטבות נוספות":"more deals","הטבה אחת":"1 deal","בחנות הזו":"at this store","ההטבה הכי משתלמת כאן":"Best deal here","פרטים":"Details","איך מממשים":"How to redeem",
"כפל מבצעים":"Stacking","מגבלות":"Limits","איפה":"Where","בחנות וגם אונליין":"In store and online","בחנות בלבד":"In store only","בתוקף עד":"Valid until",
"לעמוד ההטבה באתר המקורי":"Open the original offer","קוד קופון:":"Coupon code:","העתק":"copy","הועתק":"copied","העתק ידנית":"copy manually",
"לא נמצאה הטבה מתאימה":"No matching deals","ההטבות יופיעו כאן אחרי הסנכרון הראשון.":"Deals will appear here after the first sync.",
// online
"קניות אונליין":"Online shopping","כל האתרים שיש לך בהם הנחה, וכמה נותן כל כרטיס.":"Every site where you get a discount, and what each card gives.",
"אין כרגע הטבות אונליין":"No online deals right now","הטבות האונליין יופיעו כאן אחרי הסנכרון.":"Online deals will appear here after the sync.","הטבות אונליין":"Online deals",
// credits
"הזיכויים שלי":"My credits","זיכויים, שוברים וכרטיסי מתנה. כשתהיה ליד החנות, תקפוץ לך תזכורת. נשמר רק בטלפון שלך.":"Store credits, vouchers and gift cards. When you're near the store you'll get a reminder. Saved only on your phone.",
"חנות":"Store","סכום (₪)":"Amount (₪)","הערה":"Note","למשל: זארה":"e.g. Zara","למשל: פתק זיכוי בארנק, מס' שובר":"e.g. credit slip in wallet, voucher no.",
"הוסף זיכוי":"Add credit","ניצלתי חלק":"Used some","מחק":"Delete","בטוח? לחץ שוב":"Sure? Tap again","כמה ניצלת?":"How much did you use?","סכום שנוצל":"Amount used","עדכן":"Update",
"גיבוי לקובץ":"Back up to file","שחזור מגיבוי":"Restore backup","עוד אין זיכויים. הוסף את הראשון למעלה.":"No credits yet. Add your first one above.",
"פג תוקף":"Expired","ללא תאריך תפוגה":"No expiry date","נשארו":"left:","ימים":"days","יש לך זיכוי כאן!":"You have a credit here!","יש לך כאן זיכוי:":"You have a credit here:",
"זיכויים פגים בחודש הקרוב. כדאי לנצל.":"credits expire within a month. Use them!","הזיכוי שלך ב":"Your credit at ","פג בעוד":"expires in","הקובץ לא תקין":"Invalid file","זיכוי":"Credit",
// wallet
"הארנק שלי":"My wallet","ערוך כרטיסים":"Edit cards","לחץ על כרטיס כדי לראות את כל מה שהוא נותן. הכפתור בפינה מסתיר אותו זמנית.":"Tap a card to see everything it offers. The corner switch hides it for now.",
"דולר":"Dollar","יורו":"Euro","שער יציג, בנק ישראל":"Official rate, Bank of Israel","שער בינלאומי (ECB)":"International rate (ECB)","לא הצלחתי לטעון שערי מטבע כרגע.":"Couldn't load exchange rates right now.",
"הכי משתלם בחו\"ל":"Cheapest abroad","עמלת המרה":"FX fee","עמלות וחו\"ל":"Fees & abroad","הכרטיס":"Card","עמלת המרת מט\"ח":"Foreign currency fee","יעלו לך":"will cost you","שער ₪":"rate ₪",
"דמי כרטיס":"Card fee","עמלות נוספות":"Other fees","הטבות בחו\"ל":"Benefits abroad","עוד לא ידוע, יתעדכן בסנכרון":"Not known yet, updated in the next sync","מקור:":"Source:","נבדק":"checked",
"פרטי העמלות של הכרטיס יתווספו בסנכרון.":"This card's fees will be added in the sync.","ההטבות של הכרטיס":"This card's deals","הטבות פעילות ·":"active deals ·",
"עוד אין הטבות. הן יופיעו כאן אחרי הסנכרון.":"No deals yet. They'll appear here after the sync.","ההטבות יופיעו אחרי הסנכרון.":"Deals will appear after the sync.",
"‹ חזרה לארנק":"‹ Back to wallet","גרור כדי לסובב · הקש כדי להפוך · הטה את הטלפון":"Drag to rotate · tap to flip · tilt your phone",
// picker
"אילו כרטיסים יש לך?":"Which cards do you have?","בחר את כרטיסי האשראי והמועדונים שלך, ונראה לך רק את ההטבות שלך. הבחירה נשמרת רק בטלפון שלך, בלי הרשמה ובלי סיסמאות.":"Pick your credit cards and clubs and we'll show only your deals. Your choice stays on your phone. No sign-up, no passwords.",
"כרטיסי אשראי":"Credit cards","מועדונים והטבות":"Clubs & perks","בחר לפחות כרטיס אחד":"Pick at least one card","המשך עם":"Continue with","כרטיס":"card",
// security
"אבטחה ופרטיות":"Security & privacy","אין כאן שום מידע רגיש.":"No sensitive data here.","האפליקציה לא שומרת ולא מבקשת מספרי כרטיס, סיסמאות או פרטים אישיים. היא מכילה רק את קטלוג ההטבות.":"The app never asks for or stores card numbers, passwords or personal details. It only holds the deals catalog.",
"המיקום שלך נשאר אצלך.":"Your location stays with you.","הוא משמש רק לחיפוש עסקים קרובים במפה הפתוחה (OpenStreetMap) ולא נשמר בשום מקום.":"It's only used to find nearby businesses on the open map (OpenStreetMap) and is never stored.",
"מדיניות אבטחת תוכן קשיחה.":"Strict content security policy.","הדף מריץ רק קוד מהאתר עצמו ומתקשר רק עם שירות המפות. כל הספריות והגופנים מאוחסנים מקומית, בלי צד שלישי.":"The page runs only its own code and talks only to the map and exchange-rate services. All libraries and fonts are self-hosted.",
"הגנה מהזרקת קוד.":"Injection protection.","כל טקסט שמגיע מאתרי ההטבות מוצג כטקסט בלבד ולא כקוד.":"Everything that comes from offer sites is shown as plain text, never run as code.",
"חיבור מוצפן.":"Encrypted connection.","האתר זמין רק ב-HTTPS.":"The site is HTTPS-only.","הזיכויים וההעדפות שלך נשמרים רק במכשיר שלך.":"Your credits and preferences stay on your device.",
"הם לא נשלחים לשום שרת ולא נשמרים במאגר. מומלץ לגבות מדי פעם מלשונית הזיכויים.":"They're never sent to any server. Back them up from the Credits tab now and then.","סנכרון אחרון:":"Last sync:",
"שגיאה בטעינת ההטבות":"Couldn't load deals",
"כרטיס נטען":"Prepaid card","נטען":"prepaid","טעינה מהירה באתר הרשמי":"Quick top-up on the official site","הוסף את קישור אתר הטעינה פעם אחת, ומאז זה כפתור אחד":"Add the top-up site link once, then it's one tap",
"טען את הכרטיס":"Top up card","עדכן קישור":"Update link","שמור קישור":"Save link","קישור לאתר הטעינה":"Top-up site link",
"חברות כרטיסי אשראי":"Credit card companies","ארגונים ומקומות עבודה":"Organizations & workplaces","מקצועיים":"Professional","רשתות וסופרמרקטים":"Retail & supermarkets","טיסות ונוסע מתמיד":"Flights & frequent flyer","סטודנטים":"Students","כלליים ואחרים":"General & other",
"חברת אשראי":"Card issuer","מועדון של":"Club by","מועדון הטבות":"Benefits club","חפש כרטיס או מועדון":"Search a card or club",
"מדריך למשתמש":"User guide","כל מה שצריך לדעת בדקה.":"Everything you need to know in a minute.",
"בוחרים את הכרטיסים שלך":"Pick your cards","בפתיחה הראשונה מסמנים אילו כרטיסי אשראי ומועדונים יש לך. אפשר לשנות בכל רגע בארנק, בכפתור \"ערוך כרטיסים\".":"On first launch, mark which credit cards and clubs you have. Change it anytime in Wallet > Edit cards.",
"לידי: איזה כרטיס לשלוף":"Near me: which card to use","לוחצים \"מצא הטבות לידי\" ורואים על המפה את העסקים סביבך, עם אחוז ההנחה של כל כרטיס. הכרטיס הגדול למעלה הוא ההטבה הכי משתלמת באזור.":"Tap \"Find deals near me\" to see businesses around you on the map, with every card's discount. The big card on top is the best deal in the area.",
"הטבות ואונליין":"Deals and Online","בלשונית \"הטבות\" מחפשים חנות או קטגוריה. בלשונית \"אונליין\" מופיעים אתרי קניות עם הנחה. לחיצה על עסק מציגה את כל ההטבות בו, כשהטובה ביותר מודגשת, כולל כפל מבצעים, מגבלות וקוד קופון.":"Search a store or category in Deals. Online lists shopping sites with discounts. Tap a business to see all its deals, best one highlighted, with stacking, limits and coupon codes.",
"בעזרת":"with","מוסיפים זיכוי, שובר או כרטיס מתנה עם סכום ותוקף. כשאתה ליד החנות ופותח את האפליקציה, קופצת תזכורת. כדאי לגבות מדי פעם לקובץ.":"Add a store credit, voucher or gift card with amount and expiry. When you open the app near that store, you get a reminder. Back up to a file now and then.",
"הארנק ודף הכרטיס":"Wallet and card page","לחיצה על כרטיס פותחת אותו בתלת-ממד, עם כל ההטבות שלו, עמלת המרת מט\"ח, העלות האמיתית של 100 דולר, הטבות בחו\"ל, וכפתור טעינה לכרטיסים נטענים.":"Tap a card to open it in 3D with all its deals, FX fee, the real cost of $100, benefits abroad, and a top-up button for prepaid cards.",
"התקנה כאפליקציה":"Install as an app","באנדרואיד: בכרום, תפריט שלוש הנקודות > התקנת אפליקציה. באייפון: בספארי, כפתור השיתוף > הוספה למסך הבית.":"Android: in Chrome, three-dot menu > Install app. iPhone: in Safari, Share > Add to Home Screen.",
"פרטיות":"Privacy","אין הרשמה, אין סיסמאות ואין מספרי כרטיס. הבחירות, הזיכויים והמיקום נשארים בטלפון שלך.":"No sign-up, no passwords, no card numbers. Your choices, credits and location stay on your phone.",
"לבחור כרטיסים מחדש":"Choose cards again","מדריך":"Guide",
};
const keys=Object.keys(EN).sort((a,b)=>b.length-a.length);
const HEB=/[\u0590-\u05FF]/;
const isHe=c=>c&&HEB.test(c);
function tr(s){const t=s.trim();if(!t||!HEB.test(t))return s;
 if(EN[t]!=null)return s.replace(t,EN[t]);
 let out=s;for(const k of keys){if(k.length<6&&!/\s/.test(k))continue;let i=out.indexOf(k);
  while(i>-1){const b=out[i-1],a=out[i+k.length];if(!isHe(b)&&!isHe(a)){out=out.slice(0,i)+EN[k]+out.slice(i+k.length);i=out.indexOf(k,i+EN[k].length)}else i=out.indexOf(k,i+1)}}
 return out}
const ATTRS=["placeholder","aria-label","title"];
function walk(root){if(root.nodeType===3){const v=tr(root.nodeValue);if(v!==root.nodeValue)root.nodeValue=v;return}
 if(root.nodeType!==1||root.closest?.("[data-raw]"))return;
 for(const a of ATTRS){const v=root.getAttribute?.(a);if(v){const n=tr(v);if(n!==v)root.setAttribute(a,n)}}
 for(const c of root.childNodes)walk(c)}
let lang;try{lang=localStorage.getItem("lang")}catch{}
if(!lang)lang=/^he|^iw/i.test(navigator.language||"he")?"he":"en";
window.LANG=lang;
if(lang==="en"){const h=document.documentElement;h.lang="en";h.dir="ltr";document.title="My Benefits";
 const go=()=>{walk(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")walk(m.target);else if(m.type==="attributes")walk(m.target);else m.addedNodes.forEach(walk)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS})};
 document.readyState==="loading"?addEventListener("DOMContentLoaded",go):go()}
window.setLang=l=>{try{localStorage.setItem("lang",l)}catch{}location.reload()};
}
