const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  try {
    console.log('Connexion au Chrome de l\'utilisateur sur le port 9222...');
    const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
    
    const page = await browser.newPage();
    const filePath = 'file://' + path.resolve('carte-visite-finale.html');
    console.log(`Ouverture de la carte de visite finale : ${filePath}`);
    await page.goto(filePath, { waitUntil: 'domcontentloaded' });
    
    console.log('Carte de visite finale ouverte avec succès !');
    browser.disconnect();
  } catch (e) {
    console.error('Erreur lors de l\'ouverture :', e.message);
  }
})();
