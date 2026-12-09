'use strict';
const fs=require('fs'),path=require('path');
const {chromium}=require('C:/Users/User/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const a=require('../content/december-2026/index.cjs'),out=path.resolve(__dirname,'../../review');
const f=path.join(out,'index.html');fs.writeFileSync(f,fs.readFileSync(f,'utf8').replace(/\.\.\/site\/blog\/([^"/]+)\/index\.html/g,(_,slug)=>'http://127.0.0.1:8765/blog/'+slug+'/'));
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 try{
 const p=await b.newPage({viewport:{width:1440,height:1000}});await p.route('**/*',r=>new URL(r.request().url()).hostname==='127.0.0.1'?r.continue():r.fulfill({status:200,body:''}));
 await p.goto('http://127.0.0.1:8765/blog/'+a[2].slug+'/');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(out,'desktop-example.png'),fullPage:false,style:'.skip-link{visibility:hidden!important}'});
 await p.setViewportSize({width:390,height:900});await p.goto('http://127.0.0.1:8765/blog/'+a[0].slug+'/');await p.evaluate(()=>document.fonts.ready);const body=p.locator('.article');await body.screenshot({path:path.join(out,'body-1-390.png'),style:'.blog-header{position:static!important}.skip-link{visibility:hidden!important}'});
 await p.locator('.editorial-table').first().scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,-150));await p.screenshot({path:path.join(out,'mobile-example.png'),style:'.skip-link{visibility:hidden!important}'});
 const q=JSON.parse(fs.readFileSync(path.join(out,'checks.json')));console.log(JSON.stringify({screens:q.length,articles:new Set(q.map(x=>x.slug)).size,overflows:q.filter(x=>x.overflow).length,errors:q.reduce((s,x)=>s+x.errors.length,0)}));
 fs.writeFileSync(path.resolve(out,'../manifest.json'),JSON.stringify(a.map(x=>({title:x.title,slug:x.slug,topicPeriod:x.period,draftPrepared:x.published,keywords:x.keywords,sources:x.sources})),null,2));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
