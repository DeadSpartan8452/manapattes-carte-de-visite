// Découpe card.html en recto.html et verso.html (1 page chacun) via les marqueurs commentaires.
const fs = require('fs');
const dir = __dirname;
const html = fs.readFileSync(dir + '/card.html', 'utf8');

const m1 = '<!-- ============ PAGE 1 : RECTO ============ -->';
const m2 = '<!-- ============ PAGE 2 : VERSO ============ -->';
const footer = '\n</body>\n</html>\n';

const head = html.slice(0, html.indexOf(m1));            // inclut <body>
const recto = html.slice(html.indexOf(m1), html.indexOf(m2));
const verso = html.slice(html.indexOf(m2), html.indexOf('</body>'));

fs.writeFileSync(dir + '/recto.html', head + recto + footer);
fs.writeFileSync(dir + '/verso.html', head + verso + footer);
console.log('OK recto.html verso.html');
