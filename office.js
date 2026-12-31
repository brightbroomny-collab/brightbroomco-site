// THE OFFICE WINDOWS (owner, Dec 31 2026: "do some interactive stuff on the office building too"). Dusty glass: wipe it with a finger or the mouse and the lights come on inside.
// A tap or click still opens that window's page. The only walk to shovel is the one at the house (walk.js).
(() => {
  const B = document.querySelector('.office'), say = document.getElementById('osay'); if (!B || !say) return;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, W = [['o-do', 'wipe me'], ['o-how', ':)'], ['o-types', 'hi!'], ['o-crew', 'clean me']].map(([id, t]) => ({ a: document.getElementById(id), t })).filter(w => w.a);
  let left = W.length;
  for (const w of W) {
    const a = w.a, c = document.createElement('canvas'); c.className = 'dust'; c.setAttribute('aria-hidden', 'true'); a.prepend(c); a.draggable = false;
    let g, X, Y, D, last = null, moved = 0, start = null, done = false, n = 0, touched = false;
    const paint = () => {
      X = c.clientWidth; Y = c.clientHeight; if (!X || done) return; D = Math.min(2, devicePixelRatio || 1); c.width = X * D; c.height = Y * D; g = c.getContext('2d', { willReadFrequently: true }); g.scale(D, D);
      const f = g.createLinearGradient(0, 0, X, Y); f.addColorStop(0, 'rgba(203,193,170,.9)'); f.addColorStop(.5, 'rgba(186,174,150,.8)'); f.addColorStop(1, 'rgba(170,157,132,.92)'); g.fillStyle = f; g.fillRect(0, 0, X, Y);
      let s = w.t.length * 97 + 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 70; i++) { g.fillStyle = r() > .5 ? 'rgba(120,104,78,.13)' : 'rgba(240,233,214,.16)'; g.beginPath(); g.ellipse(r() * X, r() * Y, 2 + r() * X * .09, 1 + r() * Y * .05, r() * 3, 0, 7); g.fill(); }
      const z = Math.min(Y * .4, X * 1.7 / w.t.length); g.globalCompositeOperation = 'destination-out'; g.font = `italic 700 ${z}px Gelasio,Georgia,serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.translate(X / 2, Y / 2); g.rotate(-.07); g.fillStyle = 'rgba(0,0,0,.85)'; g.fillText(w.t, 0, 0); g.setTransform(D, 0, 0, D, 0, 0);
      g.lineCap = 'round'; g.lineJoin = 'round'; touched = false;
    };
    const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * X / r.width, (e.clientY - r.top) * Y / r.height]; };
    const bare = () => { const d = g.getImageData(0, 0, c.width, c.height).data; let k = 0, m = 0; for (let i = 3; i < d.length; i += 4 * 37) { m++; if (d[i] < 60) k++; } return k / m; };
    const finish = () => {
      done = true; c.classList.add('gone'); a.classList.add('lit'); left--;
      if (!calm) { const s = document.createElement('span'); s.className = 'spk'; s.textContent = '✨'; s.setAttribute('aria-hidden', 'true'); a.append(s); setTimeout(() => s.remove(), 1300); }
      if (left) say.textContent = left === 1 ? 'Nice! One more window to go.' : `Nice! ${left} more windows to go.`; else { B.classList.add('all'); say.textContent = 'Spotless, and the lights are on. That is how we leave it.'; }
    };
    const wipe = p => { if (done || !g) return; g.lineWidth = Math.max(26, Y * .36); g.beginPath(); g.moveTo(...(last || p)); g.lineTo(p[0] + .01, p[1]); g.strokeStyle = '#000'; g.stroke(); last = p; touched = true; if (++n % 5 === 0 && bare() > .72) finish(); };
    a.addEventListener('pointerdown', e => { start = [e.clientX, e.clientY]; moved = 0; last = null; });
    a.addEventListener('pointermove', e => { if (start) moved = Math.max(moved, Math.hypot(e.clientX - start[0], e.clientY - start[1])); if (e.pointerType === 'mouse' || start) wipe(at(e)); });
    const lift = e => { if (g && !done && touched && bare() > .72) finish(); last = null; if (e.type !== 'pointerleave' || e.pointerType !== 'mouse') start = null; };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => a.addEventListener(k, lift));
    a.addEventListener('click', e => { if (moved > 12) { e.preventDefault(); moved = 0; } });
    a.addEventListener('dragstart', e => e.preventDefault());
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(paint); new ResizeObserver(() => { if (!touched && !done && c.clientWidth !== X) paint(); }).observe(c);
  }
})();
