const fs=require('fs'),path=require('path');const ROOT=path.resolve(__dirname,'..'),CYR=/[А-Яа-яЁё]/;
const decode=s=>s.replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
const norm=s=>decode(s).replace(/\s+/g,' ').trim();const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tokens=h=>h.match(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<!--[\s\S]*?-->|<[^>]+>|[^<]+/gi)||[];
const attrNames=new Set(['alt','title','placeholder','aria-label','data-search']);const metaKeys=new Set(['description','og:title','og:description','twitter:title','twitter:description']);
function jsonWalk(o,fn,key=''){if(typeof o==='string')return CYR.test(o)&&!['legalName','taxID'].includes(key)?fn(o):o;if(Array.isArray(o))return o.map(x=>jsonWalk(x,fn,key));if(o&&typeof o==='object')return Object.fromEntries(Object.entries(o).map(([k,v])=>[k,jsonWalk(v,fn,k)]));return o}
function processHTML(h,fn){return tokens(h).map(token=>{
if(/^<script\b/i.test(token)){if(!/type="application\/ld\+json"/i.test(token))return token;let m=token.match(/^(<script[^>]*>)([\s\S]*?)(<\/script>)$/i);try{return m[1]+JSON.stringify(jsonWalk(JSON.parse(m[2]),fn)).replaceAll('<','\\u003c')+m[3]}catch{return token}}
if(/^<(style|!--)/i.test(token))return token;
if(token.startsWith('<')){let meta=/^<meta /i.test(token),contentKey=(token.match(/(?:name|property)="([^"]+)"/)||[])[1];return token.replace(/([\w:-]+)="([^"]*)"/g,(all,key,raw)=>{if(key==='data-review-items'){try{return key+'="'+esc(JSON.stringify(jsonWalk(JSON.parse(decode(raw)),fn)))+'"'}catch{return all}}if(!attrNames.has(key)&&!(key==='content'&&meta&&metaKeys.has(contentKey)))return all;return CYR.test(decode(raw))?key+'="'+esc(fn(decode(raw)))+'"':all})}
if(!CYR.test(decode(token)))return token;const raw=decode(token),translated=fn(raw);return (/^\s/.test(raw)?' ':'')+esc(translated)+(/\s$/.test(raw)?' ':'');
}).join('')}
function collect(){let strings=new Set(),files=[...JSON.parse(fs.readFileSync(path.join(ROOT,'rebuild-content/build-manifest.json'))).pages,'/privacy/'];for(let u of files){let h=fs.readFileSync(path.join(ROOT,u.slice(1),'index.html'),'utf8');processHTML(h,s=>{if(CYR.test(s))strings.add(norm(s));return s});let match=h.match(/data-review-items="([^"]+)"/);if(match)try{jsonWalk(JSON.parse(decode(match[1])),s=>{strings.add(norm(s));return s})}catch{}}
for(let file of ['app.js','creative.js','refinement.js','accounting-prices.js']){let source=fs.readFileSync(path.join(ROOT,'assets/rebuild',file),'utf8');for(let m of source.matchAll(/'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"/g)){let s=m[1]??m[2];if(CYR.test(s)&&s.length<800&&!/[<>]|querySelector|textContent|function/.test(s))strings.add(norm(s.replace(/\\n/g,' ')))}}
return [...strings].filter(Boolean)}
module.exports={ROOT,CYR,decode,norm,esc,processHTML,collect,jsonWalk};
