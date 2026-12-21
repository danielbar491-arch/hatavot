"""Recompute SRI hashes in index.html after editing app.js or styles.css: python3 update-integrity.py"""
import hashlib,base64,re
s=open('index.html').read()
h=lambda f:"sha384-"+base64.b64encode(hashlib.sha384(open(f,'rb').read()).digest()).decode()
s=re.sub(r'(href|src)="([^"]+)" integrity="[^"]+"',lambda m:f'{m[1]}="{m[2]}" integrity="{h(m[2])}"',s)
open('index.html','w').write(s)
