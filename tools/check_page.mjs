// Acceptance walk-through for the page, driven over the Chrome DevTools Protocol.
//
// Prerequisites:
//   1. Chrome / Edge started with --remote-debugging-port=9333 (any one page is enough)
//   2. this repo served locally:  python -m http.server 8765   (from the repo root)
//
// Usage:
//   node tools/check_page.mjs [http://127.0.0.1:8765/index.html]
//
// Writes screenshots/qa-results.json and prints a one-line summary per check.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(HERE, '..', 'screenshots', 'qa-results.json');
const BASE = process.argv[2] || 'http://127.0.0.1:8765/index.html';
const PORT = 9333;

const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
const pageTarget = list.find((t) => t.type === 'page');
if (!pageTarget) throw new Error('no page target on Chrome debugging port ' + PORT);
const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));

let nextId = 1;
const pending = new Map();
const problems = [];
ws.addEventListener('message', (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const p = pending.get(m.id);
    pending.delete(m.id);
    m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result);
  }
  if (m.method === 'Runtime.exceptionThrown') {
    problems.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text));
  }
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
    problems.push('console.error: ' + m.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
  }
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') {
    problems.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
  }
});
const send = (method, params = {}) => {
  const id = nextId++;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
};
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result?.value;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const waitFor = async (expr, ms = 8000) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if (await evaluate(`!!(${expr})`)) return true;
    await sleep(120);
  }
  return false;
};
const shotHash = async () => {
  const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 70, fromSurface: true });
  return crypto.createHash('md5').update(Buffer.from(data, 'base64')).digest('hex');
};
const viewport = (width, height, mobile, dpr) =>
  send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: dpr, mobile });
