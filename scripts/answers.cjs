const rows=require('fs').readFileSync(__dirname+'/answers.txt','utf8').trim().split(/\r?\n/)
const answers=new Map()
while(rows.length){
 const [id,source]=rows.shift().split('|')
 answers.set(+id,{source,text:rows.splice(0,5).map(t=>t.split('|'))})
}
module.exports=(box,i,l,urls)=>{
 function item(j,fold){
 const {source,text}=answers.get(j),[q,a]=text[l]
 if(!q||!a)throw Error(j)
 const ref=source==='$'?'<a href="'+urls[17]+'">YATOGO</a>':source?'<a href="https://my.gov.uz/ru/'+(source==='pin'?'page/pini-foreign-persons':'service/'+source)+'">my.gov.uz (RU)</a>':''
 const more=fold?'<a href="'+urls[j]+'">'+['Подробнее','Read more','Batafsil','Devamı','查看详情'][l]+' →</a>':''
 const body='<p>'+a+'</p>'+(ref||more?'<small>'+more+(ref&&more?' · ':'')+ref+'</small>':'')
 return fold?'<details style="border-top:1px solid #badace;padding:14px 0"><summary style="cursor:pointer;font-weight:600">'+q+'</summary>'+body+'</details>':'<strong>'+q+'</strong>'+body
 }
 if(i===3)return box.replace('</p><div>','</p>'+Array.from(answers.keys(),j=>item(j,true)).join('')+'<div>')
 return answers.has(i)?box.replace(/<strong>.*?<\/p>/,()=>item(i,false).replace('</small>','</small><br><br>')):box
}
