// Upload recto.png + verso.png vers le repo temp via Contents API. Token GH_TOKEN, repo en arg.
const fs = require('fs');
const https = require('https');
const token = process.env.GH_TOKEN;
const repo = process.argv[2];
const login = process.argv[3];
if (!token || !repo || !login) { console.error('USAGE: GH_TOKEN=.. node pushimg.js <repo> <login>'); process.exit(1); }

function put(file) {
  return new Promise((resolve, reject) => {
    const b64 = fs.readFileSync(__dirname + '/' + file).toString('base64');
    const payload = JSON.stringify({ message: 'add ' + file, content: b64 });
    const req = https.request({
      hostname: 'api.github.com', path: `/repos/${login}/${repo}/contents/${file}`, method: 'PUT',
      headers: { 'Authorization': 'token ' + token, 'User-Agent': 'mp', 'Accept': 'application/vnd.github+json', 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
    }, res => { let d=''; res.on('data',c=>d+=c); res.on('end',()=>resolve({s:res.statusCode,d})); });
    req.on('error', reject); req.write(payload); req.end();
  });
}
(async () => {
  for (const f of ['recto.png', 'verso.png']) {
    const r = await put(f);
    if (r.s !== 201) { console.error('FAIL ' + f + ' ' + r.s + ' ' + r.d.slice(0,200)); process.exit(2); }
    console.log('RAW=https://raw.githubusercontent.com/' + login + '/' + repo + '/main/' + f);
  }
})().catch(e => { console.error('ERR ' + e.message); process.exit(9); });
