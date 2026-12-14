import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/instrument-sans/latin-400.css';
import '@fontsource/instrument-sans/latin-500.css';
import '@fontsource/geist-mono/latin-400.css';
import './calendar.css';
import { YEAR, MONTHS, EXTRA } from './months.js';
import { holidays } from './holidays.js';

// A wall calendar: the photo page hangs above the rings, the grid page below.
// Flipping forward lifts the grid page over the rings; its back is next month's photo.
// Flipping back pulls the photo page down; its back is last month's grid.

const $ = (s, el = document) => el.querySelector(s);
const NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cal = $('.cal'), topSlot = $('.slot.top'), botSlot = $('.slot.bottom'), rings = $('.rings'), ticks = $('.ticks'), sr = $('p.sr');
const days = holidays(YEAR);
for (const [k, v] of Object.entries(EXTRA)) {
  const [m, d] = k.split('-').map(Number), e = typeof v === 'string' ? { name: v, short: v } : v;
  (days[`${m - 1}-${d}`] ||= []).push({ off: true, short: e.short || e.name, name: e.name });
}
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rand = (seed) => { let s = (seed * 2654435761) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const src = (i, w) => `/calendar/${String(i + 1).padStart(2, '0')}-${w}.webp`;

// ------------------------------------------------------------------ pages
// a ring drawn by hand around a date: a little more than one turn, never quite round
function ring(seed) {
  const r = rand(seed), a0 = r() * 6.283, turn = 6.283 * (1.08 + r() * 0.12), tilt = (r() - 0.5) * 0.5, n = 26, pts = [];
  for (let k = 0; k <= n; k++) {
    const t = k / n, a = a0 + t * turn, rad = 1 + (r() - 0.5) * 0.05 + t * 0.09;
    const x = Math.cos(a) * 44 * rad, y = Math.sin(a) * 38 * rad;
    pts.push([50 + x * Math.cos(tilt) - y * Math.sin(tilt), 50 + x * Math.sin(tilt) + y * Math.cos(tilt)]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let k = 0; k < n; k++) {
    const p0 = pts[Math.max(k - 1, 0)], p1 = pts[k], p2 = pts[k + 1], p3 = pts[Math.min(k + 2, n)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1.map((v) => v.toFixed(1))} ${c2.map((v) => v.toFixed(1))} ${p2.map((v) => v.toFixed(1))}`;
  }
  return `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><path pathLength="1" d="${d}"/></svg>`;
}

function photoPage(i) {
  const r = rand(i + 11), m = MONTHS[i];
  const tilt = ((r() - 0.5) * 1.6).toFixed(2);
  // tape: one strip across the top, or two across the corners
  const tape = r() < 0.5
    ? `<i class="tape" style="left:${(44 + r() * 12).toFixed(1)}%;top:0;--tr:${((r() - 0.5) * 6).toFixed(1)}deg"></i>`
    : `<i class="tape" style="left:3%;top:4%;--tr:${(-38 - r() * 8).toFixed(1)}deg"></i><i class="tape" style="left:97%;top:4%;--tr:${(38 + r() * 8).toFixed(1)}deg"></i>`;
  const el = document.createElement('div');
  el.className = 'page photo-page';
  el.innerHTML = `<figure class="print" style="--tilt:${tilt}deg">
      <img src="${src(i, 800)}" srcset="${src(i, 800)} 800w, ${src(i, 1400)} 1400w" sizes="(max-width: 640px) 92vw, 680px" width="1400" height="933" alt="${esc(m.alt || '')}" draggable="false" decoding="async">${tape}
    </figure>${m.title ? `<figcaption>${esc(m.title)}</figcaption>` : ''}<i class="holes"></i>`;
  return el;
}

function gridPage(i, inked = false) {
  const first = new Date(YEAR, i, 1).getDay(), count = new Date(YEAR, i + 1, 0).getDate();
  const rows = Math.ceil((first + count) / 7), now = new Date();
  let cells = '';
  for (let c = 0; c < rows * 7; c++) {
    const d = c - first + 1;
    if (d < 1 || d > count) { cells += '<div class="day empty"></div>'; continue; }
    const hs = days[`${i}-${d}`] || [], off = hs.some((h) => h.off);
    const today = now.getFullYear() === YEAR && now.getMonth() === i && now.getDate() === d;
    const title = hs.map((h) => h.name).join(', ');
    cells += `<div class="day${off ? ' off' : ''}${today ? ' today' : ''}"${title ? ` title="${esc(title)}"` : ''}>
      <b>${d}${off ? ring(i * 40 + d) : ''}</b>${hs.length ? `<small><span class="l">${esc(hs.map((h) => h.name).join(' · '))}</span><span class="s">${esc(hs.map((h) => h.short).join(' · '))}</span></small>` : ''}</div>`;
  }
  const el = document.createElement('div');
  el.className = 'page grid-page' + (inked ? ' inked' : '');
  el.innerHTML = `<i class="holes"></i>
    <div class="head"><h2>${NAMES[i]}</h2><span class="year">${YEAR}</span></div>
    <div class="dow" aria-hidden="true">${'SMTWTFS'.split('').map((l) => `<span>${l}</span>`).join('')}</div>
    <div class="days" style="--rows:${rows}">${cells}</div>`;
  return el;
}

const put = (slot, page) => slot.replaceChildren(page);
const decoded = (page) => { const img = $('img', page); return img ? Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 400))]) : Promise.resolve(); };
const ink = (page) => requestAnimationFrame(() => requestAnimationFrame(() => page.classList.add('inked')));

// ------------------------------------------------------------------ layout
let W = 0, H = 0, R = 0;
let tall = false;   // a short window (zoomed in, or a phone on its side): keep the text readable and let the page scroll
function layout() {
  const vw = innerWidth, vh = innerHeight, narrow = vw < 640;
  const chrome = narrow ? 44 + 40 + 16 : 40 + 48 + 40;
  R = narrow ? 9 : 11;
  const half = (vh - chrome - R) / 2;
  if (narrow) { W = vw - 20; H = Math.max(Math.min(half, W * 1.2), W * 0.78); }
  else { W = Math.max(Math.min(860, vw * 0.9, half / 0.68), 440); H = W * 0.68; }
  tall = H > half + 8;
  document.documentElement.classList.toggle('tall', tall);
  W = Math.round(W); H = Math.round(H);
  const pitch = narrow ? 10 : 12, n = Math.floor((W * 0.9) / pitch);
  cal.style.cssText = `--w:${W}px;--h:${H}px;--r:${R}px;--pitch:${pitch}px;--band:${n * pitch}px`;
  if (rings.childElementCount !== n) rings.innerHTML = '<i></i>'.repeat(n);
  stack();
}

// the pages still to come peek out under the grid page
function stack() {
  const left = Math.min(MONTHS.length - 1 - idx, 8), s = [];
  for (let k = 1; k <= left; k++) s.push(`0 ${k * 1.6}px 0 ${k % 2 ? '#e4dfd4' : '#cfc9bc'}`);
  botSlot.style.setProperty('--stack', s.length ? s.join(',') + ',' : '');
}

// ------------------------------------------------------------------ flipping
let idx = initial(), leaf = null, dir = 0, theta = 0, vel = 0, raf = 0, wanted = null, onSettle = null;

function initial() {
  const h = location.hash.slice(1).toLowerCase(), i = NAMES.findIndex((n) => n.toLowerCase() === h);
  if (i >= 0) return i;
  const now = new Date();
  return now.getFullYear() < YEAR ? 0 : now.getFullYear() > YEAR ? 11 : now.getMonth();
}

function begin(d) {
  if (leaf) return false;
  const j = idx + d;
  if (j < 0 || j >= MONTHS.length) return false;
  dir = d; theta = 0; vel = 0;
  leaf = document.createElement('div');
  leaf.className = 'leaf ' + (d > 0 ? 'up' : 'down');
  const front = d > 0 ? gridPage(idx, true) : photoPage(idx), back = d > 0 ? photoPage(j) : gridPage(j, true);
  front.classList.add('face'); back.classList.add('face', 'back');
  leaf.append(front, back);
  cal.insertBefore(leaf, rings);
  if (d > 0) put(botSlot, gridPage(j)); else put(topSlot, photoPage(j));
  cal.classList.add('flipping');
  draw();
  return true;
}

function draw() {
  const t = Math.max(0, Math.min(180, theta)), lift = t / 180;
  leaf.style.transform = `rotateX(${dir > 0 ? t : -t}deg)`;
  leaf.style.setProperty('--front', (Math.min(1, t / 90) * 0.32).toFixed(3));
  leaf.style.setProperty('--back', (Math.max(0, (180 - t) / 90) * 0.32).toFixed(3));
  // shade on the page being uncovered, and on the page about to be covered
  const under = dir > 0 ? botSlot : topSlot, over = dir > 0 ? topSlot : botSlot;
  under.style.setProperty('--shade', (Math.max(0, 1 - lift * 1.6) * 0.38).toFixed(3));
  over.style.setProperty('--shade', (Math.max(0, lift * 1.6 - 0.6) * 0.38).toFixed(3));
}

// a spring that lets the page land with a small bounce
function settle(target, v0, fast = false) {
  vel = v0;
  cancelAnimationFrame(raf);
  const k = fast ? (Math.abs((wanted ?? idx) - idx) > 2 ? 0.0014 : 0.0007) : 0.00022, c = 2 * 0.7 * Math.sqrt(k);
  let last = performance.now();
  const step = (now) => {
    let dt = Math.min(32, now - last); last = now;
    while (dt > 0) {
      const h = Math.min(4, dt); dt -= h;
      vel += (k * (target - theta) - c * vel) * h;
      theta += vel * h;
      if (theta > 180) { theta = 180; vel = -Math.abs(vel) * 0.22; }
      if (theta < 0) { theta = 0; vel = Math.abs(vel) * 0.22; }
    }
    draw();
    if (Math.abs(target - theta) < 0.4 && Math.abs(vel) < 0.01) { theta = target; draw(); end(target === 180); }
    else raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
}

async function end(done) {
  const d = dir, l = leaf;
  if (done) {
    idx += d;
    if (d > 0) { const p = photoPage(idx); await decoded(p); put(topSlot, p); ink(botSlot.firstChild); }
    else put(botSlot, gridPage(idx, true));
    navigator.vibrate?.(6);
    announce();
  } else {
    if (d > 0) put(botSlot, gridPage(idx, true)); else put(topSlot, photoPage(idx));
  }
  topSlot.style.setProperty('--shade', 0); botSlot.style.setProperty('--shade', 0);
  l.remove(); leaf = null; dir = 0;
  cal.classList.remove('flipping');
  stack();
  const cb = onSettle; onSettle = null; cb?.();
  if (wanted !== null && wanted !== idx) flip(Math.sign(wanted - idx), true); else wanted = null;
}

function flip(d, fast = false) {
  if (leaf) return;
  if (still) { const j = idx + d; if (j < 0 || j >= MONTHS.length) return; idx = j; put(topSlot, photoPage(j)); put(botSlot, gridPage(j, true)); stack(); announce(); if (wanted !== null && wanted !== idx) flip(Math.sign(wanted - idx)); else wanted = null; return; }
  if (!begin(d)) { nudge(d); wanted = null; return; }
  settle(180, fast ? 1.4 : 0.75, fast);
}
const go = (i) => { if (i === idx && !leaf) return; wanted = i; if (!leaf) flip(Math.sign(i - idx), Math.abs(i - idx) > 1); };

// at either end of the year the page only gives a little
function nudge(d) {
  const page = (d > 0 ? botSlot : topSlot).firstChild;
  if (!page || still) return;
  page.animate([{ transform: 'rotateX(0)' }, { transform: `rotateX(${d > 0 ? 9 : -9}deg)` }, { transform: 'rotateX(0)' }],
    { duration: 420, easing: 'cubic-bezier(.3,.7,.4,1)' });
}

function announce() {
  sr.textContent = `${NAMES[idx]} ${YEAR}`;
  document.title = `${NAMES[idx]} ${YEAR} — Drewski Photos`;
  history.replaceState(null, '', '#' + NAMES[idx].toLowerCase());
  [...ticks.children].forEach((b, i) => { if (i === idx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  for (const j of [idx - 1, idx + 1]) if (j >= 0 && j < MONTHS.length) { const im = new Image(); im.sizes = innerWidth < 640 ? '92vw' : '680px'; im.srcset = `${src(j, 800)} 800w, ${src(j, 1400)} 1400w`; im.decode().catch(() => {}); }
}

// ------------------------------------------------------------------ input
let drag = null;
const stage = $('.stage');
stage.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || leaf || e.target.closest('.ticks')) return;
  drag = { x: e.clientX, y: e.clientY, t: e.timeStamp, pts: [[e.timeStamp, e.clientY]], on: false, edge: 0, slot: e.target.closest('.slot') };
  try { stage.setPointerCapture(e.pointerId); } catch {}
});
stage.addEventListener('pointermove', (e) => {
  if (!drag || tall) return;                              // dragging scrolls; a tap, the arrows and the ticks still flip
  const dy = e.clientY - drag.y, dx = e.clientX - drag.x;
  drag.pts.push([e.timeStamp, e.clientY]); if (drag.pts.length > 6) drag.pts.shift();
  if (!drag.on) {
    if (Math.abs(dy) < 8 || Math.abs(dy) < Math.abs(dx)) return;
    drag.on = true;
    const d = dy < 0 ? 1 : -1;
    if (!begin(d)) { drag.edge = d; }
    cal.classList.add('held');
  }
  if (drag.edge) {
    const page = (drag.edge > 0 ? botSlot : topSlot).firstChild, a = Math.min(12, Math.abs(dy) / 18);
    page.style.transform = `rotateX(${drag.edge > 0 ? a : -a}deg)`;
    return;
  }
  theta = Math.max(0, Math.min(180, (-dy * dir) / (H * 1.25) * 180));
  draw();
});
const release = (e) => {
  if (!drag) return;
  const g = drag; drag = null;
  cal.classList.remove('held');
  if (!g.on) {                                          // a tap: the grid page goes forward, the photo goes back
    if (e.type === 'pointerup' && e.timeStamp - g.t < 400 && g.slot) flip(g.slot === botSlot ? 1 : -1);
    return;
  }
  if (g.edge) {
    const page = (g.edge > 0 ? botSlot : topSlot).firstChild;
    page.style.transition = 'transform 360ms cubic-bezier(.3,1.4,.5,1)'; page.style.transform = '';
    setTimeout(() => { page.style.transition = ''; }, 380);
    return;
  }
  const [t0, y0] = g.pts[0], vy = (e.clientY - y0) / Math.max(16, e.timeStamp - t0);
  const v = (-vy * dir) / (H * 1.25) * 180;                // degrees per ms
  settle(theta + v * 160 > 80 ? 180 : 0, v);
};
stage.addEventListener('pointerup', release);
stage.addEventListener('pointercancel', release);

let wheel = 0, wheelLock = 0;
addEventListener('wheel', (e) => {
  if (e.ctrlKey || tall) return;                                  // a trackpad pinch: let the browser zoom
  e.preventDefault();
  if (leaf || e.timeStamp < wheelLock) { wheel = 0; return; }
  wheel += e.deltaY;
  if (Math.abs(wheel) > 40) { flip(wheel > 0 ? 1 : -1); wheel = 0; wheelLock = e.timeStamp + 700; }
}, { passive: false });

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key;
  if (tall && [' ', 'PageDown', 'PageUp'].includes(k)) return;
  if (k === ' ' && e.target.closest?.('button, a')) return;   // Space presses the month tick that has focus
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' ', 'j'].includes(k)) { e.preventDefault(); wanted = null; flip(1); }
  else if (['ArrowUp', 'ArrowLeft', 'PageUp', 'k'].includes(k)) { e.preventDefault(); wanted = null; flip(-1); }
  else if (k === 'Home') go(0);
  else if (k === 'End') go(MONTHS.length - 1);
});

ticks.innerHTML = NAMES.map((n) => `<button type="button" aria-label="${n}" title="${n}"><i></i></button>`).join('');
ticks.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) go([...ticks.children].indexOf(b)); });

addEventListener('hashchange', () => { const i = NAMES.findIndex((n) => n.toLowerCase() === location.hash.slice(1).toLowerCase()); if (i >= 0) go(i); });
addEventListener('resize', layout);

// ------------------------------------------------------------------ start
layout();
put(topSlot, photoPage(idx));
put(botSlot, gridPage(idx));
announce();
decoded(topSlot.firstChild).then(() => {
  document.documentElement.classList.add('ready');
  ink(botSlot.firstChild);
  // the first time, the grid page lifts a little by itself to show that it flips
  if (!still && idx < MONTHS.length - 1 && !sessionStorage.getItem('cal-peek')) {
    sessionStorage.setItem('cal-peek', 1);
    setTimeout(() => { if (!leaf && !drag && begin(1)) settle(0, 0.32); }, 1100);
  }
});
