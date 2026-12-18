/*
 * Gera public/SENGE-BA-2024-2027.pdf a partir da rota #imprimir.
 * Requer o build em dist/ (npm run build). Usa Playwright + Chromium.
 * Páginas de 16 × 9 polegadas, margens zero, fundos impressos, texto e vetores preservados.
 */
const fs = require('node:fs');
const path = require('node:path');
const { serve } = require('./serve.cjs');

let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  ({ chromium } = require('@playwright/test'));
}

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT = path.join(ROOT, 'public', 'SENGE-BA-2024-2027.pdf');

(async () => {
  if (!fs.existsSync(path.join(DIST, 'index.html'))) {
    console.error('dist/ não encontrado. Rode npm run build antes de npm run pdf.');
    process.exit(1);
  }
  const server = await serve(DIST);
  const { port } = server.address();
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1536, height: 864 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`http://127.0.0.1:${port}/#imprimir`, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => window.__PRINT_READY__ === true, null, { timeout: 30000 });
    await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
    const count = await page.locator('.print-page').count();
    if (count !== 22) throw new Error(`Esperadas 22 lâminas na rota de impressão, encontradas ${count}.`);
    if (errors.length) throw new Error('Erros na página: ' + errors.join('; '));
    await page.pdf({
      path: OUT,
      width: '16in',
      height: '9in',
      margin: { top: '0', right: '0', bottom: '0', left: '0' },
      printBackground: true,
      displayHeaderFooter: false,
      preferCSSPageSize: true,
      tagged: true,
      outline: false,
    });
    // Copia para dist/ para que o build atual já sirva o arquivo novo.
    fs.copyFileSync(OUT, path.join(DIST, path.basename(OUT)));
    const kb = Math.round(fs.statSync(OUT).size / 1024);
    console.log(`PDF gerado: ${path.relative(ROOT, OUT)} (${kb} KB, ${count} lâminas)`);
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
