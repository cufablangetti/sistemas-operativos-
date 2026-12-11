// Verifica relojes.html contra la fig. 5-34 y los ejemplos resueltos 11 a 14 del documento de la U5
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u05-entrada-salida/visuales/relojes.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module:{exports:{}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
t('fig 5-34: absolutos 4203, 4207, 4213, 4215, 4216', M.absolutos(4200, M.EJEMPLO).join() === '4203,4207,4213,4215,4216');
const ins = M.insertar(4200, M.EJEMPLO, 4210, 'x');
t('ej. 13: lista 3, 4, 3, 3, 2, 1', ins.lista.map(n => n.rel).join() === '3,4,3,3,2,1');
t('ej. 13: absolutos con 4210', M.absolutos(4200, ins.lista).join() === '4203,4207,4210,4213,4215,4216');
t('insertar al final no corrige a nadie', M.insertar(4200, M.EJEMPLO, 4230, 'y').lista.map(n => n.rel).join() === '3,4,6,2,1,14');
t('insertar al principio', M.insertar(4200, M.EJEMPLO, 4201, 'y').lista.map(n => n.rel).join() === '1,2,4,6,2,1');
t('alarma en el pasado = error', !!M.insertar(4200, M.EJEMPLO, 4200, 'y').error);
let e = {ahora: 4200, lista: M.EJEMPLO.map(n => ({...n})), proc: 'A', q0: 4, quantum: 4, cpu: {A: 0, B: 0}}, disparos = [], quanta = 0;
for (let i = 0; i < 16; i++){ const r = M.pulso(e); e = r.estado; r.eventos.forEach(v => v.tipo === 'alarma' ? disparos.push(e.ahora) : quanta++); }
t('las alarmas disparan en 4203, 4207, 4213, 4215, 4216', disparos.join() === '4203,4207,4213,4215,4216');
t('tras 3 pulsos «siguiente señal» = 4', (() => { let s = {ahora: 4200, lista: M.EJEMPLO.map(n => ({...n})), proc: 'A', q0: 4, quantum: 4, cpu: {A: 0, B: 0}}; for (let i = 0; i < 3; i++) s = M.pulso(s).estado; return s.lista[0].rel === 4; })());
t('quantum 4: 4 cambios en 16 pulsos y CPU 8/8', quanta === 4 && e.cpu.A === 8 && e.cpu.B === 8);
const p = M.programable(500, 32);
t('ej. 11: 2 ns y ≈ 8,6 s', Math.abs(p.pulsoNs - 2) < 1e-9 && p.maxS.toFixed(1) === '8.6');
const d = M.desborde(60, 32);
t('ej. 12: 828,5 días ≈ 2,27 años', d.dias.toFixed(1) === '828.5' && d.anios.toFixed(2) === '2.27');
t('ej. 12: en segundos ≈ 136 años', Math.round(d.aniosSeg) === 136);
t('ej. 14: 4,45 / 12 ≈ 37 %', Math.round(M.costoInterrupcion(12, 4.45).pct) === 37);
t('sondeo: latencia media = medio intervalo', M.latenciaSondeo(12) === 6);
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const pg = await b.newPage({ viewport: { width: w, height: 900 } });
    pg.on('pageerror', x => errs.push(x.message));
    await pg.goto('file:///' + F.split(path.sep).join('/'));
    await pg.click('#agregar');
    t(`${w}: insertar 4210 muestra 3,4,3,3,2,1`, (await pg.textContent('#porque')).includes('3, 4, 3, 3, 2, 1'));
    await pg.click('#reini'); for (let i = 0; i < 3; i++) await pg.click('#sig');
    t(`${w}: alarma en 4203 tras 3 pulsos`, (await pg.textContent('#porque')).includes('4203') && (await pg.textContent('#vSig')) === '4');
    await pg.click('#t2');
    t(`${w}: 8,6 s y 2,27 años`, (await pg.textContent('#cuentasP')).includes('8,59') && (await pg.textContent('#cuentasD')).includes('2,27'));
    await pg.click('#t3');
    t(`${w}: 37,1 % y estado mal`, (await pg.textContent('#cuentasI')).includes('37,1 %') && !!(await pg.$('#estadoI .mal')));
    const sw = await pg.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
