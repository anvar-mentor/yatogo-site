const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..'),{articles,imagePath}=require('../scripts/international-copy.cjs');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('International guides have matching visible copy, schema, covers and language-local service links',()=>{
 for(const [slug,a]of Object.entries(articles))for(const lang of ['en','tr','zh']){
  const h=read(`${lang}/blog/${slug}/index.html`),main=h.match(/<main\b[\s\S]*?<\/main>/)[0],url=`https://yatogo.ru/${lang}/blog/${slug}/`;
  assert.ok(main.includes(a[lang].title),url);assert.equal((h.match(/<h1\b/g)||[]).length,1);
  assert.ok(!/гражданину России|гражданину РФ|Russian citizen|Russian Federation|Rusya|Rus vatanda|俄罗斯|俄国/.test(main),url);
  assert.ok(main.includes(`/${lang}/services/`));assert.ok(h.includes('href="'+url+'"'));
  const graph=JSON.parse(h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
  const posting=graph.find(x=>x['@type']==='BlogPosting'),faq=graph.find(x=>x['@type']==='FAQPage');
  assert.equal(posting.headline,a[lang].title);assert.equal(posting.datePublished,a.published);assert.equal(posting.dateModified,'2026-12-10');
  assert.equal(posting.mainEntityOfPage['@id'],url+'#webpage');
  assert.equal(posting.image,'https://yatogo.ru'+imagePath(slug,lang));assert.ok(h.includes('content="'+posting.image+'"'));
  assert.ok(main.includes('src="'+imagePath(slug,lang)+'"'));
  for(const q of faq.mainEntity){assert.ok(main.includes(q.name));assert.ok(main.includes(q.acceptedAnswer.text));}
  for(const [,title,...paragraphs]of a[lang].sections){assert.ok(main.includes(title));for(const p of paragraphs)assert.ok(main.includes(p));}
  const png=fs.readFileSync(path.join(root,imagePath(slug,lang).slice(1)));assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),675);
  const blog=read(lang+'/blog/index.html');assert.ok(blog.includes(imagePath(slug,lang)));assert.ok(blog.includes(a[lang].title));
 }
});
test('Business navigation no longer uses escort terminology; Chinese brand remains YATOGO',()=>{
 for(const lang of ['en','tr','zh']){
  const h=read(lang+'/index.html');assert.ok(!/>Escort<|>Eskort</.test(h));
  if(lang==='zh')assert.ok(!h.includes('亚图哥'));
 }
});
