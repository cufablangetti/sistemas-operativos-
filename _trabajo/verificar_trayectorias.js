// Verifica trayectorias.html (fig. 6-8): zona insegura = cuadro I1-I2 x I5-I6, interbloqueo en la esquina, evasion en t
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u06-interbloqueos/visuales/trayectorias.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module: {exports: {}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports, I = M.I;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const inseguros = [];
for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (M.valido(x, y) && !M.seguro(x, y)) inseguros.push(x + ',' + y);
const caja = []; for (let x = I.I1; x < I.I2; x++) for (let y = I.I5; y < I.I6; y++) caja.push(x + ',' + y);
t('inseguros = exactamente el cuadro I1–I2 × I5–I6 (' + inseguros.join(' ') + ')', inseguros.sort().join() === caja.sort().join());
t('interbloqueo en la esquina (I2−1, I6−1)', M.interbloqueado(I.I2 - 1, I.I6 - 1));
t('interbloqueo solo en un punto', (() => { let c = 0; for (let x = 0; x <= 10; x++) for (let y = 0; y <= 10; y++) if (M.valido(x, y) && M.interbloqueado(x, y)) c++; return c === 1; })());
t('el origen p es seguro', M.seguro(0, 0));
t('zonas de exclusión mutua inválidas', !M.valido(I.I1, I.I6) && !M.valido(I.I2, I.I5));
t('en t=(3,1) B puede avanzar sin evasión → entra a zona insegura', M.paso(3, 1, 'B', false).ok && !M.seguro(3, 2));
t('en t con evasión, el SO niega a B', M.paso(3, 1, 'B', true).negado === true);
t('en t con evasión, A sí puede avanzar', M.paso(3, 1, 'A', true).ok);
// con evasion siempre se llega a u eligiendo cualquier proceso habilitado
t('con evasión, ningún camino aleatorio se interbloquea', (() => { for (let k = 0; k < 500; k++){ let x = 0, y = 0, n = 0;
  while (!(x === 10 && y === 10) && n++ < 100){ const ps = ['A', 'B'].filter(p => M.paso(x, y, p, true).ok); if (!ps.length) return false;
    const r = M.paso(x, y, ps[Math.floor(Math.random() * ps.length)], true); x = r.x; y = r.y; } if (!(x === 10 && y === 10)) return false; } return true; })());
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    await p.click('#libro');
    t(`${w}: ruta del libro termina en t = (3, 1)`, (await p.textContent('#recs')).includes('(3, 1)'));
    await p.click('#pB');
    t(`${w}: sin evasión, B entra a INSEGURO`, (await p.textContent('#estado')).includes('INSEGURO'));
    await p.click('#pA');
    t(`${w}: A bloqueado por el trazador`, (await p.textContent('#porque')).includes('BLOQUEADO'));
    await p.click('#pB');
    t(`${w}: avanzando se llega al INTERBLOQUEO`, (await p.textContent('#estado')).includes('INTERBLOQUEO'));
    await p.click('#libro'); await p.check('#evitar'); await p.click('#pB');
    t(`${w}: con evasión, el SO suspende a B`, (await p.textContent('#porque')).includes('INSEGURO') && (await p.textContent('#recs')).includes('(3, 1)'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
