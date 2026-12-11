// Verifica guardado_contexto_asm.html: el intérprete deja a P2 exactamente como estaba y a P1 a salvo
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../unidades/u02-procesos/visuales/guardado_contexto_asm.html');
const src = fs.readFileSync(F, 'utf8').match(/<script id="motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module: {exports: {}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };
const h = v => v.toString(16).toUpperCase();

// ---------- 8086
let n = M.instrucciones('e86').length, s = M.estadoEn('e86', n);
const p2 = {AX: 0x2111, BX: 0x2222, CX: 0x2333, DX: 0x2444, SI: 0x2555, DI: 0x2666, BP: 0x2777, DS: 0x2888, ES: 0x2999, IP: 0x0240, CS: 0x2000, FLAGS: 0x0202, SS: 0x6000, SP: 0x0100};
t('8086: al final, los 14 registros son los de P2', Object.entries(p2).every(([r, v]) => s.r[r].v === v));
t('8086: y todos tienen dueño P2 (verde)', Object.keys(p2).every(r => s.r[r].o === 'P2'));
t('8086: BCP de P1 guarda SP = 00E8h y SS = 5000h', s.m[0x8300].v === 0xE8 && s.m[0x8302].v === 0x5000);
const orden = ['FLAGS', 'CS', 'IP', 'AX', 'BX', 'CX', 'DX', 'SI', 'DI', 'BP', 'DS', 'ES'];
const p1 = {FLAGS: 0x0202, CS: 0x1000, IP: 0x0105, AX: 0x1111, BX: 0x1222, CX: 0x1333, DX: 0x1444, SI: 0x1555, DI: 0x1666, BP: 0x1777, DS: 0x1888, ES: 0x1999};
t('8086: la pila de P1 tiene FLAGS, CS, IP y los 9 registros, en orden', orden.every((r, i) => { const c = s.m[0x50000 + 0xFE - 2 * i]; return c && c.v === p1[r] && c.n === r; }));
t('8086: P1 LISTO y P2 EJECUCIÓN', s.estado.P1 === 'Listo' && s.estado.P2 === 'Ejecución' && s.cpu === 'P2');
const iHW = M.estadoEn('e86', 1);
t('8086: el hardware solo apila 3 palabras (SP 0100h → 00FAh) y apaga IF', iHW.r.SP.v === 0xFA && ((iHW.r.FLAGS.v >> 9) & 1) === 0);
const iPush = M.estadoEn('e86', 10);
t('8086: después de los 9 PUSH, SP = 00E8h', iPush.r.SP.v === 0xE8);
const insts = M.instrucciones('e86'), iMovSP = insts.findIndex(l => l.asm === 'MOV SP, [BX]');
t('8086: MOV SP, [BX] deja SS:SP en la pila de P2 (6000:00E8)', (() => { const e = M.estadoEn('e86', iMovSP + 1); return e.r.SS.v === 0x6000 && e.r.SP.v === 0xE8; })());
t('8086: antes del planificador, actual apunta a P1; después, a P2', (() => {
  const i = insts.findIndex(l => l.asm === 'CALL planificador'); return M.estadoEn('e86', i).m[0x8100].v === 0x300 && M.estadoEn('e86', i + 1).m[0x8100].v === 0x310; })());
t('8086: cada instrucción tiene qué hace y para qué', insts.every(l => l.que && l.pq && l.com));

// ---------- x86 32 bits
n = M.instrucciones('e386').length; s = M.estadoEn('e386', n);
const q2 = {EAX: 0x2111, EBX: 0x2222, ECX: 0x2333, EDX: 0x2444, ESI: 0x2555, EDI: 0x2666, EBP: 0x2777, EIP: 0x5240, ESP: 0x6FF0, CR3: 0x200000, EFLAGS: 0x0202};
t('x86: al final, registros y CR3 son los de P2', Object.entries(q2).every(([r, v]) => s.r[r].v === v));
t('x86: TLB vacío (todas las entradas inválidas)', s.tlb.every(e => e.ok === 0));
t('x86: FPU con el valor de P2 y el de P1 guardado en su BCP', s.fpu.v === 2.71 && s.m[0x8310].v === 3.14);
t('x86: BCP de P1 guarda ESP de kernel = 8FC4h', s.m[0x8300].v === 0x8FC4);
const kHW = M.estadoEn('e386', 1);
t('x86: el hardware cambia a la pila de kernel y apila 5 valores (9000h → 8FECh)', kHW.r.ESP.v === 0x8FEC && kHW.m[0x8FFC].n === 'SS' && kHW.m[0x8FF8].v === 0x7FF0);
const kPA = M.estadoEn('e386', 2);
t('x86: PUSHAD baja ESP 32 bytes y apila el ESP de antes', kPA.r.ESP.v === 0x8FCC && kPA.m[0x8FD8].n === 'ESP' && kPA.m[0x8FD8].v === 0x8FEC && kPA.m[0x8FE8].n === 'EAX');
const ins3 = M.instrucciones('e386'), iCR3 = ins3.findIndex(l => l.asm === 'MOV CR3, EAX');
t('x86: el TLB tiene traducciones justo antes de MOV CR3 y se vacía justo después',
  M.estadoEn('e386', iCR3).tlb.every(e => e.ok === 1) && M.estadoEn('e386', iCR3 + 1).tlb.every(e => e.ok === 0));
t('x86: P2 vuelve a modo usuario con su pila de usuario (SS = 23h)', s.r.SS.v === 0x23 && s.r.CS.v === 0x1B && s.cpu === 'P2');

(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  for (const w of [1200, 380]) {
    const p = await b.newPage({ viewport: { width: w, height: 900 } });
    p.on('pageerror', e => errs.push(e.message));
    await p.goto('file:///' + F.split(path.sep).join('/'));
    t(`${w}: al inicio actual → BCP de P1`, (await p.textContent('#actual')).includes('BCP de P1'));
    await p.click('#sig');
    t(`${w}: primer paso = hardware`, (await p.textContent('#porque')).includes('HARDWARE'));
    await p.click('#sig');
    t(`${w}: segundo paso resalta PUSH AX en el código`, (await p.textContent('#codigo .ln.act')).includes('PUSH AX'));
    t(`${w}: hay celdas marcadas como cambio`, (await p.$$('.cambio')).length > 0);
    await p.click('#fin');
    t(`${w}: al final actual → BCP de P2`, (await p.textContent('#actual')).includes('BCP de P2'));
    t(`${w}: al final, la CPU tiene a P2`, (await p.textContent('#cpuEn')).includes('P2'));
    await p.click('#escenarios button[data-e="e386"]');
    t(`${w}: escenario x86 muestra la MMU`, await p.isVisible('#tarjetaMmu'));
    await p.click('#fin');
    t(`${w}: x86 al final, TLB tachado`, (await p.$$('.tlb tr.inv')).length === 3);
    await p.click('#codigo .ln[data-i="3"]');
    t(`${w}: tocar una línea salta a ese paso`, (await p.textContent('#contador')).includes('Instrucción 3'));
    const sw = await p.evaluate(() => document.documentElement.scrollWidth);
    t(`${w}: sin scroll horizontal (${sw})`, sw <= w);
  }
  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await b.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
