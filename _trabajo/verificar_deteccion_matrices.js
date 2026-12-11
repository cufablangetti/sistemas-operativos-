// Verifica deteccion_matrices.html con la fig. 6-7 (Tanenbaum 6.4.2) y su variante
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u06-interbloqueos/visuales/deteccion_matrices.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module: {exports: {}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const e = M.EJEMPLOS.fig67, r = M.detectar(e.E, e.C, e.R, e.nombres);
t('fig 6-7: A = (2 1 0 0)', r.A0.join() === '2,1,0,0');
t('fig 6-7: orden P3, P2, P1', r.orden.join() === '2,1,0');
t('fig 6-7: sin interbloqueo', r.interbloqueados.length === 0);
const As = r.T.filter(p => p.linea === 2).map(p => p.A.join());
t('fig 6-7: A pasa a (2 2 2 0) y después a (4 2 2 1)', As[0] === '2,2,2,0' && As[1] === '4,2,2,1');
t('fig 6-7: explica por qué P1 no puede (CD-ROM)', r.T[1].msg.includes('P1 no: le falta CD-ROM'));
const v = M.EJEMPLOS.fig67v, rv = M.detectar(v.E, v.C, v.R, v.nombres);
t('variante: los tres interbloqueados', rv.interbloqueados.join() === 'P1,P2,P3' && rv.orden.length === 0);
t('error si C supera a E', !!M.detectar([1], [[1], [1]], [[0], [0]]).error);
// caso parcial: P1 y P2 se esperan, P3 libre
const p = M.detectar([1, 1], [[1, 0], [0, 1], [0, 0]], [[0, 1], [1, 0], [0, 0]]);
t('parcial: P3 termina, P1 y P2 interbloqueados', p.orden.join() === '2' && p.interbloqueados.join() === 'P1,P2');
const b1 = M.EJEMPLOS.fig612, rb = M.detectar(b1.E, b1.C, b1.R, b1.nombres);
t('fig 6-12: A = (1 0 2 0)', rb.A0.join() === '1,0,2,0');
t('fig 6-12: seguro empezando por D', rb.interbloqueados.length === 0 && rb.orden[0] === 3);
const b2 = M.EJEMPLOS.fig612e, rb2 = M.detectar(b2.E, b2.C, b2.R, b2.nombres);
t('fig 6-12 tras B y E con impresora: A = (1 0 0 0) e inseguro (nadie avanza)', rb2.A0.join() === '1,0,0,0' && rb2.orden.length === 0);
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } });
    pg.on('pageerror', x => errs.push(x.message));
    await pg.goto('file:///' + F.split(path.sep).join('/'));
    await pg.click('#fin');
    t(`${w}: fig 6-7 → sin interbloqueo`, (await pg.textContent('#estado')).includes('P3, P2, P1'));
    await pg.click('#ej67v'); await pg.click('#fin');
    t(`${w}: variante → INTERBLOQUEO`, (await pg.textContent('#estado')).includes('P1, P2, P3'));
    await pg.click('#ej67');
    await pg.fill('input[data-id="R,2,3"]', '1'); await pg.click('#fin');
    t(`${w}: editar R3 CD-ROM = 1 da el mismo interbloqueo`, (await pg.textContent('#estado')).includes('INTERBLOQUEO'));
    await pg.click('#ej612e'); await pg.click('#fin');
    t(`${w}: banquero 6-12 tras pedidos → INSEGURO (no interbloqueo)`, (await pg.textContent('#estado')).includes('INSEGURO'));
    await pg.click('#ej67');
    await pg.selectOption('#n', '4'); await pg.click('#fin');
    t(`${w}: agregar un proceso no rompe`, (await pg.$$('#filas tr')).length === 5);
    const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
