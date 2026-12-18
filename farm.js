/* 18/12 sếp: "phải di chuyển được, màn hình ngang" → Nông trại Mầm Chữ bản thế giới mở (thiết kế, bản đồ, nhân vật riêng).
   Đi lại bằng cần ảo (điện thoại) hoặc WASD/mũi tên (máy tính), nút A / phím Space để làm việc với ô phía trước:
   cuốc đất → gieo hạt (= học từ mới của bài đang học) → tưới (= ôn đúng hạn 1-2-4-6 ngày) → thu hoạch (bán vàng, từ vào kho).
   Làng bên phải: bà Lưu (nhiệm vụ + chợ), Tiểu Bưu đưa thư (câu tiếng Trung). Trạng thái S.farm (đồng bộ như phần khác).
   Bản menu cũ lưu ở scratchpad farm_v1_menu.js. */
window.Farm = (function () {
  let H = null, el = null, cv = null, g = null, Q = null, raf = 0, last = 0, bg = null;
  const TS = 16, MW = 46, MH = 28, NEW_PER_DAY = 6, XP_CAP = 20, GAP = [0, 1, 2, 4, 6];
  const FIELD = { x0: 10, y0: 5, x1: 20, y1: 13 };
  const CROPC = ['#7cc142', '#ff8a1f', '#e53935', '#ffd23f', '#8e44ad', '#c49a6c', '#ff4d6d', '#2ecc71', '#ff9f1c', '#d62828', '#55a630', '#f4a261'];
  const SEASONS = [['春', 'Xuân'], ['夏', 'Hạ'], ['秋', 'Thu'], ['冬', 'Đông']];
  const SHOP = [
    { id: 'plot', ic: '🟫', n: 'Thêm 3 ô đất cuốc được', p: 60, max: 6, d: 'Trồng được nhiều từ cùng lúc' },
    { id: 'hen', ic: '🐔', n: 'Đôi gà', p: 80, max: 1, d: 'Mỗi ngày nhặt trứng được 5 vàng' },
    { id: 'cat', ic: '🐈', n: 'Mèo nhà', p: 40, max: 1, d: 'Đi theo chủ quanh nông trại' },
    { id: 'flower', ic: '🌻', n: 'Luống hoa', p: 30, max: 1, d: 'Hoa trước hiên nhà' },
    { id: 'well', ic: '⛲', n: 'Giếng đá', p: 120, max: 1, d: 'Cứu cây héo được thưởng gấp đôi vàng' }
  ];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hn = s => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const K = (x, y) => x + ',' + y;
  const sfx = k => { try { H.sfx(k); } catch (e) { } };
  const toast = t => { const b = el && el.querySelector('.fw-toast'); if (!b) return; b.textContent = t; b.classList.add('on'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), 2200); };

  /* ---------- trạng thái ---------- */
  function F() {
    const S = H.S; S.farm = S.farm || {};
    const f = S.farm;
    f.gold = f.gold == null ? 30 : f.gold; f.plots = f.plots || 6; f.plants = f.plants || {}; f.barn = f.barn || {};
    f.own = f.own || {}; f.npc = f.npc || { liu: 0, you: 0 }; f.xp = f.xp || {}; f.newd = f.newd || {}; f.q = f.q || {}; f.day = f.day || 0;
    if (!f.soil) { // lần đầu: cuốc sẵn 6 ô; chuyển cây từ bản menu (khóa số) sang toạ độ
      f.soil = []; for (let i = 0; i < 6; i++) f.soil.push(K(FIELD.x0 + 1 + (i % 3) * 2, FIELD.y0 + 1 + Math.floor(i / 3) * 2));
      const np = {}; Object.keys(f.plants).forEach(k => { if (/^\d+$/.test(k)) { const t = f.soil[+k] || f.soil[0]; np[t] = f.plants[k]; } else np[k] = f.plants[k]; });
      f.plants = np;
    }
    return f;
  }
  function units() { const b = H.S.book || 'hn'; return (window.COURSE || []).filter(u => b === 'hn' ? u.kind === 'hn' : (u.kind !== 'hn' && u.kind !== 'py' && /^h\d/.test(u.id))); }
  function openUnits() {
    const U = units(), t = H.S.tutor || {};
    let k = Math.max(0, U.findIndex(u => u.id === t.lesson));
    U.forEach((u, i) => { if ((t.passed || {})[u.id] || (H.S.course && H.S.course[u.id] && H.S.course[u.id].stars)) k = Math.max(k, i); });
    return U.slice(0, Math.min(U.length, k + 2));
  }
  function pool() { const seen = {}, out = []; openUnits().forEach(u => (u.w || []).forEach(w => { const [hz, py, vi] = w.split('|'); if (!seen[hz]) { seen[hz] = 1; out.push({ hz, py, vi }); } })); return out; }
  function sentences() { const out = []; openUnits().forEach(u => (u.s || []).forEach(s => { const [hz, py, vi] = s.split('|'); out.push({ hz: hz.replace(/\//g, ''), py, vi }); })); return out; }
  const word = hz => pool().find(w => w.hz === hz) || { hz, py: (window.pyOf && pyOf(hz)) || '', vi: '' };
  function seeds() { const f = F(), used = {}; Object.values(f.plants).forEach(p => used[p.hz] = 1); return pool().filter(w => !used[w.hz] && !f.barn[w.hz]); }
  const newLeft = () => Math.max(0, NEW_PER_DAY - (F().newd[H.today] || 0));
  const thirsty = () => { const f = F(); return Object.keys(f.plants).filter(k => f.plants[k].due <= H.today); };
  const wilted = p => dd(p.due, H.today) >= 3;
  function xp(n) { const f = F(), t = H.today, room = XP_CAP - (f.xp[t] || 0), v = Math.min(n, Math.max(0, room)); if (v > 0) { f.xp[t] = (f.xp[t] || 0) + v; try { H.addXP(v, 'nông trại'); } catch (e) { } } }
  function tick() {
    const f = F(), t = H.today;
    if (f.last !== t) {
      f.day++; f.last = t; f.wx = ['sun', 'sun', 'cloud', 'rain', 'sun', 'sun'][hn(t) % 6];
      if (f.own.hen) { f.gold += 5; f.eggs = t; }
      f.q = { d: t, n: 0, goal: 5, got: false }; f.mail = { d: t, read: false }; H.save();
    }
  }
  const season = () => { const d = F().day || 1; return { s: SEASONS[Math.floor((d - 1) / 28) % 4], n: ((d - 1) % 28) + 1 }; };

  /* ---------- bản đồ ---------- */
  // g cỏ, p đường đất, w nước, t cây to, f hàng rào, h nhà mình, s cửa hàng, o nhà dân, m hòm thư, b ghế, r đá, x bãi hoa dại
  let MAP = null;
  function buildMap() {
    const M = Array.from({ length: MH }, () => Array(MW).fill('g'));
    const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < MW && y < MH) M[y][x] = c; };
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
    for (let x = 0; x < MW; x++) { set(x, 0, 't'); set(x, 1, 't'); set(x, MH - 1, 't'); set(x, MH - 2, 't'); }
    for (let y = 0; y < MH; y++) { set(0, y, 't'); set(1, y, 't'); set(MW - 1, y, 't'); set(MW - 2, y, 't'); }
    // hàng rào nông trại, cổng phía đông
    for (let x = 2; x <= 23; x++) { set(x, 2, 'f'); set(x, 23, 'f'); }
    for (let y = 2; y <= 23; y++) { set(23, y, 'f'); }
    set(23, 11, 'p'); set(23, 12, 'p');
    rect(4, 3, 8, 6, 'h');                 // nhà
    rect(6, 7, 6, 11, 'p'); rect(6, 11, 45, 12, 'p'); // đường ra làng
    rect(3, 16, 8, 20, 'w'); set(3, 16, 'g'); set(8, 20, 'g'); set(3, 20, 'g'); set(8, 16, 'g'); // ao
    rect(29, 4, 35, 7, 's');               // cửa hàng bà Lưu
    rect(32, 8, 32, 10, 'p');
    rect(26, 16, 29, 19, 'o'); rect(35, 16, 38, 19, 'o');
    rect(27, 13, 27, 15, 'p'); rect(36, 13, 36, 15, 'p');
    set(39, 10, 'm');                       // hòm thư bưu điện
    set(25, 9, 'b'); set(38, 9, 'b');
    [[24, 4], [26, 6], [39, 5], [41, 15], [24, 20], [31, 21], [40, 22], [42, 7], [33, 15], [14, 18], [18, 21], [12, 20], [20, 17], [3, 9], [3, 12]].forEach(([x, y]) => set(x, y, 't'));
    [[11, 17], [16, 19], [21, 20], [30, 14], [42, 19], [5, 22], [25, 23]].forEach(([x, y]) => set(x, y, 'r'));
    [[9, 3], [10, 3], [19, 3], [20, 3], [27, 22], [28, 22], [43, 13], [43, 14]].forEach(([x, y]) => set(x, y, 'x'));
    return M;
  }
  const tile = (x, y) => (MAP[y] && MAP[y][x]) || 't';
  const SOLID = { t: 1, f: 1, h: 1, s: 1, o: 1, w: 1, m: 1, b: 1, r: 1 };
  const inField = (x, y) => x >= FIELD.x0 && x <= FIELD.x1 && y >= FIELD.y0 && y <= FIELD.y1;

  /* ---------- vẽ nền (một lần) ---------- */
  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function paintBG() {
    bg = document.createElement('canvas'); bg.width = MW * TS; bg.height = MH * TS; const c = bg.getContext('2d'); const R = rnd(7);
    const px = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const X = x * TS, Y = y * TS, t = tile(x, y);
      // nền cỏ cho mọi ô
      px(X, Y, TS, TS, (x + y) % 2 ? '#78c257' : '#73bd52');
      for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 15), Y + Math.floor(R() * 14), 1, 2, '#5fa743');
      if (t === 'p') { px(X, Y, TS, TS, '#d8b47a'); for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 14), Y + Math.floor(R() * 14), 2, 1, '#c29b62'); }
      if (t === 'w') { px(X, Y, TS, TS, '#4c9fe0'); px(X + 2 + Math.floor(R() * 8), Y + 4 + Math.floor(R() * 8), 5, 1, '#8cc8f5'); }
      if (t === 'x') { for (let i = 0; i < 4; i++) { const fx = X + 2 + Math.floor(R() * 11), fy = Y + 2 + Math.floor(R() * 11); px(fx, fy, 2, 2, ['#ff6b9a', '#ffd23f', '#ffffff', '#b388ff'][i]); px(fx, fy + 2, 1, 2, '#3d8f2f'); } }
      if (t === 'r') { px(X + 3, Y + 7, 10, 6, '#9aa0a6'); px(X + 4, Y + 6, 8, 2, '#b8bec4'); px(X + 3, Y + 12, 10, 1, '#6c7378'); }
      if (t === 'f') { px(X, Y + 5, TS, 2, '#a5733f'); px(X, Y + 10, TS, 2, '#a5733f'); px(X + 2, Y + 3, 3, 11, '#8a5a2b'); px(X + 11, Y + 3, 3, 11, '#8a5a2b'); }
      if (t === 'b') { px(X + 1, Y + 7, 14, 3, '#a0663a'); px(X + 2, Y + 10, 2, 4, '#6e4422'); px(X + 12, Y + 10, 2, 4, '#6e4422'); px(X + 1, Y + 3, 14, 2, '#a0663a'); }
      if (t === 'm') { px(X + 7, Y + 8, 2, 7, '#6e4422'); px(X + 3, Y + 3, 10, 6, '#2f80ed'); px(X + 3, Y + 3, 10, 2, '#1c5fb8'); px(X + 12, Y + 2, 2, 4, '#e53935'); }
    }
    // ao: viền
    c.strokeStyle = '#2d6fa8'; c.lineWidth = 1;
    // nhà mình
    const house = (x0, y0, w, h, roof, wall, sign) => {
      const X = x0 * TS, Y = y0 * TS, W = w * TS, Hh = h * TS;
      px(X + 2, Y + Hh * .42, W - 4, Hh * .58, wall);
      for (let i = 0; i < W - 4; i += 6) px(X + 2 + i, Y + Hh * .42, 1, Hh * .58, 'rgba(0,0,0,.06)');
      c.fillStyle = roof; c.beginPath(); c.moveTo(X - 3, Y + Hh * .46); c.lineTo(X + W / 2, Y + 2); c.lineTo(X + W + 3, Y + Hh * .46); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(X - 3, Y + Hh * .46 - 3, W + 6, 3);
      const dx = X + W / 2 - 6; px(dx, Y + Hh - 18, 12, 18, '#6b3f1f'); px(dx + 9, Y + Hh - 10, 2, 2, '#ffd23f');
      px(X + 8, Y + Hh * .55, 12, 10, '#bfe6ff'); px(X + 13, Y + Hh * .55, 2, 10, '#7a5230'); px(X + W - 20, Y + Hh * .55, 12, 10, '#bfe6ff'); px(X + W - 15, Y + Hh * .55, 2, 10, '#7a5230');
      if (sign) { px(X + W / 2 - 16, Y + Hh * .3, 32, 11, '#f6e7c1'); c.fillStyle = '#5a3b00'; c.font = 'bold 9px "Noto Serif SC",serif'; c.textAlign = 'center'; c.fillText(sign, X + W / 2, Y + Hh * .3 + 9); }
    };
    house(4, 3, 5, 4, '#c0473a', '#f1dfb8');
    house(29, 4, 7, 4, '#3f8f5a', '#f6ead0', '商店');
    house(26, 16, 4, 4, '#3b6fb6', '#efe2c6');
    house(35, 16, 4, 4, '#b8742a', '#efe2c6');
    // cây to (vẽ tán trùm lên)
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (tile(x, y) === 't') {
      const X = x * TS, Y = y * TS; px(X + 6, Y + 9, 4, 7, '#6e4422');
      c.fillStyle = '#2f7d32'; c.beginPath(); c.arc(X + 8, Y + 6, 8, 0, 7); c.fill();
      c.fillStyle = '#3d9a40'; c.beginPath(); c.arc(X + 6, Y + 4, 5, 0, 7); c.fill();
      c.fillStyle = '#57b65a'; c.fillRect(X + 4, Y + 1, 3, 2);
    }
  }

  /* ---------- nhân vật ---------- */
  const P = { x: 6.5, y: 8.5, dir: 'd', walk: 0, moving: false };
  const NPC = {
    liu: { x: 32.5, y: 8.6, n: '刘奶奶', vi: 'Bà Lưu', hair: '#d9d9d9', shirt: '#8e44ad', pants: '#5d4037', dir: 'd', walk: 0 },
    you: { x: 37.5, y: 10.6, n: '小邮', vi: 'Tiểu Bưu', hair: '#3b2a1a', shirt: '#2f80ed', pants: '#1f3b63', dir: 'l', walk: 0, route: [[37.5, 10.6], [27.5, 10.6]], ri: 1, wait: 0 }
  };
  const PETS = [];
  function drawPerson(c, x, y, o, isP) {
    const X = Math.round(x * TS - 8), Y = Math.round(y * TS - 14), f = Math.floor(o.walk * 6) % 2;
    const px = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(X + a, Y + b, w, h); };
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(X + 8, Y + 15, 5, 2, 0, 0, 7); c.fill();
    const skin = '#f2c79a', hair = o.hair || '#4a2c17', shirt = o.shirt || '#e0532f', pants = o.pants || '#2e4a7d';
    // chân
    if (o.moving) { px(4, 12, 3, f ? 3 : 2, pants); px(9, 12, 3, f ? 2 : 3, pants); } else { px(4, 12, 3, 3, pants); px(9, 12, 3, 3, pants); }
    px(3, 7, 10, 6, shirt); px(3, 12, 10, 1, 'rgba(0,0,0,.2)');
    px(1, 8, 2, 4, skin); px(13, 8, 2, 4, skin);
    px(4, 1, 8, 7, skin);
    if (o.dir === 'u') { px(3, 0, 10, 7, hair); }
    else {
      px(3, 0, 10, 3, hair); px(3, 3, 1, 3, hair); px(12, 3, 1, 3, hair);
      if (o.dir === 'd') { px(6, 4, 1, 2, '#2b1a0e'); px(9, 4, 1, 2, '#2b1a0e'); px(7, 6, 2, 1, '#d98b6a'); }
      if (o.dir === 'l') { px(5, 4, 1, 2, '#2b1a0e'); px(10, 2, 3, 5, hair); }
      if (o.dir === 'r') { px(10, 4, 1, 2, '#2b1a0e'); px(3, 2, 3, 5, hair); }
    }
    if (isP) { px(2, -1, 12, 2, '#e8c66a'); px(4, -3, 8, 2, '#e8c66a'); px(4, -1, 8, 1, '#c0473a'); } // nón lá rơm
  }
  function drawPlant(c, k, p, near) {
    const [x, y] = k.split(',').map(Number), X = x * TS, Y = y * TS, due = p.due <= H.today, dry = due && wilted(p), col = CROPC[hn(p.hz) % CROPC.length];
    const px = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); };
    const leaf = dry ? '#9a8a4a' : '#3fa34d', leaf2 = dry ? '#7e6f38' : '#2e7d32';
    if (p.st <= 1) { px(7, 9, 2, 4, leaf2); px(4, 8, 4, 2, leaf); px(8, 7, 4, 2, leaf); }
    else if (p.st === 2) { px(7, 6, 2, 7, leaf2); px(3, 7, 5, 3, leaf); px(8, 5, 5, 3, leaf); px(5, 10, 3, 2, leaf); }
    else if (p.st === 3) { px(7, 2, 2, 11, leaf2); px(3, 4, 5, 3, leaf); px(8, 3, 5, 3, leaf); px(3, 8, 5, 3, leaf); px(8, 7, 5, 3, leaf); }
    else { px(7, 3, 2, 10, leaf2); px(3, 6, 5, 3, leaf); px(8, 5, 5, 3, leaf); c.fillStyle = dry ? '#a08060' : col; c.beginPath(); c.arc(X + 5, Y + 5, 3.2, 0, 7); c.arc(X + 11, Y + 8, 3.2, 0, 7); c.fill(); px(4, 3, 1, 1, '#fff'); }
    if (due) { // bong bóng báo hiệu
      const b = Math.sin(performance.now() / 300) * 1.5;
      c.fillStyle = '#fff'; c.beginPath(); c.arc(X + 13, Y - 3 + b, 5, 0, 7); c.fill();
      c.fillStyle = dry ? '#a0522d' : p.st >= 4 ? '#f5b700' : '#2f8fe0';
      if (p.st >= 4 && !dry) { c.fillRect(X + 12, Y - 7 + b, 2, 8); c.fillRect(X + 9, Y - 4 + b, 8, 2); }
      else { c.beginPath(); c.moveTo(X + 13, Y - 7 + b); c.lineTo(X + 16, Y - 2 + b); c.arc(X + 13, Y - 2 + b, 3, 0, Math.PI); c.closePath(); c.fill(); }
    }
    if (near) { c.font = '9px "Noto Serif SC",serif'; c.textAlign = 'center'; c.fillStyle = 'rgba(0,0,0,.55)'; const w = c.measureText(p.hz).width + 4; c.fillRect(X + 8 - w / 2, Y + 15, w, 10); c.fillStyle = '#fff'; c.fillText(p.hz, X + 8, Y + 23); }
  }

  /* ---------- vòng lặp ---------- */
  const keys = {}, joy = { on: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };
  let scale = 3, camX = 0, camY = 0, modalOpen = false;
  function resize() {
    if (!cv) return; const dpr = Math.min(2, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    scale = Math.max(2, Math.round(Math.min(w / (TS * 17), h / (TS * 10)) * dpr)) / dpr; cv._dpr = dpr;
    const rot = el.querySelector('.fw-rot'); if (rot) rot.hidden = !(h > w * 1.1);
  }
  function front() { const tx = Math.floor(P.x), ty = Math.floor(P.y); const d = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[P.dir]; return [tx + d[0], ty + d[1]]; }
  function blocked(x, y) {
    const pts = [[x - .3, y - .1], [x + .3, y - .1], [x - .3, y + .35], [x + .3, y + .35]];
    return pts.some(([a, b]) => SOLID[tile(Math.floor(a), Math.floor(b))]);
  }
  function step(dt) {
    let vx = 0, vy = 0;
    if (keys.ArrowLeft || keys.a) vx -= 1; if (keys.ArrowRight || keys.d) vx += 1; if (keys.ArrowUp || keys.w) vy -= 1; if (keys.ArrowDown || keys.s) vy += 1;
    if (joy.on) { const m = Math.hypot(joy.dx, joy.dy); if (m > 8) { vx = joy.dx / Math.max(m, 40); vy = joy.dy / Math.max(m, 40); } }
    const m = Math.hypot(vx, vy); P.moving = !modalOpen && m > .1;
    if (P.moving) {
      if (m > 1) { vx /= m; vy /= m; }
      P.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'l' : 'r') : (vy < 0 ? 'u' : 'd');
      const sp = 4.6 * dt; const nx = P.x + vx * sp, ny = P.y + vy * sp;
      if (!blocked(nx, P.y)) P.x = nx; if (!blocked(P.x, ny)) P.y = ny; P.walk += dt;
    }
    const y = NPC.you; // Tiểu Bưu đi lại giữa bưu điện và cổng làng
    if (y.wait > 0) { y.wait -= dt; y.moving = false; } else {
      const [tx, ty] = y.route[y.ri], dx = tx - y.x; y.moving = Math.abs(dx) > .05;
      if (y.moving) { y.x += Math.sign(dx) * Math.min(Math.abs(dx), 1.6 * dt); y.dir = dx < 0 ? 'l' : 'r'; y.walk += dt; } else { y.ri = 1 - y.ri; y.wait = 3 + Math.random() * 3; y.dir = 'd'; }
      y.y = ty;
    }
    const L = NPC.liu; L.dir = Math.hypot(P.x - L.x, P.y - L.y) < 3 ? (Math.abs(P.x - L.x) > Math.abs(P.y - L.y) ? (P.x < L.x ? 'l' : 'r') : (P.y < L.y ? 'u' : 'd')) : 'd';
    PETS.forEach(a => { a.t -= dt; if (a.t < 0) { a.t = 1 + Math.random() * 2.5; const an = Math.random() * 7; a.vx = Math.cos(an) * .9; a.vy = Math.sin(an) * .9; if (Math.random() < .4) a.vx = a.vy = 0; }
      if (a.follow) { const dx = P.x - .8 - a.x, dy = P.y - a.y, d = Math.hypot(dx, dy); if (d > 1.5) { a.vx = dx / d * 3; a.vy = dy / d * 3; } else if (d < 1) a.vx = a.vy = 0; }
      const nx = a.x + a.vx * dt, ny = a.y + a.vy * dt; if (!blocked(nx, ny) && (!a.pen || (nx > a.pen[0] && nx < a.pen[2] && ny > a.pen[1] && ny < a.pen[3]))) { a.x = nx; a.y = ny; } else a.t = 0; });
  }
  function hint() {
    const [fx, fy] = front(), k = K(fx, fy), f = F(), p = f.plants[k], t = tile(fx, fy);
    const nearNpc = Object.entries(NPC).find(([, n]) => Math.hypot(n.x - (fx + .5), n.y - (fy + .5)) < 1.1 || Math.hypot(n.x - P.x, n.y - P.y) < 1.2);
    if (nearNpc) return ['talk', 'Nói chuyện', nearNpc[0]];
    if (t === 'm') return ['mail', 'Xem thư'];
    if (t === 'h' && fx === 6 && fy === 6) return ['home', 'Vào nhà'];
    if (t === 's' && fx === 32 && fy === 7) return ['shop', 'Vào chợ'];
    if (p) return p.due <= H.today ? (p.st >= 4 && !wilted(p) ? ['water', 'Thu hoạch', k] : ['water', wilted(p) ? 'Cứu cây' : 'Tưới', k]) : ['look', 'Xem cây', k];
    if (f.soil.includes(k)) return ['sow', 'Gieo hạt', k];
    if (inField(fx, fy) && t === 'g') return ['till', 'Cuốc đất', k];
    return null;
  }
  function render(now) {
    raf = requestAnimationFrame(render);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    step(dt);
    const dpr = cv._dpr || 1, s = scale * dpr, vw = cv.width / s, vh = cv.height / s;
    camX = Math.max(0, Math.min(MW * TS - vw, P.x * TS - vw / 2)); camY = Math.max(0, Math.min(MH * TS - vh, P.y * TS - vh / 2));
    if (MW * TS < vw) camX = (MW * TS - vw) / 2;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2f7d32'; g.fillRect(0, 0, cv.width, cv.height);
    g.imageSmoothingEnabled = false; g.setTransform(s, 0, 0, s, -Math.round(camX * s), -Math.round(camY * s));
    g.drawImage(bg, 0, 0);
    const f = F();
    // nước lấp lánh
    const tw = Math.floor(now / 500);
    for (let y = 16; y <= 20; y++) for (let x = 3; x <= 8; x++) if (tile(x, y) === 'w' && (x * 7 + y * 3 + tw) % 5 === 0) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x * TS + 4, y * TS + 6, 4, 1); }
    // đất đã cuốc
    f.soil.forEach(k => { const [x, y] = k.split(',').map(Number), p = f.plants[k], wet = p && p.due > H.today; g.fillStyle = wet ? '#5e3a20' : '#8a5a34'; g.fillRect(x * TS + 1, y * TS + 1, TS - 2, TS - 2); g.fillStyle = wet ? '#4e3018' : '#76492a'; for (let i = 3; i < TS; i += 4) g.fillRect(x * TS + 2, y * TS + i, TS - 4, 1); });
    // đồ trang trí đã mua
    if (f.own.flower) [[4, 7], [5, 7], [7, 7], [8, 7]].forEach(([x, y]) => { g.fillStyle = '#3d8f2f'; g.fillRect(x * TS + 7, y * TS + 6, 2, 8); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x * TS + 8, y * TS + 5, 4, 0, 7); g.fill(); g.fillStyle = '#7a4a1a'; g.fillRect(x * TS + 7, y * TS + 4, 2, 2); });
    if (f.own.well) { const X = 10 * TS, Y = 16 * TS; g.fillStyle = '#8d939a'; g.fillRect(X + 1, Y + 6, 14, 9); g.fillStyle = '#3c78b5'; g.fillRect(X + 3, Y + 7, 10, 3); g.fillStyle = '#7a4a1a'; g.fillRect(X + 1, Y - 2, 2, 9); g.fillRect(X + 13, Y - 2, 2, 9); g.fillStyle = '#b5483b'; g.fillRect(X - 1, Y - 4, 18, 3); }
    if (f.own.hen) { g.fillStyle = '#a5733f'; [[13, 16], [19, 16], [13, 21], [19, 21]].forEach(() => 0); g.strokeStyle = '#a5733f'; g.lineWidth = 1; g.strokeRect(13 * TS, 16 * TS, 6 * TS, 5 * TS); }
    // vật thể sắp theo chiều sâu
    const near = (k) => { const [x, y] = k.split(',').map(Number); return Math.hypot(x + .5 - P.x, y + .5 - P.y) < 3.2; };
    const objs = [];
    Object.keys(f.plants).forEach(k => objs.push({ y: +k.split(',')[1] + .9, d: () => drawPlant(g, k, f.plants[k], near(k)) }));
    objs.push({ y: P.y, d: () => drawPerson(g, P.x, P.y, P, true) });
    Object.values(NPC).forEach(n => objs.push({ y: n.y, d: () => { drawPerson(g, n.x, n.y, n); if (Math.hypot(n.x - P.x, n.y - P.y) < 4) { g.font = '8px system-ui'; g.textAlign = 'center'; g.fillStyle = 'rgba(0,0,0,.55)'; const t = n.vi; const w = g.measureText(t).width + 6; g.fillRect(n.x * TS - w / 2, n.y * TS - 26, w, 10); g.fillStyle = '#fff'; g.fillText(t, n.x * TS, n.y * TS - 18); } } }));
    PETS.forEach(a => objs.push({ y: a.y, d: () => { const X = a.x * TS, Y = a.y * TS; if (a.kind === 'hen') { g.fillStyle = '#fff'; g.fillRect(X - 4, Y - 6, 8, 6); g.fillRect(X + (a.vx < 0 ? -5 : 2), Y - 9, 4, 4); g.fillStyle = '#e53935'; g.fillRect(X + (a.vx < 0 ? -4 : 3), Y - 10, 2, 1); g.fillStyle = '#ffb300'; g.fillRect(X + (a.vx < 0 ? -6 : 5), Y - 8, 2, 1); } else { g.fillStyle = '#f0a04b'; g.fillRect(X - 5, Y - 5, 9, 5); g.fillRect(X + (a.vx < 0 ? -6 : 2), Y - 8, 5, 4); g.fillRect(X + (a.vx < 0 ? 4 : -7), Y - 7, 2, 4); g.fillStyle = '#c97a2a'; g.fillRect(X + (a.vx < 0 ? -6 : 2), Y - 9, 1, 1); g.fillRect(X + (a.vx < 0 ? -2 : 6), Y - 9, 1, 1); } } }));
    objs.sort((a, b) => a.y - b.y).forEach(o => o.d());
    // ô đang nhắm
    const h = modalOpen ? null : hint();
    if (h) { const [fx, fy] = front(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1; g.strokeRect(fx * TS + .5, fy * TS + .5, TS - 1, TS - 1); }
    // ánh sáng theo giờ thật + mưa
    g.setTransform(1, 0, 0, 1, 0, 0);
    const hr = new Date().getHours() + new Date().getMinutes() / 60;
    const dark = hr >= 19 || hr < 5 ? .42 : hr >= 17.5 ? (hr - 17.5) / 1.5 * .42 : hr < 6.5 ? (6.5 - hr) / 1.5 * .42 : 0;
    if (dark > 0) { g.fillStyle = `rgba(20,30,80,${dark})`; g.fillRect(0, 0, cv.width, cv.height); }
    if (f.wx === 'rain') { g.strokeStyle = 'rgba(200,220,255,.5)'; g.lineWidth = dpr; for (let i = 0; i < 70; i++) { const x = (i * 97 + now * .35) % cv.width, y = (i * 53 + now * .9) % cv.height; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3 * dpr, y + 9 * dpr); g.stroke(); } }
    if (joy.on) { g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(joy.ox * dpr, joy.oy * dpr, 48 * dpr, 0, 7); g.fill(); const m = Math.min(1, 40 / Math.max(1, Math.hypot(joy.dx, joy.dy))); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc((joy.ox + joy.dx * m) * dpr, (joy.oy + joy.dy * m) * dpr, 22 * dpr, 0, 7); g.fill(); }
    // nút A + HUD
    const a = el.querySelector('.fw-a'); const lab = h ? h[1] : ''; if (a._l !== lab) { a._l = lab; a.querySelector('span').textContent = lab || ' '; a.classList.toggle('dim', !h); }
    if (!render._hud || now - render._hud > 500) { render._hud = now; hud(); }
  }
  function hud() {
    const f = F(), se = season(), th = thirsty().length;
    const tm = new Date(), hh = tm.getHours(), mm = String(tm.getMinutes()).padStart(2, '0');
    el.querySelector('.fw-hud').innerHTML = `<b><span class="hzf">${se.s[0]}</span> ${se.s[1]} · ngày ${se.n}</b><span>${hh}:${mm} ${f.wx === 'rain' ? '🌧️' : (hh >= 19 || hh < 5) ? '🌙' : f.wx === 'cloud' ? '⛅' : '☀️'}</span><span class="g">💰 ${f.gold}</span>`;
    const q = f.q || {};
    el.querySelector('.fw-quest').innerHTML = q.got ? '✅ Xong việc bà Lưu nhờ' : `👵 Tưới đúng ${Math.min(q.n || 0, q.goal || 5)}/${q.goal || 5} cây` + (th ? ` · 💧${th} cây khát` : '') + (seeds().length && newLeft() ? ` · 🌰${Math.min(seeds().length, newLeft())} hạt` : '');
  }

  /* ---------- hộp thoại ---------- */
  function modal(html) { if (!el) return; const m = el.querySelector('.fw-m'); modalOpen = !!html; m.innerHTML = html ? `<div class="fw-card">${html}</div>` : ''; m.hidden = !html; joy.on = false; Object.keys(keys).forEach(k => keys[k] = false); }
  function opts(w) { const P2 = pool().filter(x => x.hz !== w.hz && x.vi !== w.vi); return shuf([w, ...shuf(P2).slice(0, 3)]); }
  function ask(w, head, done) {
    const type = ['mean', 'listen', 'pick'][Math.floor(Math.random() * 3)], os = opts(w);
    Q = { w, os, done, answered: false };
    const top = type === 'mean' ? `<div class="big">${esc(w.hz)}</div><div class="py">${esc(w.py)}</div><button class="fw-say" data-k="say">🔊</button><p>Nghĩa là gì?</p>`
      : type === 'listen' ? `<button class="fw-say lg" data-k="say">🔊</button><p>Nghe và chọn chữ đúng</p>` : `<div class="vi">${esc(w.vi)}</div><p>Chữ nào có nghĩa này?</p>`;
    const ob = o => type === 'mean' ? esc(o.vi) : `<span class="zh">${esc(o.hz)}</span> <span class="py">${esc(o.py)}</span>`;
    modal(`<h3>${head}</h3><div class="fw-two"><div class="fw-q">${top}</div><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="ans" data-i="${i}">${ob(o)}</button>`).join('')}<div class="fw-fb"></div></div></div>`);
    if (type !== 'pick') setTimeout(() => H.say(w.hz), 250);
  }
  function answer(i) {
    if (!Q || Q.answered) return; Q.answered = true;
    const o = Q.os[i], ok = o.hz === Q.w.hz, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x.hz === Q.w.hz) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    H.say(Q.w.hz); sfx(ok ? 'ok' : 'no'); Q.res = ok;
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Đúng! ' : '❌ Chưa đúng. ') + `<span class="hzf">${esc(Q.w.hz)}</span> ${esc(Q.w.py)} = ${esc(Q.w.vi)}<button class="fw-btn" data-k="next">Tiếp ▸</button>`;
  }
  function water(k) {
    const f = F(), p = f.plants[k]; if (!p) return; const w = word(p.hz), wasDry = wilted(p), ripe = p.st >= 4;
    ask(w, ripe && !wasDry ? '🧺 Thu hoạch: trả lời đúng để hái' : wasDry ? '🥀 Cây héo: trả lời đúng để cứu' : '💧 Tưới cây', ok => {
      const f = F(), q = f.q;
      if (ok) {
        xp(1); q.n = (q.n || 0) + 1;
        if (ripe) { const v = 10 * (wasDry && f.own.well ? 2 : 1); f.gold += v; f.barn[p.hz] = { d: H.today }; delete f.plants[k]; toast(`🧺 Hái được ${p.hz}! +${v} vàng · từ đã vào kho`); sfx('done'); }
        else { p.st++; p.due = H.addDays(H.today, GAP[p.st]); f.gold += 1; toast(p.st >= 4 ? '🌟 Cây đã lớn hết cỡ, lần tưới tới sẽ thu hoạch' : '💧 Cây lớn thêm! +1 vàng'); }
        if (!q.got && q.n >= (q.goal || 5)) { q.got = true; f.gold += 20; f.npc.liu++; setTimeout(() => toast('👵 Bà Lưu: 谢谢！ +20 vàng, ❤️+1'), 1200); try { H.cheer(); } catch (e) { } }
      } else { p.st = Math.max(1, p.st - 1); p.miss = (p.miss || 0) + 1; toast('Cây còn khát, quay lại tưới sau nhé'); }
      H.save(); modal('');
    });
  }
  function sow(k) {
    const f = F(), sd = seeds();
    if (!sd.length) return toast('Hết hạt giống: học bài mới với cô để có thêm hạt');
    if (!newLeft()) return toast(`Hôm nay gieo đủ ${NEW_PER_DAY} hạt rồi, mai gieo tiếp`);
    const w = sd[0];
    modal(`<h3>🌰 Hạt giống mới</h3><div class="fw-two"><div class="fw-q"><div class="big">${esc(w.hz)}</div><div class="py">${esc(w.py)}</div><button class="fw-say" data-k="sayw" data-hz="${esc(w.hz)}">🔊</button></div>
      <div><div class="vi" style="margin:6px 0 10px">${esc(w.vi)}</div><p>Nghe 2 lần, đọc to theo, rồi gieo.</p><button class="fw-btn" data-k="plant" data-t="${k}" data-hz="${esc(w.hz)}">🌱 Gieo hạt</button><button class="fw-btn alt" data-k="x">Để sau</button></div></div>`);
    setTimeout(() => H.say(w.hz), 250);
  }
  function plant(k, hz) {
    const f = F(); if (f.plants[k]) return;
    f.plants[k] = { hz, st: 1, due: H.addDays(H.today, 1), at: H.today };
    f.newd[H.today] = (f.newd[H.today] || 0) + 1; xp(1); H.save(); sfx('xp'); modal(''); toast('🌱 Đã gieo ' + hz + ' · mai ra tưới');
  }
  function till(k) {
    const f = F(); if (f.soil.length >= f.plots) return toast(`Đã cuốc đủ ${f.plots} ô. Mua thêm đất ở chợ bà Lưu`);
    f.soil.push(k); H.save(); sfx('tap'); toast('⛏️ Cuốc xong! Bấm lần nữa để gieo hạt');
  }
  function talk(who) {
    const f = F(), n = NPC[who];
    if (who === 'you') return mail(true);
    const q = f.q || {}, th = thirsty().length;
    const line = q.got ? ['谢谢你！', 'xièxie nǐ!', 'Cảm ơn cháu! Mai bà lại nhờ nhé.']
      : ['今天浇水了吗？', 'jīntiān jiāo shuǐ le ma?', `Hôm nay cháu tưới đúng ${q.goal || 5} cây giúp bà nhé, bà trả 20 vàng. ${th ? 'Ruộng đang có ' + th + ' cây khát đấy.' : 'Chưa có cây khát thì gieo hạt mới đi.'}`];
    modal(`<h3>👵 ${n.vi} <span class="py">${n.n} · ❤️ ${f.npc.liu}</span></h3><p class="zh" style="font-size:22px;margin:4px 0">${line[0]}</p><p class="py">${line[1]}</p><p>${line[2]}</p>
      <div class="fw-row"><button class="fw-btn" data-k="shop">🏪 Xem hàng</button><button class="fw-btn alt" data-k="x">Tạm biệt</button></div>`);
    H.say(line[0]);
  }
  function mail(fromNpc) {
    const f = F(), ss = sentences();
    if (!ss.length) return modal(`<h3>✉️ Hòm thư</h3><p>Chưa có thư.</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    if (f.mail && f.mail.read) return modal(`<h3>✉️ ${fromNpc ? 'Tiểu Bưu 小邮' : 'Hòm thư'}</h3><p class="zh" style="font-size:20px">明天见！ <span class="py">míngtiān jiàn</span></p><p>Hôm nay đọc thư rồi, mai có thư mới nhé.</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const s = ss[hn(H.today) % ss.length], os = shuf([s, ...shuf(ss.filter(x => x.vi !== s.vi)).slice(0, 2)]);
    Q = { mail: true, s, os, answered: false };
    modal(`<h3>✉️ Thư Tiểu Bưu mang tới <span class="py">小邮 · ❤️ ${f.npc.you}</span></h3><div class="fw-two"><div class="fw-q"><div class="big" style="font-size:30px">${esc(s.hz)}</div><div class="py">${esc(s.py)}</div><button class="fw-say" data-k="says">🔊</button><p>Thư viết gì?</p></div>
      <div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="mans" data-i="${i}">${esc(o.vi)}</button>`).join('')}<div class="fw-fb"></div></div></div>`);
    setTimeout(() => H.say(s.hz), 250);
  }
  function mans(i) {
    if (!Q || Q.answered) return; Q.answered = true;
    const f = F(), ok = Q.os[i] === Q.s, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x === Q.s) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    f.mail.read = true; if (ok) { f.gold += 15; f.npc.you++; xp(2); } H.save(); sfx(ok ? 'ok' : 'no');
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Hiểu thư rồi! +15 vàng, Tiểu Bưu ❤️+1' : '❌ Nghĩa đúng: ' + esc(Q.s.vi)) + '<button class="fw-btn" data-k="x">Xong</button>';
  }
  function shop() {
    const f = F();
    modal(`<h3>🏪 Chợ của bà Lưu <span class="py">商店 shāngdiàn</span> · 💰 ${f.gold}</h3><div class="fw-shop">${SHOP.map(s => {
      const n = s.id === 'plot' ? (f.plots - 6) / 3 : (f.own[s.id] ? 1 : 0), full = n >= s.max;
      return `<div class="fw-it"><span class="ic">${s.ic}</span><div><b>${s.n}</b><small>${s.d}${s.id === 'plot' ? ' · đang có ' + f.plots + ' ô' : ''}</small></div><button data-k="buy" data-id="${s.id}" ${full || f.gold < s.p ? 'disabled' : ''}>${full ? 'Đã có' : '💰 ' + s.p}</button></div>`;
    }).join('')}</div><p class="py">Vàng: tưới đúng +1 · thu hoạch +10 · việc bà nhờ +20 · đọc thư +15</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function buy(id) { const f = F(), s = SHOP.find(x => x.id === id); if (!s || f.gold < s.p) return; f.gold -= s.p; if (id === 'plot') f.plots += 3; else f.own[id] = 1; H.save(); sfx('done'); pets(); shop(); }
  function look(k) {
    const p = F().plants[k], w = word(p.hz); H.say(p.hz);
    modal(`<h3>🌿 Cây ${esc(p.hz)}</h3><div class="fw-two"><div class="fw-q"><div class="big">${esc(p.hz)}</div><div class="py">${esc(w.py)}</div></div><div><div class="vi">${esc(w.vi)}</div><p>Đã tưới. Lần tưới tới: <b>${p.due === H.addDays(H.today, 1) ? 'ngày mai' : p.due.split('-').reverse().slice(0, 2).join('/')}</b></p><p>Lớn: ${'🟩'.repeat(p.st)}${'⬜'.repeat(4 - p.st)}</p><button class="fw-btn alt" data-k="x">Đóng</button></div></div>`);
  }
  function home() {
    const f = F();
    modal(`<h3>🏠 Nhà</h3><p>Kho đã có <b>${Object.keys(f.barn).length}</b> từ thuộc chắc · đang trồng <b>${Object.keys(f.plants).length}</b> cây · 💰 ${f.gold}</p><p>Ra khỏi game thì tiến độ vẫn được lưu.</p><div class="fw-row"><button class="fw-btn" data-k="close">🛏️ Nghỉ (thoát game)</button><button class="fw-btn alt" data-k="x">Ở lại chơi</button></div>`);
  }
  function act() {
    if (modalOpen) return; const h = hint(); if (!h) return;
    sfx('tap');
    ({ talk: () => talk(h[2]), mail: () => mail(false), home, shop, water: () => water(h[2]), look: () => look(h[2]), sow: () => sow(h[2]), till: () => till(h[2]) })[h[0]]();
  }
  function pets() {
    const f = F(); PETS.length = 0;
    if (f.own.hen) for (let i = 0; i < 2; i++) PETS.push({ kind: 'hen', x: 15 + i * 2, y: 18.5, t: 0, vx: 0, vy: 0, pen: [13.4, 16.4, 18.6, 20.8] });
    if (f.own.cat) PETS.push({ kind: 'cat', x: P.x - 1, y: P.y, t: 0, vx: 0, vy: 0, follow: true });
  }

  /* ---------- giao diện ---------- */
  function css() {
    if (document.getElementById('farmCss')) return;
    const s = document.createElement('style'); s.id = 'farmCss';
    s.textContent = `
#farm{position:fixed;inset:0;z-index:60;background:#2f7d32;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:system-ui,sans-serif;color:#2b2112}
#farm canvas{position:absolute;inset:0;image-rendering:pixelated}
#farm .fw-top{position:absolute;top:calc(6px + env(safe-area-inset-top));left:calc(8px + env(safe-area-inset-left));right:calc(8px + env(safe-area-inset-right));display:flex;gap:8px;align-items:flex-start;pointer-events:none}
#farm .fw-hud{display:flex;gap:10px;align-items:center;background:rgba(255,248,230,.92);border:3px solid #7a5a2b;border-radius:12px;padding:5px 10px;font-size:13px}
#farm .fw-hud .g{background:#ffd34d;border-radius:10px;padding:2px 8px;font-weight:800;color:#5a3b00}
#farm .fw-quest{background:rgba(0,0,0,.45);color:#fff;border-radius:10px;padding:5px 9px;font-size:12.5px;max-width:46vw}
#farm .fw-x{pointer-events:auto;margin-left:auto;width:42px;height:42px;border-radius:12px;border:3px solid #7a5a2b;background:#fff8e6;font-size:18px}
#farm .fw-a{position:absolute;right:calc(22px + env(safe-area-inset-right));bottom:calc(22px + env(safe-area-inset-bottom));width:84px;height:84px;border-radius:50%;border:4px solid #7a5a2b;background:#ffd34d;font-weight:900;font-size:24px;color:#5a3b00;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 5px 0 #b08a1c}
#farm .fw-a span{font-size:11.5px;font-weight:800;line-height:1.1;margin-top:2px;max-width:76px;text-align:center}
#farm .fw-a.dim{opacity:.55}
#farm .fw-a:active{transform:translateY(3px);box-shadow:0 2px 0 #b08a1c}
#farm .fw-help{position:absolute;left:calc(14px + env(safe-area-inset-left));bottom:calc(14px + env(safe-area-inset-bottom));color:#fff;font-size:12px;background:rgba(0,0,0,.35);padding:4px 8px;border-radius:8px;pointer-events:none}
#farm .fw-toast{position:absolute;left:50%;top:58px;transform:translate(-50%,-10px);background:#fff8e6;border:3px solid #7a5a2b;border-radius:12px;padding:6px 12px;font-weight:700;font-size:14px;opacity:0;transition:.25s;pointer-events:none;max-width:80vw;text-align:center}
#farm .fw-toast.on{opacity:1;transform:translate(-50%,0)}
#farm .fw-m{position:absolute;inset:0;background:rgba(20,12,0,.5);display:flex;align-items:center;justify-content:center;padding:10px}
#farm .fw-card{background:#fffdf4;border:4px solid #7a5a2b;border-radius:18px;padding:12px 16px;width:min(680px,96vw);max-height:92vh;overflow:auto;box-shadow:0 6px 0 #4a2f17}
#farm .fw-card h3{margin:0 0 6px;font-size:16px}
#farm .fw-two{display:grid;grid-template-columns:minmax(150px,1fr) 1.5fr;gap:14px;align-items:center}
@media (max-aspect-ratio:1/1){#farm .fw-two{grid-template-columns:1fr}}
#farm .fw-q{text-align:center}
#farm .big{font-family:"Noto Serif SC",serif;font-size:50px;line-height:1.1}
#farm .zh{font-family:"Noto Serif SC",serif}
#farm .py{color:#8a6a35;font-size:13px}
#farm .vi{font-size:19px;font-weight:700}
#farm .fw-opts{display:grid;gap:7px}
#farm .fw-opt{min-height:46px;border:2px solid #d9c898;background:#fff;border-radius:12px;font-size:15.5px;padding:6px 12px;text-align:left;color:#2b2112}
#farm .fw-opt .zh{font-size:20px}
#farm .fw-opt.ok{border-color:#2e9d4a;background:#e5f7e8}#farm .fw-opt.no{border-color:#e0322b;background:#fde8e6}
#farm .fw-fb{font-weight:700;text-align:center;min-height:4px}
#farm .fw-btn{min-height:46px;border:0;border-radius:12px;padding:0 16px;font-weight:800;font-size:15px;background:#3d9be0;color:#fff;box-shadow:0 3px 0 #1f6aa3;width:100%;margin-top:8px}
#farm .fw-btn.alt{background:#f1e2b8;color:#4a3410;box-shadow:0 3px 0 #c9b27a}
#farm .fw-row{display:flex;gap:8px}
#farm .fw-say{border:0;background:#ffe9a8;border-radius:50%;width:46px;height:46px;font-size:21px}
#farm .fw-say.lg{width:76px;height:76px;font-size:34px}
#farm .fw-shop{display:grid;grid-template-columns:1fr 1fr;gap:7px}
@media (max-width:520px){#farm .fw-shop{grid-template-columns:1fr}}
#farm .fw-it{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #e6d7aa;border-radius:12px;padding:6px 8px}
#farm .fw-it .ic{font-size:26px}#farm .fw-it div{flex:1;font-size:14px}#farm .fw-it small{display:block;color:#7a6440;font-size:12px}
#farm .fw-it button{min-height:42px;border:0;border-radius:10px;padding:0 10px;font-weight:800;background:#ffd34d;color:#5a3b00}
#farm .fw-it button:disabled{background:#e9e3d2;color:#9a8f72}
#farm .fw-rot{position:absolute;inset:0;background:rgba(20,40,20,.88);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;z-index:5}
#farm .fw-rot[hidden],#farm .fw-m[hidden]{display:none}
#farm .fw-rot .ph{font-size:54px;animation:fwR 1.6s infinite}
@keyframes fwR{50%{transform:rotate(90deg)}}
.fmc{background:linear-gradient(160deg,#6fbf4a,#3d8f2f);color:#fff;border:0}
.fmc h2{color:#fff;margin:0}.fmc .st{color:#eaffdf}
.fmc .fmc-top{display:flex;gap:12px;align-items:center}.fmc .fmc-ic{font-size:40px}
.fmc .fmc-go{background:#ffd34d;color:#4a3000;margin-top:10px;width:100%;min-height:48px;border:0;border-radius:14px;font-weight:800;font-size:15px}
`;
    document.head.appendChild(s);
  }
  function onClick(e) {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; sfx('tap');
    if (k === 'close') return close();
    if (k === 'x') { Q = null; return modal(''); }
    if (k === 'next') { const q = Q; Q = null; return q && q.done && q.done(q.res); }
    if (k === 'ans') return answer(+b.dataset.i);
    if (k === 'mans') return mans(+b.dataset.i);
    if (k === 'say') return Q && H.say(Q.w.hz);
    if (k === 'sayw') return H.say(b.dataset.hz);
    if (k === 'says') return Q && Q.s && H.say(Q.s.hz);
    if (k === 'plant') return plant(b.dataset.t, b.dataset.hz);
    if (k === 'shop') return shop();
    if (k === 'buy') return buy(b.dataset.id);
    if (k === 'rotok') { el.querySelector('.fw-rot').hidden = true; el._rotOk = 1; return; }
  }
  function bind() {
    el.addEventListener('click', onClick);
    const A = el.querySelector('.fw-a');
    A.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); act(); });
    cv.addEventListener('pointerdown', e => { if (modalOpen) return; joy.on = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; joy.dx = joy.dy = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) { } });
    cv.addEventListener('pointermove', e => { if (joy.on && e.pointerId === joy.id) { joy.dx = e.clientX - joy.ox; joy.dy = e.clientY - joy.oy; } });
    const end = e => { if (e.pointerId === joy.id) { joy.on = false; joy.dx = joy.dy = 0; } };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    window.addEventListener('keydown', e => { if (!el || el.hidden) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault(); if (k === ' ' || k === 'e' || k === 'Enter') { if (!modalOpen) act(); return; } if (k === 'Escape') { if (modalOpen) { Q = null; modal(''); } else close(); return; } keys[k] = true; });
    window.addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false; });
    window.addEventListener('resize', resize);
  }
  function open() {
    H = window.HOCX; if (!H) return; css();
    if (!MAP) { MAP = buildMap(); paintBG(); }
    el = document.getElementById('farm');
    if (!el) {
      el = document.createElement('div'); el.id = 'farm';
      el.innerHTML = `<canvas></canvas><div class="fw-top"><div class="fw-hud"></div><div class="fw-quest"></div><button class="fw-x" data-k="close" aria-label="Thoát">✕</button></div>
        <div class="fw-help">${matchMedia('(pointer:coarse)').matches ? 'Kéo bên trái để đi · nút vàng để làm việc' : 'WASD / mũi tên để đi · Space để làm việc'}</div>
        <button class="fw-a" aria-label="Làm việc">A<span></span></button><div class="fw-toast"></div><div class="fw-m" hidden></div>
        <div class="fw-rot" hidden><div class="ph">📱</div><b>Xoay ngang điện thoại để chơi</b><button class="fw-btn alt" style="width:auto" data-k="rotok">Vẫn chơi màn dọc</button></div>`;
      document.body.appendChild(el); cv = el.querySelector('canvas'); g = cv.getContext('2d'); bind();
    }
    el.hidden = false; document.body.style.overflow = 'hidden';
    try { if (matchMedia('(pointer:coarse)').matches && el.requestFullscreen) el.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { })).catch(() => { }); } catch (e) { }
    tick(); pets(); resize(); if (el._rotOk) el.querySelector('.fw-rot').hidden = true;
    const f = F(); if (!f.seen) { f.seen = 1; H.save(); setTimeout(() => toast('Đi tới ô đất nâu trên ruộng rồi bấm nút vàng để gieo hạt 🌰'), 600); }
    cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(render);
  }
  function close() {
    Q = null; cancelAnimationFrame(raf); modal('');
    try { window.stopSay && stopSay(); } catch (e) { } try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { }
    if (el) el.hidden = true; document.body.style.overflow = ''; card();
  }
  function card() {
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home) return; css();
    let box = document.getElementById('farmCard'); if (!box) { box = document.createElement('div'); box.id = 'farmCard'; box.className = 'card fmc'; home.insertBefore(box, home.firstChild); }
    const f = F(), th = thirsty().length, sd = Math.min(seeds().length, newLeft());
    const st = f.day ? `💰 ${f.gold} · 🌾 kho ${Object.keys(f.barn).length} từ · ${th ? '💧 ' + th + ' cây đang khát' : sd ? '🌰 ' + sd + ' hạt chờ gieo' : 'ruộng tươi tốt ✓'}` : 'Game nông trại: đi lại, cuốc đất, gieo từ mới, tưới bằng cách ôn, thu hoạch bán vàng';
    box.innerHTML = `<div class="fmc-top"><div class="fmc-ic">🌾</div><div><h2>Nông trại Mầm Chữ</h2><p class="st">${st}</p></div></div><button class="fmc-go" id="fmGo">${f.day ? (th ? '💧 Ra đồng tưới ' + th + ' cây' : '▶ Ra nông trại') : '▶ Nhận nông trại (chơi màn ngang)'}</button>`;
    document.getElementById('fmGo').onclick = open;
  }
  return { open, close, card };
})();
