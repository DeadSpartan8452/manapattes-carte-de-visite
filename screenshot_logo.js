const puppeteer = require('puppeteer-core');
const path = require('path');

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
    
    await page.screenshot({ path: 'logo_preview_watermark.png', fullPage: false });
    console.log('Capture du logo sauvegardée dans logo_preview_watermark.png');
    
    await page.close();
  } catch (e) {
    console.error('Erreur :', e.message);
    console.log('Tentative de lancement d\'une instance autonome de Chrome...');
    // Si Chrome MCP n'est pas ouvert, on peut essayer d'utiliser puppeteer pour lancer chrome si possible, ou juste renvoyer l'erreur
  } finally {
    if (browser) browser.disconnect();
  }
})();
