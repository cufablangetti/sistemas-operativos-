// Verifica el bloque de notas personales de visuales/mapa_conceptual.html
const fs = require('fs'), vm = require('vm'), path = require('path');
const F = path.resolve(__dirname, '../visuales/mapa_conceptual.html');
const html = fs.readFileSync(F, 'utf8');
let ok = 0, mal = 0; const t = (n, c) => { c ? ok++ : mal++; console.log(c ? 'OK  ' : 'FALLA', n); };

// ---- motor puro
const src = html.match(/<script id="notas-motor">([\s\S]*?)<\/script>/)[1];
const ctx = {module: {exports: {}}}; vm.createContext(ctx); vm.runInContext(src, ctx);
const M = ctx.module.exports;
t('clave con id propio = id', M.clave('u6-coffman', 'u6', 'x') === 'u6-coffman');
t('clave sin id = ancestro|texto normalizado', M.clave('', 'u6-grafo', '  Grafo  de HOLT ') === 'u6-grafo|grafo de holt');
t('clave ignora acentos', M.clave('', 'u6', 'Exclusión') === M.clave('', 'u6', 'exclusion'));
const a = [{id: 'n1', clave: 'k', texto: 'vieja', creada: '1', editada: '1'}];
const b = [{id: 'n1', clave: 'k', texto: 'nueva', creada: '1', editada: '2'}, {id: 'n2', clave: 'k', texto: 'otra', creada: '3', editada: '3'}];
const f = M.fusionar(a, b);
t('fusionar: gana la editada más reciente y suma las nuevas', f.length === 2 && f[0].texto === 'nueva');
t('fusionar: una lápida más nueva borra en la otra PC', M.fusionar(b, [{id: 'n2', clave: 'k', borrada: true, texto: '', editada: '9'}]).find(n => n.id === 'n2').borrada === true);
let err = false; try { M.validar({x: 1}); } catch (e) { err = true; } t('validar rechaza un JSON ajeno', err);

