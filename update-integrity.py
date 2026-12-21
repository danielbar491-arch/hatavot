"""Run after editing app.js or styles.css: python3 update-integrity.py
- Own files get a ?v=<hash> cache-buster (no SRI: a stale cached copy must never blank the page).
- Vendored libraries keep SRI hashes."""
import hashlib,base64,re
s=open('index.html').read()
sri=lambda f:"sha384-"+base64.b64encode(hashlib.sha384(open(f,'rb').read()).digest()).decode()
ver=lambda f:hashlib.sha256(open(f,'rb').read()).hexdigest()[:10]
s=re.sub(r'(href|src)="(vendor/[^"]+)" integrity="[^"]+"',lambda m:f'{m[1]}="{m[2]}" integrity="{sri(m[2])}"',s)
s=re.sub(r'(href|src)="(styles\.css|app\.js|i18n\.js)(\?v=[^"]*)?"',lambda m:f'{m[1]}="{m[2]}?v={ver(m[2])}"',s)
open('index.html','w').write(s)
