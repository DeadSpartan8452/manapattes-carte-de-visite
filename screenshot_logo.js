const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

(async () => {
  let browser;
  try {
    console.log('Connexion à Chrome...');
    browser = await puppeteer.connect({ browserURL: 'http://127.0.0.1:9222' });
    const page = await browser.newPage();
    
    const filePath = 'file://' + path.resolve('logo-gros-plan.html');
    console.log(`Navigation vers : ${filePath}`);
    
    await page.goto(filePath, { waitUntil: 'networkidle2' });
    
    // Définir un viewport carré pour le logo
    await page.setViewport({ width: 600, height: 600 });
    
    // Attendre un peu
    await new Promise(r => setTimeout(r, 500));
    
    const capturesDir = path.join(__dirname, 'captures');
    if (!fs.existsSync(capturesDir)){
      fs.mkdirSync(capturesDir);
    }
    const screenshotPath = path.join(capturesDir, 'logo_preview_watermark.png');
    
    await page.screenshot({ path: screenshotPath, fullPage: false });
    console.log(`Capture du logo sauvegardée dans ${screenshotPath}`);
    
    await page.close();
  } catch (e) {
    console.error('Erreur :', e.message);
    console.log('Tentative de lancement d\'une instance autonome de Chrome...');
  } finally {
    if (browser) browser.disconnect();
  }
})();
