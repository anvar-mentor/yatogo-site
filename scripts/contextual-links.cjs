'use strict';
const rules=require('../rebuild-content/contextual-links.json'),{esc}=require('./localization.cjs');
const languages=['ru','en','tr','zh'];
function strip(html){return html.replace(/<a\b[^>]*\bdata-g03-link="[^"]+"[^>]*>([\s\S]*?)<\/a>/g,'$1');}
function apply(html,route,lang){if(!languages.includes(lang))return html;const match=route.match(/^\/blog\/([^/]+)\/$/),slug=match?.[1],rule=rules[slug];if(!rule)return html;
 const prefix=lang==='ru'?'':'/'+lang,target=prefix+rule.target,choice=rule.anchors[lang];let seen=false;
 html=html.replace(/<article\b[\s\S]*?<\/article>/,article=>{
  seen=true;article=strip(article);
  // G01 already supplies relevant service links in nine international guides.
  // Preserve those instead of adding a second link to the same destination.
  const existing=[...article.matchAll(/<a\b[^>]*href="([^"]+)"/g)].some(m=>m[1]===target);
  if(existing)return article;
  if(!choice)throw Error('Expected existing article-to-service link missing: '+lang+route);
  let index=-1,inserted=0;
  article=article.replace(/<p\b[^>]*>[\s\S]*?<\/p>/g,p=>{index++;if(index!==choice.paragraph)return p;
   if(/<a\b/i.test(p)||!p.includes(choice.phrase)||p.split(choice.phrase).length!==2)throw Error('Review changed contextual-link paragraph: '+lang+route);
   inserted++;return p.replace(choice.phrase,`<a data-g03-link="${slug}-${lang}" href="${target}" title="${esc(rule.label[lang])}">${choice.phrase}</a>`);
  });if(inserted!==1)throw Error('Contextual link not placed: '+lang+route);return article;
 });if(!seen)throw Error('Article element missing: '+lang+route);return html;
}
module.exports={rules,languages,strip,apply};
