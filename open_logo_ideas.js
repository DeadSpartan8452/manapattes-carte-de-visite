const puppeteer = require('puppeteer-core');
const path = require('path');
const http = require('http');
const { exec } = require('child_process');

// Fonction pour récupérer l'URL WebSocket de Chrome de manière robuste
function getWebSocketUrl() {
  return new Promise((resolve, reject) => {
    http.get('http://127.0.0.1:9222/json/version', (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.webSocketDebuggerUrl) {
            resolve(json.webSocketDebuggerUrl);
          } else {
            reject(new Error('webSocketDebuggerUrl non trouvé dans la réponse'));
          }
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', (err) => {
      reject(err);
    });
  });
}

(async () => {
  const fileUrl = 'file://' + path.resolve('preview-logo-ideas.html');
  console.log(`Fichier cible : ${fileUrl}`);
  
  let connected = false;
  try {
    console.log('Récupération de l\'URL WebSocket de Chrome MCP...');
    const wsUrl = await getWebSocketUrl();
    console.log(`Connexion à l'URL WebSocket : ${wsUrl}`);
    
    const browser = await puppeteer.connect({ browserWSEndpoint: wsUrl });
    const page = await browser.newPage();
    console.log(`Ouverture de la page dans Chrome MCP : ${fileUrl}`);
    await page.goto(fileUrl, { waitUntil: 'domcontentloaded' });
    console.log('Page ouverte avec succès dans Chrome MCP !');
    browser.disconnect();
    connected = true;
  } catch (e) {
    console.log('Impossible de se connecter à Chrome MCP via Puppeteer :', e.message);
  }

  if (!connected) {
    console.log('Ouverture de secours via le navigateur par défaut de Windows...');
    exec(`start "" "${path.resolve('preview-logo-ideas.html')}"`, (err) => {
      if (err) {
        console.error('Erreur lors de l\'ouverture du navigateur :', err);
      } else {
        console.log('La page s\'est ouverte dans votre navigateur par défaut.');
      }
    });
  }
})();
