// Verifica es_linux_windows.html contra Tanenbaum 10.5 (mayor/menor, tablas) y 11.7 (IoCallDriver, compleción inversa)
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u05-entrada-salida/visuales/es_linux_windows.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module:{exports:{}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const d = M.decodificar('brw-rw---- 1 root disk 8, 1 nov 22 09:00 sda1');
t('sda1: bloques, mayor 8, menor 1', d.tipo === 'b' && d.mayor === 8 && d.menor === 1 && d.especial);
const c = M.decodificar('crw-rw-rw- 1 root root 1, 3 nov 22 09:00 null');
t('null: caracteres, 1,3', c.tipo === 'c' && c.mayor === 1 && c.menor === 3);
t('archivo común: no especial, campo = tamaño', (() => { const r = M.decodificar('-rw-r--r-- 1 ana ana 2048 nov 22 09:00 notas.txt'); return !r.especial && r.tam === '2048'; })());
t('línea inválida = error', !!M.decodificar('hola').error);
const L = M.recorrido('linux');
t('Linux: tipo/mayor/menor antes de la tabla', L.pasos.findIndex(p => p.celdas.mayor === 8) < L.pasos.findIndex(p => p.celdas.tabla));
t('Linux: caché antes del planificador y del driver', (() => { const k = L.pasos.map(p => p.capa); return k.indexOf(2) < k.indexOf(3) && k.indexOf(3) < k.indexOf(4); })());
t('Linux: el menor se pasa al driver', L.pasos.some(p => /menor=1/.test(p.celdas.llamada || '')));
t('Linux: termina con read = 4096', L.pasos.at(-1).fin && L.pasos.at(-1).celdas.llamada === 'read = 4096');
const W = M.recorrido('win'), cap = W.pasos.map(p => p.capa);
t('Windows: baja filtro → función → bus', cap.indexOf(2) < cap.indexOf(3) && cap.indexOf(3) < cap.indexOf(4));
const iHw = cap.indexOf(5), sube = cap.slice(iHw + 1);
t('Windows: compleción sube al revés (función, filtro, hilo)', sube.join() === '3,2,0');
t('Windows: el bus deja el IRP PENDIENTE', W.pasos.some(p => p.capa === 4 && p.celdas.estado === 'PENDIENTE'));
t('Windows: termina COMPLETO', W.pasos.at(-1).celdas.estado === 'COMPLETO');
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    t(`${w}: dos paneles con + y −`, (await p.$$('.panel')).length === 2 && (await p.$$('.masmenos .menos')).length === 4);
    await p.click('#t2'); for (let k = 0; k < 8; k++) await p.click('#sig');
    t(`${w}: Linux termina en 8 pasos`, (await p.textContent('#estado2')).includes('8 pasos'));
    await p.selectOption('#esc', 'win'); for (let k = 0; k < 6; k++) await p.click('#sig');
    t(`${w}: Windows paso 6 = PENDIENTE en el bus`, (await p.textContent('#celdas')).includes('PENDIENTE') && !!(await p.$('.nivel.act')) && (await p.textContent('.nivel.act')).includes('bus'));
    await p.click('#t3'); await p.click('[data-l^="crw--w"]');
    t(`${w}: tty0 = caracteres, mayor 4`, (await p.textContent('#dec')).includes('CARACTERES') && (await p.textContent('#dec')).includes('MAYOR: 4'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
