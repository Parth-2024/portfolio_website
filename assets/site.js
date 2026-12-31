{
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const RED = '#ff2440', BLUE = '#2f5dff', CYAN = '#3fe3ff', WHITE = '#f3f0ff', SOFT = '#b9b3d6', VOID = '#080614';

  // Outline of the 2099 spider symbol: each part has an outer edge (o) and holes (h). x and y run from about -1 to 1, y up.
  const SYMBOL = [{"o":[[-0.091,-0.14],[-0.085,-0.183],[-0.003,-0.259],[0.09,-0.176],[0.09,-0.14],[0.069,-0.108],[0.003,-0.171],[-0.005,-0.171],[-0.067,-0.108]],"h":[]},{"o":[[-0.108,-0.073],[-0.149,-0.133],[-0.142,-0.297],[-0.077,-0.355],[-0.112,-0.283],[-0.112,-0.144],[-0.082,-0.097]],"h":[]},{"o":[[0.108,-0.072],[0.081,-0.095],[0.112,-0.144],[0.109,-0.297],[0.079,-0.355],[0.144,-0.295],[0.15,-0.138]],"h":[]},{"o":[[0.162,-0.019],[0.132,-0.044],[0.182,-0.124],[0.144,-0.979],[0.178,-0.946],[0.229,-0.138],[0.226,-0.117]],"h":[]},{"o":[[-0.164,-0.018],[-0.228,-0.123],[-0.181,-0.928],[-0.177,-0.95],[-0.141,-0.982],[-0.181,-0.121],[-0.131,-0.044]],"h":[]},{"o":[[-0.003,0.745],[-0.34,0.383],[-0.079,0.127],[-0.079,0.114],[-0.149,0.001],[0.003,-0.145],[0.149,0.001],[0.079,0.114],[0.079,0.127],[0.34,0.388]],"h":[[[-0.003,0.142],[0.01,0.135],[0.065,0.047],[0.064,0.035],[0.003,-0.021],[-0.012,-0.018],[-0.068,0.035]],[[-0.145,0.497],[-0.136,0.492],[-0.142,0.4],[-0.056,0.249],[-0.059,0.192],[-0.238,0.387],[-0.236,0.401]],[[0.142,0.499],[0.24,0.391],[0.081,0.209],[0.055,0.192],[0.054,0.245],[0.14,0.396]]]},{"o":[[-0.074,0.837],[-0.219,0.79],[-0.537,0.421],[-0.132,0.078],[-0.109,0.106],[-0.112,0.115],[-0.431,0.405],[-0.433,0.418]],"h":[]},{"o":[[0.074,0.838],[0.433,0.417],[0.41,0.386],[0.109,0.115],[0.113,0.1],[0.133,0.078],[0.537,0.421],[0.217,0.79]],"h":[]},{"o":[[0.145,0.981],[0.638,0.421],[0.627,0.403],[0.171,0.058],[0.262,-0.082],[0.221,-0.874],[0.226,-0.899],[0.29,-0.832],[0.376,0.017],[0.279,-0.024],[0.251,0.015],[0.251,0.028],[0.795,0.395],[0.35,0.918]],"h":[]},{"o":[[-0.144,0.981],[-0.346,0.921],[-0.795,0.399],[-0.788,0.387],[-0.251,0.028],[-0.254,0.012],[-0.278,-0.024],[-0.376,0.015],[-0.288,-0.836],[-0.226,-0.899],[-0.219,-0.883],[-0.255,-0.294],[-0.26,-0.082],[-0.172,0.062],[-0.613,0.392],[-0.64,0.423]],"h":[]}];

  // ---------- Loading screen: once per visit, skipped by any click or key ----------
  if (root.classList.contains('loading')) {
    const land = (el, to, wide) => {
      const a = el.getBoundingClientRect(), b = to.getBoundingClientRect();
      if (!a.width || !b.width) return;
      const y = wide ? b.bottom - 2 : b.top, h = wide ? 1 : b.height / a.height;
      el.style.transformOrigin = '0 0';
      el.style.animation = 'none';
      if (wide) el.style.width = '100%';
      el.animate([{ transform: 'none' }, { transform: `translate(${b.left - a.left}px, ${y - a.top}px) scale(${b.width / a.width}, ${h})` }],
        { duration: 750, easing: 'cubic-bezier(.7, 0, .15, 1)', fill: 'forwards' });
    };
    let ended = false;
    const finish = () => {
      if (ended) return;
      ended = true;
      root.classList.add('done');
      if (!still) { land($('#loader i'), $('.bar'), true); land($('#loader img'), $('.home img')); }
      setTimeout(() => root.classList.remove('loading', 'done'), still ? 0 : 800);
    };
    setTimeout(finish, still ? 600 : 2600);
    for (const type of ['pointerdown', 'keydown']) addEventListener(type, finish, { once: true });
    try { sessionStorage.setItem('seen', '1'); } catch {}
  }

  // ---------- Clock: the time in Jaipur ----------
  const clock = $('.clock');
  if (clock) {
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const tick = () => { clock.textContent = 'Jaipur ' + time.format(new Date()); };
    tick();
    setInterval(tick, 1000);
  }

  // ---------- Colour split: grows with scroll speed, then settles ----------
  const REST = 1.5;
  let split = REST, lastY = scrollY, moving = false;
  const settle = () => {
    const y = scrollY, speed = Math.min(26, Math.abs(y - lastY) * 0.35);
    lastY = y;
    split += (Math.max(REST, speed) - split) * (speed > split ? 0.5 : 0.1);
    if (split - REST < 0.05 && !speed) { split = REST; moving = false; }
    root.style.setProperty('--split', split.toFixed(2));
    if (moving) requestAnimationFrame(settle);
  };
  root.style.setProperty('--split', REST);
  if (!still) addEventListener('scroll', () => { if (!moving) { moving = true; requestAnimationFrame(settle); } }, { passive: true });

  // ---------- Brackets that follow the pointer and lock on to links and buttons ----------
  if (!still && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const box = document.createElement('div');
    box.id = 'reticle';
    document.body.append(box);
    const now = [0, 0, 30, 30];
    let mx = 0, my = 0, hot = null, on = false;
    const follow = () => {
      let goal = [mx - 15, my - 15, 30, 30];
      if (hot?.isConnected) { const r = hot.getBoundingClientRect(); goal = [r.left - 6, r.top - 6, r.width + 12, r.height + 12]; }
      let gap = 0;
      goal.forEach((g, i) => { gap += Math.abs(g - now[i]); now[i] += (g - now[i]) * 0.24; });
      box.style.transform = `translate(${now[0]}px, ${now[1]}px)`;
      box.style.width = now[2] + 'px';
      box.style.height = now[3] + 'px';
      if (gap > 0.3 || hot) requestAnimationFrame(follow); else on = false;
    };
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      const at = e.target.closest?.('a, button');
      hot = at && !at.matches('.target') ? at : null;
      box.style.opacity = 1;
      if (!on) { on = true; requestAnimationFrame(follow); }
    }, { passive: true });
    root.addEventListener('pointerleave', () => { box.style.opacity = 0; });
  }

  // ---------- Canvas helper ----------
  // draw(c, w, h, t, p): p.x and p.y are pixels inside the canvas; p.in says whether the pointer is over it
  const running = [];
  const stopScenes = () => { running.splice(0).forEach(stop => stop()); };
  const scene = (host, draw) => {
    const el = document.createElement('canvas'), c = el.getContext('2d'), p = { x: 0, y: 0, in: false };
    el.setAttribute('aria-hidden', 'true');
    host.prepend(el);
    let w = 0, h = 0, t = still ? 60 : 0, last = 0, seen = false, on = false;
    const paint = () => { if (w && h) { c.clearRect(0, 0, w, h); draw(c, w, h, t, p); } };
    const loop = now => {
      if (!seen || document.hidden) { on = false; return; }
      t += Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      paint();
      requestAnimationFrame(loop);
    };
    const wake = () => { if (!still && seen && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } };
    const size = new ResizeObserver(() => {
      const k = Math.min(devicePixelRatio || 1, 2);
      w = el.clientWidth; h = el.clientHeight;
      el.width = w * k; el.height = h * k;
      c.setTransform(k, 0, 0, k, 0, 0);
      paint();
    }), view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); });
    size.observe(host);
    view.observe(host);
    running.push(() => { seen = false; size.disconnect(); view.disconnect(); document.removeEventListener('visibilitychange', wake); });
    document.addEventListener('visibilitychange', wake);
    if (!still) host.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      p.x = e.clientX - r.left; p.y = e.clientY - r.top; p.in = true;
    });
    host.addEventListener('pointerleave', () => { p.in = false; });
  };
  document.fonts?.load('400 14px "Geist Mono"');

  const symbolPath = (() => {
    const path = new Path2D();
    for (const { o, h } of SYMBOL) for (const ring of [o, ...h]) {
      ring.forEach(([x, y], i) => path[i ? 'lineTo' : 'moveTo'](x, -y));
      path.closePath();
    }
    return path;
  })();
  const probe = document.createElement('canvas').getContext('2d');
  const inSymbol = (x, y) => probe.isPointInPath(symbolPath, x, y, 'evenodd');
  const noise = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const dither = (x, y) => (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;

  // The symbol built from square cells. Returns draw(t, p, shift).
  const pixelSymbol = (cx, cy, size, cell) => {
    const cells = [], n = Math.ceil(size / cell);
    for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++)
      if (inSymbol(i * cell / size, j * cell / size)) cells.push([cx + i * cell, cy + j * cell, i, j]);
    return (c, t, p, shift, build = 1) => {
      const tear = Math.floor(t * 9), glitch = t % 5 > 4.7;
      const spots = [];
      for (const [x, y, i, j] of cells) {
        if (noise(i, j) > build * 1.25 - (j + n) / (2 * n) * 0.25) continue;
        let dx = 0, dy = 0;
        if (glitch && noise(Math.floor(j / 3), tear) > 0.72) dx = (noise(j, tear) - 0.5) * cell * 12;
        if (p.in) {
          const ax = x - p.x, ay = y - p.y, d = Math.hypot(ax, ay), reach = size * 0.24;
          if (d < reach && d) { const push = (1 - d / reach) ** 2 * cell * 5; dx += ax / d * push; dy += ay / d * push; }
        }
        const beat = 0.7 + 0.3 * Math.sin(t * 1.6 - j * 0.16 + i * 0.05);
        spots.push([x + dx, y + dy, cell * (0.56 + 0.36 * beat)]);
      }
      c.globalCompositeOperation = 'lighter';
      for (const [color, side] of [['#1433c8', 1], ['#0b5f78', -1]]) {
        c.fillStyle = color;
        for (const [x, y, s] of spots) c.fillRect(x - s / 2 + side * shift, y - s / 2, s, s);
      }
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = RED;
      for (const [x, y, s] of spots) c.fillRect(x - s / 2, y - s / 2, s, s);
    };
  };

  // ---------- Pictures for each project ----------
  const bracket = (c, x, y, w, h, color, l = 12) => {
    c.strokeStyle = color; c.lineWidth = 2;
    c.beginPath();
    for (const [a, b, u, v] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
      c.moveTo(a + u * l, b); c.lineTo(a, b); c.lineTo(a, b + v * l);
    }
    c.stroke();
  };
  const label = (c, text, x, y, color = WHITE, align = 'center', size = 14) => {
    c.font = `400 ${size}px "Geist Mono", monospace`;
    c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color;
    c.fillText(text, x, y);
  };

  const pictures = {
    // A dithered sunrise over lines of news
    dawn(c, w, h, t, p) {
      const s = Math.max(5, Math.round(w / 84)), W = Math.ceil(w / s), H = Math.ceil(h / s), rim = Math.floor(H * 0.6);
      const rise = p.in ? 1 - p.y / h : 0.5 + 0.5 * Math.sin(t * 0.5), sx = W / 2, sy = rim + 4 - rise * H * 0.32, r = H * 0.27;
      for (let y = 0; y < rim; y++) for (let x = 0; x < W; x++) {
        const d = Math.hypot(x - sx, y - sy);
        if (d < r) c.fillStyle = (y - sy) % 5 > 3.4 && y > sy ? '#ff7a45' : '#ffd166';
        else {
          const glow = 1.15 - (d - r) / (H * 0.62) + rise * 0.15;
          if (glow < dither(x, y)) continue;
          c.fillStyle = glow - 0.55 > dither(y, x) ? '#ff5b4d' : '#1a5fd0';
        }
        c.fillRect(x * s, y * s, s - 1, s - 1);
      }
      [0.78, 0.6, 0.38].forEach((k, i) => {
        const bar = Math.round(W * k * Math.min(1, 0.35 + rise * (1.5 - i * 0.2))), y = rim + 2 + i * Math.round(H * 0.115);
        c.fillStyle = WHITE;
        for (let x = 0; x < bar; x++) for (let k2 = 0; k2 < 3; k2++) c.fillRect((Math.round((W - bar) / 2) + x) * s, (y + k2) * s, s - 1, s - 1);
      });
    },

    // Messages moving through the agent
    agent(c, w, h, t) {
      const N = { lead: [0.14, 0.2, 'Lead'], api: [0.5, 0.2, 'REST API'], agent: [0.5, 0.5, 'Agent'], memory: [0.16, 0.5, 'Memory'], prompts: [0.84, 0.5, 'Prompts'], model: [0.5, 0.82, 'Model'], reply: [0.14, 0.82, 'Reply'] };
      const links = [['lead', 'api'], ['api', 'agent'], ['memory', 'agent'], ['prompts', 'agent'], ['agent', 'model'], ['model', 'reply']];
      const phase = [0, 1, 2, 2, 3, 4], beat = (t * 1.1) % 6;
      links.forEach(([a, b], i) => {
        const [x1, y1] = N[a], [x2, y2] = N[b];
        c.strokeStyle = '#ffffff3d'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(x1 * w, y1 * h); c.lineTo(x2 * w, y2 * h); c.stroke();
        const k = beat - phase[i];
        if (k < 0 || k > 1) return;
        for (let q = 0; q < 6; q++) {
          const u = Math.max(0, Math.min(1, k * 1.25 - q * 0.05));
          c.fillStyle = q ? (q % 2 ? BLUE : CYAN) : WHITE;
          c.globalAlpha = 1 - q * 0.15;
          c.fillRect((x1 + (x2 - x1) * u) * w - 5, (y1 + (y2 - y1) * u) * h - 5, 10, 10);
        }
        c.globalAlpha = 1;
      });
      const live = [['lead'], ['api'], ['agent', 'memory', 'prompts'], ['agent'], ['model'], ['reply']][Math.floor(beat)];
      for (const [id, [x, y, name]] of Object.entries(N)) {
        const bw = Math.min(w * 0.27, 124), bh = 46, on = live.includes(id), X = x * w - bw / 2, Y = y * h - bh / 2;
        c.fillStyle = on ? RED : '#1b1538';
        c.fillRect(X, Y, bw, bh);
        bracket(c, X - 5, Y - 5, bw + 10, bh + 10, on ? WHITE : '#ffffff55', 9);
        label(c, name, x * w, y * h + 1, on ? '#14020a' : WHITE, 'center', w < 420 ? 13 : 15);
      }
    },

    // A room, with brackets that find one object at a time
    vision(c, w, h, t, p) {
      const X = v => v * w, Y = v => v * h, box = (x, y, a, b, color) => { c.fillStyle = color; c.fillRect(X(x), Y(y), X(a), Y(b)); };
      box(0, 0, 1, 0.68, '#221a4d'); box(0, 0.68, 1, 0.2, '#150f33');
      box(0.09, 0.14, 0.2, 0.54, '#ff7a45'); box(0.11, 0.17, 0.16, 0.51, '#e2553a'); box(0.245, 0.42, 0.018, 0.03, WHITE);
      box(0.42, 0.12, 0.25, 0.24, '#3fe3ff'); box(0.54, 0.12, 0.012, 0.24, '#221a4d'); box(0.42, 0.235, 0.25, 0.012, '#221a4d');
      box(0.56, 0.54, 0.36, 0.03, '#f0b56a'); box(0.59, 0.57, 0.022, 0.24, '#b9783c'); box(0.87, 0.57, 0.022, 0.24, '#b9783c');
      box(0.79, 0.445, 0.065, 0.095, WHITE); c.strokeStyle = WHITE; c.lineWidth = Math.max(3, w * 0.01); c.strokeRect(X(0.853), Y(0.465), X(0.025), Y(0.045));
      box(0.38, 0.4, 0.025, 0.42, '#5b7bff'); box(0.38, 0.58, 0.15, 0.03, '#5b7bff'); box(0.505, 0.6, 0.022, 0.22, '#3f57d6'); box(0.38, 0.4, 0.05, 0.13, '#5b7bff');
      const things = [[0.76, 0.41, 0.15, 0.15, 'A white cup is on the table.'], [0.07, 0.11, 0.24, 0.59, 'The door is on your left.'], [0.355, 0.37, 0.2, 0.47, 'A blue chair is in front of you.'], [0.4, 0.09, 0.29, 0.3, 'It is bright outside the window.']];
      let i = Math.floor(t / 3) % 4, k = Math.min(1, (t % 3) * 2.4);
      if (p.in) {
        const d = things.map(([x, y, a, b]) => Math.hypot(p.x - X(x + a / 2), p.y - Y(y + b / 2)));
        i = d.indexOf(Math.min(...d)); k = 1;
      }
      if (still) { i = 0; k = 1; }
      const from = things[p.in ? i : (i + 3) % 4], to = things[i], e = 1 - (1 - k) ** 3, m = q => from[q] + (to[q] - from[q]) * e;
      const s = 3 + (1 - e) * 14;
      for (const [color, d] of [[BLUE, s], [RED, -s], [WHITE, 0]]) bracket(c, X(m(0)) + d, Y(m(1)), X(m(2)), Y(m(3)), color, 16);
      box(0, 0.88, 1, 0.12, '#f3f0ff');
      const words = to[4], shown = p.in || still ? words : words.slice(0, Math.floor((t % 3) * 26));
      label(c, shown, 14, Y(0.94), VOID, 'left', w < 420 ? 13 : 16);
    },

    // A voice becomes a command
    voice(c, w, h, t, p) {
      const lines = ['open the browser', 'search the web', 'play some music'], turn = still ? 0 : Math.floor(t / 4) % 3, u = still ? 4 : t % 4;
      const talk = u < 1.9 || p.in ? 1 : Math.max(0.08, 1 - (u - 1.9) * 2), bars = Math.floor(w / 13), mid = h * 0.4;
      for (let i = 0; i < bars; i++) {
        const x = i * 13 + 4, near = p.in ? Math.exp(-(((x - p.x) / 90) ** 2)) : Math.exp(-(((i / bars - 0.5) / 0.26) ** 2));
        const a = 6 + h * 0.27 * talk * near * (0.35 + 0.65 * Math.abs(Math.sin(t * 7 + i * 0.9) * Math.sin(t * 2.3 + i * 0.35)));
        for (const [color, d] of [[BLUE, 3], [RED, -3], [WHITE, 0]]) {
          c.globalCompositeOperation = d ? 'lighter' : 'source-over';
          c.fillStyle = color;
          c.fillRect(x + d, mid - a, 6, a * 2);
        }
      }
      c.globalCompositeOperation = 'source-over';
      const text = lines[turn].slice(0, Math.floor(u * 11)), y = h * 0.8;
      c.fillStyle = '#1b1538'; c.fillRect(w * 0.07, y - 27, w * 0.86, 54);
      bracket(c, w * 0.07 - 5, y - 32, w * 0.86 + 10, 64, u > 2.2 ? RED : '#ffffff66', 12);
      label(c, '> ' + text + (t % 1 < 0.5 ? '_' : ''), w * 0.07 + 18, y, WHITE, 'left', w < 420 ? 15 : 19);
    }
  };

  // ---------- Start everything that belongs to the page on screen ----------
  const mount = () => {
    // ---------- Home: the symbol over Nueva York, with a target on each project ----------
    const hero = $('.hero');
    if (hero) {
      const targets = $$('.target');
      const spots = [[-0.74, 0.4], [0.74, 0.4], [0, 0.56], innerWidth < 700 ? [0, -0.2] : [0.3, -0.62]];
      let key = '', city, symbol, place, active = -1;

      const layer = (w, h, base, color, seed, wide, lit) => {
        const el = document.createElement('canvas');
        el.width = w * 1.12; el.height = h;
        const c = el.getContext('2d');
        let x = -20, i = 0;
        while (x < el.width) {
          const bw = wide * (0.5 + noise(i, seed)), bh = h * base * (0.55 + 0.75 * noise(i, seed + 9)), top = h - bh, cut = bw * 0.35;
          c.fillStyle = color;
          c.beginPath();
          c.moveTo(x, h);
          if (i % 3 === 0) { c.lineTo(x, top + cut); c.lineTo(x + cut, top); c.lineTo(x + bw, top); }
          else if (i % 3 === 1) { c.lineTo(x, top); c.lineTo(x + bw - cut, top); c.lineTo(x + bw, top + cut); }
          else { c.lineTo(x, top); c.lineTo(x + bw * 0.42, top); c.lineTo(x + bw * 0.46, top - bh * 0.22); c.lineTo(x + bw * 0.5, top); c.lineTo(x + bw, top); }
          c.lineTo(x + bw, h);
          c.fill();
          c.fillStyle = lit;
          for (let y = top + cut + 10; y < h; y += 11) {
            if (noise(y, i + seed) > 0.5) continue;
            const s = noise(i, y) * bw * 0.6;
            c.fillRect(x + 5 + s, y, Math.min(bw - s - 10, 4 + noise(y, i) * bw * 0.35), 2);
          }
          x += bw + 3 + noise(i, seed + 4) * wide * 0.25;
          i++;
        }
        return el;
      };

      const build = (w, h) => {
        const phone = w < 700, size = phone ? Math.min(w * 0.5, h * 0.235) : Math.min(h * 0.45, w * 0.32);
        place = { x: phone ? w * 0.5 : w * 0.66, y: phone ? h * 0.435 : h * 0.47, size };
        symbol = pixelSymbol(place.x, place.y, size, Math.max(5, size / 46));
        city = [layer(w, h, 0.62, '#3a1450', 3, 70, '#ff5a7a55'), layer(w, h, 0.42, '#1d0e3d', 5, 96, '#6f8cff77'), layer(w, h, 0.22, '#0c0822', 8, 130, '#ff24408c')];
        targets.forEach((a, i) => { a.style.left = place.x + spots[i][0] * size + 'px'; a.style.top = place.y - spots[i][1] * size + 'px'; });
      };
      const lock = i => { if (i !== active) { active = i; targets.forEach((a, k) => a.classList.toggle('on', k === i)); } };
      targets.forEach((a, i) => a.addEventListener('focus', () => lock(i)));

      let sway = 0;
      scene(hero, (c, w, h, t, p) => {
        if (key !== w + 'x' + h) { key = w + 'x' + h; build(w, h); }
        const sky = c.createLinearGradient(0, 0, 0, h);
        sky.addColorStop(0, '#0b0a2c'); sky.addColorStop(0.45, '#34104f'); sky.addColorStop(0.78, '#a3163f'); sky.addColorStop(1, '#ff4b3e');
        c.fillStyle = sky;
        c.fillRect(0, 0, w, h);
        sway += ((p.in ? p.x / w - 0.5 : Math.sin(t * 0.25) * 0.3) - sway) * 0.05;
        city.forEach((img, i) => {
          c.drawImage(img, -w * 0.06 - sway * (14 + i * 26), 0);
          if (i === 2) return;
          for (let lane = 0; lane < 3; lane++) {                       // flying traffic between the towers
            const y = h * (0.5 + i * 0.17 + lane * 0.055), way = (lane + i) % 2 ? 1 : -1;
            c.fillStyle = way > 0 ? '#ffd9d0' : '#7fe9ff';
            for (let k = 0; k < 9; k++) {
              const x = ((noise(k, lane + i * 7) * 1.3 + way * t * (0.02 + 0.012 * lane)) % 1.3 + 1.3) % 1.3;
              c.fillRect(x * w - w * 0.15, y + Math.sin(x * 5 + lane) * 7, 13 + i * 9, 2);
            }
          }
        });
        symbol(c, t, p, 3 + split * 1.4, Math.min(1, t / 1.1));
        const shade = c.createLinearGradient(0, h * 0.55, 0, h);
        shade.addColorStop(0, '#08061400'); shade.addColorStop(1, '#080614d9');
        c.fillStyle = shade;
        c.fillRect(0, h * 0.55, w, h * 0.45);
        if (p.in) {
          const d = targets.map((_, i) => Math.hypot(p.x - place.x - spots[i][0] * place.size, p.y - place.y + spots[i][1] * place.size));
          const near = d.indexOf(Math.min(...d));
          if (d[near] < place.size * 0.7) return lock(near);
        }
        if (!targets.includes(document.activeElement)) lock(still ? 2 : Math.floor(t / 2.4) % targets.length);
      });
    }

    $$('.view[data-pic]').forEach(el => scene(el, pictures[el.dataset.pic]));

    // ---------- Contact: spider symbols ripple out from the pointer ----------
    const signal = $('.signal');
    if (signal) {
      scene(signal, (c, w, h, t, p) => {
        const x = p.in ? p.x : w * 0.84, y = p.in ? p.y : h * (w < 700 ? 0.82 : 0.4), far = Math.hypot(w, h) * 0.75, n = 6;
        for (let i = 0; i < n; i++) {
          const k = still ? (i + 1) / n : ((t * 0.13 + i / n) % 1), size = 26 + k * far * 0.55, tone = 1 - k;
          for (const [color, d] of [[BLUE, 1], [RED, -1]]) {
            c.save();
            c.globalCompositeOperation = 'lighter';
            c.globalAlpha = tone * 0.6;
            c.translate(x + d * (2 + k * 16), y);
            c.scale(size, size);
            c.lineWidth = 2 / size;
            c.strokeStyle = color;
            c.stroke(symbolPath);
            c.restore();
          }
        }
      });
      const copy = $('#copy');
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText('parthjain2005@gmail.com'); copy.textContent = 'Copied'; }
        catch { copy.textContent = 'Select the address to copy it'; }
        setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
      });
    }

    // ---------- Skills table: light up the whole column ----------
    const table = $('table');
    if (table) {
      const clear = () => table.querySelectorAll('.lit').forEach(x => x.classList.remove('lit'));
      table.addEventListener('pointerover', e => {
        const cell = e.target.closest('td, thead th');
        clear();
        if (cell?.cellIndex) for (const row of table.rows) row.cells[cell.cellIndex].classList.add('lit');
      });
      table.addEventListener('pointerleave', clear);
    }
  };
  mount();

  // ---------- Fast page changes ----------
  // The other pages load quietly in the background. A click swaps the content in place, so nothing reloads.
  const nameOf = url => url.pathname.split('/').pop() || 'index.html';
  const PAGES = ['index.html', 'projects.html', 'experience.html', 'about.html', 'contact.html'];
  const main = $('#main'), store = new Map(), base = new URL('.', location.href);
  let here = nameOf(location), turn = 0;
  if (!PAGES.includes(here)) here = 'index.html';

  const load = name => {
    if (!store.has(name)) store.set(name, fetch(new URL(name, base)).then(r => {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(html => new DOMParser().parseFromString(html, 'text/html')).catch(error => { store.delete(name); throw error; }));
    return store.get(name);
  };

  const show = async (name, hash, top) => {
    const mine = ++turn;
    let page;
    try { page = await load(name); }
    catch { location.href = name + hash; return; }          // offline or opened as a file: use a normal page load
    if (mine !== turn) return;
    const swap = () => {
      stopScenes();
      main.replaceChildren(...[...page.querySelector('#main').childNodes].map(n => document.importNode(n, true)));
      document.title = page.title;
      here = name;
      $$('.bar a').forEach(a => a.getAttribute('href') === name ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
      mount();
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top, behavior: 'instant' });
      lastY = scrollY;
      main.focus({ preventScroll: true });
    };
    if (document.startViewTransition && !still) document.startViewTransition(swap).finished.catch(() => {});
    else swap();
  };

  // Remember where each page was scrolled to, for the back and forward buttons
  const remember = (method, url) => {
    try { history[method]({ page: here, top: scrollY }, '', url); return true; } catch { return false; }
  };
  try { history.scrollRestoration = 'manual'; } catch {}
  remember('replaceState');
  let noting;
  addEventListener('scroll', () => { clearTimeout(noting); noting = setTimeout(() => remember('replaceState'), 150); }, { passive: true });

  document.addEventListener('click', e => {
    const a = e.target.closest?.('a[href]');
    if (!a || a.target || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.getAttribute('href'), base), name = nameOf(url);
    if (url.origin !== base.origin || !PAGES.includes(name) || a.getAttribute('href').startsWith('#')) return;
    if (location.protocol === 'file:') return;
    e.preventDefault();
    clearTimeout(noting);
    if (name === here && !url.hash) { scrollTo({ top: 0, behavior: 'instant' }); return; }
    remember('replaceState');
    try { history.pushState({ page: name, top: 0 }, '', name + url.hash); } catch {}
    show(name, url.hash, 0);
  });
  addEventListener('popstate', e => {
    clearTimeout(noting);
    const name = e.state?.page || nameOf(location);
    if (e.state && PAGES.includes(name)) show(name, '', e.state.top || 0);
  });
  if (location.protocol !== 'file:') {
    const warm = () => PAGES.forEach(name => { load(name).catch(() => {}); });
    (window.requestIdleCallback || setTimeout)(warm);
  }
}
