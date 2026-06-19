const puppeteer = require('puppeteer-core');

(async () => {
  try {
    console.log('Connexion au Chrome de l\'utilisateur sur le port 9222...');
    const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222', defaultViewport: null });
    
    // Design favori de Manaël : Design I
    const canvaUrl = 'https://www.canva.com/d/-CbKtgQNl4oFE3R';
    
    console.log('Ouverture du design favori sur Canva (Design I)...');
    const page = await browser.newPage();
    await page.goto(canvaUrl, { waitUntil: 'domcontentloaded' });
    
    console.log('Canva ouvert avec succès dans votre navigateur Chrome !');
    browser.disconnect();
  } catch (e) {
    console.error('Erreur lors de l\'ouverture de Canva :', e.message);
  }
})();
