/* 18/12 sếp: "chỉ tập trung làm game, bỏ hết mấy cái khác. Từ một người không biết gì đến vùng đất xa lạ ở Trung Quốc,
   được người dân dạy tiếng Trung, phát triển dần lên."
   → "Hành trình Thanh Sơn" (青山村): game cốt truyện nhìn từ trên xuống, màn ngang, thiết kế + bản đồ + nhân vật riêng.
   15 chương = 15 bài Giáo trình Hán ngữ 1 (hn.js). Mỗi chương một người dân dạy: học từ (thẻ) → kiểm tra → hội thoại → phần thưởng.
   Từ đã học thành hạt giống ở ruộng nhà mình: tưới = ôn đúng hạn (1-2-4-6 ngày), thu hoạch = thuộc chắc.
   Dân làng chưa quen nói chữ Hán không dịch (???); học xong chương của họ thì hiểu được.
   Trang học chỉ còn game (body.gameonly); phần cũ vẫn còn, bật lại bằng link nhỏ ở màn hình bắt đầu.
   Bản trước: scratchpad farm_v1_menu.js (menu), farm_v2_world.js (thế giới không cốt truyện). */
window.Farm = (function () {
  let H = null, el = null, cv = null, g = null, Q = null, raf = 0, last = 0, bg = null, SC = null;
  const TS = 16, MW = 58, MH = 30, NEW_PER_DAY = 12, XP_CAP = 40, GAP = [0, 1, 2, 4, 6], PART = 8;
  const FIELD = { x0: 10, y0: 5, x1: 18, y1: 12 };
  const CROPC = ['#7cc142', '#ff8a1f', '#e53935', '#ffd23f', '#8e44ad', '#c49a6c', '#ff4d6d', '#2ecc71', '#ff9f1c', '#d62828', '#55a630', '#f4a261'];
  const SEASONS = [['春', 'Xuân'], ['夏', 'Hạ'], ['秋', 'Thu'], ['冬', 'Đông']];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hn = s => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const dd = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
  const K = (x, y) => x + ',' + y;
  const sfx = k => { try { H.sfx(k); } catch (e) { } };
  const toast = t => { const b = el && el.querySelector('.fw-toast'); if (!b) return; b.textContent = t; b.classList.add('on'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), 2600); };

  /* ---------- nhân vật & cốt truyện ---------- */
  const NPCS = {
    wang: { n: '王大爷', py: 'Wáng dàye', vi: 'Ông Vương · trưởng thôn', x: 25.5, y: 8.6, hair: '#e6e6e6', shirt: '#3b5b92', pants: '#3a3a3a' },
    liu: { n: '刘奶奶', py: 'Liú nǎinai', vi: 'Bà Lưu · tiệm tạp hoá', x: 31.5, y: 8.6, hair: '#d9d9d9', shirt: '#8e44ad', pants: '#5d4037' },
    you: { n: '小邮', py: 'Xiǎo Yóu', vi: 'Tiểu Bưu · đưa thư', x: 37.5, y: 8.6, hair: '#3b2a1a', shirt: '#2f80ed', pants: '#1f3b63', walk: [[37.5, 8.6], [40.5, 8.6]] },
    li: { n: '李老师', py: 'Lǐ lǎoshī', vi: 'Cô Lý · giáo viên', x: 44.5, y: 8.6, hair: '#1d1d1d', shirt: '#e07a5f', pants: '#3d405b' },
    xz: { n: '赵校长', py: 'Zhào xiàozhǎng', vi: 'Thầy Triệu · hiệu trưởng', x: 46.5, y: 8.8, hair: '#5a5a5a', shirt: '#264653', pants: '#1d3557' },
    chen: { n: '陈叔', py: 'Chén shū', vi: 'Chú Trần · quán trà', x: 25.5, y: 13.6, hair: '#2b2b2b', shirt: '#2a9d8f', pants: '#264653' },
    pang: { n: '胖婶', py: 'Pàng shěn', vi: 'Thím Bàn · bánh bao', x: 31.5, y: 13.6, hair: '#3b2a1a', shirt: '#f4a261', pants: '#6d4c41' },
    zhao: { n: '赵大叔', py: 'Zhào dàshū', vi: 'Chú Triệu · bán hoa quả', x: 37.5, y: 13.6, hair: '#2b2b2b', shirt: '#55a630', pants: '#3e2723' },
    sun: { n: '孙小姐', py: 'Sūn xiǎojiě', vi: 'Cô Tôn · ngân hàng', x: 43.5, y: 13.6, hair: '#4a2c17', shirt: '#c1121f', pants: '#2b2d42' },
    zhou: { n: '周大夫', py: 'Zhōu dàifu', vi: 'Thầy Chu · tiệm thuốc', x: 49.5, y: 13.6, hair: '#9e9e9e', shirt: '#f1faee', pants: '#457b9d' },
    mei: { n: '小美', py: 'Xiǎo Měi', vi: 'Tiểu Mỹ · cô gái trong làng', x: 49.5, y: 8.8, hair: '#2b1a10', shirt: '#ff6b9a', pants: '#3d405b', walk: [[49.5, 8.8], [47.5, 11.6], [51.5, 11.6]] }
  };
  const CH = [
    { u: 'n1', who: 'wang', t: 'Đến làng lạ', intro: 'Chiếc xe buýt cũ thả bạn xuống <b>青山村 (Thanh Sơn thôn)</b>, một ngôi làng nằm giữa núi. Bạn không biết một chữ tiếng Trung nào, xung quanh ai nói gì cũng không hiểu. Một ông cụ chống gậy đi tới, mỉm cười, chỉ vào mình rồi chỉ vào bạn…', reward: 'farm', outro: 'Ông Vương đưa bạn chìa khoá căn nhà cũ và mảnh ruộng ở phía tây làng. "Mỗi từ học được, cháu gieo xuống ruộng, chăm nó như chăm cây thì không bao giờ quên."' },
    { u: 'n2', who: 'liu', t: 'Tiệm tạp hoá của bà Lưu', intro: 'Bà Lưu ở tiệm tạp hoá tò mò về người lạ. Bà muốn hỏi về gia đình bạn, bố mẹ, anh chị em… và xem bạn học tiếng Trung có khó không.', reward: 'shop', outro: 'Bà Lưu cười híp mắt: từ nay cháu mua đồ ở tiệm bà nhé. (Mở tiệm: mua thêm đất, gà, mèo, hoa, giếng)' },
    { u: 'n3', who: 'you', t: 'Lá thư gửi về nhà', intro: 'Bạn muốn gửi thư về Việt Nam báo bình an. Tiểu Bưu ở bưu điện sẽ chỉ bạn cách nói gửi thư, rút tiền, và hẹn gặp lại.', reward: 'mail', outro: 'Tiểu Bưu hứa mỗi ngày sẽ mang thư tới hòm thư trước bưu điện. (Mở hòm thư: mỗi ngày một câu đọc hiểu)' },
    { u: 'n4', who: 'li', t: 'Trường làng', intro: 'Cô Lý dạy ở trường làng. Cô hỏi bạn hôm nay thứ mấy, đi đâu, và dạy bạn cách xin lỗi lịch sự.', outro: 'Cô Lý mời bạn ghé lớp bất cứ lúc nào.' },
    { u: 'n5', who: 'chen', t: 'Chén trà đầu tiên', intro: 'Chú Trần mời bạn vào quán trà. Muốn làm khách cho lịch sự thì phải biết mời ngồi, cảm ơn, không có gì…', outro: 'Chú Trần rót thêm một chén: "Lần sau tự gọi trà nhé!"' },
    { u: 'n6', who: 'mei', t: 'Người bạn mới', intro: 'Một cô gái trẻ hay đi dạo ở cuối làng tên Tiểu Mỹ. Cô ấy hỏi tên bạn, bạn là người nước nào, học gì…', outro: 'Tiểu Mỹ: "Chúng ta là bạn rồi nhé!"' },
    { u: 'n7', who: 'pang', t: 'Mùi bánh bao buổi sáng', intro: 'Mùi bánh bao thơm lừng từ quầy của thím Bàn. Bụng đói rồi, phải biết gọi món mới được ăn!', outro: 'Thím Bàn dúi thêm cho bạn hai cái bánh bao nóng.' },
    { u: 'n8', who: 'zhao', t: 'Mặc cả ở sạp hoa quả', intro: 'Chú Triệu bán táo, quýt. Bạn cần hỏi giá bao nhiêu một cân, mua mấy cân, trả tiền và nhận tiền thối.', outro: 'Chú Triệu: "Mua hàng như người bản xứ rồi đấy!"' },
    { u: 'n9', who: 'sun', t: 'Đổi tiền ở ngân hàng', intro: 'Tiền Việt không tiêu được ở làng. Cô Tôn ở ngân hàng giúp bạn đổi sang nhân dân tệ, nhưng phải nói đúng số tiền.', outro: 'Bạn đã có nhân dân tệ trong túi.' },
    { u: 'n10', who: 'wang', t: 'Địa chỉ và số điện thoại', intro: 'Ông Vương muốn làm sổ tạm trú cho bạn: bạn ở đâu, nhà số mấy, số điện thoại là gì?', outro: 'Ông Vương ghi tên bạn vào sổ làng. Bạn chính thức là người Thanh Sơn!' },
    { u: 'n11', who: 'xz', t: 'Ra mắt cả trường', intro: 'Thầy hiệu trưởng muốn giới thiệu bạn với học sinh trong trường. Bạn phải tự giới thiệu mình và mọi người.', outro: 'Cả lớp vỗ tay chào đón bạn.' },
    { u: 'n12', who: 'li', t: 'Học ở đâu, học thế nào', intro: 'Cô Lý hỏi bạn học tiếng Trung thế nào: nghe, nói, đọc, viết cái nào dễ, cái nào khó?', outro: 'Cô Lý: "Tiến bộ nhanh lắm, cứ chăm ruộng chữ đều là được."' },
    { u: 'n13', who: 'zhou', t: 'Tiệm thuốc bắc', intro: 'Bạn bị cảm mưa. Thầy Chu ở tiệm thuốc hỏi bạn có gì trong túi, cần thuốc bắc hay thuốc tây.', outro: 'Uống thuốc của thầy Chu, sáng hôm sau bạn khoẻ hẳn.' },
    { u: 'n14', who: 'you', t: 'Chiếc xe đạp cũ', intro: 'Tiểu Bưu muốn cho bạn mượn xe đạp. Xe mới hay cũ, màu gì, đi có được không?', outro: 'Bạn có xe đạp, từ giờ đi lại nhanh hơn.' },
    { u: 'n15', who: 'wang', t: 'Lên thị trấn', intro: 'Ông Vương bảo: một công ty ngoại thương trên thị trấn đang cần người biết tiếng Việt. Ông hỏi bạn có muốn thử không…', outro: 'Kết thúc phần 1 của hành trình! Bạn đã đi từ chỗ không biết gì đến tự tin nói chuyện với cả làng. Phần 2: lên thị trấn (sắp có).' }
  ];
  const BLD = {
    wang: ['村长', 'cūnzhǎng', 'nhà trưởng thôn'], liu: ['商店', 'shāngdiàn', 'cửa hàng'], you: ['邮局', 'yóujú', 'bưu điện'], li: ['学校', 'xuéxiào', 'trường học'],
    chen: ['茶馆', 'cháguǎn', 'quán trà'], pang: ['包子', 'bāozi', 'bánh bao'], zhao: ['水果', 'shuǐguǒ', 'hoa quả'], sun: ['银行', 'yínháng', 'ngân hàng'], zhou: ['药店', 'yàodiàn', 'hiệu thuốc']
  };

  /* ---------- trạng thái ---------- */
  function F() {
    const S = H.S; if (!S.farm || S.farm.v !== 3) S.farm = { v: 3 };
    const f = S.farm;
    f.gold = f.gold == null ? 20 : f.gold; f.plots = f.plots || 8; f.plants = f.plants || {}; f.barn = f.barn || {};
    f.own = f.own || {}; f.npc = f.npc || {}; f.xp = f.xp || {}; f.newd = f.newd || {}; f.q = f.q || {}; f.day = f.day || 0;
    f.st = f.st || { ch: 0, part: 0, learned: {}, done: {}, unlock: {} };
    if (!f.soil) { f.soil = []; for (let i = 0; i < 8; i++) f.soil.push(K(FIELD.x0 + 1 + (i % 4) * 2, FIELD.y0 + 1 + Math.floor(i / 4) * 2)); }
    if (!f.pos) f.pos = { x: 53.5, y: 11.6 };
    return f;
  }
  const UNIT = id => (window.COURSE || []).find(u => u.id === id);
  const words = u => (u && u.w || []).map(w => { const [hz, py, vi] = w.split('|'); return { hz, py, vi }; });
  const parts = u => { const W = words(u), n = Math.max(1, Math.ceil(W.length / PART)), out = []; for (let i = 0; i < n; i++) out.push(W.slice(Math.floor(i * W.length / n), Math.floor((i + 1) * W.length / n))); return out; };
  function learnedList() { const L = F().st.learned, out = [], seen = {}; CH.forEach(c => words(UNIT(c.u)).forEach(w => { if (L[w.hz] && !seen[w.hz]) { seen[w.hz] = 1; out.push(w); } })); return out; }
  const allWords = () => CH.map(c => words(UNIT(c.u))).flat();
  const word = hz => allWords().find(w => w.hz === hz) || { hz, py: '', vi: '' };
  function seeds() { const f = F(), used = {}; Object.values(f.plants).forEach(p => used[p.hz] = 1); return learnedList().filter(w => !used[w.hz] && !f.barn[w.hz]); }
  const newLeft = () => Math.max(0, NEW_PER_DAY - (F().newd[H.today] || 0));
  const thirsty = () => { const f = F(); return Object.keys(f.plants).filter(k => f.plants[k].due <= H.today); };
  const wilted = p => dd(p.due, H.today) >= 3;
  const chapterOf = k => CH.findIndex(c => c.who === k && !F().st.done[c.u]);
  const knows = k => CH.some(c => c.who === k && F().st.done[c.u]);
  function xp(n) { const f = F(), t = H.today, room = XP_CAP - (f.xp[t] || 0), v = Math.min(n, Math.max(0, room)); if (v > 0) { f.xp[t] = (f.xp[t] || 0) + v; try { H.addXP(v, 'game'); } catch (e) { } } try { const tu = H.S.tutor = H.S.tutor || {}; tu.days = tu.days || {}; tu.days[t] = 1; } catch (e) { } } // chơi game = đã học hôm nay (hoc_remind đọc tutor.days)
  function sentences() { const out = []; CH.filter(c => F().st.done[c.u]).forEach(c => ((UNIT(c.u) || {}).s || []).forEach(s => { const [hz, py, vi] = s.split('|'); out.push({ hz: hz.replace(/\//g, ''), py, vi }); })); return out; }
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
  let MAP = null;
  function buildMap() {
    const M = Array.from({ length: MH }, () => Array(MW).fill('g'));
    const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < MW && y < MH) M[y][x] = c; };
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, c); };
    for (let x = 0; x < MW; x++) { set(x, 0, 't'); set(x, 1, 't'); set(x, MH - 1, 't'); set(x, MH - 2, 't'); }
    for (let y = 0; y < MH; y++) { set(0, y, 't'); set(1, y, 't'); set(MW - 1, y, 't'); set(MW - 2, y, 't'); }
    for (let x = 2; x <= 20; x++) { set(x, 2, 'f'); set(x, 20, 'f'); }
    for (let y = 2; y <= 20; y++) set(20, y, 'f');
    rect(4, 3, 8, 6, 'h'); rect(6, 7, 6, 10, 'p'); rect(6, 10, 55, 11, 'p'); set(20, 10, 'G'); set(20, 11, 'G'); // cổng đặt sau đường
    rect(4, 14, 8, 18, 'w'); set(4, 14, 'g'); set(8, 18, 'g'); set(4, 18, 'g'); set(8, 14, 'g');
    rect(23, 3, 27, 7, 'B'); rect(29, 3, 33, 7, 'B'); rect(35, 3, 39, 7, 'B'); rect(41, 3, 47, 7, 'B');
    [23, 29, 35, 41, 47].forEach(x => rect(x, 15, x + 4, 18, 'B'));
    set(40, 8, 'm'); set(53, 8, 'Z'); set(51, 7, 'b'); set(22, 13, 'b');
    [[21, 4], [21, 7], [52, 4], [54, 6], [22, 22], [30, 24], [40, 23], [50, 21], [33, 21], [13, 16], [17, 18], [11, 19], [3, 9], [3, 12], [28, 13], [46, 21], [53, 16], [55, 20]].forEach(([x, y]) => set(x, y, 't'));
    [[14, 22], [26, 21], [44, 22], [10, 15], [37, 20]].forEach(([x, y]) => set(x, y, 'r'));
    [[9, 3], [10, 3], [18, 3], [19, 3], [28, 22], [29, 22], [47, 24], [48, 24], [54, 13], [54, 14]].forEach(([x, y]) => set(x, y, 'x'));
    return M;
  }
  const tile = (x, y) => (MAP[y] && MAP[y][x]) || 't';
  const solid = (x, y) => { const t = tile(x, y); if (t === 'G') return !F().st.unlock.farm; return /[tfhBwmbrZ]/.test(t); };
  const inField = (x, y) => x >= FIELD.x0 && x <= FIELD.x1 && y >= FIELD.y0 && y <= FIELD.y1;

  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function paintBG() {
    bg = document.createElement('canvas'); bg.width = MW * TS; bg.height = MH * TS; const c = bg.getContext('2d'); const R = rnd(7);
    const px = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const X = x * TS, Y = y * TS, t = tile(x, y);
      px(X, Y, TS, TS, (x + y) % 2 ? '#78c257' : '#73bd52');
      for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 15), Y + Math.floor(R() * 14), 1, 2, '#5fa743');
      if (t === 'p') { px(X, Y, TS, TS, '#d8b47a'); for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 14), Y + Math.floor(R() * 14), 2, 1, '#c29b62'); }
      if (t === 'w') { px(X, Y, TS, TS, '#4c9fe0'); px(X + 2 + Math.floor(R() * 8), Y + 4 + Math.floor(R() * 8), 5, 1, '#8cc8f5'); }
      if (t === 'x') for (let i = 0; i < 4; i++) { const fx = X + 2 + Math.floor(R() * 11), fy = Y + 2 + Math.floor(R() * 11); px(fx, fy, 2, 2, ['#ff6b9a', '#ffd23f', '#ffffff', '#b388ff'][i]); px(fx, fy + 2, 1, 2, '#3d8f2f'); }
      if (t === 'r') { px(X + 3, Y + 7, 10, 6, '#9aa0a6'); px(X + 4, Y + 6, 8, 2, '#b8bec4'); px(X + 3, Y + 12, 10, 1, '#6c7378'); }
      if (t === 'f') { px(X, Y + 5, TS, 2, '#a5733f'); px(X, Y + 10, TS, 2, '#a5733f'); px(X + 2, Y + 3, 3, 11, '#8a5a2b'); px(X + 11, Y + 3, 3, 11, '#8a5a2b'); }
      if (t === 'b') { px(X + 1, Y + 7, 14, 3, '#a0663a'); px(X + 2, Y + 10, 2, 4, '#6e4422'); px(X + 12, Y + 10, 2, 4, '#6e4422'); px(X + 1, Y + 3, 14, 2, '#a0663a'); }
      if (t === 'm') { px(X + 7, Y + 8, 2, 7, '#6e4422'); px(X + 3, Y + 3, 10, 6, '#2f80ed'); px(X + 3, Y + 3, 10, 2, '#1c5fb8'); px(X + 12, Y + 2, 2, 4, '#e53935'); }
      if (t === 'Z') { px(X + 7, Y + 2, 2, 13, '#5b5b5b'); px(X + 1, Y + 1, 14, 8, '#1f8a70'); c.fillStyle = '#fff'; c.font = 'bold 7px system-ui'; c.textAlign = 'center'; c.fillText('BUS', X + 8, Y + 7); }
    }
    const house = (x0, y0, w, h, roof, wall, sign) => {
      const X = x0 * TS, Y = y0 * TS, W = w * TS, Hh = h * TS;
      px(X + 2, Y + Hh * .42, W - 4, Hh * .58, wall);
      for (let i = 0; i < W - 4; i += 6) px(X + 2 + i, Y + Hh * .42, 1, Hh * .58, 'rgba(0,0,0,.06)');
      c.fillStyle = roof; c.beginPath(); c.moveTo(X - 3, Y + Hh * .46); c.lineTo(X + 6, Y + 2); c.lineTo(X + W - 6, Y + 2); c.lineTo(X + W + 3, Y + Hh * .46); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(X - 3, Y + Hh * .46 - 3, W + 6, 3);
      c.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 8; i < W - 8; i += 7) c.fillRect(X + i, Y + 4, 2, Hh * .4);
      const dx = X + W / 2 - 6; px(dx, Y + Hh - 18, 12, 18, '#6b3f1f'); px(dx + 9, Y + Hh - 10, 2, 2, '#ffd23f');
      px(X + 7, Y + Hh * .58, 12, 10, '#bfe6ff'); px(X + 12, Y + Hh * .58, 2, 10, '#7a5230'); px(X + W - 19, Y + Hh * .58, 12, 10, '#bfe6ff'); px(X + W - 14, Y + Hh * .58, 2, 10, '#7a5230');
      if (sign) { px(X + W / 2 - 15, Y + Hh * .26, 30, 12, '#7a1f1f'); px(X + W / 2 - 14, Y + Hh * .26 + 1, 28, 10, '#b3261e'); c.fillStyle = '#ffd23f'; c.font = 'bold 9px "Noto Serif SC",serif'; c.textAlign = 'center'; c.fillText(sign, X + W / 2, Y + Hh * .26 + 9); }
      [[X + 4, Y + Hh * .5], [X + W - 8, Y + Hh * .5]].forEach(([a, b]) => { px(a + 1, b - 3, 1, 3, '#333'); c.fillStyle = '#e63946'; c.beginPath(); c.ellipse(a + 1.5, b + 2, 3, 3.5, 0, 0, 7); c.fill(); px(a, b + 5, 3, 1, '#ffd23f'); });
    };
    house(4, 3, 5, 4, '#7a3b2e', '#e9d8b4');
    house(23, 3, 5, 5, '#5c4033', '#efe2c6', '村长'); house(29, 3, 5, 5, '#3f8f5a', '#f6ead0', '商店'); house(35, 3, 5, 5, '#2f6db5', '#eef2f6', '邮局'); house(41, 3, 7, 5, '#b5483b', '#f4ecd8', '学校');
    house(23, 15, 5, 4, '#2a9d8f', '#efe2c6', '茶馆'); house(29, 15, 5, 4, '#d17b2f', '#f6ead0', '包子'); house(35, 15, 5, 4, '#55a630', '#f6ead0', '水果'); house(41, 15, 5, 4, '#6c757d', '#eef2f6', '银行'); house(47, 15, 5, 4, '#8d6e63', '#f4ecd8', '药店');
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (tile(x, y) === 't') {
      const X = x * TS, Y = y * TS; px(X + 6, Y + 9, 4, 7, '#6e4422');
      c.fillStyle = '#2f7d32'; c.beginPath(); c.arc(X + 8, Y + 6, 8, 0, 7); c.fill();
      c.fillStyle = '#3d9a40'; c.beginPath(); c.arc(X + 6, Y + 4, 5, 0, 7); c.fill();
      c.fillStyle = '#57b65a'; c.fillRect(X + 4, Y + 1, 3, 2);
    }
  }

  /* ---------- người & cây ---------- */
  const P = { x: 53.5, y: 11.6, dir: 'l', walk: 0, moving: false };
  const NPC = {}; const PETS = [];
  function initNpc() { Object.entries(NPCS).forEach(([k, n]) => { NPC[k] = Object.assign({}, n, { dir: 'd', walk: 0, ri: 0, wait: Math.random() * 3, say: null, sayT: 2 + Math.random() * 6, route: n.walk || null }); }); }
  function drawPerson(c, x, y, o, isP) {
    const X = Math.round(x * TS - 8), Y = Math.round(y * TS - 14), f = Math.floor(o.walk * 6) % 2;
    const px = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(X + a, Y + b, w, h); };
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(X + 8, Y + 15, 5, 2, 0, 0, 7); c.fill();
    const skin = '#f2c79a', hair = o.hair || '#4a2c17', shirt = o.shirt || '#e0532f', pants = o.pants || '#2e4a7d';
    if (o.moving) { px(4, 12, 3, f ? 3 : 2, pants); px(9, 12, 3, f ? 2 : 3, pants); } else { px(4, 12, 3, 3, pants); px(9, 12, 3, 3, pants); }
    px(3, 7, 10, 6, shirt); px(3, 12, 10, 1, 'rgba(0,0,0,.2)'); px(1, 8, 2, 4, skin); px(13, 8, 2, 4, skin); px(4, 1, 8, 7, skin);
    if (o.dir === 'u') px(3, 0, 10, 7, hair);
    else {
      px(3, 0, 10, 3, hair); px(3, 3, 1, 3, hair); px(12, 3, 1, 3, hair);
      if (o.dir === 'd') { px(6, 4, 1, 2, '#2b1a0e'); px(9, 4, 1, 2, '#2b1a0e'); px(7, 6, 2, 1, '#d98b6a'); }
      if (o.dir === 'l') { px(5, 4, 1, 2, '#2b1a0e'); px(10, 2, 3, 5, hair); }
      if (o.dir === 'r') { px(10, 4, 1, 2, '#2b1a0e'); px(3, 2, 3, 5, hair); }
    }
    if (isP) { px(0, 6, 3, 6, '#3d6b3d'); px(2, -1, 12, 2, '#e8c66a'); px(4, -3, 8, 2, '#e8c66a'); px(4, -1, 8, 1, '#c0473a'); }
  }
  function drawPlant(c, k, p, near) {
    const [x, y] = k.split(',').map(Number), X = x * TS, Y = y * TS, due = p.due <= H.today, dry = due && wilted(p), col = CROPC[hn(p.hz) % CROPC.length];
    const px = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); };
    const leaf = dry ? '#9a8a4a' : '#3fa34d', leaf2 = dry ? '#7e6f38' : '#2e7d32';
    if (p.st <= 1) { px(7, 9, 2, 4, leaf2); px(4, 8, 4, 2, leaf); px(8, 7, 4, 2, leaf); }
    else if (p.st === 2) { px(7, 6, 2, 7, leaf2); px(3, 7, 5, 3, leaf); px(8, 5, 5, 3, leaf); px(5, 10, 3, 2, leaf); }
    else if (p.st === 3) { px(7, 2, 2, 11, leaf2); px(3, 4, 5, 3, leaf); px(8, 3, 5, 3, leaf); px(3, 8, 5, 3, leaf); px(8, 7, 5, 3, leaf); }
    else { px(7, 3, 2, 10, leaf2); px(3, 6, 5, 3, leaf); px(8, 5, 5, 3, leaf); c.fillStyle = dry ? '#a08060' : col; c.beginPath(); c.arc(X + 5, Y + 5, 3.2, 0, 7); c.arc(X + 11, Y + 8, 3.2, 0, 7); c.fill(); px(4, 3, 1, 1, '#fff'); }
    if (due) {
      const b = Math.sin(performance.now() / 300) * 1.5;
      c.fillStyle = '#fff'; c.beginPath(); c.arc(X + 13, Y - 3 + b, 5, 0, 7); c.fill();
      c.fillStyle = dry ? '#a0522d' : p.st >= 4 ? '#f5b700' : '#2f8fe0';
      if (p.st >= 4 && !dry) { c.fillRect(X + 12, Y - 7 + b, 2, 8); c.fillRect(X + 9, Y - 4 + b, 8, 2); }
      else { c.beginPath(); c.moveTo(X + 13, Y - 7 + b); c.lineTo(X + 16, Y - 2 + b); c.arc(X + 13, Y - 2 + b, 3, 0, Math.PI); c.closePath(); c.fill(); }
    }
    if (near) label(c, X + 8, Y + 25, p.hz, 9);
  }
  function label(c, x, y, t, size) { c.font = (size || 8) + 'px "Noto Serif SC",system-ui'; c.textAlign = 'center'; const w = c.measureText(t).width + 6; c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x - w / 2, y - size, w, size + 3); c.fillStyle = '#fff'; c.fillText(t, x, y); }
  function bubble(c, x, y, t, sub) {
    c.font = '9px "Noto Serif SC",system-ui'; c.textAlign = 'center';
    const w1 = c.measureText(t).width; c.font = '7px system-ui'; const w2 = sub ? c.measureText(sub).width : 0; const w = Math.max(w1, w2) + 10, h = sub ? 22 : 14;
    c.fillStyle = '#fffdf4'; c.strokeStyle = '#7a5a2b'; c.lineWidth = 1; c.beginPath(); c.rect(x - w / 2, y - h, w, h); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x, y + 4); c.lineTo(x + 3, y); c.fill();
    c.fillStyle = '#2b2112'; c.font = '9px "Noto Serif SC",system-ui'; c.fillText(t, x, y - h + 11); if (sub) { c.fillStyle = '#8a6a35'; c.font = '7px system-ui'; c.fillText(sub, x, y - 4); }
  }

  /* ---------- vòng lặp ---------- */
  const keys = {}, joy = { on: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };
  let scale = 3, camX = 0, camY = 0, modalOpen = false;
  function resize() {
    if (!cv) return; const dpr = Math.min(2, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    scale = Math.max(2, Math.round(Math.min(w / (TS * 17), h / (TS * 10)) * dpr)) / dpr; cv._dpr = dpr;
    const rot = el.querySelector('.fw-rot'); if (rot) rot.hidden = !(h > w * 1.1) || !!el._rotOk;
  }
  function front() { const tx = Math.floor(P.x), ty = Math.floor(P.y), d = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[P.dir]; return [tx + d[0], ty + d[1]]; }
  const blocked = (x, y) => [[x - .3, y - .1], [x + .3, y - .1], [x - .3, y + .35], [x + .3, y + .35]].some(([a, b]) => solid(Math.floor(a), Math.floor(b)));
  const hitNpc = (x, y) => Object.values(NPC).some(n => Math.abs(n.x - x) < .62 && Math.abs(n.y - y) < .5);
  function step(dt) {
    let vx = 0, vy = 0;
    if (keys.ArrowLeft || keys.a) vx -= 1; if (keys.ArrowRight || keys.d) vx += 1; if (keys.ArrowUp || keys.w) vy -= 1; if (keys.ArrowDown || keys.s) vy += 1;
    if (joy.on) { const m = Math.hypot(joy.dx, joy.dy); if (m > 8) { vx = joy.dx / Math.max(m, 40); vy = joy.dy / Math.max(m, 40); } }
    const m = Math.hypot(vx, vy); P.moving = !modalOpen && m > .1;
    if (P.moving) {
      if (m > 1) { vx /= m; vy /= m; }
      P.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'l' : 'r') : (vy < 0 ? 'u' : 'd');
      const sp = (F().st.done.n14 ? 6.5 : 4.6) * dt, nx = P.x + vx * sp, ny = P.y + vy * sp;
      if (!blocked(nx, P.y) && !(hitNpc(nx, P.y) && !hitNpc(P.x, P.y))) P.x = nx; if (!blocked(P.x, ny) && !(hitNpc(P.x, ny) && !hitNpc(P.x, P.y))) P.y = ny; P.walk += dt;
      const f = F(); f.pos = { x: +P.x.toFixed(2), y: +P.y.toFixed(2) };
    }
    Object.entries(NPC).forEach(([k, n]) => {
      const dP = Math.hypot(n.x - P.x, n.y - P.y);
      if (n.route && dP > 2.2) {
        if (n.wait > 0) { n.wait -= dt; n.moving = false; } else {
          const [tx, ty] = n.route[n.ri], dx = tx - n.x, dy = ty - n.y, d = Math.hypot(dx, dy); n.moving = d > .05;
          if (n.moving) { const s = Math.min(d, 1.5 * dt); n.x += dx / d * s; n.y += dy / d * s; n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd'); n.walk += dt; }
          else { n.ri = (n.ri + 1) % n.route.length; n.wait = 2 + Math.random() * 4; n.dir = 'd'; }
        }
      } else { n.moving = false; if (dP < 3) n.dir = Math.abs(P.x - n.x) > Math.abs(P.y - n.y) ? (P.x < n.x ? 'l' : 'r') : (P.y < n.y ? 'u' : 'd'); }
      n.sayT -= dt; if (n.sayT < 0) { if (n.say) { n.say = null; n.sayT = 6 + Math.random() * 8; } else { n.say = ambient(k); n.sayT = 4; } }
    });
    PETS.forEach(a => { a.t -= dt; if (a.t < 0) { a.t = 1 + Math.random() * 2.5; const an = Math.random() * 7; a.vx = Math.cos(an) * .9; a.vy = Math.sin(an) * .9; if (Math.random() < .4) a.vx = a.vy = 0; }
      if (a.follow) { const dx = P.x - .8 - a.x, dy = P.y - a.y, d = Math.hypot(dx, dy); if (d > 1.5) { a.vx = dx / d * 3.2; a.vy = dy / d * 3.2; } else if (d < 1) a.vx = a.vy = 0; if (d > 8) { a.x = P.x - 1; a.y = P.y; } }
      const nx = a.x + a.vx * dt, ny = a.y + a.vy * dt; if (!blocked(nx, ny) && (!a.pen || (nx > a.pen[0] && nx < a.pen[2] && ny > a.pen[1] && ny < a.pen[3]))) { a.x = nx; a.y = ny; } else a.t = 0; });
  }
  function ambient(k) {
    const c = CH.find(c => c.who === k), u = c && UNIT(c.u), ss = (u && u.s) || []; if (!ss.length) return null;
    const [hz, , vi] = ss[Math.floor(Math.random() * ss.length)].split('|');
    return { t: hz.replace(/\//g, ''), sub: knows(k) ? vi : '???' };
  }
  function hint() {
    const [fx, fy] = front(), k = K(fx, fy), f = F(), p = f.plants[k], t = tile(fx, fy);
    const nn = Object.entries(NPC).filter(([, n]) => Math.hypot(n.x - (fx + .5), n.y - (fy + .5)) < 1.1 || Math.hypot(n.x - P.x, n.y - P.y) < 1.25).sort((a, b) => Math.hypot(a[1].x - P.x, a[1].y - P.y) - Math.hypot(b[1].x - P.x, b[1].y - P.y))[0];
    if (nn) return ['talk', chapterOf(nn[0]) === f.st.ch ? '❗ Học' : 'Nói chuyện', nn[0]];
    if (t === 'm') return ['mail', 'Xem thư'];
    if (t === 'Z') return ['bus', 'Bến xe'];
    if (t === 'G' && !f.st.unlock.farm) return ['gate', 'Cổng khoá'];
    if (t === 'h' && fx === 6 && fy === 6) return ['home', 'Vào nhà'];
    if (p) return p.due <= H.today ? (p.st >= 4 && !wilted(p) ? ['water', 'Thu hoạch', k] : ['water', wilted(p) ? 'Cứu cây' : 'Tưới', k]) : ['look', 'Xem cây', k];
    if (f.soil.includes(k)) return ['sow', 'Gieo hạt', k];
    if (inField(fx, fy) && t === 'g' && f.st.unlock.farm) return ['till', 'Cuốc đất', k];
    if (t === 'B') { const b = Object.keys(BLD).find(w => Math.abs(fx + .5 - NPCS[w].x) < 2.6 && Math.abs(fy + .5 - NPCS[w].y) < 2.2); if (b) return ['sign', 'Đọc biển', b]; }
    return null;
  }
  function render(now) {
    raf = requestAnimationFrame(render);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    step(dt);
    const dpr = cv._dpr || 1, s = scale * dpr, vw = cv.width / s, vh = cv.height / s;
    camX = Math.max(0, Math.min(MW * TS - vw, P.x * TS - vw / 2)); camY = Math.max(0, Math.min(MH * TS - vh, P.y * TS - vh / 2));
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2f7d32'; g.fillRect(0, 0, cv.width, cv.height);
    g.imageSmoothingEnabled = false; g.setTransform(s, 0, 0, s, -Math.round(camX * s), -Math.round(camY * s));
    g.drawImage(bg, 0, 0);
    const f = F(), tw = Math.floor(now / 500);
    for (let y = 14; y <= 18; y++) for (let x = 4; x <= 8; x++) if (tile(x, y) === 'w' && (x * 7 + y * 3 + tw) % 5 === 0) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x * TS + 4, y * TS + 6, 4, 1); }
    if (!f.st.unlock.farm) { [[20, 10], [20, 11]].forEach(([x, y]) => { g.fillStyle = '#7a4a1a'; g.fillRect(x * TS + 1, y * TS + 2, 14, 12); g.fillStyle = '#5e3a14'; for (let i = 0; i < 3; i++) g.fillRect(x * TS + 2 + i * 5, y * TS + 2, 2, 12); }); g.fillStyle = '#ffd23f'; g.fillRect(20 * TS + 6, 11 * TS - 2, 4, 4); }
    f.soil.forEach(k => { const [x, y] = k.split(',').map(Number), p = f.plants[k], wet = p && p.due > H.today; g.fillStyle = wet ? '#5e3a20' : '#8a5a34'; g.fillRect(x * TS + 1, y * TS + 1, TS - 2, TS - 2); g.fillStyle = wet ? '#4e3018' : '#76492a'; for (let i = 3; i < TS; i += 4) g.fillRect(x * TS + 2, y * TS + i, TS - 4, 1); });
    if (f.own.flower) [[4, 7], [5, 7], [7, 7], [8, 7]].forEach(([x, y]) => { g.fillStyle = '#3d8f2f'; g.fillRect(x * TS + 7, y * TS + 6, 2, 8); g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x * TS + 8, y * TS + 5, 4, 0, 7); g.fill(); g.fillStyle = '#7a4a1a'; g.fillRect(x * TS + 7, y * TS + 4, 2, 2); });
    if (f.own.well) { const X = 10 * TS, Y = 15 * TS; g.fillStyle = '#8d939a'; g.fillRect(X + 1, Y + 6, 14, 9); g.fillStyle = '#3c78b5'; g.fillRect(X + 3, Y + 7, 10, 3); g.fillStyle = '#7a4a1a'; g.fillRect(X + 1, Y - 2, 2, 9); g.fillRect(X + 13, Y - 2, 2, 9); g.fillStyle = '#b5483b'; g.fillRect(X - 1, Y - 4, 18, 3); }
    if (f.own.hen) { g.strokeStyle = '#a5733f'; g.lineWidth = 1; g.strokeRect(13 * TS, 14 * TS, 5 * TS, 4 * TS); }
    if (f.st.done.n14) { g.fillStyle = '#2f80ed'; g.fillRect(7 * TS + 2, 7 * TS + 8, 12, 2); g.strokeStyle = '#333'; g.lineWidth = 1; g.beginPath(); g.arc(7 * TS + 3, 7 * TS + 12, 3, 0, 7); g.moveTo(7 * TS + 16, 7 * TS + 12); g.arc(7 * TS + 13, 7 * TS + 12, 3, 0, 7); g.stroke(); }
    const objs = [], near = k => { const [x, y] = k.split(',').map(Number); return Math.hypot(x + .5 - P.x, y + .5 - P.y) < 3.2; };
    Object.keys(f.plants).forEach(k => objs.push({ y: +k.split(',')[1] + .9, d: () => drawPlant(g, k, f.plants[k], near(k)) }));
    objs.push({ y: P.y, d: () => drawPerson(g, P.x, P.y, P, true) });
    Object.values(NPC).forEach(n => objs.push({ y: n.y, d: () => drawPerson(g, n.x, n.y, n) }));
    PETS.forEach(a => objs.push({ y: a.y, d: () => { const X = a.x * TS, Y = a.y * TS, L = a.vx < 0; if (a.kind === 'hen') { g.fillStyle = '#fff'; g.fillRect(X - 4, Y - 6, 8, 6); g.fillRect(X + (L ? -5 : 2), Y - 9, 4, 4); g.fillStyle = '#e53935'; g.fillRect(X + (L ? -4 : 3), Y - 10, 2, 1); g.fillStyle = '#ffb300'; g.fillRect(X + (L ? -6 : 5), Y - 8, 2, 1); } else { g.fillStyle = '#f0a04b'; g.fillRect(X - 5, Y - 5, 9, 5); g.fillRect(X + (L ? -6 : 2), Y - 8, 5, 4); g.fillRect(X + (L ? 4 : -7), Y - 7, 2, 4); } } }));
    objs.sort((a, b) => a.y - b.y).forEach(o => o.d());
    const cur = CH[f.st.ch];
    Object.entries(NPC).forEach(([k, n]) => {
      const d = Math.hypot(n.x - P.x, n.y - P.y), X = n.x * TS, Y = n.y * TS, q = cur && cur.who === k;
      if (q) { const b = Math.sin(now / 250) * 1.5; g.fillStyle = '#ffd23f'; g.strokeStyle = '#7a5a2b'; g.lineWidth = 1; g.beginPath(); g.arc(X, Y - 30 + b, 6, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#7a1f1f'; g.font = 'bold 9px system-ui'; g.textAlign = 'center'; g.fillText('!', X, Y - 27 + b); }
      if (d < 4.5 && n.say) bubble(g, X, Y - (q ? 38 : 20), n.say.t, n.say.sub);
      else if (d < 3) label(g, X, Y - 19, knows(k) ? n.vi.split(' · ')[0] : n.n, 8);
    });
    const h = modalOpen ? null : hint();
    if (h) { const [fx, fy] = front(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1; g.strokeRect(fx * TS + .5, fy * TS + .5, TS - 1, TS - 1); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    const hr = new Date().getHours() + new Date().getMinutes() / 60;
    const dark = hr >= 19 || hr < 5 ? .38 : hr >= 17.5 ? (hr - 17.5) / 1.5 * .38 : hr < 6.5 ? (6.5 - hr) / 1.5 * .38 : 0;
    if (dark > 0) { g.fillStyle = `rgba(20,30,80,${dark})`; g.fillRect(0, 0, cv.width, cv.height); }
    if (f.wx === 'rain') { g.strokeStyle = 'rgba(200,220,255,.5)'; g.lineWidth = dpr; for (let i = 0; i < 70; i++) { const x = (i * 97 + now * .35) % cv.width, y = (i * 53 + now * .9) % cv.height; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3 * dpr, y + 9 * dpr); g.stroke(); } }
    if (joy.on) { g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(joy.ox * dpr, joy.oy * dpr, 48 * dpr, 0, 7); g.fill(); const m = Math.min(1, 40 / Math.max(1, Math.hypot(joy.dx, joy.dy))); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc((joy.ox + joy.dx * m) * dpr, (joy.oy + joy.dy * m) * dpr, 22 * dpr, 0, 7); g.fill(); }
    const a = el.querySelector('.fw-a'), lab = h ? h[1] : ''; if (a._l !== lab) { a._l = lab; a.querySelector('span').textContent = lab || ' '; a.classList.toggle('dim', !h); }
    if (!render._hud || now - render._hud > 500) { render._hud = now; hud(); }
  }
  function hud() {
    const f = F(), se = season(), th = thirsty().length, tm = new Date(), hh = tm.getHours(), mm = String(tm.getMinutes()).padStart(2, '0');
    el.querySelector('.fw-hud').innerHTML = `<b><span class="hzf">${se.s[0]}</span> ${se.s[1]} · ngày ${se.n}</b><span>${hh}:${mm} ${f.wx === 'rain' ? '🌧️' : (hh >= 19 || hh < 5) ? '🌙' : f.wx === 'cloud' ? '⛅' : '☀️'}</span><span class="g">💰 ${f.gold}</span>`;
    const cur = CH[f.st.ch], n = cur && NPCS[cur.who];
    const goal = cur ? `📜 Chương ${f.st.ch + 1}: ${cur.t} → tìm <b>${knows(cur.who) ? n.vi.split(' · ')[0] : n.n}</b> có dấu ❗` : '🎉 Xong phần 1';
    el.querySelector('.fw-quest').innerHTML = goal + (f.st.unlock.farm ? `<br>🌱 ${th ? '💧' + th + ' cây khát · ' : ''}${seeds().length && newLeft() ? '🌰' + Math.min(seeds().length, newLeft()) + ' hạt chờ gieo · ' : ''}📚 ${Object.keys(f.st.learned).length} từ` : '');
  }

  /* ---------- hộp thoại chung ---------- */
  function modal(html) { if (!el) return; const m = el.querySelector('.fw-m'); modalOpen = !!html; m.innerHTML = html ? `<div class="fw-card">${html}</div>` : ''; m.hidden = !html; joy.on = false; Object.keys(keys).forEach(k => keys[k] = false); }
  function opts(w, pool) {
    let P2 = (pool || learnedList()).filter(x => x.hz !== w.hz && x.vi !== w.vi);
    if (P2.length < 3) P2 = P2.concat(allWords().filter(x => x.hz !== w.hz && x.vi !== w.vi && !P2.includes(x)));
    const seen = {}; P2 = shuf(P2).filter(x => !seen[x.hz] && (seen[x.hz] = 1));
    return shuf([w, ...P2.slice(0, 3)]);
  }
  function ask(w, head, done, pool) {
    const type = ['mean', 'listen', 'pick'][Math.floor(Math.random() * 3)], os = opts(w, pool);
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

  /* ---------- bài học theo chương ---------- */
  const who = k => { const n = NPCS[k]; return `<span class="zh">${n.n}</span> <span class="py">${n.py}</span>`; };
  function lesson(ci) {
    const f = F(), c = CH[ci], u = UNIT(c.u);
    if (!u) return modal(`<h3>Chưa tải được bài</h3><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const ps = parts(u), pi = f.st.part || 0;
    if (pi === 0 && !f.st.seenIntro) return modal(`<h3>${who(c.who)} · Chương ${ci + 1}: ${esc(c.t)}</h3><p class="story">${c.intro}</p><p class="py">Bài ${u.b} sách Hán ngữ: ${esc(u.t)} · ${ps.length} phần học${(window.DIALOG || {})[u.id] ? ' + hội thoại' : ''}</p><button class="fw-btn" data-k="les" data-i="${ci}" data-a="go">Bắt đầu học ▸</button><button class="fw-btn alt" data-k="x">Để lát nữa</button>`);
    if (pi < ps.length) return teach(ci, pi, 0);
    return dialog(ci, 0);
  }
  function teach(ci, pi, wi) {
    const c = CH[ci], ps = parts(UNIT(c.u)), W = ps[pi], w = W[wi];
    if (!w) return quiz(ci, pi);
    SC = { ci, pi, wi };
    const dots = W.map((_, i) => `<i class="${i <= wi ? 'on' : ''}"></i>`).join('');
    modal(`<h3>${who(c.who)} dạy · phần ${pi + 1}/${ps.length} <span class="dots">${dots}</span></h3><div class="fw-two"><div class="fw-q"><div class="big">${esc(w.hz)}</div><div class="py lg">${esc(w.py)}</div><button class="fw-say" data-k="sayw" data-hz="${esc(w.hz)}">🔊</button></div>
      <div><div class="vi">${esc(w.vi)}</div>${hv(w.hz)}<p class="tip">Nghe và đọc to theo 2 lần.</p><button class="fw-btn" data-k="tnext">${wi + 1 < W.length ? 'Từ tiếp ▸' : 'Kiểm tra phần này ▸'}</button></div></div>`);
    setTimeout(() => H.say(w.hz), 200);
  }
  function hv(hz) { const t = [...hz].map(ch => (window.HV || {})[ch]).filter(Boolean); return t.length ? `<p class="py">Hán Việt: ${esc(t.join(' '))}</p>` : ''; }
  function quiz(ci, pi) {
    const c = CH[ci], ps = parts(UNIT(c.u)), W = ps[pi], prev = ps.slice(0, pi).flat();
    const qs = shuf(W).concat(shuf(prev).slice(0, 2)).slice(0, Math.min(6, W.length + 2));
    const pool = ps.flat().concat(learnedList());
    let i = 0, ok = 0;
    const next = () => {
      if (i >= qs.length) {
        const pass = ok >= Math.ceil(qs.length * .7);
        if (pass) { const f = F(); W.forEach(w => f.st.learned[w.hz] = 1); f.st.part = pi + 1; f.gold += 3; xp(4); H.save(); sfx('done'); }
        const more = pi + 1 < ps.length ? 'Học phần tiếp ▸' : ((window.DIALOG || {})[c.u] ? 'Sang hội thoại ▸' : 'Hoàn thành chương ▸');
        return modal(`<h3>${pass ? '🎉 Qua phần ' + (pi + 1) : '😅 Chưa qua'}</h3><p>Đúng <b>${ok}/${qs.length}</b> câu.${pass ? ' Các từ vừa học đã thành hạt giống trong túi' + (F().st.unlock.farm ? ', về ruộng gieo nhé.' : '.') : ' Ôn lại các từ rồi thử lần nữa.'}</p>
          <div class="fw-row">${pass ? `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="cont">${more}</button>` : `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="retry" data-p="${pi}">Học lại phần này</button>`}<button class="fw-btn alt" data-k="x">Nghỉ chút</button></div>`);
      }
      ask(qs[i], `${who(c.who)} hỏi · câu ${i + 1}/${qs.length}`, r => { if (r) ok++; i++; next(); }, pool);
    };
    next();
  }
  function dialog(ci, li) {
    const c = CH[ci], D = (window.DIALOG || {})[c.u];
    if (!D || !D.l || !D.l.length) return finish(ci);
    const L = D.l; if (li >= L.length) return dq(ci);
    const [sp, hz, py, vi] = L[li], me = /^Minh$/i.test(sp);
    SC = { ci, li };
    if (!me) {
      modal(`<h3>💬 Hội thoại · ${esc(String(D.t || '').replace(/^Tập \d+ · /, ''))} <span class="py">${li + 1}/${L.length}</span></h3><div class="fw-line"><b>${esc(sp === 'Lan Lan' ? NPCS[c.who].n : sp)}:</b> <span class="zh big2">${esc(hz)}</span><div class="py">${esc(py)}</div><div class="vi2">${esc(vi)}</div></div><div class="fw-row"><button class="fw-say" data-k="sayw" data-hz="${esc(hz)}">🔊</button><button class="fw-btn" data-k="dnext">Tiếp ▸</button></div>`);
      setTimeout(() => H.say(hz), 200);
    } else {
      const others = L.filter(x => x[1] !== hz), all = CH.map(cc => ((window.DIALOG || {})[cc.u] || { l: [] }).l).flat().filter(x => x[1] !== hz);
      const os = shuf([[sp, hz, py, vi], ...shuf(others.length >= 2 ? others : all).slice(0, 2)]);
      Q = { dlg: true, os, right: hz, answered: false };
      modal(`<h3>💬 Đến lượt bạn nói <span class="py">${li + 1}/${L.length}</span></h3><p>Bạn muốn nói: <b>${esc(vi)}</b></p><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="dans" data-i="${i}"><span class="zh">${esc(o[1])}</span><br><span class="py">${esc(o[2])}</span></button>`).join('')}<div class="fw-fb"></div></div>`);
    }
  }
  function dans(i) {
    if (!Q || Q.answered) return; Q.answered = true; const o = Q.os[i], ok = o[1] === Q.right, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x[1] === Q.right) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no'); sfx(ok ? 'ok' : 'no'); H.say(Q.right);
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Nói đúng rồi! Đọc to theo nhé' : '❌ Câu đúng là ô màu xanh, đọc theo nhé') + '<button class="fw-btn" data-k="dnext">Tiếp ▸</button>';
  }
  function dq(ci) {
    const D = (window.DIALOG || {})[CH[ci].u];
    if (!D.q || !D.a) return finish(ci);
    const os = shuf(D.a.map((a, i) => ({ a, ok: i === 0 })));
    Q = { dq: true, os, answered: false, ci };
    modal(`<h3>❓ Câu hỏi cuối chương</h3><p>${esc(D.q)}</p><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="qans" data-i="${i}">${esc(o.a)}</button>`).join('')}<div class="fw-fb"></div></div>`);
  }
  function finish(ci) {
    const f = F(), c = CH[ci];
    words(UNIT(c.u)).forEach(w => f.st.learned[w.hz] = 1);
    f.st.done[c.u] = 1; f.st.ch = Math.max(f.st.ch, ci + 1); f.st.part = 0; f.st.seenIntro = 0; f.gold += 15; f.npc[c.who] = (f.npc[c.who] || 0) + 1;
    if (c.reward) f.st.unlock[c.reward] = 1; xp(10);
    try { const t = H.S.tutor = H.S.tutor || {}; t.passed = t.passed || {}; t.passed[c.u] = 1; t.lesson = (CH[ci + 1] || c).u; } catch (e) { }
    H.save(); sfx('done'); try { H.cheer(); } catch (e) { }
    const nx = CH[ci + 1];
    modal(`<h3>🎉 Xong chương ${ci + 1}: ${esc(c.t)}</h3><p class="story">${c.outro}</p><p>+15 vàng · ❤️ ${esc(NPCS[c.who].vi.split(' · ')[0])} +1</p>${nx ? `<p>📜 Chương tiếp: <b>${esc(nx.t)}</b> · tìm <b>${esc(NPCS[nx.who].n)}</b> (${esc(NPCS[nx.who].vi.split(' · ')[1] || '')}) có dấu ❗.</p>` : ''}${c.reward === 'farm' ? '<p>🏡 Cổng nhà bạn đã mở ở cuối đường phía tây làng.</p>' : ''}<button class="fw-btn" data-k="x">Tuyệt! ▸</button>`);
  }

  /* ---------- ruộng ---------- */
  function water(k) {
    const f = F(), p = f.plants[k]; if (!p) return; const w = word(p.hz), wasDry = wilted(p), ripe = p.st >= 4;
    ask(w, ripe && !wasDry ? '🧺 Thu hoạch: trả lời đúng để hái' : wasDry ? '🥀 Cây héo: trả lời đúng để cứu' : '💧 Tưới cây', ok => {
      const f = F(), q = f.q;
      if (ok) {
        xp(1); q.n = (q.n || 0) + 1;
        if (ripe) { const v = 10 * (wasDry && f.own.well ? 2 : 1); f.gold += v; f.barn[p.hz] = { d: H.today }; delete f.plants[k]; toast(`🧺 Hái được ${p.hz}! +${v} vàng · từ đã thuộc chắc`); sfx('done'); }
        else { p.st++; p.due = H.addDays(H.today, GAP[p.st]); f.gold += 1; toast(p.st >= 4 ? '🌟 Cây lớn hết cỡ, lần sau là thu hoạch' : '💧 Cây lớn thêm! +1 vàng'); }
        if (!q.got && q.n >= (q.goal || 5) && f.st.unlock.shop) { q.got = true; f.gold += 20; f.npc.liu = (f.npc.liu || 0) + 1; setTimeout(() => toast('👵 Bà Lưu: 谢谢！ +20 vàng vì chăm ruộng'), 1200); }
      } else { p.st = Math.max(1, p.st - 1); p.miss = (p.miss || 0) + 1; toast('Cây còn khát, lát quay lại tưới nhé'); }
      H.save(); modal('');
    });
  }
  function sow(k) {
    const sd = seeds();
    if (!sd.length) return toast('Túi hết hạt: học thêm với dân làng để có hạt mới');
    if (!newLeft()) return toast(`Hôm nay gieo đủ ${NEW_PER_DAY} hạt rồi`);
    plant(k, sd[0].hz);
  }
  function plant(k, hz) { const f = F(); if (f.plants[k]) return; f.plants[k] = { hz, st: 1, due: H.addDays(H.today, 1), at: H.today }; f.newd[H.today] = (f.newd[H.today] || 0) + 1; H.save(); sfx('xp'); H.say(hz); toast(`🌱 Gieo ${hz} (${word(hz).vi}) · mai ra tưới`); }
  function till(k) { const f = F(); if (f.soil.length >= f.plots) return toast(`Đã cuốc đủ ${f.plots} ô. Mua thêm đất ở tiệm bà Lưu`); f.soil.push(k); H.save(); sfx('tap'); toast('⛏️ Cuốc xong! Bấm lần nữa để gieo'); }
  function look(k) {
    const p = F().plants[k], w = word(p.hz); H.say(p.hz);
    modal(`<h3>🌿 Cây ${esc(p.hz)}</h3><div class="fw-two"><div class="fw-q"><div class="big">${esc(p.hz)}</div><div class="py">${esc(w.py)}</div></div><div><div class="vi">${esc(w.vi)}</div><p>Đã tưới. Lần tưới tới: <b>${p.due === H.addDays(H.today, 1) ? 'ngày mai' : p.due.split('-').reverse().slice(0, 2).join('/')}</b></p><p>Lớn: ${'🟩'.repeat(p.st)}${'⬜'.repeat(4 - p.st)}</p><button class="fw-btn alt" data-k="x">Đóng</button></div></div>`);
  }

  /* ---------- làng ---------- */
  const SHOP = [
    { id: 'plot', ic: '🟫', n: 'Thêm 4 ô đất', p: 50, max: 6, d: 'Trồng được nhiều từ cùng lúc' },
    { id: 'hen', ic: '🐔', n: 'Đôi gà', p: 80, max: 1, d: 'Mỗi ngày nhặt trứng được 5 vàng' },
    { id: 'cat', ic: '🐈', n: 'Mèo nhà', p: 40, max: 1, d: 'Đi theo bạn khắp làng' },
    { id: 'flower', ic: '🌻', n: 'Luống hoa', p: 30, max: 1, d: 'Hoa trước hiên nhà' },
    { id: 'well', ic: '⛲', n: 'Giếng đá', p: 120, max: 1, d: 'Cứu cây héo được thưởng gấp đôi' }
  ];
  function talk(k) {
    const f = F(), ci = chapterOf(k);
    if (ci >= 0 && ci === f.st.ch) return lesson(ci);
    const s = ambient(k) || { t: '你好', sub: knows(k) ? 'Xin chào' : '???' };
    if (!knows(k)) {
      modal(`<h3>${who(k)}</h3><p class="zh" style="font-size:24px">${esc(s.t)}</p><p class="py">???</p><p>Bạn chưa hiểu người này nói gì…${ci >= 0 ? ` Tới <b>chương ${ci + 1}</b> người này sẽ dạy bạn.` : ''}</p><button class="fw-btn alt" data-k="x">Gật đầu cười 🙂</button>`);
      H.say(s.t); return;
    }
    const extra = k === 'liu' && f.st.unlock.shop ? `<button class="fw-btn" data-k="shop">🏪 Xem hàng</button>` : k === 'you' && f.st.unlock.mail ? `<button class="fw-btn" data-k="mail">✉️ Nhận thư</button>` : '';
    modal(`<h3>${who(k)} · ❤️ ${f.npc[k] || 0}</h3><p class="zh" style="font-size:24px">${esc(s.t)}</p><p>${esc(s.sub)}</p>${ci >= 0 ? `<p class="py">Người này còn dạy bạn ở chương ${ci + 1}.</p>` : ''}<div class="fw-row">${extra}<button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button></div>`);
    H.say(s.t);
  }
  function mail() {
    const f = F(); if (!f.st.unlock.mail) return toast('Hòm thư bưu điện, chưa có thư cho bạn');
    const ss = sentences(); if (!ss.length) return toast('Chưa có thư');
    if (f.mail && f.mail.read) return modal(`<h3>✉️ Hòm thư</h3><p class="zh" style="font-size:20px">明天见！ <span class="py">míngtiān jiàn</span></p><p>Hôm nay đọc thư rồi, mai có thư mới.</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const s = ss[hn(H.today) % ss.length], os = shuf([s, ...shuf(ss.filter(x => x.vi !== s.vi)).slice(0, 2)]);
    Q = { mail: true, s, os, answered: false };
    modal(`<h3>✉️ Thư hôm nay</h3><div class="fw-two"><div class="fw-q"><div class="big" style="font-size:30px">${esc(s.hz)}</div><div class="py">${esc(s.py)}</div><button class="fw-say" data-k="says">🔊</button><p>Thư viết gì?</p></div><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="mans" data-i="${i}">${esc(o.vi)}</button>`).join('')}<div class="fw-fb"></div></div></div>`);
    setTimeout(() => H.say(s.hz), 250);
  }
  function mans(i) {
    if (!Q || Q.answered) return; Q.answered = true; const f = F(), ok = Q.os[i] === Q.s, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x === Q.s) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    f.mail.read = true; if (ok) { f.gold += 15; xp(2); } H.save(); sfx(ok ? 'ok' : 'no');
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Hiểu thư rồi! +15 vàng' : '❌ Nghĩa đúng: ' + esc(Q.s.vi)) + '<button class="fw-btn" data-k="x">Xong</button>';
  }
  function shop() {
    const f = F();
    modal(`<h3>🏪 Tiệm của bà Lưu <span class="py">商店 shāngdiàn</span> · 💰 ${f.gold}</h3><div class="fw-shop">${SHOP.map(s => {
      const n = s.id === 'plot' ? (f.plots - 8) / 4 : (f.own[s.id] ? 1 : 0), full = n >= s.max;
      return `<div class="fw-it"><span class="ic">${s.ic}</span><div><b>${s.n}</b><small>${s.d}${s.id === 'plot' ? ' · đang có ' + f.plots + ' ô' : ''}</small></div><button data-k="buy" data-id="${s.id}" ${full || f.gold < s.p ? 'disabled' : ''}>${full ? 'Đã có' : '💰 ' + s.p}</button></div>`;
    }).join('')}</div><p class="py">Vàng: qua phần học +3 · xong chương +15 · tưới +1 · thu hoạch +10 · thư +15</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function buy(id) { const f = F(), s = SHOP.find(x => x.id === id); if (!s || f.gold < s.p) return; f.gold -= s.p; if (id === 'plot') f.plots += 4; else f.own[id] = 1; H.save(); sfx('done'); pets(); shop(); }
  function sign(k) { const b = BLD[k], ok = knows(k); modal(`<h3>🪧 Biển hiệu</h3><p class="zh" style="font-size:40px;text-align:center;margin:4px">${b[0]}</p>${ok ? `<p style="text-align:center" class="py">${b[1]}</p><p style="text-align:center"><b>${b[2]}</b></p>` : '<p style="text-align:center">??? Chưa đọc được. Làm quen người ở đây sẽ hiểu.</p>'}<button class="fw-btn alt" data-k="x">Đóng</button>`); if (ok) H.say(b[0]); }
  function home() {
    const f = F();
    modal(`<h3>🏠 Nhà của bạn</h3><p>📚 Đã học <b>${Object.keys(f.st.learned).length}</b> từ · 🧺 thuộc chắc <b>${Object.keys(f.barn).length}</b> · 🌱 đang trồng <b>${Object.keys(f.plants).length}</b> · 💰 ${f.gold}</p><p>Chương <b>${Math.min(f.st.ch + 1, CH.length)}/${CH.length}</b></p><div class="fw-row"><button class="fw-btn" data-k="close">🛏️ Đi ngủ (thoát, đã lưu)</button><button class="fw-btn alt" data-k="x">Ở lại</button></div>`);
  }
  function act() {
    if (modalOpen) return; const h = hint(); if (!h) return; sfx('tap');
    ({ talk: () => talk(h[2]), mail, home, shop, water: () => water(h[2]), look: () => look(h[2]), sow: () => sow(h[2]), till: () => till(h[2]), sign: () => sign(h[2]),
      gate: () => toast('Cổng khoá. Ông Vương trưởng thôn giữ chìa khoá'), bus: () => toast(F().st.done.n15 ? 'Xe lên thị trấn: phần 2 sắp có!' : 'Bến xe buýt. Chuyến sau còn lâu lắm…') })[h[0]]();
  }
  function pets() {
    const f = F(); PETS.length = 0;
    if (f.own.hen) for (let i = 0; i < 2; i++) PETS.push({ kind: 'hen', x: 14.5 + i * 2, y: 16, t: 0, vx: 0, vy: 0, pen: [13.4, 14.4, 17.6, 17.8] });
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
#farm .fw-hud{display:flex;gap:10px;align-items:center;background:rgba(255,248,230,.94);border:3px solid #7a5a2b;border-radius:12px;padding:5px 10px;font-size:13px;white-space:nowrap}
#farm .fw-hud .g{background:#ffd34d;border-radius:10px;padding:2px 8px;font-weight:800;color:#5a3b00}
#farm .fw-quest{background:rgba(0,0,0,.5);color:#fff;border-radius:10px;padding:5px 9px;font-size:12.5px;line-height:1.35;max-width:50vw}
#farm .fw-x{pointer-events:auto;margin-left:auto;width:42px;height:42px;border-radius:12px;border:3px solid #7a5a2b;background:#fff8e6;font-size:18px;flex:none}
#farm .fw-a{position:absolute;right:calc(22px + env(safe-area-inset-right));bottom:calc(22px + env(safe-area-inset-bottom));width:86px;height:86px;border-radius:50%;border:4px solid #7a5a2b;background:#ffd34d;font-weight:900;font-size:24px;color:#5a3b00;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 5px 0 #b08a1c}
#farm .fw-a span{font-size:11.5px;font-weight:800;line-height:1.1;margin-top:2px;max-width:78px;text-align:center}
#farm .fw-a.dim{opacity:.55}#farm .fw-a:active{transform:translateY(3px);box-shadow:0 2px 0 #b08a1c}
#farm .fw-help{position:absolute;left:calc(14px + env(safe-area-inset-left));bottom:calc(14px + env(safe-area-inset-bottom));color:#fff;font-size:12px;background:rgba(0,0,0,.35);padding:4px 8px;border-radius:8px;pointer-events:none}
#farm .fw-toast{position:absolute;left:50%;top:70px;transform:translate(-50%,-10px);background:#fff8e6;border:3px solid #7a5a2b;border-radius:12px;padding:6px 12px;font-weight:700;font-size:14px;opacity:0;transition:.25s;pointer-events:none;max-width:80vw;text-align:center}
#farm .fw-toast.on{opacity:1;transform:translate(-50%,0)}
#farm .fw-m{position:absolute;inset:0;background:rgba(20,12,0,.5);display:flex;align-items:center;justify-content:center;padding:10px}
#farm .fw-card{background:#fffdf4;border:4px solid #7a5a2b;border-radius:18px;padding:12px 16px;width:min(700px,96vw);max-height:94vh;overflow:auto;box-shadow:0 6px 0 #4a2f17}
#farm .fw-card h3{margin:0 0 6px;font-size:16px}
#farm .fw-two{display:grid;grid-template-columns:minmax(150px,1fr) 1.5fr;gap:14px;align-items:center}
@media (max-aspect-ratio:1/1){#farm .fw-two{grid-template-columns:1fr}}
#farm .fw-q{text-align:center}
#farm .big{font-family:"Noto Serif SC",serif;font-size:54px;line-height:1.1}
#farm .big2{font-size:28px}
#farm .zh{font-family:"Noto Serif SC",serif}
#farm .py{color:#8a6a35;font-size:13px}#farm .py.lg{font-size:18px}
#farm .vi{font-size:20px;font-weight:700}#farm .vi2{font-size:15px;color:#3d3220}
#farm .story{font-size:15px;line-height:1.5;background:#fff4d6;border-left:4px solid #d9a441;padding:8px 10px;border-radius:8px}
#farm .tip{color:#7a6440;font-size:13px}
#farm .dots i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e6d7aa;margin:0 1px}#farm .dots i.on{background:#43a047}
#farm .fw-line{background:#fff;border:2px solid #e6d7aa;border-radius:12px;padding:8px 12px;margin:6px 0}
#farm .fw-opts{display:grid;gap:7px}
#farm .fw-opt{min-height:46px;border:2px solid #d9c898;background:#fff;border-radius:12px;font-size:15.5px;padding:6px 12px;text-align:left;color:#2b2112}
#farm .fw-opt .zh{font-size:20px}
#farm .fw-opt.ok{border-color:#2e9d4a;background:#e5f7e8}#farm .fw-opt.no{border-color:#e0322b;background:#fde8e6}
#farm .fw-fb{font-weight:700;text-align:center;min-height:4px}
#farm .fw-btn{min-height:46px;border:0;border-radius:12px;padding:0 16px;font-weight:800;font-size:15px;background:#3d9be0;color:#fff;box-shadow:0 3px 0 #1f6aa3;width:100%;margin-top:8px}
#farm .fw-btn.alt{background:#f1e2b8;color:#4a3410;box-shadow:0 3px 0 #c9b27a}
#farm .fw-row{display:flex;gap:8px;align-items:center}
#farm .fw-say{border:0;background:#ffe9a8;border-radius:50%;width:46px;height:46px;font-size:21px;flex:none}
#farm .fw-say.lg{width:76px;height:76px;font-size:34px}
#farm .fw-shop{display:grid;grid-template-columns:1fr 1fr;gap:7px}
@media (max-width:520px){#farm .fw-shop{grid-template-columns:1fr}}
#farm .fw-it{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #e6d7aa;border-radius:12px;padding:6px 8px}
#farm .fw-it .ic{font-size:26px}#farm .fw-it div{flex:1;font-size:14px}#farm .fw-it small{display:block;color:#7a6440;font-size:12px}
#farm .fw-it button{min-height:42px;border:0;border-radius:10px;padding:0 10px;font-weight:800;background:#ffd34d;color:#5a3b00}
#farm .fw-it button:disabled{background:#e9e3d2;color:#9a8f72}
#farm .fw-rot{position:absolute;inset:0;background:rgba(20,40,20,.9);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;z-index:5}
#farm .fw-rot[hidden],#farm .fw-m[hidden]{display:none}
#farm .fw-rot .ph{font-size:54px;animation:fwR 1.6s infinite}@keyframes fwR{50%{transform:rotate(90deg)}}
body.gameonly>*:not(#gStart):not(#farm):not(#toast):not(#fx):not(script):not(style){display:none!important}
body.gameonly{background:#1e3d1f}
#gStart{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(#5db7ff 0%,#a8dcff 45%,#78c257 45%,#4f9a3a 100%);font-family:system-ui,sans-serif;z-index:50}
#gStart .box{background:#fffdf4;border:4px solid #7a5a2b;border-radius:20px;padding:20px 22px;max-width:520px;width:100%;text-align:center;box-shadow:0 8px 0 #4a2f17}
#gStart h1{margin:0;font-size:26px;color:#5a3b00}#gStart .zh{font-family:"Noto Serif SC",serif;font-size:34px;color:#b3261e;letter-spacing:4px}
#gStart p{color:#5a4a2a;margin:8px 0}
#gStart .go{display:block;width:100%;min-height:56px;border:0;border-radius:16px;background:#ffd34d;color:#4a3000;font-weight:900;font-size:18px;box-shadow:0 4px 0 #b08a1c;margin-top:12px}
#gStart .bar{height:10px;background:#eadfbe;border-radius:6px;overflow:hidden;margin:8px 0}#gStart .bar i{display:block;height:100%;background:#43a047}
#gStart .old{display:inline-block;margin-top:12px;font-size:12px;color:#8a7a5a;background:none;border:0;text-decoration:underline;min-height:32px}
.fmc{background:linear-gradient(160deg,#6fbf4a,#3d8f2f);color:#fff;border:0}.fmc h2{color:#fff;margin:0}.fmc .st{color:#eaffdf}
.fmc .fmc-top{display:flex;gap:12px;align-items:center}.fmc .fmc-ic{font-size:40px}
.fmc .fmc-go{background:#ffd34d;color:#4a3000;margin-top:10px;width:100%;min-height:48px;border:0;border-radius:14px;font-weight:800;font-size:15px}
`;
    document.head.appendChild(s);
  }
  function onClick(e) {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; sfx('tap');
    if (k === 'close') return close();
    if (k === 'x') { Q = null; SC = null; return modal(''); }
    if (k === 'next') { const q = Q; Q = null; return q && q.done && q.done(q.res); }
    if (k === 'ans') return answer(+b.dataset.i);
    if (k === 'mans') return mans(+b.dataset.i);
    if (k === 'dans') return dans(+b.dataset.i);
    if (k === 'qans') {
      if (!Q || Q.answered) return; Q.answered = true; const i = +b.dataset.i, o = Q.os[i], bs = el.querySelectorAll('.fw-opt');
      Q.os.forEach((x, j) => { if (x.ok) bs[j].classList.add('ok'); }); if (!o.ok) bs[i].classList.add('no'); sfx(o.ok ? 'ok' : 'no');
      el.querySelector('.fw-fb').innerHTML = (o.ok ? '✅ Chính xác!' : '❌ Đáp án đúng là ô xanh') + `<button class="fw-btn" data-k="fin" data-i="${Q.ci}">Hoàn thành chương ▸</button>`; return;
    }
    if (k === 'fin') { Q = null; return finish(+b.dataset.i); }
    if (k === 'say') return Q && H.say(Q.w.hz);
    if (k === 'sayw') return H.say(b.dataset.hz);
    if (k === 'says') return Q && Q.s && H.say(Q.s.hz);
    if (k === 'tnext') { const s = SC; return s && teach(s.ci, s.pi, s.wi + 1); }
    if (k === 'dnext') { const s = SC; Q = null; return s && dialog(s.ci, s.li + 1); }
    if (k === 'les') { const ci = +b.dataset.i, a = b.dataset.a, f = F(); if (a === 'go') { f.st.seenIntro = 1; H.save(); } if (a === 'retry') return teach(ci, +b.dataset.p, 0); return lesson(ci); }
    if (k === 'shop') return shop();
    if (k === 'mail') return mail();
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
    if (!MAP) { MAP = buildMap(); paintBG(); initNpc(); }
    el = document.getElementById('farm');
    if (!el) {
      el = document.createElement('div'); el.id = 'farm';
      el.innerHTML = `<canvas></canvas><div class="fw-top"><div class="fw-hud"></div><div class="fw-quest"></div><button class="fw-x" data-k="close" aria-label="Thoát">✕</button></div>
        <div class="fw-help">${matchMedia('(pointer:coarse)').matches ? 'Kéo màn hình để đi · nút vàng để làm việc' : 'WASD / mũi tên để đi · Space để làm việc'}</div>
        <button class="fw-a" aria-label="Làm việc">A<span></span></button><div class="fw-toast"></div><div class="fw-m" hidden></div>
        <div class="fw-rot" hidden><div class="ph">📱</div><b>Xoay ngang điện thoại để chơi</b><button class="fw-btn alt" style="width:auto" data-k="rotok">Vẫn chơi màn dọc</button></div>`;
      document.body.appendChild(el); cv = el.querySelector('canvas'); g = cv.getContext('2d'); bind();
    }
    el.hidden = false; document.body.style.overflow = 'hidden';
    try { if (matchMedia('(pointer:coarse)').matches && el.requestFullscreen) el.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { })).catch(() => { }); } catch (e) { }
    tick(); const f = F(); P.x = f.pos.x; P.y = f.pos.y; pets(); resize();
    if (!f.seen) { f.seen = 1; H.save(); setTimeout(() => toast('Đi tới ông cụ có dấu ❗ rồi bấm nút vàng'), 900); }
    cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(render);
  }
  function close() {
    Q = null; SC = null; cancelAnimationFrame(raf); modal(''); try { H && H.save(); } catch (e) { }
    try { window.stopSay && stopSay(); } catch (e) { } try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { }
    if (el) el.hidden = true; document.body.style.overflow = ''; start();
  }
  function start() { // trang học chỉ còn game
    H = window.HOCX; if (!H) return; css();
    if (H.S.classic) { document.body.classList.remove('gameonly'); const s = document.getElementById('gStart'); if (s) s.remove(); card(); return; }
    document.body.classList.add('gameonly');
    let s = document.getElementById('gStart'); if (!s) { s = document.createElement('div'); s.id = 'gStart'; document.body.appendChild(s); }
    const f = F(), ch = Math.min(f.st.ch, CH.length), th = thirsty().length;
    s.innerHTML = `<div class="box"><div class="zh">青山村</div><h1>Hành trình Thanh Sơn</h1><p>${ch ? `Chương ${Math.min(ch + 1, CH.length)}/${CH.length}${CH[ch] ? ': ' + esc(CH[ch].t) : ''}` : 'Bạn không biết một chữ tiếng Trung nào. Một chuyến xe buýt đưa bạn tới ngôi làng giữa núi, nơi dân làng sẽ dạy bạn từng câu…'}</p>
      ${ch ? `<div class="bar"><i style="width:${ch / CH.length * 100}%"></i></div><p>📚 ${Object.keys(f.st.learned).length} từ đã học · 💰 ${f.gold}${th ? ' · 💧 ' + th + ' cây đang khát' : ''}</p>` : ''}
      <button class="go" id="gGo">${ch || f.seen ? '▶ Chơi tiếp' : '▶ Bắt đầu hành trình'}</button><p style="font-size:12px">Chơi màn hình ngang · bật tiếng</p><button class="old" id="gOld">Mở phần học cũ</button></div>`;
    s.querySelector('#gGo').onclick = open;
    s.querySelector('#gOld').onclick = () => { H.S.classic = 1; H.save(); start(); };
  }
  function card() { // chỉ hiện khi đang ở phần học cũ
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home || !H.S.classic) { const b = document.getElementById('farmCard'); if (b && H && !H.S.classic) b.remove(); return; } css();
    let box = document.getElementById('farmCard'); if (!box) { box = document.createElement('div'); box.id = 'farmCard'; box.className = 'card fmc'; home.insertBefore(box, home.firstChild); }
    box.innerHTML = `<div class="fmc-top"><div class="fmc-ic">🌾</div><div><h2>Hành trình Thanh Sơn</h2><p class="st">Game học tiếng Trung · chương ${Math.min(F().st.ch + 1, CH.length)}/${CH.length}</p></div></div><button class="fmc-go" id="fmGo">▶ Quay lại chơi game</button>`;
    document.getElementById('fmGo').onclick = () => { H.S.classic = 0; H.save(); start(); };
  }
  return { open, close, card, start, _q: () => Q };
})();
