/* 18/12 sếp: "học tiếng Trung giống game nông trại để lấy cảm hứng" → Nông trại Mầm Chữ (字苗农场), thiết kế riêng.
   Hạt giống = từ của bài đang học (+ bài kế tiếp). Gieo = học từ. Cây "khát" = từ đến hạn ôn (ôn ngắt quãng 1-2-4-6 ngày).
   Trả lời đúng = tưới → cây lớn; đủ 4 lần → thu hoạch bán lấy vàng. Bỏ ôn lâu thì cây héo (không chết), trả lời đúng là hồi.
   Dân làng: bà Lưu (nhiệm vụ ngày + cửa hàng), Tiểu Bưu đưa thư (câu tiếng Trung từ bài đã học). Lưu trong S.farm (đồng bộ như các phần khác). */
window.Farm = (function () {
  let H = null, el = null, Q = null;
  const NEW_PER_DAY = 6, XP_CAP = 20, GAP = [0, 1, 2, 4, 6];
  const CROPS = ['🥬', '🥕', '🍅', '🌽', '🍆', '🥔', '🍓', '🍉', '🎃', '🌶️', '🥒', '🧅', '🍠'];
  const SEASONS = [['春', 'chūn', 'Xuân'], ['夏', 'xià', 'Hạ'], ['秋', 'qiū', 'Thu'], ['冬', 'dōng', 'Đông']];
  const SHOP = [
    { id: 'plot', ic: '🟫', n: 'Thêm 3 ô ruộng', p: 60, max: 4, d: 'Trồng được nhiều từ cùng lúc' },
    { id: 'hen', ic: '🐔', n: 'Chuồng gà', p: 80, max: 1, d: 'Mỗi ngày vào chơi nhặt 5 vàng tiền trứng' },
    { id: 'cat', ic: '🐈', n: 'Mèo nhà', p: 40, max: 1, d: 'Nằm sưởi nắng trên hiên' },
    { id: 'flower', ic: '🌻', n: 'Luống hoa hướng dương', p: 30, max: 1, d: 'Trồng quanh hàng rào cho đẹp' },
    { id: 'well', ic: '⛲', n: 'Giếng đá', p: 120, max: 1, d: 'Cây héo hồi lại khi tưới đúng sẽ thưởng gấp đôi vàng' }
  ];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hn = s => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);

  function F() {
    const S = H.S; S.farm = S.farm || {};
    const f = S.farm;
    f.gold = f.gold == null ? 30 : f.gold; f.plots = f.plots || 6; f.plants = f.plants || {}; f.barn = f.barn || {};
    f.own = f.own || {}; f.npc = f.npc || { liu: 0, you: 0 }; f.xp = f.xp || {}; f.newd = f.newd || {}; f.q = f.q || {}; f.day = f.day || 0;
    return f;
  }
  /* ---------- từ vựng ---------- */
  function units() { const b = H.S.book || 'hn'; return (window.COURSE || []).filter(u => b === 'hn' ? u.kind === 'hn' : (u.kind !== 'hn' && u.kind !== 'py' && /^h\d/.test(u.id))); }
  function openUnits() {
    const U = units(), t = H.S.tutor || {};
    let k = Math.max(0, U.findIndex(u => u.id === t.lesson));
    U.forEach((u, i) => { if ((t.passed || {})[u.id] || (H.S.course && H.S.course[u.id] && H.S.course[u.id].stars)) k = Math.max(k, i); });
    return U.slice(0, Math.min(U.length, k + 2)); // bài đang học + bài kế tiếp
  }
  function pool() { const seen = {}; const out = []; openUnits().forEach(u => (u.w || []).forEach(w => { const [hz, py, vi] = w.split('|'); if (!seen[hz]) { seen[hz] = 1; out.push({ hz, py, vi }); } })); return out; }
  function sentences() { const out = []; openUnits().forEach(u => (u.s || []).forEach(s => { const [hz, py, vi] = s.split('|'); out.push({ hz: hz.replace(/\//g, ''), py, vi }); })); return out; }
  const word = hz => pool().find(w => w.hz === hz) || { hz, py: (window.pyOf && pyOf(hz)) || '', vi: '' };
  function seeds() { const f = F(), used = {}; Object.values(f.plants).forEach(p => used[p.hz] = 1); return pool().filter(w => !used[w.hz] && !f.barn[w.hz]); }

  /* ---------- ngày ---------- */
  function tick() {
    const f = F(), t = H.today;
    if (f.last !== t) {
      f.day++; f.last = t;
      f.wx = ['☀️', '☀️', '⛅', '🌧️', '☀️', '🌤️'][hn(t) % 6];
      if (f.own.hen) { f.gold += 5; f.eggs = t; }
      f.q = { d: t, n: 0, goal: 5, got: false };
      f.mail = { d: t, read: false };
      H.save();
    }
  }
  const season = () => { const d = F().day || 1; return { s: SEASONS[Math.floor((d - 1) / 28) % 4], n: ((d - 1) % 28) + 1 }; };
  const thirsty = () => { const f = F(); return Object.keys(f.plants).filter(k => f.plants[k].due <= H.today).sort((a, b) => f.plants[a].due < f.plants[b].due ? -1 : 1); };
  const wilted = p => dd(p.due, H.today) >= 3;
  const emptyPlots = () => { const f = F(), o = []; for (let i = 0; i < f.plots; i++) if (!f.plants[i]) o.push(i); return o; };
  const newLeft = () => Math.max(0, NEW_PER_DAY - (F().newd[H.today] || 0));
  function xp(n) { const f = F(), t = H.today; const room = XP_CAP - (f.xp[t] || 0); const g = Math.min(n, Math.max(0, room)); if (g > 0) { f.xp[t] = (f.xp[t] || 0) + g; try { H.addXP(g, 'nông trại'); } catch (e) { } } }

  /* ---------- vẽ ---------- */
  function css() {
    if (document.getElementById('farmCss')) return;
    const s = document.createElement('style'); s.id = 'farmCss';
    s.textContent = `
#farm{position:fixed;inset:0;z-index:60;overflow:auto;background:#8fd16a;color:#2b2112;font-family:system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
#farm .fm-sky{padding:10px 12px 26px;color:#fff;position:relative}
#farm .fm-top{display:flex;align-items:center;gap:8px}
#farm .fm-x{width:40px;height:40px;border-radius:12px;border:0;background:rgba(0,0,0,.25);color:#fff;font-size:20px}
#farm .fm-t{flex:1;line-height:1.15}#farm .fm-t b{font-size:17px}#farm .fm-t small{display:block;opacity:.9;font-size:12.5px}
#farm .fm-gold{background:#ffd34d;color:#5a3b00;font-weight:800;border-radius:20px;padding:6px 12px;font-size:15px;box-shadow:0 2px 0 #c79a12}
#farm .fm-hill{position:absolute;left:0;right:0;bottom:-1px;height:26px;background:#8fd16a;border-radius:50% 50% 0 0/100% 100% 0 0}
#farm .fm-body{max-width:560px;margin:0 auto;padding:4px 12px 120px}
#farm .fm-npc{display:flex;gap:10px;align-items:flex-start;margin:6px 0 12px}
#farm .fm-av{flex:none;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;font-size:28px;background:#fff6dc;border:3px solid #7a5a2b}
#farm .fm-bub{flex:1;background:#fffdf4;border:2px solid #7a5a2b;border-radius:14px;padding:8px 11px;font-size:14px;position:relative}
#farm .fm-bub .zh{font-family:"Noto Serif SC",serif;font-size:17px}#farm .py{color:#8a6a35;font-size:12.5px}
#farm .fm-bar{height:8px;background:#eadfbe;border-radius:6px;overflow:hidden;margin-top:6px}#farm .fm-bar i{display:block;height:100%;background:#43a047}
#farm .fm-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#7a5230;padding:10px;border-radius:16px;box-shadow:inset 0 0 0 3px #5e3d20,0 4px 0 #4a2f17}
#farm .fm-plot{aspect-ratio:1;border:0;border-radius:12px;background:repeating-linear-gradient(0deg,#9b6a3d 0 9px,#8d5e33 9px 18px);position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;padding:4px;min-height:84px}
#farm .fm-plot.wet{background:repeating-linear-gradient(0deg,#6e4626 0 9px,#623e21 9px 18px)}
#farm .fm-plot .cr{font-size:34px;line-height:1;filter:drop-shadow(0 2px 0 rgba(0,0,0,.25))}
#farm .fm-plot .lb{font-family:"Noto Serif SC",serif;font-size:15px;margin-top:3px;text-shadow:0 1px 2px #000}
#farm .fm-plot .lp{font-size:10.5px;opacity:.9;text-shadow:0 1px 2px #000}
#farm .fm-plot .dr{position:absolute;top:4px;right:5px;font-size:16px;animation:fmB 1.2s infinite}
#farm .fm-plot.empty .cr{font-size:22px;opacity:.55}
#farm .fm-plot.ripe{box-shadow:0 0 0 3px #ffd34d inset}
#farm .fm-plot.dry .cr{filter:grayscale(.7) brightness(.85)}
@keyframes fmB{50%{transform:translateY(-3px)}}
#farm .fm-deco{display:flex;gap:10px;font-size:30px;margin:10px 2px;min-height:34px}
#farm .fm-acts{position:fixed;left:0;right:0;bottom:0;background:#fff8e6;border-top:3px solid #7a5a2b;padding:8px 10px calc(8px + env(safe-area-inset-bottom));display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:8px;z-index:2}
#farm .fm-acts button{min-height:52px;border:0;border-radius:14px;font-weight:700;font-size:13.5px;background:#f1e2b8;color:#4a3410;box-shadow:0 3px 0 #c9b27a}
#farm .fm-acts .go{background:#3d9be0;color:#fff;box-shadow:0 3px 0 #1f6aa3;font-size:15px}
#farm .fm-acts button:disabled{opacity:.5}
#farm .fm-acts .dot{display:inline-block;min-width:18px;padding:0 5px;border-radius:9px;background:#e0322b;color:#fff;font-size:11px;margin-left:3px}
#farm .fm-m{position:fixed;inset:0;background:rgba(30,20,5,.55);display:flex;align-items:flex-end;justify-content:center;z-index:3}
#farm .fm-card{background:#fffdf4;width:100%;max-width:560px;border-radius:20px 20px 0 0;padding:16px 16px calc(18px + env(safe-area-inset-bottom));border-top:4px solid #7a5a2b;max-height:88vh;overflow:auto}
#farm .fm-card h3{margin:0 0 6px;font-size:17px}
#farm .fm-q{text-align:center;margin:8px 0 12px}
#farm .fm-q .big{font-family:"Noto Serif SC",serif;font-size:46px;line-height:1.1}
#farm .fm-q .vi{font-size:20px;font-weight:700}
#farm .fm-opts{display:grid;gap:8px}
#farm .fm-opt{min-height:52px;border:2px solid #d9c898;background:#fff;border-radius:14px;font-size:16px;padding:8px 12px;text-align:left;color:#2b2112}
#farm .fm-opt .zh{font-family:"Noto Serif SC",serif;font-size:21px;margin-right:6px}
#farm .fm-opt.ok{border-color:#2e9d4a;background:#e5f7e8}#farm .fm-opt.no{border-color:#e0322b;background:#fde8e6}
#farm .fm-btn{min-height:50px;border:0;border-radius:14px;padding:0 18px;font-weight:700;font-size:15px;background:#3d9be0;color:#fff;box-shadow:0 3px 0 #1f6aa3;width:100%;margin-top:10px}
#farm .fm-btn.alt{background:#f1e2b8;color:#4a3410;box-shadow:0 3px 0 #c9b27a}
#farm .fm-say{border:0;background:#ffe9a8;border-radius:50%;width:48px;height:48px;font-size:22px;vertical-align:middle}
#farm .fm-fb{min-height:22px;text-align:center;font-weight:700;margin-top:8px}
#farm .fm-shop{display:grid;gap:8px}
#farm .fm-it{display:flex;align-items:center;gap:10px;background:#fff;border:2px solid #e6d7aa;border-radius:14px;padding:8px 10px}
#farm .fm-it .ic{font-size:30px}#farm .fm-it div{flex:1}#farm .fm-it small{display:block;color:#7a6440}
#farm .fm-it button{min-height:44px;border:0;border-radius:12px;padding:0 12px;font-weight:800;background:#ffd34d;color:#5a3b00}
#farm .fm-it button:disabled{background:#e9e3d2;color:#9a8f72}
.fmc{background:linear-gradient(160deg,#6fbf4a,#3d8f2f);color:#fff;border:0}
.fmc h2{color:#fff;margin:0}.fmc .st{color:#eaffdf}
.fmc .fmc-top{display:flex;gap:12px;align-items:center}.fmc .fmc-ic{font-size:40px}
.fmc .fmc-go{background:#ffd34d;color:#4a3000;margin-top:10px;width:100%;min-height:48px;border:0;border-radius:14px;font-weight:800;font-size:15px}
`;
    document.head.appendChild(s);
  }
  function sky() { const h = new Date().getHours(); return h < 5 || h >= 20 ? 'linear-gradient(#1b2a4a,#3b4f7d)' : h < 8 ? 'linear-gradient(#ffb36b,#ffd9a0)' : h >= 17 ? 'linear-gradient(#ff8a5b,#ffc27a)' : 'linear-gradient(#5db7ff,#a8dcff)'; }
  function plotHtml(i) {
    const f = F(), p = f.plants[i];
    if (!p) return `<button class="fm-plot empty" data-k="plot" data-i="${i}"><span class="cr">${seeds().length && newLeft() ? '🌰' : '·'}</span><span class="lp">${seeds().length && newLeft() ? 'gieo hạt' : 'đất trống'}</span></button>`;
    const due = p.due <= H.today, dry = due && wilted(p), crop = CROPS[hn(p.hz) % CROPS.length];
    const ic = p.st >= 4 ? crop : ['🌱', '🌱', '🌿', '🌾'][p.st] || '🌱';
    const w = word(p.hz);
    return `<button class="fm-plot ${due ? '' : 'wet'} ${dry ? 'dry' : ''} ${p.st >= 4 && due ? 'ripe' : ''}" data-k="plot" data-i="${i}">${due ? `<span class="dr">${dry ? '🥀' : p.st >= 4 ? '✨' : '💧'}</span>` : ''}<span class="cr">${ic}</span><span class="lb">${esc(p.hz)}</span><span class="lp">${esc(w.py)}</span></button>`;
  }
  function draw() {
    if (!el || el.hidden) return;
    const f = F(), se = season(), th = thirsty().length, sd = Math.min(seeds().length, newLeft(), emptyPlots().length);
    const q = f.q || {}, mailNew = f.mail && !f.mail.read && sentences().length;
    const liu = q.got ? `Cảm ơn cháu! Mai bà lại nhờ nhé. <span class="zh">谢谢！</span>`
      : th ? `<span class="zh">今天浇水了吗？</span> <span class="py">jīntiān jiāo shuǐ le ma?</span><br>Hôm nay tưới ${q.goal || 5} cây giúp bà nhé, bà trả 20 vàng.<div class="fm-bar"><i style="width:${Math.min(100, (q.n || 0) / (q.goal || 5) * 100)}%"></i></div>`
        : sd ? `Ruộng còn chỗ trống đấy. Gieo hạt mới đi cháu, mỗi hạt là một từ mới!` : `Ruộng tươi tốt quá! Mai quay lại tưới cây nhé.`;
    const deco = SHOP.filter(s => s.id !== 'plot' && f.own[s.id]).map(s => s.ic).join(' ');
    el.innerHTML = `<div class="fm-sky" style="background:${sky()}"><div class="fm-top"><button class="fm-x" data-k="close" aria-label="Đóng">✕</button>
      <div class="fm-t"><b>🌾 Nông trại Mầm Chữ</b><small><span class="hzf">${se.s[0]}</span> ${se.s[2]} · ngày ${se.n} ${f.wx || '☀️'} · 🌾 kho: ${Object.keys(f.barn).length} từ</small></div>
      <div class="fm-gold">💰 ${f.gold}</div></div><div class="fm-hill"></div></div>
      <div class="fm-body">
        <div class="fm-npc"><div class="fm-av">👵</div><div class="fm-bub"><b>Bà Lưu</b> <span class="py">刘奶奶 · ❤️ ${f.npc.liu}</span><br>${liu}</div></div>
        <div class="fm-grid">${Array.from({ length: f.plots }, (_, i) => plotHtml(i)).join('')}</div>
        <div class="fm-deco">${deco}${f.eggs === H.today ? ' <span style="font-size:14px;align-self:center">🥚 +5 vàng tiền trứng hôm nay</span>' : ''}</div>
        <p class="py" style="text-align:center">💧 cây khát = từ đến hạn ôn · tưới đúng 4 lần là thu hoạch · hạt giống lấy từ bài đang học</p>
      </div>
      <div class="fm-acts"><button class="go" data-k="water" ${th ? '' : 'disabled'}>💧 Tưới cây${th ? `<span class="dot">${th}</span>` : ''}</button>
        <button data-k="sow" ${sd ? '' : 'disabled'}>🌰 Gieo${sd ? `<span class="dot">${sd}</span>` : ''}</button>
        <button data-k="mail">✉️ Thư${mailNew ? '<span class="dot">1</span>' : ''}</button>
        <button data-k="shop">🏪 Chợ</button></div>
      <div id="fmM"></div>`;
  }
  function modal(html) { const m = el.querySelector('#fmM'); m.innerHTML = html ? `<div class="fm-m" data-k="bg"><div class="fm-card">${html}</div></div>` : ''; }

  /* ---------- câu hỏi ---------- */
  function opts(w, type) {
    const P = pool().filter(x => x.hz !== w.hz && x.vi !== w.vi);
    const wrong = shuf(P).slice(0, 3);
    return shuf([w, ...wrong]).map(x => ({ x, ok: x.hz === w.hz, type }));
  }
  function ask(w, head, done) {
    const types = ['mean', 'listen', 'pick'], type = types[Math.floor(Math.random() * types.length)];
    const os = opts(w, type);
    Q = { w, os, done, answered: false };
    const top = type === 'mean' ? `<div class="big">${esc(w.hz)}</div><div class="py">${esc(w.py)}</div><button class="fm-say" data-k="say">🔊</button><p>Nghĩa là gì?</p>`
      : type === 'listen' ? `<button class="fm-say" data-k="say" style="width:72px;height:72px;font-size:34px">🔊</button><p>Nghe và chọn chữ đúng</p>`
        : `<div class="vi">${esc(w.vi)}</div><p>Chữ nào có nghĩa này?</p>`;
    const ob = o => type === 'mean' ? esc(o.x.vi) : `<span class="zh">${esc(o.x.hz)}</span><span class="py">${esc(o.x.py)}</span>`;
    modal(`<h3>${head}</h3><div class="fm-q">${top}</div><div class="fm-opts">${os.map((o, i) => `<button class="fm-opt" data-k="ans" data-i="${i}">${ob(o)}</button>`).join('')}</div><div class="fm-fb" id="fmFb"></div>`);
    if (type !== 'pick') setTimeout(() => H.say(w.hz), 250);
  }
  function answer(i) {
    if (!Q || Q.answered) return; Q.answered = true;
    const o = Q.os[i], btns = el.querySelectorAll('.fm-opt');
    Q.os.forEach((x, k) => { if (x.ok) btns[k].classList.add('ok'); });
    if (!o.ok) btns[i].classList.add('no');
    const w = Q.w; H.say(w.hz); try { H.sfx(o.ok ? 'ok' : 'no'); } catch (e) { }
    el.querySelector('#fmFb').innerHTML = (o.ok ? '✅ Đúng rồi! ' : '❌ Chưa đúng. ') + `<span class="hzf">${esc(w.hz)}</span> ${esc(w.py)} = ${esc(w.vi)}` +
      `<button class="fm-btn" data-k="next">Tiếp ▸</button>`;
    Q.res = o.ok;
  }
  function next() { const q = Q; Q = null; if (q && q.done) q.done(q.res); }

  /* ---------- tưới (ôn) ---------- */
  function water(skip, want) { // skip: cây vừa trả lời sai (để cuối hàng); want: ô người chơi bấm
    const list = thirsty(); if (!list.length) { modal(''); draw(); return; }
    const k = (want != null && list.includes(String(want))) ? String(want) : (list.find(x => x !== skip) || list[0]);
    const f = F(), p = f.plants[k], w = word(p.hz), wasDry = wilted(p);
    ask(w, `💧 Tưới cây ${p.st >= 4 ? '(sắp thu hoạch!)' : ''} · còn ${list.length} cây khát`, ok => {
      const f = F(), q = f.q;
      if (ok) {
        xp(1); q.n = (q.n || 0) + 1;
        if (p.st >= 4) { // thu hoạch
          const g = 10 * (wasDry && f.own.well ? 2 : 1);
          f.gold += g; f.barn[p.hz] = { d: H.today }; delete f.plants[k];
          H.toast && H.toast(`🧺 Thu hoạch ${p.hz}! +${g} vàng · từ đã vào kho`); try { H.sfx('done'); } catch (e) { }
        } else { p.st++; p.due = H.addDays(H.today, GAP[p.st]); f.gold += 1; }
        if (!q.got && q.n >= (q.goal || 5)) { q.got = true; f.gold += 20; f.npc.liu++; H.toast && H.toast('👵 Bà Lưu: 谢谢！ +20 vàng, ❤️+1'); try { H.cheer(); } catch (e) { } }
      } else { p.st = Math.max(1, p.st - 1); p.due = H.today; p.miss = (p.miss || 0) + 1; p.later = Date.now(); }
      H.save();
      draw(); if (thirsty().length) water(ok ? null : k); else { modal(''); draw(); H.toast && H.toast('🌈 Tưới xong cả ruộng hôm nay!'); }
    });
  }

  /* ---------- gieo hạt (học từ mới) ---------- */
  function sow(slot) {
    const f = F(), sd = seeds(), em = emptyPlots();
    if (!sd.length) { H.toast && H.toast('Hết hạt giống: học tiếp bài mới với cô để có thêm hạt'); return; }
    if (!newLeft()) { H.toast && H.toast('Hôm nay gieo đủ ' + NEW_PER_DAY + ' hạt rồi, mai gieo tiếp nhé'); return; }
    if (!em.length) { H.toast && H.toast('Hết ô trống: thu hoạch hoặc mua thêm ruộng ở chợ'); return; }
    const i = slot != null && !f.plants[slot] ? +slot : em[0], w = sd[0], crop = CROPS[hn(w.hz) % CROPS.length];
    modal(`<h3>🌰 Hạt giống mới · ${crop}</h3><div class="fm-q"><div class="big">${esc(w.hz)}</div><div class="py">${esc(w.py)}</div><button class="fm-say" data-k="sayw" data-hz="${esc(w.hz)}">🔊</button><div class="vi" style="margin-top:8px">${esc(w.vi)}</div></div>
      <p style="text-align:center">Nghe 2 lần, đọc theo to, rồi gieo xuống ruộng.</p><button class="fm-btn" data-k="plant" data-i="${i}" data-hz="${esc(w.hz)}">🌱 Gieo xuống ô ${i + 1}</button><button class="fm-btn alt" data-k="bgclose">Để sau</button>`);
    setTimeout(() => H.say(w.hz), 250);
  }
  function plant(i, hz) {
    const f = F(); if (f.plants[i]) return;
    f.plants[i] = { hz, st: 1, due: H.addDays(H.today, 1), at: H.today };
    f.newd[H.today] = (f.newd[H.today] || 0) + 1; xp(1); H.save(); try { H.sfx('xp'); } catch (e) { }
    modal(''); draw();
    if (seeds().length && newLeft() && emptyPlots().length) setTimeout(() => sow(), 350);
  }

  /* ---------- thư của Tiểu Bưu ---------- */
  function mail() {
    const f = F(), ss = sentences();
    if (!ss.length) { modal(`<h3>✉️ Hòm thư</h3><p>Chưa có thư. Học bài đầu tiên để Tiểu Bưu mang thư tới nhé.</p><button class="fm-btn alt" data-k="bgclose">Đóng</button>`); return; }
    if (f.mail && f.mail.read) { modal(`<h3>✉️ Hòm thư</h3><p>Hôm nay đọc thư rồi. Mai Tiểu Bưu 小邮 (Xiǎo Yóu) lại đạp xe tới 🚲</p><button class="fm-btn alt" data-k="bgclose">Đóng</button>`); return; }
    const s = ss[hn(H.today) % ss.length], wrong = shuf(ss.filter(x => x.vi !== s.vi)).slice(0, 2), os = shuf([s, ...wrong]);
    Q = { mail: true, s, os, answered: false };
    modal(`<h3>✉️ Thư của Tiểu Bưu <span class="py">小邮 · ❤️ ${f.npc.you}</span></h3><div class="fm-q"><div class="big" style="font-size:30px">${esc(s.hz)}</div><div class="py">${esc(s.py)}</div><button class="fm-say" data-k="says">🔊</button><p>Thư viết gì?</p></div>
      <div class="fm-opts">${os.map((o, i) => `<button class="fm-opt" data-k="mans" data-i="${i}">${esc(o.vi)}</button>`).join('')}</div><div class="fm-fb" id="fmFb"></div>`);
    setTimeout(() => H.say(s.hz), 250);
  }
  function mans(i) {
    if (!Q || Q.answered) return; Q.answered = true;
    const f = F(), ok = Q.os[i] === Q.s, btns = el.querySelectorAll('.fm-opt');
    Q.os.forEach((x, k) => { if (x === Q.s) btns[k].classList.add('ok'); }); if (!ok) btns[i].classList.add('no');
    f.mail.read = true; if (ok) { f.gold += 15; f.npc.you++; xp(2); }
    H.save(); try { H.sfx(ok ? 'ok' : 'no'); } catch (e) { }
    el.querySelector('#fmFb').innerHTML = (ok ? '✅ Hiểu thư rồi! +15 vàng, Tiểu Bưu ❤️+1' : '❌ Câu đúng: ' + esc(Q.s.vi)) + '<button class="fm-btn" data-k="bgclose">Xong</button>';
  }

  /* ---------- chợ ---------- */
  function shop() {
    const f = F();
    modal(`<h3>🏪 Chợ của bà Lưu <span class="py">商店 shāngdiàn</span></h3><p class="py">Vàng có được khi tưới đúng (+1), thu hoạch (+10), nhiệm vụ của bà (+20), đọc thư (+15).</p><div class="fm-shop">${SHOP.map(s => {
      const n = s.id === 'plot' ? (f.plots - 6) / 3 : (f.own[s.id] ? 1 : 0), full = n >= s.max;
      return `<div class="fm-it"><span class="ic">${s.ic}</span><div><b>${s.n}</b><small>${s.d}${s.id === 'plot' ? ` · đang có ${f.plots} ô` : ''}</small></div><button data-k="buy" data-id="${s.id}" ${full || f.gold < s.p ? 'disabled' : ''}>${full ? 'Đã có' : '💰 ' + s.p}</button></div>`;
    }).join('')}</div><button class="fm-btn alt" data-k="bgclose">Đóng</button>`);
  }
  function buy(id) {
    const f = F(), s = SHOP.find(x => x.id === id); if (!s || f.gold < s.p) return;
    f.gold -= s.p; if (id === 'plot') f.plots = Math.min(18, f.plots + 3); else f.own[id] = 1;
    H.save(); try { H.sfx('done'); } catch (e) { } draw(); shop();
  }

  /* ---------- sự kiện ---------- */
  function onClick(e) {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = b.dataset.k;
    if (k === 'bg' && e.target === b) { if (!Q || Q.answered || Q.mail) { Q = null; modal(''); draw(); } return; }
    if (k === 'bg') return;
    try { H.sfx('tap'); } catch (e) { }
    if (k === 'close') return close();
    if (k === 'bgclose') { Q = null; modal(''); draw(); return; }
    if (k === 'water') return water();
    if (k === 'sow') return sow();
    if (k === 'mail') return mail();
    if (k === 'shop') return shop();
    if (k === 'buy') return buy(b.dataset.id);
    if (k === 'say') return Q && H.say(Q.w.hz);
    if (k === 'sayw') return H.say(b.dataset.hz);
    if (k === 'says') return Q && Q.s && H.say(Q.s.hz);
    if (k === 'ans') return answer(+b.dataset.i);
    if (k === 'mans') return mans(+b.dataset.i);
    if (k === 'next') return next();
    if (k === 'plant') return plant(+b.dataset.i, b.dataset.hz);
    if (k === 'plot') {
      const f = F(), i = +b.dataset.i, p = f.plants[i];
      if (!p) return sow(i);
      if (p.due <= H.today) return water(null, i);
      const w = word(p.hz);
      H.say(p.hz);
      modal(`<h3>${p.st >= 4 ? CROPS[hn(p.hz) % CROPS.length] : '🌿'} Ô ${i + 1}</h3><div class="fm-q"><div class="big">${esc(p.hz)}</div><div class="py">${esc(w.py)}</div><div class="vi">${esc(w.vi)}</div></div>
        <p style="text-align:center">Đã tưới · lần tưới tới: <b>${p.due === H.addDays(H.today, 1) ? 'ngày mai' : p.due}</b> · tiến độ ${'🟩'.repeat(p.st)}${'⬜'.repeat(4 - p.st)}</p><button class="fm-btn alt" data-k="bgclose">Đóng</button>`);
    }
  }
  function open() {
    H = window.HOCX; if (!H) return; css();
    el = document.getElementById('farm'); if (!el) { el = document.createElement('div'); el.id = 'farm'; document.body.appendChild(el); }
    if (!el.dataset.on) { el.addEventListener('click', onClick); el.dataset.on = 1; }
    el.hidden = false; document.body.style.overflow = 'hidden';
    tick(); draw();
  }
  function close() { Q = null; try { window.stopSay && stopSay(); } catch (e) { } if (el) { el.hidden = true; el.innerHTML = ''; } document.body.style.overflow = ''; card(); }
  function card() {
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home) return; css();
    let box = document.getElementById('farmCard'); if (!box) { box = document.createElement('div'); box.id = 'farmCard'; box.className = 'card fmc'; home.insertBefore(box, home.firstChild); }
    const f = F(), th = thirsty().length, sd = Math.min(seeds().length, newLeft(), emptyPlots().length);
    const st = f.day ? `💰 ${f.gold} · 🌾 kho ${Object.keys(f.barn).length} từ · ${th ? '💧 ' + th + ' cây đang khát' : sd ? '🌰 ' + sd + ' hạt chờ gieo' : 'ruộng tươi tốt ✓'}` : 'Gieo từ mới thành cây, tưới bằng cách ôn, thu hoạch bán lấy vàng';
    box.innerHTML = `<div class="fmc-top"><div class="fmc-ic">🌾</div><div><h2>Nông trại Mầm Chữ</h2><p class="st">${st}</p></div></div><button class="fmc-go" id="fmGo">${f.day ? (th ? '💧 Ra tưới ' + th + ' cây' : '▶ Vào nông trại') : '▶ Nhận mảnh ruộng đầu tiên'}</button>`;
    document.getElementById('fmGo').onclick = open;
  }
  return { open, close, card };
})();
