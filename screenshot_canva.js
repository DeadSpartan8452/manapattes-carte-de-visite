const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

(async () => {
  try {
    console.log('Connexion au Chrome de l\'utilisateur sur le port 9222...');
    const browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
    
    const pages = await browser.pages();
    let canvaPage = null;
    
    for (const page of pages) {
      const url = page.url();
      if (url.includes('canva.com')) {
        canvaPage = page;
        break;
      }
    }
    
    if (canvaPage) {
      console.log(`Onglet Canva trouvé : ${canvaPage.url()}`);
      console.log('Activation de l\'onglet et capture d\'écran en cours...');
      await canvaPage.bringToFront();
      // Attendre un peu pour s'assurer que l'onglet est bien affiché
      await new Promise(r => setTimeout(r, 1000));
      
      const capturesDir = path.join(__dirname, 'captures');
      if (!fs.existsSync(capturesDir)){
        fs.mkdirSync(capturesDir);
      }
      const screenshotPath = path.join(capturesDir, 'canva_screenshot.png');
      
      await canvaPage.screenshot({ path: screenshotPath });
      console.log(`Capture d'écran sauvegardée sous "${screenshotPath}" !`);
    } else {
      console.log('Aucun onglet Canva.com n\'a été détecté dans votre navigateur.');
    }
    
    browser.disconnect();
  } catch (e) {
    console.error('Erreur lors de la capture :', e.message);
  }
})();
