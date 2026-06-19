// Crée un gist secret avec card.html, imprime gist_id + raw url. Token via env GH_TOKEN.
const fs = require('fs');
const https = require('https');

const token = process.env.GH_TOKEN;
if (!token) { console.error('NO_TOKEN'); process.exit(1); }
const content = fs.readFileSync(__dirname + '/card.html', 'utf8');

const payload = JSON.stringify({
  description: "Man'A Pattes - carte de visite (import Canva temporaire)",
  public: false,
  files: { "card.html": { content } }
});

const req = https.request({
  hostname: 'api.github.com',
  path: '/gists',
  method: 'POST',
  headers: {
    'Authorization': 'token ' + token,
    'User-Agent': 'manapattes-card',
    'Accept': 'application/vnd.github+json',
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(payload)
  }
}, res => {
  let data = '';
  res.on('data', d => data += d);
  res.on('end', () => {
    if (res.statusCode === 201) {
      const j = JSON.parse(data);
      const file = j.files['card.html'];
      console.log('GIST_ID=' + j.id);
      console.log('RAW_URL=' + file.raw_url);
      console.log('HTML_URL=' + j.html_url);
    } else {
      console.error('HTTP ' + res.statusCode);
      console.error(data.slice(0, 400));
      process.exit(2);
    }
  });
});
req.on('error', e => { console.error('ERR ' + e.message); process.exit(3); });
req.write(payload);
req.end();
