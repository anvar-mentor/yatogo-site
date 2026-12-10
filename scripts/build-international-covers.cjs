'use strict';
const fs=require('fs'),path=require('path'),{ROOT,esc}=require('./localization.cjs'),{articles,imagePath}=require('./international-copy.cjs');
function build(){let count=0;for(const [slug,article]of Object.entries(articles))for(const lang of ['en','tr','zh']){
 const source=path.join(ROOT,'assets/blog/editorial-refresh',slug+'.svg');let n=0;
 let svg=fs.readFileSync(source,'utf8').replace(/<text\b([^>]*)>([\s\S]*?)<\/text>/g,(all,attrs,text)=>{
  if(text==='YATOGO')return all;const value=article[lang].cover[n++];if(value===undefined)throw Error('Unexpected cover text: '+source);
  if(/font-size="56"/.test(attrs))attrs=attrs.replace('font-size="56"','font-size="'+(lang==='zh'?40:46)+'"').replace('letter-spacing="-1.4"','letter-spacing="-0.5"');
  if(n===1||n===5)attrs=attrs.replace(/letter-spacing="[^"]+"/,'letter-spacing="0.7"');
  return '<text'+attrs+'>'+esc(value)+'</text>';
 });if(n!==5)throw Error('Incomplete cover: '+source);
 svg=svg.replace('Arial,sans-serif','Arial,Microsoft YaHei,sans-serif');const file=path.join(ROOT,imagePath(slug,lang,'svg').slice(1));fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,svg);count++;
 }console.log('International SVG covers: '+count)}
if(require.main===module)build();module.exports={build};
