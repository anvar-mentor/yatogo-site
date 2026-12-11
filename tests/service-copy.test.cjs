const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const slugs=['registratsiya-ooo','ooo-udalenno','buhgalterskoe-soprovozhdenie','yuridicheskiy-adres'];
test('All 16 core service pages have unique native metadata, local links, valid contents and visible FAQ schema',()=>{
 const titles=new Set(),descriptions=new Set();let count=0;
 for(const lang of ['ru','en','tr','zh'])for(const slug of slugs){
  const prefix=lang==='ru'?'':'/'+lang,route=prefix+'/services/'+slug+'/',html=read(route.slice(1)+'index.html'),url='https://yatogo.ru'+route;
  const title=html.match(/<title>(.*?)<\/title>/)[1],description=html.match(/<meta name="description" content="([^"]+)"/)[1];assert.ok(!titles.has(title),route);assert.ok(!descriptions.has(description),route);titles.add(title);descriptions.add(description);
  assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.ok(html.includes('href="'+url+'"'));assert.equal((html.match(/hreflang="(?:ru|en|tr|zh-Hans|uz)"/g)||[]).length,5);
  const main=html.match(/<main\b[\s\S]*?<\/main>/)[0];for(const m of main.matchAll(/href="#([^"]+)"/g))assert.ok(main.includes('id="'+m[1]+'"'),route+'#'+m[1]);
  for(const m of main.matchAll(/href="(\/[^"#?]+)"/g)){assert.ok(m[1].startsWith(prefix+'/'),route+' '+m[1]);assert.ok(fs.existsSync(path.join(root,m[1].slice(1),'index.html')),m[1]);}
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];assert.equal(graph.find(x=>x['@type']==='Service').url,url);assert.equal(graph.find(x=>x['@type']==='WebPage').url,url);
  for(const item of graph.find(x=>x['@type']==='FAQPage').mainEntity){assert.ok(main.includes(item.name));assert.ok(main.includes(item.acceptedAnswer.text));}
  if(lang!=='ru')assert.ok(!/[А-Яа-яЁё]/.test(main.replace(/<[^>]*>/g,'')),route);
  count++;
 }assert.equal(count,16);
});
test('Published accounting and registration anchors remain consistent with approved rules',()=>{
 const quote=require('../assets/rebuild/accounting-prices.js');assert.equal(quote({documents:5,staff:0}).price,84);assert.equal(quote({documents:10,staff:1}).price,150);assert.equal(quote({documents:15,staff:3}).price,250);
 const h=read('services/buhgalterskoe-soprovozhdenie/index.html');for(const n of ['84','150','250'])assert.ok(h.includes(n));assert.ok(!h.includes('216 $'));assert.ok(read('services/registratsiya-ooo/index.html').includes('от 5 рабочих дней'));assert.ok(read('services/yuridicheskiy-adres/index.html').includes('48 $ / месяц'));
});
test('Chinese company name remains YATOGO in shared chrome and service pages',()=>{for(const route of ['zh/index.html',...slugs.map(s=>'zh/services/'+s+'/index.html')])assert.ok(!/亚图哥|亚托戈/.test(read(route)),route);});
