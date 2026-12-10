'use strict';
const fs=require('fs'),path=require('path'),{esc,norm}=require('./localization.cjs');
const articles={...require('../rebuild-content/international-articles.json'),...require('../rebuild-content/international-ip.cjs')};
const origin='https://yatogo.ru',modified='2026-12-10';
const labels={
 en:{home:'Home',blog:'Guides',topic:'Business in Uzbekistan',answer:'Quick answer',published:'Published',updated:'International edition updated',by:'YATOGO editorial team',contents:'In this guide',faq:'Frequently asked questions',sources:'Official sources',related:'Services for your next step',caption:'YATOGO editorial illustration',note:'General guidance. Check the requirements for your documents, activity and chosen bank before applying.',services:['Company registration','Remote company registration','Sole proprietor registration','Registered business address','Accounting services'],sourceNames:['Business registration rules — Resolution No. 66 (Russian text)','PINFL for foreign nationals — public services portal','Company registration — public services portal']},
 tr:{home:'Ana sayfa',blog:'Rehberler',topic:'Özbekistan’da iş kurmak',answer:'Kısa yanıt',published:'İlk yayın',updated:'Uluslararası sürüm güncellendi',by:'YATOGO editör ekibi',contents:'Bu rehberde',faq:'Sık sorulan sorular',sources:'Resmî kaynaklar',related:'Sonraki adımınız için hizmetler',caption:'YATOGO editöryal illüstrasyon',note:'Genel bilgilendirmedir. Başvurmadan önce belgelerinize, faaliyetinize ve seçtiğiniz bankaya ilişkin koşulları kontrol edin.',services:['Şirket kuruluşu','Uzaktan şirket kuruluşu','Şahıs işletmesi kaydı','Şirketin yasal adresi','Muhasebe hizmetleri'],sourceNames:['İşletme kaydı kuralları — 66 sayılı karar (Rusça metin)','Yabancılar için PINFL — kamu hizmetleri portalı','İşletme kaydı — kamu hizmetleri portalı']},
 zh:{home:'首页',blog:'实用指南',topic:'在乌兹别克斯坦开展业务',answer:'简要回答',published:'首次发布',updated:'国际版更新',by:'YATOGO 编辑团队',contents:'本文目录',faq:'常见问题',sources:'官方资料',related:'下一步所需服务',caption:'YATOGO 编辑插画',note:'本文为一般性说明。提交申请前，请核实具体文件、经营活动及所选银行的现行要求。',services:['公司注册','远程注册公司','个体经营者登记','公司注册地址','会计与税务服务'],sourceNames:['经营主体登记规定——第66号决议（俄文文本）','外国公民个人识别码——公共服务平台','经营主体登记——公共服务平台']}
};
function imagePath(slug,lang,ext='png'){return `/assets/blog/editorial-refresh/international/${slug}-${lang}.${ext}`}
function dictionary(lang,root){let result={};if(!labels[lang])return result;for(const [slug,a] of Object.entries(articles)){const original=fs.readFileSync(path.join(root,'blog',slug,'index.html'),'utf8');result[a.sourceTitle]=a[lang].title;const description=original.match(/<meta name="description" content="([^"]+)"/);if(description)result[norm(description[1])]=a[lang].description;}return result;}
function apply(html,route,lang){
 if(!labels[lang])return html;
 // Cards, social metadata and article covers use one localised asset per article.
 for(const [slug,a] of Object.entries(articles)){
  html=html.replaceAll(`/assets/blog/editorial-refresh/${slug}.png`,imagePath(slug,lang));
  html=html.replace(/<img\b[^>]+>/g,tag=>tag.includes(imagePath(slug,lang))?tag.replace(/alt="[^"]*"/,'alt="'+esc(a[lang].alt)+'"'):tag);
  // The blog's client-side filter uses a separate lower-case search attribute.
  html=html.replace(/<article\b[\s\S]*?<\/article>/g,card=>card.includes('data-search=')&&card.includes('/blog/'+slug+'/')?card.replace(/data-search="[^"]*"/,'data-search="'+esc(a[lang].title+' '+a[lang].description)+'"'):card);
 }
 const entry=Object.entries(articles).find(([slug])=>route===`/blog/${slug}/`);if(!entry)return html;
 const [slug,a]=entry,c=a[lang],l=labels[lang],url=origin+'/'+lang+route,link=(href,text)=>`<a href="/${lang}${href}">${esc(text)}</a>`;
 const cover=imagePath(slug,lang),sections=c.sections.map(([id,title,...paragraphs])=>`<h2 id="${id}">${esc(title)}</h2>${paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}`).join('');
 const serviceSlugs=['registratsiya-ooo','ooo-udalenno','registratsiya-ip','yuridicheskiy-adres','buhgalterskoe-soprovozhdenie'];
 const selected=slug==='otkryt-ooo-v-uzbekistane'?[0,1,3,4]:[2,0,4];
 const sourceUrls=['https://lex.uz/docs/3111342','https://my.gov.uz/ru/static/jshshir-for-foreigners','https://my.gov.uz/en/service/57'];
 const main=`<main id="main" class="blog-shell"><nav class="breadcrumbs" aria-label="${esc(l.contents)}">${link('/',l.home)}<span aria-hidden="true">→</span>${link('/blog/',l.blog)}</nav><header class="blog-hero"><p class="eyebrow">${esc(l.topic)}</p><h1>${esc(c.title)}</h1><p class="blog-lead">${esc(c.lead)}</p><div class="blog-meta"><span>${esc(l.published)}: <time datetime="${a.published}">${a.published}</time></span><span>${esc(l.by)}</span><span>${esc(l.updated)}: <time datetime="${modified}">${modified}</time></span></div></header><figure class="q-article-cover"><img src="${cover}" alt="${esc(c.alt)}" width="1200" height="675" fetchpriority="high"><figcaption>${esc(l.caption)}</figcaption></figure><div class="article-grid"><article class="article" id="article" lang="${lang==='zh'?'zh-Hans':lang}"><div class="quick-answer"><strong>${esc(l.answer)}</strong>${esc(c.answer)}</div>${sections}<section><h2 id="next-step">${esc(l.related)}</h2><ul>${selected.map(i=>`<li>${link('/services/'+serviceSlugs[i]+'/',l.services[i])}</li>`).join('')}</ul></section><section class="faq"><h2 id="faq">${esc(l.faq)}</h2>${c.faq.map(([q,r])=>`<details><summary>${esc(q)}</summary><p>${esc(r)}</p></details>`).join('')}</section><section class="sources"><h2 id="sources">${esc(l.sources)}</h2><ul>${sourceUrls.map((u,i)=>`<li><a href="${u}" rel="noopener" target="_blank">${esc(l.sourceNames[i])}</a></li>`).join('')}</ul></section><p class="article-note">${esc(l.note)}</p></article><aside class="toc" aria-label="${esc(l.contents)}"><strong>${esc(l.contents)}</strong>${c.sections.map(([id,title])=>`<a href="#${id}">${esc(title)}</a>`).join('')}<a href="#faq">${esc(l.faq)}</a><a href="#sources">${esc(l.sources)}</a></aside></div></main>`;
 html=html.replace(/<main\b[\s\S]*?<\/main>/,main).replace(/<title>[\s\S]*?<\/title>/,`<title>${esc(c.title)} | YATOGO</title>`);
 html=html.replace(/<meta\b[^>]+>/g,tag=>{
  if(/(?:name="description"|property="og:description"|name="twitter:description")/.test(tag))return tag.replace(/content="[^"]*"/,'content="'+esc(c.description)+'"');
  if(/(?:property="og:title"|name="twitter:title")/.test(tag))return tag.replace(/content="[^"]*"/,'content="'+esc(c.title)+' | YATOGO"');
  if(/(?:property="og:image"|name="twitter:image")/.test(tag))return tag.replace(/content="[^"]*"/,'content="'+origin+cover+'"');
  return tag;
 });
 html=html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(_,start,json,end)=>{
  const graph=JSON.parse(json);for(const node of graph['@graph']||[]){
   if(node['@type']==='BlogPosting')Object.assign(node,{'@id':url+'#article',headline:c.title,description:c.description,datePublished:a.published,dateModified:modified,inLanguage:lang==='zh'?'zh-Hans':lang,image:origin+cover,mainEntityOfPage:{'@id':url+'#webpage'}});
   if(node['@type']==='WebPage')Object.assign(node,{'@id':url+'#webpage',url,name:c.title,breadcrumb:{'@id':url+'#breadcrumb'}});
   if(node['@type']==='BreadcrumbList'){node['@id']=url+'#breadcrumb';node.itemListElement=[{name:l.home,item:origin+'/'+lang+'/'},{name:l.blog,item:origin+'/'+lang+'/blog/'},{name:c.title,item:url}].map((x,i)=>({'@type':'ListItem',position:i+1,...x}));}
   if(node['@type']==='FAQPage')node.mainEntity=c.faq.map(([q,r])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:r}}));
  }return start+JSON.stringify(graph).replaceAll('<','\\u003c')+end;
 });return html;
}
module.exports={articles,labels,dictionary,apply,imagePath};
