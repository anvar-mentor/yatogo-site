'use strict';
// Собирает статьи content/plan-2027 (RU + EN) по образцу опубликованной статьи.
// Полная пересборка сайта не воспроизводит живые страницы, поэтому берём готовую страницу как шаблон.
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');
const articles=require('../content/plan-2027/articles.cjs');
const TPL='kategorii-malogo-biznesa-v-uzbekistane';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escText=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/'/g,'&#39;');
const strip=s=>String(s).replace(/<[^>]+>/g,'');
const MONTH_RU=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MONTH_EN=['January','February','March','April','May','June','July','August','September','October','November','December'];
const L={
 ru:{pre:'',dateText:d=>{const[y,m,dd]=d.split('-');return `${+dd} ${MONTH_RU[m-1]} ${y}`},meta:(p,u)=>`<span>Редакция YATOGO</span><span>Опубликовано: ${p}</span><span class="blog-meta__dot" aria-hidden="true">•</span><span>Обновлено: ${u}</span><span class="blog-meta__dot" aria-hidden="true">•</span><span>Чтение: около 4–6 минут</span>`,
  cap:'Собственная редакционная иллюстрация YATOGO. Условная схема.',alt:'Собственная иллюстрация YATOGO: ',yb:'На практике',quick:'Короткий ответ',related:'Читайте также',faq:'Частые вопросы',sources:'Официальные источники',toc:'В статье',tocLabel:'Содержание статьи',
  updated:(p)=>`Материал опубликован ${p} года. Информация носит справочный характер; требования и ставки могут меняться.`},
 en:{pre:'/en',dateText:d=>{const[y,m,dd]=d.split('-');return `${MONTH_EN[m-1]} ${+dd}, ${y}`},meta:(p,u)=>`<span>YATOGO Editorial Board</span><span>Published: ${p}</span><span class="blog-meta__dot" aria-hidden="true">•</span><span>Updated: ${u}</span><span class="blog-meta__dot" aria-hidden="true">•</span><span>Reading: about 4–6 minutes</span>`,
  cap:'YATOGO&#39;s own editorial illustration. Conditional diagram.',alt:'Own illustration by YATOGO: ',yb:'In practice',quick:'Short answer',related:'Read also',faq:'Frequently asked questions',sources:'Official sources',toc:'In the article',tocLabel:'Contents of the article',
  updated:(p)=>`The material was published on ${p}. The information is for reference only; requirements and rates may vary.`}
};
const loc=(lang,html)=>lang==='ru'?html:html.replace(/href="\/(?!en\/)(blog|services|prices|about|contacts|tools|reviews)\b/g,'href="/en/$1');
const out={pages:[],cards:{ru:[],en:[]}};
for(const a of articles){
 for(const lang of ['ru','en']){
  const t=a[lang],l=L[lang],pre=l.pre,url=`https://yatogo.uz${pre}/blog/${a.slug}/`;
  const tplFile=path.join(root,pre.slice(1),'blog',TPL,'index.html');
  let lines=fs.readFileSync(tplFile,'utf8').split('\n');
  const img=`/assets/blog/plan-2027/${a.slug}.png`,pub=l.dateText(a.published);
  // head
  lines[2]=lines[2].replace(/<title>[^<]*<\/title>/,`<title>${escText(t.seoTitle)}</title>`).replace(/(<meta name="description" content=")[^"]*/,`$1${esc(t.description)}`);
  lines[3]=lines[3].replace(/(og:title" content=")[^"]*/,`$1${esc(t.title)}`).replace(/(twitter:title" content=")[^"]*/,`$1${esc(t.title)}`)
   .replace(/((?:og|twitter):description" content=")[^"]*/g,`$1${esc(t.description)}`).replace(/\/assets\/blog\/december-2026\/[^"]+\.png/g,img)
   .replace(/(article:(?:published|modified)_time" content=")[^"]*/g,`$1${a.published}`);
  // JSON-LD
  lines[4]=lines[4].replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,(m,o,j,c)=>{const d=JSON.parse(j);
   for(const n of d['@graph']){
    if(n['@type']==='BlogPosting'){Object.assign(n,{headline:t.title,description:t.description,datePublished:a.published,dateModified:a.published,image:'https://yatogo.uz'+img});delete n.keywords;delete n.about;delete n.mentions}
    if(n['@type']==='WebPage')n.name=t.short;
    if(n['@type']==='BreadcrumbList')n.itemListElement[2].name=t.short;
    if(n['@type']==='FAQPage')n.mainEntity=t.faq.map(([q,ans])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:ans}}));
   }
   return o+JSON.stringify(d).replace(/<\//g,'<\\/')+c});
  let html=lines.join('\n').split(TPL).join(a.slug);
  // only RU and EN versions exist: drop other hreflang, point other language buttons to their blog index
  html=html.replace(/<link rel="alternate" hreflang="(uz|zh-Hans|tr)" href="[^"]*">\n?/g,'').replace(new RegExp(`href="/(uz|zh|tr)/blog/${a.slug}/"`,'g'),'href="/$1/blog/"');
  lines=html.split('\n');
  // body
  lines[7]=lines[7].replace(/<span>[^<]*<\/span><\/nav>/,`<span>${escText(t.short)}</span></nav>`);
  lines[8]=`<header class="blog-hero blog-hero--illustrated"><div><p class="eyebrow">${escText(t.eyebrow)}</p><h1>${escText(t.title)}</h1><p class="blog-lead">${escText(t.lead)}</p><div class="blog-meta">${l.meta(pub,pub)}</div></div><figure class="blog-cover"><img src="${img}" alt="${esc(l.alt+a.coverLines.ru.join(' '))}" width="1200" height="675" fetchpriority="high"><figcaption>${l.cap}</figcaption></figure></header>`;
  lines[9]=`<div class="yb"><strong>${l.yb}</strong><p>${escText(t.yb)}</p><div>${t.ybLinks.map(([h,x])=>`<a href="${pre}${h}">${escText(x)}</a>`).join('')}</div></div><!--yb-end--><div class="article-grid"><article class="article" id="article"><div class="quick-answer"><strong>${l.quick}</strong>${escText(t.quick)}</div>`;
  lines[10]=`<div class="article-visual" role="img" aria-label="${esc(t.visual.join(', '))}">${t.visual.map((x,i)=>`<div><span>${i+1}</span><strong>${escText(x)}</strong></div>`).join('')}</div>`;
  lines[11]=`<div class="facts">${t.facts.map(([k,v])=>`<div class="fact"><strong>${escText(k)}</strong>${escText(v)}</div>`).join('')}</div>`;
  const body=t.sections.map(([id,h,c])=>`<h2 id="${id}">${escText(h)}</h2>${loc(lang,c)}`);
  const related=`<section class="related"><h2>${l.related}</h2><ul>${t.related.map(([h,x])=>`<li><a href="${pre}${h}">${escText(x)}</a></li>`).join('')}</ul></section>`;
  const faq=`<section class="faq"><h2 id="faq-title">${l.faq}</h2>${t.faq.map(([q,x])=>`<details><summary>${escText(q)}</summary><p>${escText(x)}</p></details>`).join('')}</section>`;
  const sources=`<section class="sources"><h2>${l.sources}</h2><ul>${t.sources.map(([h,x])=>`<li><a href="${h}" target="_blank" rel="noopener">${escText(x)}</a></li>`).join('')}</ul></section><p class="article-updated">${l.updated(pub)}</p></article>`;
  const toc=`<aside class="toc" aria-label="${l.tocLabel}"><strong>${l.toc}</strong>${t.sections.map(([id,h])=>`<a href="#${id}">${escText(h)}</a>`).join('')}<a href="#faq-title">${l.faq}</a></aside></div></main>`;
  // lines 13..18 = old sections (index 13-18), 19 = cta, 20 related, 21 faq, 22 sources, 23 toc
  if(!/^<h2 id=/.test(lines[13])||!/^<section class="cta-box"/.test(lines[19])||!/^<aside class="toc"/.test(lines[23]))throw new Error('template layout changed: '+tplFile);
  lines.splice(13,11,...body,lines[19],related,faq,sources,toc);
  const file=path.join(root,pre.slice(1),'blog',a.slug,'index.html');
  fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,lines.join('\n'));out.pages.push(url);
  out.cards[lang].push({a,t,img,pub,pre});
 }
}
// blog index cards (newest first, inserted before the first card)
for(const lang of ['ru','en']){
 const f=path.join(root,L[lang].pre.slice(1),'blog','index.html');let h=fs.readFileSync(f,'utf8');
 const first=h.indexOf('<article class="r-article-card"');const end=h.indexOf('</article>',first)+10;const sample=h.slice(first,end);
 const label=sample.match(/<div class="r-article-meta"><span>([^<]*)/)[1],read=sample.match(/class="r-link"[^>]*>([^<]*)/)[1];
 const cards=out.cards[lang].filter(c=>!h.includes(`href="${c.pre}/blog/${c.a.slug}/"`)).map(({a,t,img,pub,pre})=>`<article class="r-article-card" data-article data-search="${esc((t.title+' '+t.description).toLowerCase())}"><a href="${pre}/blog/${a.slug}/" class="r-article-card__image"><img src="${img}" width="1200" height="675" alt="${esc(t.title)}" loading="lazy"></a><div class="r-article-meta"><span>${label}</span><span>·</span><time datetime="${a.published}">${pub}</time></div><h3><a href="${pre}/blog/${a.slug}/">${escText(t.title)}</a></h3><p>${escText(t.description)}</p><a class="r-link" href="${pre}/blog/${a.slug}/">${read}</a></article>`).join('');
 h=h.slice(0,first)+cards+h.slice(first);
 const n=(h.match(/<article class="r-article-card"/g)||[]).length;
 h=h.replace(/data-content-count>[^<]*/,`data-content-count>${lang==='ru'?n+' '+(n%10===1&&n%100!==11?'материал':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'материала':'материалов'):n+' materials'}`);
 fs.writeFileSync(f,h);
}
// sitemap
const sm=path.join(root,'sitemap.xml');let s=fs.readFileSync(sm,'utf8');
const add=out.pages.filter(u=>!s.includes(`<loc>${u}</loc>`)).map(u=>`  <url><loc>${u}</loc></url>\n`).join('');
s=s.replace('</urlset>',add+'</urlset>');fs.writeFileSync(sm,s);
// covers (SVG; PNG made separately)
const icons={calendar:'<rect x="790" y="215" width="286" height="265" rx="24" fill="white" stroke="#0b7a5b" stroke-width="5"/><path d="M790 280h286M851 190v54m164-54v54" stroke="#0b7a5b" stroke-width="13"/><text x="932" y="392" text-anchor="middle" font-size="62" fill="#0b7a5b" font-weight="700">2027</text><path d="M849 435h162" stroke="#b6d8c7" stroke-width="12"/>',
it:'<rect x="786" y="202" width="291" height="217" rx="18" fill="white" stroke="#0b7a5b" stroke-width="6"/><path d="m871 268-38 42 38 42m123-84 38 42-38 42m-50-96-23 113" fill="none" stroke="#0b7a5b" stroke-width="10"/><path d="m765 441 30-22h270l29 22v25H765z" fill="#91c8af"/>',
scale:'<path d="M796 472V350h69v122m34 0V278h69v194m34 0V200h69v272" fill="#0b7a5b"/><path d="M796 350h69v60h-69m103-132h69v60h-69m34-138h69v60h-69" fill="#9bcdb6"/><path d="M778 491h310" stroke="#174f3d" stroke-width="7"/>',
director:'<rect x="784" y="195" width="290" height="270" rx="24" fill="white" stroke="#0b7a5b" stroke-width="5"/><circle cx="875" cy="287" r="40" fill="#9ecdb8"/><path d="M818 380q0-80 114 0" fill="#0b7a5b"/><path d="M956 274h77m-77 38h63m-63 38h49" stroke="#a8cabc" stroke-width="12"/><circle cx="1040" cy="443" r="51" fill="#0b7a5b"/><path d="m1017 443 16 17 30-36" fill="none" stroke="white" stroke-width="9"/>',
export:'<circle cx="931" cy="329" r="129" fill="white" stroke="#0b7a5b" stroke-width="5"/><ellipse cx="931" cy="329" rx="65" ry="129" fill="none" stroke="#b6d8c7" stroke-width="5"/><path d="M804 329h254M825 267h210m-210 124h210" stroke="#b6d8c7" stroke-width="5"/><path d="M833 432h198m-43-34 43 34-43 34" fill="none" stroke="#0b7a5b" stroke-width="13"/>'};
const cdir=path.join(root,'assets/blog/plan-2027');fs.mkdirSync(cdir,{recursive:true});
for(const a of articles){fs.writeFileSync(path.join(cdir,a.slug+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675"><defs><linearGradient id="bg"><stop stop-color="#f4faf6"/><stop offset="1" stop-color="#e0f0e7"/></linearGradient><pattern id="grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0v36" fill="none" stroke="#0b7a5b" stroke-opacity=".035"/></pattern></defs><rect width="1200" height="675" fill="url(#bg)"/><rect width="1200" height="675" fill="url(#grid)"/><circle cx="1120" cy="90" r="280" fill="#b8ddca" opacity=".22"/><g font-family="Arial,sans-serif"><rect x="64" y="54" width="157" height="42" rx="21" fill="#0b7a5b"/><text x="88" y="83" font-size="24" font-weight="700" fill="white" letter-spacing="2">YATOGO</text><text x="66" y="153" fill="#0b7a5b" font-size="16" letter-spacing="2">БИЗНЕС В УЗБЕКИСТАНЕ · 2027</text>${a.coverLines.ru.map((x,i)=>`<text x="64" y="${257+i*76}" fill="#164b3c" font-size="59" font-weight="700" letter-spacing="-1">${x}</text>`).join('')}<path d="M66 498h90" stroke="#0b7a5b" stroke-width="5"/><text x="64" y="548" font-size="21" fill="#517361">Понятный план для предпринимателя</text><text x="64" y="615" font-size="15" fill="#6c8c7b" letter-spacing="1.5">ПРАКТИКА · ДОКУМЕНТЫ · РЕШЕНИЯ</text>${icons[a.icon]}</g></svg>`)}
console.log('pages',out.pages.length,'sitemap +',add.split('\n').length-1);
