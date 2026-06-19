const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  try {
    console.log('Connexion au Chrome de l\'utilisateur sur le port 9222...');
    const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
    
    const page = await browser.newPage();
    const indexPath = 'file://' + path.resolve('../Claude/cartes-visite/index.html');
    console.log(`Ouverture de l'index des cartes de visite : ${indexPath}`);
    await page.goto(indexPath, { waitUntil: 'domcontentloaded' });
    
    console.log('Index des cartes de visite ouvert avec succès !');
    browser.disconnect();
  } catch (e) {
    console.error('Erreur lors de l\'ouverture :', e.message);
  }
})();
