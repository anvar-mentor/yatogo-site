'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {createServer}=require('../scripts/preview.cjs');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const pages=[
  ['blog/index.html','https://yatogo.uz/blog/'],
  ['blog/registratsiya-kompanii-po-doverennosti/index.html','https://yatogo.uz/blog/registratsiya-kompanii-po-doverennosti/'],
  ['blog/otkryt-ooo-v-uzbekistane/index.html','https://yatogo.uz/blog/otkryt-ooo-v-uzbekistane/'],
  ...require('../content/blog-articles.cjs').map(a=>['blog/'+a.slug+'/index.html','https://yatogo.uz/blog/'+a.slug+'/'])
];

test('blog pages have complete indexable metadata and valid schema',()=>{
  for(const [file,canonical] of pages){
    const html=read(file);
    assert.equal((html.match(/<h1\b/g)||[]).length,1,file+' must have one H1');
    assert.ok(html.includes('<html lang="ru">'));
    assert.ok(html.includes('<meta name="robots" content="index,follow,max-image-preview:large">'));
    assert.ok(html.includes('<link rel="canonical" href="'+canonical+'">'));
    assert.ok(html.includes('<meta property="og:url" content="'+canonical+'">'));
    assert.ok(!/TODO|article-1|post-1/.test(html));
    const schemas=[...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)].map(x=>JSON.parse(x[1]));
    assert.ok(schemas.length>0);
    assert.ok(JSON.stringify(schemas).includes('https://yatogo.uz/#organization'));
  }
});

test('article has visible breadcrumbs, matched FAQ schema, sources and CTA',()=>{
  for(const [file] of pages.slice(1)){
    const html=read(file);
    assert.ok(html.includes('"@type":"BlogPosting"'),file);
    assert.ok(html.includes('"@type":"BreadcrumbList"'),file);
    assert.ok(html.includes('"@type":"FAQPage"'),file);
    const visible=(html.match(/<details>/g)||[]).length;
    assert.ok(visible>0,file);
    assert.equal((html.match(/"@type":"Question"/g)||[]).length,visible,file);
    assert.ok(html.includes('class="button"'),file);
    assert.ok(html.includes('Официальные источники') || html.includes('https://cbu.uz/ru/press_center/question_answer/4163/'),file);
  }
});

test('sitemap and main pages expose the blog and current contacts',()=>{
  const sitemap=read('sitemap.xml');
  for(const [,url] of pages)assert.ok(sitemap.includes('<loc>'+url+'</loc>'));
  for(const file of ['index.html','seo/uz.html','seo/en.html']){
    const html=read(file);
    assert.ok(html.includes('href="/blog/"'));
    assert.ok(html.includes('https://t.me/infoyatogo'));
    assert.ok(html.includes('https://wa.me/998501113939'));
    assert.ok(html.includes('tel:+998501113939'));
    assert.ok(html.includes('info.yatogo@gmail.com'));
  }
});

test('all blog links resolve and publication dates follow the owner approved schedule',()=>{
  const expected=['2026-12-08','2026-12-04','2026-12-01','2026-11-27','2026-11-24','2026-11-20','2026-11-17','2026-11-13','2026-11-10','2026-11-06','2026-11-03','2026-10-30','2026-10-26','2026-10-22','2026-10-19','2026-10-14','2026-10-08','2026-10-05','2026-10-01','2026-09-27','2026-09-23','2026-09-19','2026-09-15','2026-09-11','2026-09-07','2026-09-03','2026-08-30'];
  const dates=[];
  for(const [file] of pages.slice(1)){
    const html=read(file);
    const published=html.match(/property="article:published_time" content="([^"]+)"/);
    assert.ok(published,file+' needs published date');dates.push(published[1]);
    for(const match of html.matchAll(/href="(\/blog\/[^"#?]+\/)"/g)){
      const target=path.join(root,match[1].replace(/^\//,''),'index.html');
      assert.ok(fs.existsSync(target),file+' broken link '+match[1]);
    }
  }
  assert.deepEqual(dates.sort().reverse(),expected);
  assert.equal((read('blog/index.html').match(/class="article-card(?: article-card--illustrated)?"/g)||[]).length,27);
});

test('new series advances 3–4 days from October 22 and dates agree in visible content and schema',()=>{
 let previous='2026-10-22';
 for(const article of require('../content/december-2026/index.cjs')){
  const days=(Date.parse(article.published)-Date.parse(previous))/86400000;
  assert.ok(days===3||days===4,article.slug+' must keep a 3–4 day interval');
  const html=read('blog/'+article.slug+'/index.html');
  assert.ok(html.includes('Опубликовано: '+article.publishedText));
  assert.ok(html.includes('property="article:published_time" content="'+article.published+'"'));
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])['@graph'];
  assert.equal(graph.find(x=>x['@type']==='BlogPosting').datePublished,article.published);
  const modified=graph.find(x=>x['@type']==='BlogPosting').dateModified;
  assert.ok(modified>=article.published&&modified<='2026-12-20',article.slug+' modified date');
  assert.ok(html.includes('property="article:modified_time" content="'+modified+'"'));
  previous=article.published;
 }
 assert.equal(previous,'2026-12-08');
});

test('preview serves clean blog URLs and keeps missing articles as 404',async()=>{
  const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  try{
    const base='http://127.0.0.1:'+server.address().port;
    for(const route of pages.map(([,url])=>new URL(url).pathname)){
      const response=await fetch(base+route);assert.equal(response.status,200,route);
      assert.ok((await response.text()).includes('<html lang="ru">'));
    }
    assert.equal((await fetch(base+'/blog/ne-sushchestvuet/')).status,404);
  }finally{await new Promise(resolve=>server.close(resolve))}
});

test('new illustrated articles share a valid cover across card, page and social previews',()=>{
 for(const a of require('../content/blog-articles.cjs').filter(a=>a.cover)){
  assert.ok(a.coverAlt&&a.coverCredit&&a.coverRights);
  const png=fs.readFileSync(path.join(root,a.cover.slice(1)));
  assert.equal(png.toString('ascii',1,4),'PNG');assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),675);
  const html=read('blog/'+a.slug+'/index.html');
  for(const text of [html,read('blog/index.html')])assert.ok(text.includes('src="'+a.cover+'"'));
  for(const key of ['og:image','twitter:image'])assert.ok(html.includes(key+'" content="https://yatogo.uz'+a.cover+'"'));
  assert.ok(html.includes(a.coverCredit));
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
  assert.equal(schema['@graph'].find(x=>x['@type']==='BlogPosting').image,'https://yatogo.uz'+a.cover);
 }
});