// ---- navegador
(async () => {
  const { chromium } = require(path.join(process.env.APPDATA, 'npm/node_modules/@playwright/mcp/node_modules/playwright-core'));
  const br = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
  const errs = [];
  const ctxB = await br.newContext({ viewport: { width: 1200, height: 900 } });
  const p = await ctxB.newPage(); p.on('pageerror', e => errs.push(e.message)); p.on('dialog', d => d.accept());
  const url = 'file:///' + F.split(path.sep).join('/');
  await p.goto(url);
  t('hay un 💬 por línea del mapa', (await p.$$eval('.btn-nota', x => x.length)) > 2000);
  t('botón «Mis notas (0)»', (await p.textContent('#notas-boton')).includes('(0)'));

  // seleccionar «Exclusión mutua» dentro de la rama de Coffman de la U6 y comentar
  await p.evaluate(() => {
    const el = document.getElementById('u6-coffman'); for (let q = el; q; q = q.parentElement) if (q.tagName === 'DETAILS') q.open = true; el.querySelectorAll('details').forEach(d => d.open = true);
    el.scrollIntoView();
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const i = n.nodeValue.indexOf('Exclusión mutua'); if (i >= 0) { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 15);
      const s = getSelection(); s.removeAllRanges(); s.addRange(r); break; } }
    document.dispatchEvent(new MouseEvent('mouseup', {bubbles: true}));
  });
  await p.waitForSelector('#nota-flot', { state: 'visible' });
  t('al seleccionar aparece «💬 Comentar»', true);
  await p.click('#nota-flot');
  await p.fill('#nota-dlg-txt', 'Ex = un recurso, un dueño');
  await p.click('#nota-dlg-guardar');
  const nota = await p.$('#u6-coffman .mi-nota');
  t('la nota queda a la vista dentro de la rama marcada', !!nota && await nota.isVisible());
  t('muestra mi texto y la cita', (await nota.textContent()).includes('Ex = un recurso, un dueño') && (await nota.textContent()).includes('«Exclusión mutua»'));
  t('subraya el fragmento seleccionado', (await p.$$eval('#u6-coffman .subr', x => x.map(e => e.textContent))).includes('Exclusión mutua'));
  t('contador «Mis notas (1)»', (await p.textContent('#notas-boton')).includes('(1)'));

  // nota con el 💬 de una línea sin id (hoja)
  const hoja = await p.evaluate(() => { const li = [...document.querySelectorAll('#mapa li')].find(l => !l.id && l.querySelector(':scope > .linea') && l.textContent.includes('Inseguro ≠ interbloqueo'));
    if (!li) return null; for (let q = li; q; q = q.parentElement) if (q.tagName === 'DETAILS') q.open = true; li.querySelector(':scope > .btn-nota').click(); return li.dataset.clave; });
  await p.fill('#nota-dlg-txt', 'repasar con fig 6-10');
  await p.click('#nota-dlg-guardar');
  t('nota en una hoja sin id (clave ancestro|texto)', !!hoja && hoja.includes('|') && (await p.$$eval('.mi-nota', x => x.length)) === 2);

  // persiste al recargar
  await p.reload();
  t('después de recargar siguen las 2 notas', (await p.$$eval('.mi-nota', x => x.length)) === 2);

  // editar y borrar
  await p.evaluate(() => { const el = document.getElementById('u6-coffman'); for (let q = el; q; q = q.parentElement) if (q.tagName === 'DETAILS') q.open = true; el.querySelectorAll('details').forEach(d => d.open = true); });
  await p.click('#u6-coffman .mi-nota button[data-acc="editar"]');
  await p.fill('#nota-dlg-txt', 'Ex-Con-No-Cir: editada');
  await p.click('#nota-dlg-guardar');
  t('editar cambia el texto', (await p.textContent('#u6-coffman .mi-nota')).includes('editada'));
  const abierto = await p.evaluate(() => document.querySelector('#u6-coffman > details') ? document.querySelector('#u6-coffman > details').open : true);
  t('tocar la nota no cierra la rama', abierto);

  // panel y salto
  await p.click('#notas-boton');
  t('el panel lista las notas', (await p.$$eval('#notas-lista li', x => x.length)) === 2);

  // archivo simulado (File System Access)
  await p.evaluate(() => {
    window.__escrito = ''; const h = { name: 'mis_notas_mapa.json', kind: 'file',
      getFile: async () => new Blob([JSON.stringify({version: 1, notas: [{id: 'nX', clave: 'u6-grafo', cita: '', texto: 'nota de la otra PC', creada: '0', editada: '0'}]})]),
      createWritable: async () => ({ write: async s => { window.__escrito = s; }, close: async () => {} }),
      requestPermission: async () => 'granted', queryPermission: async () => 'granted' };
    window.showOpenFilePicker = async () => [h];
  });
  await p.click('#notas-vincular');
  await p.waitForFunction(() => window.__escrito.length > 0);
  const esc = JSON.parse(await p.evaluate(() => window.__escrito));
  t('guarda en el archivo elegido, fusionando las de la otra PC', esc.notas.filter(n => !n.borrada).length === 3);
  t('la nota que vino del archivo se ve en su rama', (await p.$$eval('#u6-grafo .mi-nota', x => x.map(e => e.textContent).join())).includes('otra PC'));
  t('el estado dice que guarda en el archivo', (await p.textContent('#notas-estado')).includes('mis_notas_mapa.json'));

  await p.click('#u6-coffman .mi-nota button[data-acc="borrar"]');
  t('borrar saca la nota', (await p.$$('#u6-coffman .mi-nota')).length === 0);
  t('el borrado también va al archivo (lápida)', JSON.parse(await p.evaluate(() => window.__escrito)).notas.some(n => n.borrada));

  // capturas: pegar una imagen grande (Ctrl+V) en una nota nueva
  await p.evaluate(() => { const el = document.getElementById('u6-grafo'); for (let q = el; q; q = q.parentElement) if (q.tagName === 'DETAILS') q.open = true;
    (el.querySelector(':scope > details > summary > .btn-nota') || el.querySelector(':scope > .btn-nota')).click(); });
  await p.fill('#nota-dlg-txt', 'mirá el grafo de la fig 6-5');
  await p.evaluate(async () => {
    const c = document.createElement('canvas'); c.width = 3000; c.height = 1500; const g = c.getContext('2d');
    g.fillStyle = '#c33'; g.fillRect(0, 0, 3000, 1500); g.fillStyle = '#fff'; g.font = '200px sans-serif'; g.fillText('captura', 200, 800);
    const b = await new Promise(ok => c.toBlob(ok, 'image/png'));
    const dt = new DataTransfer(); dt.items.add(new File([b], 'cap.png', {type: 'image/png'}));
    document.getElementById('nota-dlg').dispatchEvent(new ClipboardEvent('paste', {clipboardData: dt, bubbles: true}));
  });
  await p.waitForSelector('#nota-dlg-imgs img');
  t('pegar con Ctrl+V muestra la miniatura en el editor', true);
  await p.click('#nota-dlg-guardar');
  const im = await p.$('#u6-grafo .mi-nota .imgs img');
  t('la captura se ve dentro de la nota', !!im && await im.isVisible());
  const dim = await p.evaluate(() => new Promise(ok => { const i = new Image(); i.onload = () => ok([i.naturalWidth, i.naturalHeight]);
    i.src = document.querySelector('#u6-grafo .mi-nota .imgs img').src; }));
  t(`se achica a 1400 px de ancho (${dim})`, dim[0] === 1400 && dim[1] === 700);
  const src = await im.getAttribute('src');
  t(`se guarda comprimida en WebP (${Math.round(src.length / 1024)} KB)`, src.startsWith('data:image/webp') && src.length < 300000);
  await im.click();
  t('tocar la captura la abre en grande', await p.isVisible('#nota-zoom'));
  await p.click('#nota-zoom');
  const escImg = JSON.parse(await p.evaluate(() => window.__escrito)).notas.find(n => (n.imgs || []).length);
  t('la captura también va al archivo de notas', !!escImg && escImg.imgs[0].startsWith('data:image/webp'));
  // con el botón (selector de archivo)
  await p.click('#u6-grafo .mi-nota:has(.imgs) button[data-acc="editar"]');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAIAAAD91JpzAAAAFklEQVR4nGP8z8DAwMDAxMDAwMDAAAANHQEDasKb6QAAAABJRU5ErkJggg==', 'base64');
  await p.setInputFiles('#nota-dlg-file', { name: 'chica.png', mimeType: 'image/png', buffer: png });
  await p.waitForFunction(() => document.querySelectorAll('#nota-dlg-imgs img').length === 2);
  await p.click('#nota-dlg-imgs .mini button');   // quita la primera
  await p.click('#nota-dlg-guardar');
  t('agregar con el botón y quitar con ✕', (await p.$$eval('#u6-grafo .mi-nota .imgs img', x => x.map(i => i.naturalWidth))).join() === '2');
  await p.reload();
  await p.waitForSelector('#u6-grafo .mi-nota .imgs img', { state: 'attached' });
  t('después de recargar la captura sigue (IndexedDB)', true);

  // búsqueda existente sigue andando
  await p.fill('#buscar', 'banquero'); await p.waitForTimeout(400);
  t('el buscador sigue funcionando', (await p.textContent('#estado')).includes('coincidencias'));

  // móvil y modo oscuro
  const m = await br.newPage({ viewport: { width: 375, height: 800 }, colorScheme: 'dark' });
  m.on('pageerror', e => errs.push(e.message));
  await m.goto(url);
  await m.evaluate(() => localStorage.setItem('mapa_conceptual_notas_v1', JSON.stringify([{id: 'n1', clave: 'u6-coffman', cita: '', texto: 'una nota larga '.repeat(20), creada: '1', editada: '1'}])));
  await m.reload();
  await m.evaluate(() => { const el = document.getElementById('u6-coffman'); for (let q = el; q; q = q.parentElement) if (q.tagName === 'DETAILS') q.open = true; el.querySelectorAll('details').forEach(d => d.open = true); });
  await m.click('#notas-boton');
  const sw = await m.evaluate(() => document.documentElement.scrollWidth);
  t(`375 px: sin scroll horizontal con nota y panel (${sw})`, sw <= 375);
  const fondo = await m.$eval('#u6-coffman .mi-nota', e => getComputedStyle(e).backgroundColor);
  t(`modo oscuro: la nota usa el fondo oscuro (${fondo})`, fondo === 'rgb(58, 50, 16)');

  t('sin errores JS', errs.length === 0); if (errs.length) console.log(errs);
  await br.close(); console.log(`\n${ok} OK, ${mal} fallos`);
})();
