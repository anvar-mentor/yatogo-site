const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8'),{rules,languages,strip,apply}=require('../scripts/contextual-links.cjs');
test('Every priority article has one relevant same-language service/pricing destination without duplicate new links',()=>{
 let checked=0,added=0,retained=0;for(const lang of languages)for(const [slug,rule]of Object.entries(rules)){
  const prefix=lang==='ru'?'':'/'+lang,route='/blog/'+slug+'/',html=read((prefix+route).slice(1)+'index.html'),article=html.match(/<article\b[\s\S]*?<\/article>/)[0],target=prefix+rule.target;
  const destinations=[...article.matchAll(/<a\b[^>]*href="([^"]+)"/g)].filter(m=>m[1]===target);assert.equal(destinations.length,1,lang+route);assert.ok(fs.existsSync(path.join(root,target.slice(1),'index.html')),target);
  const inserted=[...article.matchAll(/<a\b[^>]*data-g03-link="[^"]+"[^>]*>([\s\S]*?)<\/a>/g)];assert.ok(inserted.length<=1,lang+route);
  if(inserted.length){assert.ok(rule.anchors[lang],lang+route);assert.equal(inserted[0][1],rule.anchors[lang].phrase);assert.ok(!/<a\b/.test(inserted[0][1]));assert.ok(article.match(/<p\b[^>]*>[\s\S]*?data-g03-link=/));added++;}else retained++;
  assert.equal(apply(html,route,lang),html,'Repeated application must be stable: '+lang+route);checked++;
 }assert.equal(checked,28);assert.equal(added,19);assert.equal(retained,9);
});
test('Edited Russian editorial bodies preserve all original text and markup after removing only new link wrappers',()=>{
 for(const slug of Object.keys(rules)){const before=read('rebuild-content/editorial/blog/'+slug+'/index.html').match(/<article\b[\s\S]*?<\/article>/)[0],after=read('blog/'+slug+'/index.html').match(/<article\b[\s\S]*?<\/article>/)[0];assert.equal(strip(after),before,slug);}
});
