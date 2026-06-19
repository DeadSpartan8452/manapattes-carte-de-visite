// Crée un repo public temporaire, y met card.pdf via Contents API, imprime le raw URL. Token via GH_TOKEN.
const fs = require('fs');
const https = require('https');

const token = process.env.GH_TOKEN;
if (!token) { console.error('NO_TOKEN'); process.exit(1); }
const repo = 'mp-card-tmp-' + Date.now().toString(36);

function api(method, path, body) {
  return new Promise((resolve, reject) => {
    const payload = body ? JSON.stringify(body) : null;
    const req = https.request({
      hostname: 'api.github.com', path, method,
      headers: {
        'Authorization': 'token ' + token,
        'User-Agent': 'manapattes-card',
        'Accept': 'application/vnd.github+json',
        'Content-Type': 'application/json',
        ...(payload ? { 'Content-Length': Buffer.byteLength(payload) } : {})
      }
    }, res => {
      let d = ''; res.on('data', c => d += c);
      res.on('end', () => resolve({ status: res.statusCode, body: d }));
    });
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });
}

(async () => {
  // 1. who am i
  const me = await api('GET', '/user');
  if (me.status !== 200) { console.error('USER ' + me.status + ' ' + me.body.slice(0,200)); process.exit(2); }
  const login = JSON.parse(me.body).login;

  // 2. create public repo
  const cr = await api('POST', '/user/repos', { name: repo, private: false, auto_init: false, description: 'temp - import carte Canva' });
  if (cr.status !== 201) { console.error('CREATE ' + cr.status + ' ' + cr.body.slice(0,300)); process.exit(3); }

  // 3. upload pdf via contents API (base64)
  const b64 = fs.readFileSync(__dirname + '/card.pdf').toString('base64');
  const up = await api('PUT', `/repos/${login}/${repo}/contents/card.pdf`, { message: 'add card pdf', content: b64 });
  if (up.status !== 201) { console.error('UPLOAD ' + up.status + ' ' + up.body.slice(0,300)); process.exit(4); }
  const branch = JSON.parse(up.body).content ? 'main' : 'main';

  console.log('LOGIN=' + login);
  console.log('REPO=' + repo);
  console.log('RAW_URL=https://raw.githubusercontent.com/' + login + '/' + repo + '/main/card.pdf');
})().catch(e => { console.error('ERR ' + e.message); process.exit(9); });
