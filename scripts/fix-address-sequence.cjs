const fs=require('fs'),path=require('path'),file=path.resolve(__dirname,'../rebuild-content/services.cjs'),services=require(file);
const replacements={
'registratsiya-ooo':['Согласуем документы, стоимость и личное участие','Согласуем юридический адрес, документы, стоимость и личное участие'],
'ooo-udalenno':['Согласуем директора и полномочия представителя','До регистрации согласуем юридический адрес, директора и полномочия представителя'],
'dochernyaya-kompaniya':['Согласуем документы и регистрационные действия','Согласуем юридический адрес, документы и регистрационные действия']};
for(let s of services){if(replacements[s.slug])s.steps=s.steps.map(x=>x===replacements[s.slug][0]?replacements[s.slug][1]:x);if(s.slug==='yuridicheskiy-adres'){s.tag='До регистрации и в ходе работы';s.intro='Согласуем юридический адрес до подачи документов на регистрацию компании. Для действующей компании обсуждаем смену или продление обслуживания адреса.';s.result='Согласованный до регистрации юридический адрес с понятными условиями предоставления, сроком использования и дальнейшим обслуживанием.'}}
fs.writeFileSync(file,'module.exports = '+JSON.stringify(services,null,2)+';\n');
