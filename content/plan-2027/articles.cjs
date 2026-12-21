'use strict';
// Статьи «на опережение» под 2027 год. Опубликованы 21–22.12.2026. RU + EN.
// Каждая секция: [id, заголовок, HTML]. Ссылки на страницы сайта — без языкового префикса, генератор добавит /en/.
const ext=(href,text)=>`<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const SRC={
  ifc:'https://norma.uz/publish/doc/text216901_enterprise_uzbekistan_poluchit_osobyy_pravovoy_rejim_dlya_razvitiya_cifrovyh_tehnologiy',
  up243:'https://www.norma.uz/novoe_v_zakonodatelstve/krupnye_gradostroitelnye_proekty_poluchat_dopolnitelnye_lgoty',
  up243b:'https://www.spot.uz/ru/2026/11/12/benefits-new-tashkent',
  visa:'https://www.spot.uz/ru/2025/04/19/residence-pay/',
  kzMemo:'https://www.gov.kz/org/mfa-tashkent/press/article/details/199337?lang=ru',
  ecom:'https://lex.uz/ru/docs/8413588',
  mygov:'https://my.gov.uz/',
  stat:'https://stat.uz/'
};
const PRICE_RU='<div class="editorial-table" tabindex="0" role="region" aria-label="Пакеты YATOGO"><table><thead><tr><th scope="col">Пакет YATOGO</th><th scope="col">Цена</th><th scope="col">Срок</th></tr></thead><tbody><tr><td>Classic</td><td>650 $ (госпошлины отдельно)</td><td>от 3 рабочих дней</td></tr><tr><td>Business</td><td>900 $</td><td>от 2 рабочих дней</td></tr><tr><td>Premium</td><td>1 150 $ (госпошлины за регистрацию включены)</td><td>от 2 рабочих дней</td></tr><tr><td>Удалённая регистрация по доверенности</td><td>1 400 $</td><td>от 3 рабочих дней</td></tr></tbody></table></div><p>Юридический адрес — 48 $ в месяц, бухгалтерское сопровождение — от 84 $ в месяц.</p>';
const PRICE_EN='<div class="editorial-table" tabindex="0" role="region" aria-label="YATOGO packages"><table><thead><tr><th scope="col">YATOGO package</th><th scope="col">Price</th><th scope="col">Timeline</th></tr></thead><tbody><tr><td>Classic</td><td>$650 (state fees extra)</td><td>from 3 working days</td></tr><tr><td>Business</td><td>$900</td><td>from 2 working days</td></tr><tr><td>Premium</td><td>$1,150 (registration state fees included)</td><td>from 2 working days</td></tr><tr><td>Remote registration by power of attorney</td><td>$1,400</td><td>from 3 working days</td></tr></tbody></table></div><p>Legal address: $48 per month. Accounting: from $84 per month.</p>';

module.exports=[
{
slug:'biznes-v-uzbekistane-2027',icon:'calendar',published:'2026-12-21',
coverLines:{ru:['Бизнес','в Узбекистане','в 2027 году']},
ru:{
 seoTitle:'Бизнес в Узбекистане в 2027 году: что меняется для иностранцев | YATOGO',
 title:'Бизнес в Узбекистане в 2027 году: что меняется для иностранных предпринимателей',
 short:'Бизнес в 2027 году',
 description:'Что ждёт иностранный бизнес в Узбекистане в 2027 году: Enterprise Uzbekistan, льготы Нового Ташкента, ВНЖ за инвестиции, налоги и новые правила e-commerce.',
 eyebrow:'Обзор · 2027 год',
 lead:'Собрали в одном месте решения 2026 года, которые начнут работать или станут заметны в 2027-м: новые правовые режимы, налоговые льготы для крупных проектов, вид на жительство за инвестиции и обновлённые правила для онлайн-торговли.',
 quick:'Главные события для иностранного бизнеса в 2027 году: с 21 января начинает работать правовой режим Enterprise Uzbekistan, для крупных проектов в Новом Ташкенте действуют льготы по указу УП-243, ВНЖ на 5 лет доступен за инвестиционный взнос, а основные налоговые ставки по законопроекту на 2027 год сохраняются. Обычное ООО по-прежнему регистрируется за несколько рабочих дней.',
 yb:'Начните с формы бизнеса: большинству иностранных предпринимателей подходит обычное ООО, а особые режимы нужны крупным и технологическим проектам.',
 visual:['Режим','Льготы','ВНЖ','Налоги'],
 facts:[['Enterprise Uzbekistan','С 21 января 2027'],['Льготы Нового Ташкента','Проекты от 50 млн $'],['ВНЖ за инвестиции','На 5 лет']],
 sections:[
  ['why','Почему 2027 год важен для иностранного бизнеса','<p>В 2026 году Узбекистан принял несколько документов, рассчитанных на иностранных инвесторов и предпринимателей. Часть из них уже действует, часть вступает в силу в начале 2027 года. Для владельца бизнеса это означает больше вариантов: от обычного ООО с понятными налогами до особых режимов для технологических и крупных строительных проектов.</p>'],
  ['enterprise','Enterprise Uzbekistan — особый режим с 2027 года','<p>Конституционный закон № ЗРУ-1169 «О Международном центре цифровых технологий» подписан 19 августа 2026 года и вступает в силу через пять месяцев — в январе 2027 года. Он создаёт режим Enterprise Uzbekistan с элементами английского права, собственными правилами для корпоративных, трудовых и налоговых вопросов и защитой активов инвесторов. Режим рассчитан до 2100 года.</p><p>Подробно — в статье <a href="/blog/enterprise-uzbekistan-2027/">Enterprise Uzbekistan: особый правовой режим с 2027 года</a>.</p>'],
  ['tashkent','Льготы для крупных проектов в Новом Ташкенте','<p>Указ № УП-243 от 10 ноября 2026 года действует с 11 ноября. Для градостроительных проектов от 50 млн $ без бюджетных средств предусмотрено освобождение от налога на имущество и земельного налога на 20 лет и освобождение реинвестированных дивидендов до 1 января 2040 года.</p><p>Подробно — в статье <a href="/blog/novyy-tashkent-lgoty-investoram/">Льготы для инвесторов в Новом Ташкенте</a>.</p>'],
  ['visa','ВНЖ за инвестиции','<p>С 1 июня 2025 года иностранец может получить вид на жительство на 5 лет в упрощённом порядке, внеся 200 000 $; за каждого члена семьи — ещё 100 000 $. Для предпринимателя это способ спокойно жить в стране и управлять своей компанией.</p><p>Подробно — в статье <a href="/blog/vnzh-za-investicii-uzbekistan/">ВНЖ в Узбекистане за инвестиции</a>.</p>'],
  ['taxes','Налоги в 2027 году','<p>Законопроект об изменениях в Налоговый кодекс на 2027 год рассматривается в парламенте. По проекту основные ставки сохраняются: НДС — 12%, налог на прибыль — 15%, налог с оборота — 4%. Окончательную редакцию мы проверим после подписания закона. Пока ставки не меняются, малому бизнесу проще планировать расходы на 2027 год.</p><p>Подробно — в статье <a href="/blog/nalogi-biznesa-uzbekistan-2027-plany/">Налоги для бизнеса в 2027 году</a>.</p>'],
  ['ecommerce','Новые правила для онлайн-торговли','<p>С 12 декабря 2026 года действует закон № ЗРУ-1173 об электронной коммерции. Если вы планируете продавать через сайт или маркетплейсы, проверьте требования к информации о продавце и договору с покупателем. Подробно — в статье <a href="/blog/elektronnaya-torgovlya-izmeneniya-dekabr-2026/">Электронная торговля: изменения декабря 2026 года</a>.</p>'],
  ['start','С чего начать в 2027 году','<ol class="steps"><li>Определить, что вы будете делать в Узбекистане и кто ваши клиенты.</li><li>Выбрать форму: ООО, ИП или особый режим.</li><li>Посчитать налоги для выбранного режима.</li><li>Подготовить документы учредителя и доверенность.</li><li>Зарегистрировать компанию и открыть счёт.</li></ol><p>Для большинства иностранных предпринимателей лучший старт — обычное ООО. Регистрация в YATOGO стоит от 650 $ и занимает от 2–3 рабочих дней. Посмотрите <a href="/prices/">все цены</a> или <a href="/blog/otkryt-ooo-v-uzbekistane/">пошаговый порядок открытия ООО</a>.</p>']
 ],
 faq:[
  ['Можно ли иностранцу открыть бизнес в Узбекистане в 2027 году?','Да. Иностранный гражданин может быть учредителем и директором ООО. Регистрацию можно пройти по доверенности, не приезжая на каждый этап.'],
  ['Изменятся ли налоги в 2027 году?','По законопроекту основные ставки сохраняются: НДС 12%, налог на прибыль 15%, налог с оборота 4%. Итог станет ясен после подписания закона.'],
  ['Что такое Enterprise Uzbekistan?','Особый правовой режим по закону № ЗРУ-1169 с элементами английского права и защитой активов инвесторов. Закон вступает в силу в январе 2027 года.'],
  ['Сколько стоит открыть ООО?','В YATOGO — от 650 $ за пакет Classic. Срок — от 2–3 рабочих дней в зависимости от пакета.']
 ],
 sources:[[SRC.ifc,'Закон № ЗРУ-1169 «О Международном центре цифровых технологий» — norma.uz'],[SRC.up243,'Указ № УП-243 от 10.11.2026 — norma.uz'],[SRC.visa,'ВНЖ за инвестиции с 1 июня 2025 года — spot.uz'],[SRC.ecom,'Закон № ЗРУ-1173 об электронной коммерции — lex.uz']],
 related:[['/blog/enterprise-uzbekistan-2027/','Enterprise Uzbekistan'],['/blog/novyy-tashkent-lgoty-investoram/','Льготы Нового Ташкента'],['/blog/vnzh-za-investicii-uzbekistan/','ВНЖ за инвестиции']],
 ybLinks:[['/blog/otkryt-ooo-v-uzbekistane/','Как открыть ООО в Узбекистане'],['/prices/','Стоимость услуг YATOGO']]
},
en:{
 seoTitle:'Doing Business in Uzbekistan in 2027: What Changes for Foreigners | YATOGO',
 title:'Doing Business in Uzbekistan in 2027: What Changes for Foreign Entrepreneurs',
 short:'Business in 2027',
 description:'What foreign businesses can expect in Uzbekistan in 2027: Enterprise Uzbekistan, New Tashkent incentives, residence permits for investment, taxes and new e-commerce rules.',
 eyebrow:'Overview · 2027',
 lead:'We have gathered the 2026 decisions that start working or become noticeable in 2027: new legal regimes, tax incentives for large projects, residence permits for investment and updated rules for online trade.',
 quick:'Key events for foreign business in 2027: the Enterprise Uzbekistan legal regime starts on 21 January, large projects in New Tashkent get incentives under Decree UP-243, a 5-year residence permit is available for an investment contribution, and the 2027 tax bill keeps the main rates. A standard LLC is still registered in a few working days.',
 yb:'Start with the business form: a standard LLC suits most foreign entrepreneurs, while special regimes are for large and technology projects.',
 visual:['Regime','Incentives','Residence','Taxes'],
 facts:[['Enterprise Uzbekistan','From 21 January 2027'],['New Tashkent incentives','Projects from $50M'],['Residence for investment','For 5 years']],
 sections:[
  ['why','Why 2027 matters for foreign business','<p>In 2026 Uzbekistan adopted several acts aimed at foreign investors and entrepreneurs. Some already apply, others take effect in early 2027. For a business owner this means more options: from a standard LLC with clear taxes to special regimes for technology and large construction projects.</p>'],
  ['enterprise','Enterprise Uzbekistan: a special regime from 2027','<p>Constitutional Law No. ZRU-1169 "On the International Center for Digital Technologies" was signed on 19 August 2026 and takes effect five months later, in January 2027. It creates the Enterprise Uzbekistan regime with elements of English law, its own rules for corporate, employment and tax matters, and protection of investor assets. The regime is designed to run until 2100.</p><p>Details: <a href="/blog/enterprise-uzbekistan-2027/">Enterprise Uzbekistan: a special legal regime from 2027</a>.</p>'],
  ['tashkent','Incentives for large projects in New Tashkent','<p>Decree No. UP-243 of 10 November 2026 has applied since 11 November. Urban development projects from $50 million without budget funds get a 20-year exemption from property and land tax, and reinvested dividends are exempt until 1 January 2040.</p><p>Details: <a href="/blog/novyy-tashkent-lgoty-investoram/">Investor incentives in New Tashkent</a>.</p>'],
  ['visa','Residence permit for investment','<p>Since 1 June 2025 a foreigner can obtain a 5-year residence permit under a simplified procedure by paying $200,000, plus $100,000 for each family member. For an entrepreneur it is a way to live in the country and manage their company.</p><p>Details: <a href="/blog/vnzh-za-investicii-uzbekistan/">Uzbekistan residence permit for investment</a>.</p>'],
  ['taxes','Taxes in 2027','<p>The bill amending the Tax Code for 2027 is before parliament. Under the bill the main rates stay the same: VAT 12%, profit tax 15%, turnover tax 4%. We will check the final text once the law is signed. Stable rates make it easier for small businesses to plan 2027 costs.</p><p>Details: <a href="/blog/nalogi-biznesa-uzbekistan-2027-plany/">Business taxes in 2027</a>.</p>'],
  ['ecommerce','New rules for online trade','<p>Law No. ZRU-1173 on e-commerce has applied since 12 December 2026. If you plan to sell through a website or marketplaces, check the requirements for seller information and the contract with the buyer. Details: <a href="/blog/elektronnaya-torgovlya-izmeneniya-dekabr-2026/">E-commerce: December 2026 changes</a>.</p>'],
  ['start','How to start in 2027','<ol class="steps"><li>Define what you will do in Uzbekistan and who your clients are.</li><li>Choose the form: LLC, sole proprietor or a special regime.</li><li>Estimate taxes for the chosen regime.</li><li>Prepare founder documents and a power of attorney.</li><li>Register the company and open a bank account.</li></ol><p>For most foreign entrepreneurs the best start is a standard LLC. Registration with YATOGO costs from $650 and takes from 2–3 working days. See <a href="/prices/">all prices</a> or the <a href="/blog/otkryt-ooo-v-uzbekistane/">step-by-step LLC guide</a>.</p>']
 ],
 faq:[
  ['Can a foreigner start a business in Uzbekistan in 2027?','Yes. A foreign citizen can be a founder and director of an LLC. Registration can be done by power of attorney without travelling for every step.'],
  ['Will taxes change in 2027?','Under the bill the main rates stay the same: VAT 12%, profit tax 15%, turnover tax 4%. The final picture will be clear once the law is signed.'],
  ['What is Enterprise Uzbekistan?','A special legal regime under Law No. ZRU-1169 with elements of English law and protection of investor assets. The law takes effect in January 2027.'],
  ['How much does it cost to open an LLC?','With YATOGO, from $650 for the Classic package. Timeline: from 2–3 working days depending on the package.']
 ],
 sources:[[SRC.ifc,'Law No. ZRU-1169 "On the International Center for Digital Technologies" — norma.uz (in Russian)'],[SRC.up243,'Decree No. UP-243 of 10.11.2026 — norma.uz (in Russian)'],[SRC.visa,'Residence permit for investment from 1 June 2025 — spot.uz (in Russian)'],[SRC.ecom,'Law No. ZRU-1173 on e-commerce — lex.uz']],
 related:[['/blog/enterprise-uzbekistan-2027/','Enterprise Uzbekistan'],['/blog/novyy-tashkent-lgoty-investoram/','New Tashkent incentives'],['/blog/vnzh-za-investicii-uzbekistan/','Residence for investment']],
 ybLinks:[['/blog/otkryt-ooo-v-uzbekistane/','How to open an LLC in Uzbekistan'],['/prices/','YATOGO prices']]
}
},
{
slug:'enterprise-uzbekistan-2027',icon:'it',published:'2026-12-21',
coverLines:{ru:['Enterprise','Uzbekistan','с 2027 года']},
ru:{
 seoTitle:'Enterprise Uzbekistan с 2027 года: особый режим для бизнеса | YATOGO',
 title:'Enterprise Uzbekistan: особый правовой режим для бизнеса с 2027 года',
 short:'Enterprise Uzbekistan',
 description:'Что такое Enterprise Uzbekistan: закон № ЗРУ-1169, вступление в силу в январе 2027 года, английское право, защита активов инвесторов и кому подходит режим.',
 eyebrow:'Особые режимы · 2027 год',
 lead:'В январе 2027 года в Узбекистане начинает работать Enterprise Uzbekistan — международный центр цифровых технологий с собственными правилами для бизнеса. Разбираем, что известно о режиме и кому он может подойти.',
 quick:'Enterprise Uzbekistan создан конституционным законом № ЗРУ-1169 «О Международном центре цифровых технологий». Закон подписан 19 августа 2026 года и вступает в силу через пять месяцев. Режим использует элементы права Англии и Уэльса, защищает активы инвесторов от национализации и конфискации и действует до 2100 года. Порядок входа в режим определяют решения центра.',
 yb:'Если проект не технологический и не крупный, быстрее и дешевле начать с обычного ООО, а переход в особый режим рассмотреть позже.',
 visual:['Закон','Право','Защита','Участие'],
 facts:[['Закон','№ ЗРУ-1169'],['Вступает в силу','Январь 2027'],['Действует до','2100 года']],
 sections:[
  ['what','Что такое Enterprise Uzbekistan','<p>Enterprise Uzbekistan — особый правовой режим для компаний в сфере цифровых технологий и связанных с ними услуг. Его основа — конституционный закон № ЗРУ-1169 «О Международном центре цифровых технологий». Конституционный статус закона означает, что режим защищён сильнее, чем обычные льготы, которые можно изменить постановлением.</p>'],
  ['law','Что установлено законом','<ul><li>Применяются элементы общего права Англии и Уэльса.</li><li>Особые правила охватывают корпоративные и коммерческие отношения, инвестиции, трудовые отношения, защиту данных и интеллектуальной собственности, налоги и таможню.</li><li>Активы инвесторов защищены от национализации, конфискации и заморозки, кроме случаев по закону или решению суда.</li><li>Высший орган — управляющий совет во главе с президентом, текущую работу ведёт администрация центра.</li><li>Режим действует до 2100 года.</li></ul>'],
  ['when','Когда режим заработает','<p>Закон подписан 19 августа 2026 года и вступает в силу через пять месяцев после опубликования — в январе 2027 года. Конкретные условия входа, перечень видов деятельности и налоговые параметры закрепляются решениями центра. Мы обновим статью, когда они будут опубликованы.</p>'],
  ['who','Кому может подойти','<ul><li>IT-компаниям, разработчикам программ и сервисов.</li><li>Компаниям, которым важны английское право и международный арбитраж в договорах с инвесторами.</li><li>Проектам с иностранными сотрудниками и международными клиентами.</li></ul><p>Если вы работаете в IT уже сейчас, сравните режим с резидентством IT Park: оно действует давно и имеет понятный порядок. Подробно — в статье <a href="/blog/it-kompaniya-i-rezidentstvo-it-park/">IT-компания и резидентство IT Park</a>.</p>'],
  ['steps','Как подготовиться','<ol class="steps"><li>Зарегистрировать ООО в Узбекистане — оно понадобится в любом случае.</li><li>Описать деятельность, клиентов и источники дохода.</li><li>Следить за решениями центра о порядке входа.</li><li>Сравнить условия с IT Park и обычным налоговым режимом.</li></ol><p>YATOGO регистрирует ООО от 650 $ за 2–3 рабочих дня и следит за новыми правилами. <a href="/services/registratsiya-ooo/">Регистрация ООО</a>.</p>']
 ],
 faq:[
  ['С какого числа действует Enterprise Uzbekistan?','Закон № ЗРУ-1169 подписан 19 августа 2026 года и вступает в силу через пять месяцев — в январе 2027 года.'],
  ['Можно ли иностранной компании работать в режиме?','Режим создан для привлечения иностранных инвесторов. Порядок входа и требования определяются решениями центра.'],
  ['Чем режим отличается от IT Park?','Enterprise Uzbekistan закреплён конституционным законом и использует элементы английского права. IT Park — действующий режим с понятным порядком получения резидентства.'],
  ['Нужно ли сначала открыть ООО?','Для работы в Узбекистане нужна компания. Регистрация ООО в YATOGO стоит от 650 $.']
 ],
 sources:[[SRC.ifc,'Закон № ЗРУ-1169 «О Международном центре цифровых технологий» — norma.uz']],
 related:[['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году'],['/blog/it-kompaniya-i-rezidentstvo-it-park/','IT-компания и IT Park'],['/blog/nalogi-biznesa-uzbekistan-2027-plany/','Налоги в 2027 году']],
 ybLinks:[['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году'],['/services/it-park/','Резидентство IT Park']]
},
en:{
 seoTitle:'Enterprise Uzbekistan from 2027: A Special Regime for Business | YATOGO',
 title:'Enterprise Uzbekistan: A Special Legal Regime for Business from 2027',
 short:'Enterprise Uzbekistan',
 description:'What Enterprise Uzbekistan is: Law No. ZRU-1169, entry into force in January 2027, English law, protection of investor assets and who the regime suits.',
 eyebrow:'Special regimes · 2027',
 lead:'In January 2027 Uzbekistan launches Enterprise Uzbekistan, an international center for digital technologies with its own business rules. Here is what is known about the regime and who it may suit.',
 quick:'Enterprise Uzbekistan is created by Constitutional Law No. ZRU-1169 "On the International Center for Digital Technologies". The law was signed on 19 August 2026 and takes effect five months later. The regime uses elements of the law of England and Wales, protects investor assets from nationalisation and confiscation, and runs until 2100. Entry procedures are set by the center\'s decisions.',
 yb:'If your project is neither technology-based nor large, it is faster and cheaper to start with a standard LLC and consider the special regime later.',
 visual:['Law','English law','Protection','Entry'],
 facts:[['Law','No. ZRU-1169'],['Takes effect','January 2027'],['Runs until','2100']],
 sections:[
  ['what','What Enterprise Uzbekistan is','<p>Enterprise Uzbekistan is a special legal regime for companies in digital technologies and related services. It is based on Constitutional Law No. ZRU-1169 "On the International Center for Digital Technologies". The constitutional status means the regime is better protected than ordinary incentives, which can be changed by a resolution.</p>'],
  ['law','What the law sets out','<ul><li>Elements of the common law of England and Wales apply.</li><li>Special rules cover corporate and commercial relations, investment, employment, data and IP protection, taxes and customs.</li><li>Investor assets are protected from nationalisation, confiscation and freezing, except as provided by law or a court decision.</li><li>The top body is a governing council chaired by the President; the center\'s administration handles day-to-day work.</li><li>The regime runs until 2100.</li></ul>'],
  ['when','When the regime starts','<p>The law was signed on 19 August 2026 and takes effect five months after publication, in January 2027. Entry conditions, eligible activities and tax parameters are set by the center\'s decisions. We will update this article once they are published.</p>'],
  ['who','Who it may suit','<ul><li>IT companies and software and service developers.</li><li>Companies that value English law and international arbitration in investor agreements.</li><li>Projects with foreign staff and international clients.</li></ul><p>If you already work in IT, compare the regime with IT Park residency, which has a clear, established procedure. Details: <a href="/blog/it-kompaniya-i-rezidentstvo-it-park/">IT company and IT Park residency</a>.</p>'],
  ['steps','How to prepare','<ol class="steps"><li>Register an LLC in Uzbekistan: you will need it in any case.</li><li>Describe your activities, clients and sources of income.</li><li>Follow the center\'s decisions on entry procedures.</li><li>Compare the terms with IT Park and the standard tax regime.</li></ol><p>YATOGO registers an LLC from $650 in 2–3 working days and tracks the new rules. <a href="/services/registratsiya-ooo/">LLC registration</a>.</p>']
 ],
 faq:[
  ['When does Enterprise Uzbekistan start?','Law No. ZRU-1169 was signed on 19 August 2026 and takes effect five months later, in January 2027.'],
  ['Can a foreign company work in the regime?','The regime was created to attract foreign investors. Entry procedures and requirements are set by the center\'s decisions.'],
  ['How is it different from IT Park?','Enterprise Uzbekistan is set by a constitutional law and uses elements of English law. IT Park is an existing regime with a clear residency procedure.'],
  ['Do I need to open an LLC first?','You need a company to work in Uzbekistan. LLC registration with YATOGO costs from $650.']
 ],
 sources:[[SRC.ifc,'Law No. ZRU-1169 "On the International Center for Digital Technologies" — norma.uz (in Russian)']],
 related:[['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027'],['/blog/it-kompaniya-i-rezidentstvo-it-park/','IT company and IT Park'],['/blog/nalogi-biznesa-uzbekistan-2027-plany/','Taxes in 2027']],
 ybLinks:[['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027'],['/services/it-park/','IT Park residency']]
}
},
{
slug:'novyy-tashkent-lgoty-investoram',icon:'scale',published:'2026-12-21',
coverLines:{ru:['Новый Ташкент:','льготы','инвесторам']},
ru:{
 seoTitle:'Льготы инвесторам в Новом Ташкенте: указ УП-243 | YATOGO',
 title:'Льготы для инвесторов в Новом Ташкенте и регионах: что даёт указ УП-243',
 short:'Льготы Нового Ташкента',
 description:'Указ № УП-243: льготы для градостроительных проектов от 50 млн $ в Новом Ташкенте и регионах — налог на имущество и землю, дивиденды, условия получения.',
 eyebrow:'Инвестиции · налоговые льготы',
 lead:'С 11 ноября 2026 года крупные градостроительные проекты в Новом Ташкенте и ряде регионов получают налоговые льготы. Разбираем, кому они положены и что проверить инвестору.',
 quick:'Указ № УП-243 от 10 ноября 2026 года действует с 11 ноября. Для проектов с инвестициями от 50 млн $ без бюджетных средств компания освобождается от налога на имущество и земельного налога на 20 лет, а реинвестированные в Узбекистан дивиденды не облагаются налогом до 1 января 2040 года. На специальных территориях вводится «регуляторная песочница».',
 yb:'Льготы привязаны к конкретному проекту и территории. Сначала зарегистрируйте проектную компанию, затем подавайте документы на льготы.',
 visual:['Проект','50 млн $','Льготы','20 лет'],
 facts:[['Указ','№ УП-243'],['Действует','С 11 ноября 2026'],['Минимум инвестиций','50 млн $']],
 sections:[
  ['decree','Что за документ','<p>Указ президента № УП-243 «О мерах по поддержке крупных градостроительных проектов с высоким мультипликативным эффектом в городе Новый Ташкент и регионах» подписан 10 ноября 2026 года. Он опубликован в Национальной базе законодательства и действует с 11 ноября 2026 года.</p>'],
  ['benefits','Какие льготы предусмотрены','<ul><li>Освобождение от налога на имущество и земельного налога на 20 лет для объектов с инвестициями от 50 млн $.</li><li>Освобождение от налога дивидендов, реинвестированных в Узбекистан, до 1 января 2040 года.</li><li>Пониженная ставка налога на прибыль для таких проектов — сроки и условия уточняйте в тексте указа.</li><li>Специальный правовой режим «регуляторной песочницы» на отдельных территориях, включая Новый Ташкент и массив «Ширин» в Самарканде.</li></ul>'],
  ['conditions','Условия получения','<p>Главное условие — проект не использует средства государственного и местных бюджетов. Исключение — строительство инженерных коммуникаций. Льготы рассчитаны на объекты с высоким эффектом для экономики: бизнес-центры, гостиницы, жилые и многофункциональные комплексы.</p>'],
  ['who','Кому это интересно','<p>Девелоперам, инвестиционным фондам и иностранным компаниям, которые готовы вложить в один проект от 50 млн $. Для небольшого бизнеса указ напрямую не применяется. Но рядом с крупными стройками появляется спрос на подрядчиков, поставщиков и сервисные компании, и для них полезно заранее открыть ООО.</p>'],
  ['steps','Порядок действий','<ol class="steps"><li>Зарегистрировать проектную компанию — ООО в Узбекистане.</li><li>Подтвердить источник инвестиций без бюджетных средств.</li><li>Согласовать проект и участок на соответствующей территории.</li><li>Подать документы на применение льгот.</li><li>Вести учёт так, чтобы льготы можно было подтвердить при проверке.</li></ol><p>YATOGO регистрирует проектные компании и ведёт бухгалтерию: <a href="/services/registratsiya-ooo/">регистрация ООО</a>, <a href="/services/buhgalterskoe-soprovozhdenie/">бухгалтерское сопровождение</a>.</p>']
 ],
 faq:[
  ['С какого числа действуют льготы Нового Ташкента?','Указ № УП-243 подписан 10 ноября 2026 года и действует с 11 ноября 2026 года.'],
  ['Какая минимальная сумма инвестиций?','Льготы по налогу на имущество и земельному налогу предусмотрены для объектов с инвестициями от 50 млн $.'],
  ['Можно ли получить льготы с бюджетным финансированием?','Нет. Бюджетные средства не должны использоваться, кроме строительства инженерных коммуникаций.'],
  ['Работают ли льготы только в Новом Ташкенте?','Нет. Указ касается Нового Ташкента и регионов, включая массив «Ширин» в Самарканде.']
 ],
 sources:[[SRC.up243,'Указ № УП-243 от 10.11.2026 — norma.uz'],[SRC.up243b,'Какие объекты в Новом Ташкенте получат льготы — spot.uz']],
 related:[['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году'],['/blog/vnzh-za-investicii-uzbekistan/','ВНЖ за инвестиции'],['/blog/nalogi-ooo-v-uzbekistane/','Налоги ООО']],
 ybLinks:[['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году'],['/services/dochernyaya-kompaniya/','Дочерняя компания в Узбекистане']]
},
en:{
 seoTitle:'New Tashkent Investor Incentives: Decree UP-243 | YATOGO',
 title:'Investor Incentives in New Tashkent and the Regions: What Decree UP-243 Offers',
 short:'New Tashkent incentives',
 description:'Decree No. UP-243: incentives for urban development projects from $50M in New Tashkent and the regions: property and land tax, dividends and conditions.',
 eyebrow:'Investment · tax incentives',
 lead:'Since 11 November 2026 large urban development projects in New Tashkent and several regions get tax incentives. Here is who qualifies and what an investor should check.',
 quick:'Decree No. UP-243 of 10 November 2026 has applied since 11 November. For projects with investment from $50 million and no budget funds, the company is exempt from property and land tax for 20 years, and dividends reinvested in Uzbekistan are tax-free until 1 January 2040. A "regulatory sandbox" is introduced in special territories.',
 yb:'The incentives are tied to a specific project and territory. Register the project company first, then apply for the incentives.',
 visual:['Project','$50M','Incentives','20 years'],
 facts:[['Decree','No. UP-243'],['In force','From 11 November 2026'],['Minimum investment','$50 million']],
 sections:[
  ['decree','What the decree is','<p>Presidential Decree No. UP-243 "On measures to support large urban development projects with a high multiplier effect in New Tashkent and the regions" was signed on 10 November 2026. It was published in the National Legislation Database and has applied since 11 November 2026.</p>'],
  ['benefits','What incentives it provides','<ul><li>A 20-year exemption from property and land tax for facilities with investment from $50 million.</li><li>Tax exemption for dividends reinvested in Uzbekistan until 1 January 2040.</li><li>A reduced profit tax rate for such projects: check the terms and conditions in the decree text.</li><li>A special "regulatory sandbox" regime in certain territories, including New Tashkent and the Shirin area in Samarkand.</li></ul>'],
  ['conditions','Conditions','<p>The main condition is that the project uses no state or local budget funds, except for building utility networks. The incentives target facilities with a high economic effect: business centers, hotels, residential and mixed-use complexes.</p>'],
  ['who','Who it is for','<p>Developers, investment funds and foreign companies ready to invest $50 million or more in one project. The decree does not apply directly to small businesses. But large construction sites create demand for contractors, suppliers and service companies, and it helps them to open an LLC in advance.</p>'],
  ['steps','Steps','<ol class="steps"><li>Register the project company, an LLC in Uzbekistan.</li><li>Confirm the source of investment without budget funds.</li><li>Agree the project and the land plot in the relevant territory.</li><li>Apply for the incentives.</li><li>Keep accounts so the incentives can be confirmed during an audit.</li></ol><p>YATOGO registers project companies and keeps their accounts: <a href="/services/registratsiya-ooo/">LLC registration</a>, <a href="/services/buhgalterskoe-soprovozhdenie/">accounting</a>.</p>']
 ],
 faq:[
  ['When did the New Tashkent incentives start?','Decree No. UP-243 was signed on 10 November 2026 and has applied since 11 November 2026.'],
  ['What is the minimum investment?','Property and land tax incentives apply to facilities with investment from $50 million.'],
  ['Can a project with budget funding get the incentives?','No. Budget funds must not be used, except for building utility networks.'],
  ['Do the incentives apply only in New Tashkent?','No. The decree covers New Tashkent and the regions, including the Shirin area in Samarkand.']
 ],
 sources:[[SRC.up243,'Decree No. UP-243 of 10.11.2026 — norma.uz (in Russian)'],[SRC.up243b,'Which New Tashkent facilities get incentives — spot.uz (in Russian)']],
 related:[['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027'],['/blog/vnzh-za-investicii-uzbekistan/','Residence for investment'],['/blog/nalogi-ooo-v-uzbekistane/','LLC taxes']],
 ybLinks:[['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027'],['/services/dochernyaya-kompaniya/','Subsidiary in Uzbekistan']]
}
},
{
slug:'vnzh-za-investicii-uzbekistan',icon:'director',published:'2026-12-21',
coverLines:{ru:['ВНЖ','за инвестиции','на 5 лет']},
ru:{
 seoTitle:'ВНЖ в Узбекистане за инвестиции: условия на 5 лет | YATOGO',
 title:'ВНЖ в Узбекистане за инвестиции: условия программы на 5 лет',
 short:'ВНЖ за инвестиции',
 description:'Как получить вид на жительство в Узбекистане за инвестиции: взнос 200 000 $, 100 000 $ за члена семьи, срок 5 лет и как совместить ВНЖ с собственным бизнесом.',
 eyebrow:'Резидентство · инвесторам',
 lead:'С 1 июня 2025 года в Узбекистане действует упрощённый вид на жительство за инвестиции — «золотая виза». Разбираем условия и то, как совместить ВНЖ с собственной компанией.',
 quick:'Иностранец может получить вид на жительство в Узбекистане на 5 лет в упрощённом порядке, внеся 200 000 $. За каждого члена семьи — супруга, ребёнка или родителя — дополнительно 100 000 $. Программа действует с 1 июня 2025 года на основании указа президента от 18 апреля 2025 года.',
 yb:'ВНЖ и бизнес — разные процедуры. Компанию можно открыть и без ВНЖ, а ВНЖ упрощает жизнь в стране и управление компанией.',
 visual:['Взнос','Документы','ВНЖ','Бизнес'],
 facts:[['Срок ВНЖ','5 лет'],['Взнос','200 000 $'],['Член семьи','+100 000 $']],
 sections:[
  ['what','Что такое ВНЖ за инвестиции','<p>Это упрощённый способ получить вид на жительство в Узбекистане без долгого проживания и других оснований. Программа введена указом президента от 18 апреля 2025 года и действует с 1 июня 2025 года. Вид на жительство выдаётся на 5 лет.</p>'],
  ['cost','Сколько это стоит','<div class="editorial-table" tabindex="0" role="region" aria-label="Взносы по программе"><table><thead><tr><th scope="col">Кто</th><th scope="col">Взнос</th></tr></thead><tbody><tr><td>Основной заявитель</td><td>200 000 $</td></tr><tr><td>Супруг(а), ребёнок или родитель</td><td>100 000 $ за каждого</td></tr></tbody></table></div><p>Семья из трёх человек внесёт 400 000 $. Отдельно существует путь получения ВНЖ через покупку жилья — у него другие пороги, которые зависят от региона.</p>'],
  ['gives','Что даёт вид на жительство','<ul><li>Право жить в Узбекистане без визы и продлений на весь срок ВНЖ.</li><li>Удобство для управления своей компанией на месте.</li><li>Возможность перевезти семью.</li></ul><p>Работать директором собственной компании можно и без ВНЖ, но для этого может понадобиться разрешение на трудовую деятельность. Подробно — в статье <a href="/blog/inostrannyy-direktor-ooo-v-uzbekistane/">иностранный директор ООО</a>.</p>'],
  ['business','ВНЖ и собственный бизнес','<p>Многие инвесторы совмещают ВНЖ с открытием ООО: компания приносит доход, а ВНЖ позволяет спокойно жить в стране. Регистрация ООО не требует ВНЖ — её можно пройти по доверенности, даже до переезда.</p>'],
  ['steps','Порядок действий','<ol class="steps"><li>Подготовить загранпаспорт и документы на членов семьи.</li><li>Внести инвестиционный взнос по программе.</li><li>Подать заявление на вид на жительство.</li><li>Параллельно зарегистрировать ООО и открыть счёт.</li></ol><p>YATOGO помогает с регистрацией компании и её сопровождением: <a href="/blog/otkryt-ooo-v-uzbekistane/">как открыть ООО</a>, <a href="/prices/">цены</a>.</p>']
 ],
 faq:[
  ['Сколько стоит ВНЖ за инвестиции в Узбекистане?','Взнос — 200 000 $ за основного заявителя и по 100 000 $ за каждого члена семьи.'],
  ['На какой срок выдаётся ВНЖ?','На 5 лет.'],
  ['Нужен ли ВНЖ, чтобы открыть ООО?','Нет. Иностранец может открыть ООО без ВНЖ, в том числе по доверенности.'],
  ['С какого времени действует программа?','С 1 июня 2025 года, на основании указа президента от 18 апреля 2025 года.']
 ],
 sources:[[SRC.visa,'Золотые визы с 1 июня 2025 года — spot.uz']],
 related:[['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году'],['/blog/inostrannyy-direktor-ooo-v-uzbekistane/','Иностранный директор ООО'],['/blog/otkryt-ooo-v-uzbekistane/','Как открыть ООО']],
 ybLinks:[['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году'],['/services/inostrannye-sotrudniki/','Оформление иностранных сотрудников']]
},
en:{
 seoTitle:'Uzbekistan Residence Permit by Investment: 5-Year Terms | YATOGO',
 title:'Uzbekistan Residence Permit by Investment: Terms of the 5-Year Programme',
 short:'Residence for investment',
 description:'How to get an Uzbekistan residence permit by investment: $200,000 contribution, $100,000 per family member, 5-year term and how to combine it with your own business.',
 eyebrow:'Residency · for investors',
 lead:'Since 1 June 2025 Uzbekistan has a simplified residence permit for investment, often called a "golden visa". Here are the terms and how to combine the permit with your own company.',
 quick:'A foreigner can obtain a 5-year residence permit in Uzbekistan under a simplified procedure by paying $200,000. Each family member (spouse, child or parent) adds $100,000. The programme has applied since 1 June 2025 under a presidential decree of 18 April 2025.',
 yb:'A residence permit and a business are separate procedures. You can open a company without the permit; the permit makes living in the country and managing the company easier.',
 visual:['Payment','Documents','Permit','Business'],
 facts:[['Permit term','5 years'],['Contribution','$200,000'],['Family member','+$100,000']],
 sections:[
  ['what','What the investment residence permit is','<p>It is a simplified way to obtain a residence permit in Uzbekistan without long prior residence or other grounds. The programme was introduced by a presidential decree of 18 April 2025 and has applied since 1 June 2025. The permit is issued for 5 years.</p>'],
  ['cost','How much it costs','<div class="editorial-table" tabindex="0" role="region" aria-label="Programme contributions"><table><thead><tr><th scope="col">Who</th><th scope="col">Contribution</th></tr></thead><tbody><tr><td>Main applicant</td><td>$200,000</td></tr><tr><td>Spouse, child or parent</td><td>$100,000 each</td></tr></tbody></table></div><p>A family of three pays $400,000. There is also a separate route to a residence permit through buying housing, with different thresholds depending on the region.</p>'],
  ['gives','What the permit gives you','<ul><li>The right to live in Uzbekistan without visas or extensions for the whole term.</li><li>Convenience for managing your company on site.</li><li>The option to bring your family.</li></ul><p>You can be director of your own company without the permit, but you may need a work permit. Details: <a href="/blog/inostrannyy-direktor-ooo-v-uzbekistane/">foreign LLC director</a>.</p>'],
  ['business','Residence permit and your own business','<p>Many investors combine the permit with opening an LLC: the company earns income, and the permit lets them live in the country. LLC registration does not require a residence permit and can be done by power of attorney, even before you move.</p>'],
  ['steps','Steps','<ol class="steps"><li>Prepare your passport and family members\' documents.</li><li>Pay the investment contribution under the programme.</li><li>Apply for the residence permit.</li><li>In parallel, register an LLC and open a bank account.</li></ol><p>YATOGO helps with company registration and ongoing support: <a href="/blog/otkryt-ooo-v-uzbekistane/">how to open an LLC</a>, <a href="/prices/">prices</a>.</p>']
 ],
 faq:[
  ['How much is a residence permit by investment in Uzbekistan?','$200,000 for the main applicant and $100,000 for each family member.'],
  ['For how long is the permit issued?','For 5 years.'],
  ['Do I need a residence permit to open an LLC?','No. A foreigner can open an LLC without a residence permit, including by power of attorney.'],
  ['Since when has the programme applied?','Since 1 June 2025, under a presidential decree of 18 April 2025.']
 ],
 sources:[[SRC.visa,'Golden visas from 1 June 2025 — spot.uz (in Russian)']],
 related:[['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027'],['/blog/inostrannyy-direktor-ooo-v-uzbekistane/','Foreign LLC director'],['/blog/otkryt-ooo-v-uzbekistane/','How to open an LLC']],
 ybLinks:[['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027'],['/services/inostrannye-sotrudniki/','Hiring foreign employees']]
}
},
{
slug:'otkryt-ooo-v-uzbekistane-grazhdaninu-kazahstana',icon:'export',published:'2026-12-21',
coverLines:{ru:['ООО','гражданину','Казахстана']},
ru:{
 seoTitle:'Как открыть ООО в Узбекистане гражданину Казахстана в 2027 году | YATOGO',
 title:'Как открыть ООО в Узбекистане гражданину Казахстана в 2027 году',
 short:'ООО гражданину Казахстана',
 description:'Как гражданину Казахстана открыть ООО в Узбекистане: въезд, документы без апостиля, ПИНФЛ, директор, банк, налоги и сроки. Цены YATOGO от 650 $.',
 eyebrow:'Регистрация · граждане Казахстана',
 lead:'Разбираем, что отличается для граждан Казахстана: въезд, признание казахстанских документов, двойное налогообложение и банк. Общие этапы регистрации такие же, как для других иностранцев.',
 quick:'Гражданин Казахстана может быть учредителем ООО в Узбекистане. Документы, выданные в Казахстане, как правило, не требуют апостиля: обе страны участвуют в конвенциях СНГ о правовой помощи. Нужен нотариально заверенный перевод. ПИНФЛ можно получить через представителя, а регистрацию подать по доверенности. Личное присутствие чаще всего нужно в банке.',
 yb:'Большую часть пути можно пройти по доверенности. Маршрут лучше согласовать до оформления доверенности.',
 visual:['Документы','ПИНФЛ','Регистрация','Банк'],
 facts:[['Апостиль','Как правило, не нужен'],['Срок YATOGO','От 2–3 рабочих дней'],['Стоимость YATOGO','От 650 $']],
 sections:[
  ['why','Почему граждане Казахстана открывают бизнес в Узбекистане','<p>Узбекистан и Казахстан — крупнейшие торговые партнёры в Центральной Азии: товарооборот в 2025 году составил около 5 млрд $. В Узбекистане работает более 1 200 предприятий с казахстанским капиталом. Компания в Узбекистане даёт доступ к рынку с населением более 37 млн человек и к местным поставщикам.</p>'],
  ['entry','Въезд и пребывание','<p>Между Казахстаном и Узбекистаном действует безвизовый режим. По памятке посольства Казахстана в Ташкенте, гражданин РК может находиться в Узбекистане до 30 дней без регистрации, отсчёт идёт с пересечения границы. Общий срок пребывания — 90 дней в течение 180 дней. Если вы живёте в гостинице, регистрацию оформляет гостиница.</p>'],
  ['documents','Документы: апостиль не нужен, перевод нужен','<p>Узбекистан и Казахстан участвуют в Минской (1993) и Кишинёвской (2002) конвенциях о правовой помощи. Официальные документы одной страны принимаются в другой без легализации и апостиля. Документ переводят на узбекский язык и нотариально заверяют перевод. Если конкретный орган или банк просит иное, мы узнаём это до подачи.</p><p>Для учредителя — физического лица обычно готовят:</p><ul><li>паспорт и его нотариально заверенный перевод;</li><li>ПИНФЛ или данные для его получения;</li><li>решение учредителя и устав;</li><li>доверенность на представителя;</li><li>название, адрес, виды деятельности и данные директора.</li></ul><p>Если учредитель — казахстанская компания, нужны выписка из реестра, устав, решение об учреждении и документ о полномочиях подписанта.</p>'],
  ['pinfl','ПИНФЛ и директор','<p>ПИНФЛ — 14-значный личный номер в Узбекистане. Иностранец может получить его через доверенное лицо, официальный срок — 2–4 рабочих дня. Подробно — в статье <a href="/blog/pinfl-v-uzbekistane-dlya-inostranca/">ПИНФЛ для иностранца</a>.</p><p>Учредитель и директор — разные роли. Если директором станет гражданин Казахстана и будет работать в Узбекистане, нужно право на трудовую деятельность (официальный срок — до 15 рабочих дней). Можно назначить местного директора.</p>'],
  ['bank','Регистрация и банк','<p>Корректное заявление на регистрацию обрабатывается до 30 минут, но общий срок зависит от подготовки документов, ПИНФЛ, адреса и ЭЦП. Счёт открывается после регистрации. Банк проверяет учредителей, директора и планируемые операции и может попросить личную идентификацию.</p>'],
  ['tax','Двойное налогообложение','<p>Между Казахстаном и Узбекистаном действует соглашение об избежании двойного налогообложения: подписано в Алматы 12 июня 1996 года, вступило в силу 21 апреля 1997 года, изменено протоколом 2017 года. Оно определяет, в какой стране облагаются дивиденды, проценты и другие доходы. Чтобы применить соглашение, нужна справка о налоговом резидентстве.</p>'],
  ['cost','Сроки и стоимость',PRICE_RU],
  ['steps','Пошаговый порядок','<ol class="steps"><li>Определить деятельность, учредителей, доли и директора.</li><li>Подготовить паспорт и перевод, оформить доверенность.</li><li>Получить ПИНФЛ.</li><li>Выбрать юридический адрес.</li><li>Подготовить устав и решение учредителя.</li><li>Подать заявление на регистрацию.</li><li>Оформить ЭЦП.</li><li>Открыть банковский счёт и настроить учёт.</li></ol>']
 ],
 faq:[
  ['Может ли гражданин Казахстана открыть ООО в Узбекистане?','Да. Иностранные граждане могут быть учредителями ООО.'],
  ['Нужен ли апостиль на казахстанские документы?','Как правило, нет: действуют конвенции СНГ о правовой помощи. Нужен нотариально заверенный перевод на узбекский язык.'],
  ['Нужно ли приезжать в Узбекистан?','Не для всех этапов. Регистрацию можно пройти по доверенности, но банк может попросить личную идентификацию.'],
  ['Сколько дней можно находиться в Узбекистане без регистрации?','По памятке посольства Казахстана — до 30 дней с момента пересечения границы.'],
  ['Сколько стоит открыть ООО?','В YATOGO — от 650 $ за пакет Classic, госпошлины в нём оплачиваются отдельно.']
 ],
 sources:[[SRC.kzMemo,'Памятка для граждан РК — посольство Казахстана в Узбекистане, gov.kz'],[SRC.mygov,'Единый портал госуслуг — my.gov.uz'],[SRC.stat,'Национальный комитет по статистике — stat.uz']],
 related:[['/blog/otkryt-ooo-v-uzbekistane/','ООО гражданину России'],['/blog/dokumenty-dlya-ooo-v-uzbekistane/','Документы для ООО'],['/blog/biznes-v-uzbekistane-2027/','Бизнес в Узбекистане в 2027 году']],
 ybLinks:[['/blog/registratsiya-kompanii-po-doverennosti/','Регистрация по доверенности'],['/prices/','Стоимость услуг YATOGO']]
},
en:{
 seoTitle:'How a Kazakhstan Citizen Opens an LLC in Uzbekistan in 2027 | YATOGO',
 title:'How a Citizen of Kazakhstan Can Open an LLC in Uzbekistan in 2027',
 short:'LLC for Kazakhstan citizens',
 description:'How a citizen of Kazakhstan opens an LLC in Uzbekistan: entry, documents without apostille, PINFL, director, bank, taxes and timeline. YATOGO prices from $650.',
 eyebrow:'Registration · Kazakhstan citizens',
 lead:'What is different for citizens of Kazakhstan: entry, recognition of Kazakh documents, double taxation and the bank. The general registration steps are the same as for other foreigners.',
 quick:'A citizen of Kazakhstan can be a founder of an LLC in Uzbekistan. Documents issued in Kazakhstan usually need no apostille, as both countries are parties to the CIS legal assistance conventions. A notarised translation is needed. PINFL can be obtained through a representative and registration filed by power of attorney. Personal presence is most often needed at the bank.',
 yb:'Most of the process can be done by power of attorney. Agree the route before issuing the power of attorney.',
 visual:['Documents','PINFL','Registration','Bank'],
 facts:[['Apostille','Usually not needed'],['YATOGO timeline','From 2–3 working days'],['YATOGO price','From $650']],
 sections:[
  ['why','Why Kazakhstan citizens open businesses in Uzbekistan','<p>Uzbekistan and Kazakhstan are the largest trading partners in Central Asia: trade reached about $5 billion in 2025. More than 1,200 companies with Kazakh capital operate in Uzbekistan. A company in Uzbekistan gives access to a market of over 37 million people and to local suppliers.</p>'],
  ['entry','Entry and stay','<p>Kazakhstan and Uzbekistan have a visa-free regime. According to the memo of the Embassy of Kazakhstan in Tashkent, a Kazakh citizen can stay in Uzbekistan up to 30 days without registration, counted from the border crossing. The total stay is 90 days within 180 days. If you stay at a hotel, the hotel handles registration.</p>'],
  ['documents','Documents: no apostille, but a translation','<p>Uzbekistan and Kazakhstan are parties to the Minsk (1993) and Chisinau (2002) conventions on legal assistance. Official documents of one country are accepted in the other without legalisation or apostille. The document is translated into Uzbek and the translation is notarised. If a specific authority or bank asks for something else, we find out before filing.</p><p>For an individual founder we usually prepare:</p><ul><li>passport and its notarised translation;</li><li>PINFL or the details to obtain it;</li><li>founder\'s decision and charter;</li><li>power of attorney for the representative;</li><li>name, address, activities and director details.</li></ul><p>If the founder is a Kazakh company, you need a registry extract, charter, decision to establish and a document confirming the signatory\'s authority.</p>'],
  ['pinfl','PINFL and director','<p>PINFL is a 14-digit personal number in Uzbekistan. A foreigner can obtain it through a representative; the official term is 2–4 working days. Details: <a href="/blog/pinfl-v-uzbekistane-dlya-inostranca/">PINFL for foreigners</a>.</p><p>Founder and director are different roles. If a Kazakh citizen becomes director and works in Uzbekistan, a work permit is required (official term up to 15 working days). You can appoint a local director instead.</p>'],
  ['bank','Registration and bank','<p>A correct registration application is processed within 30 minutes, but the overall timeline depends on preparing documents, PINFL, the address and the digital signature. The account is opened after registration. The bank checks founders, director and planned operations and may ask for personal identification.</p>'],
  ['tax','Double taxation','<p>Kazakhstan and Uzbekistan have a double taxation treaty: signed in Almaty on 12 June 1996, in force since 21 April 1997, amended by a 2017 protocol. It sets which country taxes dividends, interest and other income. To apply the treaty you need a tax residency certificate.</p>'],
  ['cost','Timeline and price',PRICE_EN],
  ['steps','Step by step','<ol class="steps"><li>Define activities, founders, shares and director.</li><li>Prepare the passport and translation, issue a power of attorney.</li><li>Obtain PINFL.</li><li>Choose a legal address.</li><li>Prepare the charter and founder\'s decision.</li><li>File the registration application.</li><li>Get a digital signature.</li><li>Open a bank account and set up accounting.</li></ol>']
 ],
 faq:[
  ['Can a citizen of Kazakhstan open an LLC in Uzbekistan?','Yes. Foreign citizens can be LLC founders.'],
  ['Do Kazakh documents need an apostille?','Usually not, because the CIS legal assistance conventions apply. A notarised translation into Uzbek is needed.'],
  ['Do I need to travel to Uzbekistan?','Not for every step. Registration can be done by power of attorney, but the bank may ask for personal identification.'],
  ['How long can I stay in Uzbekistan without registration?','According to the Embassy of Kazakhstan memo, up to 30 days from the border crossing.'],
  ['How much does it cost to open an LLC?','With YATOGO, from $650 for the Classic package; state fees are paid separately.']
 ],
 sources:[[SRC.kzMemo,'Memo for citizens of Kazakhstan — Embassy of Kazakhstan in Uzbekistan, gov.kz (in Russian)'],[SRC.mygov,'Unified public services portal — my.gov.uz'],[SRC.stat,'National Statistics Committee — stat.uz']],
 related:[['/blog/otkryt-ooo-v-uzbekistane/','How to open an LLC in Uzbekistan'],['/blog/dokumenty-dlya-ooo-v-uzbekistane/','Documents for an LLC'],['/blog/biznes-v-uzbekistane-2027/','Doing business in Uzbekistan in 2027']],
 ybLinks:[['/blog/registratsiya-kompanii-po-doverennosti/','Registration by power of attorney'],['/prices/','YATOGO prices']]
}
}
];
