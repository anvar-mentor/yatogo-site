const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const {copy}=require('../scripts/service-copy.cjs'),{esc}=require('../scripts/localization.cjs');
const slugs=['pinfl-ecp','bankovskiy-schet','registratsiya-ip'];
test('G05: 12 complete service versions have local links, working contents, native copy and matching FAQ schema',()=>{
 const titles=new Set();for(const l of ['ru','en','tr','zh'])for(const s of slugs){const prefix=l==='ru'?'':'/'+l,url='https://yatogo.ru'+prefix+'/services/'+s+'/',c=copy[l][s],h=fs.readFileSync(path.join(__dirname,'..',prefix.slice(1),'services',s,'index.html'),'utf8'),m=h.match(/<main[\s\S]*?<\/main>/)[0];
 assert.ok(m.includes('data-service-edition="g05"'));assert.equal((h.match(/<h1\b/g)||[]).length,1);assert.ok(m.includes('<h1>'+esc(c.title)+'</h1>'));assert.ok(!titles.has(c.title));titles.add(c.title);assert.ok(h.includes('rel="canonical" href="'+url+'"'));assert.equal((h.match(/hreflang="(?:ru|en|tr|zh-Hans|uz)"/g)||[]).length,5);
 for(const a of m.matchAll(/href="#([^\"]+)"/g))assert.ok(m.includes('id="'+a[1]+'"'),s+' '+a[1]);for(const a of m.matchAll(/href="(\/[^"#?]+)"/g)){assert.ok(a[1].startsWith(prefix+'/'));assert.ok(fs.existsSync(path.join(__dirname,'..',a[1].slice(1),'index.html')),a[1]);}
 const graph=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];assert.equal(graph.find(x=>x['@type']==='Service').url,url);assert.equal(graph.filter(x=>x['@type']==='FAQPage').length,1);for(const q of graph.find(x=>x['@type']==='FAQPage').mainEntity){assert.ok(m.includes(esc(q.name)));assert.ok(m.includes(esc(q.acceptedAnswer.text)));}
 if(l!=='ru')assert.ok(!/[А-Яа-яЁё]/.test(m.replace(/<[^>]+>/g,'')),l+' '+s);for(const [u] of c.sources)assert.ok(m.includes('href="'+u+'"'));
 }
});
test('G05 does not assign LLC package fees to IP or standalone identifier/banking work',()=>{for(const l of ['ru','en','tr','zh'])for(const s of slugs){const c=copy[l][s];assert.ok(!/650|900|1150|55.?000|2–5/.test(JSON.stringify(c)));}assert.ok(copy.ru['registratsiya-ip'].presence.includes('только с личным присутствием'));assert.ok(copy.ru['bankovskiy-schet'].presence.includes('личный приезд'));assert.equal(copy.ru['pinfl-ecp'].explainer.length,3);});
