// Verifica deteccion_ciclos.html contra el recorrido del libro (fig. 6-5, Tanenbaum 6.4.1) y los ciclos de 3
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u06-interbloqueos/visuales/deteccion_ciclos.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module: {exports: {}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const r = M.traza('fig65');
const Ls = r.T.map(p => p.L.join(','));
t('fig 6-5: desde R pasa por L = [R, A, S]', Ls.includes('R,A,S') && r.T.find(p => p.L.join() === 'R,A,S').raiz === 'R');
t('fig 6-5: S es punto muerto y vuelve a A', r.T.some(p => p.raiz === 'R' && p.L.join() === 'R,A' && p.msg.includes('punto muerto')));
t('fig 6-5: raíz R termina sin ciclo', r.T.some(p => p.raiz === 'R' && p.fin));
t('fig 6-5: llega a L = [B, T, E, V, G, U, D]', Ls.includes('B,T,E,V,G,U,D'));
t('fig 6-5: desde D prueba S primero (punto muerto)', Ls.includes('B,T,E,V,G,U,D,S'));
t('fig 6-5: L final = [B, T, E, V, G, U, D, T]', Ls[Ls.length - 1] === 'B,T,E,V,G,U,D,T');
t('fig 6-5: interbloqueados D, E, G', r.interbloqueados.join() === 'D,E,G');
t('fig 6-5: el ciclo es T → E → V → G → U → D → T', r.ciclo.join() === 'T,E,V,G,U,D,T');
t('fig 6-5: raíces probadas R, A, B', [...new Set(r.T.map(p => p.raiz))].join() === 'R,A,B');
const c = M.traza('ciclo3');
t('ciclo3: interbloqueo con A, B, C', c.interbloqueados.join() === 'A,B,C');
t('ciclo3: L = [R1, A, R2, B, R3, C, R1]', c.T[c.T.length - 1].L.join() === 'R1,A,R2,B,R3,C,R1');
const a = M.traza('arreglado');
t('arreglado: sin ciclo', a.ciclo === null && a.interbloqueados.length === 0);
t('arreglado: prueba las 6 raíces', new Set(a.T.map(p => p.raiz)).size === 6);
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    await p.click('#sig');
    t(`${w}: primer paso resalta la línea 2`, (await p.textContent('#cod .ln.act')).startsWith('2.'));
    await p.click('#fin');
    t(`${w}: al final dice INTERBLOQUEO con D, E, G`, (await p.textContent('#estado')).includes('D, E, G'));
    t(`${w}: 6 arcos rojos en el grafo`, (await p.$$('#grafo line[stroke="var(--fal)"]')).length === 6);
    await p.selectOption('#esc', 'arreglado'); await p.click('#fin');
    t(`${w}: arreglado → no hay interbloqueo`, (await p.textContent('#estado')).includes('no hay interbloqueo'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
