// Supprime le gist secret et le repo public temporaire. Token GH_TOKEN.
const https = require('https');
const token = process.env.GH_TOKEN;
const gistId = process.argv[2];
const repo = process.argv[3];
const login = process.argv[4];

function api(method, path) {
  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.github.com', path, method,
      headers: { 'Authorization': 'token ' + token, 'User-Agent': 'mp', 'Accept': 'application/vnd.github+json' }
    }, res => { let d=''; res.on('data',c=>d+=c); res.on('end',()=>resolve({s:res.statusCode,d})); });
    req.on('error', reject); req.end();
  });
}
function patchPrivate(path) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ private: true });
    const req = https.request({ hostname:'api.github.com', path, method:'PATCH',
      headers:{ 'Authorization':'token '+token,'User-Agent':'mp','Accept':'application/vnd.github+json','Content-Type':'application/json','Content-Length':Buffer.byteLength(payload)} },
      res => { let d=''; res.on('data',c=>d+=c); res.on('end',()=>resolve({s:res.statusCode,d})); });
    req.on('error', reject); req.write(payload); req.end();
  });
}
(async () => {
  const g = await api('DELETE', '/gists/' + gistId);
  console.log('GIST delete -> ' + g.s);
  let r = await api('DELETE', `/repos/${login}/${repo}`);
  if (r.s === 204) { console.log('REPO deleted -> 204'); }
  else {
    console.log('REPO delete -> ' + r.s + ' (pas de scope delete_repo ?) ; bascule en privé');
    const p = await patchPrivate(`/repos/${login}/${repo}`);
    console.log('REPO set private -> ' + p.s);
  }
})().catch(e => { console.error('ERR ' + e.message); process.exit(9); });
