'use strict';
// Keep links inside the relevant section, separate from navigation and related stories.
const links = {
  'en/blog/posle-registratsii-ooo-v-uzbekistane/': ['bank', 'bankovskiy-schet', 'See how we help directors prepare for bank checks'],
  'en/blog/yuridicheskiy-adres-ooo-v-uzbekistane/': ['service', 'yuridicheskiy-adres', 'See what our registered address service includes'],
  'tr/blog/yuridicheskiy-adres-ooo-v-uzbekistane/': ['service', 'yuridicheskiy-adres', 'Yasal adres hizmetinin kapsamını ve aylık ücretini inceleyin'],
  'zh/blog/ip-v-uzbekistane-udalenno/': ['digital', 'pinfl-ecp', '了解办理个人识别码（PINFL）和电子签名所需的材料']
};
module.exports = function applyGuideService(html, route, lang) {
  const entry = links[lang + route];
  if (!entry) return html;
  const [id, service, label] = entry;
  const href = '/' + lang + '/services/' + service + '/';
  const start = html.indexOf('<h2 id="' + id + '">');
  const end = html.indexOf('<h2', start + 1);
  if (start < 0 || end < 0) throw Error('Missing guide section: ' + lang + route);
  let section = html.slice(start, end);
  if (lang === 'tr') section = section.replace('Yönetmene ne kadar çabuk aktarılacaklar?', 'Yazışmalar şirket müdürüne ne kadar sürede iletilecek?');
  if (!section.includes('href="' + href + '"')) {
    const pos = section.lastIndexOf('</p>');
    if (pos < 0) throw Error('Missing guide paragraph: ' + lang + route);
    section = section.slice(0, pos + 4) + '<p><a href="' + href + '">' + label + '</a></p>' + section.slice(pos + 4);
  }
  return html.slice(0, start) + section + html.slice(end);
};
