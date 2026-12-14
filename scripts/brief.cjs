const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..')
const pages=require('../rebuild-content/routes-brief.json')
const rows={}
for(const line of fs.readFileSync(path.join(__dirname,'brief.txt'),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/)){
const [key,...copy]=line.split('|'),[i,...links]=key.split(' ').map(Number)
if(copy.length!==5)throw Error(key)
rows[i]={links,copy}
}
for(const [i,j,...links] of [[24,15,15,26],[33,16,16,23],[36,9,9,4],[37,12,12,46],[39,5,5,43],[41,5,5,39],[42,17,17,4],[44,6,6,49],[46,12,12,44],[47,29,29,10],[48,11,11,34]])rows[i]={links,copy:rows[j].copy}
const css='<style id="yb-style">.yb{box-sizing:border-box;max-width:1140px;margin:24px auto;padding:clamp(18px,3vw,34px);background:#edf6f2;border-left:4px solid #087956;border-radius:12px;color:#16382e;overflow-wrap:anywhere}.yb strong{font-size:1.2rem}.yb p{font-size:1rem;line-height:1.6;margin:10px 0 16px}.yb div{display:flex;flex-wrap:wrap;gap:10px}.yb div a{display:block;max-width:100%;box-sizing:border-box;background:white;color:#005d46;border:1px solid #badace;border-radius:10px;padding:10px 14px;font-size:15px;line-height:1.4;text-decoration:underline;text-underline-offset:3px}.yb div a:hover{background:#d5eee4}@media(max-width:600px){.yb{margin:16px 10px}.yb div a{width:100%}}</style>'
for(const [l,lang] of ['ru','en','uz','tr','zh'].entries()){
const urls=pages.map(r=>(l?'/'+lang:'')+r),files=urls.map(u=>path.join(root,u,'index.html')),src=files.map(f=>fs.readFileSync(f,'utf8'))
const labels=src.map(s=>s.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim())
for(let i=1;i<pages.length;i++){
let s=src[i].replace(/<style id="yb-style">.*?<\/style>/g,'').replace(/<div class="yb">.*?<!--yb-end-->/g,'')
const {copy,links}=rows[i]
const title=(i===2?['Как открыть компанию в Узбекистане','How to start a company in Uzbekistan','O‘zbekistonda kompaniya ochish','Özbekistan’da şirket kurmak','如何在乌兹别克斯坦开公司']:i>=4&&i<=16?['Что уточнить до расчёта','Before requesting a quote','Narxni so‘rashdan oldin','Teklif istemeden önce','询价前请确认']:['На практике','In practice','Amalda','Uygulamada','实用建议'])[l]
let box='<div class="yb"><strong>'+title+'</strong><p>'+copy[l].replace(/^Как открыть компанию в Узбекистане\? |^How do you start a company in Uzbekistan\? |^如何在乌兹别克斯坦开公司？/,'')+'</p><div>'+links.map(j=>'<a href="'+urls[j]+'">'+labels[j]+'</a>').join('')+'</div></div><!--yb-end-->'
box=require('./answers.cjs')(box,i,l,urls)
if(i>=23)s=s.replace(/<div class="(?:article-grid|news-article-layout)">/,m=>box+m)
else if(i===2||i===3||i===21||i===22)s=s.replace('</section>','</section>'+box)
else if(s.includes('<section class="r-contact"'))s=s.replace('<section class="r-contact"',box+'<section class="r-contact"')
else s=s.replace('</main>',box+'</main>')
if(!s.includes('<!--yb-end-->'))throw Error(urls[i])
s=s.replace('</head>',css+'</head>')
const meta=s.match(/<meta name="description" content="([^"]*)"/)
const override=lang==='uz'?({39:'O‘zbekistonda MChJni ishonchnoma orqali ochish uchun vakilga qanday vakolatlar berish va bank bilan nimalarni kelishish kerak?',48:'Chet ellik ta’sischi O‘zbekistonda MChJ uchun bank hisobvarag‘ini ochishga qanday tayyorlanadi? Hujjatlar va direktor ishtiroki.',49:'O‘zbekistonda MChJ va YTTni solishtiring. Faoliyat turi, mulkdorlar va xodimlar soniga qarab biznes shaklini qanday tanlash mumkin?',53:'Yangi Toshkentda investorlar uchun e’lon qilingan imkoniyatlar va ofis tanlashda tekshiriladigan ijara shartlari.'})[i]:lang==='zh'&&i===22?'乌兹别克斯坦商业新闻与政策更新，关注企业注册、投资项目和经营环境的变化。':null
if(lang==='uz'&&i===53)s=s.replace(/<h1[^>]*>.*?<\/h1>/,'<h1>Yangi Toshkentda biznes uchun qanday imkoniyatlar e’lon qilindi?</h1>')
if(meta&&(override||meta[1].length>160)){
const h=labels[i],t=copy[l],v=override||[h+'. '+t,h.split(/[:：]/)[0]+'. '+t,t,h].find(x=>x.length<=160&&x.length>=25)
if(v)s=s.replace(/<meta [^>]*>/g,m=>m.replace(meta[1],()=>v.replace(/\.\./g,'.').replace(/\. /g,l===4?'。':'. ')))
}
fs.writeFileSync(files[i],s)
if(i===2)fs.writeFileSync(path.join(root,'seo',lang+'.html'),s)
}
}
