// Verifica prevencion.html: respuestas de la practica segun fig. 6-14, y que la pagina no tenga errores ni scroll
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u06-interbloqueos/visuales/prevencion.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module: {exports: {}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const esp = [0, 1, 3, 1, 2, 2, 3];
t('7 escenarios con la condición correcta', M.ESCENARIOS.map(e => e.ok).join() === esp.join());
t('spool → exclusión mutua', M.responder(0, 0).correcta && !M.responder(0, 2).correcta);
t('numeración → espera circular', M.responder(6, 3).correcta);
const html = fs.readFileSync(F, 'utf8');
t('la tabla de la fig. 6-14 tiene las 4 filas', ['Poner todo en spool', 'Solicitar todos los recursos al principio', 'Quitar los recursos', 'Ordenar los recursos en forma numérica'].every(x => html.includes(x)));
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    await p.click('#opciones button[data-k="0"]');
    t(`${w}: escenario 1 correcto → ✅`, (await p.textContent('#porque')).includes('Correcto'));
    await p.click('#sig'); await p.click('#opciones button[data-k="0"]');
    t(`${w}: escenario 2 mal → explica`, (await p.textContent('#porque')).includes('Contención y espera'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
