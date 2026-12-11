// Verifica tres_formas_es.html contra el ejemplo resuelto 1 del documento (500 caracteres, 100 car/s, 20 us)
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u05-entrada-salida/visuales/tres_formas_es.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module:{exports:{}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const c500 = 'x'.repeat(500);
const p = M.simular('prog', c500, 100, 20).totales, i = M.simular('int', c500, 100, 20).totales, d = M.simular('dma', c500, 100, 20).totales;
t('impresión 5 s en las tres', [p, i, d].every(x => Math.abs(x.totalMs - 5000) < 1e-6));
t('programada: 0 interrupciones, CPU 5 s', p.ints === 0 && Math.abs(p.cpuMs - 5000) < 1e-6);
t('interrupciones: 500 y 10 ms (0,2 %)', i.ints === 500 && Math.abs(i.cpuMs - 10) < 1e-9 && Math.abs(i.porc - 0.2) < 1e-9);
t('DMA: 1 interrupción y 0,02 ms', d.ints === 1 && Math.abs(d.cpuMs - 0.02) < 1e-9);
for (const m of ['prog', 'int', 'dma']) {
  const r = M.simular(m, 'ABCDEFGH', 100, 20);
  t(`${m}: imprime ABCDEFGH completo`, r.P.at(-1).impreso === 'ABCDEFGH');
  t(`${m}: el contador de interrupciones final coincide`, r.P.at(-1).ints === r.totales.ints);
}
const ri = M.simular('int', 'ABCDEFGH', 100, 20).P;
t('interrupciones: el proceso termina LISTO', ri.at(-1).proc === 'LISTO');
t('interrupciones: queda BLOQUEADO mientras imprime', ri[3].proc === 'BLOQUEADO');
t('programada: nunca hay CPU para otro proceso', !M.simular('prog', 'ABC', 100, 20).P.some(x => x.cpu === 'otro'));
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } });
    pg.on('pageerror', e => errs.push(e.message));
    await pg.goto('file:///' + F.split(path.sep).join('/'));
    await pg.click('#fin');
    t(`${w}: programada al final avisa 0 interrupciones`, (await pg.textContent('#estado')).includes('0 interrupción'));
    await pg.selectOption('#modo', 'int'); await pg.click('#fin');
    t(`${w}: por interrupciones 8`, (await pg.textContent('#estado')).includes('8 interrupción'));
    await pg.click('#ej');
    t(`${w}: tabla del ejemplo de 500`, (await pg.textContent('#tabla')).includes('5000.0 ms') && (await pg.textContent('#tabla')).includes('10.000 ms'));
    const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
