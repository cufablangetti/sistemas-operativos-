// Verifica dma_interrupciones.html: pasos del DMA (sin DMA, robo de ciclo, ráfaga), prioridades y precisas
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u05-entrada-salida/visuales/dma_interrupciones.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module:{exports:{}}, JSON}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
for (const n of [2, 4, 8]) {
  const sin = M.pasosDMA('sin', n, 1000).at(-1), robo = M.pasosDMA('robo', n, 1000).at(-1), raf = M.pasosDMA('rafaga', n, 1000).at(-1);
  t(`n=${n} sin DMA: 1 interrupción, CPU copia ${n}`, sin.ints === 1 && sin.cpuCopias === n && sin.adq === 0);
  t(`n=${n} robo: 1 interrupción, ${n} adquisiciones, 0 copias de CPU`, robo.ints === 1 && robo.adq === n && robo.cpuCopias === 0);
  t(`n=${n} ráfaga: 1 interrupción, 1 adquisición`, raf.ints === 1 && raf.adq === 1 && raf.cpuCopias === 0);
  t(`n=${n} memoria completa en los tres`, [sin, robo, raf].every(s => s.mem.every((x, i) => x === 'W' + i)));
  t(`n=${n} DMA termina con cuenta 0 y dirección 1000+n`, robo.dmaCuenta === 0 && robo.dmaDir === 1000 + n);
}
const robo4 = M.pasosDMA('robo', 4, 1000);
t('robo: 2 + 4×3 + 1 = 15 pasos', robo4.length === 15);
t('la cuenta baja de a 1', robo4.filter(s => s.linea === 5).map(s => s.dmaCuenta).join() === '3,2,1,0');
const ord = M.ordenInterrupciones([{nombre:'Disco', linea:6}, {nombre:'Teclado', linea:1}, {nombre:'Reloj', linea:0}]);
t('prioridad: reloj, teclado, disco', ord.map(d => d.nombre).join() === 'Reloj,Teclado,Disco');
const pi = M.pasosInterrupciones([{nombre:'Disco', linea:6}, {nombre:'Teclado', linea:1}]);
t('interrupciones: 1 + 2×5 pasos', pi.length === 11);
t('se atiende primero el teclado', pi.filter(x => x.atendido).map(x => x.atendido).join() === 'Teclado,Disco');
t('el disco sigue pendiente mientras se atiende el teclado', pi[3].pend.includes('Disco'));
const E = M.ESC_PREC;
t('fig 5-6a precisa', M.propiedades(E.a.insts, E.a.pc, true).precisa);
const rb = M.propiedades(E.b.insts, E.b.pc, true);
t('fig 5-6b imprecisa (falla 2 y 3)', !rb.precisa && !rb.p2 && !rb.p3);
const rc = M.propiedades(E.c.insts, E.c.pc, true);
t('escenario c: falla solo la 3', !rc.precisa && rc.p1 && rc.p2 && !rc.p3 && rc.p4);
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    await p.click('#fin');
    t(`${w}: robo de ciclo termina con 4 adquisiciones`, (await p.textContent('#nAdq')) === '4' && (await p.textContent('#est')).includes('1 interrupción'));
    await p.selectOption('#modo', 'rafaga'); await p.click('#fin');
    t(`${w}: ráfaga 1 adquisición`, (await p.textContent('#nAdq')) === '1');
    await p.click('#t2'); await p.click('#iFin');
    t(`${w}: orden teclado → disco`, (await p.textContent('#iOrden')).includes('1. Teclado') && (await p.textContent('#iOrden')).includes('2. Disco'));
    await p.click('#t3'); await p.selectOption('#pEsc', 'b');
    t(`${w}: imprecisa`, (await p.textContent('#pProps')).includes('IMPRECISA'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
