const fs=require('fs'),path=require('path');const specs=[
['bankovskiy-schet-ooo-v-uzbekistane','Банковский счёт','для ООО','БАНК И КОМПЛАЕНС','Документы, директор и проверка банка','Банковское здание, карточка компании и документы для проверки','bank'],
['nalogi-ooo-v-uzbekistane','Налоги','для ООО','УЧЁТ И НАЛОГИ','Режим, операции и отчётность','Бухгалтерская книга, калькулятор и символ процента','tax'],
['pinfl-v-uzbekistane-dlya-inostranca','ПИНФЛ','для иностранца','ЛИЧНЫЕ ДОКУМЕНТЫ','От исходных данных до получения номера','Идентификационная карточка и стилизованный отпечаток пальца','identity'],
['ip-v-uzbekistane-udalenno','ИП удалённо?','Проверяем условия','ФОРМАТ УЧАСТИЯ','Где потребуется личное присутствие','Экран видеосвязи, фигура предпринимателя и отметка места встречи','presence'],
['otkryt-ip-v-uzbekistane','Открытие ИП','в Узбекистане','СТАРТ ПРЕДПРИНИМАТЕЛЯ','Деятельность, документы и личное участие','Предприниматель, рабочий портфель и регистрационная карточка','sole'],
['dokumenty-dlya-ooo-v-uzbekistane','Документы','для открытия ООО','ПОДГОТОВКА К РЕГИСТРАЦИИ','Учредитель, перевод и полномочия','Открытая папка с разными документами, переводом и карточкой учредителя','folder'],
['stoimost-otkrytiya-ooo-v-uzbekistane','Стоимость','открытия ООО','ПЛАНИРУЕМ РАСХОДЫ','Разовые работы и дальнейшее обслуживание','Три самостоятельные группы расходов и стопки монет','cost'],
['ooo-v-uzbekistane-udalenno','ООО удалённо','Как устроен запуск','ДИСТАНЦИОННЫЙ ФОРМАТ','Учредитель, представитель и директор','Ноутбук и компания, соединённые маршрутом дистанционного запуска','remote'],
['otkryt-ooo-v-uzbekistane','Открытие ООО','Шаг за шагом','РЕГИСТРАЦИЯ КОМПАНИИ','От подготовки до первых действий','Здание компании на основании из регистрационных документов и маршрут этапов','company'],
['registratsiya-kompanii-po-doverennosti','ООО','по доверенности','ДОКУМЕНТЫ И ПОЛНОМОЧИЯ','Представитель и согласованный маршрут','Доверенность, ручка и две карточки участников с соединением полномочий','proxy'],
['posle-registratsii-ooo-v-uzbekistane','После регистрации','Что делать дальше','ПОДГОТОВКА К РАБОТЕ','Банк, доступы, учёт и первая сделка','Четыре связанных этапа запуска: банк, электронный доступ, учёт и договор','launch']
].map(([slug,line1,line2,kicker,sub,alt,scene])=>({slug,lines:[line1,line2],kicker,sub,alt,scene}));
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function decorate(html,slug){const s=specs.find(x=>x.slug===slug);if(!s)return html;const image='/assets/blog/editorial-refresh/'+slug+'.png',absolute='https://yatogo.ru'+image;html=html.replace(/(<meta (?:property|name)="(?:og:image|twitter:image)" content=")[^"]+/g,'$1'+absolute).replaceAll('https://yatogo.ru/assets/og-cover.png',absolute);let figure=`<figure class="q-article-cover"><img src="${image}" alt="${esc(s.alt)}" width="1200" height="675" fetchpriority="high"><figcaption>Редакционная иллюстрация YATOGO</figcaption></figure>`;if(!html.includes('class="q-article-cover"'))html=html.replace(/(<header class="blog-hero">[\s\S]*?<\/header>)/,'$1'+figure);return html}
module.exports={specs,decorate};