const open = async (url) => {
  problems.length = 0;
  await send('Page.navigate', { url });
  await sleep(400);
  const ready = await waitFor(
    "document.querySelector('#panel .scene-title') && document.querySelector('#loader').classList.contains('is-hidden')"
  );
  await sleep(900);
  return ready;
};
const rectOf = (sel) => evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return null;const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];})()`);
const centerOf = async (sel) => {
  const r = await rectOf(sel);
  if (!r) throw new Error('missing ' + sel);
  return [r[0] + r[2] / 2, r[1] + r[3] / 2];
};
const mouse = (type, x, y, extra = {}) =>
  send('Input.dispatchMouseEvent', Object.assign({ type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 }, extra));

const results = { url: BASE, checkedAt: new Date().toISOString(), desktop: {}, mobile: {}, problems: [] };
await send('Page.enable');
await send('Runtime.enable');
await send('Log.enable');

/* ---------------------------------------------------------------- desktop */
await viewport(1440, 900, false, 1);
const coverReady = await open(BASE);
results.desktop.cover = await evaluate(`(()=>{
  const c=document.getElementById('cover').getBoundingClientRect();
  return { ready: ${coverReady}, coverOpen: document.body.classList.contains('cover-open'),
    coverRect: [Math.round(c.left),Math.round(c.top),Math.round(c.width),Math.round(c.height)],
    viewport: [innerWidth, innerHeight],
    sceneButtons: document.querySelectorAll('#cover [data-enter]').length,
    chapterButtons: document.querySelectorAll('#chapters .chapter').length,
    coverTitle: document.querySelector('.cover-title')?.textContent || '' };
})()`);

// enter the first scene from the cover
await (async () => { const [x, y] = await centerOf('#enter-btn'); await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y); })();
await waitFor("!document.body.classList.contains('cover-open') && document.querySelector('#panel .scene-title')", 4000);
await sleep(900);
results.desktop.enter = await evaluate(`(()=>{
  const p=document.getElementById('panel').getBoundingClientRect();
  return { title: document.querySelector('#panel .scene-title')?.textContent,
    coverOpen: document.body.classList.contains('cover-open'),
    panelRect: [Math.round(p.x),Math.round(p.y),Math.round(p.width),Math.round(p.height)],
    hotspots: document.querySelectorAll('#hotspots .hotspot').length,
    loaderHidden: document.getElementById('loader').classList.contains('is-hidden') };
})()`);

// every chapter, in order
results.desktop.scenes = [];
for (const id of ['tiantai', 'huangshan', 'huashan', 'lijiang', 'jizushan']) {
  await evaluate(`document.querySelector('#chapters .chapter[data-scene="${id}"]').click()`);
  await waitFor(`document.querySelector('#panel .scene-title') && document.querySelector('#chapters .chapter[aria-current="true"]')?.dataset.scene === '${id}'`, 6000);
  await sleep(800);
  results.desktop.scenes.push(await evaluate(`(()=>({
    id: '${id}',
    title: document.querySelector('#panel .scene-title')?.textContent,
    sub: document.querySelector('.scene-sub')?.textContent,
    quote: document.querySelector('#panel .scene-quote')?.textContent?.slice(0, 26),
    active: document.querySelector('#chapters .chapter[aria-current="true"]')?.dataset.scene,
    canvasLabel: document.getElementById('gl').getAttribute('aria-label'),
    hotspots: document.querySelectorAll('#hotspots .hotspot').length
  }))()`));
}

// hotspot on the current (jizushan) scene -> opens the quote card -> back
await evaluate(`document.querySelector('#hotspots .hotspot[data-index="0"]')?.click()`);
await waitFor("document.querySelector('#panel .hotspot-title')", 3000);
results.desktop.hotspot = await evaluate(`(()=>({
  title: document.querySelector('#panel .hotspot-title')?.textContent,
  quote: document.querySelector('#panel .scene-quote')?.textContent?.slice(0, 30),
  back: !!document.querySelector('#panel .back-btn')
}))()`);
await evaluate(`document.querySelector('#panel .back-btn')?.click()`);
await sleep(500);
results.desktop.hotspot.backToScene = await evaluate(`document.querySelector('#panel .scene-title')?.textContent || null`);

// guided tour toggle
const tourState = async () => evaluate(`(()=>({pressed: document.getElementById('tour-btn').getAttribute('aria-pressed'), label: document.getElementById('tour-btn').textContent.trim()}))()`);
const before = await tourState();
await evaluate(`document.getElementById('tour-btn').click()`);
await sleep(400);
const during = await tourState();
await evaluate(`document.getElementById('tour-btn').click()`);
await sleep(300);
const after = await tourState();
results.desktop.tour = { before, during, after };

// drag + wheel actually move the view
await sleep(600);
const h0 = await shotHash();
await mouse('mousePressed', 520, 420);
for (let i = 1; i <= 12; i++) await mouse('mouseMoved', 520 + i * 22, 420, { buttons: 1 });
await mouse('mouseReleased', 520 + 12 * 22, 420);
await sleep(900);
const h1 = await shotHash();
await send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 520, y: 420, deltaX: 0, deltaY: -240 });
await sleep(900);
const h2 = await shotHash();
results.desktop.dragChangesView = h0 !== h1;
results.desktop.wheelChangesView = h1 !== h2;

// keyboard: number key switches scene, R resets view
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: '3', code: 'Digit3', text: '3' });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: '3', code: 'Digit3' });
const keyOk = await waitFor(`document.querySelector('#panel .scene-title')?.textContent === '华山'`, 5000);
await sleep(700);
results.desktop.keyboard = { digit3SwitchesToHuashan: keyOk, titleAfter: await evaluate(`document.querySelector('#panel .scene-title')?.textContent || null`) };

// epilogue modal + Esc
await evaluate(`document.getElementById('about-btn').click()`);
await sleep(600);
results.desktop.aboutOpen = await evaluate(`(()=>{const a=document.getElementById('about');const c=a.querySelector('.modal-card').getBoundingClientRect();return {hidden:a.hidden, card:[Math.round(c.x),Math.round(c.y),Math.round(c.width),Math.round(c.height)], focus:document.activeElement?.id||null, timeline:document.querySelectorAll('.tl-item').length};})()`);
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
await sleep(500);
results.desktop.aboutClosed = await evaluate(`document.getElementById('about').hidden`);

results.desktop.problems = problems.slice();

/* ----------------------------------------------------------------- mobile */
await viewport(390, 844, true, 2);
const coverReadyM = await open(BASE);
results.mobile.cover = await evaluate(`(()=>{const c=document.getElementById('cover').getBoundingClientRect();const copy=document.querySelector('.cover-copy').getBoundingClientRect();return { ready: ${coverReadyM}, coverOpen: document.body.classList.contains('cover-open'), innerW: innerWidth, scrollW: document.documentElement.scrollWidth, copy:[Math.round(copy.x),Math.round(copy.y),Math.round(copy.width),Math.round(copy.height)], coverH: Math.round(c.height) };})()`);
await evaluate(`document.getElementById('enter-btn').click()`);
await waitFor("!document.body.classList.contains('cover-open') && document.querySelector('#panel .scene-title')", 4000);
await sleep(1000);
results.mobile.scene = await evaluate(`(()=>{
  const r=(s)=>{const e=document.querySelector(s);if(!e)return null;const b=e.getBoundingClientRect();return [Math.round(b.x),Math.round(b.y),Math.round(b.width),Math.round(b.height)];};
  return { title: document.querySelector('#panel .scene-title')?.textContent, innerW: innerWidth, scrollW: document.documentElement.scrollWidth,
    panel: r('#panel'), nav: r('#chapters'), topbar: r('.topbar'), hintHidden: getComputedStyle(document.getElementById('hint')).display === 'none',
    hotspots: document.querySelectorAll('#hotspots .hotspot').length };
})()`);

// compact card: short by default, quote/intro hidden, 展开全文 shown
results.mobile.compact = await evaluate(`(()=>{
  const p=document.getElementById('panel'); const r=p.getBoundingClientRect();
  const q=p.querySelector('.scene-quote'); const m=p.querySelector('.panel-more');
  const hidden=(s)=>getComputedStyle(p.querySelector(s)).display==='none';
  return { height: Math.round(r.height), viewportRatio: +(r.height/innerHeight).toFixed(3),
    quoteHidden: getComputedStyle(q).display==='none', introHidden: hidden('.scene-intro'), listHidden: hidden('.hs-list'), nextHidden: hidden('.panel-next'),
    moreVisible: getComputedStyle(m).display!=='none', moreText: m.textContent.replace(/\\s+/g,' ').trim() };
})()`);

// tap 展开全文 -> full text visible, taller sheet, scrollable
await evaluate(`document.querySelector('#panel .panel-more').click()`);
await sleep(650);
results.mobile.expanded = await evaluate(`(()=>{
  const p=document.getElementById('panel'); const r=p.getBoundingClientRect();
  return { height: Math.round(r.height), isOpen: p.classList.contains('is-open'),
    quoteVisible: getComputedStyle(p.querySelector('.scene-quote')).display!=='none',
    listVisible: getComputedStyle(p.querySelector('.hs-list')).display!=='none',
    moreHidden: getComputedStyle(p.querySelector('.panel-more')).display==='none',
    scrollable: p.scrollHeight > p.clientHeight + 2 };
})()`);

// the round "—" button folds the open sheet back to the compact card
await evaluate(`document.querySelector('#panel .panel-close').click()`);
await sleep(650);
results.mobile.folded = await evaluate(`(()=>{
  const p=document.getElementById('panel'); const r=p.getBoundingClientRect();
  return { height: Math.round(r.height), isOpen: p.classList.contains('is-open'), collapsed: p.classList.contains('collapsed') };
})()`);

// marker card on mobile still shows its full text
await evaluate(`document.querySelector('#hotspots .hotspot[data-index="0"]').click()`);
await waitFor("document.querySelector('#panel .hotspot-title')", 3000);
await sleep(700);
results.mobile.hotspot = await evaluate(`(()=>{
  const p=document.getElementById('panel'); const r=p.getBoundingClientRect();
  return { title: p.querySelector('.hotspot-title')?.textContent, height: Math.round(r.height), isHotspot: p.classList.contains('is-hotspot'),
    quoteVisible: getComputedStyle(p.querySelector('.scene-quote')).display!=='none', pager: !!p.querySelector('.hs-pager') };
})()`);
await evaluate(`document.querySelector('#panel .back-btn').click()`);
await sleep(700);
results.mobile.backFromHotspot = await evaluate(`(()=>{
  const p=document.getElementById('panel'); const r=p.getBoundingClientRect();
  return { title: p.querySelector('.scene-title')?.textContent, height: Math.round(r.height), isHotspot: p.classList.contains('is-hotspot') };
})()`);

await evaluate(`document.getElementById('about-btn').click()`);
await sleep(600);
results.mobile.about = await evaluate(`(()=>{const a=document.getElementById('about');const c=a.querySelector('.modal-card').getBoundingClientRect();return { hidden: a.hidden, card:[Math.round(c.x),Math.round(c.y),Math.round(c.width),Math.round(c.height)], modalScrollH: a.scrollHeight, innerW: innerWidth, scrollW: document.documentElement.scrollWidth };})()`);
await evaluate(`document.getElementById('about-close').click()`);
await sleep(400);
results.mobile.aboutClosed = await evaluate(`document.getElementById('about').hidden`);
results.mobile.problems = problems.slice();

results.problems = results.desktop.problems.concat(results.mobile.problems);
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(results, null, 2) + '\n');

/* ----------------------------------------------------------------- report */
const d = results.desktop, m = results.mobile;
const line = (label, ok, note = '') => console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}${note ? '  — ' + note : ''}`);
line('cover shows, 5 scenes + epilogue in nav', d.cover.coverOpen && d.cover.sceneButtons === 5 && d.cover.chapterButtons === 6, `cover ${d.cover.coverRect[2]}x${d.cover.coverRect[3]}`);
line('enter first scene', d.enter.title === '天台山' && !d.enter.coverOpen && d.enter.hotspots === 3, `panel ${d.enter.panelRect.join(',')}`);
line('all five scenes + 3 hotspots each', d.scenes.every((s) => s.title && s.active === s.id && s.hotspots === 3), d.scenes.map((s) => s.title).join(' / '));
line('hotspot card + back', !!d.hotspot.title && !!d.hotspot.back && d.hotspot.backToScene === d.scenes[4].title, d.hotspot.title);
line('tour toggle', d.tour.before.pressed === 'false' && d.tour.during.pressed === 'true' && d.tour.after.pressed === 'false');
line('drag moves the view', d.dragChangesView);
line('wheel zooms', d.wheelChangesView);
line('key 3 -> 华山', d.keyboard.digit3SwitchesToHuashan);
line('epilogue opens and closes on Esc', !d.aboutOpen.hidden && d.aboutClosed === true, `timeline ${d.aboutOpen.timeline}`);
line('mobile: cover fits, no h-scroll', m.cover.coverOpen && m.cover.innerW === m.cover.scrollW, `${m.cover.innerW}px`);
line('mobile: panel below scene, nav at bottom', !!m.scene.panel && m.scene.innerW === m.scene.scrollW, `panel ${m.scene.panel?.join(',')}`);
line('mobile: compact card ~2/3 of the old sheet', m.compact.height >= 150 && m.compact.height <= 192 && m.compact.quoteHidden && m.compact.introHidden && m.compact.listHidden && m.compact.moreVisible, `${m.compact.height}px = ${Math.round(m.compact.viewportRatio * 100)}% of screen, "${m.compact.moreText}"`);
line('mobile: 展开全文 reveals quote + markers', m.expanded.isOpen && m.expanded.quoteVisible && m.expanded.listVisible && m.expanded.moreHidden && m.expanded.height > m.compact.height + 120, `${m.expanded.height}px${m.expanded.scrollable ? ', scrolls' : ''}`);
line('mobile: — folds back to the compact card', m.folded.height === m.compact.height && !m.folded.isOpen && !m.folded.collapsed);
line('mobile: marker card keeps its full text', m.hotspot.isHotspot && m.hotspot.quoteVisible && m.hotspot.pager, `${m.hotspot.title}, ${m.hotspot.height}px`);
line('mobile: back from marker returns to compact', m.backFromHotspot.title === '天台山' && m.backFromHotspot.height === m.compact.height);
line('mobile: epilogue scrolls', !m.about.hidden && m.about.modalScrollH > 900, `scrollH ${m.about.modalScrollH}`);
line('no console errors', m.problems.length === 0 && d.problems.length === 0, results.problems.slice(0, 3).join(' | '));
console.log('wrote', OUT);
ws.close();
process.exit(results.problems.length ? 1 : 0);
