const puppeteer = require('puppeteer-core');
const path = require('path');

(async () => {
  try {
    console.log('Connexion au Chrome de l\'utilisateur sur le port 9222...');
    const browser = await puppeteer.connect({ 
      browserURL: 'http://127.0.0.1:9222',
      defaultViewport: null
    });
    
    const page = await browser.newPage();
    const logoPath = 'file://' + path.resolve('logo-gros-plan.html');
    console.log(`Chargement du logo : ${logoPath}`);
    await page.goto(logoPath, { waitUntil: 'domcontentloaded' });
    
    // Définir un viewport serré de 420x420 pour que le logo (400px) prenne presque tout le carré.
    // Cela laisse juste 10px de marge beige de chaque côté pour préserver l'ombre portée.
    await page.setViewport({ width: 420, height: 420, deviceScaleFactor: 3 }); // Image finale de 1260x1260px (Super HD)
    
    // Attendre un peu pour s'assurer que tout soit bien rendu
    await new Promise(r => setTimeout(r, 500));
    
    // Prendre la capture de la page entière (carrée)
    const pdpPath = path.resolve('logo_pdp.png');
    await page.screenshot({ path: pdpPath });
    console.log(`Photo de profil (avec marge) sauvegardée : ${pdpPath}`);
    
    // Prendre la capture du conteneur du logo seul (rond blanc exact de 400x400)
    const logoContainer = await page.$('.logo-container');
    if (logoContainer) {
      const pdpCropPath = path.resolve('logo_pdp_crop.png');
      await logoContainer.screenshot({ path: pdpCropPath });
      console.log(`Photo de profil (crop rond exact) sauvegardée : ${pdpCropPath}`);
    }
    
    await page.close();
    browser.disconnect();
    console.log('Images PDP générées avec succès !');
  } catch (e) {
    console.error('Erreur lors de la génération de la photo de profil :', e.message);
  }
})();
