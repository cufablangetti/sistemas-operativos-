// Verifica orden_adquisicion.html: fig. 6-2(a) nunca se traba, 6-2(b) sí con A,B,A,B; productor con down invertidos se traba
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u06-interbloqueos/visuales/orden_adquisicion.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module:{exports:{}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const corre = (esc, seq) => { let s = M.nuevo(esc); for (const p of seq) s = M.paso(s, p).s; return s; };
const d = corre('distinto', [0, 1, 0, 1]);
t('6-2(b): A,B,A,B → interbloqueo', M.interbloqueado(d) && d.bloq[0] === 'recurso_2' && d.bloq[1] === 'recurso_1');
t('6-2(b): A tiene recurso_1 y B tiene recurso_2', d.tiene[0].join() === 'recurso_1' && d.tiene[1].join() === 'recurso_2');
const d2 = corre('distinto', [0, 0, 0, 0, 0, 1, 1, 1, 1, 1]);
t('6-2(b): A completo y después B → terminan los dos', d2.fin[0] && d2.fin[1]);
t('6-2(b): existe un intercalado malo', M.hayIntercaladoMalo('distinto'));
t('6-2(a): NO existe ningún intercalado que se trabe', !M.hayIntercaladoMalo('igual'));
const i = corre('igual', [0, 1]);
t('6-2(a): B se bloquea en recurso_1 (no en recurso_2)', i.bloq[1] === 'recurso_1' && i.tiene[1].length === 0);
const i2 = corre('igual', [0, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1]);
t('6-2(a): intercalado del botón termina con los dos', i2.fin[0] && i2.fin[1] && !M.interbloqueado(i2));
t('6-2(a): el up despierta al dormido y le da el recurso', (() => { const s = corre('igual', [0, 1, 0, 0, 0, 0]); return s.tiene[1].includes('recurso_1') && !s.bloq[1] && s.sems.recurso_1 === 0; })());
const pc = corre('prodcons', [0, 0, 1, 1]);
t('prodcons invertido: productor duerme con mutex, consumidor duerme en mutex', M.interbloqueado(pc) && pc.bloq[0] === 'vacias' && pc.bloq[1] === 'mutex');
t('prodcons: hay intercalado malo', M.hayIntercaladoMalo('prodcons'));
t('un proceso bloqueado no avanza', M.paso(d, 0).nada === true);
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    await p.click('#peor');
    t(`${w}: intercalado desafortunado → INTERBLOQUEO`, (await p.textContent('#estado')).includes('INTERBLOQUEO'));
    t(`${w}: botones deshabilitados`, await p.isDisabled('#pA') && await p.isDisabled('#pB'));
    t(`${w}: grafo con 2 arcos rojos`, (await p.$$('#grafo line[stroke="var(--fal)"]')).length === 2);
    await p.selectOption('#esc', 'igual'); await p.click('#peor');
    t(`${w}: mismo orden → terminan`, (await p.textContent('#estado')).includes('terminaron'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
