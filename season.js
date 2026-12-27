/* Bright Broom seasonal look (owner, Dec 7): a small festive band under the header, a greeting, and a light
   sprinkle of falling shapes for the big holidays. Picks the theme from today's date. No effect on anything else.
   Owner, Dec 7: the decorations change EVERY DAY they're up (greeting, shapes, sprinkle, and for Christmas the
   flyer across the band, the hat on the logo and the light colours), picked from the date so every app matches.
   New Year (Dec 26 to Jan 2): confetti pennants, a flyer (rocket / broom with sparkler / balloons), a party hat on the logo. */
(() => {
  const Q = new URLSearchParams(location.search).get('season'), d = new Date(), y = d.getFullYear(), md = (d.getMonth() + 1) * 100 + d.getDate();
  const nthDow = (m, dow, n) => { const x = new Date(y, m - 1, 1); return 1 + ((dow - x.getDay() + 7) % 7) + (n - 1) * 7; };
  const easter = (() => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, dd = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - dd - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da); })();
  const near = (date, before, after) => { const t = new Date(y, d.getMonth(), d.getDate()), diff = (t - date) / 864e5; return diff >= -before && diff <= after; };
  const thanks = new Date(y, 10, nthDow(11, 4, 4));
  // day number: changes at local midnight; every daily choice below rotates on it
  const DN = Math.round((Date.UTC(y, d.getMonth(), d.getDate())) / 864e5), pick = (a, k = 0) => a[(DN + k) % a.length];
  const rot = a => { const n = DN % a.length; return a.slice(n).concat(a.slice(0, n)); };
  const toXmas = Math.round((Date.UTC(y, 11, 25) - Date.UTC(y, d.getMonth(), d.getDate())) / 864e5);
  const NYY = md >= 1226 ? y + 1 : y; // the year being welcomed
  // greetings: one is picked per day
  const GREET = {
    newyear: ['Happy New Year from Bright Broom!', 'Cheers to a fresh, clean start!', 'New year, sparkling home!', 'Wishing you a bright new year!', 'Here\u2019s to a sparkling ' + NYY + '!'],
    christmas: ['Merry Christmas & happy holidays from Bright Broom!', '\u2019Tis the season for a sparkling home!', 'Wishing you a cozy, merry December!', 'Warm wishes from all of us at Bright Broom!', 'Home for the holidays, and it sparkles!', 'Joy, peace and a spotless home this season!', 'Happy holidays from all of us!'],
    valentine: ['Happy Valentine\'s Day from Bright Broom!', 'Love is in the air. So is lemon.', 'Sending love from the Bright Broom crew!'],
    stpatrick: ['Happy St. Patrick\'s Day!', 'Feeling lucky? So is your kitchen floor.', 'A little luck and a lot of sparkle!'],
    easter: ['Happy Easter from Bright Broom!', 'Hop into spring with a fresh home!', 'Wishing you a sweet Easter!'],
    july4: ['Happy 4th of July!', 'Sparkling homes, sparkling skies!', 'Have a safe and happy 4th!'],
    halloween: ['Happy Halloween from Bright Broom!', 'No tricks here, just a clean-house treat!', 'Our brooms fly all year round!'],
    thanksgiving: ['Happy Thanksgiving from Bright Broom!', 'Gobble up, crumbs happen!', 'Enjoy the feast and the family time!'],
    spring: ['Happy spring! Fresh start, fresh home.', 'Spring is here, and so is the sparkle!', 'Open the windows, it\'s spring!'],
    summer: ['Happy summer from Bright Broom!', 'Sunny days, sparkling home!', 'Sunshine outside, sparkle inside!'],
    fall: ['Happy fall from Bright Broom!', 'Cozy season, clean home!', 'Leaves outside, sparkle inside!'],
    winter: ['Stay warm out there!', 'Cozy blankets, clean floors!', 'Warm wishes on a chilly day!']
  };
  // falling-shape mixes: one per day
  const FALL = { christmas: [['snow'], ['snow', 'star'], ['snow', 'ball'], ['star', 'snow', 'tree']], newyear: [['confetti', 'star'], ['confetti', 'firework', 'balloon'], ['confetti', 'balloon']],
    valentine: [['heart'], ['heart', 'star']], stpatrick: [['clover'], ['clover', 'star']], easter: [['egg'], ['egg', 'flower']], july4: [['star'], ['star', 'firework']],
    winter: [['snow']], spring: [['flower']], fall: [['leaf']],
    halloween: [['bat', 'leaf'], ['pumpkin', 'bat'], ['leaf']], thanksgiving: [['leaf'], ['leaf', 'turkey']] };
  // shapes are tiny SVG paths drawn in the theme colours
  const P = {
    snow: '<path d="M12 2v20M3 7l18 10M21 7L3 17M12 2l-2 2M12 2l2 2M12 22l-2-2M12 22l2-2" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    tree: '<path d="M12 2l5 7h-3l4 6h-3l4 5H5l4-5H6l4-6H7z" fill="currentColor"/>',
    star: '<path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" fill="currentColor"/>',
    heart: '<path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="currentColor"/>',
    clover: '<g fill="currentColor"><circle cx="12" cy="7.5" r="4"/><circle cx="7.5" cy="12" r="4"/><circle cx="16.5" cy="12" r="4"/></g><path d="M12 13c1 4 2 6 4 9" stroke="currentColor" stroke-width="1.8" fill="none"/>',
    egg: '<path d="M12 2c4 0 7 7 7 12a7 7 0 0 1-14 0c0-5 3-12 7-12z" fill="currentColor"/><path d="M6 13c2-1.5 4 1.5 6 0s4 1.5 6 0" stroke="#fff" stroke-width="1.4" fill="none"/>',
    flower: '<g fill="currentColor"><circle cx="12" cy="6" r="3.4"/><circle cx="18" cy="11" r="3.4"/><circle cx="15.5" cy="18" r="3.4"/><circle cx="8.5" cy="18" r="3.4"/><circle cx="6" cy="11" r="3.4"/></g><circle cx="12" cy="12.5" r="2.6" fill="#f5c842"/>',
    sun: '<circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    leaf: '<path d="M4 20C4 9 11 4 21 3c-1 10-6 17-17 17z" fill="currentColor"/><path d="M4 20L14 10" stroke="#fff" stroke-width="1.3"/>',
    pumpkin: '<ellipse cx="12" cy="14" rx="9" ry="7.5" fill="currentColor"/><path d="M12 6.5V3.5l2.5-1" stroke="#2e5a2e" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M9 6.8c-2 2-2 12.4 0 14.4M15 6.8c2 2 2 12.4 0 14.4" stroke="rgba(0,0,0,.18)" stroke-width="1.3" fill="none"/>',
    bat: '<path d="M12 9c1-1.5 2-2 2-2l.6 1.6C16 7 19 6.5 22 8c-2 .5-3 2-3 3.5-1.5-.8-3-.5-4 .8L12 15l-3-2.7c-1-1.3-2.5-1.6-4-.8C5 10 4 8.5 2 8c3-1.5 6-1 7.4.6L10 7s1 .5 2 2z" fill="currentColor"/>',
    turkey: '<g fill="currentColor"><circle cx="12" cy="13" r="5"/><path d="M12 8C8 2 3 5 4 9M12 8c4-6 9-3 8 1M12 8c0-5 0-6 0-6"/></g><circle cx="12" cy="9" r="2.6" fill="#a0561c"/>',
    firework: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    confetti: '<rect x="3" y="9" width="18" height="6" rx="1.5" fill="currentColor" transform="rotate(-28 12 12)"/>',
    balloon: '<path d="M12 2c4.6 0 7 3.4 7 7.2 0 4-3 7-7 8-4-1-7-4-7-8C5 5.400 7.400 2 12 2z" fill="currentColor"/><path d="M12 17.200l-1.600 2.400h3.200zM12 19.600c-1 1.400 1 2.200 0 3.400" stroke="currentColor" stroke-width="1.300" fill="currentColor"/>',
    ball: '<circle cx="12" cy="13" r="8" fill="currentColor"/><rect x="10" y="2.5" width="4" height="3" rx="1" fill="#f5c842"/><path d="M5 12c4 2 10 2 14 0" stroke="#fff" stroke-width="1.4" fill="none"/>'
  };
  // [name, test, greeting, band colours, band shapes, falling shapes]
  const THEMES = [
    ['newyear', () => md >= 1226 || md <= 102, 'Happy New Year from Bright Broom!', ['#a0561c', '#f5c842'], ['firework', 'star', 'balloon'], ['confetti', 'star']],
    ['christmas', () => md >= 1201 && md <= 1225, 'Merry Christmas & happy holidays from Bright Broom!', ['#2b7540', '#c62f2f'], ['tree', 'ball', 'star', 'snow'], ['snow']],
    ['valentine', () => md >= 207 && md <= 214, 'Happy Valentine\'s Day from Bright Broom!', ['#2b7540', '#f7b3c4'], ['heart'], ['heart']],
    ['stpatrick', () => md >= 311 && md <= 317, 'Happy St. Patrick\'s Day!', ['#2b7540', '#f5c842'], ['clover'], ['clover']],
    ['easter', () => near(easter, 7, 1), 'Happy Easter from Bright Broom!', ['#2b7540', '#ffe9a8'], ['egg', 'flower'], ['egg']],
    ['july4', () => md >= 628 && md <= 705, 'Happy 4th of July!', ['#16261a', '#ffb0a9'], ['star', 'firework'], ['star']],
    ['halloween', () => md >= 1015 && md <= 1031, 'Happy Halloween from Bright Broom!', ['#16261a', '#f59e42'], ['pumpkin', 'bat'], ['bat', 'leaf']],
    ['thanksgiving', () => near(thanks, 6, 1), 'Happy Thanksgiving from Bright Broom!', ['#7d4413', '#f5c842'], ['turkey', 'leaf'], ['leaf']],
    ['spring', () => md >= 318 && md <= 531, 'Happy spring! Fresh start, fresh home.', ['#2b7540', '#f7c6d9'], ['flower'], null],
    ['summer', () => md >= 601 && md <= 831, 'Happy summer from Bright Broom!', ['#2b7540', '#ffd84d'], ['sun'], null],
    ['fall', () => md >= 901 && md <= 1130, 'Happy fall from Bright Broom!', ['#7d4413', '#ffc46b'], ['leaf'], null],
    ['winter', () => md >= 103 && md <= 317, 'Stay warm out there!', ['#2b7540', '#d8ecff'], ['snow'], null]
  ];
  const t = THEMES.find(x => x[0] === Q) || THEMES.find(x => x[1]()); if (!t) return; window.BB_SEASON = t[0]; // the main page's house reads this
  const [name, , greet0, [c1, c2], band0, fall0] = t;
  let greet = pick(GREET[name] || [greet0]);
  if (name === 'christmas') { if (toXmas === 0) greet = 'Merry Christmas from all of us at Bright Broom!'; else if (toXmas === 1) greet = 'Happy Christmas Eve from Bright Broom!'; else if (toXmas > 1 && DN % 2) greet = toXmas + ' days until Christmas! Happy holidays from Bright Broom.'; }
  if (name === 'newyear') { if (md === 1231 && DN % 2) greet = 'Happy New Year\u2019s Eve from Bright Broom!'; else if (md === 101 && DN % 2) greet = 'Happy New Year ' + NYY + '! Cheers from Bright Broom!'; }
  const band = rot(band0), fall = pick(FALL[name] || [fall0]); /* brand guide (owner, Dec 26): a greeting strip all year, plus one short sprinkle a day on holidays; nothing on the logo, no lights, nothing flying */
  const NYP = pick([['#f5c842', '#e8527a', '#4fc3c9', '#b79cf0'], ['#f5c842', '#9fb4d9', '#e8a0bf', '#c9a227'], ['#e8527a', '#f5c842', '#4fc3c9', '#7fb86a']], 2); // New Year confetti colours, by day
  const svg = (k, col, s = 18) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" style="color:${col};flex:none" aria-hidden="true">${P[k]}</svg>`;
  const css = document.createElement('style');
  css.textContent = `.bb-season{display:flex;align-items:center;gap:10px;justify-content:center;flex-wrap:wrap;font-size:13.5px;padding:7px 10px;background:${c1};color:#fff;font:600 14px/1.3 Lexend,system-ui,sans-serif;text-align:center;overflow:hidden}
.bb-season .bb-row{display:flex;gap:6px;align-items:center}
.bb-fall{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}
.bb-fall span{position:absolute;top:-30px;opacity:.75}
@media(prefers-reduced-motion:no-preference){.bb-fall span{animation:bbfall linear forwards}@keyframes bbfall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}}
@media(prefers-reduced-motion:reduce){.bb-fall{display:none}}
@media print{.bb-season,.bb-fall{display:none}}
@media(max-width:520px){.bb-season>.bb-row:nth-child(3){display:none}}`;
  document.head.appendChild(css);
  const mount = () => {
    const host = document.querySelector('body > nav'); if (!host || document.querySelector('.bb-season')) return;
    const b = document.createElement('div'); b.className = 'bb-season bb-on-' + name; b.setAttribute('role', 'note');
    const deco = band.map((k, i) => svg(k, i % 2 ? c2 : '#fff')).join('');
    b.innerHTML = `<span class="bb-row">${deco}</span><span>${greet}</span><span class="bb-row">${band.slice().reverse().map((k, i) => svg(k, i % 2 ? '#fff' : c2)).join('')}</span>`;
    host.insertAdjacentElement('afterend', b);
    if (name === 'christmas') christmas(host, b);
    if (name === 'newyear') newyear(host, b);
    // a short, gentle sprinkle on page open for the big holidays (about 8 seconds, then gone)
    let seen = false; try { seen = !!sessionStorage.getItem('bb-fall-' + name + DN); sessionStorage.setItem('bb-fall-' + name + DN, '1'); } catch (e) {}
    if (fall && !seen) {
      const box = document.createElement('div'); box.className = 'bb-fall'; box.setAttribute('aria-hidden', 'true');
      let seed = 7 + DN % 997; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      for (let i = 0; i < 14; i++) { const s = document.createElement('span'), k = fall[i % fall.length], sz = 12 + Math.round(rnd() * 14);
        s.innerHTML = svg(k, name === 'christmas' || name === 'winter' ? '#b9d7ee' : name === 'newyear' ? NYP[i % NYP.length] : i % 2 ? c1 : c2, sz);
        s.style.left = Math.round(rnd() * 100) + '%'; s.style.animationDuration = (5 + rnd() * 4).toFixed(1) + 's'; s.style.animationDelay = (rnd() * 2.5).toFixed(1) + 's';
        s.style.setProperty('--dx', Math.round(rnd() * 80 - 40) + 'px'); s.style.setProperty('--r', Math.round(rnd() * 360) + 'deg'); box.appendChild(s); }
      document.body.appendChild(box); setTimeout(() => box.remove(), 12000);
    }
  };
  // Christmas: a string of twinkling lights under the header, a Santa hat on the logo, and Santa's sleigh flying across the band
  function christmas(host, b) { return; /* brand guide, Dec 26 */
    // daily: light colours (classic, warm white, red & green, blue & silver, candy cane), flyer and hat
    const LC = pick([['#e53935', '#f5c842', '#43a047', '#42a5f5'], ['#ffe9b0', '#ffd27a', '#fff3d6', '#ffc96b'], ['#e53935', '#43a047', '#e53935', '#43a047'], ['#42a5f5', '#e3f2fd', '#90caf9', '#cfd8dc'], ['#e53935', '#ffffff', '#e53935', '#ffffff']]);
    const FLY = pick(['sleigh', 'broom', 'star', 'sleigh', 'broom', 'star'], 0), HAT = pick(['santa', 'elf', 'antlers'], 1);
    const st = document.createElement('style');
    st.textContent = `.bb-lights{position:relative;height:26px;margin-top:-6px;display:flex;justify-content:space-around;overflow:hidden;pointer-events:none;background:linear-gradient(${c1},${c1}) top/100% 6px no-repeat}
.bb-lights::before{content:"";position:absolute;left:-10px;right:-10px;top:0;height:14px;border-bottom:2px solid #1b3b1f;border-radius:0 0 50% 50%/0 0 100% 100%;background:none;-webkit-mask:none}
.bb-lights i{position:relative;top:8px;width:9px;height:14px;border-radius:50% 50% 45% 45%;box-shadow:0 0 8px 2px currentColor;background:currentColor;flex:none}
.bb-lights i::before{content:"";position:absolute;left:2px;top:-4px;width:5px;height:5px;background:#2c3a2c;border-radius:1px}
${LC.map((c, i) => `.bb-lights i:nth-child(4n+${(i + 1) % 4}){color:${c}}`).join('')}
@media(prefers-reduced-motion:no-preference){.bb-lights i{animation:bbtw 1.6s ease-in-out infinite}.bb-lights i:nth-child(3n){animation-delay:.5s}.bb-lights i:nth-child(3n+1){animation-delay:1s}@keyframes bbtw{50%{opacity:.35;box-shadow:none}}}
.bb-on-christmas{position:relative;padding-top:44px}
.bb-sleigh{position:absolute;left:0;top:4px;height:40px;width:200px;transform:translateX(-260px);pointer-events:none}
@media(prefers-reduced-motion:no-preference){.bb-sleigh{animation:bbfly 11s linear 1.2s forwards}@keyframes bbfly{0%{transform:translate(-260px,6px)}25%{transform:translate(25vw,-4px)}50%{transform:translate(50vw,5px)}75%{transform:translate(75vw,-4px)}100%{transform:translate(110vw,2px)}}}
@media(prefers-reduced-motion:reduce){.bb-sleigh{display:none}}
.bb-hat{position:absolute;width:30px;height:26px;pointer-events:none;z-index:2;transform:rotate(-24deg)}
@media print{.bb-lights,.bb-hat{display:none}}`;
    document.head.appendChild(st);
    // lights: as many bulbs as fit the width
    const L = document.createElement('div'); L.className = 'bb-lights'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = '<i></i>'.repeat(Math.max(12, Math.round(innerWidth / 42))); b.insertAdjacentElement('afterend', L);
    // Santa's sleigh: two reindeer pulling a sleigh with Santa waving
    const deer = x => `<g transform="translate(${x} 0)" fill="#5b3a1e"><ellipse cx="12" cy="17" rx="9" ry="4.5"/><path d="M19 15l4-6 2 1-3 7z"/><circle cx="24" cy="9" r="2.6"/><path d="M23 7l-2-5M23 4l-3-1M25 7l2-5M26 4l3-1" stroke="#5b3a1e" stroke-width="1.3" fill="none" stroke-linecap="round"/><path d="M6 20l-3 6M9 21l0 6M15 21l2 6M18 20l4 5" stroke="#5b3a1e" stroke-width="1.8" stroke-linecap="round"/>${x === 0 ? '<circle cx="26.5" cy="9.6" r="1.3" fill="#e53935"/>' : ''}</g>`;
    const sleigh = `<svg class="bb-sleigh" viewBox="0 0 150 30" aria-hidden="true" style="overflow:visible">
      ${deer(84)}${deer(54)}
      <path d="M44 17H58M74 17H84" stroke="#f5c842" stroke-width="1.2"/>
      <g transform="translate(2 0)"><path d="M6 26h34c3 0 4-2 4-4" stroke="#f5c842" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 13h30l-3 10H12z" fill="#c62f2f"/><path d="M8 13h30" stroke="#f5c842" stroke-width="2"/>
      <circle cx="25" cy="8" r="6" fill="#c62f2f"/><circle cx="25" cy="5.5" r="3" fill="#f2d0b4"/><path d="M21.5 6.5c0 4 7 4 7 0" fill="#fff"/><path d="M21.6 4.5c1-4 6-4.5 8-1.5l2 3" fill="#c62f2f"/><circle cx="32" cy="6.5" r="1.4" fill="#fff"/><path d="M21.3 4.6h7.4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M31 9l5-5" stroke="#c62f2f" stroke-width="2.6" stroke-linecap="round"/><circle cx="36.5" cy="3.5" r="1.4" fill="#fff"/>
      <rect x="10" y="7" width="8" height="7" rx="1" fill="#43a047"/><path d="M14 7v7M10 10.5h8" stroke="#f5c842" stroke-width="1"/></g></svg>`;
    // Bright Broom's own broom flying with a gift sack
    const broom = `<svg class="bb-sleigh" viewBox="0 0 150 30" aria-hidden="true" style="overflow:visible"><path d="M40 16L120 12" stroke="#8d5a2b" stroke-width="3" stroke-linecap="round"/><path d="M40 16L18 6 10 12 8 18 10 24 18 26z" fill="#d9a441"/><path d="M14 9l24 7M10 15l28 1M12 22l26-6" stroke="#a8782a" stroke-width="1"/><path d="M36 13l6 6" stroke="#c62f2f" stroke-width="3"/><path d="M42 19l4 4-6 1z" fill="#c62f2f"/><g transform="translate(92 13)"><path d="M0 0c-6 2-8 12-2 15h14c6-3 4-13-2-15z" fill="#c62f2f"/><path d="M2 1h8" stroke="#f5c842" stroke-width="2"/><rect x="2" y="-6" width="8" height="6" rx="1" fill="#43a047"/><path d="M6-6v6" stroke="#f5c842" stroke-width="1"/></g><path d="M122 12l6-2M124 15l6 1" stroke="#fff" stroke-width="1" opacity=".6"/></svg>`;
    // a shooting star with a sparkly gold tail
    const star = `<svg class="bb-sleigh" viewBox="0 0 150 30" aria-hidden="true" style="overflow:visible"><path d="M10 18C40 16 80 14 118 13" stroke="#f5c842" stroke-width="3" stroke-linecap="round" opacity=".5"/><path d="M40 20C70 18 95 16 118 14" stroke="#fff3b0" stroke-width="1.5" stroke-linecap="round"/><g fill="#fff3b0"><circle cx="30" cy="12" r="1.3"/><circle cx="58" cy="22" r="1.1"/><circle cx="84" cy="9" r="1.4"/><circle cx="100" cy="20" r="1"/></g><path d="M128 2l3.4 7.7 8.4.8-6.3 5.5 1.9 8.2-7.4-4.3-7.3 4.3 1.9-8.2-6.4-5.5 8.4-.8z" fill="#f5c842" stroke="#fff3b0" stroke-width="1"/></svg>`;
    b.insertAdjacentHTML('beforeend', FLY === 'broom' ? broom : FLY === 'star' ? star : sleigh);
    // the sign-up page's house picture: snow on the roof and a wreath on the door
    const scene = document.querySelector('.scene svg g[transform="translate(140 96)"]');
    if (scene) scene.insertAdjacentHTML('beforeend', '<path d="M-16 70 L95 -6 L206 70 L198 70 Q180 64 170 70 Q150 62 132 70 Q112 60 95 66 Q78 58 60 70 Q40 62 22 70 Q4 64 -8 70Z" fill="#fff" opacity=".95"/><path d="M95 -6 L60 18 Q72 14 80 20 Q90 10 100 18 Q112 12 122 18Z" fill="#fff"/><rect x="138" y="6" width="24" height="5" rx="2.5" fill="#fff"/><circle cx="96" cy="120" r="9" fill="none" stroke="#2e7d32" stroke-width="5"/><circle cx="91" cy="114" r="1.6" fill="#e53935"/><circle cx="101" cy="116" r="1.6" fill="#e53935"/><circle cx="96" cy="128" r="1.6" fill="#f5c842"/><path d="M93 128l3 4 3-4" fill="#e53935"/>');
    // Santa hat on the logo
    const logo = host.querySelector('img'); if (logo) {
      const par = logo.parentElement; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      const hat = document.createElement('div'); hat.className = 'bb-hat'; hat.setAttribute('aria-hidden', 'true');
      hat.innerHTML = HAT === 'elf' ? '<svg viewBox="0 0 30 26" width="100%" height="100%"><path d="M3 20C6 12 14 4 27 2c-3 4-6 6-8 9-2 3-2 6-2 9z" fill="#2e7d32"/><path d="M5 19l12-1" stroke="#f5c842" stroke-width="2"/><rect x="1" y="18.5" width="20" height="6" rx="3" fill="#c62f2f"/><circle cx="27.5" cy="2.5" r="2.6" fill="#f5c842"/></svg>'
        : HAT === 'antlers' ? '<svg viewBox="0 0 30 26" width="100%" height="100%"><g stroke="#7a4b24" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M9 22C7 14 4 10 2 6M6 14L2 12M7 17l-4 0M5 9L6 4"/><path d="M21 22c2-8 5-12 7-16M24 14l4-2M23 17h4M25 9l-1-5"/></g><rect x="4" y="20" width="22" height="4" rx="2" fill="#c62f2f"/><circle cx="15" cy="22" r="2.2" fill="#f5c842"/></svg>'
        : '<svg viewBox="0 0 30 26" width="100%" height="100%"><path d="M3 20C5 10 12 3 21 4c4 1 6 5 5 9l-4-3c-2 3-2 6-2 10z" fill="#d32f2f"/><path d="M21 4c4 1 6 5 5 9" fill="none" stroke="#b71c1c" stroke-width="1"/><rect x="1" y="18.5" width="22" height="6" rx="3" fill="#fff"/><circle cx="26" cy="14" r="3.2" fill="#fff"/></svg>';
      const place = () => { const r = logo.getBoundingClientRect(), p = par.getBoundingClientRect(), w = Math.max(20, r.width * .62); hat.style.width = w + 'px'; hat.style.height = w * .87 + 'px'; hat.style.left = (r.left - p.left - w * .22) + 'px'; hat.style.top = (r.top - p.top - w * .55) + 'px'; };
      par.appendChild(hat); place(); logo.complete || logo.addEventListener('load', place); addEventListener('resize', place);
    }
  }

  // New Year: a string of confetti pennants under the header, a party hat on the logo, and a flyer (rocket, broom with sparkler, or balloons) crossing the band
  function newyear(host, b) { return; /* brand guide, Dec 26 */
    const PAL = pick([['#f5c842', '#ffffff', '#e8a0bf', '#7ad0e0'], ['#f5c842', '#c0c8d8', '#ffffff', '#c9a227'], ['#e8527a', '#f5c842', '#4fc3c9', '#ffffff']], 0);
    const SHAPE = pick(['polygon(0 0,100% 0,50% 100%)', 'polygon(50% 0,100% 50%,50% 100%,0 50%)', 'circle(50% at 50% 50%)'], 1);
    const FLY = pick(['rocket', 'broom', 'balloons'], 0), HAT = pick(['cone', 'top', 'crown'], 1);
    const st = document.createElement('style');
    st.textContent = `.bb-on-newyear{position:relative;padding-top:44px}
.bb-pen{position:relative;height:24px;margin-top:-6px;display:flex;justify-content:space-around;overflow:hidden;pointer-events:none;background:linear-gradient(${c1},${c1}) top/100% 5px no-repeat}
.bb-pen i{position:relative;top:6px;width:13px;height:15px;background:currentColor;clip-path:${SHAPE};flex:none}
${PAL.map((c, i) => `.bb-pen i:nth-child(4n+${(i + 1) % 4}){color:${c}}`).join('')}
@media(prefers-reduced-motion:no-preference){.bb-pen i{animation:bbpen 2.2s ease-in-out infinite;transform-origin:50% 0}.bb-pen i:nth-child(3n){animation-delay:.6s}.bb-pen i:nth-child(3n+1){animation-delay:1.2s}@keyframes bbpen{50%{transform:rotate(9deg)}}}
.bb-nfly{position:absolute;left:0;top:4px;height:40px;width:200px;transform:translateX(-260px);pointer-events:none}
@media(prefers-reduced-motion:no-preference){.bb-nfly{animation:bbnfly 10s linear 1.2s forwards}@keyframes bbnfly{0%{transform:translate(-260px,8px)}25%{transform:translate(25vw,-2px)}50%{transform:translate(50vw,6px)}75%{transform:translate(75vw,-3px)}100%{transform:translate(110vw,0)}}}
@media(prefers-reduced-motion:reduce){.bb-nfly{display:none}}
.bb-nhat{position:absolute;width:30px;height:26px;pointer-events:none;z-index:2;transform:rotate(-20deg)}
@media print{.bb-pen,.bb-nhat,.bb-nfly{display:none}}`;
    document.head.appendChild(st);
    const L = document.createElement('div'); L.className = 'bb-pen'; L.setAttribute('aria-hidden', 'true');
    L.innerHTML = '<i></i>'.repeat(Math.max(12, Math.round(innerWidth / 34))); b.insertAdjacentElement('afterend', L);
    // a small rocket with a flame trail and sparkles
    const rocket = `<svg class="bb-nfly" viewBox="0 0 150 30" aria-hidden="true" style="overflow:visible"><path d="M96 12l-34 3 34 3z" fill="#f5c842" opacity=".85"/><path d="M96 13.500l-22 1.500 22 1.500z" fill="#fff3b0"/><g fill="#fff3b0"><circle cx="40" cy="10" r="1.300"/><circle cx="52" cy="21" r="1.100"/><circle cx="24" cy="18" r="1"/><circle cx="68" cy="6" r="1.200"/></g><path d="M96 9h22c9 0 16 4 16 6s-7 6-16 6H96z" fill="#e8ecf5"/><path d="M118 9c9 0 16 4 16 6s-7 6-16 6c3-2 4-4 4-6s-1-4-4-6z" fill="#d63a3a"/><path d="M96 9l-9-6v9zM96 21l-9 6v-9z" fill="#d63a3a"/><circle cx="108" cy="15" r="3.200" fill="#42a5f5" stroke="#fff" stroke-width="1"/></svg>`;
    // Bright Broom's own broom, flying with a sparkler and streamers
    const broom = `<svg class="bb-nfly" viewBox="0 0 150 30" aria-hidden="true" style="overflow:visible"><path d="M40 17L116 13" stroke="#8d5a2b" stroke-width="3" stroke-linecap="round"/><path d="M40 17L18 7 10 13 8 19 10 25 18 27z" fill="#d9a441"/><path d="M14 10l24 7M10 16l28 1M12 23l26-6" stroke="#a8782a" stroke-width="1"/><path d="M36 14l6 6" stroke="#c62f2f" stroke-width="3"/><g stroke="#f5c842" stroke-width="1.600" stroke-linecap="round"><path d="M116 13l8-3M116 13l9 2M116 13l5-8M116 13l5 8M116 13l11 0"/></g><g fill="#fff3b0"><circle cx="128" cy="6" r="1.300"/><circle cx="130" cy="20" r="1.100"/><circle cx="123" cy="2" r="1"/></g><path d="M70 15c4 4 9-3 13 1" stroke="#e8527a" stroke-width="1.600" fill="none"/><path d="M84 15c4 4 9-3 13 0" stroke="#4fc3c9" stroke-width="1.600" fill="none"/></svg>`;
    // three balloons floating along
    const balloons = `<svg class="bb-nfly" viewBox="0 0 150 30" aria-hidden="true" style="overflow:visible"><path d="M104 9L118 29M120 7L118 29M136 10L118 29" stroke="#c0c8d8" stroke-width="1" fill="none"/><ellipse cx="104" cy="8" rx="7" ry="8.500" fill="#f5c842"/><ellipse cx="120" cy="5" rx="7" ry="8.500" fill="#e8527a"/><ellipse cx="136" cy="9" rx="7" ry="8.500" fill="#4fc3c9"/><g fill="#fff" opacity=".6"><ellipse cx="101.500" cy="5" rx="1.600" ry="2.600"/><ellipse cx="117.500" cy="2" rx="1.600" ry="2.600"/><ellipse cx="133.500" cy="6" rx="1.600" ry="2.600"/></g></svg>`;
    b.insertAdjacentHTML('beforeend', FLY === 'broom' ? broom : FLY === 'balloons' ? balloons : rocket);
    // the sign-up page's house picture: a gold confetti garland along the roof and a few stars
    const scene = document.querySelector('.scene svg g[transform="translate(140 96)"]');
    if (scene) scene.insertAdjacentHTML('beforeend', '<path d="M-8 68L95 -2 198 68" fill="none" stroke="#f5c842" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round"/><path d="M-8 68L95 -2 198 68" fill="none" stroke="#e8527a" stroke-width="3" stroke-dasharray="4 7" stroke-dashoffset="5.500" stroke-linecap="round"/><g fill="#f5c842"><path transform="translate(80 -34) scale(.9)" d="M12 2l2.900 6.600 7.100.6-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.200l7.100-.6z"/><path transform="translate(112 -22) scale(.6)" d="M12 2l2.900 6.600 7.100.6-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.200l7.100-.6z"/><path transform="translate(54 -14) scale(.5)" d="M12 2l2.900 6.600 7.100.6-5.400 4.700 1.600 7L12 17.300 5.800 21l1.600-7L2 9.200l7.100-.6z"/></g>');
    // party hat on the logo
    const logo = host.querySelector('img'); if (logo) {
      const par = logo.parentElement; if (getComputedStyle(par).position === 'static') par.style.position = 'relative';
      const hat = document.createElement('div'); hat.className = 'bb-nhat'; hat.setAttribute('aria-hidden', 'true');
      hat.innerHTML = HAT === 'top' ? '<svg viewBox="0 0 30 26" width="100%" height="100%"><rect x="9" y="3" width="13" height="16" rx="1.500" fill="#1b2a4a"/><rect x="9" y="14" width="13" height="3.500" fill="#f5c842"/><rect x="2" y="18" width="27" height="4.500" rx="2.200" fill="#1b2a4a"/><circle cx="25" cy="6" r="1.200" fill="#f5c842"/></svg>'
        : HAT === 'crown' ? '<svg viewBox="0 0 30 26" width="100%" height="100%"><path d="M3 22L2 8l7 6 6-10 6 10 7-6-1 14z" fill="#f5c842" stroke="#c9a227" stroke-width="1" stroke-linejoin="round"/><circle cx="2" cy="7" r="1.800" fill="#fff"/><circle cx="15" cy="3.500" r="1.800" fill="#e8527a"/><circle cx="28" cy="7" r="1.800" fill="#fff"/><rect x="3" y="20" width="24" height="3.500" rx="1.500" fill="#e8527a"/></svg>'
        : '<svg viewBox="0 0 30 26" width="100%" height="100%"><path d="M5 23L15 3l10 20z" fill="#e8527a"/><path d="M8.500 16l12-3M6.500 20.500l17-4M11 10l8.500-2" stroke="#f5c842" stroke-width="2" stroke-linecap="round"/><circle cx="15" cy="3" r="2.600" fill="#f5c842"/><path d="M3 22.500h24" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/></svg>';
      const place = () => { const r = logo.getBoundingClientRect(), p = par.getBoundingClientRect(), w = Math.max(20, r.width * .62); hat.style.width = w + 'px'; hat.style.height = w * .87 + 'px'; hat.style.left = (r.left - p.left - w * .1) + 'px'; hat.style.top = (r.top - p.top - w * .6) + 'px'; };
      par.appendChild(hat); place(); logo.complete || logo.addEventListener('load', place); addEventListener('resize', place);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
