/* The front walk game (owner, Dec 27 2026: "have people clear the snow in the front walk to earn 5% off their first clean").
   Winter: shovel and snow. Spring: hose and mud. Summer: broom and sand. Fall: leaf blower and leaves.
   Preview any season with ?season=winter|spring|summer|fall. The win is remembered in this browser; the quote form sends it along (site.js). */
(() => {
  const home = document.querySelector('.home'), house = document.querySelector('.house'), grab = document.getElementById('grab');
  if (!home || !house || !grab) return;
  const f = home.dataset.f, still = matchMedia('(prefers-reduced-motion:reduce)').matches, mq = matchMedia('(max-width:620px)'), one = matchMedia('(max-width:900px)');
  const T = {
    winter: { tool: 'shovel', t: 'Grab the shovel', s: 'Clear our front walk and get 5% off your first clean.', w: 'Nice shoveling!', a: 'Shovel it again' },
    spring: { tool: 'hose', t: 'Grab the hose', s: 'Wash the mud off our front walk and get 5% off your first clean.', w: 'Squeaky clean!', a: 'Wash it again' },
    summer: { tool: 'broom', t: 'Grab the broom', s: 'Sweep the sand off our front walk and get 5% off your first clean.', w: 'Nice sweeping!', a: 'Sweep it again' },
    fall: { tool: 'blower', t: 'Grab the leaf blower', s: 'Clear the leaves off our front walk and get 5% off your first clean.', w: 'Not a leaf left!', a: 'Blow them again' }
  }[f];
  // tools, drawn standing up with the working end at the top, 200 x 440, working point at 100,50
  const WOOD = '<linearGradient id="wd" x1="0" x2="1"><stop offset="0" stop-color="#8a5a2c"/><stop offset=".4" stop-color="#d9a566"/><stop offset="1" stop-color="#7b4d24"/></linearGradient>';
  const GRN = '<linearGradient id="gr" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#4fa566"/><stop offset=".5" stop-color="#2b7540"/><stop offset="1" stop-color="#1c5230"/></linearGradient>';
  const BLK = '<linearGradient id="bk" x1="0" x2="1"><stop offset="0" stop-color="#22282a"/><stop offset=".35" stop-color="#5d6669"/><stop offset="1" stop-color="#1a1f21"/></linearGradient>';
  const ART = {
    shovel: `<defs>${WOOD}${GRN}</defs><rect x="93" y="110" width="14" height="270" rx="6" fill="url(#wd)"/><path d="M70 372h60l-8 44a10 10 0 0 1-10 8H88a10 10 0 0 1-10-8z" fill="url(#gr)"/><path d="M84 386h32l-4 24H88z" fill="#13301d" opacity=".55"/><path d="M30 14Q100 0 170 14l-6 92q-2 14-18 18l-34 8h-24l-34-8q-16-4-18-18z" fill="url(#gr)"/><path d="M30 14Q100 0 170 14l-1 9Q100 9 31 23z" fill="#dfe5e6"/><path d="M62 34v70M88 30v88M112 30v88M138 34v70" stroke="#17462a" stroke-width="5" stroke-linecap="round" opacity=".5"/><path d="M44 30l5 68" stroke="#a7dcb3" stroke-width="5" stroke-linecap="round" opacity=".55"/>`,
    broom: `<defs>${WOOD}${GRN}<linearGradient id="br" y2="1" x2="0"><stop offset="0" stop-color="#f0cf86"/><stop offset="1" stop-color="#b9832f"/></linearGradient></defs><rect x="93" y="96" width="14" height="330" rx="7" fill="url(#wd)"/><rect x="93" y="410" width="14" height="18" rx="7" fill="#2b7540"/><path d="M14 12l8-6 8 5 9-6 8 6 9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6 9-6 9 6 7-4 6 5-8 62H22z" fill="url(#br)"/><path d="M34 14l3 56M52 12l2 58M70 13l1 57M88 12v58M106 12v58M124 13l-1 57M142 12l-2 58M160 13l-3 57" stroke="#94651f" stroke-width="2.5" opacity=".6"/><rect x="14" y="66" width="172" height="30" rx="9" fill="url(#gr)"/><path d="M24 73h150" stroke="#a7dcb3" stroke-width="4" stroke-linecap="round" opacity=".5"/><path d="M82 92h36l-6 26H88z" fill="#1c5230"/>`,
    blower: `<defs>${GRN}${BLK}</defs><path d="M80 44h40l8 200H72z" fill="url(#bk)"/><path d="M72 30q28-10 56 0l-6 26H78z" fill="url(#bk)"/><ellipse cx="100" cy="30" rx="28" ry="8" fill="#0c0f10"/><path d="M58 236h84q26 6 26 44v44q0 34-34 34H66q-34 0-34-34v-44q0-38 26-44z" fill="url(#gr)"/><circle cx="100" cy="296" r="32" fill="#173f25"/><g stroke="#4fa566" stroke-width="5" stroke-linecap="round"><path d="M80 284h40M74 296h52M80 308h40"/></g><path d="M62 356v36q0 20 20 20h36q20 0 20-20v-36" fill="none" stroke="url(#bk)" stroke-width="16"/><rect x="142" y="250" width="20" height="26" rx="6" fill="#f5c842"/>`,
    hose: `<defs>${GRN}${BLK}</defs><path d="M84 60h32l6 60H78z" fill="url(#bk)"/><rect x="78" y="44" width="44" height="22" rx="8" fill="#f5c842"/><path d="M76 116h48v66a16 16 0 0 1-16 16H92a16 16 0 0 1-16-16z" fill="url(#gr)"/><path d="M124 128q30 8 26 58" stroke="#22282a" stroke-width="11" fill="none" stroke-linecap="round"/><rect x="82" y="194" width="36" height="26" rx="5" fill="#c9922c"/>`
  };
  const svg = (k, x = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 440" width="200" height="440" ${x}>${ART[k]}</svg>`;
  grab.innerHTML = `<svg viewBox="0 0 200 226" aria-hidden="true"><g transform="rotate(32 100 113) translate(48 12) scale(.5)">${ART[T.tool]}</g></svg><span><b>${T.t}</b>${T.s}</span>`; grab.hidden = false;
  const toolImg = new Image(), snow = new Image(); toolImg.src = f === 'winter' ? 'img/house/shovel.webp' : 'data:image/svg+xml,' + encodeURIComponent(svg(T.tool));

  const box = document.createElement('div'); box.className = 'walk'; box.id = 'walk';
  box.innerHTML = '<img class="lw" alt=""><img class="st" alt=""><canvas aria-hidden="true"></canvas><div class="wk"></div>';
  house.after(box);
  const [lw, st] = box.querySelectorAll('img'), cv = box.querySelector('canvas'), g = cv.getContext('2d'), hud = box.querySelector('.wk');
  const load = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

  let W, H, D, S, Y0, geo, cover, shade, pts, leaves, bits, won, on, crew, cur = null, last = null, tilt = 0, raf = 0, prev = 0, used = 0, near = false, shown = -1;
  const rnd = (a, b) => a + Math.random() * (b - a), mk = () => { const c = document.createElement('canvas'); c.width = Math.round(W * D); c.height = Math.round(H * D); const x = c.getContext('2d'); x.scale(D, D); return [c, x]; };
  // the canvas starts geo.E above the box, so it reaches the front steps. S is where the path begins, Y0 the first bit not hidden by the quote button
  const lft = y => (geo.l - geo.a * (y / W - geo.E)) * W, rgt = y => (geo.r + geo.b * (y / W - geo.E)) * W, wide = y => rgt(y) - lft(y);
  const blade = y => (.4 * wide(H) + .6 * wide(y)) * .0026; // how big the shovel is drawn: smaller up by the steps
  const reach = y => f === 'winter' ? blade(y) * 68 : wide(y) * (f === 'fall' ? .3 : .17), flat = f === 'winter' ? .72 : 1;

  function shape(c, pad) { // the lumpy outline of whatever lies on the walk
    c.beginPath(); const s = W / 640 * (mq.matches ? 1.5 : 1);
    for (let y = S + 5 * s; y < H + 30; y += 9 * s) for (const e of [lft(y) - pad + rnd(-5, 5) * s, rgt(y) + pad + rnd(-5, 5) * s]) { c.moveTo(e, y); c.arc(e, y, rnd(9, 17) * s, 0, 7); }
    for (let x = lft(S); x < rgt(S); x += 10 * s) { const y = S + rnd(4, 9) * s; c.moveTo(x, y); c.arc(x, y, rnd(4, 8) * s, 0, 7); }
    c.fill();
    c.beginPath(); c.moveTo(lft(S) - pad, S + 4 * s); c.lineTo(rgt(S) + pad, S + 4 * s); c.lineTo(rgt(H) + pad, H + 9); c.lineTo(lft(H) - pad, H + 9); c.fill();
  }
  function paintSnow() { // the snowed-in walk is the same picture as the clear one, with the snow still on it, so the two always line up
    const [c, x] = mk(), [c2, y2] = mk(); if (snow.complete && snow.naturalWidth) x.drawImage(snow, 0, 0, W, H);
    const gr = y2.createLinearGradient(0, S, 0, H); gr.addColorStop(0, '#c2cad6'); gr.addColorStop(1, '#adb8c9'); y2.fillStyle = gr;
    y2.beginPath(); y2.moveTo(lft(S), S); y2.lineTo(rgt(S), S); y2.lineTo(rgt(H), H); y2.lineTo(lft(H), H); y2.fill();
    cover = [c, x]; shade = [c2, y2]; x.globalCompositeOperation = y2.globalCompositeOperation = 'destination-out';
  }
  function paint() { // snow, mud or sand on its own layer, plus a darker copy that gives it thickness
    if (f === 'winter') return paintSnow();
    const [c, x] = mk(), s = W / 640 * (mq.matches ? 1.5 : 1), P = { winter: ['#f3f6fa', ['rgba(255,255,255,.5)', 'rgba(178,194,216,.2)'], .028], spring: ['rgba(104,76,46,.93)', ['rgba(66,44,24,.28)', 'rgba(146,112,72,.24)'], -.012], summer: ['#dcc291', ['rgba(247,228,184,.4)', 'rgba(170,134,82,.22)'], .004] }[f];
    x.fillStyle = P[0]; shape(x, P[2] * W);
    x.globalCompositeOperation = 'source-atop';
    for (let i = 0; i < 240; i++) { const y = rnd(0, H), px = rnd(lft(y) - 30, rgt(y) + 30), r = rnd(10, 46) * s * (.6 + y / H), gr = x.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, P[1][i % 2]); gr.addColorStop(1, P[1][i % 2].replace(/[\d.]+\)$/, '0)')); x.save(); x.translate(px, y); x.scale(1.7, .6); x.fillStyle = gr; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill(); x.restore(); }
    const n = f === 'winter' ? 260 : 1700;
    for (let i = 0; i < n; i++) { const y = rnd(0, H); x.fillStyle = f === 'winter' ? 'rgba(255,255,255,.95)' : f === 'summer' ? (i % 3 ? 'rgba(134,100,54,.5)' : 'rgba(255,244,214,.75)') : (i % 3 ? 'rgba(48,31,16,.45)' : 'rgba(176,142,98,.4)'); const r = rnd(.5, 1.5) * s * (f === 'spring' && i % 40 === 0 ? 3 : 1); x.beginPath(); x.ellipse(rnd(lft(y) - 30, rgt(y) + 30), y, r * 1.3, r, 0, 0, 7); x.fill(); }
    if (f === 'spring' || f === 'summer') for (let i = 0; i < (f === 'spring' ? 46 : 60); i++) { // petals and grass clippings
      const y = rnd(20, H), px = rnd(lft(y), rgt(y)); x.save(); x.translate(px, y); x.rotate(rnd(0, 6)); if (f === 'spring') { x.fillStyle = i % 3 ? '#f3b6cb' : '#fbe3ea'; x.beginPath(); x.ellipse(0, 0, 5 * s, 3 * s, 0, 0, 7); x.fill(); } else { x.strokeStyle = i % 2 ? '#6f9a45' : '#8fae55'; x.lineWidth = 1.6 * s; x.beginPath(); x.moveTo(-6 * s, 0); x.quadraticCurveTo(0, -3 * s, 6 * s, 0); x.stroke(); } x.restore(); }
    x.globalCompositeOperation = 'source-over';
    const [c2, y2] = mk(); y2.drawImage(c, 0, 0, W, H); y2.globalCompositeOperation = 'source-in'; y2.fillStyle = { winter: '#a9bad1', spring: 'rgba(48,31,16,.6)', summer: '#a5834c' }[f]; y2.fillRect(0, 0, W, H);
    cover = [c, x]; shade = [c2, y2]; x.globalCompositeOperation = y2.globalCompositeOperation = 'destination-out';
  }
  const LEAF = ['#c8511b', '#e08a1e', '#a83a1a', '#d9a322', '#8a4b1e', '#b8641f'];
  function rake() {
    const n = 230, a = []; for (let i = 0; i < n; i++) { const y = S + (H - S) * Math.sqrt(rnd(.003, 1)) - 4; a.push({ x: rnd(lft(y) + 4, rgt(y) - 4), y: Math.max(S + 6, y), z: 0, vx: 0, vy: 0, vz: 0, r: rnd(0, 6.3), vr: 0, s: wide(y) * rnd(.034, .052), c: LEAF[i % 6], k: rnd(.55, 1), out: false }); }
    return a.sort((p, q) => p.y - q.y);
  }
  function drawLeaf(l) {
    const s = l.s * (1 + l.z / 260);
    if (l.z > 2) { g.fillStyle = 'rgba(20,20,10,.16)'; g.beginPath(); g.ellipse(l.x + l.z * .3, l.y + 3, s * .7, s * .35, 0, 0, 7); g.fill(); }
    g.save(); g.translate(l.x, l.y - l.z); g.scale(1, l.k); g.rotate(l.r);
    if (l.z <= 2) { g.fillStyle = 'rgba(25,18,8,.3)'; g.beginPath(); g.ellipse(s * .12, s * .2, s * .95, s * .5, 0, 0, 7); g.fill(); }
    g.fillStyle = l.c; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(-s * .5, -s * .75, s * .2, -s * .5); g.quadraticCurveTo(s * .8, -s * .3, s * 1.1, 0); g.quadraticCurveTo(s * .8, s * .3, s * .2, s * .5); g.quadraticCurveTo(-s * .5, s * .75, -s, 0); g.fill();
    g.strokeStyle = 'rgba(255,235,190,.5)'; g.lineWidth = Math.max(.6, s * .08); g.beginPath(); g.moveTo(-s * 1.35, 0); g.lineTo(s * .8, 0); g.moveTo(-s * .2, 0); g.lineTo(s * .2, -s * .32); g.moveTo(-s * .2, 0); g.lineTo(s * .2, s * .32); g.stroke(); g.restore();
  }
  // take a round bite out of the cover, a little ragged at the edge
  function bite(x, y) {
    const r = reach(y) * (f === 'winter' ? rnd(.95, 1.05) : 1);
    const chips = f === 'winter' ? [0, 1, 2, 3].map(() => { const a = rnd(0, 6.3), d = r * rnd(.86, 1); return [Math.cos(a) * d, Math.sin(a) * d, r * rnd(.08, .2)]; }) : []; // snow breaks off in lumps
    for (const [, c] of [cover, shade]) {
      const gr = c.createRadialGradient(0, 0, r * (f === 'winter' ? .97 : .5), 0, 0, r * 1.06); gr.addColorStop(0, '#000'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.save(); c.translate(x, y); c.scale(1, flat); c.fillStyle = gr; c.beginPath(); c.arc(0, 0, r * 1.06, 0, 7); c.fill();
      c.fillStyle = '#000'; for (const [m, n, q] of chips) { c.beginPath(); c.arc(m, n, q, 0, 7); c.fill(); } c.restore();
    }
    for (const p of pts) if (!p.d && (p.x - x) ** 2 + ((p.y - y) / flat) ** 2 < r * r * .92) { p.d = true; if (bits.length < 170) for (let i = 0; i < (f === 'spring' ? 1 : 2); i++) bits.push(bit(p.x, p.y)); }
  }
  const bit = (x, y) => { const m = f === 'winter' ? 1 : f === 'spring' ? .7 : .55, v = tilt * 60 + (f === 'winter' ? Math.sign(x - (lft(y) + rgt(y)) / 2) * 70 : 0); return { x, y, vx: rnd(-90, 90) + v, vy: rnd(-190, -70) * m, r: rnd(2, f === 'winter' ? 7 : 3.2) * W / 640 * (mq.matches ? 1.5 : 1), t: 0, l: rnd(.45, .85), c: { winter: ['#fff', '#e3eaf4'], spring: ['#6b4d2e', '#bfe3f5'], summer: ['#dcc291', '#c9a868'] }[f]?.[Math.random() * 2 | 0] }; };
  function work(x, y, dt) {
    if (won) return;
    if (f === 'fall') {
      const R = reach(y) * 1.5;
      for (const l of leaves) { const dx = l.x - x, dy = l.y - y, q = Math.hypot(dx, dy) || 1; if (q < R) { const p = (1 - q / R) * 2600 * dt * W / 640 * (mq.matches ? 1.5 : 1), side = Math.sign(l.x - (lft(l.y) + rgt(l.y)) / 2) * .55; l.vx += (dx / q + side) * p; l.vy += (dy / q * .5 - .1) * p; l.vz += p * .32; l.vr = rnd(-9, 9); } }
      return;
    }
    const a = last || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / (reach(y) * .35)));
    for (let i = 1; i <= n; i++) bite(a[0] + (x - a[0]) * i / n, a[1] + (y - a[1]) * i / n);
  }
  const floor = () => box.querySelector('.wk') && getComputedStyle(hud).left !== 'auto' && innerWidth <= 1240 && !one.matches ? H - hud.offsetHeight - 26 : H; // the part the little panel covers doesn't count
  function progress() {
    if (f === 'fall') { const b = floor(); let t = 0, d = 0; for (const l of leaves) { if (l.y0 > b) continue; t++; if (l.out) d++; } return d / t; }
    return pts.filter(p => p.d).length / pts.length;
  }
  const done = () => one.matches ? .88 : .93; // a thumb is less exact than a mouse
  const off = l => l.x < lft(l.y) || l.x > rgt(l.y) || l.y < S || l.y > H;

  function frame(now) {
    const dt = Math.min(.033, (now - prev) / 1000 || .016); prev = now; raf = 0;
    if (crew && !won) { // the crew sweeps it for you: a zigzag down the walk
      crew.t += dt / 2.6; const y = Y0 + (H - Y0) * Math.min(1, crew.t), u = .5 - .5 * Math.cos(crew.t * Math.PI * 11); cur = [lft(y) + wide(y) * u, y]; near = true;
      if (crew.t > 1.02) { crew.t = 1; finish(true); }
    }
    if (cur && near) { const v = last ? (cur[0] - last[0]) / Math.max(dt, .008) : 0; tilt += (Math.max(-1.6, Math.min(1.6, v / 700)) - tilt) * .16; if (on || crew) { work(cur[0], cur[1], dt); if (last && (last[0] !== cur[0] || last[1] !== cur[1])) used = now; } last = cur.slice(); } else tilt *= .9;
    let live = false;
    for (const b of bits) { b.t += dt; b.vy += 520 * dt; b.x += b.vx * dt; b.y += b.vy * dt; } bits = bits.filter(b => b.t < b.l);
    if (f === 'fall') for (const l of leaves) { if (!l.vx && !l.vy && !l.z) continue; live = true; l.x += l.vx * dt; l.y += l.vy * dt; l.z = Math.max(0, l.z + l.vz * dt); l.vz -= 420 * dt; l.r += l.vr * dt; const dr = l.z > 1 ? .985 : .84; l.vx *= dr; l.vy *= dr; l.vr *= dr; if (l.z === 0) { l.vz = 0; if (Math.abs(l.vx) + Math.abs(l.vy) < 6) l.vx = l.vy = l.vr = 0; } l.out = off(l); }
    if (!won && !crew && (on || f === 'fall')) { const p = progress(); hudBar(Math.min(1, p / done())); if (p >= done()) finish(false); }
    if (fade > 0 && won) { fade = Math.max(0, fade - dt * 2.2); live = true; }
    draw(now); if (live || bits.length || near || crew && !won || (!on && !won && !still && seen)) kick();
  }
  let fade = 1, seen = false;
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function draw(now) {
    g.setTransform(D, 0, 0, D, 0, 0); g.clearRect(0, 0, W, H);
    if (f !== 'fall') { if (fade > 0) { g.globalAlpha = won ? fade : 1; const o = { winter: 11, spring: 0, summer: 2.5 }[f] * W / 640 * (mq.matches ? 1.4 : 1); if (o) g.drawImage(shade[0], 0, o, W, H); g.drawImage(cover[0], 0, 0, W, H); g.globalAlpha = 1; } }
    else for (const l of leaves) { if (won && !l.out) { if (!fade) continue; g.globalAlpha = fade; } drawLeaf(l); g.globalAlpha = 1; }
    for (const b of bits) { g.globalAlpha = Math.min(1, (b.l - b.t) * 4); g.fillStyle = b.c; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.fill(); } g.globalAlpha = 1;
    if (won && !near) return;
    // where the tool is: under the pointer, or resting on the walk and rocking a little to invite a touch
    let p = near && cur, idle = 0; if (!p) { if (won) return; const y = Y0 + (H - Y0) * (f === 'spring' ? .1 : .22); idle = still || !seen ? 0 : Math.sin(now / 420); p = [lft(y) + wide(y) * (.46 + idle * .05), y]; }
    const s = f === 'winter' ? blade(p[1]) : Math.min(W * (mq.matches ? .34 : .2), 210) / 200, busy = (on || crew) && !won && near;
    const ang = (-30 + tilt * 14 + idle * 3) * Math.PI / 180;
    if (f === 'spring') { // nozzle sits down and to the right, the water lands where you point
      const nx = p[0] + 120 * s, ny = p[1] + 170 * s;
      g.strokeStyle = '#1f5a31'; g.lineWidth = 17 * s; g.lineCap = 'round'; const hx = nx + 95 * s, hy = ny + 165 * s; g.beginPath(); g.moveTo(hx, hy); g.bezierCurveTo(hx + 50 * s, hy + 110 * s, hx - 130 * s, H - 20, W * .74, H + 30); g.stroke(); g.strokeStyle = 'rgba(150,215,165,.55)'; g.lineWidth = 4 * s; g.stroke();
      if (busy) { for (let i = 0; i < 9; i++) { const ex = p[0] + rnd(-1, 1) * reach(p[1]) * .75, ey = p[1] + rnd(-1, 1) * reach(p[1]) * .5; g.strokeStyle = i % 2 ? 'rgba(255,255,255,.65)' : 'rgba(150,208,240,.6)'; g.lineWidth = rnd(1.5, 5) * s * 1.6; g.beginPath(); g.moveTo(nx, ny); g.quadraticCurveTo((nx + ex) / 2, (ny + ey) / 2 - 46 * s, ex, ey); g.stroke(); g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(ex + rnd(-8, 8), ey - rnd(0, 12), rnd(1, 3.4) * s * 1.7, 0, 7); g.fill(); } }
      g.save(); g.translate(nx, ny); g.rotate(-34 * Math.PI / 180); g.scale(s, s); g.drawImage(toolImg, -100, -46, 200, 440); g.restore(); return;
    }
    if (f === 'fall' && busy) for (let i = 0; i < 5; i++) { const R = reach(p[1]), a = rnd(-2.7, -.9); g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2; g.beginPath(); g.moveTo(p[0] + Math.cos(a) * R * .35, p[1] + Math.sin(a) * R * .25); g.lineTo(p[0] + Math.cos(a) * R, p[1] + Math.sin(a) * R * .7); g.stroke(); }
    g.save(); g.translate(p[0], p[1]); g.rotate(ang); g.scale(s, s); const wob = f === 'fall' && busy ? rnd(-2, 2) : 0;
    g.shadowColor = 'rgba(20,30,40,.35)'; g.shadowBlur = 14 * D; g.shadowOffsetX = 8 * D; g.shadowOffsetY = 12 * D; g.drawImage(toolImg, -100 + wob, f === 'fall' ? -20 : -64, 200, 440); g.restore();
  }

  // the little panel: what to do, how far along, and the prize
  let bar;
  function panel() {
    hud.className = 'wk'; const had = load('bb-walk');
    hud.innerHTML = `<p class="t">${T.t}</p><p class="s">${had ? 'Your 5% off is already saved. Play as much as you like!' : T.s}</p><div class="bar" role="progressbar" aria-label="How much of the walk is clear" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><button type="button">Let the crew do it</button>`;
    bar = hud.querySelector('.bar'); shown = -1; hud.querySelector('button').onclick = () => { if (won) return; if (still) { finish(true); draw(0); return; } crew = { t: 0 }; last = null; kick(); };
  }
  function hudBar(p) { const n = Math.round(p * 100); if (n === shown) return; shown = n; bar.firstChild.style.width = n + '%'; bar.setAttribute('aria-valuenow', n); }
  function finish(byCrew) {
    won = true; fade = 1; box.classList.add('won'); box.classList.remove('on'); near = false; cur = last = null; crew = null; on = false;
    for (const p of pts) if (!p.d && f !== 'fall' && bits.length < 220) bits.push(bit(p.x, p.y));
    if (!load('bb-walk')) save('bb-walk', new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    hud.className = 'wk w'; hud.setAttribute('role', 'status');
    hud.innerHTML = `<p class="t">${byCrew ? 'That\u2019s what we\u2019re here for!' : T.w}</p><p><b>You earned 5% off your first clean.</b> Calling instead? Just say \u201cfront walk.\u201d</p><a class="btn" href="quote.html#walk">Use my 5% off</a><button type="button">${T.a}</button><p class="fine">New customers, one per household, before tax. Can\u2019t be combined with other offers.</p>`;
    hud.querySelector('button').onclick = () => { reset(); on = true; box.classList.add('on'); kick(); }; kick();
  }
  function reset() {
    won = false; on = false; crew = null; fade = 1; bits = []; last = null; near = false; tilt = 0; box.classList.remove('won', 'on'); panel(); build();
  }
  function build() {
    const p = mq.matches; geo = p ? { l: .313, r: .69, a: .232, b: .252, E: .24, s: -.195 } : { l: .3453, r: .6531, a: .312, b: .317, E: .2, s: -.1586 };
    W = cv.clientWidth; H = cv.clientHeight; S = (geo.E + geo.s) * W;
    const q = document.querySelector('.door .push'); Y0 = Math.max(S + 8, q ? q.getBoundingClientRect().bottom - cv.getBoundingClientRect().top + 8 : 0); D = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    pts = []; const b = Math.min(H - 6, floor()); for (let y = Y0; y < b; y += 11) for (let x = lft(y) + 5; x < rgt(y) - 4; x += 11) pts.push({ x, y, d: false });
    if (f === 'fall') { leaves = rake(); for (const l of leaves) l.y0 = l.y; } else paint();
    draw(0);
  }
  // one walkway from the steps to the footer (path-*), the same stones in every season; lawn-* is the yard around it
  const V = '.webp?v=1';
  function pics() { const s = mq.matches ? '-p' : '-d', put = (i, u) => { if (!i.src.endsWith(u)) i.src = u; }; put(lw, `img/house/lawn-${f}${mq.matches ? '-p' : ''}${V}`); put(st, `img/house/path-${f === 'winter' ? 'snow' : 'stone'}${s}${V}`); if (f === 'winter') put(snow, `img/house/snow${s}${V}`); }
  snow.onload = () => { if (!on && !won && !crew) build(); };

  const at = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top - (e.pointerType === 'mouse' ? 0 : 34)]; };
  let from = null;
  const begin = () => { if (won) return; on = true; box.classList.add('on'); };
  cv.addEventListener('pointerdown', e => { if (won || crew) return; from = [e.clientX, e.clientY]; if (e.pointerType !== 'mouse') { near = true; cur = at(e); last = null; } begin(); kick(); });
  cv.addEventListener('pointermove', e => { if (won || crew) return; if (e.pointerType === 'mouse' && !on) begin(); if (!near) last = null; near = true; cur = at(e); kick(); });
  const lift = e => { if (crew) return; if (e.type !== 'pointerup' || e.pointerType !== 'mouse') { near = false; last = null; kick(); } };
  cv.addEventListener('pointerleave', lift); cv.addEventListener('pointercancel', lift); cv.addEventListener('pointerup', lift);
  // phones and tablets: bring the whole walk into view, from the front steps down to the little panel under it (owner, Dec 31 2026)
  const settle = () => {
    if (!one.matches) return box.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
    const nav = document.querySelector('nav'), q = document.querySelector('.door .push'), n = nav ? nav.offsetHeight : 0, top = q.getBoundingClientRect().top - n - 8, end = (won ? box : hud).getBoundingClientRect().bottom + 10 - innerHeight;
    // if it can't all fit, the quote button slides under the menu first: the walk starts right below it
    scrollBy({ top: Math.max(Math.min(top, end), Math.min(end, top + q.offsetHeight + 4)), behavior: still ? 'auto' : 'smooth' });
  };
  grab.addEventListener('click', () => { if (!won) begin(); setTimeout(settle, one.matches ? 60 : 0); });
  let first = true; // someone who starts right on the walk gets the same view once the finger lifts
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, e => { if (first && e.pointerType !== 'mouse' && !won && !crew) { first = false; settle(); } });

  pics(); reset(); toolImg.onload = () => draw(0);
  let w0 = W; new ResizeObserver(() => { if (Math.abs(box.clientWidth - w0) < 2) return; w0 = box.clientWidth; pics(); if (won) { W = w0; H = cv.clientHeight; cv.width = W * D; cv.height = H * D; if (f === 'fall') leaves = []; fade = 0; draw(0); } else reset(); }).observe(box);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) kick(); }).observe(box);
})();
