/* Hành trình Thanh Sơn v6 — game học tiếng Trung kiểu Stardew Valley.
   Hình, nhạc: Ninja Adventure Asset Pack (CC0) của Pixel-boy & AAA — pixel-boy.itch.io. Thư mục g/. */
window.Farm = (() => {
  const SRC = (document.currentScript && document.currentScript.src) || location.href;
  let BASE = SRC.replace(/[#?].*$/, '').replace(/[^/]*$/, '') + 'g/';
  const ALT = 'https://anniehihi.github.io/hoc-tieng-trung/g/'; // bản trên Claude không kèm hình: lấy từ GitHub Pages
  let H = null, el = null, cv = null, g = null, raf = 0, last = 0, Q = null, SC = null, Z = 3, camX = 0, camY = 0;
  const TS = 16, XP_CAP = 40, PART = 8, DAY0 = 360, DAYEND = 1560, EN_MAX = 120, CAN_MAX = 40, SEC10 = 7;
  const SEASONS = [['春', 'Xuân', 'chūn'], ['夏', 'Hạ', 'xià'], ['秋', 'Thu', 'qiū'], ['冬', 'Đông', 'dōng']];
  const WD = [['一', 'Thứ hai'], ['二', 'Thứ ba'], ['三', 'Thứ tư'], ['四', 'Thứ năm'], ['五', 'Thứ sáu'], ['六', 'Thứ bảy'], ['日', 'Chủ nhật']];
  const XMAS = /[?&]xm=0/.test(location.search) ? false : (() => { const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 6); })();
  const XYEAR = (() => { const d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); })();
  const XDAY = (() => { const d = new Date(); return d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25); })(); const DZDAY = (() => { const d = new Date(), dz = { 2026: 22, 2027: 22, 2028: 21, 2029: 21, 2030: 22 }[d.getFullYear()] || 22; return (d.getMonth() === 11 && d.getDate() === dz) || /[?&]dz=1/.test(location.search); })(); const DZWORDS = [['冬至', 'Dōngzhì', 'Đông chí'], ['冬至快乐', 'Dōngzhì kuàilè', 'Đông chí vui vẻ'], ['饺子', 'jiǎozi', 'sủi cảo'], ['包饺子', 'bāo jiǎozi', 'gói sủi cảo'], ['汤圆', 'tāngyuán', 'chè trôi nước'], ['北方', 'běifāng', 'miền Bắc'], ['南方', 'nánfāng', 'miền Nam'], ['白天', 'báitiān', 'ban ngày'], ['最短', 'zuì duǎn', 'ngắn nhất'], ['最长', 'zuì cháng', 'dài nhất']]; const WXW = [['雾', 'wù', 'sương mù'], ['有雾', 'yǒu wù', 'có sương mù'], ['风', 'fēng', 'gió'], ['刮风', 'guā fēng', 'nổi gió'], ['彩虹', 'cǎihóng', 'cầu vồng'], ['看不清楚', 'kàn bu qīngchu', 'nhìn không rõ']]; const CJ = (() => { if (/[?&]cj=1/.test(location.search)) return 2; const d = new Date(), y = d.getFullYear(), t = { 2027: [1, 6], 2028: [0, 26], 2029: [1, 13], 2030: [1, 3] }[y]; if (!t) return 0; const k = Math.round((new Date(y, d.getMonth(), d.getDate()) - new Date(y, t[0], t[1])) / 864e5); return k >= -1 && k <= 3 ? 2 : k >= -10 && k <= 14 ? 1 : 0; })(); const CJWORDS = [['春节', 'Chūnjié', 'Tết'], ['过年', 'guònián', 'ăn Tết'], ['新年快乐', 'Xīnnián kuàilè', 'chúc mừng năm mới'], ['恭喜发财', 'gōngxǐ fācái', 'chúc phát tài'], ['红包', 'hóngbāo', 'lì xì'], ['春联', 'chūnlián', 'câu đối Tết'], ['灯笼', 'dēnglong', 'đèn lồng'], ['除夕', 'Chúxī', 'đêm giao thừa'], ['年夜饭', 'niányèfàn', 'bữa cơm tất niên'], ['放鞭炮', 'fàng biānpào', 'đốt pháo']]; const CJLINES = [['春节快到了！', 'Chūnjié kuài dào le!', 'Sắp Tết rồi!'], ['你看，红灯笼！', 'nǐ kàn, hóng dēnglong!', 'Nhìn kìa, đèn lồng đỏ!'], ['过年要吃饺子。', 'guònián yào chī jiǎozi.', 'Ăn Tết phải ăn sủi cảo.'], ['我们一起贴春联吧！', 'wǒmen yìqǐ tiē chūnlián ba!', 'Mình cùng dán câu đối nhé!'], ]; const CJLINES2 = [['你看，红灯笼！', 'nǐ kàn, hóng dēnglong!', 'Nhìn kìa, đèn lồng đỏ!'], ['过年要吃饺子。', 'guònián yào chī jiǎozi.', 'Ăn Tết phải ăn sủi cảo.'], ['晚上一起看烟花吧！', 'wǎnshang yìqǐ kàn yānhuā ba!', 'Tối cùng xem pháo hoa nhé!'], ['年夜饭很好吃！', 'niányèfàn hěn hǎochī!', 'Cơm tất niên ngon lắm!']]; const DZLINES = [['冬至到了，天很冷。', 'Dōngzhì dào le, tiān hěn lěng.', 'Đông chí tới rồi, trời lạnh lắm.'], ['冬至要吃饺子。', 'Dōngzhì yào chī jiǎozi.', 'Đông chí phải ăn sủi cảo.'], ['今天白天最短，晚上最长。', 'jīntiān báitiān zuì duǎn, wǎnshang zuì cháng.', 'Hôm nay ngày ngắn nhất, đêm dài nhất.'], ['我们一起包饺子吧！', 'wǒmen yìqǐ bāo jiǎozi ba!', 'Mình cùng gói sủi cảo đi!'], ['南方人冬至吃汤圆。', 'nánfāng rén Dōngzhì chī tāngyuán.', 'Người miền Nam ăn chè trôi nước vào Đông chí.']];
  const NUM = [['零', 'líng'], ['一', 'yī'], ['两', 'liǎng'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'], ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ'], ['十', 'shí']];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hn = s => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const K = (x, y) => x + ',' + y;
  // Giọng đọc thu sẵn (g/v/*.bin, mỗi nhân vật một giọng): nạp theo chương, giải mã trước -> chạm là nghe ngay
  const VB = { idx: null, ip: null, bins: {}, ld: {}, dec: new Map(), alt: 0 }; let VSRC = null, SAYN = 0, LASTTRIES = 0;
  const hs = t => { let x = 0x811c9dc5; for (let i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
  const vroot = () => (VB.alt ? ALT : BASE) + 'v/';
  function vIdx() { if (VB.ip) return VB.ip; const get = u => fetch(u, { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); });
    return VB.ip = get(BASE + 'v/index.json').catch(() => get(ALT + 'v/index.json').then(j => { VB.alt = 1; return j; })).then(j => VB.idx = j).catch(() => VB.idx = { b: [], k: {} }); }
  function vBin(b) { if (VB.bins[b]) return Promise.resolve(VB.bins[b]); if (VB.ld[b]) return VB.ld[b];
    return VB.ld[b] = vIdx().then(I => I.b.includes(b) ? fetch(vroot() + b + '.mp3?' + (I.v || '')).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }) : null).then(ab => (VB.bins[b] = ab)).catch(() => { delete VB.ld[b]; return null; }); }
  function vEnt(t, sp) { const I = VB.idx; if (!I) return null; for (const v of [sp, 'w', 'd']) { if (!v) continue; const e = I.k[hs(v + '|' + t)]; if (e) return e; } return null; }
  async function vBuf(t, sp) { await vIdx(); const e = vEnt(t, sp); if (!e) return null; const id = e.join(','); if (VB.dec.has(id)) return VB.dec.get(id);
    const c = ac(); if (!c) return null; const pr = vBin(VB.idx.b[e[0]]).then(bin => bin ? dec(c, bin.slice(e[1], e[1] + e[2])) : null).catch(() => null);
    VB.dec.set(id, pr); if (VB.dec.size > 90) VB.dec.delete(VB.dec.keys().next().value); return pr; }
  function preVoice(t, sp) { const z = String(t || '').trim(); if (/[\u3400-\u9fff]/.test(z)) vBuf(z, sp); }
  function stopVoice() { const v = VSRC; VSRC = null; if (v) try { const t = AC.currentTime; v.g.gain.setValueAtTime(1, t); v.g.gain.linearRampToValueAtTime(0, t + .03); v.s.stop(t + .04); } catch (e) { } duckEnd(); try { window.stopSay && window.stopSay(); } catch (e) { } }
  // cân mọi câu về cùng độ to (-17 dB), chặn đỉnh êm, bỏ tiếng tách ở hai đầu
  function voNorm(c, b) { const x = b.getChannelData(0), n = x.length, R = b.sampleRate, w = Math.max(1, Math.floor(R * .02)); let q = 0, k = 0; for (let i = 0; i + w <= n; i += w) { let e = 0; for (let j = i; j < i + w; j++) e += x[j] * x[j]; e /= w; if (e > 1e-4) { q += e; k++; } }
    const g = k ? Math.min(5, Math.max(.4, .141 / Math.sqrt(q / k))) : 1, o = c.createBuffer(1, Math.max(1, n), R), y = o.getChannelData(0), f = Math.min(Math.floor(R * .006), n >> 1);
    for (let i = 0; i < n; i++) { let v = x[i] * g; const a = Math.abs(v); if (a > .6) v = Math.sign(v) * (.6 + .3 * Math.tanh((a - .6) / .3)); y[i] = v; } for (let i = 0; i < f; i++) { y[i] *= i / f; y[n - 1 - i] *= i / f; } return o; }
  // đọc chậm mà giữ nguyên cao độ (trước đây chậm là giọng bị trầm, sai cả thanh điệu)
  function voSlow(c, b, rate) { const x = b.getChannelData(0), R = b.sampleRate, N = Math.floor(R * .04) & ~1, h = N >> 1, S = Math.floor(R * .009), st = Math.max(1, Math.round(R / 12000)); if (x.length < N * 3) return b;
    const L = Math.floor(x.length / rate), o = c.createBuffer(1, L + N, R), y = o.getChannelData(0), W = new Float32Array(N); for (let i = 0; i < N; i++) W[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
    let pv = 0; for (let i = 0; i < h; i++) y[i] = x[i]; for (let i = h; i < N; i++) y[i] = x[i] * W[i];
    for (let p = h; p < L; p += h) { const a = Math.floor(p * rate), nat = pv + h; let bs = a, bv = -1e9; for (let d = -S; d <= S; d += st) { const q = a + d; if (q < 0 || q + N > x.length || nat + h > x.length) continue; let r = 0; for (let j = 0; j < h; j += st * 2) r += x[q + j] * x[nat + j]; if (r > bv) { bv = r; bs = q; } } for (let j = 0; j < N && p + j < y.length; j++) y[p + j] += (x[bs + j] || 0) * W[j]; pv = bs; } return o; }
  const VFX = new WeakMap(); function voPrep(c, b, slow) { let e = VFX.get(b); if (!e) VFX.set(b, e = {}); if (!e.n) e.n = voNorm(c, b); if (slow && !e.s) e.s = voSlow(c, e.n, .8); return slow ? e.s : e.n; }
  function hSay(z) { duck(z.length * .3 + .6); try { H.say(z); } catch (e) { } }
  function say(t, sp) { const z = String(t || '').trim(); if (!z || !/[\u3400-\u9fff]/.test(z)) return; const n = ++SAYN, t0 = Date.now(); stopVoice(); if (!vol().v) return; ac();
    if (VB.idx && !vEnt(z, sp)) return hSay(z); // chưa thu sẵn: đọc ngay trong lúc bấm (iOS chặn nếu gọi trễ)
    vBuf(z, sp).then(buf => { if (n !== SAYN) return; const c = ac(); if (!buf || !c || Date.now() - t0 > 2500) return hSay(z);
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = voPrep(c, buf, H.S && H.S.slow); s.connect(g); g.connect(BUS.vo); const me = VSRC = { s, g }; s.onended = () => { if (VSRC === me) VSRC = null; }; s.start(); duck(s.buffer.duration); VB.lat = Date.now() - t0; }); }
  function voiceInit() { vIdx().then(() => { const c = curCh(); voiceFor(c); setTimeout(() => ['g0', 'g1', 'w0'].forEach(vBin), 4000); }); }
  function voiceFor(c) { if (!c) return; vBin('c_' + c.id); const L = STC(), i = L.indexOf(c); if (L[i + 1]) setTimeout(() => vBin('c_' + L[i + 1].id), 2000); [c.npc, ...(c.tasks || []).map(t => t.k)].forEach(k => k && vBin('n_' + k)); }
  function nearPrefetch() { if (!VB.idx || P.m !== 'out') return; for (const k in NPC) { const n = NPC[k]; if (Math.abs(n.x - P.x) + Math.abs(n.y - P.y) < 9) vBin('n_' + k); } }
  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function toastPos() { // thông báo không đè bảng nhiệm vụ / đồng hồ; gọi mỗi nhịp HUD khi đang hiện (bảng nhiệm vụ đổi cỡ thì né lại)
    const b = el && el.querySelector('.fw-toast'); if (!b || !b.classList.contains('on')) return;
    if (b._t0 == null) { const s0 = b.style.top; b.style.top = ''; b._t0 = parseFloat(getComputedStyle(b).top) * UIS; b.style.top = s0; }
    const r = b.getBoundingClientRect(); let y = 0;
    el.querySelectorAll('.fw-tl,.fw-tr').forEach(h => { const a = h.getBoundingClientRect(); if (a.width && r.left < a.right - 2 && r.right > a.left + 2 && b._t0 < a.bottom) y = Math.max(y, a.bottom + 6); });
    const v = y ? y / UIS + 'px' : ''; if (b.style.top !== v) b.style.top = v;
  }
  const toast = (t, ms) => { const b = el && el.querySelector('.fw-toast'); if (!b) return; b.innerHTML = t; b._at = Date.now(); b.classList.add('on'); requestAnimationFrame(toastPos); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), ms || 3200); };

  function toastCut(keep) { const b = el && el.querySelector('.fw-toast'); if (!b || !b.classList.contains('on')) return; clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), Math.max(0, (keep || 0) - (Date.now() - b._at))); } // mở bảng: thông báo cũ tự rút, thông báo vừa hiện còn đủ đọc

  /* ================= đồ vật ================= */
  const IT = {};
  const def = (id, hz, py, vi, o) => (IT[id] = Object.assign({ id, hz, py, vi }, o || {}));
  def('chutou', '锄头', 'chútou', 'cái cuốc', { tool: 1, img: 'chutou' });
  def('shuihu', '水壶', 'shuǐhú', 'bình tưới', { tool: 1, img: 'shuihu' });
  def('liandao', '镰刀', 'liándāo', 'cái liềm', { tool: 1, img: 'liandao' });
  def('futou', '斧头', 'fǔtou', 'cái rìu', { tool: 1, img: 'futou' });
  def('gao', '镐', 'gǎo', 'cuốc chim', { tool: 1, img: 'gao' });
  def('yugan', '鱼竿', 'yúgān', 'cần câu', { tool: 1, img: 'yugan' });
  def('mutou', '木头', 'mùtou', 'gỗ', { sell: 2, img: 'mutou' });
  def('shitou', '石头', 'shítou', 'đá', { sell: 2, img: 'shitou' });
  def('cao', '草', 'cǎo', 'cỏ', { sell: 1, img: 'cao' });
  def('baozi', '包子', 'bāozi', 'bánh bao', { sell: 15, food: 50, shape: 'bun', col: '#fff4e0' });
  [ // id, chữ, pinyin, nghĩa, giá hạt, giá bán, số ngày, mùa, hình, màu
    ['luobo', '萝卜', 'luóbo', 'củ cải', 20, 35, 4, 0, 'root', '#f4f1e6'],
    ['baicai', '白菜', 'báicài', 'cải thảo', 40, 75, 5, 0, 'leaf', '#b5e07a'],
    ['tudou', '土豆', 'tǔdòu', 'khoai tây', 50, 85, 6, 0, 'oval', '#c49a6c'],
    ['caomei', '草莓', 'cǎoméi', 'dâu tây', 80, 150, 8, 0, 'berry', '#e53935'],
    ['huanggua', '黄瓜', 'huángguā', 'dưa chuột', 40, 70, 5, 1, 'long', '#2e9d4a'],
    ['xihongshi', '西红柿', 'xīhóngshì', 'cà chua', 50, 90, 7, 1, 'round', '#e53935'],
    ['yumi', '玉米', 'yùmǐ', 'ngô', 60, 110, 9, 1, 'corn', '#ffd23f'],
    ['xigua', '西瓜', 'xīguā', 'dưa hấu', 80, 250, 12, 1, 'melon', '#2e7d32'],
    ['qiezi', '茄子', 'qiézi', 'cà tím', 20, 60, 5, 2, 'long', '#7b3fa0'],
    ['hongshu', '红薯', 'hóngshǔ', 'khoai lang', 40, 90, 6, 2, 'oval', '#c2185b'],
    ['nangua', '南瓜', 'nánguā', 'bí đỏ', 100, 320, 13, 2, 'round', '#ff8a1f'],
    ['bocai', '菠菜', 'bōcài', 'rau chân vịt', 30, 60, 4, 3, 'leaf', '#2e7d32'],
    ['dasuan', '大蒜', 'dàsuàn', 'tỏi', 30, 65, 5, 3, 'root', '#f3ecff']
  ].forEach(([id, hz, py, vi, seed, sell, days, se, shape, col]) => {
    def(id, hz, py, vi, { crop: 1, sell, days, se, shape, col, food: Math.round(sell * .4) });
    def('s_' + id, hz + '种子', py + ' zhǒngzi', 'hạt ' + vi, { seedOf: id, price: seed, sell: Math.floor(seed / 2), shape: 'seed', col });
  });
  [['mogu', '蘑菇', 'mógu', 'nấm', 40, 'mush', '#d62828', [0, 2]], ['yecai', '野菜', 'yěcài', 'rau dại', 30, 'leaf', '#55a630', [0, 1, 2]],
   ['yehua', '野花', 'yěhuā', 'hoa dại', 30, 'flower', '#ff6b9a', [0, 1]], ['songguo', '松果', 'sōngguǒ', 'quả thông', 25, 'cone', '#8d5524', [2, 3]]]
    .forEach(([id, hz, py, vi, sell, shape, col, se]) => def(id, hz, py, vi, { fg: 1, sell, shape, col, seasons: se, food: Math.round(sell * .5) }));
  def('liyu', '鲤鱼', 'lǐyú', 'cá chép', { sell: 45, food: 20, img: 'yu', fish: 1 });
  def('caoyu', '草鱼', 'cǎoyú', 'cá trắm cỏ', { sell: 55, food: 25, img: 'yu', fish: 1 });
  def('jiyu', '鲫鱼', 'jìyú', 'cá diếc', { sell: 35, food: 15, img: 'yu', fish: 1 });
  def('xia', '小虾', 'xiǎoxiā', 'tôm nhỏ', { sell: 25, food: 10, img: 'xia', fish: 1 });
  def('jinyu', '金鱼', 'jīnyú', 'cá vàng (hiếm, hồ dưới thác)', { sell: 150, food: 20, shape: 'gfish', col: '#ff8a1f', fish: 1 });
  def('shuijing', '水晶', 'shuǐjīng', 'pha lê (đá quý trong hang)', { sell: 120, shape: 'gem', col: '#7fd0ff' });
  def('pingguo', '苹果', 'píngguǒ', 'quả táo', { sell: 40, food: 30, shape: 'round', col: '#d62828' });
  def('tang', '糖', 'táng', 'kẹo', { sell: 20, food: 15, shape: 'candy', col: '#e53935' });
  def('jidan', '鸡蛋', 'jīdàn', 'trứng gà', { sell: 20, food: 12, shape: 'egg', col: '#ecc88e' });
  def('mianfen', '面粉', 'miànfěn', 'bột mì', { sell: 10, shape: 'sack', col: '#f3ead6' });
  def('dami', '大米', 'dàmǐ', 'gạo', { sell: 8, shape: 'sack', col: '#fffdf5' });
  def('buyao', '补药', 'bǔyào', 'thuốc bổ', { sell: 30, food: 100, shape: 'potion', col: '#8a3b12' });
  def('niunai', '牛奶', 'niúnǎi', 'sữa bò', { sell: 15, food: 20, shape: 'milk', col: '#ffffff' });
  const BAD = ['shitou', 'cao', 'mutou'];
  const XLINES = [['圣诞节快到了！', 'Shèngdànjié kuài dào le', 'Sắp tới Giáng sinh rồi!'], ['你喜欢下雪吗？', 'nǐ xǐhuan xià xuě ma', 'Cháu có thích tuyết rơi không?'], ['外面很冷。', 'wàimiàn hěn lěng', 'Bên ngoài lạnh lắm.'],
    ['你看，那是圣诞树！', 'nǐ kàn, nà shì Shèngdànshù', 'Nhìn kìa, đó là cây thông Noel!'], ['我们一起堆雪人吧！', 'wǒmen yìqǐ duī xuěrén ba', 'Mình cùng đắp người tuyết đi!']];
  const XWORDS = [['圣诞节', 'Shèngdànjié', 'lễ Giáng sinh'], ['圣诞快乐', 'Shèngdàn kuàilè', 'Giáng sinh vui vẻ'], ['圣诞树', 'Shèngdànshù', 'cây thông Noel'], ['圣诞老人', 'Shèngdàn lǎorén', 'ông già Noel'],
    ['礼物', 'lǐwù', 'quà'], ['雪', 'xuě', 'tuyết'], ['下雪', 'xià xuě', 'tuyết rơi'], ['雪人', 'xuěrén', 'người tuyết'], ['平安夜', "Píng'ānyè", 'đêm Giáng sinh 24/12'], ['平安果', "píng'ānguǒ", 'quả bình an (táo tặng đêm 24/12)'], ['新年快乐', 'xīnnián kuàilè', 'chúc mừng năm mới']];

  /* ================= dân làng ================= */
  const NPCS = {
    wang: { n: '王大爷', py: 'Wáng dàye', vi: 'Ông Vương · trưởng thôn', x: 25.5, y: 6.7, intro: ['我是王大爷，是村长。', 'wǒ shì Wáng dàye, shì cūnzhǎng', 'Ta là ông Vương, trưởng thôn.'] },
    liu: { n: '刘奶奶', py: 'Liú nǎinai', vi: 'Bà Lưu · tiệm hạt giống', x: 23.5, y: 14.7, intro: ['我是刘奶奶。你奶奶是我的好朋友。', 'wǒ shì Liú nǎinai. nǐ nǎinai shì wǒ de hǎo péngyou', 'Bà là bà Lưu. Bà của cháu là bạn thân của bà.'] },
    pang: { n: '胖婶', py: 'Pàng shěn', vi: 'Thím Bàn · bánh bao', x: 34.5, y: 9.7, intro: ['我是胖婶。我的包子很好吃！', 'wǒ shì Pàng shěn. wǒ de bāozi hěn hǎochī', 'Thím là thím Bàn. Bánh bao của thím ngon lắm!'] },
    zhou: { n: '周大夫', py: 'Zhōu dàifu', vi: 'Thầy Chu · thầy thuốc', x: 45.5, y: 8.7, intro: ['我是周大夫。你身体好吗？', 'wǒ shì Zhōu dàifu. nǐ shēntǐ hǎo ma', 'Ta là thầy thuốc Chu. Cháu có khoẻ không?'] },
    li: { n: '李老师', py: 'Lǐ lǎoshī', vi: 'Cô Lý · cô giáo', x: 39.5, y: 7.7, intro: ['我是李老师。晚上来学校学中文吧！', 'wǒ shì Lǐ lǎoshī. wǎnshang lái xuéxiào xué Zhōngwén ba', 'Cô là cô Lý. Buổi tối đến trường học tiếng Trung nhé!'] },
    zhang: { n: '老张', py: 'Lǎo Zhāng', vi: 'Lão Trương · thợ rèn', x: 49.5, y: 24.7, intro: ['我是老张，我是铁匠。', 'wǒ shì Lǎo Zhāng, wǒ shì tiějiang', 'Tôi là lão Trương, thợ rèn.'] },
    he: { n: '何师傅', py: 'Hé shīfu', vi: 'Bác Hà · thợ mộc', x: 39.5, y: 24.7, intro: ['我是何师傅。我会做房子。', 'wǒ shì Hé shīfu. wǒ huì zuò fángzi', 'Tôi là bác Hà. Tôi biết làm nhà.'] },
    chen: { n: '陈叔', py: 'Chén shū', vi: 'Chú Trần · quán trà, câu cá', x: 55.4, y: 16.7, intro: ['我是陈叔。我喜欢喝茶，也喜欢钓鱼。', 'wǒ shì Chén shū. wǒ xǐhuan hē chá, yě xǐhuan diàoyú', 'Chú là chú Trần. Chú thích uống trà, cũng thích câu cá.'] },
    mei: { n: '小美', py: 'Xiǎo Měi', vi: 'Tiểu Mỹ · cô gái trong làng', x: 41.5, y: 16.7, wander: 3, intro: ['你好！我叫小美。你叫什么名字？', 'nǐ hǎo! wǒ jiào Xiǎo Měi. nǐ jiào shénme míngzi', 'Chào! Mình tên Tiểu Mỹ. Bạn tên gì?'] },
    hu: { n: '小虎', py: 'Xiǎo Hǔ', vi: 'Tiểu Hổ · cậu bé', x: 20.5, y: 8.7, wander: 4, intro: ['我叫小虎，我八岁！', 'wǒ jiào Xiǎo Hǔ, wǒ bā suì', 'Em tên Tiểu Hổ, em tám tuổi!'] },
    you: { n: '小邮', py: 'Xiǎo Yóu', vi: 'Tiểu Bưu · đưa thư', x: 24.5, y: 9.7, wander: 2, intro: ['我是小邮，我送信。', 'wǒ shì Xiǎo Yóu, wǒ sòng xìn', 'Tôi là Tiểu Bưu, tôi đưa thư.'] }
  };
  const MEET_N = 6;
  const LOVE = { wang: 'nangua', liu: 'caomei', pang: 'baicai', zhou: 'mogu', li: 'xigua', zhang: 'tudou', he: 'songguo', chen: 'caoyu', mei: 'yehua', hu: 'tang', you: 'yumi' };
  const CH = window.STORY ? window.STORY.ch.filter(c => c.kind === 'hsk').map(c => ({ u: c.u, t: c.t })) : [['n1', 'Những câu chào đầu tiên'], ['n2', 'Gia đình và bạn bè'], ['n3', 'Gửi thư, hẹn gặp'], ['n4', 'Hôm nay thứ mấy'], ['n5', 'Mời ngồi, cảm ơn'], ['n6', 'Bạn tên là gì'], ['n7', 'Gọi món ăn'],
    ['n8', 'Mua hoa quả, mặc cả'], ['n9', 'Đổi tiền'], ['n10', 'Địa chỉ, số điện thoại'], ['n11', 'Tự giới thiệu'], ['n12', 'Học tiếng Trung thế nào'], ['n13', 'Đi khám bệnh'], ['n14', 'Chiếc xe đạp'], ['n15', 'Lên thị trấn']].map(([u, t]) => ({ u, t }));
  const BASIC = [['你好！', 'nǐ hǎo', 'Xin chào!'], ['你好吗？', 'nǐ hǎo ma', 'Bạn khoẻ không?'], ['我很好。', 'wǒ hěn hǎo', 'Tôi rất khoẻ.'], ['谢谢！', 'xièxie', 'Cảm ơn!'],
    ['今天天气很好。', 'jīntiān tiānqì hěn hǎo', 'Hôm nay trời rất đẹp.'], ['你忙吗？', 'nǐ máng ma', 'Bạn bận không?'], ['明天见！', 'míngtiān jiàn', 'Mai gặp lại!']];
  const DIARY = [
    { need: () => true, s: [['我叫阿花。', 'wǒ jiào Ā Huā.', 'Tôi tên là A Hoa.'], ['我是越南人。', 'wǒ shì Yuènán rén.', 'Tôi là người Việt Nam.'], ['我很喜欢青山村。', 'wǒ hěn xǐhuan Qīngshān cūn.', 'Tôi rất thích làng Thanh Sơn.'], ['这里的人很好。', 'zhèlǐ de rén hěn hǎo.', 'Người ở đây rất tốt.']] },
    { need: f => Object.keys(f.met).length >= MEET_N, lock: 'Làm quen 6 người trong làng', s: [['王大爷是我的好朋友。', 'Wáng dàye shì wǒ de hǎo péngyou.', 'Ông Vương là bạn thân của tôi.'], ['刘奶奶天天来我家喝茶。', 'Liú nǎinai tiāntiān lái wǒ jiā hē chá.', 'Bà Lưu ngày nào cũng tới nhà tôi uống trà.']] },
    { need: f => !!f.q.harvest, lock: 'Thu hoạch vụ đầu tiên', s: [['春天，我种萝卜。', 'chūntiān, wǒ zhòng luóbo.', 'Mùa xuân, tôi trồng củ cải.'], ['萝卜很好吃！', 'luóbo hěn hǎochī!', 'Củ cải ngon lắm!']] },
    { need: f => !!f.q.rod, lock: 'Nhận quà của chú Trần', s: [['陈叔和我常常去河边钓鱼。', 'Chén shū hé wǒ chángcháng qù hébiān diàoyú.', 'Chú Trần và tôi hay ra bờ sông câu cá.']] },
    { need: f => !!f.st.done.n1, lock: 'Học xong bài 1 ở lớp cô Lý', s: [['我的家人在河内。', 'wǒ de jiārén zài Hénèi.', 'Gia đình tôi ở Hà Nội.'], ['我很想他们。', 'wǒ hěn xiǎng tāmen.', 'Tôi rất nhớ họ.']] }
  ];
  const EXTRA = `你好|nǐ hǎo|xin chào;我|wǒ|tôi;你|nǐ|bạn, cháu;是|shì|là, vâng;不是|bú shì|không phải;的|de|của;家|jiā|nhà;家人|jiārén|người nhà;这|zhè|đây, này;这是|zhè shì|đây là;了|le|(rồi);很|hěn|rất;好|hǎo|tốt, khoẻ;来|lái|đến;吧|ba|nhé;吗|ma|(…không?);欢迎|huānyíng|chào mừng;奶奶|nǎinai|bà;现在|xiànzài|bây giờ;种子|zhǒngzi|hạt giống;给|gěi|cho;给你|gěi nǐ|cho cháu;谢谢|xièxie|cảm ơn;不客气|bú kèqi|không có gì;明天|míngtiān|ngày mai;今天|jīntiān|hôm nay;晚上|wǎnshang|buổi tối;村|cūn|làng;村里|cūn li|trong làng;村长|cūnzhǎng|trưởng thôn;认识|rènshi|quen biết;大家|dàjiā|mọi người;跟|gēn|theo;跟我来|gēn wǒ lái|đi theo tôi;大爷|dàye|ông, bác;青山村|Qīngshān cūn|làng Thanh Sơn;花|huā|hoa;阿花|Ā Huā|A Hoa (tên bà);叫|jiào|tên là;越南|Yuènán|Việt Nam;人|rén|người;越南人|Yuènán rén|người Việt Nam;喜欢|xǐhuan|thích;这里|zhèlǐ|ở đây;朋友|péngyou|bạn bè;好朋友|hǎo péngyou|bạn thân;天天|tiāntiān|ngày nào cũng;喝|hē|uống;茶|chá|trà;喝茶|hē chá|uống trà;在|zài|ở;河内|Hénèi|Hà Nội;想|xiǎng|nhớ, muốn;他们|tāmen|họ;她|tā|bà ấy, cô ấy;他|tā|anh ấy, ông ấy;春天|chūntiān|mùa xuân;种|zhòng|trồng;好吃|hǎochī|ngon;和|hé|và;常常|chángcháng|thường;去|qù|đi;河边|hébiān|bờ sông;河|hé|sông;钓鱼|diàoyú|câu cá;鱼|yú|cá;鱼竿|yúgān|cần câu;我们|wǒmen|chúng ta;一起|yìqǐ|cùng nhau;找|zhǎo|tìm;有|yǒu|có;东西|dōngxi|đồ, thứ;六点|liù diǎn|6 giờ;点|diǎn|giờ;学校|xuéxiào|trường học;上课|shàngkè|vào học;学|xué|học;中文|Zhōngwén|tiếng Trung;老师|lǎoshī|thầy cô;身体|shēntǐ|sức khoẻ;铁匠|tiějiang|thợ rèn;会|huì|biết (làm);做|zuò|làm;房子|fángzi|ngôi nhà;也|yě|cũng;名字|míngzi|tên;什么|shénme|gì;八|bā|tám;岁|suì|tuổi;送|sòng|đưa, tặng;信|xìn|thư;叔|shū|chú;再见|zàijiàn|tạm biệt;早上好|zǎoshang hǎo|chào buổi sáng;下午好|xiàwǔ hǎo|chào buổi chiều;晚上好|wǎnshang hǎo|chào buổi tối;关门|guānmén|đóng cửa;买|mǎi|mua;要|yào|muốn, cần;我要|wǒ yào|tôi muốn;我要买|wǒ yào mǎi|tôi muốn mua;个|gè|cái, quả (lượng từ);水|shuǐ|nước;下雨|xià yǔ|mưa;下雪|xià xuě|tuyết rơi;天气|tiānqì|thời tiết;晴天|qíngtiān|trời nắng;多云|duōyún|nhiều mây;跑了|pǎo le|chạy mất rồi;小|xiǎo|nhỏ;大|dà|to;吃|chī|ăn;晚安|wǎn'ān|chúc ngủ ngon;累|lèi|mệt;太好了|tài hǎo le|tuyệt quá;不|bù|không;今天是|jīntiān shì|hôm nay là;早上|zǎoshang|buổi sáng;大家早上好|dàjiā zǎoshang hǎo|chào buổi sáng mọi người;那|nà|kia, đó;看|kàn|nhìn, xem;冷|lěng|lạnh;外面|wàimiàn|bên ngoài;老戏台|lǎo xìtái|sân khấu cũ;戏台|xìtái|sân khấu;商店|shāngdiàn|cửa hàng;药店|yàodiàn|hiệu thuốc;包子铺|bāozipù|tiệm bánh bao;铁匠铺|tiějiangpù|lò rèn;木匠|mùjiang|thợ mộc;茶馆|cháguǎn|quán trà;公告栏|gōnggàolán|bảng thông báo;邮箱|yóuxiāng|hòm thư;车站|chēzhàn|bến xe;日记|rìjì|nhật ký;床|chuáng|giường;门|mén|cửa;睡觉|shuìjiào|đi ngủ;你来了|nǐ lái le|cháu đến rồi;她的|tā de|của bà ấy;喜欢钓鱼|xǐhuan diàoyú|thích câu cá;一个|yí gè|một cái`;

  /* ================= trạng thái ================= */
  if (window.STORY) { DIARY.splice(4, 1); window.STORY.ch.filter(c => c.diary).forEach((c, i) => DIARY.push({ need: f => !!(f.sc && f.sc.done && f.sc.done[c.id]), lock: `Xong chương ${i + 1}: ${c.t}`, s: c.diary })); }
  function F() {
    const S = H.S; let f = S.farm;
    if (!f || f.v !== 6) { const o = f || {}; f = S.farm = { v: 6 }; if (o.st) f.st = { ch: o.st.ch || 0, part: 0, learned: o.st.learned || {}, done: o.st.done || {} }; if (o.seen) f.seen = o.seen; if (o.music != null) f.music = o.music; }
    f.st = f.st || { ch: 0, part: 0, learned: {}, done: {} }; f.st.learned = f.st.learned || {}; f.st.done = f.st.done || {};
    if (f.gold == null) f.gold = 500; if (!f.day) f.day = 1; if (f.t == null) f.t = DAY0; if (f.en == null) f.en = EN_MAX; if (f.can == null) f.can = CAN_MAX;
    f.inv = f.inv || [{ id: 'chutou', n: 1 }, { id: 'shuihu', n: 1 }, { id: 'liandao', n: 1 }, { id: 'futou', n: 1 }, { id: 'gao', n: 1 }, null, null, null, null, null, null, null];
    f.sel = f.sel || 0; f.til = f.til || {}; f.crop = f.crop || {}; f.fg = f.fg || {}; f.fr = f.fr || {}; f.talk = f.talk || {}; f.gift = f.gift || {}; f.met = f.met || {}; f.q = f.q || {};
    f.bin = f.bin || []; f.seen = f.seen || {}; f.xp = f.xp || {}; f.newT = f.newT || []; f.wx = f.wx || 'sun'; f.xg = f.xg || {};
    if (!f.pos) f.pos = { m: 'out', x: 58.5, y: 8.7 };
    return f;
  }
  const UNIT = id => (window.COURSE_ALL || window.COURSE || []).find(u => u.id === id);
  const words = u => (u && u.w || []).map(w => { const [hz, py, vi] = w.split('|'); return { hz, py, vi }; });
  const parts = u => { const W = words(u), n = Math.max(1, Math.ceil(W.length / PART)), out = []; for (let i = 0; i < n; i++) out.push(W.slice(i * PART, (i + 1) * PART)); return out; };
  function learnedList() { const L = F().st.learned, out = [], seen = {}; CH.forEach(c => words(UNIT(c.u)).forEach(w => { if (L[w.hz] && !seen[w.hz]) { seen[w.hz] = 1; out.push(w); } })); return out; }
  const allWords = () => CH.map(c => words(UNIT(c.u))).flat();
  function season() { const d = F().day, i = Math.floor((d - 1) / 28) % 4; return { i, n: ((d - 1) % 28) + 1, wd: (d - 1) % 7 }; }
  const hm = m => Math.floor(m / 60) % 24 + ':' + String(m % 60).padStart(2, '0');
  const clock = () => { const t = Math.floor(F().t / 10) * 10, h = Math.floor(t / 60) % 24; return h + ':' + String(t % 60).padStart(2, '0'); };
  function xp(n) {
    const f = F(), t = H.today, room = XP_CAP - (f.xp[t] || 0), v = Math.min(n, Math.max(0, room));
    if (v > 0) { f.xp[t] = (f.xp[t] || 0) + v; try { H.addXP(v, 'game'); } catch (e) { } }
    try { const tu = H.S.tutor = H.S.tutor || {}; tu.days = tu.days || {}; tu.days[t] = 1; } catch (e) { } // chơi game = đã học hôm nay (hoc_remind đọc tutor.days)
  }
  function see(hz, py, vi) { if (!hz) return; const f = F(), o = f.seen[hz]; if (!o) f.newT.push(hz); f.seen[hz] = { py: py || (o && o.py) || '', vi: vi || (o && o.vi) || '', n: ((o && o.n) || 0) + 1, d: f.day }; memAdd(hz); }
  const seeIt = id => { const it = IT[id]; if (it) see(it.hz, it.py, it.vi); };
  const fr = (k, n) => { const f = F(); f.fr[k] = Math.max(0, Math.min(1000, (f.fr[k] || 0) + n)); };
  const hearts = k => { const h = Math.floor((F().fr[k] || 0) / 100); return `<span class="hearts">${'❤️'.repeat(Math.min(h, 10)) || '🤍'} ${h}/10</span>`; };

  /* ================= từ điển chạm-để-hiểu ================= */
  let DICT = null;
  function dict() {
    if (DICT) return DICT; DICT = {};
    const put = (hz, py, vi) => { hz = String(hz || '').replace(/[！？。，、…\s/]/g, ''); if (hz && !DICT[hz]) DICT[hz] = { py, vi }; };
    EXTRA.split(';').forEach(s => { const [a, b, c] = s.split('|'); put(a, b, c); });
    Object.values(IT).forEach(i => put(i.hz, i.py, i.vi)); XWORDS.forEach(w => put(...w)); DZWORDS.forEach(w => put(...w)); CJWORDS.forEach(w => put(...w)); WXW.forEach(w => put(...w));
    Object.values(NPCS).forEach(n => put(n.n, n.py, n.vi.split(' · ')[0]));
    allWords().forEach(w => put(w.hz, w.py, w.vi));
    return DICT;
  }
  function seg(s) { // tách câu thành từ theo từ điển (khớp dài nhất)
    const D = dict(), out = []; let i = 0; const a = [...s];
    while (i < a.length) { let hit = null; for (let L = Math.min(6, a.length - i); L >= 1; L--) { const w = a.slice(i, i + L).join(''); if (D[w]) { hit = w; break; } } if (hit) { out.push({ w: hit, d: D[hit] }); i += [...hit].length; } else { out.push({ w: a[i] }); i++; } }
    return out;
  }
  const zhHTML = s => seg(s).map(p => p.d ? `<span class="w${(F().seen[p.w] || {}).n ? '' : ' nw'}" data-k="gl" data-hz="${esc(p.w)}">${esc(p.w)}</span>` : esc(p.w)).join('');
  function gloss(hz, x, y) {
    const d = dict()[hz]; if (!d) return; const t = el.querySelector('.fw-tip'); see(hz, d.py, d.vi); const sn = srAdd(hz, d.py, d.vi, 1); dProg('word'); say(hz); snd('tap');
    t.innerHTML = `<b class="zh">${esc(hz)}</b> <span class="py">${esc(d.py)}</span><br>${esc(d.vi)}${sn ? '<br><small>＋ đã vào sổ ôn</small>' : ''}`; t.hidden = false;
    const r = el.getBoundingClientRect(); x /= UIS; y /= UIS; t.style.left = Math.max(8, Math.min(r.width / UIS - 220, x - 100)) + 'px'; t.style.top = Math.max(8, y - t.getBoundingClientRect().height / UIS - 18) + 'px'; // nằm hẳn phía trên chữ vừa bấm
    clearTimeout(t._t); t._t = setTimeout(() => (t.hidden = true), 3500);
  }

  /* ================= tài nguyên ================= */
  const A = {}; let LOADED = false, LOADING = null;
  const SHEETS = ['floor', 'nature', 'house', 'water', 'elem', 'bed', 'aband', 'fdetail', 'panel', 'cell', 'relief', 'rdetail', 'temple', 'wft', 'wfm', 'wfb', 'zc', 'zf'];
  const CHARS = ['me', 'wang', 'liu', 'zhang', 'he', 'chen', 'pang', 'li', 'zhou', 'mei', 'hu', 'you', 'hen', 'cat', 'dog', 'frog', 'horse', 'cow'];
  const ICONS = ['chutou', 'shuihu', 'liandao', 'futou', 'gao', 'yugan', 'yu', 'xia', 'mutou', 'shitou', 'cao', 'book', 'letter'];
  const img = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = BASE + src; });
  function load(prog) {
    if (LOADING) return LOADING;
    LOADING = img('floor.png').then(i => { if (!i && BASE !== ALT) { BASE = ALT; const c = document.getElementById('farmCss'); if (c) { c.remove(); css(); } } }).then(() => load2(prog));
    return LOADING;
  }
  function load2(prog) { let n = 0; const all = [...SHEETS.map(k => [k, k + '.png']), ...CHARS.map(k => ['c_' + k, 'c/' + k + '.png']), ...ICONS.map(k => ['i_' + k, 'i/' + k + '.png'])];
    return Promise.all(all.map(([k, s]) => img(s).then(i => { A[k] = i; n++; prog && prog(n / all.length); }))).then(() => { LOADED = true; });
  }
  // Âm thanh: Web Audio (phát tức thì, đúng nhịp). Tệp mp3 nạp sẵn vào bộ nhớ; nếu không nạp được thì tự tổng hợp tiếng.
  const SFX = ['tap', 'ok', 'no', 'coin', 'water', 'hoe', 'stone', 'grass', 'wood', 'voice', 'cast', 'bite', 'pick', 'done', 'lvl', 'bird', 'open'];
  let AC = null, BUFLOAD = false; const BUF = {};
  function ac() { if (!AC) { try { const K = window.AudioContext || window.webkitAudioContext; try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { } try { AC = new K({ latencyHint: 'balanced' }); } catch (e) { AC = new K(); } mixer(AC); } catch (e) { AC = null; return null; } } if (AC.state !== 'running' && !document.hidden) AC.resume().catch(() => { }); return AC; }
  /* ===== bộ trộn (22/12): giọng đọc / nhạc / tiếng động / tiếng nền là 4 đường riêng, tắt riêng; có người nói thì ba đường kia tự nhỏ lại ===== */
  let BUS = null; const VLV = { v: [0, .6, 1, 1.4], m: [0, .5, 1, 1.9], s: [0, .5, 1, 1.7], n: [0, .15, .3, .55] };
  function vol() { const f = H && H.S && H.S.farm; if (!f) return { v: 2, m: 2, s: 2, n: 2 }; if (!f.vol) f.vol = { v: 2, m: f.music === 0 ? 0 : 2, s: 2, n: 2 }; return f.vol; }
  function mixer(c) { const G = v => { const g = c.createGain(); g.gain.value = v; return g; }, F1 = (t, q, g, Q) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = q; if (g) b.gain.value = g; if (Q) b.Q.value = Q; return b; };
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 3; lim.ratio.value = 20; lim.attack.value = .002; lim.release.value = .12; lim.connect(c.destination);
    const vo = G(1), mu = G(1), fx = G(1), bg = G(1), dk = G(1), dfx = G(1), eq = F1('peaking', 2400, -6, .6), lp = F1('lowpass', 7000);
    vo.connect(lim); mu.connect(eq); eq.connect(dk); bg.connect(dk); dk.connect(lim); fx.connect(lp); lp.connect(dfx); dfx.connect(lim); BUS = { vo, mu, fx, bg, dk, dfx, lim }; volApply(); }
  function volIcon() { const b = el && el.querySelector('.fw-menu [data-k=mus] i'); if (b) b.textContent = vol().v ? '🔊' : '🔇'; }
  function volApply() { volIcon(); if (!BUS) return; const v = vol(), t = AC.currentTime; [['vo', 'v'], ['mu', 'm'], ['fx', 's'], ['bg', 'n']].forEach(([b, k]) => BUS[b].gain.setTargetAtTime(VLV[k][v[k]], t, .05)); }
  function duckTo(g, v, t, tc) { const x = g.gain.value; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(x, t); g.gain.setTargetAtTime(v, t, tc); }
  function duck(sec) { if (!BUS) return; const t = AC.currentTime; duckTo(BUS.dk, SIT ? .5 : .3, t, SIT ? .25 : .05); duckTo(BUS.dfx, .4, t, .03); BUS.dk.gain.setTargetAtTime(1, t + sec + .3, .4); BUS.dfx.gain.setTargetAtTime(1, t + sec, .1); }
  function duckEnd() { if (!BUS) return; const t = AC.currentTime; duckTo(BUS.dk, 1, t + .01, .4); duckTo(BUS.dfx, 1, t + .01, .1); }
  function volView() { const v = vol(), R = [['v', '🗣️', '说话', 'shuōhuà', 'Giọng đọc'], ['m', '🎵', '音乐', 'yīnyuè', 'Nhạc'], ['s', '🔔', '声音', 'shēngyīn', 'Tiếng động (bước chân, cuốc đất…)'], ['n', '🌿', '风雨鸟叫', 'fēng yǔ niǎo jiào', 'Tiếng nền (gió, mưa, chim)']];
    modal('<h3>🔊 <span class="zh">声音</span> <span class="py">shēngyīn</span> · Âm thanh</h3>' + R.map(r => '<div class="fw-vol"><span>' + r[1] + ' <span class="zh">' + r[2] + '</span> <span class="py">' + r[3] + '</span><br><b>' + r[4] + '</b></span><span class="lv">' + ['Tắt', 'Nhỏ', 'Vừa', 'To'].map((x, i) => '<button class="' + (v[r[0]] === i ? 'on' : '') + '" data-k="vol" data-c="' + r[0] + '" data-i="' + i + '" aria-pressed="' + (v[r[0]] === i) + '">' + x + '</button>').join('') + '</span></div>').join('') + '<div class="fw-vol"><span>🎼 <b>Kiểu nhạc</b></span><span class="lv">' + [['0', '古筝', 'gǔzhēng', 'đàn tranh'], ['1', '', '', 'Nhạc 8-bit cũ']].map(x => '<button class="' + ((F().mst || 0) == x[0] ? 'on' : '') + '" data-k="mst" data-i="' + x[0] + '">' + (x[1] ? '<span class="zh">' + x[1] + '</span> <span class="py">' + x[2] + '</span> · ' : '') + x[3] + '</button>').join('') + '</span></div><button class="fw-btn" data-k="x">Xong</button>'); }
  function volSet(k, i) { const f = F(), v = vol(); if (!(k in VLV) || !(i >= 0 && i < 4)) return; v[k] = i; f.music = v.m ? 1 : 0; ac(); volApply(); if (k === 'm' && !i) musicStop(); H.save(); volView(); if (!i) { if (k === 'v') { ++SAYN; stopVoice(); } return; } if (k === 'v') say('你好！', 'd'); else if (k === 's') snd('coin'); }
  let SIL = null; function silentKeep() { if (navigator.audioSession || SIL || !/iP(hone|ad|od)/.test(navigator.userAgent)) { if (SIL && SIL.paused) SIL.play().catch(() => { }); return; } // iPhone cũ: gạt nút im lặng thì Web Audio câm, giữ một tệp câm chạy nền để vẫn nghe
    const n = 4000, a = new Uint8Array(44 + n), d = new DataView(a.buffer), w = (o, x) => { for (let i = 0; i < x.length; i++) a[o + i] = x.charCodeAt(i); }; w(0, 'RIFF'); d.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 8000, true); d.setUint16(32, 1, true); d.setUint16(34, 8, true); w(36, 'data'); d.setUint32(40, n, true); a.fill(128, 44);
    try { SIL = new Audio('data:audio/wav;base64,' + btoa(String.fromCharCode(...a))); SIL.loop = true; SIL.play().catch(() => { }); } catch (e) { } }
  function unlockAudio() { const c = ac(); if (!c) return; try { const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); } catch (e) { } silentKeep(); loadSfx(); }
  function dec(c, ab) { return new Promise((res, rej) => { const r = c.decodeAudioData(ab, res, rej); if (r && r.then) r.then(res, rej); }); }
  function loadSfx() { if (BUFLOAD) return; const c = ac(); if (!c) return; BUFLOAD = true;
    SFX.forEach(k => { const get = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(ab => dec(c, ab));
      get(BASE + 'a/' + k + '.mp3').catch(() => get(ALT + 'a/' + k + '.mp3')).then(b => { BUF[k] = b; }).catch(() => { }); }); }
  const SYN = { tap: [[880], .05, 'square', .08], ok: [[660, 990], .09, 'triangle', .2], no: [[220, 165], .12, 'square', .1], coin: [[988, 1319], .08, 'square', .1], pick: [[523, 784, 1047], .07, 'triangle', .2], lvl: [[523, 659, 784, 1047], .1, 'triangle', .22], done: [[784, 1047], .12, 'triangle', .2], open: [[330, 440], .07, 'triangle', .15], voice: [[520, 600], .04, 'square', .06], bird: [[1800, 2400], .06, 'sine', .1], bite: [[700, 700], .08, 'square', .16], cast: [0, .22, 'noise', .2, 2500], hoe: [0, .14, 'noise', .35, 500], stone: [0, .1, 'noise', .3, 1800], wood: [0, .12, 'noise', .3, 900], grass: [0, .16, 'noise', .2, 3500], water: [0, .3, 'noise', .18, 5000] };
  function synth(c, k, t, vol) { const d = SYN[k]; if (!d) return; const g = c.createGain(); g.connect(BUS.fx);
    if (d[2] === 'noise') { const n = c.createBuffer(1, Math.ceil(c.sampleRate * d[1]), c.sampleRate), x = n.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length); const s = c.createBufferSource(); s.buffer = n; const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = d[4]; s.connect(fl); fl.connect(g); g.gain.value = d[3] * vol * 1.6; s.start(t); return; }
    d[0].forEach((fq, i) => { const o = c.createOscillator(), e = c.createGain(), t0 = t + i * d[1]; o.type = d[2]; o.frequency.value = fq; e.gain.setValueAtTime(0, t0); e.gain.linearRampToValueAtTime(d[3] * vol * 1.6, t0 + .008); e.gain.exponentialRampToValueAtTime(.001, t0 + d[1] * 1.6); o.connect(e); e.connect(g); o.start(t0); o.stop(t0 + d[1] * 1.7); }); }
  // mỗi tiếng động tự đo rồi đưa về cùng độ to, thấp hơn giọng đọc
  const LVL = new WeakMap(), SVOL = { tap: .5, voice: .45, open: .7, bird: .6, coin: .8, stone: .9 }, SLAST = {};
  function lvl(b) { let v = LVL.get(b); if (v) return v; const w = Math.max(1, Math.floor(b.sampleRate * .05)); let pk = 0, mx = 0, q = 0, n = 0, tot = 0; const x = b.getChannelData(0); for (let i = 0; i < x.length; i++) { const e = x[i] * x[i]; if (e > pk) pk = e; q += e; tot += e; if (++n >= w) { if (q / n > mx) mx = q / n; q = n = 0; } } v = { pk: Math.sqrt(pk) || 1, mx: Math.sqrt(mx || tot / x.length) || 1, avg: Math.sqrt(tot / x.length) || 1 }; LVL.set(b, v); return v; }
  function snd(k, delay) { if (!vol().s) return; const c = ac(); if (!c) return; loadSfx(); const now = performance.now(); if (!delay && now - (SLAST[k] || 0) < 70) return; SLAST[k] = now;
    try { const t = c.currentTime + (delay || 0), q = SVOL[k] || 1; if (BUF[k]) { const s = c.createBufferSource(), g = c.createGain(), l = lvl(BUF[k]); s.buffer = BUF[k]; g.gain.value = q * Math.min(.07 / l.mx, .22 / l.pk); s.connect(g); g.connect(BUS.fx); s.start(t); } else synth(c, k, t, .35 * q); } catch (e) { } }
  // nhạc chạy qua cùng bộ trộn (iPhone không cho chỉnh to nhỏ thẻ <audio>, trước đây nhạc luôn to hết cỡ)
  const MBUF = {}; let MUS = null, musK = '', musT = 0;
  function musVol() { const f = F(), m = M(); return (m.cave ? .35 : m.home ? .8 : 1) * (f.wx === 'rain' && !m.cave ? .75 : 1); }
  function musLoad(c, k) { if (MBUF[k]) return MBUF[k]; const ks = Object.keys(MBUF).filter(x => !MUS || x !== MUS.k); while (ks.length > 1) delete MBUF[ks.shift()]; const get = u => fetch(u).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(ab => dec(c, ab));
    return MBUF[k] = get(BASE + 'a/m_' + k + '.mp3').catch(() => get(ALT + 'a/m_' + k + '.mp3')).catch(e => { delete MBUF[k]; throw e; }); }
  function musFade(m, tc) { if (!m) return; try { const t = AC.currentTime; duckTo(m.g, 0, t, tc); m.s.stop(t + tc * 6); } catch (e) { } }
  const musicStop = () => { musFade(MUS, .12); MUS = null; musK = ''; gzOff(); };
  function music(k) { if (!vol().m || document.hidden) { if (musK) musicStop(); return; } if (!F().mst && k !== 'story') { if (musK !== 'gz') { musFade(MUS, .7); MUS = null; musK = 'gz'; } return gzOn(); } gzOff(.6); if (musK === k) { if (MUS) { const v = musVol(); if (Math.abs(v - MUS.v) > .01) { MUS.v = v; duckTo(MUS.g, v * MUS.n, AC.currentTime, .8); } } return; }
    if (!AC || AC.state !== 'running' || Date.now() < musT) return; const c = AC; musK = k;
    musLoad(c, k).then(b => { if (musK !== k) return; musFade(MUS, .7); const s = c.createBufferSource(), g = c.createGain(), n = .021 / lvl(b).avg, v = musVol(); s.buffer = b; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(v * n, c.currentTime, .9); s.connect(g); g.connect(BUS.mu); s.start(); MUS = { k, s, g, n, v }; }).catch(() => { if (musK === k) musK = ''; musT = Date.now() + 8000; }); }
  /* ===== khoảnh khắc (21/12 vibe đợt 4): pháo hoa Tết, chụp ảnh album, nhật ký trước khi ngủ ===== */
  /* ===== 青山小调: nhạc riêng của làng (22/12) — đàn tranh, sáo, trống khẽ; máy tự gảy theo giờ, mùa, thời tiết. Mỗi ngày trong game một giai điệu ===== */
  let GZ = null; const GZB = [38, 45, 52, 59, 66, 73, 80]; // nốt gốc dựng sẵn (MIDI), các nốt khác kéo từ đây
  function gzString(c, midi, sec) { // dây gảy Karplus–Strong
    const R = c.sampleRate, n = Math.floor(R * sec), b = c.createBuffer(1, n, R), y = b.getChannelData(0), f = 440 * Math.pow(2, (midi - 69) / 12), s = midi < 50 ? .32 : midi < 64 ? .26 : .2, D = R / f - s, P = Math.ceil(R / f), t60 = midi < 50 ? 5 : midi < 64 ? 5.2 : midi < 76 ? 4.4 : 3, gg = Math.pow(10, -3 / (f * t60));
    const ex = new Float32Array(P); let lp = 0; for (let i = 0; i < P; i++) { lp += .42 * ((Math.random() * 2 - 1) - lp); ex[i] = lp; } const pk = Math.floor(P * .17), m = ex.reduce((a, v) => a + v, 0) / P;
    const rd = q => { const i = Math.floor(q), a = q - i; return i < 1 ? 0 : y[i] * (1 - a) + y[i - 1 + 2] * a; };
    for (let i = 0; i < n; i++) { let v = i < P ? (ex[i] - m) - (i >= pk ? .8 * (ex[i - pk] - m) : 0) : 0; const q = i - D; if (q >= 2) v += gg * ((1 - s) * rd(q) + s * rd(q - 1)); y[i] = v; }
    let mx = 0; for (let i = 0; i < n; i++) mx = Math.max(mx, Math.abs(y[i])); const fi = Math.floor(R * .0015), fo = Math.floor(R * .25); for (let i = 0; i < n; i++) y[i] *= .9 / mx * Math.min(1, i / fi) * Math.min(1, (n - i) / fo); return b; }
  function gzMake(c, dest) {
    const G = v => { const g = c.createGain(); g.gain.value = v; return g; }, F1 = (t, q, Q) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = q; if (Q) b.Q.value = Q; return b; };
    const out = G(0), dry = G(1), wet = G(.34), rv = c.createConvolver(), R = c.sampleRate, L = Math.floor(R * 2.1), ir = c.createBuffer(2, L, R); // phòng gỗ rộng, tiếng vang ấm
    for (let ch = 0; ch < 2; ch++) { const x = ir.getChannelData(ch); let l = 0; for (let i = 0; i < L; i++) { const a = i / R, k = .5 * Math.exp(-a * .9) + .06; l += k * ((Math.random() * 2 - 1) - l); x[i] = l * Math.exp(-a * 3.1) * Math.min(1, a / .012); } }
    rv.buffer = ir; dry.connect(out); wet.connect(rv); rv.connect(out); const hp = F1('highpass', 62, .6); out.connect(hp); hp.connect(dest);
    const pl = F1('lowpass', 3600, .5), body = F1('peaking', 240, .8); body.gain.value = 3; pl.connect(body); body.connect(dry); body.connect(wet); const fl = G(1), flw = F1('lowpass', 2300); fl.connect(flw); flw.connect(dry); flw.connect(wet); const pd = F1('lowpass', 620); pd.connect(dry); pd.connect(wet); const dr = F1('lowpass', 5200); dr.connect(dry);
    const nz = c.createBuffer(1, R, R), nx = nz.getChannelData(0); for (let i = 0; i < R; i++) nx[i] = Math.random() * 2 - 1;
    return { c, out, pl, fl, pd, dr, nz, B: {}, on: 0, t: 0, bar: 0, k: '', v: 0, day: -1 }; }
  function gzNote(z, m, t, v, o) { // o: {bend: trượt lên, vib: rung dây, pan}
    let bi = 0; for (let i = 1; i < GZB.length; i++) if (Math.abs(GZB[i] - m) < Math.abs(GZB[bi] - m)) bi = i; const b = z.B[bi] || (z.B[bi] = gzString(z.c, GZB[bi], bi < 2 ? 4.6 : bi < 4 ? 3.6 : 2.4)), s = z.c.createBufferSource(), g = z.c.createGain(), r = Math.pow(2, (m - GZB[bi]) / 12), p = s.playbackRate; o = o || {}; s.buffer = b;
    if (o.bend) { p.setValueAtTime(r * Math.pow(2, -o.bend / 12), t); p.setValueAtTime(r * Math.pow(2, -o.bend / 12), t + .07); p.exponentialRampToValueAtTime(r, t + .19); } else p.setValueAtTime(r, t);
    if (o.vib) { const n = 28, a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = r * Math.pow(2, Math.sin(i / 4 * Math.PI) * .2 * Math.min(1, i / 8) / 12); a[n - 1] = r; try { p.setValueCurveAtTime(a, t + .32, 1.25); } catch (e) { } }
    g.gain.value = v; s.connect(g); if (o.pan && z.c.createStereoPanner) { const q = z.c.createStereoPanner(); q.pan.value = o.pan; g.connect(q); q.connect(z.pl); } else g.connect(z.pl); s.start(t); }
  function gzFlute(z, m, t, d, v) { const c = z.c, f = 440 * Math.pow(2, (m - 69) / 12), e = c.createGain(), o1 = c.createOscillator(), o2 = c.createOscillator(), g2 = c.createGain(), lf = c.createOscillator(), lg = c.createGain(), n = c.createBufferSource(), nf = c.createBiquadFilter(), ng = c.createGain();
    o1.frequency.setValueAtTime(f * .985, t); o1.frequency.linearRampToValueAtTime(f, t + .09); o2.frequency.value = f * 2; g2.gain.value = .13; lf.frequency.value = 4.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * .006, t + Math.min(d * .7, .9)); lf.connect(lg); lg.connect(o1.frequency); n.buffer = z.nz; n.loop = true; nf.type = 'bandpass'; nf.frequency.value = Math.min(3200, f * 2.4); nf.Q.value = 1.3; ng.gain.value = .05;
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + .13); e.gain.setValueAtTime(v, t + Math.max(.14, d - .1)); e.gain.linearRampToValueAtTime(0, t + d + .28); o1.connect(e); o2.connect(g2); g2.connect(e); n.connect(nf); nf.connect(ng); ng.connect(e); e.connect(z.fl); [o1, o2, lf, n].forEach(x => { x.start(t); x.stop(t + d + .32); }); }
  function gzPad(z, ms, t, d, v) { const c = z.c, e = c.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(v, t + d * .4); e.gain.linearRampToValueAtTime(0, t + d + 1.4); e.connect(z.pd); ms.forEach((m, i) => { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (m - 69) / 12); o.detune.value = i % 2 ? 5 : -5; o.connect(e); o.start(t); o.stop(t + d + 1.5); }); }
  function gzDrum(z, k, t, v) { const c = z.c, g = c.createGain(); if (k === 'k') { const o = c.createOscillator(); o.frequency.setValueAtTime(96, t); o.frequency.exponentialRampToValueAtTime(46, t + .09); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0006, t + .24); o.connect(g); g.connect(z.dr); o.start(t); o.stop(t + .26); return; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = z.nz; f.type = 'bandpass'; f.frequency.value = k === 'b' ? 1900 : 4600; f.Q.value = .8; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (k === 'b' ? .012 : .004)); g.gain.exponentialRampToValueAtTime(.0004, t + (k === 'b' ? .17 : .06)); s.connect(f); f.connect(g); g.connect(z.dr); s.start(t, Math.random() * .7, .2); }
  // hợp âm (nửa cung so với chủ âm): b = nốt trầm, v = các dây rải, p = thảm âm
  const GZC = { C: { b: 0, v: [12, 19, 24, 28, 31] }, A: { b: -3, v: [9, 16, 21, 24, 28] }, F: { b: -7, v: [5, 12, 19, 21, 24] }, G: { b: -5, v: [7, 14, 19, 24, 26] }, D: { b: 2, v: [14, 21, 24, 26, 33] } };
  const GZP = { gong: ['C A F G', 'C G A F', 'F G C A', 'A F C G'], yu: ['A F C G', 'A G F A', 'D A F G', 'A C D A'] }, GZR = [[0, 3, 4, 6], [0, 2, 3, 6], [0, 4, 5, 6], [0, 3, 6, 7], [0, 1, 2, 4], [0, 6], [2, 3, 4], [0, 4]], PENT = [0, 2, 4, 7, 9];
  const gzDeg = d => 12 * Math.floor(d / 5) + PENT[((d % 5) + 5) % 5];
  function gzTune(z, x) { // giai điệu của ngày: 2 câu nhạc ngắn, cả ngày biến tấu quanh đó
    const R = rnd(x.seed * 7919 + 13), pk = a => a[Math.floor(R() * a.length)], mot = () => { const r = pk(GZR); let d = pk([5, 6, 7, 8]); return r.map((p, i) => { if (i) d += pk([-2, -1, -1, -1, 1, 1, 1, 2]); d = Math.max(2, Math.min(11, d)); return [p, d]; }); };
    z.T = { a: mot(), b: mot(), pg: pk(GZP[x.mode]).split(' '), pg2: pk(GZP[x.mode]).split(' ') }; z.day = x.seed; z.mode = x.mode; z.bar = 0; }
  function gzBar(z, t0, x) { // lên lịch một ô nhịp 4/4, trả về độ dài
    if (z.day !== x.seed || z.mode !== x.mode) gzTune(z, x); const n = z.bar++, sec = Math.floor(n / 8), q = 60 / x.bpm, e8 = q / 2, T = z.T, ph = n % 4, ch = GZC[(sec % 2 ? T.pg2 : T.pg)[ph]], K = x.key, rr = Math.random, at = p => t0 + p * e8 + (p % 2 ? e8 * .16 : 0) + rr() * .014, sing = x.sing && sec % 3 !== 2 && n > 1;
    gzNote(z, K + ch.b, at(0), .5 * x.arp, { pan: -.12 }); // dây trầm
    const pat = x.arpN > 5 ? [[1, 1], [2, 2], [3, 3], [4, 4], [5, 3], [6, 2], [7, 1]] : x.arpN > 2 ? [[2, 1], [3, 2], [4, 3], [6, 2]] : [[2, 1], [5, 3]]; pat.forEach(([p, i]) => { if (rr() < .9) gzNote(z, K + ch.v[i], at(p), (.2 + rr() * .07) * x.arp, { pan: (i - 2) * .14 }); });
    if (x.pad && n % 2 === 0) gzPad(z, [K + ch.v[0], K + ch.v[1], K + ch.v[2]], t0, q * 8, .02 * x.pad);
    if (n % 8 === 0 && n && rr() < .6) { const up = rr() < .6, s0 = up ? 1 : 12; for (let i = 0; i < 11; i++) gzNote(z, K + 12 + gzDeg(up ? s0 + i : s0 - i), t0 - q * .9 + i * q * .078, .07 + i * .009, { pan: (up ? i - 5 : 5 - i) * .08 }); } // vuốt dây
    if (sing) { const M = ph < 2 ? T.a : T.b, end = ph === 3, fl = x.flute && sec % 4 === 1, sh = ph === 1 ? (rr() < .5 ? 1 : 0) : ph === 2 && rr() < .3 ? -1 : 0; M.forEach(([p, d], i) => { const last = i === M.length - 1; if (end && i > 1) return; if (!end && !last && i && rr() < .1) return;
        let k = d + sh; if (end && i === Math.min(1, M.length - 1)) k = (ch === GZC.G ? 8 : ch === GZC.F || ch === GZC.D ? 6 : 7); const m = K + 12 + gzDeg(k), nx = last || (end && i) ? 8 : M[i + 1][0], len = (nx - p) * e8;
        if (fl) gzFlute(z, m, at(p), Math.max(.22, len * .92), .05); else { gzNote(z, m, at(p), .58 + rr() * .12, { pan: .1, bend: (last || len > q * 1.4) && rr() < .45 ? 2 : 0, vib: len > q * 1.4 }); if (len > q * 2.2 && rr() < .22) for (let j = 1; j < 7; j++) gzNote(z, m, at(p) + q + j * .085, .1 + .02 * Math.sin(j / 6 * Math.PI) * 4, { pan: .1 }); } }); }
    if (x.beat) { gzDrum(z, 'k', t0, .15 * x.beat); if (rr() < .8) gzDrum(z, 'k', at(5), .09 * x.beat); gzDrum(z, 'b', at(2), .06 * x.beat); gzDrum(z, 'b', at(6), .06 * x.beat); for (let p = 1; p < 8; p += 2) gzDrum(z, 'h', at(p), (.018 + rr() * .012) * x.beat); }
    return q * 4; }
  function gzMood() { // chọn không khí theo cảnh đang đứng
    const f = F(), m = M(), wet = f.wx === 'rain' || f.wx === 'fog', nt = f.t >= 1140 || f.t < 330, mo = !nt && f.t < 600, calm = !!SIT, S = season().i, key = [50, 52, 48, 47][S] + (mo ? 2 : 0);
    if (m.cave) return { seed: f.day, mode: 'yu', bpm: 50, key: 45, arp: .8, arpN: 2, pad: .8, sing: 0, flute: 0, beat: 0 };
    if (m.id === 'zhen' && !nt && !calm) return { seed: f.day + 500, mode: wet ? 'yu' : 'gong', bpm: 84, key: key + 2, arp: .9, arpN: 6, pad: .8, sing: 1, flute: mo, beat: wet ? .7 : 1.25 };
    return { seed: f.day, mode: nt || wet ? 'yu' : 'gong', bpm: (nt ? 60 : mo ? 70 : 74) - (wet ? 5 : 0) - (calm ? 6 : 0), key, arp: calm ? .8 : 1, arpN: nt || calm ? 4 : mo ? 6 : 5, pad: nt || wet ? 1.2 : .9, sing: 1, flute: nt || wet || mo, beat: nt || mo || calm || wet ? 0 : m.home ? .6 : 1 }; }
  function gzOn() { if (!AC || AC.state !== 'running') return; if (!GZ) GZ = gzMake(AC, BUS.mu); if (!GZ.on) { GZ.on = 1; GZ.t = AC.currentTime + .25; GZ.v = 0; } const v = musVol() * GZLV; if (Math.abs(v - GZ.v) > .01) { GZ.v = v; duckTo(GZ.out, v, AC.currentTime, .8); } }
  function gzOff(tc) { if (!GZ || !GZ.on) return; GZ.on = 0; GZ.v = 0; try { duckTo(GZ.out, 0, AC.currentTime, tc || .15); } catch (e) { } }
  function gzTick() { if (!GZ || !GZ.on || AC.state !== 'running') return; const now = AC.currentTime; if (GZ.t < now) GZ.t = now + .1; let k = 0; while (GZ.t < now + 1.3 && k++ < 2) GZ.t += gzBar(GZ, GZ.t, gzMood()); }
  const GZLV = .42; // chỉnh để mức trung bình thấp hơn giọng đọc ~17 dB
  const FWK = []; let fwkT = 0, JNL = [];
  function drawFwk(g, now, W, Hh) { if (CJ !== 2 || LITE) return; if (now > fwkT) { fwkT = now + 600 + Math.random() * 1100; FWK.push({ x: W * (.12 + Math.random() * .76), y: Hh * (.1 + Math.random() * .25), c: ['255,90,90', '255,210,80', '120,220,255', '255,140,230', '160,255,140'][Math.floor(Math.random() * 5)], t0: now, n: 34 + Math.floor(Math.random() * 14) }); if (ASND && ASND.mo) { const t = ASND.c.currentTime + .05; ambPop(t, .22, .5, 250); ambPop(t + .3, .04, .25, 2500); ambPop(t + .42, .03, .2, 2800); } }
    g.globalCompositeOperation = 'lighter'; const sz = Math.max(3, Z * 1.5); for (let i = FWK.length - 1; i >= 0; i--) { const p = FWK[i], a = (now - p.t0) / 1000; if (a > 1.8) { FWK.splice(i, 1); continue; } const R0 = Hh * .26, rr = q => R0 * (1 - Math.exp(-q * 3.2)), r = rr(a), r2 = rr(Math.max(0, a - .12)), al = Math.max(0, 1 - a / 1.8); if (a < .12) { g.fillStyle = 'rgba(255,255,240,' + (1 - a / .12) + ')'; g.beginPath(); g.arc(p.x, p.y, sz * 3, 0, 7); g.fill(); } for (let j = 0; j < p.n; j++) { const an = j / p.n * 6.283 + p.t0, cx = Math.cos(an), cy = Math.sin(an), gy = 26 * a * a; g.fillStyle = 'rgba(' + p.c + ',' + al * .45 + ')'; g.fillRect(p.x + cx * r2, p.y + cy * r2 + gy, sz * .8, sz * .8); g.fillStyle = 'rgba(' + p.c + ',' + al + ')'; g.fillRect(p.x + cx * r, p.y + cy * r + gy, sz, sz); } } g.globalCompositeOperation = 'source-over'; }
  const ALBK = 'hoc_album';
  function albLoad() { try { return JSON.parse(localStorage.getItem(ALBK) || '[]'); } catch (e) { return []; } }
  function capLine() { const f = F(), m = M(), t = f.t, S = XMAS ? 3 : season().i, SS = [['春天', 'chūntiān', 'mùa xuân'], ['夏天', 'xiàtiān', 'mùa hè'], ['秋天', 'qiūtiān', 'mùa thu'], ['冬天', 'dōngtiān', 'mùa đông']][S],
      T = t < 600 ? ['早上', 'zǎoshang', 'Buổi sáng'] : t < 780 ? ['中午', 'zhōngwǔ', 'Buổi trưa'] : t < 1080 ? ['下午', 'xiàwǔ', 'Buổi chiều'] : ['晚上', 'wǎnshang', 'Buổi tối'],
      Pl = m.home ? ['在家里', 'zài jiā lǐ', 'ở nhà'] : m.cave ? ['在山洞里', 'zài shāndòng lǐ', 'trong hang núi'] : m.id === 'shan' ? ['在后山', 'zài hòushān', 'ở núi sau làng'] : m.id === 'yuan' ? ['在花园里', 'zài huāyuán lǐ', 'trong vườn ký ức'] : m.id === 'zhen' ? ['在镇上', 'zài zhèn shang', 'ở trấn Thanh Hà'] : ['在村子里', 'zài cūnzi lǐ', 'trong làng'], out = !m.home && !m.cave,
      Wx = !out ? ['很暖和', 'hěn nuǎnhuo', 'ấm áp'] : CJ === 2 && t >= 1140 ? ['有烟花', 'yǒu yānhuā', 'có pháo hoa'] : f.wx === 'rain' ? (XMAS ? ['下雪了', 'xià xuě le', 'tuyết rơi'] : ['下雨了', 'xià yǔ le', 'trời mưa']) : f.wx === 'fog' ? ['有雾', 'yǒu wù', 'có sương mù'] : f.wx === 'wind' ? ['风很大', 'fēng hěn dà', 'gió to'] : RB() ? ['有彩虹', 'yǒu cǎihóng', 'có cầu vồng'] : t >= 1140 ? ['月亮很美', 'yuèliang hěn měi', 'trăng đẹp'] : f.wx === 'cloud' ? ['多云', 'duōyún', 'nhiều mây'] : ['天气很好', 'tiānqì hěn hǎo', 'trời đẹp'];
    return { zh: SS[0] + '的' + T[0] + '，' + Pl[0] + '。' + Wx[0] + '。', py: SS[1] + ' de ' + T[1] + ', ' + Pl[1] + '. ' + Wx[1] + '.', vi: T[2] + ' ' + SS[2] + ', ' + Pl[2] + '. ' + Wx[2][0].toUpperCase() + Wx[2].slice(1) + '.' }; }
  function snap() { if (!cv || modalOpen || DLG || CUT) return; let img = ''; try { const w = 360, h = Math.round(cv.height / cv.width * w), c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const x = c2.getContext('2d'); x.drawImage(cv, 0, 0, w, h); img = c2.toDataURL('image/jpeg', .74); } catch (e) { return toast('📷 Máy này chưa chụp được ảnh'); }
    const f = F(), cp = capLine(), a = albLoad(); a.unshift(Object.assign({ d: f.day, img }, cp)); while (a.length > 12) a.pop(); let ok = false; while (!ok && a.length) { try { localStorage.setItem(ALBK, JSON.stringify(a)); ok = true; } catch (e) { a.pop(); } } if (!ok) return toast('📷 Bộ nhớ máy đầy, chưa lưu được ảnh');
    const fl = document.createElement('div'); fl.className = 'fw-flash'; el.appendChild(fl); setTimeout(() => fl.remove(), 500); snd('tap'); if (ASND && ASND.mo) ambPop(ASND.c.currentTime + .01, .05, .5, 3000);
    toast('📷 Đã lưu vào album · <span class="zh">' + cp.zh + '</span> ' + cp.py, 4500); say(cp.zh); }
  function albumView() { const a = albLoad(); modal('<h3>📷 <span class="zh">相册</span> <span class="py">xiàngcè</span> · Album ảnh (' + a.length + '/12)</h3><p class="py">Ảnh lưu trên máy này. Bấm 🔊 để nghe chú thích.</p>' + (a.length ? '<div class="fw-alb">' + a.map(p => '<figure><img src="' + p.img + '" alt=""><figcaption><button class="fw-say" data-k="sayw" data-hz="' + esc(p.zh) + '" aria-label="Nghe">🔊</button> <span class="zh">' + esc(p.zh) + '</span><br><span class="py">' + esc(p.py) + '</span><br><small>Ngày ' + p.d + ' · ' + esc(p.vi) + '</small></figcaption></figure>').join('') + '</div>' : '<p>Chưa có ảnh. Bấm ☰ ở góc trên rồi chọn 📷 để chụp cảnh đang thấy.</p>') + '<button class="fw-btn alt" data-k="x">Đóng</button>'); }
  const FEEL = [['😊', '很开心', 'hěn kāixīn', 'vui lắm'], ['😌', '很舒服', 'hěn shūfu', 'thật dễ chịu'], ['😴', '很累', 'hěn lèi', 'mệt lắm'], ['🏃', '很忙', 'hěn máng', 'bận lắm'], ['🥶', '有点儿冷', 'yǒudiǎnr lěng', 'hơi lạnh']];
  function jnlView() { const f = F(), c = (f.td && f.td.d === f.day) ? f.td.c : {}, ks = Object.keys(c).filter(k => ACT[k]).slice(0, 8); JNL = ks.length ? ks.map(k => ACT[k]) : [['🚶', '散步', 'sànbù', 'đi dạo'], ['😌', '休息', 'xiūxi', 'nghỉ ngơi']];
    modal('<h3>📝 <span class="zh">我的日记</span> <span class="py">wǒ de rìjì</span> · Nhật ký ngày ' + f.day + '</h3><p>Hôm nay bạn đã làm gì? Chọn một việc:</p><div class="fw-chips">' + JNL.map((a, i) => '<button data-k="jact" data-i="' + i + '">' + a[0] + ' <span class="zh">' + a[1] + '</span><small>' + a[2] + ' · ' + a[3] + '</small></button>').join('') + '</div><button class="fw-btn alt" data-k="x">Thôi</button>'); }
  function jnlFeel(i) { const a = JNL[i]; if (!a) return; JNL.a = a; modal('<h3>📝 <span class="zh">我的日记</span> <span class="py">wǒ de rìjì</span></h3><p><span class="zh">今天我' + a[1] + '了</span> <span class="py">jīntiān wǒ ' + a[2] + ' le</span> · Hôm nay tôi ' + a[3] + '. Bạn thấy thế nào?</p><div class="fw-chips">' + FEEL.map((e, k) => '<button data-k="jfeel" data-i="' + k + '">' + e[0] + ' <span class="zh">' + e[1] + '</span><small>' + e[2] + ' · ' + e[3] + '</small></button>').join('') + '</div><button class="fw-btn alt" data-k="jnl">◂ Chọn lại</button>'); }
  function jnlSave(k) { const f = F(), a = JNL.a, e = FEEL[k]; if (!a || !e) return; const zh = '今天我' + a[1] + '了，' + e[1] + '。', py = 'jīntiān wǒ ' + a[2] + ' le, ' + e[2] + '.', vi = 'Hôm nay tôi ' + a[3] + ', ' + e[3] + '.';
    f.diary2 = (f.diary2 || []).filter(x => x.d !== f.day); f.diary2.unshift({ d: f.day, zh, py, vi }); if (f.diary2.length > 60) f.diary2.length = 60; f.jn = f.day; xp(2); H.save(); snd('done'); say(zh);
    modal('<h3>📝 <span class="zh">我的日记</span> <span class="py">wǒ de rìjì</span></h3><div class="fw-diary"><span class="zh">' + zh + '</span><br><span class="py">' + py + '</span><br><small>' + vi + '</small></div><p class="py">晚安 wǎn\'ān · Chúc ngủ ngon</p><div class="fw-row"><button class="fw-btn" data-k="sleep">😴 睡觉 shuìjiào · Ngủ</button><button class="fw-btn alt" data-k="x">Chưa ngủ</button></div>'); }
  function myDiary() { const a = F().diary2 || []; modal('<h3>📝 <span class="zh">我的日记</span> <span class="py">wǒ de rìjì</span> · Nhật ký của tôi (' + a.length + ')</h3>' + (a.length ? '<div class="fw-list">' + a.map(x => '<div><button class="fw-say" data-k="sayw" data-hz="' + esc(x.zh) + '" aria-label="Nghe">🔊</button> <b>Ngày ' + x.d + '</b> · <span class="zh">' + esc(x.zh) + '</span> <span class="py">' + esc(x.py) + '</span><br><small>' + esc(x.vi) + '</small></div>').join('') + '</div>' : '<p>Chưa có trang nào. Tối lên giường, chọn 📝 viết nhật ký trước khi ngủ.</p>') + '<button class="fw-btn alt" data-k="x">Đóng</button>'); }
  /* ===== cảm giác tay (21/12 vibe đợt 3): bước chân, nảy, rung, vòng tròn mở cảnh ===== */
  let stepS = 0, IRIS = 0; const CROPB = {};
  function slotBump(i) { const b = i >= 0 && el && el.querySelector('.fw-bar .sl[data-i="' + i + '"]'); if (!b) return; b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  function buzz(p) { try { const f = F(); if (vol().s && navigator.vibrate) navigator.vibrate(p); } catch (e) { } }
  function stepNoise(t, dur, type, fq, q, vol, echo) { const c = ASND.c, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = ASND.W; fl.type = type; fl.frequency.value = fq; if (q) fl.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .004); g.gain.exponentialRampToValueAtTime(.0005, t + dur); s.connect(fl); fl.connect(g); g.connect(ASND.st); if (echo) g.connect(ASND.echo); s.start(t, Math.random() * 2.5, dur + .03); }
  function stepSnd(dt) { if (!P.moving || !ASND || !ASND.mo || CUT || !vol().s) { stepS = Math.min(stepS, .05); return; } stepS -= dt; if (stepS > 0) return; stepS = .29; const m = M(), c = ASND.c, t = c.currentTime + .01, R = Math.random();
    const gt = m.home ? 'wood' : m.cave ? 'stone' : (() => { const g0 = tileAt(m, Math.floor(P.x), Math.floor(P.y)); return g0 === 'b' ? 'wood' : XMAS ? 'snow' : g0 === 'p' ? 'dirt' : 'grass'; })();
    if (gt === 'grass') stepNoise(t, .06, 'bandpass', 900 + R * 300, .8, .55);
    else if (gt === 'dirt') stepNoise(t, .045, 'bandpass', 1500 + R * 300, .9, .5);
    else if (gt === 'snow') { stepNoise(t, .05, 'bandpass', 3000 + R * 500, 1.2, .45); stepNoise(t + .025, .06, 'bandpass', 2400 + R * 400, 1.2, .35); }
    else if (gt === 'stone') stepNoise(t, .03, 'highpass', 2200 + R * 400, 0, .32, true);
    else { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(150 + R * 20, t); o.frequency.exponentialRampToValueAtTime(85, t + .07); g.gain.setValueAtTime(.28, t); g.gain.exponentialRampToValueAtTime(.0005, t + .08); o.connect(g); g.connect(ASND.st); o.start(t); o.stop(t + .1); stepNoise(t, .012, 'highpass', 2500, 0, .07); } }
  /* ===== cây lay, nước lấp lánh, chế độ nhẹ cho máy yếu (21/12 vibe đợt 2) ===== */
  let LITE = false, fpsE = 0, fpsN = 0;
  function swayAt(x, y, now) { const w = F().wx, a = w === 'wind' ? 1.7 : w === 'rain' ? .9 : w === 'fog' ? .3 : .55, v = a * (Math.sin(now / 1300 + x * .7) * .6 + Math.sin(now / 2900 + x * .31 + y) * .4) + (w === 'wind' ? .5 : 0); return Math.round(v * Z) / Z; }
  function drawWater(g, m, now) { if (m.home || m.cave || !m.G || LITE) return; const f = F(), vw = cv.width / Z, vh = cv.height / Z, x0 = Math.max(0, Math.floor(camX / TS)), y0 = Math.max(0, Math.floor(camY / TS)), x1 = Math.min(m.W - 1, Math.ceil((camX + vw) / TS)), y1 = Math.min(m.H - 1, Math.ceil((camY + vh) / TS)), night = f.t >= 1140, wet = f.wx === 'rain' && !XMAS, P1 = 260, ph = Math.floor(now / P1), k = (now % P1) / P1, P2 = 700, ph2 = Math.floor(now / P2), k2 = (now % P2) / P2;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (m.G[y][x] !== 'w') continue;
      let h = Math.imul(x * 73856093 ^ y * 19349663 ^ ph * 83492791, 2654435761) >>> 0; if (h % (night ? 17 : 6) === 0) { const sx = x * TS + 2 + (h >>> 5) % 11, sy = y * TS + 2 + (h >>> 9) % 11; g.globalAlpha = (k < .55 ? 1 : 1 - (k - .55) * 2.2) * (night ? .6 : 1); g.fillStyle = night ? '#dbe8ff' : '#ffffff'; g.fillRect(sx, sy, (h >>> 13) % 2 ? 4 : 3, 1); if ((h >>> 15) % 3 === 0) g.fillRect(sx + 1, sy - 1, 1, 3); }
      if (wet) { h = Math.imul(x * 2246822519 ^ y * 3266489917 ^ ph2 * 668265263, 374761393) >>> 0; if (h % 4 === 0) { g.globalAlpha = (1 - k2) * .9; g.strokeStyle = '#f2f8ff'; g.lineWidth = .8; g.beginPath(); g.ellipse(x * TS + 3 + (h >>> 6) % 10, y * TS + 4 + (h >>> 10) % 9, 1 + k2 * 4, .5 + k2 * 2, 0, 0, 7); g.stroke(); } } }
    g.globalAlpha = 1; }
  /* ===== âm thanh nền tự tạo: mưa, gió, suối/thác, hang, bếp lửa + dế, chim, lửa lách tách, giọt nước (21/12 vibe) ===== */
  let ASND = null, ambT = 0;
  function ambBuf(c, sec, brown) { const n = c.createBuffer(1, Math.floor(c.sampleRate * sec), c.sampleRate), x = n.getChannelData(0); let l = 0; for (let i = 0; i < x.length; i++) { const w = Math.random() * 2 - 1; if (brown) { l = (l + .02 * w) / 1.02; x[i] = l * 3.5; } else x[i] = w; } return n; }
  function ambInit(c) {
    const out = c.createGain(); out.gain.value = 0; out.connect(BUS.bg); const st = c.createGain(); st.gain.value = .6; st.connect(BUS.fx);
    const W = ambBuf(c, 3), B = ambBuf(c, 4, true), L = {};
    const loop = buf => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.start(c.currentTime, Math.random() * (buf.duration - .1)); return s; };
    const filt = (type, fq, q) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = fq; if (q) b.Q.value = q; return b; };
    const gain = v => { const g = c.createGain(); g.gain.value = v; return g; };
    const chain = (...n) => { for (let i = 0; i < n.length - 1; i++) n[i].connect(n[i + 1]); };
    const lfo = (fq, depth, param) => { const o = c.createOscillator(), g = gain(depth); o.frequency.value = fq; o.connect(g); g.connect(param); o.start(); };
    const rLP = filt('lowpass', 2600); L.rain = gain(0); chain(loop(W), filt('highpass', 450), rLP, L.rain, out);
    const wBP = filt('bandpass', 420, 1.1), wAm = gain(.6); L.wind = gain(0); chain(loop(W), wBP, wAm, L.wind, out); lfo(.06, 260, wBP.frequency); lfo(.11, .4, wAm.gain); lfo(.023, .15, wAm.gain);
    L.water = gain(0); chain(loop(B), filt('lowpass', 1300), filt('highpass', 120), L.water, out); chain(loop(W), filt('bandpass', 2400, 1.6), gain(.25), L.water);
    L.cave = gain(0); chain(loop(B), filt('lowpass', 220), L.cave, out);
    L.fire = gain(0); chain(loop(B), filt('lowpass', 520), L.fire, out);
    const echo = c.createDelay(1), fb = gain(.38); echo.delayTime.value = .23; echo.connect(fb); fb.connect(echo); echo.connect(out);
    ASND = { c, out, st, L, rLP, W, echo, nx: { crk: 0, bird: 0, crack: 0, drip: 0 }, lv: {}, mo: 0 };
  }
  function ambChirp(t, f0, f1, dur, vol, pan, echo) { const c = ASND.c, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .15); g.gain.exponentialRampToValueAtTime(.0005, t + dur); o.connect(g); let last = g; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); last = p; } last.connect(ASND.out); if (echo) last.connect(ASND.echo); o.start(t); o.stop(t + dur + .03); }
  function ambPop(t, dur, vol, hp) { const c = ASND.c, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = ASND.W; fl.type = 'highpass'; fl.frequency.value = hp; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0005, t + dur); s.connect(fl); fl.connect(g); g.connect(ASND.out); s.start(t, Math.random() * 2.5, dur + .03); }
  function ambOff() { if (!ASND) return; ASND.mo = 0; ASND.lv = {}; try { ASND.out.gain.setTargetAtTime(0, ASND.c.currentTime, .06); } catch (e) { } if (SIL) SIL.pause(); setTimeout(() => { if (ASND && !ASND.mo && ASND.c.state === 'running') ASND.c.suspend().catch(() => { }); }, 500); }
  function ambTick(dt) {
    gzTick();
    ambT -= dt; if (ambT > 0) return; ambT = .25;
    const f = H && H.S && H.S.farm; if (!f) return;
    const on = !document.hidden && !!el && !el.hidden && LOADED && !CUT && !f._ending;
    if (!ASND) { if (!on || !AC) return; ambInit(AC); }
    const c = ASND.c; if (c.state !== 'running') { if (on) c.resume().catch(() => { }); return; }
    const m = M(), t = f.t, now = c.currentTime, out = !m.home && !m.cave, wet = f.wx === 'rain', snow = wet && XMAS, cold = XMAS || season().i === 3;
    let wd = 99; if (out && m.G) { const px = Math.floor(P.x), py = Math.floor(P.y); for (let y = Math.max(0, py - 7); y <= Math.min(m.H - 1, py + 7); y++) for (let x = Math.max(0, px - 7); x <= Math.min(m.W - 1, px + 7); x++) if (m.G[y][x] === 'w') { const d = Math.hypot(x + .5 - P.x, y + .5 - P.y); if (d < wd) wd = d; } }
    const lv = { rain: wet && !snow ? (out ? .55 : m.home ? .32 : 0) : 0, wind: Math.min(1, (out ? (snow ? .9 : cold ? .5 : m.id === 'shan' ? .55 : .28) + (wet ? .1 : 0) : m.home && cold ? .14 : 0) * (f.wx === 'wind' ? 1.9 : f.wx === 'fog' ? .5 : 1)), water: wd < 7 ? Math.pow(1 - wd / 7, 1.5) * (m.id === 'shan' ? .9 : .5) * (cold ? .7 : 1) : 0, cave: m.cave ? .5 : 0, fire: m.home && (cold || t >= 1140) ? .35 : 0 };
    for (const k in lv) { const v = on ? lv[k] * .5 : 0; if (ASND.lv[k] == null || Math.abs(ASND.lv[k] - v) > .005) { ASND.lv[k] = v; ASND.L[k].gain.setTargetAtTime(v, now, .9); } }
    ASND.rLP.frequency.setTargetAtTime(m.home ? 650 : 2600, now, .3);
    const mo = on ? 1 : 0; if (ASND.mo !== mo) { ASND.mo = mo; ASND.out.gain.setTargetAtTime(mo, now, on ? .8 : .1); }
    if (!on || !vol().n) return;
    const nx = ASND.nx, R = Math.random, T = performance.now() / 1000;
    if (out && t >= 1080 && !wet && !cold && T > nx.crk) { nx.crk = T + .3 + R() * 1.3; const pan = R() * 1.6 - .8, fq = 4300 + R() * 600, n = 3 + (R() * 3 | 0); for (let i = 0; i < n; i++) ambChirp(now + .05 + i * .045, fq, fq * .97, .024, .05, pan); }
    if (out && t >= 330 && t < 660 && !wet && f.wx !== 'fog' && T > nx.bird) { nx.bird = T + (cold ? 7 : 2.5) + R() * 6; const pan = R() * 1.4 - .7, f0 = 2500 + R() * 1800, n = 2 + (R() * 3 | 0), up = R() < .5; for (let i = 0; i < n; i++) ambChirp(now + .05 + i * (.11 + R() * .05), f0 * (1 + i * .04), f0 * (up ? 1.45 : .7), .07 + R() * .06, .045, pan); }
    if (m.home && lv.fire && T > nx.crack) { nx.crack = T + .08 + R() * .5; const k = 1 + (R() * 3 | 0); for (let i = 0; i < k; i++) ambPop(now + R() * .2, .012 + R() * .03, .14 + R() * .16, 1600 + R() * 2000); }
    if (m.cave && T > nx.drip) { nx.drip = T + 1.4 + R() * 3.5; const f0 = 1300 + R() * 700; ambChirp(now + .05, f0, f0 * .38, .09, .13, R() * 1.6 - .8, true); }
  }

  /* ================= icon 16px ================= */
  const ICC = {};
  function outline(c) {
    const x = c.getContext('2d'), w = c.width, h = c.height, d = x.getImageData(0, 0, w, h), s = d.data, o = new Uint8ClampedArray(s);
    for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const p = (y * w + i) * 4; if (s[p + 3] > 40) continue; const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const X = i + a, Y = y + b; return X >= 0 && Y >= 0 && X < w && Y < h && s[(Y * w + X) * 4 + 3] > 120; }); if (nb) { o[p] = 40; o[p + 1] = 26; o[p + 2] = 22; o[p + 3] = 255; } }
    x.putImageData(new ImageData(o, w, h), 0, 0); return c;
  }
  function icon(id) { // trả về canvas 16x16 (có ._url)
    if (ICC[id]) return ICC[id]; const it = IT[id] || {}, c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
    if (it.img && A['i_' + it.img]) x.drawImage(A['i_' + it.img], 0, 0, 16, 16); else { drawIcon(x, it); try { outline(c); } catch (e) { } }
    try { c._url = c.toDataURL(); } catch (e) { c._url = it.img ? BASE + 'i/' + it.img + '.png' : ''; } return (ICC[id] = c);
  }
  function drawIcon(c, it) {
    const p = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(a, b, w, h); }, col = it.col || '#999';
    const ell = (x, y, rx, ry, cl, r) => { c.fillStyle = cl; c.beginPath(); c.ellipse(x, y, rx, ry, r || 0, 0, 7); c.fill(); };
    switch (it.shape || it.id) {
      case 'bun': ell(8, 10, 6, 4.5, col); p(6, 5, 4, 2, '#e6d5b8'); p(7, 4, 2, 1, '#e6d5b8'); p(4, 12, 8, 1, '#e0cfae'); break;
      case 'seed': p(4, 3, 9, 11, '#e8d3a0'); p(4, 3, 9, 2, '#c9ab6a'); p(4, 13, 9, 1, '#b8975a'); ell(8.5, 9, 2.6, 2.6, col); break;
      case 'root': c.fillStyle = col; c.beginPath(); c.moveTo(4, 6); c.lineTo(12, 6); c.lineTo(8, 15); c.closePath(); c.fill(); p(6, 1, 2, 5, '#3fa34d'); p(9, 2, 2, 4, '#2e7d32'); break;
      case 'oval': ell(8, 9, 6, 4.5, col); p(6, 8, 1, 1, 'rgba(0,0,0,.3)'); p(10, 10, 1, 1, 'rgba(0,0,0,.3)'); p(5, 6, 2, 1, 'rgba(255,255,255,.35)'); break;
      case 'leaf': ell(8, 9, 5, 6, col); p(7, 4, 2, 10, 'rgba(255,255,255,.45)'); ell(5, 10, 2, 4, 'rgba(0,0,0,.12)'); break;
      case 'berry': ell(6, 9, 3.5, 3.5, col); ell(10, 10, 3.5, 3.5, col); p(5, 4, 3, 2, '#3fa34d'); p(9, 5, 3, 2, '#3fa34d'); p(5, 8, 1, 1, '#ffe'); p(10, 9, 1, 1, '#ffe'); break;
      case 'round': ell(8, 9, 5.5, 5.5, col); p(7, 2, 2, 3, '#2e7d32'); p(5, 6, 2, 2, 'rgba(255,255,255,.5)'); break;
      case 'long': ell(8, 9, 3, 6.5, col, .6); p(11, 2, 2, 3, '#2e7d32'); p(6, 8, 1, 2, 'rgba(255,255,255,.4)'); break;
      case 'melon': ell(8, 9, 6, 6, col); p(5, 4, 1, 10, '#1b5e20'); p(8, 3, 1, 12, '#1b5e20'); p(11, 4, 1, 10, '#1b5e20'); break;
      case 'corn': ell(8, 8, 3, 6, col); p(3, 9, 3, 6, '#55a630'); p(10, 9, 3, 6, '#55a630'); p(7, 4, 1, 1, '#e0a800'); p(8, 7, 1, 1, '#e0a800'); break;
      case 'mush': p(6, 9, 4, 5, '#f1e4c8'); c.fillStyle = col; c.beginPath(); c.arc(8, 9, 6, Math.PI, 0); c.fill(); p(5, 6, 2, 1, '#fff'); p(9, 5, 2, 1, '#fff'); break;
      case 'flower': p(7, 9, 2, 6, '#3d8f2f'); [[5, 6], [11, 6], [8, 3], [8, 9]].forEach(([x, y]) => ell(x, y, 2.5, 2.5, col)); ell(8, 6, 2, 2, '#ffd23f'); break;
      case 'candy': p(9, 5, 2, 10, '#fff'); p(5, 3, 5, 2, '#fff'); p(4, 4, 2, 3, '#fff'); [6, 9, 12].forEach(y => p(9, y, 2, 1, col)); p(6, 3, 1, 2, col); p(4, 5, 2, 1, col); break;
      case 'cone': ell(8, 9, 4, 6, col); for (let i = 5; i < 15; i += 3) p(5, i, 6, 1, '#5d3a1a'); break;
      case 'spr': p(6, 7, 4, 7, '#7d8a96'); p(7, 7, 1, 7, '#b8c4cf'); p(3, 4, 10, 3, '#2f7fc1'); p(4, 4, 3, 1, '#9ad7ff'); p(2, 1, 1, 2, '#9ad7ff'); p(13, 1, 1, 2, '#9ad7ff'); p(8, 1, 1, 2, '#9ad7ff'); p(5, 14, 6, 1, '#5b6670'); break;
      case 'bag': ell(8, 10, 6, 5, col); p(6, 3, 4, 3, col); p(5, 5, 6, 1, '#ffd23f'); p(7, 8, 2, 4, '#ffd23f'); p(6, 9, 4, 1, '#ffd23f'); break;
      case 'potion': p(6, 2, 4, 3, '#c9a06a'); ell(8, 10, 5, 5, '#dfe9ee'); ell(8, 11, 4, 3.5, col); p(6, 7, 2, 2, 'rgba(255,255,255,.7)'); break;
      case 'egg': ell(8, 9, 4.2, 5.4, col); p(6, 6, 2, 2, '#fff'); ell(9.5, 12, 2, 1, 'rgba(160,120,60,.25)'); break;
      case 'sack': c.fillStyle = col; c.beginPath(); c.moveTo(4, 5); c.lineTo(12, 5); c.lineTo(14, 15); c.lineTo(2, 15); c.closePath(); c.fill(); p(5, 3, 6, 2, '#c9a86a'); p(7, 4, 2, 1, '#8a6a3a'); p(5, 9, 6, 3, '#d8c08a'); break;
      case 'milk': p(5, 4, 6, 11, col); p(5, 2, 6, 2, '#d8e4f0'); p(5, 8, 6, 4, '#4a90d9'); p(7, 9, 2, 2, '#fff'); break;
      case 'bowl': ell(8, 8, 6, 2.2, col); c.fillStyle = '#e8eef4'; c.beginPath(); c.moveTo(2, 8); c.quadraticCurveTo(8, 18, 14, 8); c.closePath(); c.fill(); p(3, 10, 10, 1, '#3d7bd9'); p(6, 4, 1, 3, 'rgba(255,255,255,.7)'); p(9, 3, 1, 3, 'rgba(255,255,255,.7)'); break;
      case 'plate': ell(8, 11, 7, 3.2, '#f4f7fa'); ell(8, 11, 5.5, 2.2, '#d6dee6'); ell(8, 9.5, 4.5, 2.6, col); p(6, 8, 2, 1, 'rgba(255,255,255,.6)'); p(9, 9, 1, 1, '#3fa34d'); break;
      case 'dump': ell(8, 12, 7, 2.6, '#f4f7fa'); [[5, 9], [11, 9], [8, 7]].forEach(([x, y]) => { ell(x, y + 1, 3, 2.2, col); p(x - 2, y, 4, 1, '#e3d6bd'); }); break;
      case 'gem': c.fillStyle = col; c.beginPath(); c.moveTo(8, 1); c.lineTo(14, 7); c.lineTo(8, 15); c.lineTo(2, 7); c.closePath(); c.fill(); p(3, 7, 10, 1, 'rgba(255,255,255,.55)'); p(7, 3, 2, 3, '#fff'); p(9, 8, 2, 5, 'rgba(0,40,90,.3)'); break;
      case 'gfish': ell(7, 9, 5, 3.4, col); c.fillStyle = col; c.beginPath(); c.moveTo(10, 9); c.lineTo(15, 4); c.lineTo(15, 14); c.closePath(); c.fill(); p(4, 8, 1, 1, '#222'); p(5, 7, 4, 1, 'rgba(255,255,255,.55)'); p(7, 5, 3, 1, '#ffd23f'); break;
      default: ell(8, 8, 5, 5, col);
    }
  }
  const CRC = {};
  function cropSpr(id, st) { // cây trồng theo giai đoạn 0..4, canvas 16x20
    const key = id + st; if (CRC[key]) return CRC[key];
    const it = IT[id], c = document.createElement('canvas'); c.width = 16; c.height = 20; const x = c.getContext('2d');
    const p = (a, b, w, h, cl) => { x.fillStyle = cl; x.fillRect(a, b, w, h); }, L1 = '#2f7d32', L2 = '#55a630', L3 = '#8fd14f';
    const tall = it.shape === 'corn' ? 4 : 0;
    if (st === 0) { p(5, 15, 2, 2, '#5a3a1e'); p(9, 14, 2, 2, '#5a3a1e'); p(7, 16, 2, 1, '#5a3a1e'); }
    else if (st === 1) { p(7, 12, 2, 5, L1); p(4, 11, 4, 2, L2); p(9, 10, 4, 2, L3); }
    else if (st === 2) { p(7, 8 - tall, 2, 9 + tall, L1); p(3, 10, 5, 3, L2); p(9, 8, 5, 3, L3); p(4, 6 - tall, 4, 2, L3); p(9, 13, 4, 2, L2); }
    else { p(7, 5 - tall, 2, 12 + tall, L1); p(2, 9, 6, 4, L2); p(9, 7, 6, 4, L2); p(3, 4 - tall, 5, 3, L3); p(9, 2 - tall, 4, 3, L3); p(5, 12, 7, 3, L1); p(4, 7, 3, 2, L3); }
    outline(c);
    if (st === 4) { const ic = icon(id); if (it.shape === 'root' || it.shape === 'oval') x.drawImage(ic, 2, 8, 12, 12); else x.drawImage(ic, 3, 2 - tall, 10, 10); }
    return (CRC[key] = c);
  }
  const cropStage = c => { const d = IT[c.id].days; return c.d >= d ? 4 : c.d === 0 ? 0 : c.d < d * .4 ? 1 : c.d < d * .75 ? 2 : 3; };

  /* ================= bản đồ ================= */
  // nhà: ô trên tấm house.png (sx,sy,w,h), vị trí (x,y), cửa ở cột dx của hàng dưới cùng
  const BLDS = [
    { k: 'home', sx: 0, sy: 0, w: 4, h: 3, x: 7, y: 4, dx: 1, nm: ['家', 'jiā', 'nhà của bà (giờ là của bạn)'] },
    { k: 'wang', sx: 8, sy: 0, w: 4, h: 3, x: 23, y: 3, dx: 1, nm: ['村长', 'cūnzhǎng', 'nhà trưởng thôn'] },
    { k: 'liu', sx: 12, sy: 0, w: 4, h: 3, x: 24, y: 11, dx: 1, nm: ['商店', 'shāngdiàn', 'cửa hàng (hạt giống)'] },
    { k: 'pang', sx: 16, sy: 0, w: 3, h: 3, x: 32, y: 6, dx: 1, nm: ['包子铺', 'bāozipù', 'tiệm bánh bao'] },
    { k: 'zhou', sx: 23, sy: 0, w: 3, h: 3, x: 43, y: 5, dx: 1, nm: ['药店', 'yàodiàn', 'hiệu thuốc'] },
    { k: 'li', sx: 4, sy: 0, w: 4, h: 3, x: 37, y: 3, dx: 1, nm: ['学校', 'xuéxiào', 'trường học'] },
    { k: 'zhang', sx: 19, sy: 0, w: 4, h: 3, x: 45, y: 21, dx: 2, nm: ['铁匠铺', 'tiějiangpù', 'lò rèn'] },
    { k: 'he', sx: 26, sy: 0, w: 3, h: 3, x: 35, y: 21, dx: 1, nm: ['木匠', 'mùjiang', 'xưởng mộc'] },
    { k: 'chen', sx: 29, sy: 0, w: 4, h: 4, x: 52, y: 18, dx: 1, nm: ['茶馆', 'cháguǎn', 'quán trà'] }
  ];
  const FARM = { x0: 3, y0: 10, x1: 21, y1: 24 };
  const LAMPS = [[12, 5], [22, 5], [30, 7], [35, 8], [46, 7], [29, 17], [43, 19], [52, 22], [34, 22], [53, 5]];
  const inFarm = (x, y) => x >= FARM.x0 && x <= FARM.x1 && y >= FARM.y0 && y <= FARM.y1;
  const MAPS = {};
  function mk(id, W, Hh) { const m = { id, W, H: Hh, G: [], sol: new Uint8Array(W * Hh), ent: [], int: {}, deco: [], lights: [] }; for (let y = 0; y < Hh; y++) m.G.push(Array(W).fill('g')); return m; }
  const inB = (m, x, y) => x >= 0 && y >= 0 && x < m.W && y < m.H;
  function buildOut() {
    const m = mk('out', 60, 40), R = rnd(77);
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inB(m, x, y)) m.G[y][x] = c; };
    const solid = (x, y) => { if (inB(m, x, y)) m.sol[y * m.W + x] = 1; };
    rect(7, 7, 25, 8, 'p'); rect(24, 8, 29, 9, 'p'); rect(28, 9, 30, 11, 'p'); // đường từ nhà uốn xuống quảng trường
    for (let y = 9; y <= 19; y++) for (let x = 27; x <= 48; x++) { const a = (x + .5 - 38) / 9.4, b = (y + .5 - 14.2) / 4.7; if (a * a + b * b <= 1) m.G[y][x] = 'p'; } // quảng trường tròn
    rect(45, 10, 48, 11, 'p'); rect(47, 9, 51, 10, 'p'); rect(50, 8, 53, 9, 'p'); rect(52, 7, 55, 8, 'p'); rect(58, 5, 59, 9, 'p'); // đường chéo ra cầu
    rect(41, 18, 42, 24, 'p'); rect(33, 24, 54, 25, 'p'); rect(31, 16, 32, 19, 'p'); // ngõ xuống xóm ven sông, nối vòng sang lối lên núi
    [[24, 6, 24, 6], [25, 14, 28, 14], [33, 9, 33, 9], [38, 6, 38, 9], [44, 8, 44, 10], [53, 22, 53, 23]].forEach(([a, b, c, d]) => rect(a, b, c, d, 'p')); // lối mòn vào cửa
    rect(56, 0, 57, 39, 'w'); rect(56, 7, 57, 8, 'b'); rect(3, 27, 8, 30, 'w'); rect(4, 26, 7, 26, 'w'); rect(5, 31, 9, 31, 'w'); rect(9, 28, 9, 30, 'w');
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.G[y][x] === 'w') solid(x, y);
    BLDS.forEach(b => {
      m.ent.push({ t: 'bld', b, x: b.x, y: b.y, w: b.w, h: b.h, by: b.y + b.h });
      for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { solid(x, y); m.int[K(x, y)] = { a: 'sign', k: b.k }; }
      m.int[K(b.x + b.dx, b.y + b.h - 1)] = { a: 'door', k: b.k };
      m.lights.push([b.x + b.dx + .5, b.y + b.h - .4, 2.6]);
    });
    const obj = (sheet, sx, sy, w, h, x, y, a, extra) => { const e = Object.assign({ t: 'spr', sheet, sx, sy, w, h, x, y, by: y + h }, extra || {}); m.ent.push(e); for (let i = 0; i < w; i++) { solid(x + i, y + h - 1); if (a) m.int[K(x + i, y + h - 1)] = a; } return e; };
    obj('elem', 6, 0, 1, 1, 11, 6, { a: 'bin' });
    obj('elem', 13, 0, 1, 1, 6, 6, { a: 'mail' });
    obj('elem', 0, 2, 1, 1, 31, 10, { a: 'board' });
    obj('elem', 0, 2, 1, 1, 59, 5, { a: 'bus' });
    const st = obj('aband', 12, 6, 4, 6, 36, 11, { a: 'stage' }); for (let y = 13; y <= 16; y++) for (let x = 36; x <= 39; x++) { solid(x, y); m.int[K(x, y)] = { a: 'stage' }; }
    st.by = 17; st.stg = 1;
    LAMPS.forEach(([x, y]) => { obj('elem', 6, 3, 1, 2, x, y); m.lights.push([x + .5, y + .3, 3]); });
    const prop = (sheet, sx, sy, w, h, x, y, k) => { const e = { t: 'spr', sheet, sx, sy, w, h, x, y, by: y + h }; m.ent.push(e); const ry = Math.floor(y + h - .01); for (let i = 0; i < w; i++) { solid(x + i, ry); for (let j = Math.floor(y); j <= ry; j++) if (k) m.int[K(x + i, j)] = { a: 'lbl', k: [].concat(k) }; } return e; };
    prop('elem', 6, 2, 1, 1, 28, 6, 'jing'); prop('elem', 11, 2.5, 5, 1.5, 27, 3.5, 'yifu'); // nhà trưởng thôn: giếng, dây phơi
    prop('house', 17, 13, 1, 1, 26, 15, 'cai'); prop('house', 18, 13, 1, 1, 27, 15, 'shuiguo'); prop('house', 18, 11, 1, 1, 23, 12, 'tong'); prop('house', 16, 15, 1, 1, 23, 13, 'tong'); // tiệm bà Lưu
    prop('house', 29, 10, 2, 1, 35, 6, ['table', 'baozi']); // bàn bánh bao
    prop('house', 21, 12, 1, 1, 42, 7, 'yao'); prop('house', 21, 14, 1, 1, 42, 6, 'yao'); // hiệu thuốc
    for (let x = 46; x <= 49; x++) { m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y: 6, by: 7, fence: 'h' }); solid(x, 6); m.int[K(x, 6)] = { a: 'lbl', k: ['yao'] }; for (const y of [4, 5]) { m.deco.push(['nature', [4, 5, 9, 10, 11][Math.floor(R() * 5)], 10, x, y]); m.int[K(x, y)] = { a: 'lbl', k: ['yao'] }; } } // vườn thuốc có rào
    prop('house', 23, 20, 1, 2, 36, 3.5, 'qizi'); // cờ trường học
    prop('house', 29, 13, 2, 2, 49, 22, 'tie'); prop('house', 29, 15, 1, 1, 44, 23, 'tie'); // lò rèn
    prop('house', 29, 8, 2, 1, 38, 21, ['table', 'mutou']); prop('house', 31, 16, 2, 1, 38, 23, 'mutou'); prop('elem', 0, 3, 2, 2, 38, 19, 'che'); prop('house', 31, 18, 1, 1, 34, 20, 'mutou'); // xưởng mộc
    prop('elem', 14, 0, 1, 1, 50, 20, ['table', 'cup']); prop('elem', 11, 0, 1, 1, 49, 20, 'chair'); prop('elem', 11, 0, 1, 1, 51, 20, 'chair'); // bàn trà ngoài hiên
    prop('elem', 2, 10, 3, 1, 33, 18, 'chair'); prop('elem', 2, 10, 3, 1, 44, 16, 'chair'); prop('elem', 12, 4.4, 1, 1.6, 30, 25, 'grass'); prop('house', 22, 20, 1, 2, 35, 12.5, 'qizi'); prop('house', 23, 20, 1, 2, 41, 12.5, 'qizi'); // ghế dài, rơm, cờ hai bên sân khấu
    if (XMAS) { obj('nature', 2, 0, 2, 2, 43, 11, { a: 'tree' }, { xtree: 1 }); m.int[K(43, 11)] = m.int[K(44, 11)] = { a: 'tree' }; m.lights.push([44, 12, 3.2]); obj('none', 0, 0, 1, 1, 5, 9, { a: 'snowman' }, { snowman: 1 }); }
    // cây
    const free = (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) { if (!inB(m, i, j) || m.G[j][i] !== 'g' || m.sol[j * m.W + i] || inFarm(i, j) || m.int[K(i, j)]) return false; } return true; };
    const green = XMAS ? [[8, 0], [10, 0], [12, 0], [8, 0], [10, 0]] : [[0, 0], [2, 0], [16, 0], [18, 0], [6, 0]];
    const tree = (x, y, big) => {
      if (big) { const s = XMAS ? [8, 2] : [[0, 2], [4, 2], [16, 2], [20, 2]][Math.floor(R() * 4)]; if (!free(x, y, 4, 3)) return; m.ent.push({ t: 'spr', sheet: 'nature', tr: 1, sx: s[0], sy: s[1], w: 4, h: 3, x, y, by: y + 3 }); for (let i = 0; i < 4; i++) solid(x + i, y + 2); for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) m.int[K(x + i, y + j)] = { a: 'treeN' }; return; }
      if (!free(x, y, 2, 2)) return; const s = green[Math.floor(R() * green.length)]; m.ent.push({ t: 'spr', sheet: 'nature', tr: 1, sx: s[0], sy: s[1], w: 2, h: 2, x, y, by: y + 2 }); solid(x, y + 1); solid(x + 1, y + 1); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) m.int[K(x + i, y + j)] = { a: 'treeN' };
    };
    for (let x = 0; x < 58; x += 2) { tree(x, 0); if (R() < .8) tree(x + (R() < .4 ? 1 : 0), 2 + (R() < .3 ? 1 : 0)); }
    for (let y = 4; y < 40; y += 2) { tree(0, y); if (R() < .3) tree(2, y + 1); }
    for (let x = 2; x < 56; x += 2) { const top = 30 + Math.floor(R() * 4); if (R() < .22) tree(x, top - 2, 1); for (let y = top; y < 40; y += 2) tree(x + Math.floor(R() * 2), y + (R() < .25 ? 1 : 0)); } for (let i = 0; i < 90; i++) tree(2 + Math.floor(R() * 54), 31 + Math.floor(R() * 8)); // rừng phía nam mọc so le
    for (let y = 11; y < 40; y += 2) tree(58, y);
    const keep = new Set(); Object.values(NPCS).forEach(n => { for (let j = -2; j <= 1; j++) for (let i = -2; i <= 2; i++) keep.add(K(Math.floor(n.x) + i, Math.floor(n.y) + j)); });
    const kp = (x, y, w) => { for (let j = 0; j <= w; j++) for (let i = 0; i <= w; i++) if (keep.has(K(x + i, y + j))) return true; return false; };
    const GROVE = [[48, 16], [52, 27], [44, 29], [36, 28], [26, 30], [15, 28], [23, 17], [48, 4]]; for (let g = 0; g < 24; g++) { const [cx, cy] = g < GROVE.length ? GROVE[g] : [3 + R() * 52, 12 + R() * 19], n = 4 + Math.floor(R() * 4); for (let i = 0; i < n; i++) { const x = Math.round(cx + (R() * 2 - 1) * 2.6), y = Math.round(cy + (R() * 2 - 1) * 2); if (kp(x, y, 3)) continue; if (R() < .25) tree(x, y, 1); else tree(x, y); } } // lùm cây
    for (let i = 0; i < 26; i++) { const x = 1 + Math.floor(R() * 56), y = 11 + Math.floor(R() * 21); if (!kp(x, y, 2)) tree(x, y); }
    for (let i = 0; i < 70; i++) { const x = 2 + Math.floor(R() * 54), y = 9 + Math.floor(R() * 23), r = R(); if (kp(x, y, 1) || !free(x, y, 1, 1) || (x > 27 && x < 49 && y > 8 && y < 20)) continue; const sp = r < .5 ? (XMAS ? [12, 12] : [10, 9]) : r < .75 ? [18, 9] : r < .9 ? [15, 9] : [4, 8]; m.ent.push({ t: 'spr', sheet: 'nature', sx: sp[0], sy: sp[1], w: 1, h: 1, x, y, by: y + 1 }); solid(x, y); m.int[K(x, y)] = r < .5 ? { a: 'lbl', k: ['grass'] } : r < .9 ? { a: 'lbl', k: ['shitou'] } : { a: 'lbl', k: ['mutou'] }; } // bụi cây, hòn đá, gốc cây
    BLDS.forEach(b => { for (let j = b.y + b.h - 2; j <= b.y + b.h; j++) for (const i of [b.x - 1, b.x + b.w]) if (inB(m, i, j) && m.G[j][i] === 'g' && !m.sol[j * m.W + i] && !m.int[K(i, j)] && !inFarm(i, j) && R() < .6) m.deco.push(['nature', [0, 1, 3, 6][Math.floor(R() * 4)], 11, i, j]); }); // luống hoa cạnh nhà
    // trang trí phẳng
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) {
      if (m.G[y][x] !== 'g' || m.sol[y * m.W + x] || m.sol[(y + 1) * m.W + x] || inFarm(x, y) || m.int[K(x, y)]) continue; const r = R();
      if (r < .06) m.deco.push(['fdetail', Math.floor(R() * 8), XMAS ? 3 : 2, x, y]);
      else if (r < .075 && !XMAS) m.deco.push(['nature', [0, 1, 3, 6][Math.floor(R() * 4)], 11, x, y]);
      else if (r < .09) m.deco.push(['nature', [0, 1, 2, 6][Math.floor(R() * 4)], 10, x, y]);
    }
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if ((m.G[y][x] === 'w') && !m.int[K(x, y)]) m.int[K(x, y)] = { a: 'water' };
    m.int[K(56, 7)] = m.int[K(57, 7)] = m.int[K(56, 8)] = m.int[K(57, 8)] = undefined;
    carveOut(m); carveMeadow(m); carveGate(m);
    { const W = m.W, seen = new Uint8Array(W * m.H), q = [[8, 7]]; seen[7 * W + 8] = 1; while (q.length) { const [x, y] = q.pop(); for (const [u, v] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (inB(m, u, v) && !m.sol[v * W + u] && !seen[v * W + u]) { seen[v * W + u] = 1; q.push([u, v]); } } for (let i = 0; i < seen.length; i++) if (!seen[i]) m.sol[i] = 1; } // ô cỏ bị cây vây kín: chặn luôn để đồ hái không mọc vào chỗ không tới được
    return m;
  }
  function buildHome() {
    const m = mk('home', 10, 8); m.home = 1;
    for (let y = 0; y < 8; y++) for (let x = 0; x < 10; x++) { m.G[y][x] = 'f'; if (y < 2 || x === 0 || x === 9 || y === 7) m.sol[y * 10 + x] = 1; }
    m.sol[7 * 10 + 4] = 0; m.int[K(4, 7)] = { a: 'exit' };
    const obj = (sheet, sx, sy, w, h, x, y, a, solidRows) => { m.ent.push({ t: 'spr', sheet, sx, sy, w, h, x, y, by: y + h }); for (let j = y + h - (solidRows || 1); j < y + h; j++) for (let i = x; i < x + w; i++) { m.sol[j * 10 + i] = 1; if (a) m.int[K(i, j)] = a; } if (a) for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) m.int[K(i, j)] = a; };
    obj('bed', 7, 0, 2, 3, 1, 1, { a: 'bed' }, 2);
    obj('elem', 10, 0, 1, 1, 6, 2, { a: 'diary' });
    obj('elem', 8, 7, 2, 2, 7, 1, { a: 'shelf' }, 1);
    obj('elem', 0, 7, 1, 2, 1, 5, null, 1);
    obj('elem', 12, 0, 1, 1, 4, 1, { a: 'stove' });
    obj('elem', 7, 9, 1, 1, 6, 4, { a: 'lbl', k: ['table', 'cup'] }); obj('elem', 0, 9, 1, 1, 5, 4, { a: 'lbl', k: ['chair'] }); m.ent.push({ t: 'spr', sheet: 'elem', sx: 0, sy: 11, w: 1, h: 1, x: 6, y: 3.45, by: 5.01, small: 1 });
    m.int[K(1, 5)] = m.int[K(1, 6)] = { a: 'lbl', k: ['pot'] };
    m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x: 3, y: .55, by: 1.2, paint: 1 }); m.int[K(3, 1)] = { a: 'paint' };
    m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x: 1, y: 4, by: 5, chest: 1 }); m.sol[4 * 10 + 1] = 1; m.int[K(1, 4)] = { a: 'chest' };
    if (XMAS) m.ent.push({ t: 'spr', sheet: 'nature', sx: 2, sy: 0, w: 2, h: 2, x: 7.3, y: 4.1, by: 6.1, xtree: 1, small: 1 });
    m.lights.push([4.5, 1.8, 3.2], [6.5, 2.6, 2]);
    return m;
  }
  /* ---- 后山 núi sau làng + 山洞 hang đá (20/12) ---- */
  function carveOut(m) { // mở lối từ quảng trường xuống núi
    const x0 = 31, x1 = 32, y0 = 19, y1 = 39, hit = e => e.x <= x1 + 2 && e.x + e.w - 1 >= x0 - 1 && e.y <= y1 && e.y + e.h - 1 >= y0;
    m.ent = m.ent.filter(e => {
      if (e.t !== 'spr' || e.sheet !== 'nature' || e.xtree || !hit(e)) return true;
      for (let j = e.y; j < e.y + e.h; j++) for (let i = e.x; i < e.x + e.w; i++) if (inB(m, i, j)) { m.sol[j * m.W + i] = 0; const it = m.int[K(i, j)]; if (it && it.a === 'treeN') delete m.int[K(i, j)]; }
      return false;
    });
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { m.G[y][x] = 'p'; m.sol[y * m.W + x] = 0; }
    m.deco = m.deco.filter(d => !(d[3] >= x0 - 1 && d[3] <= x1 + 2 && d[4] >= y0 && d[4] <= y1));
    m.ent.push({ t: 'spr', sheet: 'elem', sx: 0, sy: 2, w: 1, h: 1, x: 33, y: 20, by: 21 }); m.sol[20 * m.W + 33] = 1;
    m.int[K(33, 20)] = { a: 'note', t: ['后山', 'hòushān', 'núi sau làng ↓ thác nước, miếu, hang đá'] };
    m.warps = [{ x0, x1, y0: 39, y1: 39, to: 'shan', tx: 22, ty: 30, dir: 'u' }];
  }
  function buildShan() {
    const m = mk('shan', 46, 32), R = rnd(91); m.res = 1; m.entry = [22, 30]; m.wf = []; m.warps = [];
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inB(m, x, y)) m.G[y][x] = c; };
    const solid = (x, y) => { if (inB(m, x, y)) m.sol[y * m.W + x] = 1; };
    rect(21, 0, 23, 5, 'w'); rect(17, 9, 27, 12, 'w'); rect(16, 10, 28, 11, 'w'); rect(18, 13, 26, 13, 'w');
    rect(22, 26, 23, 31, 'p'); rect(21, 21, 22, 26, 'p'); rect(22, 14, 23, 21, 'p'); // lối vào uốn lượn (21/12)
    rect(15, 16, 22, 17, 'p'); rect(10, 15, 16, 16, 'p'); rect(6, 13, 11, 14, 'p'); rect(4, 9, 9, 12, 'p'); rect(14, 9, 15, 15, 'p'); // đường vòng lên miếu
    rect(23, 16, 29, 17, 'p'); rect(29, 15, 35, 16, 'p'); rect(34, 12, 35, 15, 'p'); rect(35, 9, 37, 12, 'p'); rect(29, 9, 30, 15, 'p'); // lên bậc tới hang đá
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (y <= 8 || m.G[y][x] === 'w') solid(x, y);
    for (let x = 0; x < m.W; x++) for (let j = 0; j < 3; j++) m.deco.push(['relief', x === 0 ? 4 : x === m.W - 1 ? 6 : 5, j, x, 6 + j]);
    for (let x = 21; x <= 23; x++) m.wf.push([x, 6, 't'], [x, 7, 'm'], [x, 8, 'm'], [x, 9, 'b']);
    const obj = (sheet, sx, sy, w, h, x, y, a, all) => { const e = { t: 'spr', sheet, sx, sy, w, h, x, y, by: y + h }; m.ent.push(e); for (let i = 0; i < w; i++) { solid(x + i, y + h - 1); if (a) for (let j = all ? 0 : h - 1; j < h; j++) m.int[K(x + i, y + j)] = a; } return e; };
    obj('rdetail', 0, 7, 3, 3, 36, 6); m.sol[8 * m.W + 37] = 0; m.lights.push([37.5, 9, 2.2]);
    m.warps.push({ x0: 37, x1: 37, y0: 8, y1: 8, to: 'dong', tx: 12, ty: 16, dir: 'u' }, { x0: 22, x1: 23, y0: 31, y1: 31, to: 'out', tx: 31, ty: 38, dir: 'u' });
    obj('temple', 1, 12, 2, 3, 6, 9, { a: 'miao' }, 1);
    obj('temple', 0, 13, 1, 2, 4, 10); obj('temple', 0, 13, 1, 2, 9, 10); m.lights.push([4.5, 10.4, 2.6], [9.5, 10.4, 2.6]);
    obj('elem', 0, 2, 1, 1, 24, 29, { a: 'note', t: ['后山', 'hòushān', 'núi sau làng · ↓ về làng'] });
    const ST = { a: 'note', t: ['石头', 'shítou', 'đá'] }; obj('nature', 16, 5, 4, 3, 39, 11, ST, 1); obj('nature', 12, 5, 4, 3, 10, 21, ST, 1);
    obj('nature', 15, 14, 2, 2, 11, 11, ST, 1); obj('nature', 15, 10, 2, 2, 32, 11, ST, 1); obj('nature', 15, 14, 2, 2, 28, 22, ST, 1);
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.G[y][x] === 'w' && y > 8) m.int[K(x, y)] = { a: 'water' };
    // cây trên đỉnh vách (chỉ để nhìn)
    const pine = XMAS ? [[4, 5], [8, 5]] : [[0, 2], [0, 2], [4, 2]];
    for (let row = 0; row < 2; row++) for (let x0 = -1 + row * 2; x0 < m.W; x0 += 4) { const x = x0 + Math.floor(R() * 2) - (row ? 0 : 1); if (x + 3 >= 20 && x <= 24 || R() < .12) continue; const s = pine[Math.floor(R() * pine.length)]; m.ent.push({ t: 'spr', sheet: 'nature', tr: 1, sx: s[0], sy: s[1], w: 4, h: 3, x, y: row * 2 - 1, by: row * 2 + 2 }); }
    // rừng
    const green = XMAS ? [[8, 0], [10, 0], [12, 0]] : [[0, 0], [2, 0], [16, 0], [18, 0], [6, 0]];
    const free = (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (!inB(m, i, j) || m.G[j][i] !== 'g' || m.sol[j * m.W + i] || m.int[K(i, j)]) return false; return true; };
    const tree = (x, y, big) => {
      const w = big ? 4 : 2, h = big ? 3 : 2; if (!free(x, y, w, h)) return; const s = big ? pine[Math.floor(R() * pine.length)] : green[Math.floor(R() * green.length)];
      m.ent.push({ t: 'spr', sheet: 'nature', tr: 1, sx: s[0], sy: s[1], w, h, x, y, by: y + h }); for (let i = 0; i < w; i++) solid(x + i, y + h - 1); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) m.int[K(x + i, y + j)] = { a: 'treeN' };
    };
    for (let y = 9; y < m.H; y += 2) { tree(0, y); tree(2 + (R() < .3 ? 1 : 0), y + 1); tree(m.W - 2, y); tree(m.W - 4 - (R() < .3 ? 1 : 0), y + 1); if (R() < .3) tree(R() < .5 ? 4 : m.W - 6, y); }
    for (let x = 4; x < m.W - 4; x += 2) { const top = 25 + Math.floor(R() * 3); for (let y = top; y < m.H; y += 2) tree(x + Math.floor(R() * 2), y + (R() < .25 ? 1 : 0)); } for (let i = 0; i < 50; i++) tree(4 + Math.floor(R() * 38), 24 + Math.floor(R() * 7)); // rừng so le
    for (let i = 0; i < 70; i++) { const x = 4 + Math.floor(R() * 38), y = 18 + Math.floor(R() * 8); if (R() < .35) tree(x, y, 1); else tree(x, y); }
    for (let i = 0; i < 30; i++) { const x = 10 + Math.floor(R() * 30), y = 9 + Math.floor(R() * 7); if (Math.abs(x - 22) > 7) tree(x, y); }
    for (let y = 9; y < m.H; y++) for (let x = 0; x < m.W; x++) {
      if (m.G[y][x] !== 'g' || m.sol[y * m.W + x] || m.int[K(x, y)]) continue; const r = R();
      if (r < .08) m.deco.push(['fdetail', Math.floor(R() * 8), XMAS ? 3 : 2, x, y]); else if (r < .1 && !XMAS) m.deco.push(['nature', [0, 1, 3, 6][Math.floor(R() * 4)], 11, x, y]); else if (r < .12) m.deco.push(['nature', [0, 1, 2, 6][Math.floor(R() * 4)], 10, x, y]);
    }
    shanExtra(m);
    { const W = m.W, seen = new Uint8Array(W * m.H), q = [[22, 30]]; seen[30 * W + 22] = 1; while (q.length) { const [x, y] = q.pop(); for (const [u, v] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (inB(m, u, v) && !m.sol[v * W + u] && !seen[v * W + u]) { seen[v * W + u] = 1; q.push([u, v]); } } for (let i = 0; i < seen.length; i++) if (!seen[i] && !m.sol[i]) m.sol[i] = 1; }
    return m;
  }
  function buildDong() {
    const m = mk('dong', 26, 18), R = rnd(23); m.res = 1; m.entry = [12, 16]; m.cave = 1;
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) m.G[y][x] = 'r';
    for (let y = 2; y < 16; y++) for (let x = 1; x < 25; x++) { const d = ((x + .5 - 13) / 10.5) ** 2 + ((y + .5 - 8.5) / 5.6) ** 2; if (d < 1 - R() * .14) m.G[y][x] = 'c'; }
    for (let y = 5; y < 9; y++) for (let x = 1; x < 5; x++) m.G[y][x] = 'c';
    for (let y = 9; y < 13; y++) for (let x = 21; x < 25; x++) m.G[y][x] = 'c';
    for (let y = 4; y < 18; y++) for (let x = 12; x < 14; x++) m.G[y][x] = 'k';
    for (let y = 8; y < 10; y++) for (let x = 3; x < 24; x++) m.G[y][x] = 'k';
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.G[y][x] === 'r') m.sol[y * m.W + x] = 1;
    const top = x => { for (let y = 1; y < m.H; y++) if (m.G[y][x] !== 'r') return y - 1; return -1; };
    [5, 9, 17, 21].forEach(x => { const y = top(x); if (y < 0) return; m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y, by: y + 1, torch: 1 }); m.lights.push([x + .5, y + .5, 3.2]); });
    [[11, 15], [14, 15]].forEach(([x, y]) => { m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y, by: y + 1, torch: 1 }); m.lights.push([x + .5, y + .5, 2.6]); });
    Object.keys(INS).forEach((ch, i) => { const x = [3, 7, 11, 15, 19][i], y = top(x); if (y < 0) return; m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y, by: y + 1, ins: ch }); m.int[K(x, y)] = { a: 'ins', ch }; });
    m.warps = [{ x0: 12, x1: 13, y0: 17, y1: 17, to: 'shan', tx: 37, ty: 9, dir: 'd' }];
    return m;
  }
  const INS = { '山': ['shān', 'núi', 'Ba đỉnh nhô lên: chữ 山 vẽ đúng hình dãy núi.'], '水': ['shuǐ', 'nước', 'Nét giữa là dòng nước chảy, hai bên là nước bắn ra.'], '火': ['huǒ', 'lửa', 'Một ngọn lửa bốc lên, hai tia lửa bắn sang hai bên.'], '木': ['mù', 'cây, gỗ', 'Thân cây đứng thẳng, một cành ngang, rễ toả xuống đất.'], '日': ['rì', 'mặt trời, ngày', 'Người xưa vẽ mặt trời là vòng tròn có chấm giữa, lâu dần thành ô vuông.'] };
  function warp(w) {
    const f = F(); FADE = 1; IRIS = 1; snd('open'); FISH = null; P.m = w.to; P.x = w.tx + .5; P.y = w.ty + .7; P.dir = w.dir || 'd'; P.path = null; P.run = null; QUEUE = []; f.pos = { m: P.m, x: P.x, y: P.y };
    if (w.to === 'shan' && !f.q.shan) { f.q.shan = 1; see('后山', 'hòushān', 'núi sau làng'); see('山', 'shān', 'núi'); setTimeout(() => toast('⛰️ 后山 hòushān · núi sau làng: hồ dưới thác có 金鱼 cá vàng, ⛩️ miếu thần núi rút quẻ mỗi ngày, hang đá ở phía đông. Đá, gỗ, đồ hái mọc lại mỗi sáng', 7000), 500); }
    if (w.to === 'dong' && !f.q.dong) { f.q.dong = 1; see('山洞', 'shāndòng', 'hang núi'); setTimeout(() => toast('🕯️ 山洞 shāndòng · hang núi: cầm cuốc chim đập đá lấy 石头 và 💎 水晶. Trên vách có 5 chữ khắc cổ, tìm đủ có thưởng', 7000), 500); }
    if (w.to === 'yuan' && !f.q.yuan) setTimeout(gdIntro, 900); if (w.to === 'zhen') setTimeout(zHello, 500);
    H.save();
  }
  function mres(m) {
    const f = F(); f.mp = f.mp || {}; let r = f.mp[m.id]; if (r && r.d === f.day) return r;
    r = f.mp[m.id] = { d: f.day, obj: {}, fg: {} }; const R = rnd(hn(m.id + f.day)), se = season().i, pool = Object.values(IT).filter(x => x.fg && x.seasons.includes(se)).map(x => x.id);
    if (!m.reach) { m.reach = new Set(); const q = [m.entry.slice()]; m.reach.add(K(m.entry[0], m.entry[1])); while (q.length) { const [x, y] = q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b, k = K(X, Y); if (inB(m, X, Y) && !m.sol[Y * m.W + X] && !m.reach.has(k)) { m.reach.add(k); q.push([X, Y]); } } } }
    const spots = []; for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.G[y][x] === (m.cave ? 'c' : 'g') && !m.sol[y * m.W + x] && !m.int[K(x, y)] && m.reach.has(K(x, y))) spots.push([x, y]);
    const pick = () => spots.length ? spots.splice(Math.floor(R() * spots.length), 1)[0] : null;
    (m.cave ? [['stone', 13], ['gem', 2 + (R() < .4 ? 1 : 0)]] : [['stone', 7], ['twig', 7]]).forEach(([t, n]) => { for (let i = 0; i < n; i++) { const p = pick(); if (p) r.obj[K(p[0], p[1])] = t; } });
    if (!m.cave && pool.length) for (let i = 0; i < 7; i++) { const p = pick(); if (p) r.fg[K(p[0], p[1])] = pool[Math.floor(R() * pool.length)]; }
    return r;
  }
  function drawWf(g, m, now) { const a = Math.floor(now / 110) % 5, b = Math.floor(now / 140) % 3; m.wf.forEach(([x, y, p]) => { const s = A[p === 't' ? 'wft' : p === 'm' ? 'wfm' : 'wfb']; if (s) g.drawImage(s, (p === 'b' ? (b + x) % 3 : (a + x * 2) % 5) * TS, 0, TS, TS, x * TS, y * TS, TS, TS); }); }
  function drawFgM(g, fg, now) { for (const k in fg) { const [x, y] = k.split(',').map(Number), ic = icon(fg[k]); g.drawImage(ic, x * TS + 2, y * TS + 2 + Math.sin(now / 400 + x) * 1, 12, 12); if (Math.floor(now / 300 + x) % 6 === 0) { g.fillStyle = '#fff'; g.fillRect(x * TS + 12, y * TS + 2, 2, 2); } } }
  function fishLine(g, now) { const w = Math.sin(now / 300), bx = FISH.tx * TS + 8, by = FISH.ty * TS + 9 + (FISH.ph === 'bite' ? Math.sin(now / 40) * 2 : w); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = .5; g.beginPath(); g.moveTo(P.x * TS + (P.dir === 'l' ? -8 : 8), P.y * TS - 18); g.lineTo(bx, by); g.stroke(); g.fillStyle = '#fff'; g.fillRect(bx - 1.5, by - 1.5, 3, 3); g.fillStyle = '#e53935'; g.fillRect(bx - 1.5, by - 1.5, 3, 1.5); }
  function caveDark(g) {
    const W = cv.width, Hh = cv.height, sx = (P.x * TS - camX) * Z, sy = ((P.y - .6) * TS - camY) * Z, gr = g.createRadialGradient(sx, sy, 1.4 * TS * Z, sx, sy, 6 * TS * Z);
    gr.addColorStop(0, 'rgba(10,6,14,.08)'); gr.addColorStop(1, 'rgba(10,6,14,.86)'); g.fillStyle = gr; g.fillRect(0, 0, W, Hh);
    g.globalCompositeOperation = 'lighter'; const fl = .3 + Math.sin(performance.now() / 120) * .04;
    M().lights.forEach(([lx, ly, r]) => { const x = (lx * TS - camX) * Z, y = (ly * TS - camY) * Z, R2 = r * TS * Z; if (x < -R2 || y < -R2 || x > W + R2 || y > Hh + R2) return; const q = g.createRadialGradient(x, y, 0, x, y, R2); q.addColorStop(0, `rgba(255,160,60,${fl})`); q.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = q; g.fillRect(x - R2, y - R2, R2 * 2, R2 * 2); });
    g.globalCompositeOperation = 'source-over';
  }
  const QIAN = [
    ['今天天气很好。', 'jīntiān tiānqì hěn hǎo', 'Hôm nay trời rất đẹp.', 'en'],
    ['多喝水，多睡觉。', 'duō hē shuǐ, duō shuìjiào', 'Uống nhiều nước, ngủ cho đủ.', 'en'],
    ['学习汉语很有意思。', 'xuéxí Hànyǔ hěn yǒu yìsi', 'Học tiếng Hán rất thú vị.', 'en'],
    ['今天去钓鱼吧！', 'jīntiān qù diàoyú ba', 'Hôm nay đi câu cá đi!', 'fish'],
    ['水里有大鱼。', 'shuǐ lǐ yǒu dà yú', 'Dưới nước có cá to.', 'fish'],
    ['你会有很多朋友。', 'nǐ huì yǒu hěn duō péngyou', 'Bạn sẽ có rất nhiều bạn.', 'fr'],
    ['大家都喜欢你。', 'dàjiā dōu xǐhuan nǐ', 'Mọi người đều quý bạn.', 'fr'],
    ['家里人都很好。', 'jiā lǐ rén dōu hěn hǎo', 'Người nhà đều khoẻ cả.', 'fr'],
    ['有钱了！', 'yǒu qián le', 'Có tiền rồi!', 'gold'],
    ['明天也是好天。', 'míngtiān yě shì hǎo tiān', 'Ngày mai cũng là ngày đẹp.', 'gold'],
    ['山里有好东西。', 'shān lǐ yǒu hǎo dōngxi', 'Trong núi có đồ tốt.', 'gem'],
    ['去山洞看看吧。', 'qù shāndòng kànkan ba', 'Vào hang núi xem thử đi.', 'gem']
  ];
  function qian() {
    const f = F(), who = '⛩️ 山神庙 shānshénmiào · miếu thần núi';
    if (f.qian && f.qian.d === f.day) { const q = QIAN[f.qian.i]; return dialog(null, [ln(q[0], q[1], q[2], { who: '🎋 签 qiān · quẻ hôm nay', icon: '🎋', note: 'Mỗi ngày chỉ rút một quẻ. Mai lên lại nhé!' })]); }
    const i = hn('qian' + f.day) % QIAN.length, q = QIAN[i], grade = ['上上签 shàngshàng qiān · quẻ rất tốt', '上签 shàngqiān · quẻ tốt', '中签 zhōngqiān · quẻ vừa'][hn('qg' + f.day) % 3]; let note = '';
    if (q[3] === 'en') { f.en = Math.max(f.en, Math.min(EN_MAX, f.en + 25)); note = '⚡ +25 thể lực'; }
    else if (q[3] === 'fish') { f.qf = f.day; note = '🎣 Hôm nay cá cắn câu nhanh gấp đôi, hồ dưới thác dễ ra 金鱼 hơn'; }
    else if (q[3] === 'fr') { Object.keys(NPCS).forEach(k => fr(k, 5)); note = '❤️ +5 với cả làng'; }
    else if (q[3] === 'gold') { const g2 = 30 + hn('qm' + f.day) % 5 * 10; f.gold += g2; note = `💰 +${g2}元`; }
    else { const r = mres(MAPS.dong); let n = 0; for (const k in r.obj) if (n < 2 && r.obj[k] === 'stone') { r.obj[k] = 'gem'; n++; } note = '💎 Hôm nay trong hang có thêm 2 viên 水晶'; }
    f.qian = { d: f.day, i }; snd('pick'); dProg('qian'); H.save();
    const first = !f.q.miao; f.q.miao = 1; see('签', 'qiān', 'quẻ (thẻ xăm)');
    return dialog(null, [first && ln('山神庙', 'shānshénmiào', 'Miếu thần núi', { who, icon: '⛩️', note: 'Ngày xưa bà hay lên đây thắp hương cầu cho cả nhà. Mỗi ngày bạn được rút một quẻ 签 qiān.' }), ln('上香。', 'shàng xiāng', 'Thắp một nén hương, lắc ống quẻ…', { who, icon: '⛩️' }), ln(q[0], q[1], q[2], { who: '🎋 ' + grade, icon: '🎋', note })]).then(() => { toast(note, 4500); bar(); });
  }
  function insTap(ch) {
    const f = F(); f.ins = f.ins || {}; const o = INS[ch]; if (!o) return; const fresh = !f.ins[ch]; f.ins[ch] = 1; see(ch, o[0], o[1]); { const pp = PICTO.find(p => p[0] === ch); if (pp) pictoGive(pp); }
    const n = Object.keys(INS).filter(c => f.ins[c]).length; H.save();
    return dialog(null, [ln(ch, o[0], o[1], { who: '🪨 石刻 shíkè · chữ khắc trên vách', icon: '🪨', note: o[2] + (fresh ? ` · Đã tìm ${n}/5 chữ` : '') })]).then(() => {
      if (n === 5 && !f.q.ins5) { f.q.ins5 = 1; f.gold += 300; add('shuijing', 2); see('象形字', 'xiàngxíngzì', 'chữ tượng hình'); snd('lvl'); confetti(); toast('🎉 Tìm đủ 5 chữ cổ! Chúng là 象形字 xiàngxíngzì · chữ tượng hình · +300元 · 💎 水晶 ×2', 6500); H.save(); }
    });
  }
  const M = () => MAPS[P.m] || MAPS.out;
  const tileAt = (m, x, y) => (m.G[y] && m.G[y][x]) || 'x';
  function walk(m, x, y, ignoreNpc) {
    if (!inB(m, x, y) || m.sol[y * m.W + x]) return false;
    if (m.id === 'out') { const f = F(); if (f.obj[K(x, y)]) return false; if (!ignoreNpc && npcOn(x, y)) return false; }
    else if (m.res) { const f = F(), r = f.mp && f.mp[m.id]; if (r && r.d === f.day && r.obj[K(x, y)]) return false; }
    return true;
  }
  /* ---- vẽ nền (cache) ---- */
  function autoT(same, x, y, bx, by) {
    const n = same(x, y - 1), s = same(x, y + 1), w = same(x - 1, y), e = same(x + 1, y);
    if (!n && !s) { if (!w && !e) return [bx + 3, by + 3]; if (!w) return [bx, by + 3]; if (!e) return [bx + 2, by + 3]; return [bx + 1, by + 3]; }
    if (!w && !e) { if (!n) return [bx + 3, by]; if (!s) return [bx + 3, by + 2]; return [bx + 3, by + 1]; }
    const col = !w ? 0 : !e ? 2 : 1, row = !n ? 0 : !s ? 2 : 1;
    if (col === 1 && row === 1) { if (!same(x + 1, y + 1)) return [bx + 5, by + 1]; if (!same(x - 1, y + 1)) return [bx + 6, by + 1]; if (!same(x + 1, y - 1)) return [bx + 5, by + 2]; if (!same(x - 1, y - 1)) return [bx + 6, by + 2]; }
    return [bx + col, by + row];
  }
  function paintGround(m) {
    const c = document.createElement('canvas'); c.width = m.W * TS; c.height = m.H * TS; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    const t = (sheet, sx, sy, dx, dy) => A[sheet] && x.drawImage(A[sheet], sx * TS, sy * TS, TS, TS, dx * TS, dy * TS, TS, TS);
    if (m.home) {
      for (let y = 0; y < m.H; y++) for (let i = 0; i < m.W; i++) {
        if (y >= 2 && y < 7 && i > 0 && i < 9) t('water', 4 + (i % 4), 13, i, y);
        else { x.fillStyle = y < 2 ? '#b77a45' : '#3a2416'; x.fillRect(i * TS, y * TS, TS, TS); if (y < 2 && i > 0 && i < 9) { x.fillStyle = '#9c6335'; x.fillRect(i * TS, y * TS + (y ? 12 : 4), TS, 2); x.fillStyle = '#d39a62'; x.fillRect(i * TS, y * TS, TS, 1); } }
      }
      t('house', 0, 3, 3, 0); t('house', 3, 3, 5, 0); // cửa sổ
      x.fillStyle = '#7a3b2a'; x.fillRect(4 * TS - 4, 7 * TS - 2, TS + 8, 4); x.fillStyle = '#c0392b'; x.fillRect(3 * TS + 6, 5 * TS + 4, 3 * TS - 12, 2 * TS - 6); x.fillStyle = '#e8b04a'; x.fillRect(3 * TS + 9, 5 * TS + 7, 3 * TS - 18, 2 * TS - 12); x.fillStyle = '#c0392b'; x.fillRect(3 * TS + 11, 5 * TS + 9, 3 * TS - 22, 2 * TS - 16);
      return (m.cache = c);
    }
    if (m.cave) {
      const R = rnd(13), isF = (i, j) => inB(m, i, j) && m.G[j][i] !== 'r';
      for (let y = 0; y < m.H; y++) for (let i = 0; i < m.W; i++) {
        const X = i * TS, Y = y * TS;
        if (isF(i, y)) { x.fillStyle = m.G[y][i] === 'k' ? '#66503f' : '#5a4638'; x.fillRect(X, Y, TS, TS); for (let n = 0; n < 5; n++) { x.fillStyle = R() < .5 ? '#725a48' : '#4a3a2e'; x.fillRect(X + Math.floor(R() * 14), Y + Math.floor(R() * 14), 2, 1 + Math.floor(R() * 2)); } if (!isF(i, y - 1)) { x.fillStyle = 'rgba(0,0,0,.4)'; x.fillRect(X, Y, TS, 3); } }
        else if (isF(i, y + 1)) { x.fillStyle = '#4b3b30'; x.fillRect(X, Y, TS, TS); x.fillStyle = '#5e4b3e'; for (let n = 0; n < 3; n++) x.fillRect(X + Math.floor(R() * 9), Y + 2 + n * 4, 4 + Math.floor(R() * 5), 2); x.fillStyle = '#2b211b'; x.fillRect(X, Y + TS - 2, TS, 2); x.fillStyle = '#6e5848'; x.fillRect(X, Y, TS, 1); }
        else { x.fillStyle = '#1d1612'; x.fillRect(X, Y, TS, TS); if (R() < .3) { x.fillStyle = '#29201a'; x.fillRect(X + Math.floor(R() * 12), Y + Math.floor(R() * 12), 3, 2); } }
      }
      return (m.cache = c);
    }
    const GB = XMAS ? [0, 19] : [0, 12], PB = XMAS ? [0, 14] : [0, 7];
    const isP = (i, j) => !inB(m, i, j) || ['p', 'b'].includes(tileAt(m, i, j)), isW = (i, j) => inB(m, i, j) && ['w', 'b'].includes(tileAt(m, i, j));
    const R = rnd(5);
    for (let y = 0; y < m.H; y++) for (let i = 0; i < m.W; i++) {
      const g0 = tileAt(m, i, y); const r = R();
      t('floor', GB[0] + (r < .12 ? 1 + Math.floor(R() * 4) : 0), GB[1], i, y);
      if (g0 === 'p') { const [sx, sy] = autoT((a, b) => inB(m, a, b) ? isP(a, b) : true, i, y, PB[0], PB[1]); t('floor', sx, sy, i, y); }
      if (g0 === 'w' || g0 === 'b') { const [sx, sy] = autoT((a, b) => inB(m, a, b) ? isW(a, b) : true, i, y, XMAS ? 13 : 0, XMAS ? 0 : 6); t('water', sx, sy, i, y); }
      if (g0 === 'b') { t('water', 5, 13, i, y); x.fillStyle = 'rgba(60,30,10,.5)'; if (!isW(i, y - 1) || tileAt(m, i, y - 1) !== 'b') x.fillRect(i * TS, y * TS, TS, 2); if (tileAt(m, i, y + 1) !== 'b') x.fillRect(i * TS, y * TS + 14, TS, 2); }
    }
    m.deco.forEach(([s, sx, sy, dx, dy]) => t(s, sx, sy, dx, dy));
    m.cache = c; if (m.id === 'zhen') paintZhen(m); return c;
  }

  /* ================= nhân vật ================= */
  const P = { m: 'out', x: 58.5, y: 8.7, dir: 'l', walk: 0, moving: false, path: null, sw: 0, swId: null, speed: 4.6 };
  const NPC = {}, CRE = [], FX = [], FLOATS = [];
  FLOATS.push = function (...a) { a.forEach(o => { if (o && o.t != null && !o.p1) { o.p1 = 1; o.t = pyStr(o.t); if (o.s) o.s = pyStr(o.s); let y = o.y; for (let i = this.length - 1; i >= 0; i--) { const q = this[i]; if (Math.abs(q.x - o.x) < 5 && q.y > y - 1.2 && q.y < y + 1.2) { q.y = y - 1.2; y = q.y; } } } }); return Array.prototype.push.apply(this, a); }; // chữ bay có pinyin ngay khi tạo
  let LOCK = 0, FISH = null, FADE = 0, MARK = null, QUEUE = [];
  function initNpc() { Object.entries(NPCS).forEach(([k, n]) => { NPC[k] = { k, x: n.x, y: n.y, hx: n.x, hy: n.y, dir: 'd', walk: 0, path: null, speed: 1.6, wt: 2 + Math.random() * 4, wander: n.wander || 1 }; }); }
  const away = k => { const f = F(); if (k && NPC[k] && NPC[k].script) return false; if (f.t >= 1260) return true; if (k === 'li' && f.t >= 1080 && f.t < 1260) return true; return false; };
  function npcOn(x, y) { if (P.m !== 'out') return null; for (const k in NPC) { const n = NPC[k]; if (away(k)) continue; if (Math.floor(n.x) === x && Math.floor(n.y) === y) return k; } return null; }
  function npcNear(x, y) { if (P.m !== 'out') return null; let best = null, bd = .95; for (const k in NPC) { if (away(k)) continue; const n = NPC[k], d = Math.hypot(n.x - (x + .5), n.y - .5 - (y + .5)); if (d < bd) { bd = d; best = k; } } return best; }
  function initCre() {
    CRE.length = 0; for (let i = 0; i < 3; i++) CRE.push({ t: 'hen', x: 13 + i * 1.5, y: 5.6, vx: 0, vy: 0, wt: 0, f: 0, dir: 1 });
    CRE.push({ t: 'cat', x: 6.5, y: 7.6, vx: 0, vy: 0, wt: 0, f: 0, dir: 1, sit: 1 }); try { addHen(); } catch (e) { }
    creInit();
    for (let i = 0; i < 6; i++) CRE.push({ t: 'bf', x: 5 + Math.random() * 45, y: 10 + Math.random() * 20, a: Math.random() * 7, col: ['#fff', '#ffd23f', '#ff9ec7', '#9ad7ff'][i % 4] });
  }

  /* ---- tìm đường BFS ---- */
  function bfs(m, sx, sy, goals, ignoreNpc) {
    const W = m.W, key = (x, y) => y * W + x, G = new Set(goals.map(([x, y]) => key(x, y)));
    if (G.has(key(sx, sy))) return [];
    const prev = new Int32Array(W * m.H).fill(-2); prev[key(sx, sy)] = -1; const q = [key(sx, sy)];
    for (let qi = 0; qi < q.length; qi++) {
      const c = q[qi], cx = c % W, cy = (c - cx) / W;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx, ny = cy + dy; if (!inB(m, nx, ny)) continue; const nk = key(nx, ny); if (prev[nk] !== -2) continue;
        if (!walk(m, nx, ny, ignoreNpc) && !G.has(nk)) continue; prev[nk] = c;
        if (G.has(nk)) { const out = []; let p = nk; while (p !== -1 && p !== key(sx, sy)) { out.unshift([p % W, Math.floor(p / W)]); p = prev[p]; } return out; }
        q.push(nk);
      }
    }
    return null;
  }
  const near8 = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => [x + a, y + b]);
  function goTo(ent, tx, ty, adj, ignoreNpc) { // trả về true nếu có đường
    const m = M(), sx = Math.floor(ent.x), sy = Math.floor(ent.y - .1);
    const goals = adj ? near8(tx, ty).filter(([a, b]) => walk(m, a, b, true) || (a === sx && b === sy)) : [[tx, ty]];
    if (!goals.length) return false;
    const p = bfs(m, sx, sy, goals, ignoreNpc); if (!p) return false; ent.path = p.map(([a, b]) => [a + .5, b + .7]); return true;
  }
  function stepPath(ent, dt, sp) {
    if (!ent.path || !ent.path.length) { ent.path = null; return false; }
    const [tx, ty] = ent.path[0], dx = tx - ent.x, dy = ty - ent.y, d = Math.hypot(dx, dy), v = sp * dt;
    if (d <= v) { ent.x = tx; ent.y = ty; ent.path.shift(); if (!ent.path.length) ent.path = null; }
    else { ent.x += dx / d * v; ent.y += dy / d * v; }
    ent.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); ent.walk += dt; return true;
  }
  const moveEnt = (ent, tx, ty, sp) => new Promise(res => { if (!goTo(ent, tx, ty, false, true)) { ent.x = tx + .5; ent.y = ty + .7; return res(); } ent.sp = sp; ent.onArrive = res; });

  /* ================= túi đồ ================= */
  const held = () => { const f = F(); return f.inv[f.sel]; };
  const heldIt = () => { const h = held(); return h && IT[h.id]; };
  function add(id, n) {
    const f = F(); const s = !IT[id].tool && f.inv.find(x => x && x.id === id);
    if (s) s.n += n; else { const i = f.inv.findIndex(x => !x); if (i < 0) { toast('🎒 Túi đầy! Bỏ bớt vào thùng bán 📦'); return false; } f.inv[i] = { id, n }; }
    seeIt(id); bar(); slotBump(f.inv.findIndex(x => x && x.id === id)); return true;
  }
  function take(i, n) { const f = F(), s = f.inv[i]; if (!s) return; s.n -= n; if (s.n <= 0) f.inv[i] = null; bar(); }
  function selTool(id) { const f = F(), i = f.inv.findIndex(x => x && x.id === id); if (i >= 0 && f.sel !== i) { f.sel = i; bar(); } return i >= 0; }
  function bar() {
    if (!el) return; const f = F(), b = el.querySelector('.fw-bar');
    b.innerHTML = f.inv.map((s, i) => `<button class="sl${i === f.sel ? ' on' : ''}" data-k="slot" data-i="${i}">${s ? `<img src="${icon(s.id)._url}" alt="">${s.n > 1 ? `<b>${s.n}</b>` : ''}${s.id === 'shuihu' ? `<i style="width:${f.can / CANM() * 100}%"></i>` : ''}` : ''}</button>`).join('');
  }
  function nameTag(id, quiet) {
    const it = IT[id], t = el && el.querySelector('.fw-name'); if (!it || !t) return;
    t.innerHTML = `<span class="zh">${it.hz}</span> ${esc(it.py)} · ${esc(it.vi)}`; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2500);
    if (quiet) return; say(it.hz); seeIt(id);
  }
  function pop(id, pre) { const it = IT[id]; if (!it) return; FLOATS.push({ t: (pre || '') + it.hz + ' ' + it.py, s: it.vi, x: P.x, y: P.y - 1.4, life: 2 }); say(it.hz); }
  function burst(x, y, col, n, o) { o = o || {}; for (let i = 0; i < n; i++) FX.push({ x: x * TS, y: y * TS, vx: (Math.random() - .5) * (o.sp || 70), vy: -Math.random() * (o.up || 70) - 10, g: o.g == null ? 220 : o.g, life: o.life || .55, t: 0, c: Array.isArray(col) ? col[i % col.length] : col, s: o.s || 2 }); }
  function arcPop(id, x, y) { FX.push({ icon: id, x: x * TS, y: y * TS, vx: (P.x - x) * 30, vy: -110, g: 330, life: .6, t: 0 }); }

  /* ================= hội thoại (kiểu Stardew: khung dưới, ảnh mặt, chạm từ để hiểu) ================= */
  let DLG = null;
  function dialog(k, lines, btns) {
    lines.filter(Boolean).forEach(l => { if (!l.narr) preVoice(l[0], l.me ? 'me' : (l.sp || k)); (l.ch || []).forEach(c => preVoice(c[0], 'me')); });
    return new Promise(res => { DLG = { k, lines: lines.filter(Boolean), i: 0, btns: btns || [], res, tries: 0 }; P.path = null; QUEUE = []; renderDlg(); });
  }
  function renderDlg() {
    const d = el.querySelector('.fw-dlg'); el.classList.toggle('dlg', !!DLG); if (!DLG) { d.hidden = true; return; } hMenu(0); qFold();
    const L = DLG.lines[DLG.i], f = F(), last = DLG.i === DLG.lines.length - 1, me = L.me, k = me ? 'me' : (L.sp || DLG.k);
    const nm = L.narr ? '' : me ? 'Bạn' : (NPCS[k] ? `${NPCS[k].n} <span class="py">${NPCS[k].py}</span><small class="cv">${esc(NPCS[k].vi.split(' · ')[0])}</small>` : esc(pyStr(L.who || '')));
    const showVi = !L.novi;
    let bt = '';
    if (L.ch) bt = `<div class="fw-chs">${L.ch.map((c, i) => `<button class="fw-ch" data-k="dch" data-i="${i}"><span class="zh">${esc(c[0])}</span> <span class="py">${esc(c[1])}</span>${c[2] ? `<small class="cv">${esc(c[2])}</small>` : ''}</button>`).join('')}</div>`;
    else if (last && DLG.btns.length) bt = `<div class="fw-chs">${DLG.btns.map((b, i) => `<button class="fw-ch${b.alt ? ' alt' : ''}" data-k="dbtn" data-i="${i}">${b.t}</button>`).join('')}</div>`;
    else bt = `<button class="fw-nx" data-k="dnx">▸</button>`;
    d.innerHTML = `<div class="fw-face">${!L.narr && A['c_' + k] ? `<img src="${BASE}f/${k}.png" alt="">` : `<div class="ph">${L.narr ? '📖' : L.icon || '📢'}</div>`}<div class="nm">${nm}</div>${NPCS[k] && !me && !L.narr ? hearts(k) : ''}</div>
      <div class="fw-txt">${L.narr ? `<div class="narr">${esc(L[2])}</div>` : `<div class="zh big2">${zhHTML(L[0])}</div>`}${L.narr ? '' : `<div class="py">${esc(L[1])}</div><div class="vi2 rv${showVi ? ' on' : ''}" data-k="rv"><em>👁 bấm để xem nghĩa</em><span>${esc(L[2])}</span></div>${L.note ? `<div class="note">${L.note}</div>` : ''}`}<div class="fw-fb"></div></div>
      <div class="fw-side">${L.narr || L.ch ? '' : `<button class="fw-say sm" data-k="sayv" data-hz="${esc(L[0])}" data-sp="${k}">🔊</button>`}${bt}</div>`;
    d.hidden = false; if (!L.ch && !L.narr) see(L[0].replace(/[！？。，]/g, ''), L[1], L[2]);
    if (L.fn) { try { L.fn(); } catch (e) { } L.fn = null; }
    if (L.narr) snd('voice'); else if (!L.ch) say(L[0], k);
    d.classList.toggle('pop', DLG.i === 0); [...d.querySelectorAll('.fw-txt .zh.big2 > *')].forEach((w, i) => { w.classList.add('wi'); w.style.animationDelay = (i * .07) + 's'; });
    const im = d.querySelector('.fw-face img'); if (im && !L.narr && !L.ch) { const dur = Math.min(4200, 350 + [...L[0]].length * 230); im.classList.add(/！$/.test(L[0]) ? 'jmp' : /？$/.test(L[0]) ? 'tilt' : 'talk'); clearTimeout(renderDlg._t); renderDlg._t = setTimeout(() => im.classList.remove('talk'), dur); if (NPC[k]) NPC[k].tk = performance.now() + dur; }
  }
  function dlgNext() { if (!DLG) return; if (DLG.i < DLG.lines.length - 1) { DLG.i++; return renderDlg(); } const r = DLG.res; LASTTRIES = DLG.tries; DLG = null; renderDlg(); r(null); }
  function dlgChoice(i) {
    const L = DLG.lines[DLG.i], c = L.ch[i];
    if (c[3]) { snd('ok'); see(c[0].replace(/[！？。，]/g, ''), c[1], c[2] || c[1]); say(c[0], 'me'); xp(1); L.ch = null; DLG.lines[DLG.i] = Object.assign([c[0], c[1], c[2]], { me: 1 }); renderDlg(); return; }
    snd('no'); DLG.tries++; const fb = el.querySelector('.fw-dlg .fw-fb'); const ok = L.ch.find(x => x[3]);
    fb.innerHTML = `😅 <b>${esc(c[0])}</b>${c[2] ? ' = ' + esc(c[2]) : ' ' + esc(c[1])}. Thử lại nhé!${DLG.tries > 1 ? ` (gợi ý: <b class="zh">${esc(ok[0])}</b>)` : ''}`;
  }
  const ln = (hz, py, vi, o) => Object.assign([hz, py, vi], o || {});

  /* ================= cốt truyện ================= */
  const CUTS = [
    [0, 'Hà Nội, tháng Mười Hai. Deadline, kẹt xe, mưa phùn. Đã ba năm bạn không có nổi một ngày thật sự nghỉ ngơi…'],
    [1, 'Rồi một lá thư từ Trung Quốc gửi tới. Bà ngoại Hoa, người đã sống cả đời ở làng 青山村 (Thanh Sơn), để lại cho bạn căn nhà nhỏ, mảnh ruộng… và một cuốn nhật ký viết toàn chữ Hán.'],
    [1, 'Bạn không đọc được chữ nào. Chỉ trang cuối có một dòng tiếng Việt: «Khi nào cháu đọc được cuốn sổ này, cháu sẽ hiểu vì sao bà ở lại.»'],
    [2, 'Bạn xin nghỉ việc. Chuyến xe khách lắc lư qua những con đèo phủ tuyết. Một cuộc sống mới đang chờ ở cuối đường…']];
  let CUT = null;
  function playCut() {
    const d = document.createElement('div'); d.className = 'fw-cut'; d.innerHTML = '<canvas></canvas><div class="cap"></div><div class="tap">bấm để tiếp ▸</div><button class="skip" data-k="cutskip">Bỏ qua ⏭</button>'; el.appendChild(d);
    CUT = { d, c: d.querySelector('canvas'), cap: d.querySelector('.cap'), sc: 0, n: 0, t: 0 }; music('story');
    d.addEventListener('pointerdown', e => { if (e.target.closest('.skip')) return; e.stopPropagation(); cutNext(); });
    const r = CUT.c, dpr = Math.min(2, window.devicePixelRatio || 1); r.width = innerWidth * dpr; r.height = innerHeight * dpr;
  }
  function cutNext() { const t = CUTS[CUT.sc][1]; if (CUT.n < t.length) { CUT.n = t.length; CUT.cap.textContent = t; return; } const prev = CUTS[CUT.sc][0]; CUT.sc++; CUT.n = 0; if (!CUTS[CUT.sc] || CUTS[CUT.sc][0] !== prev) CUT.t = 0; if (CUT.sc >= CUTS.length) cutEnd(); }
  function cutEnd() { if (!CUT) return; CUT.d.remove(); CUT = null; const f = F(); f.cutSeen = 1; H.save(); arrival(); }
  function drawCut(now, dt) {
    const C = CUT, x = C.c.getContext('2d'), W = C.c.width, Hh = C.c.height, k = W / 480, h = Hh / k, t = (C.t += dt), txt = CUTS[C.sc][1], scn = CUTS[C.sc][0];
    if (C.n < txt.length) { C.n = Math.min(txt.length, C.n + dt * 34); C.cap.textContent = txt.slice(0, Math.floor(C.n)); }
    const R = rnd(11 + scn), p = (a, b, w, hh, cl) => { x.fillStyle = cl; x.fillRect(a, b, w, hh); };
    x.setTransform(k, 0, 0, k, 0, 0);
    const grad = (a, b) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, 480, h); };
    if (scn === 0) {
      grad('#0b1026', '#2b2f5a'); x.fillStyle = '#f5f1d6'; x.beginPath(); x.arc(400, 40, 14, 0, 7); x.fill();
      for (let bx = -10, i = 0; bx < 490; i++) { const w = 30 + R() * 34, hh = 70 + R() * 150; p(bx, h - 40 - hh, w, hh, i % 2 ? '#141a30' : '#1a2140'); for (let wy = h - 36 - hh + 6; wy < h - 48; wy += 10) for (let wx = bx + 4; wx < bx + w - 6; wx += 8) if (R() < .4 && ((Math.floor(t * 1.5) + wx + wy) % 23)) p(wx, wy, 4, 5, '#ffd77a'); bx += w + 2; }
      p(0, h - 40, 480, 40, '#1a1a22'); for (let i = 0; i < 480; i += 30) p(((i - t * 60) % 480 + 480) % 480, h - 21, 14, 2, '#c9c9a0');
      const cx = (t * 110) % 600 - 60; p(cx, h - 30, 34, 10, '#7a1f1f'); p(cx + 6, h - 36, 20, 7, '#7a1f1f'); p(cx + 32, h - 27, 3, 2, '#fff6b0');
      x.strokeStyle = 'rgba(180,200,255,.35)'; x.lineWidth = 1; for (let i = 0; i < 90; i++) { const rx = (i * 37 + t * 40) % 480, ry = (i * 53 + t * 380) % h; x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx - 2, ry + 7); x.stroke(); }
    } else if (scn === 1) {
      p(0, 0, 480, h, '#2b2440'); p(40, 40, 120, 90, '#1a2a4a'); p(40, 40, 120, 4, '#4a3a2a'); p(98, 40, 4, 90, '#4a3a2a'); p(40, 84, 120, 4, '#4a3a2a');
      x.strokeStyle = 'rgba(180,200,255,.4)'; for (let i = 0; i < 25; i++) { const rx = 42 + (i * 37) % 116, ry = 42 + (i * 29 + t * 120) % 86; x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx - 1, ry + 5); x.stroke(); }
      p(150, h - 100, 300, 12, '#5b3a22'); p(165, h - 88, 8, 88, '#4a2f1a'); p(430, h - 88, 8, 88, '#4a2f1a');
      const bx = 250, by = h - 134; x.globalAlpha = .2 + Math.sin(t * 3) * .04; x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(bx + 50, by + 20, 90, 0, 7); x.fill(); x.globalAlpha = 1;
      p(bx, by, 100, 34, '#7a2a1e'); p(bx + 48, by, 4, 34, '#4a160f'); p(bx + 4, by + 3, 42, 28, '#f3e7c8'); p(bx + 54, by + 3, 42, 28, '#f3e7c8');
      x.fillStyle = '#3a2a1a'; const dl = (L, x0) => L.forEach((s, i) => { x.font = '5.5px serif'; x.fillText(s, x0, by + 9 + i * 9); x.font = '3px sans-serif'; x.fillText(PYX(s), x0, by + 12.5 + i * 9); }); dl(['我叫阿花', '青山村', '我很想'], bx + 6); dl(['春天', '萝卜', '朋友'], bx + 56);
      p(400, h - 118, 14, 18, '#e9e2d0'); for (let i = 0; i < 3; i++) { x.globalAlpha = .3; x.fillStyle = '#fff'; x.beginPath(); x.arc(407 + Math.sin(t * 2 + i) * 3, h - 126 - ((t * 12 + i * 8) % 24), 3, 0, 7); x.fill(); x.globalAlpha = 1; }
      x.fillStyle = '#11101a'; x.beginPath(); x.arc(205, h - 150, 17, 0, 7); x.fill(); p(183, h - 135, 44, 70, '#11101a'); p(175, h - 70, 60, 70, '#1d1a28');
    } else {
      grad('#8fc0ff', '#ffd6e0');
      const layer = (sp, col, cap, base, amp, step, seed) => { const off = (t * sp) % step; for (let i = -1; i < 480 / step + 2; i++) { const Rr = rnd(seed + i + Math.floor(t * sp / step)), mx = i * step - off, mh = amp * (.6 + Rr() * .5); x.fillStyle = col; x.beginPath(); x.moveTo(mx - step * .8, h - base); x.lineTo(mx, h - base - mh); x.lineTo(mx + step * .8, h - base); x.fill(); if (cap) { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(mx - mh * .25, h - base - mh * .7); x.lineTo(mx, h - base - mh); x.lineTo(mx + mh * .25, h - base - mh * .7); x.fill(); } } };
      layer(8, '#a9b8d6', 1, 60, 150, 120, 3); layer(25, '#5f8a7a', 0, 55, 70, 70, 9);
      p(0, h - 55, 480, 55, '#e8eef5'); p(0, h - 45, 480, 22, '#6b6b72'); for (let i = 0; i < 520; i += 40) p(i - (t * 140) % 40, h - 35, 18, 2, '#fff');
      const by = h - 70 + Math.abs(Math.sin(t * 8)) * -2; p(180, by, 110, 34, '#1f8a70'); p(180, by, 110, 6, '#26a383'); p(180, by - 3, 110, 3, '#f4f8ff'); for (let i = 188; i < 270; i += 18) p(i, by + 9, 13, 11, '#bfe6ff'); p(274, by + 9, 12, 16, '#bfe6ff'); p(180, by + 27, 110, 4, '#14634f');
      x.fillStyle = '#222'; [200, 265].forEach(a => { x.beginPath(); x.arc(a, by + 34, 7, 0, 7); x.fill(); });
      x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { const fx2 = (i * 61 + Math.sin(t + i) * 10 - t * 30 + 960) % 480, fy2 = (i * 37 + t * 30) % h; x.fillRect(fx2, fy2, 2, 2); }
    }
    x.setTransform(1, 0, 0, 1, 0, 0); if (t < .8) { x.fillStyle = 'rgba(0,0,0,' + (1 - t / .8) + ')'; x.fillRect(0, 0, W, Hh); }
  }
  async function arrival() {
    const f = F(); LOCK = 1; FADE = 1; P.m = 'out'; P.x = 58.5; P.y = 8.7; P.dir = 'l'; f.t = 600; music('morning');
    const w = NPC.wang; w.script = 1; w.x = 50.5; w.y = 8.7; snd('open');
    await new Promise(r => setTimeout(r, 900));
    await moveEnt(w, 55, 8, 3.2); w.dir = 'r'; P.dir = 'l';
    await dialog('wang', [ln('你好！', 'nǐ hǎo', 'Xin chào!'), ln('…', '', 'Bạn đáp lại thế nào?', { ch: [['你好！', 'nǐ hǎo', 'xin chào', 1], ['再见！', 'zàijiàn', 'tạm biệt', 0], ['谢谢！', 'xièxie', 'cảm ơn', 0]], me: 1 }),
      ln('我是王大爷，是村长。', 'wǒ shì Wáng dàye, shì cūnzhǎng', 'Ta là ông Vương, trưởng thôn.'), ln('你是阿花的家人吧？', 'nǐ shì Ā Huā de jiārén ba', 'Cháu là người nhà bà A Hoa phải không?'),
      ln('…', '', 'Trả lời: Vâng, đúng ạ', { ch: [['是！', 'shì', 'vâng, đúng', 1], ['不是。', 'bú shì', 'không phải', 0]], me: 1 }),
      ln('欢迎你来青山村！', 'huānyíng nǐ lái Qīngshān cūn', 'Chào mừng cháu đến làng Thanh Sơn!'), ln('跟我来！', 'gēn wǒ lái', 'Đi theo ông!')]);
    f.met.wang = 1;
    toast('🚶 Đi theo ông Vương qua làng · nhìn biển hiệu chữ Hán trên mỗi nhà', 4200);
    const a = moveEnt(w, 9, 7, 5.6); await new Promise(r => setTimeout(r, 380)); const b = moveEnt(P, 8, 8, 5.6); await Promise.all([a, b]); w.dir = 'd'; P.dir = 'u';
    await dialog('wang', [ln('这是你奶奶的家。', 'zhè shì nǐ nǎinai de jiā', 'Đây là nhà của bà cháu.'), ln('现在，这是你的家了。', 'xiànzài, zhè shì nǐ de jiā le', 'Bây giờ, đây là nhà của cháu rồi.'),
      ln('这是萝卜种子。给你！', 'zhè shì luóbo zhǒngzi. gěi nǐ', 'Đây là hạt củ cải. Cho cháu!', { fn: () => { add('s_luobo', 15); snd('pick'); } }),
      ln('…', '', 'Nói cảm ơn ông', { ch: [['谢谢！', 'xièxie', 'cảm ơn', 1], ['再见！', 'zàijiàn', 'tạm biệt', 0], ['你好！', 'nǐ hǎo', 'xin chào', 0]], me: 1 }),
      ln('不客气！明天来村里认识大家吧。', 'bú kèqi! míngtiān lái cūn li rènshi dàjiā ba', 'Không có gì! Mai vào làng làm quen mọi người nhé.')]);
    f.q.arrived = 1; w.script = 0; w.path = null; w.x = w.hx; w.y = w.hy; LOCK = 0; xp(3); H.save(); FADE = .6;
    setTimeout(() => toast('🌱 Bấm vào ô cỏ trên ruộng để cuốc và gieo hạt · bấm 💧 cây để tưới · vào nhà 🏠 xem đồ của bà', 6000), 400);
  }
  async function chenRod() {
    const f = F(); LOCK = 1;
    await dialog('chen', [ln('你来了！', 'nǐ lái le', 'Cháu đến rồi!'), ln('你奶奶很喜欢钓鱼。', 'nǐ nǎinai hěn xǐhuan diàoyú', 'Bà cháu rất thích câu cá.'),
      ln('这是她的鱼竿，给你。', 'zhè shì tā de yúgān, gěi nǐ', 'Đây là cần câu của bà, cho cháu.', { fn: () => { add('yugan', 1); snd('lvl'); } }),
      ln('…', '', 'Nói cảm ơn chú', { ch: [['谢谢陈叔！', 'xièxie Chén shū', 'cảm ơn chú Trần', 1], ['不客气。', 'bú kèqi', 'không có gì', 0]], me: 1 }),
      ln('我们一起钓鱼吧！', 'wǒmen yìqǐ diàoyú ba', 'Chú cháu mình cùng câu cá nhé!', { note: '🎣 Cầm 鱼竿 rồi bấm mặt nước để thả câu. Thấy ❗ thì bấm thật nhanh!' })]);
    f.q.rod = 1; f.met.chen = 1; fr('chen', 40); LOCK = 0; xp(3); H.save(); selTool('yugan');
  }

  /* ================= chương truyện (story.js) ================= */
  const STC = () => (window.STORY && window.STORY.ch) || [];
  function SCs() { const f = F(); if (!f.sc) f.sc = { i: 0, ph: 'open', t: {}, fd: 0, done: {} }; f.sc.t = f.sc.t || {}; f.sc.done = f.sc.done || {}; return f.sc; }
  function curCh() { return STC()[SCs().i] || null; }
  const chNo = c => STC().filter(x => x.kind === 'hsk').indexOf(c) + 1;
  const chName = c => c.kind === 'hsk' ? `Chương ${chNo(c)} · ${c.t}` : `Phát âm · ${c.t}`;
  const npcN = k => NPCS[k] ? `${NPCS[k].n} (${NPCS[k].vi.split('·')[0].trim()})` : k;
  function chLive() { const f = F(), s = SCs(), c = curCh(); if (!c || !f.q.arrived) return null; const pv = STC()[s.i - 1]; if (c.kind === 'hsk' && s.ph === 'open' && s.fd && f.day <= s.fd && pv && pv.kind === 'hsk') return null; return c; }
  function conv(arr, test) {
    return (arr || []).map(a => {
      if (a[0] === '~') return ln('', '', a[1], { narr: 1 });
      if (a[0] === '?') return ln('…', '', a[1], Object.assign({ ch: a[2].map(x => x.slice()), me: 1 }, a[3] || {}));
      const o = Object.assign({ sp: a[0], novi: !!test && !/^\(/.test(a[3] || '') }, a[0] === 'tel' ? { who: '📞 西安饭店 Xī\'ān Fàndiàn', icon: '📞' } : {}, a[4] || {}); if (o.give) { const g2 = o.give; o.fn = () => { if (add(g2[0], g2[1])) { snd('pick'); pop(g2[0], '🎁 '); } }; }
      return ln(a[1], a[2], a[3], o);
    });
  }
  function storyFor(k) {
    const c = chLive(); if (!c) return null; const s = SCs();
    if ((s.ph === 'open' || s.ph === 'listen') && c.npc === k) return 1;
    if (s.ph === 'task') { const t = (c.tasks || []).find(t => t.k === k && !s.t[k]); if (t) return t; }
    if (s.ph === 'class' && c.cls && c.cls[0] === k && !s.clsTold) return 2;
    if (s.ph === 'test' && c.test && c.test.npc === k) return 3;
    return null;
  }
  async function storyTalk(k) {
    const a = storyFor(k); if (!a) return false;
    const c = curCh(), s = SCs(), f = F(); LOCK = 1;
    try {
      const win = typeof a === 'object' ? a : a === 3 ? c.test : null;
      if (win && win.at && !(f.t >= win.at[0] && f.t < win.at[1])) { await dialog(k, conv(win.early || [['~', 'Chưa tới giờ hẹn.']])); toast(`⏰ Hẹn từ ${hm(win.at[0])} đến ${hm(win.at[1])} · bây giờ là ${clock()}`, 5000); return true; }
      if (a === 1 && s.ph === 'open') { await dialog(k, conv(c.open)); f.met[k] = 1; s.ph = c.kind === 'py' ? 'listen' : 'task'; xp(2); H.save();
        if (c.kind === 'hsk') { const t = c.tasks[0]; toast(`📜 ${chName(c)}: ${c.tasks.length} việc · đầu tiên: ${t.hint} (người có dấu ❗)`, 6000); } }
      if (a === 1 && s.ph === 'listen') { LOCK = 0; listenGame(c); return true; }
      if (typeof a === 'object') {
        await dialog(k, conv(a.l)); s.t[k] = 1; if (NPCS[k]) { f.met[k] = 1; fr(k, 20); } xp(2);
        const left = c.tasks.filter(t => !s.t[t.k]);
        if (!left.length) { s.ph = f.st.done[c.u] ? 'test' : 'class'; toast(s.ph === 'class' ? '🏫 Xong các việc! Tối nay 18:00–21:00 đến lớp cô Lý học bài này' : `⭐ Thử thách chương: gặp ${npcN(c.test.npc)}`, 6000); }
        else toast(`✅ ${c.tasks.length - left.length}/${c.tasks.length} · tiếp: ${left[0].hint}`, 4500);
        H.save();
      }
      if (a === 2) { await dialog(k, [ln(c.cls[1], c.cls[2], c.cls[3], { sp: k })]); s.clsTold = 1; H.save(); }
      if (a === 3) { await dialog(c.test.npc, conv(c.test.l, true)); LOCK = 0; finishCh(LASTTRIES); }
    } finally { LOCK = 0; }
    return true;
  }
  function storyAfterClass(u) { const c = curCh(), s = SCs(); if (c && c.u === u && (s.ph === 'class' || s.ph === 'task')) { if (s.ph === 'class') s.ph = 'test'; H.save(); setTimeout(() => toast(`⭐ Thử thách chương: gặp ${npcN(c.test.npc)} (dấu ❗)`, 6000), 800); } }
  function listenGame(c) {
    const pool = words(UNIT(c.u)), W = shuf(pool.slice()), N = Math.min(8, W.length); let i = 0, ok = 0;
    const next = () => {
      if (i >= N) {
        const need = Math.ceil(N * .7);
        if (ok < need) return modal(`<h3>😅 Đúng ${ok}/${N}</h3><p>Cần đúng ${need} câu. Nghe lại nhé, chú ý thanh điệu!</p><div class="fw-row"><button class="fw-btn" data-k="lgo">Nghe lại ▸</button><button class="fw-btn alt" data-k="x">Để sau</button></div>`);
        modal(''); (async () => { LOCK = 1; await dialog(c.npc, conv(c.done)); LOCK = 0; finishCh(N - ok); })(); return;
      }
      ask(W[i], `👂 ${esc(c.t)} · nghe và chọn ${i + 1}/${N}`, r => { if (r) ok++; i++; next(); }, pool, 'listen');
    };
    next();
  }
  function finishCh(tries) {
    const f = F(), s = SCs(), c = curCh(); if (!c) return; s.done[c.id] = 1;
    const r = c.reward || {}; f.gold += r.gold || 0; let it = ''; if (r.item && add(r.item[0], r.item[1])) it = ` · 🎁 ${IT[r.item[0]].hz} ${IT[r.item[0]].py} ×${r.item[1]}`;
    const stars = c.kind === 'hsk' ? (tries <= 0 ? 3 : tries <= 2 ? 2 : 1) : 0; if (stars) { s.stars = s.stars || {}; s.stars[c.id] = Math.max(s.stars[c.id] || 0, stars); }
    s.i++; s.ph = 'open'; s.t = {}; s.clsTold = 0; s.fd = c.kind === 'hsk' ? f.day : 0; xp(c.kind === 'hsk' ? 10 : 4); fr(c.npc, 40); H.save(); snd('lvl'); confetti(); try { H.cheer(); } catch (e) { }
    const UN = { hen: '🐔 Thím Bàn tặng thêm 1 con gà mái · giờ có 4 con, thêm trứng mỗi sáng', cook2: '🥟 Mở công thức 饺子, 面条儿 ở bếp · thím Bàn có bán 面粉 bột mì', bus: '🚌 Xe lên thị trấn đã chạy (bến xe phía đông, 8:00–17:00): 超市 bán 大米, 牛奶, 鸡蛋…', phone: '📱 Bạn có 手机 điện thoại! Bấm ☰ góc trên bên phải rồi chọn 📱: đặt bánh bao, mua hạt, hỏi thời tiết', watch: '⌚ Bấm vào đồng hồ góc trên bên phải: nghe giờ bằng tiếng Trung (现在下午三点半…)', movie: '🎬 Rạp phim 电影院 ở thị trấn đã mở: đi xe buýt lên, xem phim về làng (luyện nghe)', cat: '🐱 Mèo của bà đã về nhà! Vuốt ve mỗi ngày: +10 thể lực, sáng ra đôi khi mèo tha quà về trước cửa', shelf: '📚 Tủ sách của bà trong nhà đã mở: mỗi ngày đọc 5 câu, đúng nhiều được nhiều tiền', aunt: '📞 Có đủ số điện thoại của bác sĩ Hồ (135 0268 9734) trong danh bạ 📱' };
    const un = (r.unlock || []).filter(u => UN[u]); un.forEach(u => { f.q[u] = 1; if (u === 'hen') addHen(); }); H.save();
    const nx = curCh(); voiceFor(nx); bar();
    modal(`<h3>🎉 Xong ${esc(chName(c))}</h3>${stars ? `<p class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)} · chọn sai ${tries} lần</p>` : ''}<p>+${r.gold || 0}元${it}</p>${un.map(u => `<p><b>${UN[u]}</b></p>`).join('')}${c.diary ? '<p>📔 <b>Nhật ký của bà vừa rõ thêm một trang!</b> Về nhà đọc nhé.</p>' : ''}${nx ? `<p>📖 Tiếp theo: <b>${esc(chName(nx))}</b>${nx.kind === 'hsk' && c.kind === 'hsk' ? ' · mở vào sáng mai' : ` · ${esc(nx.hint || '')} (người có dấu ❗)`}</p>` : '<p>🎓 Bạn đã đi hết các chương hiện có! Chương mới đang được viết.</p>'}<button class="fw-btn" data-k="x">Tiếp tục ▸</button>`);
  }

  /* ================= hành động ================= */
  const TOOLFOR = { weed: 'liandao', stone: 'gao', twig: 'futou', gem: 'gao' };
  function canWork(cost) { const f = F(); if (f.en < cost) { toast('😮‍💨 累了 lèi le · mệt rồi! Ăn gì đó hoặc về nhà ngủ'); return false; } return true; }
  function face(tx, ty) { const dx = tx + .5 - P.x, dy = ty + .5 - (P.y - .3); P.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); }
  function swing(id) { P.sw = .28; P.swId = id; }
  function plan(tx, ty, peek) { // việc cần làm khi chạm ô (tx,ty)
    const m = M(), f = F(), k = K(tx, ty), h = held(), hi = h && IT[h.id];
    { const nk0 = m.id === 'out' && npcNear(tx, ty); if (!nk0) { const cn2 = creNear(tx, ty); if (cn2) return { adj: 1, run: () => creTap(cn2) }; } }
    if (m.id === 'out') {
      const nk = npcNear(tx, ty); if (nk) return { adj: 1, run: () => talk(nk) };
      const o = f.obj[k]; if (o) return { adj: 1, run: () => clearObj(k, o) };
      if (f.fg[k]) return { adj: 1, run: () => forage(k) };
      const hc = henNear(tx, ty); if (hc >= 0) return { adj: 1, run: () => { found('鸡'); feedHen(hc); } };
      const cn = catNear(tx, ty); if (cn) return { adj: 1, run: () => { found('猫'); catTap(cn); } };
      if (mkOpen() && tx >= 32 && tx <= 33 && ty >= 12 && ty <= 13) return { adj: 1, run: market };
      if (f.spr && f.spr[k]) return { adj: 1, run: () => sprTap(k) };
      if (hi && hi.id === 'sasui' && inFarm(tx, ty) && !f.crop[k] && !m.sol[ty * m.W + tx]) return { adj: 1, run: () => sprPlace(k) };
      const c = f.crop[k];
      if (c) { if (cropStage(c) === 4) return { adj: 1, run: () => harvest(k) }; if (f.til[k].w !== f.day) return { adj: 1, run: () => water(k) }; return { adj: 1, run: () => look(k) }; }
      if (f.til[k]) { if (hi && hi.seedOf) return { adj: 1, run: () => plant(k) }; if (hi && hi.id === 'chutou') return null; if (f.til[k].w !== f.day && hi && hi.id === 'shuihu') return { adj: 1, run: () => water(k) }; return { walk: 1 }; }
      if (inFarm(tx, ty) && tileAt(m, tx, ty) === 'g' && !m.sol[ty * m.W + tx] && (hi && (hi.seedOf || hi.id === 'chutou'))) return { adj: 1, run: () => till(k, hi.seedOf) };
    }
    if (m.id === 'zhen') { const zp = zNear(tx, ty); if (zp) { if (!zp.chat && !peek) zp.hold = Math.max(zp.hold || 0, 3.4); return { adj: 1, run: () => zTap(zp) }; } }
    if (m.id === 'yuan') { const gi = gdAt(tx, ty); if (gi >= 0) return { adj: 1, run: () => gdOpen(gdList()[gi]) }; }
    if (m.res) { const r = mres(m), o = r.obj[k]; if (o) return { adj: 1, run: () => clearObj(k, o, r) }; if (r.fg[k]) return { adj: 1, run: () => forage(k, r) }; }
    const it = m.int[k];
    if (it) return { adj: 1, run: () => interact(it, tx, ty) };
    { const dk = decoKey(m, tx, ty); if (dk && !P.moving && Math.hypot(P.x - (tx + .5), P.y - .4 - (ty + .5)) < 1.7) return { adj: 1, run: () => { snd('tap'); label(dk); } }; }
    if (walk(m, tx, ty, true)) return { walk: 1 };
    return null;
  }
  function tapTile(tx, ty) {
    if (LOCK || DLG || modalOpen || CUT) return;
    if (SIT) return calmWake(); if (ZT) return; GDN = null;
    if (FISH) return fishTap();
    const p = plan(tx, ty); MARK = { x: tx, y: ty, t: .6, ok: !!p };
    if (!p) return;
    if (p.walk) { QUEUE = []; P.run = null; goTo(P, tx, ty, false); return; }
    if (P.path || P.run) { if (QUEUE.length < 8) QUEUE.push([tx, ty]); return; }
    doPlan(tx, ty, p);
  }
  function doPlan(tx, ty, p) {
    const px = Math.floor(P.x), py = Math.floor(P.y - .1);
    if (Math.max(Math.abs(px - tx), Math.abs(py - ty)) <= 1 && !(px === tx && py === ty)) { face(tx, ty); p.run(); return; }
    if (goTo(P, tx, ty, true)) P.run = { tx, ty }; else toast('Không tới được chỗ đó');
  }
  function nextQueue() { while (QUEUE.length && !P.path && !P.run && !DLG && !modalOpen) { const [tx, ty] = QUEUE.shift(), p = plan(tx, ty); if (p && !p.walk) { doPlan(tx, ty, p); return; } } }
  function till(k, seedOf) {
    const f = F(); if (!canWork(2)) return; selTool('chutou'); f.en -= 2; swing('chutou');
    f.til[k] = { w: f.wx === 'rain' ? f.day : 0 }; shake(.7); const [tx, ty] = k.split(',').map(Number); burst(tx + .5, ty + .6, ['#7a4a2a', '#93623a', '#5e3a20'], 9); snd('hoe', .1);
    found('田'); if (!f.q.till) { f.q.till = 1; see('锄头', 'chútou', 'cái cuốc'); }
    if (seedOf) { const i = f.inv.findIndex(x => x && IT[x.id].seedOf === seedOf); if (i >= 0) { f.sel = i; setTimeout(() => plant(k), 180); } }
    bar(); H.save();
  }
  function plant(k) {
    const f = F(), h = held(); if (!h || !IT[h.id].seedOf || f.crop[k] || !f.til[k]) return; const cr = IT[IT[h.id].seedOf];
    if (cr.se !== season().i) return toast(`Hạt ${cr.hz} ${cr.py} (${cr.vi}) chỉ trồng mùa ${SEASONS[cr.se][1]}`);
    f.crop[k] = { id: cr.id, d: 0 }; take(f.sel, 1); snd('grass'); const [tx, ty] = k.split(',').map(Number); burst(tx + .5, ty + .6, ['#7a4a2a', '#3fa34d'], 6, { up: 40 });
    if (!f.q.plant) { f.q.plant = 1; pop(cr.id, '🌱 '); } H.save();
  }
  function water(k) {
    const f = F(); if (!selTool('shuihu')) return; if (f.can <= 0) return toast('Bình hết nước. Bấm vào ao/sông để múc <b>水 shuǐ</b>');
    if (!canWork(1)) return; f.en -= 1; f.can--; swing('shuihu'); f.til[k].w = f.day; if (f.crop[k]) CROPB[k] = performance.now(); const [tx, ty] = k.split(',').map(Number);
    burst(tx + .5, ty + .4, ['#6bb2ee', '#bfe3ff', '#ffffff'], 12, { up: 45, sp: 55 }); snd('water'); dProg('water');
    if (f.q.can2) { let ex = 0; for (const [a, b2] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k2 = K(tx + a, ty + b2), t2 = f.til[k2]; if (ex >= 2 || f.can <= 0 || !t2 || t2.w === f.day) continue; t2.w = f.day; f.can--; ex++; burst(tx + a + .5, ty + b2 + .4, ['#6bb2ee', '#bfe3ff'], 8, { up: 40, sp: 50 }); } if (ex) dProg('water', ex); } bar(); H.save();
  }
  function clearObj(k, o, rs) {
    const f = F(), tool = TOOLFOR[o], cost = tool === 'liandao' ? 0 : 2; if (!canWork(cost)) return; selTool(tool); f.en -= cost; swing(tool);
    const [tx, ty] = k.split(',').map(Number);
    burst(tx + .5, ty + .5, { weed: ['#55a630', '#3d8f2f', '#9fd27a'], stone: ['#9aa0a6', '#c8ced4', '#6c7378'], twig: ['#8a5a2b', '#d2a679'], gem: ['#8fdcff', '#ffffff', '#4aa8e8'] }[o], o === 'gem' ? 16 : 11); snd({ weed: 'grass', stone: 'stone', twig: 'wood', gem: 'stone' }[o], .1);
    if (o !== 'weed') shake(1.1); if (o === 'stone') found('石头'); dProg('clear'); if (P.m === 'dong') dProg('mine');
    delete (rs ? rs.obj : f.obj)[k]; const drop = { weed: 'cao', stone: 'shitou', twig: 'mutou', gem: 'shuijing' }[o]; if (o === 'gem' && !f.q.gem1) { f.q.gem1 = 1; setTimeout(() => toast('💎 水晶 shuǐjīng · pha lê! Bán 120元 một viên, hoặc góp vào sân khấu', 5000), 400); } if (add(drop, rs && rs.obj !== f.obj && o === 'stone' && P.m === 'dong' ? 2 : 1)) { arcPop(drop, tx + .5, ty + .5); if ((f.seen[IT[drop].hz] || {}).n < 4) pop(drop); }
    bar(); H.save();
  }
  function forage(k, rs) { const f = F(), box = rs ? rs.fg : f.fg, id = box[k], [tx, ty] = k.split(',').map(Number); if (add(id, 1)) { delete box[k]; snd('pick'); arcPop(id, tx + .5, ty + .5); burst(tx + .5, ty + .3, ['#ffd23f', '#fff'], 6, { g: 40 }); pop(id); xp(1); dProg('forage'); H.save(); } }
  function harvest(k) { const f = F(), c = f.crop[k], [tx, ty] = k.split(',').map(Number); if (add(c.id, 1)) { delete f.crop[k]; snd('pick'); buzz(18); arcPop(c.id, tx + .5, ty + .3); burst(tx + .5, ty + .3, ['#ffd23f', '#fff', '#7ee05a'], 10, { g: 40, life: .8 }); pop(c.id, '🧺 '); xp(1); dProg('harvest'); if (!f.q.harvest) { f.q.harvest = 1; setTimeout(() => toast('📔 Một trang nhật ký của bà vừa rõ chữ! Về nhà đọc nhé'), 1500); } H.save(); } }
  function look(k) { found('田'); const f = F(), c = f.crop[k], it = IT[c.id], left = it.days - c.d; pop(c.id); toast(`${it.hz} ${it.py} · ${it.vi}: còn ${left} ngày nữa chín · hôm nay đã tưới 💧`); }
  function interact(it, tx, ty) {
    const f = F();
    switch (it.a) {
      case 'door': return door(it.k);
      case 'sign': return sign(it.k);
      case 'exit': return goOut();
      case 'bed': found('床'); return askSleep();
      case 'diary': return diary(0);
      case 'stove': found('火'); return cookView();
      case 'shelf': found('书'); return shelf();
      case 'chest': return chestView();
      case 'bin': { const h = held(), hi = h && IT[h.id]; if (hi && !hi.tool && hi.sell) return ship(); return binView(); }
      case 'mail': return mail();
      case 'board': return board();
      case 'gds': return gdView();
      case 'zdoor': return zDoor(it.k);
      case 'zbike': return zBike();
      case 'zlight': FLOATS.push({ t: '红绿灯 hónglǜdēng', s: 'đèn giao thông', x: P.x, y: P.y - 1.5, life: 2.6 }); see('红绿灯', 'hónglǜdēng', 'đèn giao thông'); return say('红灯停，绿灯行。', 'w');
      case 'gtree': FLOATS.push({ t: '奶奶的树 nǎinai de shù', s: 'cây bà trồng', x: P.x, y: P.y - 1.4, life: 2.6 }); see('树', 'shù', 'cái cây'); return say('树');
      case 'bus': return busView();
      case 'stage': return stage();
      case 'lbl': if (it.k && it.k.length === 1 && it.k[0] === 'chair') { label('chair'); return calmOn([tx + .5, ty + 1.02]); } return lblTap(it);
      case 'hb': return hbView();
      case 'paint': if (((F().ns || {}).mei || 0) >= 3) label('paint'); return;
      case 'miao': return qian();
      case 'ins': return insTap(it.ch);
      case 'note': FLOATS.push({ t: it.t[0] + ' ' + it.t[1], s: it.t[2], x: P.x, y: P.y - 1.4, life: 2.4 }); say(it.t[0]); see(it.t[0], it.t[1], it.t[2]); found(it.t[0]); return;
      case 'tree': return xmasTree();
      case 'snowman': FLOATS.push({ t: '⛄ 雪人 xuěrén', s: 'người tuyết', x: P.x, y: P.y - 1.4, life: 2 }); say('雪人'); see('雪人', 'xuěrén', 'người tuyết'); snd('pick'); return;
      case 'treeN': return treeTap(it, tx, ty);
      case 'water': {
        found('水'); const h = held(); if (splTap(tx, ty, h)) return; if (h && h.id === 'yugan') return cast(tx, ty);
        if (!f.inv.some(x => x && x.id === 'shuihu')) return; selTool('shuihu'); f.can = CANM(); snd('water'); FLOATS.push({ t: '水 shuǐ', s: 'nước · đầy bình', x: P.x, y: P.y - 1.4, life: 1.8 }); say('水'); see('水', 'shuǐ', 'nước'); bar(); H.save(); return;
      }
    }
  }
  /* câu cá */
  function cast(tx, ty) {
    if (!canWork(3)) return; const f = F(); f.en -= 3; swing('yugan'); snd('cast');
    FISH = { tx, ty, ph: 'wait', t: (1.4 + Math.random() * 3.2) * (perk('chen') ? .5 : 1) * (f.qf === f.day ? .5 : 1) }; toast('🎣 等一等… děng yi děng · đợi một chút…', 1800);
  }
  function fishTap() {
    if (!FISH) return; const f = F();
    if (FISH.ph === 'bite') {
      const r = Math.random(), sh = P.m === 'shan', gj = sh ? (f.qf === f.day ? .18 : .09) : 0, id = r < gj ? 'jinyu' : sh ? (r < .5 ? 'caoyu' : r < .8 ? 'liyu' : 'jiyu') : r < .35 ? 'jiyu' : r < .65 ? 'liyu' : r < .85 ? 'xia' : 'caoyu'; FISH = null;
      if (id === 'jinyu' && !f.q.jinyu) { f.q.jinyu = 1; setTimeout(() => toast('✨ 金鱼 jīnyú · cá vàng hiếm! Bán được 150元', 5000), 500); }
      if (add(id, 1)) { found('鱼'); snd('pick'); buzz([25, 50, 35]); arcPop(id, P.x, P.y - 1); pop(id, '🐟 '); xp(1); dProg('fish'); if (!f.q.fish) { f.q.fish = 1; see('钓鱼', 'diàoyú', 'câu cá'); } H.save(); }
      return;
    }
    FISH = null; snd('no'); FLOATS.push({ t: '跑了！ pǎo le', s: 'cá chạy mất rồi', x: P.x, y: P.y - 1.4, life: 1.8 }); say('跑了');
  }
  function stepFish(dt) {
    if (!FISH) return; FISH.t -= dt;
    if (FISH.ph === 'wait' && FISH.t <= 0) { FISH.ph = 'bite'; FISH.t = .95; snd('bite'); buzz([15, 40, 15]); }
    else if (FISH.ph === 'bite' && FISH.t <= 0) { FISH = null; FLOATS.push({ t: '跑了！ pǎo le', s: 'cá chạy mất rồi', x: P.x, y: P.y - 1.4, life: 1.8 }); say('跑了'); }
  }
  /* nhà, cửa */
  function goIn() { const f = F(); FADE = 1; snd('open'); P.m = 'home'; P.x = 4.5; P.y = 6.5; P.dir = 'u'; P.path = null; QUEUE = []; if (!f.q.home) { f.q.home = 1; setTimeout(() => toast('📔 Trên bàn có cuốn 日记 rìjì (nhật ký) của bà. Bấm để đọc'), 600); } H.save(); }
  function goOut() { FADE = 1; snd('open'); P.m = 'out'; P.x = 8.5; P.y = 7.7; P.dir = 'd'; P.path = null; QUEUE = []; H.save(); }
  const CANM = () => F().q.can2 ? 80 : CAN_MAX;
  const OPEN = { liu: [540, 1020], pang: [420, 1140], zhou: [540, 900], zhang: [540, 1020] };
  function door(k) {
    const f = F(), b = BLDS.find(x => x.k === k), t = f.t; found('门'); if (b) found(b.nm[0]);
    if (k === 'home') return goIn();
    if (k === 'li') return school();
    const o = OPEN[k];
    if (o && (t < o[0] || t >= o[1])) { say('关门了'); see('关门', 'guānmén', 'đóng cửa'); return toast(`🔒 关门了 guānmén le · đóng cửa rồi. ${b.nm[0]} mở ${o[0] / 60}:00–${o[1] / 60}:00`); }
    if (k === 'liu') return shop();
    if (k === 'pang') return bunShop();
    if (k === 'zhou') return medShop();
    if (k === 'zhang') return smithView();
    sign(k);
  }
  function sign(k) {
    const b = BLDS.find(x => x.k === k); if (!b) return; const n = b.nm;
    FLOATS.push({ t: n[0] + ' ' + n[1], s: n[2], x: P.x, y: P.y - 1.4, life: 2.4 }); say(n[0]); see(n[0], n[1], n[2]); found(n[0]);
  }
  function stage() { const f = F(); if (f.q.stage && season().wd === 5 && f.t >= 1140 && f.t < 1380) return festival(); if (f.q.stage) return toast('🏮 Sân khấu đã sửa xong! Tối thứ Bảy 19:00–23:00 có đêm hội 晚会'); return stageView(); }
  function stageOld() {
    dialog(null, [ln('老戏台', 'lǎo xìtái', 'Sân khấu cũ của làng', { who: '🏮 老戏台', icon: '🏮', note: 'Sân khấu đã đổ nát. Nghe nói ngày xưa bà Hoa hay hát ở đây vào dịp Tết. Dân làng mong có ngày sửa lại… (mở ở giai đoạn sau)' })]);
  }
  function school() {
    const f = F(), t = f.t, wd = season().wd;
    if (wd === 6) return toast('🏫 学校 xuéxiào · Chủ nhật nghỉ học');
    if (t < 1080) return toast('🏫 学校 xuéxiào · Lớp tiếng Trung của cô Lý: 18:00–21:00 (trừ Chủ nhật)');
    if (t >= 1260) return toast('🏫 Lớp tối nay đã tan. Mai 18:00 quay lại nhé');
    if (f.st.ch >= CH.length) return toast('🎓 Bạn đã học hết các bài hiện có!');
    if (window.STORY) { const s = SCs(), need = CH[f.st.ch], ci = STC().findIndex(x => x.u === (need && need.u)); if (ci > s.i || (ci === s.i && !['class', 'test'].includes(s.ph))) return toast(`🏫 Bài ${f.st.ch + 1} mở khi bạn làm xong các việc của ${chName(STC()[ci] || curCh())} (xem 📜)`, 5000); }
    snd('open'); lesson(f.st.ch);
  }
  function enterTime(min) { const f = F(); f.t = Math.min(f.t + min, 1259); }

  /* ================= thời gian & ngày ================= */
  function genDebris(f, n, first) {
    const R = rnd(hn('d' + f.day + n)); let put = 0;
    for (let tries = 0; tries < n * 8 && put < n; tries++) {
      const x = FARM.x0 + Math.floor(R() * (FARM.x1 - FARM.x0 + 1)), y = FARM.y0 + Math.floor(R() * (FARM.y1 - FARM.y0 + 1)), k = K(x, y);
      if (f.obj[k] || f.til[k] || f.crop[k] || MAPS.out.sol[y * 60 + x]) continue;
      if (first && x >= 7 && x <= 13 && y >= 10 && y <= 13) continue;
      const r = R(); f.obj[k] = r < .5 ? 'weed' : r < .78 ? 'stone' : 'twig'; put++;
    }
  }
  function spawnForage(f) {
    f.fg = {}; const se = season().i, pool = Object.values(IT).filter(x => x.fg && x.seasons.includes(se)); if (!pool.length) return;
    const R = rnd(hn('f' + f.day)), m = MAPS.out;
    for (let tries = 0, put = 0; tries < 120 && put < 6; tries++) {
      const x = 23 + Math.floor(R() * 32), y = 10 + Math.floor(R() * 22);
      if (tileAt(m, x, y) !== 'g' || m.sol[y * 60 + x] || m.int[K(x, y)]) continue;
      f.fg[K(x, y)] = pool[Math.floor(R() * pool.length)].id; put++;
    }
  }
  function newReq(f) {
    const se = season().i, pool = Object.values(IT).filter(x => (x.crop && x.se === se) || (x.fg && x.seasons.includes(se)) || x.fish);
    const R = rnd(hn('q' + f.day)), ks = Object.keys(NPCS), it = pool[Math.floor(R() * pool.length)];
    f.req = { k: ks[Math.floor(R() * ks.length)], id: it.id, n: it.crop ? 1 + Math.floor(R() * 3) : 1 + Math.floor(R() * 2), d: f.day, acc: 0 };
  }
  function askSleep() {
    const f = F(); modal(`<h3>🛏️ 床 <span class="py">chuáng</span> · Giường</h3><p>Đi ngủ? Ngày hôm nay sẽ kết thúc, thùng 📦 được bán, cây đã tưới sẽ lớn thêm.</p><p class="py">晚安 wǎn'ān · Chúc ngủ ngon</p><div class="fw-row">${F().jn === F().day ? '' : '<button class="fw-btn" data-k="jnl">📝 写日记 xiě rìjì · Viết nhật ký</button>'}<button class="fw-btn" data-k="sleep">😴 睡觉 · Ngủ</button><button class="fw-btn alt" data-k="x">Chưa</button></div><button class="fw-btn alt" data-k="close">🚪 Thoát game (đã lưu)</button>`); say('晚安');
  }
  function endDay(pass) {
    const f = F(); if (f._ending) return; f._ending = 1; FADE = 1; FISH = null; P.path = null; QUEUE = [];
    let tot = 0; const rows = f.bin.map(x => { const it = IT[x.id], v = Math.round(it.sell * x.n * (perk('you') ? 1.1 : 1)); tot += v; return `<div><img src="${icon(x.id)._url}"> <span class="zh">${it.hz}</span> <span class="py">${it.py}</span> · ${esc(it.vi)} ×${x.n} <b>${v}元</b></div>`; });
    f.gold += tot; f.bin = []; const today = todayHTML(), tmr = tmrHTML();
    const nw = f.newT.slice(0, 30);
    xp(2); H.save(); if (tot) setTimeout(() => snd('coin'), 400);
    modal(`<h3>🌙 Hết ngày ${season().n} · mùa ${SEASONS[season().i][0]} ${SEASONS[season().i][1]}</h3>${pass ? `<p>😴 Bạn ngủ gục lúc khuya. 胖婶 Pàng shěn đưa bạn về nhà, còn để lại bát cháo 粥 zhōu trên bàn. Không sao cả, mai dậy muộn một chút thôi.</p>` : ''}
      ${rows.length ? `<div class="fw-list">${rows.join('')}</div><p>Tổng thu: <b>${tot}元</b></p>` : '<p>Hôm nay không bán gì.</p>'}
      ${nw.length ? `<p>📗 Từ mới hôm nay (${f.newT.length}) · bấm để nghe:</p><div class="fw-chips">${nw.map(hz => { const o = f.seen[hz] || {}; return `<button data-k="sayw" data-hz="${esc(hz)}"><span class="zh">${esc(hz)}</span><small>${esc(o.py || '')} · ${esc(o.vi || '')}</small></button>`; }).join('')}</div>` : ''}
      ${today}${tmr}<button class="fw-btn" data-k="day">☀️ Sang ngày mới</button>`);
    snd('done'); musicStop();
  }
  function newDay(pass) {
    const f = F(); f._ending = 0; f._late = 0;
    Object.entries(f.crop).forEach(([k, c]) => { const t = f.til[k]; if (t && t.w === f.day) c.d++; });
    f.day++; f.t = DAY0; f.en = pass ? Math.round(EN_MAX * .6) : EN_MAX;
    const se = season();
    if ((f.day - 1) % 28 === 0) { let dead = 0; Object.keys(f.crop).forEach(k => { if (IT[f.crop[k].id].se !== se.i) { delete f.crop[k]; dead++; } }); setTimeout(() => toast(`🍂 Sang mùa ${SEASONS[se.i][0]} ${SEASONS[se.i][2]} · ${SEASONS[se.i][1]}${dead ? ` · ${dead} cây trái mùa đã tàn` : ''}`), 4000); }
    f.wx = wxOf(f.day);
    if (f.wx === 'rain') Object.values(f.til).forEach(t => t.w = f.day);
    const spw = sprWater(f); if (spw) setTimeout(() => toast(`💦 Bình phun nước đã tưới ${spw} ô`, 3500), 7600);
    if (se.wd === 6) setTimeout(() => toast('🛒 Chủ nhật: chợ phiên 集市 họp ở quảng trường 8:00–18:00 · có 🧧 túi may mắn, ông mua giá gấp đôi', 6000), 6400);
    if (se.wd === 5 && f.q.stage) setTimeout(() => toast('🏮 Tối nay thứ Bảy: đêm hội ở sân khấu cũ 19:00–23:00', 6000), 6400);
    Object.keys(f.til).forEach(k => { if (!f.crop[k] && hn(k + f.day) % 6 === 0) delete f.til[k]; });
    genDebris(f, 3); spawnForage(f); const cgf = catGift(f, f.day - 1); if (cgf) setTimeout(() => toast(`🐱 Mèo tha về ${IT[cgf].hz} ${IT[cgf].py} (${IT[cgf].vi}) trước cửa nhà!`, 5000), 5200);
    const eggs = layEggs(f, f.day - 1); if (eggs) setTimeout(() => toast(`🥚 Gà đẻ ${eggs} quả 鸡蛋 jīdàn cạnh chuồng! Ra nhặt nhé`, 5000), 4200);
    if (!f.req || f.req.done || (!f.req.acc && f.req.d < f.day) || (f.req.acc && f.day - f.req.d > 3)) newReq(f);
    f.mail = { d: f.day, read: false, story: f.day === 2 && !f.q.rod ? 'chen' : null }; f.newT = [];
    P.m = 'home'; P.x = 3.5; P.y = 4.7; P.dir = 'd'; P.path = null; f.pos = { m: 'home', x: P.x, y: P.y };
    Object.values(NPC).forEach(n => { n.x = n.hx; n.y = n.hy; n.path = null; });
    bar(); H.save(); modal(''); FADE = 1; snd('bird'); setTimeout(() => { const s2 = season(); titleCard(`第${f.day}天`, `<span class="zh">${SEASONS[s2.i][0]}天 · 星期${WD[s2.wd][0]}</span>`, `Ngày ${f.day} · ${WD[s2.wd][1]}${f.wx === 'rain' ? (XMAS ? ' · ❄ tuyết rơi' : ' · 🌧 trời mưa') : f.wx === 'fog' ? ' · 🌫 sương mù' : f.wx === 'wind' ? ' · 🍃 gió to' : ' · ☀ trời đẹp'}`, 2800); }, 600);
    setTimeout(broadcast, 700);
  }
  function broadcast() {
    const f = F(), se = season();
    const wx = { rain: XMAS ? ['今天下雪。', 'jīntiān xià xuě', 'Hôm nay tuyết rơi. Cây tự được tưới.'] : ['今天下雨。', 'jīntiān xià yǔ', 'Hôm nay trời mưa. Cây tự được tưới.'], fog: ['今天有雾。', 'jīntiān yǒu wù', 'Hôm nay có sương mù. Đi đường cẩn thận nhé.'], wind: ['今天刮风。', 'jīntiān guā fēng', 'Hôm nay gió to. Mặc ấm vào!'], cloud: ['今天多云。', 'jīntiān duōyún', 'Hôm nay nhiều mây.'], sun: ['今天是晴天。', 'jīntiān shì qíngtiān', 'Hôm nay trời nắng.'] }[f.wx];
    const lines = [ln('大家早上好！', 'dàjiā zǎoshang hǎo', `Chào buổi sáng cả làng! (Ngày ${se.n} · 星期${WD[se.wd][0]} · ${WD[se.wd][1]})`, { who: '📢 大喇叭 dà lǎba · loa làng', icon: '📢' }), ln(wx[0], wx[1], wx[2], { who: '📢 大喇叭', icon: '📢' })];
    if (f.mail.story) lines.push(ln('你有一封信！', 'nǐ yǒu yì fēng xìn', 'Bạn có một lá thư! (xem hòm thư cạnh nhà)', { who: '📢 大喇叭', icon: '📢' }));
    if (XDAY) lines.push(ln('圣诞快乐！', 'Shèngdàn kuàilè', 'Giáng sinh vui vẻ!', { who: '📢 大喇叭', icon: '🎄' })); if (CJ === 2) lines.push(ln('新年快乐！恭喜发财！', 'Xīnnián kuàilè! Gōngxǐ fācái!', 'Chúc mừng năm mới! Chúc cả làng phát tài! (người lớn trong làng có lì xì cho bạn)', { who: '📢 大喇叭', icon: '🧧' })); if (DZDAY) lines.push(ln('今天是冬至！大家吃饺子吧！', 'jīntiān shì Dōngzhì! dàjiā chī jiǎozi ba!', 'Hôm nay là Đông chí! Cả làng ăn sủi cảo nhé! (ghé thím Bàn có quà)', { who: '📢 大喇叭', icon: '🥟' }));
    dialog(null, lines);
  }
  function stepTime(dt) {
    const f = F(); if (LOCK || DLG || modalOpen || CUT || f._ending) return;
    if (!(SIT && f.t > 1425)) f.t += dt * 10 / SEC10 * (SIT ? .6 : 1);
    if (f.t >= 1440 && !f._late) { f._late = 1; toast('🌙 半夜了 bànyè le · khuya rồi, về nhà ngủ thôi (2:00 sẽ ngủ gục)'); }
    if (f.t >= DAYEND) endDay(true);
    const k = f.t < 600 ? 'morning' : f.t < 1080 ? 'day' : 'night'; music(k);
  }

  /* ================= dân làng ================= */
  function greet() { const f = F(); return CJ === 2 ? ln('新年快乐！', 'Xīnnián kuàilè', 'Chúc mừng năm mới!') : DZDAY ? ln('冬至快乐！', 'Dōngzhì kuàilè', 'Đông chí vui vẻ!') : XDAY ? ln('圣诞快乐！', 'Shèngdàn kuàilè', 'Giáng sinh vui vẻ!') : f.t < 720 ? ln('早上好！', 'zǎoshang hǎo', 'Chào buổi sáng!') : f.t < 1080 ? ln('下午好！', 'xiàwǔ hǎo', 'Chào buổi chiều!') : ln('晚上好！', 'wǎnshang hǎo', 'Chào buổi tối!'); }
  function line(k) {
    const f = F(), pool = BASIC.slice(); if (f.wx === 'fog') pool.push(['今天有雾，看不清楚。', 'jīntiān yǒu wù, kàn bu qīngchu.', 'Hôm nay sương mù, nhìn không rõ.']); if (f.wx === 'wind') pool.push(['今天风很大。', 'jīntiān fēng hěn dà.', 'Hôm nay gió to lắm.']); if (RB()) pool.push(['你看见彩虹了吗？', 'nǐ kànjiàn cǎihóng le ma?', 'Cháu thấy cầu vồng chưa?']); if (f.wx === 'rain') pool.push(XMAS ? ['今天下雪了。', 'jīntiān xià xuě le', 'Hôm nay tuyết rơi rồi.'] : ['今天下雨了。', 'jīntiān xià yǔ le', 'Hôm nay trời mưa rồi.']);
    if (XMAS) pool.push(...XLINES, ...XLINES); if (DZDAY) pool.push(...DZLINES, ...DZLINES, ...DZLINES); if (CJ) { const cl = CJ === 2 ? CJLINES2 : CJLINES; pool.push(...cl, ...cl); }
    pool.push(NPCS[k].intro);
    CH.forEach((c, i) => { if (f.st.done[c.u] || i === f.st.ch) ((UNIT(c.u) || {}).s || []).forEach(s => { const [hz, py, vi] = s.split('|'); pool.push([hz.replace(/\//g, ''), py, vi]); }); });
    const s = pool[(hn(k + f.day + Math.floor(f.t / 60)) + Math.floor(Math.random() * 3)) % pool.length]; return ln(s[0], s[1], s[2]);
  }
  async function talk(k) { found('人');
    const f = F(), n = NPC[k]; if (n) { const dx = P.x - n.x, dy = P.y - n.y; n.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); n.path = null; n.wt = 4; }
    if (k === 'chen' && f.day >= 2 && !f.q.rod && f.q.arrived) return chenRod();
    if (f.q.arrived) { f.tk2 = f.tk2 || {}; if (f.tk2[k] !== f.day) { f.tk2[k] = f.day; dProg('talk'); } }
    vBin('n_' + k); if (await storyTalk(k)) return;
    const first = f.talk[k] !== f.day; if (first) { f.talk[k] = f.day; fr(k, 10); xp(1); if (k === 'mei' && perk('mei')) { f.en = Math.min(EN_MAX, f.en + 15); FLOATS.push({ t: '+15 体力', s: 'nói chuyện vui quá', x: P.x, y: P.y - 1.6, life: 1.6 }); } }
    if (f.met[k] && await npcStory(k)) return;
    if (f.met[k] && await heartEvent(k)) return;
    const lines = [];
    if (!f.met[k]) { f.met[k] = 1; lines.push(ln('你好！', 'nǐ hǎo', 'Xin chào!'), ln(...NPCS[k].intro)); const c = Object.keys(f.met).length; if (c <= MEET_N) setTimeout(() => toast(`🤝 Đã làm quen ${c}/${MEET_N} người${c === MEET_N ? ' · 📔 nhật ký của bà có trang mới!' : ''}`), 400); snd('ok'); }
    else lines.push(greet(), line(k));
    if (XMAS && f.xg[k] !== XYEAR) { const gid = ['pingguo', 'tang', 'baozi', 'pingguo'][hn(k) % 4]; if (add(gid, 1)) { f.xg[k] = XYEAR; fr(k, 30); lines.push(ln('圣诞快乐！这是给你的礼物。', 'Shèngdàn kuàilè! zhè shì gěi nǐ de lǐwù', 'Giáng sinh vui vẻ! Đây là quà cho cháu.', { note: `🎁 Nhận <b class="zh">${IT[gid].hz}</b> ${IT[gid].py} (${IT[gid].vi})${gid === 'pingguo' ? ' · đêm 平安夜 (24/12) người Trung Quốc tặng nhau táo 苹果 vì 苹 píng đọc giống 平安 píng\'ān (bình an)' : ''}`, fn: () => snd('lvl') })); } }
    if (DZDAY && k === 'pang' && f.dz !== XYEAR && add('jiaozi', 3)) { f.dz = XYEAR; fr(k, 30); lines.push(ln('冬至快乐！这是我包的饺子，给你。', 'Dōngzhì kuàilè! zhè shì wǒ bāo de jiǎozi, gěi nǐ.', 'Đông chí vui vẻ! Đây là sủi cảo thím gói, cho cháu.', { note: '🥟 Nhận 3 <b class="zh">饺子</b> jiǎozi (sủi cảo) · ăn để hồi <b class="zh">体力</b> tǐlì', fn: () => snd('lvl') }), ln('北方人冬至吃饺子，南方人吃汤圆。', 'běifāng rén Dōngzhì chī jiǎozi, nánfāng rén chī tāngyuán.', 'Người miền Bắc ăn sủi cảo vào Đông chí, người miền Nam ăn chè trôi nước.'), ln('天黑得早，早点回家吃饺子！', 'tiān hēi de zǎo, zǎo diǎn huí jiā chī jiǎozi!', 'Trời tối sớm, về nhà sớm ăn sủi cảo nhé!')); DZWORDS.forEach(w => { if (!f.seen[w[0]]) see(w[0], w[1], w[2]); }); } if (CJ === 2 && !['mei', 'hu', 'you'].includes(k) && (f.hb || {})[k] !== new Date().getFullYear()) { const v = [66, 88][hn(k) % 2]; f.hb = f.hb || {}; f.hb[k] = new Date().getFullYear(); f.gold += v; fr(k, 30); lines.push(ln('新年快乐！这是给你的红包。', 'Xīnnián kuàilè! zhè shì gěi nǐ de hóngbāo.', 'Chúc mừng năm mới! Đây là lì xì cho cháu.', { note: `🧧 Nhận ${v}元 lì xì · <b class="zh">红包</b> hóngbāo`, fn: () => snd('coin') }), ln('恭喜发财！', 'gōngxǐ fācái!', 'Chúc phát tài!')); CJWORDS.forEach(w => { if (!f.seen[w[0]]) see(w[0], w[1], w[2]); }); } const r = f.req; if (r && r.acc && !r.done && r.k === k) lines.push(ln(`我要${NUM[r.n][0]}个${IT[r.id].hz}。`, `wǒ yào ${NUM[r.n][1]} gè ${IT[r.id].py}`, `Tôi cần ${r.n} ${IT[r.id].vi}.`));
    if (false) lines.push(ln('晚上六点来学校上课吧！', 'wǎnshang liù diǎn lái xuéxiào shàngkè ba', '6 giờ tối đến trường học nhé! (18:00–21:00, trừ Chủ nhật)'));
    const h = held(), hi = h && IT[h.id], btns = [];
    if (r && r.acc && !r.done && r.k === k && h && h.id === r.id && h.n >= r.n) btns.push({ t: `📦 Giao ${r.n} <span class="zh">${hi.hz}</span> <span class="py">${hi.py}</span> ${esc(hi.vi)}`, v: 'deliver' });
    if (hi && !hi.tool && f.gift[k] !== f.day) btns.push({ t: `🎁 Tặng <span class="zh">${hi.hz}</span> <span class="py">${hi.py}</span> ${esc(hi.vi)}`, v: 'gift' });
    if (btns.length) btns.push({ t: '再见 · Tạm biệt', v: 'bye', alt: 1 });
    const v = await dialog(k, lines, btns);
    if (v === 'gift') gift(k); else if (v === 'deliver') deliver(k);
  }
  function gift(k) {
    const f = F(), h = held(), it = IT[h.id]; f.gift[k] = f.day; take(f.sel, 1);
    const love = LOVE[k] === it.id, bad = BAD.includes(it.id), like = !bad && (it.crop || it.fg || it.food);
    const r = it.dish && !love ? ['真好吃！谢谢你！', 'zhēn hǎochī! xièxie nǐ', 'Ngon thật! Cảm ơn cháu!', 70] : love ? ['太好了！我很喜欢！', 'tài hǎo le! wǒ hěn xǐhuan', 'Tuyệt quá! Tôi rất thích!', 80] : bad ? ['我不喜欢这个。', 'wǒ bù xǐhuan zhège', 'Tôi không thích cái này.', -20] : like ? ['谢谢你！', 'xièxie nǐ', 'Cảm ơn cháu!', 45] : ['谢谢。', 'xièxie', 'Cảm ơn.', 20];
    fr(k, r[3]); if (love) { f.lv = f.lv || {}; f.lv[k] = 1; } xp(1); dProg('gift'); H.save(); snd(love ? 'lvl' : bad ? 'no' : 'ok');
    dialog(k, [ln(r[0], r[1], r[2], { note: `${love ? '💖 Đúng món yêu thích nhất! ' : ''}❤️ ${r[3] > 0 ? '+' : ''}${r[3]}` })]);
  }
  const reward = r => IT[r.id].sell * r.n * 3 + 30;
  function deliver(k) { const r = F().req, it = IT[r.id]; srRun(1, '📦 Món này tiếng Trung là gì?', () => deliver2(k), null, [{ hz: it.hz, py: it.py, vi: it.vi }]); }
  function deliver2(k) {
    const f = F(), r = f.req, v = reward(r); take(f.sel, r.n); f.gold += v; fr(k, 150); xp(5); r.done = 1; H.save(); snd('lvl'); try { H.cheer(); } catch (e) { }
    dialog(k, [ln('太谢谢你了！', 'tài xièxie nǐ le', 'Cảm ơn cháu nhiều lắm!', { note: `+${v}元 · ❤️ +150` })]);
  }
  function rqOpts(r) { // 4 lựa chọn: đúng món đúng số / sai số / sai món
    const R = rnd(hn('rq' + r.d + r.id)), O = Object.values(IT).filter(x => (x.crop || x.fg || x.fish) && x.id !== r.id && x.vi !== IT[r.id].vi), o2 = O[Math.floor(R() * O.length)].id, n2 = r.n === 1 ? 2 : r.n - 1; return [[r.id, r.n], [r.id, n2], [o2, r.n], [o2, n2]].map(x => [R(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]); }
  function rqAns(i, b) { const f = F(), r = f.req, it = IT[r.id], o = rqOpts(r)[i]; if (!o || r.acc) return; if (o[0] !== r.id || o[1] !== r.n) { snd('no'); b.classList.add('bad'); b.disabled = true; srAdd(it.hz, it.py, it.vi, 0); srGrade(it.hz, false); say(`我要${NUM[r.n][0]}个${it.hz}。`); return toast('Chưa đúng. Nghe lại số lượng và tên món nhé 🔊', 2600); } srAdd(it.hz, it.py, it.vi, 1); see(it.hz, it.py, it.vi); f.req.acc = 1; f.req.d = f.day; H.save(); snd('ok'); toast('✅ Đọc hiểu đúng, đã nhận việc'); see('接受', 'jiēshòu', 'nhận, chấp nhận'); board(); }
  function board() {
    const f = F(), r = f.req;
    if (!r || r.done) return modal(`<h3>📋 公告栏 <span class="py">gōnggàolán</span> · Bảng việc</h3><p>Hôm nay hết việc rồi, mai quay lại nhé.</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const it = IT[r.id], n = NUM[r.n], s = [`${NPCS[r.k].n}：我要${n[0]}个${it.hz}。`, `${NPCS[r.k].py}: wǒ yào ${r.n === 1 ? 'yí' : n[1]} gè ${it.py}`, `${NPCS[r.k].vi.split(' · ')[0]}: Tôi cần ${r.n} ${it.vi}.`];
    modal(`<h3>📋 公告栏 <span class="py">gōnggàolán</span> · Bảng việc làng</h3>${r.acc ? sayL(s) : `<div class="fw-line" data-novi><div class="fw-row"><span class="zh big2">${zhHTML(s[0])}</span><button class="fw-say sm" data-k="sayw" data-hz="${esc(s[0])}">🔊</button></div><div class="py">${esc(s[1])}</div></div><p><b>Họ cần gì?</b> Đọc hiểu đúng thì được nhận việc.</p><div class="fw-chips">${rqOpts(r).map((o, i) => `<button data-k="rqa" data-i="${i}"><img src="${icon(o[0])._url}" alt="" width="24" height="24"><small>${o[1]} ${esc(IT[o[0]].vi)}</small></button>`).join('')}</div>`}<p>报酬 <span class="py">bàochou</span> (tiền công): <b>${reward(r)}元</b> · ❤️ +150 · ${r.acc ? 'hạn 3 ngày' : 'nhận trong hôm nay'}</p>${r.acc ? '<p>✅ Đã nhận. Cầm đủ hàng trên tay rồi tới nói chuyện với người nhờ.</p>' : ''}<button class="fw-btn alt" data-k="x">Đóng</button>`);
    say(s[0].split('：')[1]); see('我要', 'wǒ yào', 'tôi cần, tôi muốn');
  }
  const sayL = (s, open) => `<div class="fw-line"><div class="fw-row"><span class="zh big2">${zhHTML(s[0])}</span><button class="fw-say sm" data-k="sayw" data-hz="${esc(s[0])}">🔊</button></div><div class="py">${esc(s[1])}</div><div class="vi2 rv${open === 0 ? '' : ' on'}" data-k="rv"><em>👁 bấm để xem nghĩa</em><span>${esc(s[2])}</span></div></div>`;
  function shop() {
    const f = F(), se = season().i, list = Object.values(IT).filter(x => x.seedOf && IT[x.seedOf].se === se);
    modal(`<div class="fw-shead"><img src="${BASE}f/liu.png"><div><h3>🏪 商店 <span class="py">shāngdiàn</span> · Tiệm bà Lưu · 💰 ${f.gold}元</h3>${sayL(['欢迎！你要买什么？', 'huānyíng! nǐ yào mǎi shénme', 'Chào mừng! Cháu muốn mua gì?'])}</div></div><div class="fw-shop">${list.map(s => { const c = IT[s.seedOf]; return `<div class="fw-it"><img src="${icon(c.id)._url}"><div><b class="zh">${s.hz}</b> <span class="py">${s.py}</span><small class="rv on" data-k="rv"><em>👁 nghĩa?</em><span>${esc(s.vi)} · ${c.days} ngày · bán ${c.sell}元</span></small></div><button data-k="buy" data-id="${s.id}" data-n="1" ${f.gold < SEEDP(s) ? 'disabled' : ''}>${SEEDP(s)}元</button><button data-k="buy" data-id="${s.id}" data-n="5" ${f.gold < SEEDP(s) * 5 ? 'disabled' : ''}>×5</button></div>`; }).join('')}</div><p class="py">Mỗi lần mua, bạn nói «我要买… wǒ yào mǎi» = tôi muốn mua…</p><button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button>`);
    say('欢迎！你要买什么？'); see('买', 'mǎi', 'mua');
  }
  function buy(id, n) { const f = F(), s = IT[id]; if (f.gold < SEEDP(s) * n) return; if (!add(id, n)) return; f.gold -= SEEDP(s) * n; snd('coin'); say(`我要买${NUM[n][0]}个${IT[s.seedOf].hz}种子`); see('我要买', 'wǒ yào mǎi', 'tôi muốn mua'); H.save(); shop(); }
  function bunShop() {
    const f = F(); modal(`<div class="fw-shead"><img src="${BASE}f/pang.png"><div><h3>🥟 包子铺 <span class="py">bāozipù</span> · 💰 ${f.gold}元</h3>${sayL(['包子！热乎乎的包子！', 'bāozi! rèhūhū de bāozi', 'Bánh bao! Bánh bao nóng hổi đây!'])}</div></div><div class="fw-shop"><div class="fw-it"><img src="${icon('baozi')._url}"><div><b class="zh">包子</b> <span class="py">bāozi</span><small>bánh bao · +50 thể lực (体力)</small></div><button data-k="bun" ${f.gold < BUNP() ? 'disabled' : ''}>${BUNP()}元</button></div>${f.q.cook2 ? `<div class="fw-it"><img src="${icon('mianfen')._url}"><div><b class="zh">面粉</b> <span class="py">miànfěn</span><small>bột mì · để nấu 饺子, 面条儿, 包子</small></div><button data-k="flour" ${f.gold < 25 ? 'disabled' : ''}>25元</button></div>` : ''}</div><button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button>`);
    say('包子');
  }
  function bun() { const f = F(); if (f.gold < BUNP()) return toast('Không đủ tiền'); if (!add('baozi', 1)) return; f.gold -= BUNP(); snd('coin'); say('我要一个包子'); H.save(); bunShop(); toast('🥟 包子 bāozi +1 · chọn nó trên thanh đồ rồi bấm lần nữa để ăn (吃 chī)'); }
  function flour() { const f = F(); if (f.gold < 25 || !add('mianfen', 1)) return; f.gold -= 25; snd('coin'); say('我要面粉'); see('面粉', 'miànfěn', 'bột mì'); H.save(); bunShop(); }
  function medShop() {
    const f = F(); modal(`<div class="fw-shead"><img src="${BASE}f/zhou.png"><div><h3>🌿 药店 <span class="py">yàodiàn</span> · Hiệu thuốc thầy Chu · 💰 ${f.gold}元</h3>${sayL(['累了吗？喝补药吧。', 'lèi le ma? hē bǔyào ba', 'Mệt rồi à? Uống thuốc bổ đi.'])}</div></div><div class="fw-shop"><div class="fw-it"><img src="${icon('buyao')._url}"><div><b class="zh">补药</b> <span class="py">bǔyào</span><small>thuốc bổ · +100 体力 (gần đầy thể lực)</small></div><button data-k="med" ${f.gold < MEDP() ? 'disabled' : ''}>${MEDP()}元</button></div></div><button class="fw-btn alt" data-k="x">谢谢 · Cảm ơn</button>`); say('累了吗？喝补药吧。', 'zhou');
  }
  function med() { const f = F(); if (f.gold < MEDP() || !add('buyao', 1)) return; f.gold -= MEDP(); snd('coin'); see('补药', 'bǔyào', 'thuốc bổ'); H.save(); medShop(); toast('🌿 补药 +1 · bấm 2 lần trên thanh đồ để uống'); }
  function smithView() {
    const f = F(), st = have('shitou'), mu = have('mutou'), ok = !f.q.can2 && f.gold >= 400 && st >= 5 && mu >= 5;
    modal(`<div class="fw-shead"><img src="${BASE}f/zhang.png"><div><h3>⚒️ 铁匠铺 <span class="py">tiějiangpù</span> · Lò rèn lão Trương · 💰 ${f.gold}元</h3>${sayL(['我会做工具！', 'wǒ huì zuò gōngjù', 'Tôi biết làm dụng cụ!'])}</div></div><div class="fw-shop"><div class="fw-it${f.q.can2 ? ' lock' : ''}"><img src="${icon('shuihu')._url}"><div><b class="zh">大水壶</b> <span class="py">dà shuǐhú</span><small>bình tưới lớn · một lần tưới 3 ô · chứa 80 nước</small><div class="ing"><span class="${f.gold >= 400 ? 'ok' : 'no'}">400元</span> + <span class="${st >= 5 ? 'ok' : 'no'}"><b class="zh">石头</b>×5<small>(${st})</small></span> + <span class="${mu >= 5 ? 'ok' : 'no'}"><b class="zh">木头</b>×5<small>(${mu})</small></span></div></div><button data-k="smith" ${ok ? '' : 'disabled'}>${f.q.can2 ? '✅' : '升级'}</button></div>${sprRow()}</div><p class="py">升级 shēngjí = nâng cấp. 石头 đá và 木头 gỗ có được khi dọn ruộng bằng cuốc chim, rìu.</p><button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button>`); say('我会做工具！', 'zhang');
  }
  function smith() { const f = F(); if (f.q.can2 || f.gold < 400 || have('shitou') < 5 || have('mutou') < 5) return; f.gold -= 400; useUp('shitou', 5); useUp('mutou', 5); f.q.can2 = 1; f.can = 80; snd('lvl'); confetti(); say('升级'); see('升级', 'shēngjí', 'nâng cấp'); bar(); H.save(); smithView(); toast('💧 Bình tưới lớn! Mỗi lần tưới thêm 2 ô bên cạnh, chứa 80 nước', 5000); }
  function askEat() { const it = heldIt(); modal(`<h3>吃 <span class="py">chī</span> · Ăn</h3><div class="fw-row"><img class="ic48" src="${icon(it.id)._url}"><div><span class="zh big2">${it.hz}</span> <span class="py">${it.py}</span><div>${esc(it.vi)} · +${it.food} 体力 tǐlì (thể lực)</div></div></div><div class="fw-row"><button class="fw-btn" data-k="eat">吃！ Ăn</button><button class="fw-btn alt" data-k="x">Thôi</button></div>`); }
  function eat() { const f = F(), it = heldIt(); if (!it || !it.food) return modal(''); found('口'); f.en = Math.min(EN_MAX, f.en + it.food); take(f.sel, 1); snd('pick'); say('好吃'); FLOATS.push({ t: '好吃！ hǎochī', s: 'ngon quá!', x: P.x, y: P.y - 1.4, life: 2 }); see('好吃', 'hǎochī', 'ngon'); H.save(); modal(''); }
  function ship() { snd('coin'); const f = F(), h = held(), it = IT[h.id]; const b = f.bin.find(x => x.id === h.id); if (b) b.n += h.n; else f.bin.push({ id: h.id, n: h.n }); f.inv[f.sel] = null; bar(); toast(`📦 ${it.hz} ${it.py} (${it.vi}) ×${h.n} vào thùng · tiền về khi bạn đi ngủ`); say(it.hz); burst(11.5, 6.3, ['#ffd23f', '#fff'], 8, { g: 60 }); dProg('ship'); H.save(); }
  function binView() {
    const f = F(), tot = f.bin.reduce((a, x) => a + IT[x.id].sell * x.n, 0);
    modal(`<h3>📦 Thùng bán hàng</h3><p>Chọn món trên thanh đồ rồi bấm vào thùng để bỏ vào. Tối đi ngủ, người thu mua lấy hàng và trả tiền.</p>${f.bin.length ? `<div class="fw-list">${f.bin.map(x => `<div><img src="${icon(x.id)._url}"> <span class="zh">${IT[x.id].hz}</span> ×${x.n} <small>${IT[x.id].sell * x.n}元</small></div>`).join('')}</div><p>Dự kiến: <b>${tot}元</b></p>` : '<p>Thùng đang trống.</p>'}<button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function sentences() { const out = []; CH.filter(c => F().st.done[c.u]).forEach(c => ((UNIT(c.u) || {}).s || []).forEach(s => { const [hz, py, vi] = s.split('|'); out.push({ hz: hz.replace(/\//g, ''), py, vi }); })); return out.length >= 3 ? out : BASIC.map(([hz, py, vi]) => ({ hz, py, vi })); }
  const LETTERS = { chen: [['今天来河边找我。我有东西给你。', 'jīntiān lái hébiān zhǎo wǒ. wǒ yǒu dōngxi gěi nǐ', 'Hôm nay ra bờ sông tìm chú. Chú có cái này cho cháu.'], '陈叔', 'Chú Trần đang ở bờ sông phía đông làng (cạnh quán trà).'],
    li: [['晚上六点来学校上课吧！', 'wǎnshang liù diǎn lái xuéxiào shàngkè ba', '6 giờ tối đến trường học nhé!'], '李老师', 'Trường 学校 là ngôi nhà mái vàng ở dãy phố. Lớp 18:00–21:00.'] };
  function mail() {
    const f = F(), L = f.mail && f.mail.story && LETTERS[f.mail.story];
    if (L) { const [s, who, tip] = L; f.mail.story = null; f.mail.read = true; H.save(); snd('open'); return modal(`<h3>✉️ 信 <span class="py">xìn</span> · Thư gửi bạn</h3><div class="fw-letter">${sayL(s, f.day <= 3)}<p style="text-align:right" class="zh">——${who}</p></div><p class="tip">${tip}</p><button class="fw-btn" data-k="x">Đã hiểu ▸</button>`); }
    if (f.mail && f.mail.read && f.mail.d === f.day) return modal(`<h3>✉️ 邮箱 <span class="py">yóuxiāng</span></h3><p>Hôm nay đọc thư rồi.</p>${sayL(['明天见！', 'míngtiān jiàn', 'Mai gặp lại!'])}<button class="fw-btn alt" data-k="x">Đóng</button>`);
    const ss = sentences(), s = ss[hn('m' + f.day) % ss.length], os = shuf([s, ...shuf(ss.filter(x => x.vi !== s.vi)).slice(0, 2)]);
    Q = { mail: true, s, os, answered: false };
    modal(`<h3>✉️ Thư hôm nay</h3><div class="fw-two"><div class="fw-q"><div class="big" style="font-size:30px">${esc(s.hz)}</div><div class="py">${esc(s.py)}</div><button class="fw-say" data-k="says">🔊</button><p>Thư viết gì?</p></div><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="mans" data-i="${i}">${esc(o.vi)}</button>`).join('')}<div class="fw-fb"></div></div></div>`);
    setTimeout(() => say(s.hz), 250);
  }
  function mans(i) {
    if (!Q || Q.answered) return; Q.answered = true; const f = F(), ok = Q.os[i] === Q.s, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x === Q.s) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    f.mail = { d: f.day, read: true }; if (ok) { f.gold += 30; xp(2); } see(Q.s.hz, Q.s.py, Q.s.vi); H.save(); snd(ok ? 'ok' : 'no');
    el.querySelector('.fw-m .fw-fb').innerHTML = (ok ? '✅ Hiểu thư rồi! +30元' : '❌ Nghĩa đúng: ' + esc(Q.s.vi)) + '<button class="fw-btn" data-k="x">Xong</button>';
  }
  function xmasTree() {
    const f = F(), open = f.xmasGift !== f.day; snd('lvl');
    modal(`<h3>🎄 圣诞树 <span class="py">Shèngdànshù</span> · Cây thông Noel của làng</h3>${sayL(['圣诞快乐！新年快乐！', 'Shèngdàn kuàilè! Xīnnián kuàilè!', 'Giáng sinh vui vẻ! Chúc mừng năm mới!'])}
      <p class="py">Từ vựng Giáng sinh (bấm để nghe):</p><div class="fw-chips">${XWORDS.map(w => `<button data-k="sayw" data-hz="${esc(w[0])}"><span class="zh">${esc(w[0])}</span><small>${esc(w[1])} · ${esc(w[2])}</small></button>`).join('')}</div>
      <div class="fw-row">${open ? '<button class="fw-btn" data-k="xgift">🎁 Mở quà dưới gốc cây (礼物)</button>' : '<p>🎁 Hôm nay mở quà rồi, mai quay lại nhé!</p>'}<button class="fw-btn alt" data-k="x">Đóng</button></div>`);
    say('圣诞快乐'); XWORDS.forEach(w => { if (!f.seen[w[0]]) see(w[0], w[1], w[2]); });
  }
  function xgift() {
    const f = F(); if (f.xmasGift === f.day) return; const pool = [['pingguo', 2], ['tang', 3], ['s_caomei', 3], ['baozi', 2], ['s_baicai', 3], ['s_tudou', 2]], [id, n] = pool[hn('xg' + f.day) % pool.length];
    if (!add(id, n)) return; f.xmasGift = f.day; f.gold += 50; xp(2); H.save(); snd('lvl'); burst(44, 12.5, ['#ffd23f', '#ff3b30', '#fff', '#34c759'], 24, { up: 120, sp: 120, life: 1 }); try { H.cheer(); } catch (e) { }
    modal(`<h3>🎁 圣诞礼物 <span class="py">Shèngdàn lǐwù</span> · Quà Giáng sinh</h3><div class="fw-row"><img class="ic48" src="${icon(id)._url}"><div><span class="zh big2">${IT[id].hz}</span> <span class="py">${IT[id].py}</span><div>${esc(IT[id].vi)} ×${n} · +50元</div></div></div>${sayL(['谢谢圣诞老人！', 'xièxie Shèngdàn lǎorén', 'Cảm ơn ông già Noel!'], 1)}<button class="fw-btn" data-k="x">Tuyệt! ▸</button>`); say(IT[id].hz);
  }
  /* nhật ký của bà */
  function diaryKnown(s) { const f = F(), ps = seg(s).filter(p => p.d), kn = ps.filter(p => (f.seen[p.w] || {}).n >= 2 || f.st.learned[p.w]); return [kn.length, ps.length]; }
  function diary(pg) {
    const f = F(); f.q.diary = 1; pg = Math.max(0, Math.min(DIARY.length - 1, pg)); const D = DIARY[pg], open = D.need(f);
    let kn = 0, tot = 0; if (open) D.s.forEach(s => { const [a, b] = diaryKnown(s[0]); kn += a; tot += b; });
    const pct = tot ? Math.round(kn / tot * 100) : 0;
    const body = open ? D.s.map(s => `<div class="fw-dl"><span class="zh">${zhHTML(s[0])}</span><button class="fw-say sm" data-k="sayw" data-hz="${esc(s[0])}">🔊</button><div class="py rv" data-k="rv"><em>👁 pinyin + nghĩa</em><span>${esc(s[1])}<br><b>${esc(s[2])}</b></span></div></div>`).join('')
      : `<p class="blur">${'▒'.repeat(24)}</p><p>🔒 Trang này còn nhoè. Mở khi: <b>${esc(D.lock)}</b></p>`;
    modal(`<h3>📔 日记 <span class="py">rìjì</span> · Nhật ký của bà · trang ${pg + 1}/${DIARY.length}</h3><div class="fw-diary">${body}</div>${open ? `<div class="fw-meter"><i style="width:${pct}%"></i><span>Bạn đọc hiểu ${pct}% trang này · bấm từng chữ để học</span></div>` : ''}
      <div class="fw-row">${pg > 0 ? `<button class="fw-btn alt" data-k="dpg" data-i="${pg - 1}">◂ Trang trước</button>` : ''}${pg < DIARY.length - 1 ? `<button class="fw-btn alt" data-k="dpg" data-i="${pg + 1}">Trang sau ▸</button>` : ''}</div><button class="fw-btn" data-k="x">Đóng sổ</button>`);
    snd('open');
  }

  /* ================= lớp học của cô Lý (HSK1) ================= */
  const who = () => `<span class="zh">李老师</span> <span class="py">Lǐ lǎoshī</span>`;
  let modalOpen = false;
  function cardX(c) { if (!c || !c.isConnected || c.querySelector('.fw-cx') || c.scrollHeight <= c.clientHeight + 6) return; const x = c.querySelector('[data-k="x"]'); if (!x || x.getBoundingClientRect().bottom < c.getBoundingClientRect().bottom) return; // bảng dài phải cuộn: luôn có ✕ ở góc, khỏi cuộn xuống đáy mới đóng được
    c.insertAdjacentHTML('afterbegin', '<div class="fw-cx"><button data-k="x" aria-label="Đóng">✕</button></div>'); }
  function modal(html) { if (!el) return; const m = el.querySelector('.fw-m'); if (html) { hMenu(0); qFold(); if (!modalOpen) toastCut(1800); } modalOpen = !!html; m.innerHTML = html ? `<div class="fw-card">${html}</div>` : ''; m.hidden = !html; if (html) requestAnimationFrame(() => cardX(m.firstChild)); JOY.on = false; Object.keys(keys).forEach(k => keys[k] = false); }
  function opts(w, pool) {
    const df = x => x.hz !== w.hz && x.vi !== w.vi && x.py !== w.py; let P2 = (pool || learnedList()).filter(df); // khác cả cách đọc: 他/她/它 nghe giống nhau
    if (P2.length < 3) P2 = P2.concat(allWords().filter(x => df(x) && !P2.includes(x)));
    const seen = {}; P2 = shuf(P2).filter(x => !seen[x.hz] && !seen['v' + x.vi] && !seen['p' + x.py] && (seen[x.hz] = seen['v' + x.vi] = seen['p' + x.py] = 1)); // không có hai ô giống nhau (星期日/星期天)
    return shuf([w, ...P2.slice(0, 3)]);
  }
  // kiểu câu: mean (chữ→nghĩa) · listen (nghe→chữ) · lmean (nghe→nghĩa) · pick (nghĩa→chữ) · tone (nghe→thanh) · cloze (điền vào câu). o.ng = chỉ luyện, không ghi điểm sổ ôn
  function ask(w, head, done, pool, ty, o) {
    let type = ty || askTy(w), os = opts(w, pool), S = null; if (type === 'cloze' && !(S = sentWith(w.hz, 3))) type = 'pick';
    if (type === 'tone') { const t = toneSet(w); if (t) os = t.L.map((p, i) => ({ hz: p === t.ok ? w.hz : '~' + i, h: esc(p) })); else type = 'listen'; }
    Q = { w, os, done, answered: false, ty: type, s: S, ng: o && o.ng, t0: Date.now() };
    const top = type === 'mean' ? `<div class="big">${esc(w.hz)}</div><div class="py">${esc(w.py)}</div><button class="fw-say" data-k="say">🔊</button><p>Nghĩa là gì?</p>`
      : type === 'listen' ? `<button class="fw-say lg" data-k="say">🔊</button><p>Nghe và chọn chữ đúng</p>` : type === 'lmean' ? `<button class="fw-say lg" data-k="say">🔊</button><p>Nghe và chọn nghĩa</p>`
      : type === 'tone' ? `<button class="fw-say lg" data-k="say">🔊</button><div class="vi">${esc(w.vi)}</div><p>Nghe kỹ thanh điệu, chọn cách đọc đúng</p>`
      : type === 'cloze' ? `<div class="fs-tk">${tkHTML(S.tk, w.hz)}</div><p>${esc(S.vi)}</p><p class="tip">Chọn từ còn thiếu</p>` : `<div class="vi">${esc(w.vi)}</div><p>Chữ nào có nghĩa này?</p>`;
    const ob = o => o.h ? `<b>${o.h}</b>` : type === 'mean' || type === 'lmean' ? esc(o.vi) : `<span class="zh">${esc(o.hz)}</span> <span class="py">${esc(o.py)}</span>`;
    modal(`${/^<div/.test(head) ? head : `<h3>${head}</h3>`}<div class="fw-two fs-k"><div class="fw-q">${top}</div><div class="fw-opts${os.length === 4 ? ' g2' : ''}">${os.map((o, i) => `<button class="fw-opt" data-k="ans" data-i="${i}">${ob(o)}</button>`).join('')}<div class="fw-fb"></div></div></div>`);
    const q = Q; if (type !== 'pick' && type !== 'cloze') setTimeout(() => Q === q && say(w.hz), 250);
  }
  function answer(i) {
    if (!Q || Q.answered) return; Q.answered = true;
    const o = Q.os[i], ok = o.hz === Q.w.hz, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x.hz === Q.w.hz) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    if (Q.ty === 'cloze') { const b = el.querySelector('.fw-m .fs-w.bl'); if (b) b.outerHTML = tkHTML([Q.w.hz]); say(Q.s.hz, Q.s.sp); } else say(Q.w.hz); snd(ok ? 'ok' : 'no'); Q.res = ok; if (!Q.ng && !srAdd(Q.w.hz, Q.w.py, Q.w.vi, ok ? 1 : 0)) srGrade(Q.w.hz, ok, { hard: Date.now() - Q.t0 > 12000 });
    const tp = !ok && tipOf(Q.w.hz); el.querySelector('.fw-m .fw-fb').innerHTML = (ok ? '✅ Đúng! ' : '❌ Chưa đúng. ') + `<span class="zh">${esc(Q.w.hz)}</span> <span class="py">${esc(Q.w.py)}</span> = ${esc(Q.w.vi)}${tp ? `<p class="fs-tip">💡 ${esc(tp)}</p>` : ''}<button class="fw-btn" data-k="next">Tiếp ▸</button>`;
  }
  function lesson(ci) {
    const f = F(), c = CH[ci], u = UNIT(c.u);
    if (!u) return modal(`<h3>Chưa tải được bài</h3><p>Trang đang dùng bản cũ. Bấm để tải lại.</p><button class="fw-btn" onclick="location.reload()">🔄 Tải lại trang</button><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const ps = parts(u), pi = f.st.part || 0;
    if (pi === 0 && !f.st.seenIntro) return modal(`<div class="fw-shead"><img src="${BASE}f/li.png"><div><h3>🏫 学校 · ${who()} · Bài ${ci + 1}: ${esc(c.t)}</h3>${sayL(['同学们好！我们上课吧。', 'tóngxuémen hǎo! wǒmen shàngkè ba', 'Chào các em! Chúng ta vào học nhé.'], 1)}</div></div><p class="py">Bài ${u.b} sách HSK1: ${esc(u.t)} · ${ps.length} phần${(window.DIALOG || {})[u.id] ? ' + hội thoại' : ''} · mỗi phần mất 40 phút trong game · thưởng 100元</p><button class="fw-btn" data-k="les" data-i="${ci}" data-a="go">Bắt đầu học ▸</button><button class="fw-btn alt" data-k="x">Để lát nữa</button>`);
    if (pi < ps.length) return teach(ci, pi, 0);
    return dialogL(ci, 0);
  }
  function teach(ci, pi, wi) {
    const c = CH[ci], ps = parts(UNIT(c.u)), W = ps[pi], w = W[wi];
    if (!w) return quiz(ci, pi);
    SC = { ci, pi, wi }; see(w.hz, w.py, w.vi);
    const dots = W.map((_, i) => `<i class="${i <= wi ? 'on' : ''}"></i>`).join('');
    modal(`<h3>${who()} dạy · phần ${pi + 1}/${ps.length} <span class="dots">${dots}</span></h3><div class="fw-two"><div class="fw-q"><div class="big">${esc(w.hz)}</div><div class="py lg">${esc(w.py)}</div><button class="fw-say" data-k="sayw" data-hz="${esc(w.hz)}">🔊</button></div>
      <div><div class="vi">${esc(w.vi)}</div>${hv(w.hz)}<p class="tip">${tipOf(w.hz) ? '💡 ' + esc(tipOf(w.hz)) + ' ' : ''}Nghe và đọc to theo 2 lần.</p><button class="fw-btn" data-k="tnext">${wi + 1 < W.length ? 'Từ tiếp ▸' : 'Kiểm tra phần này ▸'}</button></div></div>`);
    setTimeout(() => say(w.hz), 200);
  }
  function hv(hz) { const t = hvOf(hz) || [...hz].map(HVC).filter(Boolean).join(' '); return t ? `<p class="py">Hán Việt: ${esc(t)}</p>` : ''; }
  function quiz(ci, pi) {
    const c = CH[ci], ps = parts(UNIT(c.u)), W = ps[pi], prev = ps.slice(0, pi).flat();
    const qs = shuf(W).concat(shuf(prev).slice(0, 2)).slice(0, Math.min(6, W.length + 2)), pool = ps.flat().concat(learnedList());
    let i = 0, ok = 0;
    const next = () => {
      if (i >= qs.length) {
        const pass = ok >= Math.ceil(qs.length * .7), f = F();
        if (pass) { W.forEach(w => { f.st.learned[w.hz] = 1; srAdd(w.hz, w.py, w.vi, 1); }); f.st.part = pi + 1; f.gold += 20; xp(4); snd('done'); }
        enterTime(40); H.save(); const late = f.t >= 1250;
        const more = pi + 1 < ps.length ? 'Học phần tiếp ▸' : ((window.DIALOG || {})[c.u] ? 'Sang hội thoại ▸' : 'Hoàn thành bài ▸');
        return modal(`<h3>${pass ? '🎉 Qua phần ' + (pi + 1) + ' · +20元' : '😅 Chưa qua'}</h3><p>Đúng <b>${ok}/${qs.length}</b> câu.${pass ? '' : ' Ôn lại các từ rồi thử lần nữa.'} · bây giờ là ${clock()}</p>${late ? '<p>🌙 Lớp tan rồi, mai 18:00 học tiếp nhé. 明天见！</p>' : ''}
          <div class="fw-row">${late ? '' : pass ? `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="cont">${more}</button>` : `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="retry" data-p="${pi}">Học lại phần này</button>`}<button class="fw-btn alt" data-k="x">Tan học</button></div>`);
      }
      ask(qs[i], `${who()} hỏi · câu ${i + 1}/${qs.length}`, r => { if (r) ok++; i++; next(); }, pool);
    };
    next();
  }
  function dialogL(ci, li) {
    const c = CH[ci], D = (window.DIALOG || {})[c.u];
    if (!D || !D.l || !D.l.length) return finish(ci);
    const L = D.l; if (li >= L.length) return dq(ci);
    const [sp, hz, py, vi] = L[li], me = /^Minh$/i.test(sp);
    SC = { ci, li };
    if (!me) {
      modal(`<h3>💬 Hội thoại · ${esc(String(D.t || '').replace(/^Tập \d+ · /, ''))} <span class="py">${li + 1}/${L.length}</span></h3><div class="fw-line"><b>${esc(sp === 'Lan Lan' ? '李老师' : sp)}:</b> <span class="zh big2">${zhHTML(hz)}</span><div class="py">${esc(py)}</div><div class="vi2">${esc(vi)}</div></div><div class="fw-row"><button class="fw-say" data-k="sayw" data-hz="${esc(hz)}">🔊</button><button class="fw-btn" data-k="dnext">Tiếp ▸</button></div>`);
      setTimeout(() => say(hz), 200);
    } else {
      const others = L.filter(x => x[1] !== hz), all = CH.map(cc => ((window.DIALOG || {})[cc.u] || { l: [] }).l).flat().filter(x => x[1] !== hz);
      const os = shuf([[sp, hz, py, vi], ...shuf(others.length >= 2 ? others : all).slice(0, 2)]);
      Q = { dlg: true, os, right: hz, answered: false };
      modal(`<h3>💬 Đến lượt bạn nói <span class="py">${li + 1}/${L.length}</span></h3><p>Bạn muốn nói: <b>${esc(vi)}</b></p><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="dans" data-i="${i}"><span class="zh">${esc(o[1])}</span><br><span class="py">${esc(o[2])}</span></button>`).join('')}<div class="fw-fb"></div></div>`);
    }
  }
  function dans(i) {
    if (!Q || Q.answered) return; Q.answered = true; const o = Q.os[i], ok = o[1] === Q.right, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x[1] === Q.right) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no'); snd(ok ? 'ok' : 'no'); say(Q.right);
    el.querySelector('.fw-m .fw-fb').innerHTML = (ok ? '✅ Nói đúng rồi! Đọc to theo nhé' : '❌ Câu đúng là ô màu xanh, đọc theo nhé') + '<button class="fw-btn" data-k="dnext">Tiếp ▸</button>';
  }
  function dq(ci) {
    const D = (window.DIALOG || {})[CH[ci].u];
    if (!D.q || !D.a) return finish(ci);
    const os = shuf(D.a.map((a, i) => ({ a, ok: i === 0 })));
    Q = { dq: true, os, answered: false, ci };
    modal(`<h3>❓ Câu hỏi cuối bài</h3><p>${esc(D.q)}</p><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="qans" data-i="${i}">${esc(o.a)}</button>`).join('')}<div class="fw-fb"></div></div>`);
  }
  function finish(ci) {
    const f = F(), c = CH[ci];
    words(UNIT(c.u)).forEach(w => { f.st.learned[w.hz] = 1; see(w.hz, w.py, w.vi); srAdd(w.hz, w.py, w.vi, 1); });
    f.st.done[c.u] = 1; f.st.ch = Math.max(f.st.ch, ci + 1); f.st.part = 0; f.st.seenIntro = 0; f.gold += 100 + (perk('li') ? 50 : 0); fr('li', 60); xp(10);
    try { const t = H.S.tutor = H.S.tutor || {}; t.passed = t.passed || {}; t.passed[c.u] = 1; t.lesson = (CH[ci + 1] || c).u; } catch (e) { }
    H.save(); snd('lvl'); try { H.cheer(); } catch (e) { } storyAfterClass(c.u);
    const nx = CH[ci + 1];
    modal(`<h3>🎉 Xong bài ${ci + 1}: ${esc(c.t)}</h3>${sayL(['你学得很好！', 'nǐ xué de hěn hǎo', 'Em học giỏi lắm!'], 1)}<p>+100元 · ❤️ 李老师 · dân làng sẽ nói thêm các câu của bài này${ci === 0 ? ' · 📔 nhật ký của bà có trang mới!' : ''}</p><button class="fw-btn" data-k="x">谢谢老师！ ▸</button>`);
  }
  function book() {
    const f = F(), all = Object.entries(f.seen).sort((a, b) => b[1].d - a[1].d || b[1].n - a[1].n);
    const ic = n => n >= 8 ? '🌸' : n >= 3 ? '🌿' : '🌱';
    modal(`<h3>📖 Sổ từ · ${all.length} từ đã gặp · bài học ${Math.min(F().st.ch, CH.length)}/${CH.length}</h3><div class="fw-tabs"><button class="fw-btn alt" data-k="fsv">⚡ Học nhanh</button><button class="fw-btn alt" data-k="hvv">🌉 Cầu Hán Việt</button><button class="fw-btn alt" data-k="wkv">🎧 Nghe rảnh tay</button><button class="fw-btn alt" data-k="gdo">🌸 Vườn ký ức</button><button class="fw-btn alt" data-k="zbook">💬 Sổ câu giao tiếp</button><button class="fw-btn alt" data-k="poems">📜 Cuộn thơ</button><button class="fw-btn alt" data-k="pym">🎤 Luyện phát âm</button><button class="fw-btn alt" data-k="friends">❤️ Sổ bạn bè</button><button class="fw-btn alt" data-k="stagev">🏮 Sửa sân khấu</button><button class="fw-btn alt" data-k="picv">📜 Chữ tượng hình</button><button class="fw-btn alt" data-k="album">📷 Album ảnh</button><button class="fw-btn alt" data-k="mydiary">📝 Nhật ký của tôi</button></div><p class="py">🌱 mới gặp · 🌿 quen (3 lần) · 🌸 thuộc (8 lần). Bấm để nghe.</p><div class="fw-chips ns">${all.map(([hz, o]) => `<button data-k="sayw" data-hz="${esc(hz)}"><span class="zh">${esc(hz)}</span><small>${ic(o.n)} ${esc(o.py)} · ${esc(o.vi)}</small></button>`).join('') || '<p>Chưa có từ nào.</p>'}</div><button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function farmHints() { // việc làm nông: chỉ là gợi ý, không phải nhiệm vụ
    const f = F(), out = [], ripe = Object.values(f.crop).filter(c => cropStage(c) === 4).length, dry = Object.keys(f.crop).filter(k => f.til[k] && f.til[k].w !== f.day).length, seeds = f.inv.filter(x => x && IT[x.id].seedOf).reduce((a, x) => a + x.n, 0);
    if (ripe) out.push(`🧺 ${ripe} cây đã chín`); if (dry) out.push(`💧 ${dry} cây chưa tưới`); if (seeds) out.push(`🌱 Còn ${seeds} hạt, bấm cỏ trên ruộng để gieo`); else if (!Object.keys(f.til).length) out.push('🏪 Mua hạt ở tiệm bà Lưu'); if (f.bin.length) out.push('📦 Thùng có hàng, tối ngủ sẽ có tiền'); if (mkOpen()) out.push('🛒 Chủ nhật: chợ phiên ở quảng trường'); return out; }
  function objectives() {
    const f = F(), out = [], se = season().i;
    if (!f.q.arrived) return ['🚌 Mới tới làng'];
    if (window.STORY) { const c = chLive(), s = SCs();
      if (c) { if (s.ph === 'open' || s.ph === 'listen') out.push(`❗ ${chName(c)}: ${c.hint || 'gặp ' + npcN(c.npc)}`);
        else if (s.ph === 'task') { const t = c.tasks.find(t => !s.t[t.k]); out.push(`❗ ${chName(c)} ${c.tasks.filter(t => s.t[t.k]).length}/${c.tasks.length}: ${t ? t.hint : ''}`); }
        else if (s.ph === 'class') out.push(`🏫 ${chName(c)}: tối nay học ở lớp cô Lý (18:00–21:00)`);
        else if (s.ph === 'test') out.push(`⭐ Thử thách ${chName(c)}: gặp ${npcN(c.test.npc)}`); }
      else if (curCh()) out.push('📖 Chương mới mở vào sáng mai'); }
    const due = srDue().length; if (due) out.push(`🌸 Tưới ${due} cây đang khát ở vườn ký ức (cổng phía tây nhà bà)`);
    if (f.t >= 1080 && f.t < 1260 && season().wd !== 6 && f.st.ch < CH.length) out.push('🏫 Lớp cô Lý đang mở (18:00–21:00)');
    if (f.mail && f.mail.story) out.push('✉️ Đọc thư mới ở hòm thư');
    if (!f.q.home) out.push('🏠 Vào nhà của bà, đọc nhật ký trên bàn'); else if (!f.q.diary) out.push('📔 Đọc nhật ký của bà trên bàn');
    const mc = Object.keys(f.met).length; if (mc < MEET_N) out.push(`🤝 Nghe dân làng tự giới thiệu ${mc}/${MEET_N}`);
    if (f.day >= 2 && !f.q.rod) out.push('🎣 Nghe chú Trần kể chuyện ở bờ sông');
    if (f.q.stage && se2wd() === 5 && f.t >= 1140 && f.t < 1380 && f.fest !== f.day) out.unshift('🏮 Đêm hội: chơi nghe chữ ở sân khấu cũ (đến 23:00)');
    if (out.length < 4 && Object.keys(zS().s).length < ZSC.length) out.push(`🏙️ Trấn Thanh Hà (qua cầu phía đông): ${Object.keys(zS().s).length}/${ZSC.length} tình huống giao tiếp`);
    if (f.day >= 2 && !f.q.stage && out.length < 4) out.push(`🏮 Ôn từ để góp đồ sửa sân khấu cũ: ${stDone()}/${STB.length}`);
    if (!out.length) out.push(dtLine());
    return out.slice(0, 4);
  }

  /* ================= vẽ ================= */
  const DIRI = { d: 0, u: 1, l: 2, r: 3 };
  function drawChar(c, key, e, hat) {
    const s = A['c_' + key]; if (!s) return; const fr = e.moving || e.path ? Math.floor(e.walk * 8) % 4 : 0;
    const nw = performance.now(), tk = e.tk > nw, idle = !(e.moving || e.path), X = Math.round(e.x * TS - 8), Y = Math.round(e.y * TS - 15) + (tk ? -(Math.floor(nw / 130) % 2) : idle ? Math.floor(nw / 650 + (e.hx || 0) * 3) % 2 : 0);
    c.fillStyle = 'rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(e.x * TS, e.y * TS, 6, 2.5, 0, 0, 7); c.fill();
    if (key === 'me' && BIKE) { const l = e.dir === 'l', b = bikeSpr(), bx = Math.round(e.x * TS); if (l) { c.save(); c.translate(bx, 0); c.scale(-1, 1); c.drawImage(b, -11, Y + 4); c.restore(); } else c.drawImage(b, bx - 11, Y + 4); c.drawImage(s, DIRI[e.dir] * 16, 0, 16, 13, X, Y - 4, 16, 13); return; }
    if (key === 'me' && SIT) { c.drawImage(s, DIRI.d * 16, 0, 16, 13, X, Y + (SIT.seat ? -3 : 3), 16, 13); return; } // ngồi: giấu chân
    c.drawImage(s, DIRI[e.dir] * 16, fr * 16, 16, 16, X, Y, 16, 16);
    if (hat) { const hx = X + 3, hy = Y - 1; c.fillStyle = '#d62828'; c.beginPath(); c.moveTo(hx, hy + 4); c.lineTo(hx + 10, hy + 4); c.lineTo(hx + 8, hy - 3); c.fill(); c.fillStyle = '#fff'; c.fillRect(hx - 1, hy + 3, 12, 2); c.fillRect(hx + 7, hy - 4, 3, 3); }
  }
  function drawEnt(c, e, now) {
    if (e.stg && F().q.stage) return drawStage(c, e, now);
    if (e.zb) return drawZB(c, e); if (e.tl || e.bk || e.ptx || e.stall) return drawZE(c, e, now);
    if (e.fl) return c.drawImage(flowerSpr(e.fl - 1, 6), e.x * TS, e.y * TS - 9);
    const s = A[e.sheet]; if (e.paint) return drawPaint(c, e); if (e.fence) return drawFence(c, e); if (e.hbd) return drawHb(c, e); if (e.sign2) return drawSign2(c, e);
    if (!s) { } else if (e.small) { c.drawImage(s, e.sx * TS, e.sy * TS, e.w * TS, e.h * TS, e.x * TS + 4, e.y * TS + 4, e.w * TS * .75, e.h * TS * .75); }
    else { const wb = e.shk && now - e.shk < 500 ? Math.sin((now - e.shk) / 28) * (1 - (now - e.shk) / 500) * 1.6 : 0, sw = e.tr && !LITE ? swayAt(e.x, e.y, now) : 0; if (sw) { const Wp = e.w * TS, Hp = e.h * TS, c1 = Math.round(Hp * .42), c2 = Math.round(Hp * .74), X = e.x * TS + wb, Y = e.y * TS, sx = e.sx * TS, sy = e.sy * TS; c.drawImage(s, sx, sy, Wp, c1, X + sw, Y, Wp, c1); c.drawImage(s, sx, sy + c1, Wp, c2 - c1, X + Math.round(sw * .5 * Z) / Z, Y + c1, Wp, c2 - c1); c.drawImage(s, sx, sy + c2, Wp, Hp - c2, X, Y + c2, Wp, Hp - c2); } else c.drawImage(s, e.sx * TS, e.sy * TS, e.w * TS, e.h * TS, e.x * TS + wb, e.y * TS, e.w * TS, e.h * TS); }
    if (e.xtree) { const cx = e.x * TS + (e.small ? 12 : 16), cy = e.y * TS + (e.small ? 6 : 4), sc = e.small ? .75 : 1; [[-8, 14], [6, 12], [-3, 20], [8, 22], [-10, 24], [1, 7], [4, 17], [-6, 9]].forEach(([dx, dy], i) => { c.fillStyle = ['#ff3b30', '#ffd23f', '#34c3ff', '#ff9ec7'][(i + Math.floor(now / 400)) % 4]; c.fillRect(cx + dx * sc, cy + dy * sc, 2, 2); }); c.fillStyle = '#ffd23f'; c.fillRect(cx - 2, cy - 4, 4, 4); c.fillRect(cx - 1, cy - 6, 2, 8); c.fillRect(cx - 3, cy - 3, 6, 2); if (!e.small) { c.fillStyle = '#d62828'; c.fillRect(cx - 14, cy + 25, 7, 6); c.fillStyle = '#ffd23f'; c.fillRect(cx - 11, cy + 25, 1, 6); c.fillStyle = '#2e7dd1'; c.fillRect(cx + 8, cy + 26, 6, 5); } }
    if (e.chest) { const X = e.x * TS, Y = e.y * TS; c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(X + 1, Y + 13, 14, 3); c.fillStyle = '#7a4a22'; c.fillRect(X + 1, Y + 4, 14, 10); c.fillStyle = '#a0683a'; c.fillRect(X + 1, Y + 2, 14, 4); c.fillStyle = '#5a3414'; c.fillRect(X + 1, Y + 6, 14, 1); c.fillRect(X + 4, Y + 2, 1, 12); c.fillRect(X + 11, Y + 2, 1, 12); c.fillStyle = '#ffd23f'; c.fillRect(X + 7, Y + 6, 2, 3); }
    if (e.torch) { const X = e.x * TS + 8, Y = e.y * TS + 6, fl = Math.sin(now / 90 + e.x * 3); c.fillStyle = '#4a2c14'; c.fillRect(X - 1, Y + 2, 2, 7); c.fillStyle = '#7a4a22'; c.fillRect(X - 2, Y + 1, 4, 2); c.fillStyle = '#ff7a1a'; c.fillRect(X - 2, Y - 3 + fl * .4, 4, 4); c.fillStyle = '#ffd23f'; c.fillRect(X - 1, Y - 2 + fl * .4, 2, 3); }
    if (e.ins) { const X = e.x * TS, Y = e.y * TS, got = (F().ins || {})[e.ins]; c.fillStyle = '#6f6b66'; c.fillRect(X + 2, Y + 1, 12, 14); c.fillStyle = '#918c85'; c.fillRect(X + 2, Y + 1, 12, 1); c.fillRect(X + 2, Y + 1, 1, 14); c.fillStyle = '#45423e'; c.fillRect(X + 2, Y + 14, 12, 1); c.font = 'bold 10px "Noto Serif SC",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = got ? '#ffd23f' : '#2b2926'; c.fillText(e.ins, X + 8, Y + 8.5); c.font = '5px system-ui'; c.fillStyle = got ? '#ffd23f' : '#e8dccb'; c.fillText(INS[e.ins][0], X + 8, Y + 18.5); c.fillText(INS[e.ins][1], X + 8, Y + 23.8); if (!got && Math.floor(now / 250 + e.x) % 10 === 0) { c.fillStyle = '#fff6c8'; c.fillRect(X + 12, Y + 2, 1, 1); } }
    if (e.snowman) { const X = e.x * TS + 8, Y = e.y * TS + 8; c.fillStyle = '#fff'; c.beginPath(); c.arc(X, Y + 3, 6, 0, 7); c.fill(); c.beginPath(); c.arc(X, Y - 5, 4, 0, 7); c.fill(); c.fillStyle = '#222'; c.fillRect(X - 2, Y - 6, 1, 1); c.fillRect(X + 1, Y - 6, 1, 1); c.fillStyle = '#ff8a1f'; c.fillRect(X, Y - 5, 3, 1); c.fillStyle = '#d62828'; c.fillRect(X - 4, Y - 2, 8, 2); }
  }
  function drawStage(c, e, now) { // 21/12: sửa xong sân khấu thì vẽ nhà gỗ còn nguyên (trước đây vẫn hiện bản đổ nát); đèn lồng + băng rôn ở drawStageFx
    const X = e.x * TS, Y = (e.y + 1) * TS; c.drawImage(A.house, 25 * TS, 14 * TS, 4 * TS, 5 * TS, X, Y, 4 * TS, 5 * TS);
  }
  function drawBld(c, e) {
    const b = e.b; c.drawImage(A.house, b.sx * TS, b.sy * TS, b.w * TS, b.h * TS, b.x * TS, b.y * TS, b.w * TS, b.h * TS);
    if (XMAS) { c.fillStyle = '#f4f8ff'; const y0 = b.y * TS + 2; for (let i = 2; i < b.w * TS - 2; i += 1) { const h = 3 + ((i * 7) % 5 === 0 ? 2 : 0) + Math.round(Math.sin(i * .7) * .8); c.fillRect(b.x * TS + i, y0 + (i < 5 || i > b.w * TS - 6 ? 2 : 0), 1, h); } }
    // biển hiệu chữ Hán
    if (CJ) { const dx0 = (b.x + b.dx) * TS, dy0 = (b.y + b.h - 1) * TS, sw = Math.sin(performance.now() / 700 + b.x) * .6; c.fillStyle = '#c81e1e'; c.fillRect(dx0 - 3, dy0 + 2, 2, 11); c.fillRect(dx0 + TS + 1, dy0 + 2, 2, 11); c.fillStyle = '#f2c14e'; for (let j = 0; j < 3; j++) { c.fillRect(dx0 - 3, dy0 + 4 + j * 3, 2, 1); c.fillRect(dx0 + TS + 1, dy0 + 4 + j * 3, 2, 1); } [dx0 - 7, dx0 + TS + 4].forEach(lx => { const X = lx + sw; c.fillStyle = '#3a2410'; c.fillRect(X + 1.5, dy0 - 3, 1, 2); c.fillStyle = '#e02424'; c.fillRect(X, dy0 - 1, 4, 5); c.fillStyle = '#ff6b4a'; c.fillRect(X + 1, dy0 - 1, 1, 5); c.fillStyle = '#f2c14e'; c.fillRect(X, dy0 - 1, 4, 1); c.fillRect(X, dy0 + 3, 4, 1); c.fillRect(X + 1.5, dy0 + 4, 1, 2); }); } const cx = (b.x + b.dx + .5) * TS, cy = (b.y + b.h - 1) * TS - 3; c.font = '7px "Noto Serif SC",serif'; const w1 = c.measureText(b.nm[0]).width; c.font = '5px system-ui'; const w = Math.max(w1, c.measureText(b.nm[1]).width) + 6;
    c.fillStyle = '#5a341a'; c.fillRect(Math.round(cx - w / 2) - 1, cy - 11, Math.round(w) + 2, 15); c.fillStyle = '#f6e3b4'; c.fillRect(Math.round(cx - w / 2), cy - 10, Math.round(w), 13); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#7a1f1f'; c.font = '7px "Noto Serif SC",serif'; c.fillText(b.nm[0], cx, cy - 6); c.fillStyle = '#6b4a2a'; c.font = '5px system-ui'; c.fillText(b.nm[1], cx, cy);
    if (c === g && P.m === 'out') { // nghĩa luôn hiện (sếp dặn 22/12), không đợi tới gần
      const v = b.nm[2].replace(/ \(.*/, ''), vw = c.measureText(v).width; c.fillStyle = '#5a341a'; c.fillRect(Math.round(cx - vw / 2) - 3, cy + 4, Math.round(vw) + 6, 8); c.fillStyle = '#fff6dc'; c.fillText(v, cx, cy + 8); }
  }
  function drawSoil(c, m) {
    const f = F();
    for (const k in f.til) { const [x, y] = k.split(',').map(Number), w = f.til[k].w === f.day, X = x * TS, Y = y * TS;
      c.fillStyle = w ? '#5b3820' : '#8a5a33'; c.fillRect(X + 1, Y + 1, 14, 14); c.fillStyle = w ? '#4a2c18' : '#6e4426'; c.fillRect(X + 1, Y + 4, 14, 1); c.fillRect(X + 1, Y + 8, 14, 1); c.fillRect(X + 1, Y + 12, 14, 1); c.fillStyle = w ? '#6b4428' : '#a36f42'; c.fillRect(X + 1, Y + 1, 14, 1); c.fillStyle = 'rgba(40,20,10,.5)'; c.fillRect(X + 1, Y + 14, 14, 1); }
  }
  function drawObjD(c, k, o) { const [x, y] = k.split(',').map(Number); if (o === 'gem') { const X = x * TS, Y = y * TS; c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(X + 2, Y + 12, 12, 3); [[3, 7, 3, 7, '#4aa8e8'], [6, 2, 4, 12, '#8fdcff'], [10, 5, 3, 9, '#5fc0f5']].forEach(([a, b, w, h, cl]) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); c.fillStyle = 'rgba(255,255,255,.75)'; c.fillRect(X + a, Y + b, 1, h - 2); }); if (Math.floor(Date.now() / 200 + x) % 7 === 0) { c.fillStyle = '#fff'; c.fillRect(X + 8, Y + 1, 1, 3); c.fillRect(X + 7, Y + 2, 3, 1); } return; } if (o === 'stone' && P.m === 'dong') { const X = x * TS, Y = y * TS; c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(X + 2, Y + 12, 12, 3); c.beginPath(); c.moveTo(X + 2, Y + 13); c.lineTo(X + 3, Y + 6); c.lineTo(X + 8, Y + 3); c.lineTo(X + 13, Y + 6); c.lineTo(X + 14, Y + 13); c.closePath(); c.fillStyle = '#7d7268'; c.fill(); c.strokeStyle = '#2a2420'; c.lineWidth = 1; c.stroke(); c.fillStyle = '#a3978c'; c.fillRect(X + 5, Y + 5, 4, 2); c.fillRect(X + 4, Y + 7, 2, 3); c.fillStyle = '#5b524b'; c.fillRect(X + 9, Y + 9, 4, 3); if ((x * 7 + y) % 3 === 0) { c.fillStyle = '#e0b84a'; c.fillRect(X + 7, Y + 8, 2, 1); c.fillRect(X + 10, Y + 6, 1, 1); } return; } const s = { weed: XMAS ? [7, 10] : [3, 10], stone: [8, 12], twig: [5, 9] }[o]; c.drawImage(A.nature, s[0] * TS, s[1] * TS, TS, TS, x * TS, y * TS, TS, TS); }
  function render(now) {
    raf = requestAnimationFrame(render); if (!el || el.hidden) return;
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; ambTick(dt); stepSnd(dt); if (!LITE && dt > 0) { fpsE = fpsE ? fpsE * .98 + dt * .02 : dt; if (++fpsN > 600 && fpsE > .036) LITE = true; } /* máy chậm (<28 khung/giây) -> tắt bớt hiệu ứng */
    if (CUT) { drawCut(now, dt); return; }
    if (!LOADED) return;
    const f = F(); update(awayChk(now) ? 0 : dt, now); pcTick(now);
    const m = M(); if (!m.cache) paintGround(m);
    Z = zFor(m); const vw = cv.width / Z, vh = cv.height / Z;
    { const k = Math.min(1, dt * .9), q = SIT ? Math.min(1, SIT.t / 8) : 0; CAMO.x += ((SIT ? Math.sin(SIT.t / 14) * vw * .13 * q : 0) - CAMO.x) * k; CAMO.y += ((SIT ? Math.sin(SIT.t / 19 + .6) * vh * .1 * q : ZT ? vh * .24 : 0) - CAMO.y) * (ZT ? Math.min(1, dt * 4) : k); }
    let tx = P.x * TS - vw / 2 + CAMO.x, ty = (P.y - .5) * TS - vh / 2 + CAMO.y; const mw = m.W * TS, mh = m.H * TS;
    camX = mw <= vw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, tx)); camY = mh <= vh ? (mh - vh) / 2 : Math.max(0, Math.min(mh - vh, ty));
    if (SHAKE > 0) { camX += (Math.random() - .5) * SHAKE * 2; camY += (Math.random() - .5) * SHAKE * 2; }
    camX = Math.round(camX * Z) / Z; camY = Math.round(camY * Z) / Z;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = m.home || m.cave ? '#120c08' : '#2f5d2a'; g.fillRect(0, 0, cv.width, cv.height);
    g.setTransform(Z, 0, 0, Z, -camX * Z, -camY * Z); g.imageSmoothingEnabled = false;
    g.drawImage(m.cache, 0, 0);
    if (m.wf) drawWf(g, m, now); drawSpl(g); drawWater(g, m, now); if (m.res) drawFgM(g, mres(m).fg, now); if (m.id !== 'out' && FISH) fishLine(g, now);
    if (m.id === 'out') {
      drawCoop(g); drawSoil(g, m); drawSprs(g, now); drawStall(g, now); drawGroundFx(g, now);
      const w = Math.sin(now / 300) * 1; if (FISH) { const bx = FISH.tx * TS + 8, by = FISH.ty * TS + 9 + (FISH.ph === 'bite' ? Math.sin(now / 40) * 2 : w); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = .5; g.beginPath(); g.moveTo(P.x * TS + (P.dir === 'l' ? -8 : 8), P.y * TS - 18); g.lineTo(bx, by); g.stroke(); g.fillStyle = '#fff'; g.fillRect(bx - 1.5, by - 1.5, 3, 3); g.fillStyle = '#e53935'; g.fillRect(bx - 1.5, by - 1.5, 3, 1.5); }
      for (const k in f.fg) { const [x, y] = k.split(',').map(Number), ic = icon(f.fg[k]); g.drawImage(ic, x * TS + 2, y * TS + 2 + Math.sin(now / 400 + x) * 1, 12, 12); if (Math.floor(now / 300 + x) % 6 === 0) { g.fillStyle = '#fff'; g.fillRect(x * TS + 12, y * TS + 2, 2, 2); } }
    }
    const list = [];
    m.ent.forEach(e => list.push([e.by, () => e.t === 'bld' ? drawBld(g, e) : drawEnt(g, e, now)]));
    if (m.id === 'out') {
      for (const k in f.obj) { const y = +k.split(',')[1]; list.push([y + 1, () => drawObjD(g, k, f.obj[k])]); }
      for (const k in f.crop) { const [x, y] = k.split(',').map(Number), c = f.crop[k], s = cropStage(c); list.push([y + .9, () => { const sp = cropSpr(c.id, s), bt = CROPB[k] ? (now - CROPB[k]) / 420 : 9, Yb = y * TS - 4 + (s === 4 ? Math.sin(now / 250 + x) * .9 : 0); if (bt < 1) { const q = Math.sin(bt * Math.PI * 2) * (1 - bt) * .22; g.save(); g.translate(x * TS + sp.width / 2, Yb + sp.height); g.scale(1 + q, 1 - q); g.drawImage(sp, -sp.width / 2, -sp.height); g.restore(); } else { if (CROPB[k]) delete CROPB[k]; g.drawImage(sp, x * TS, Yb); } if (s === 4 && Math.floor(now / 150 + x * 3 + y * 5) % 16 === 0) { g.fillStyle = '#fffbe0'; g.fillRect(x * TS + 11, y * TS - 4, 1, 3); g.fillRect(x * TS + 10, y * TS - 3, 3, 1); } }]); }
      for (const k in NPC) { if (away(k)) continue; const n = NPC[k]; list.push([n.y, () => { drawChar(g, k, n, XMAS); if (questFor(k)) { const bob = Math.sin(now / 200) * 1.5; g.fillStyle = '#ffd23f'; g.fillRect(n.x * TS - 1, n.y * TS - 28 + bob, 3, 6); g.fillRect(n.x * TS - 1, n.y * TS - 20 + bob, 3, 2); } else if (nsReady(k)) { const bob = Math.sin(now / 260) * 1.2, X = Math.round(n.x * TS), Y = Math.round(n.y * TS - 27 + bob); g.fillStyle = '#ff6fa3'; g.fillRect(X - 3, Y, 2, 1); g.fillRect(X + 1, Y, 2, 1); g.fillRect(X - 4, Y + 1, 8, 2); g.fillRect(X - 3, Y + 3, 6, 1); g.fillRect(X - 2, Y + 4, 4, 1); g.fillRect(X - 1, Y + 5, 2, 1); } }]); }
      CRE.forEach(cr => { if (cr.t === 'bf' || (cr.own && cr.m !== 'out')) return; list.push([cr.y, () => drawCre(g, cr, now)]); });
    }
    if (m.id !== 'out') CRE.forEach(cr => { if (cr.own && cr.m === m.id) list.push([cr.y, () => creDraw(g, cr, now)]); });
    if (m.res) { const r = mres(m); for (const k in r.obj) { const y = +k.split(',')[1]; list.push([y + 1, () => drawObjD(g, k, r.obj[k])]); } }
    if (m.id === 'yuan') gdDraw(list, now); if (m.id === 'zhen') zDraw(list, now);
    list.push([P.y, () => { if (SIT) drawSeat(g, now); drawChar(g, 'me', P, false); drawHeld(g, now); }]);
    list.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => fn());
    if (m.id === 'out') CRE.forEach(cr => { if (cr.t === 'bf' && f.t < 1080 && f.wx !== 'rain') { const fl = Math.sin(now / 60 + cr.a) > 0; g.fillStyle = cr.col; g.fillRect(cr.x * TS - (fl ? 2 : 1), cr.y * TS, fl ? 4 : 2, 2); } });
    if (MARK) { g.strokeStyle = MARK.ok ? 'rgba(255,240,120,' + MARK.t + ')' : 'rgba(255,80,60,' + MARK.t + ')'; g.lineWidth = 1; g.strokeRect(MARK.x * TS + .5, MARK.y * TS + .5, TS - 1, TS - 1); }
    FX.forEach(p => { if (p.icon) g.drawImage(icon(p.icon), p.x - 6, p.y - 6, 12, 12); else { g.globalAlpha = Math.max(0, 1 - p.t / p.life); g.fillStyle = p.c; g.fillRect(p.x, p.y, p.s, p.s); g.globalAlpha = 1; } });
    if (FISH && FISH.ph === 'bite') { g.fillStyle = '#fff'; g.fillRect(P.x * TS - 4, P.y * TS - 34, 8, 11); g.fillStyle = '#e53935'; g.fillRect(P.x * TS - 1, P.y * TS - 32, 2, 5); g.fillRect(P.x * TS - 1, P.y * TS - 26, 2, 2); }
    if (!m.home && !m.cave) drawClouds(g, now); if (m.id === 'out') drawSkyFx(g, now);
    // trời
    g.setTransform(1, 0, 0, 1, 0, 0);
    const t = f.t, dark = m.home ? (t >= 1140 ? .35 : 0) : t >= 1260 ? .62 : t >= 1080 ? (t - 1080) / 180 * .62 : t < 400 ? (400 - t) / 40 * .25 : 0;
    if (f.wx === 'rain' && !m.home && !m.cave) { g.fillStyle = 'rgba(40,50,80,.18)'; g.fillRect(0, 0, cv.width, cv.height); }
    if (m.cave) caveDark(g);
    else if (dark > 0) {
      g.fillStyle = `rgba(16,20,58,${dark})`; g.fillRect(0, 0, cv.width, cv.height);
      g.globalCompositeOperation = 'lighter';
      m.lights.forEach(([lx, ly, r]) => { const sx = (lx * TS - camX) * Z, sy = (ly * TS - camY) * Z, R2 = r * TS * Z; if (sx < -R2 || sy < -R2 || sx > cv.width + R2 || sy > cv.height + R2) return; const gr = g.createRadialGradient(sx, sy, 0, sx, sy, R2); gr.addColorStop(0, `rgba(255,190,90,${dark * .55})`); gr.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = gr; g.fillRect(sx - R2, sy - R2, R2 * 2, R2 * 2); });
      if (!m.home && t >= 1140) CRE.forEach((cr, i) => { if (cr.t !== 'bf') return; const sx = ((cr.x + Math.sin(now / 900 + i) * .5) * TS - camX) * Z, sy = ((cr.y + Math.cos(now / 700 + i)) * TS - camY) * Z; g.fillStyle = `rgba(230,255,120,${(.5 + Math.sin(now / 300 + i) * .5) * .8})`; g.fillRect(sx, sy, Z * 1.2, Z * 1.2); });
      g.globalCompositeOperation = 'source-over';
    }
    if (!m.home && !m.cave && (XMAS || f.wx === 'rain')) {
      const snow = XMAS; g.fillStyle = snow ? 'rgba(255,255,255,.85)' : 'rgba(170,190,230,.55)'; const n = f.wx === 'rain' ? 140 : 55;
      for (let i = 0; i < n; i++) { const sp = snow ? 30 + (i % 5) * 8 : 420, x = ((i * 97.3 + Math.sin(now / 1000 + i) * (snow ? 20 : 0) + (f.wx === 'wind' ? now / 1000 * (snow ? 70 : 140) * Z / 2 : 0) - camX * Z * .3) % cv.width + cv.width) % cv.width, y = ((i * 61.7 + now / 1000 * sp * Z / 2) % cv.height); if (snow) g.fillRect(x, y, Z * (1 + i % 2), Z * (1 + i % 2)); else g.fillRect(x, y, Z * .5, Z * 4); }
    }
    drawScreenFx(g, now);
    if (FLOATS.length) { g.setTransform(Z, 0, 0, Z, -camX * Z, -camY * Z); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineJoin = 'round'; const vw = cv.width / Z, vh = cv.height / Z; // vẽ sau lớp trời tối để ban đêm vẫn đọc được
      FLOATS.forEach(fl => { const F1 = 'bold 8px "Noto Serif SC",system-ui', F2 = '600 6px system-ui'; if (fl.w == null) { g.font = F1; fl.w = g.measureText(fl.t).width; if (fl.s) { g.font = F2; fl.w = Math.max(fl.w, g.measureText(fl.s).width); } }
        const h = fl.w / 2 + 3, x = Math.max(camX + h, Math.min(camX + vw - h, fl.x * TS)), y = Math.max(camY + 20, Math.min(camY + vh - 12, fl.y * TS));
        g.globalAlpha = Math.min(1, fl.life * 1.5); g.font = F1; g.lineWidth = 2.5; g.strokeStyle = '#3a2410'; g.strokeText(fl.t, x, y); g.fillStyle = '#fff6c8'; g.fillText(fl.t, x, y); if (fl.s) { g.font = F2; g.strokeText(fl.s, x, y + 8); g.fillStyle = '#fff'; g.fillText(fl.s, x, y + 8); } });
      g.globalAlpha = 1; g.setTransform(1, 0, 0, 1, 0, 0); }
    drawPC(now);
    if (FADE > 0) { if (IRIS) { const sx = (P.x * TS - camX) * Z, sy = ((P.y - .6) * TS - camY) * Z, R = Math.hypot(cv.width, cv.height) * Math.pow(Math.max(0, 1 - FADE / .92), 1.5); g.fillStyle = '#0b0806'; g.beginPath(); g.rect(0, 0, cv.width, cv.height); if (R > .5) g.arc(sx, sy, R, 0, 7); g.fill('evenodd'); } else { g.fillStyle = `rgba(0,0,0,${FADE})`; g.fillRect(0, 0, cv.width, cv.height); } FADE = Math.max(0, FADE - dt * (IRIS ? 1.6 : 1.8)); if (!FADE) IRIS = 0; }
    hud();
  }
  function drawHeld(c, now) {
    if (P.sw > 0 && P.swId) { const ic = icon(P.swId), a = (1 - P.sw / .28) * 1.6 - .5, d = P.dir; c.save(); c.translate(P.x * TS + (d === 'l' ? -5 : d === 'r' ? 5 : 0), P.y * TS - 9 + (d === 'd' ? 3 : d === 'u' ? -4 : 0)); c.rotate((d === 'l' ? -a : a)); c.drawImage(ic, -2, -14, 12, 12); c.restore(); }
  }
  function drawCre(c, cr, now) {
    if (cr.own) return creDraw(c, cr, now); const s = A['c_' + cr.t]; if (!s) return; const X = Math.round(cr.x * TS - 8), Y = Math.round(cr.y * TS - 14);
    c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(cr.x * TS, cr.y * TS, 4.5, 2, 0, 0, 7); c.fill();
    if (cr.t === 'hen') { const fr = (Math.abs(cr.vx) + Math.abs(cr.vy) > 0 ? Math.floor(now / 160) % 2 : 0); c.save(); if (cr.dir > 0) { c.translate(X + 16, Y); c.scale(-1, 1); c.drawImage(s, fr * 16, 0, 16, 16, 0, 0, 16, 16); } else c.drawImage(s, fr * 16, 0, 16, 16, X, Y, 16, 16); c.restore(); }
    else { const fw = s.width >= 64 ? 16 : 16; c.drawImage(s, 0, 0, fw, 16, X, Y, 16, 16); if (cr.t === 'cat' && catLost()) drawTable(c, cr.x, cr.y + .15); }
  }
  const questFor = k => { const f = F(); if (!f.q.arrived) return false; if (storyFor(k)) return true; if (!f.met[k]) return true; if (k === 'chen' && f.day >= 2 && !f.q.rod) return true; const r = f.req; return !!(r && r.acc && !r.done && r.k === k); };

  /* ================= nấu ăn · gà · điện thoại · thị trấn ================= */
  // công thức: [món, chữ, pinyin, nghĩa, nguyên liệu [[id|@fish, số]], thể lực, giá bán, mở khi (f.q), hình, màu]
  const RCP = [
    ['luobotang', '萝卜汤', 'luóbo tāng', 'canh củ cải', [['luobo', 2]], 60, 95, 0, 'bowl', '#f1e7c9'],
    ['mogutang', '蘑菇汤', 'mógu tāng', 'canh nấm', [['mogu', 2]], 60, 110, 0, 'bowl', '#b9764a'],
    ['jidantang', '鸡蛋汤', 'jīdàn tāng', 'canh trứng', [['jidan', 1], ['yecai', 1]], 50, 75, 0, 'bowl', '#ffd76a'],
    ['tudousi', '土豆丝', 'tǔdòu sī', 'khoai tây sợi xào', [['tudou', 2]], 70, 200, 0, 'plate', '#f0c75e'],
    ['chaobaicai', '炒白菜', 'chǎo báicài', 'cải thảo xào', [['baicai', 2]], 70, 175, 0, 'plate', '#9fd06a'],
    ['xhscd', '西红柿炒鸡蛋', 'xīhóngshì chǎo jīdàn', 'cà chua xào trứng', [['xihongshi', 1], ['jidan', 2]], 80, 180, 0, 'plate', '#ef6b3a'],
    ['kaohongshu', '烤红薯', 'kǎo hóngshǔ', 'khoai lang nướng', [['hongshu', 1]], 55, 130, 0, 'plate', '#c2185b'],
    ['yutang', '鱼汤', 'yú tāng', 'canh cá', [['@fish', 2]], 70, 150, 0, 'bowl', '#e9eef2'],
    ['jiaozi', '饺子', 'jiǎozi', 'sủi cảo', [['mianfen', 1], ['baicai', 1], ['jidan', 1]], 100, 240, 'cook2', 'dump', '#fbf4e4'],
    ['miantiao', '面条儿', 'miàntiáor', 'mì sợi', [['mianfen', 1], ['jidan', 1]], 80, 110, 'cook2', 'bowl', '#f6dd8f'],
    ['mifan', '米饭', 'mǐfàn', 'cơm', [['dami', 1]], 45, 35, 'bus', 'bowl', '#ffffff'],
    ['danchaofan', '蛋炒饭', 'dàn chǎofàn', 'cơm rang trứng', [['dami', 1], ['jidan', 1]], 90, 95, 'bus', 'plate', '#ffe08a'],
    ['caomeinn', '草莓牛奶', 'cǎoméi niúnǎi', 'sữa dâu', [['caomei', 1], ['niunai', 1]], 60, 230, 'bus', 'milk', '#ffb3c7']
  ];
  const UNL = { cook2: 'Chương 5 · Hôm nay ngày mấy?', bus: 'Chương 6 · lên thị trấn mua 大米, 牛奶' };
  const ingN = id => id === '@fish' ? ['鱼', 'yú', 'cá (loại nào cũng được)'] : [IT[id].hz, IT[id].py, IT[id].vi];
  function have(id) { const f = F(); return f.inv.reduce((s, x) => s + (x && (id === '@fish' ? IT[x.id].fish : x.id === id) ? x.n : 0), 0); }
  function useUp(id, n) { const f = F(); for (let i = 0; i < f.inv.length && n > 0; i++) { const x = f.inv[i]; if (!x || !(id === '@fish' ? IT[x.id].fish : x.id === id)) continue; const t = Math.min(n, x.n); take(i, t); n -= t; } }
  const roomFor = id => { const f = F(); return !!f.inv.find(x => x && x.id === id) || f.inv.some(x => !x); };
  const rcpOpen = r => !r[7] || !!F().q[r[7]];
  function cookView() {
    const f = F();
    const rows = RCP.map((r, i) => {
      const it = IT[r[0]], open = rcpOpen(r), ok = open && r[4].every(([id, n]) => have(id) >= n);
      const ing = r[4].map(([id, n]) => { const g = ingN(id), h = have(id); return `<span class="${h >= n ? 'ok' : 'no'}"><b class="zh">${g[0]}</b>×${n}<small>(${h})</small></span>`; }).join(' + ');
      return `<div class="fw-it${open ? '' : ' lock'}"><img src="${icon(it.id)._url}"><div><b class="zh">${r[1]}</b> <span class="py">${r[2]}</span><small class="rv on" data-k="rv"><em>👁 nghĩa?</em><span>${esc(r[3])} · +${r[5]} 体力 · <span style="white-space:nowrap">bán 💰${it.sell}</span></span></small><div class="ing">${open ? ing : '🔒 ' + esc(UNL[r[7]] || '')}</div></div><button data-k="cook" data-i="${i}" ${ok ? '' : 'disabled'}>做 zuò<small class="cv">Nấu</small></button></div>`;
    });
    modal(`<div class="fw-shead"><div class="ph">🍳</div><div><h3>做菜 <span class="py">zuò cài</span> · Nấu ăn · ⏰ ${clock()}</h3>${sayL(['我会做菜！', 'wǒ huì zuò cài', 'Tôi biết nấu ăn!'])}</div></div><div class="fw-shop">${rows.join('')}</div><p class="py">Mỗi món nấu mất 20 phút. Món ăn hồi nhiều 体力, bán giá cao hơn rau sống, tặng ai cũng thích.</p><button class="fw-btn alt" data-k="x">Xong · 好了</button>`);
  }
  function cook(i) {
    const f = F(), r = RCP[i]; if (!r || !rcpOpen(r) || !r[4].every(([id, n]) => have(id) >= n)) return;
    if (!roomFor(r[0])) return toast('🎒 Túi đầy! Bỏ bớt vào thùng bán 📦');
    r[4].forEach(([id, n]) => useUp(id, n)); add(r[0], 1); f.t = Math.min(f.t + 20, DAYEND - 30);
    f.q.cooked = (f.q.cooked || 0) + 1; snd('pick'); setTimeout(() => snd('coin'), 250); say(r[1]); see(r[1], r[2], r[3]); xp(1); dProg('cook');
    burst(4.5, 2, ['#fff', '#ddd', '#ffd23f'], 10, { up: 60, g: -20, life: 1 });
    FLOATS.push({ t: '做好了！ zuò hǎo le', s: `${r[1]} · ${r[3]}`, x: P.x, y: P.y - 1.4, life: 2.2 });
    if (f.q.cooked === 1) setTimeout(() => toast(`🍳 Món đầu tiên! Bấm 2 lần vào món trên thanh đồ để ăn, cầm nó bấm dân làng để tặng, hoặc bỏ thùng 📦 bán ${IT[r[0]].sell}元`, 6500), 600);
    H.save(); cookView();
  }
  /* ---- gà ---- */
  const HENS = () => 3 + (F().q.hen ? 1 : 0);
  function henNear(tx, ty) { let best = -1, bd = 1; CRE.forEach((cr, i) => { if (cr.t !== 'hen') return; const d = Math.hypot(cr.x - (tx + .5), cr.y - .4 - (ty + .5)); if (d < bd) { bd = d; best = i; } }); return best; }
  function feedHen(ci) {
    const f = F(), cr = CRE[ci]; if (!cr) return; f.hen = f.hen || {}; const hi = CRE.filter(c => c.t === 'hen').indexOf(cr);
    cr.vx = cr.vy = 0; cr.wt = 2.5; cr.dir = P.x > cr.x ? 1 : -1;
    if (f.hen[hi] === f.day) { FLOATS.push({ t: '咕咕咕！ gūgūgū', s: 'gà no rồi, mai nhặt trứng nhé', x: cr.x, y: cr.y - 1.2, life: 1.6 }); burst(cr.x, cr.y - .8, ['#ff6b9a', '#ffd1dc'], 4, { up: 40, g: 20, life: .8 }); snd('tap'); return; }
    f.hen[hi] = f.day; snd('grass'); burst(cr.x, cr.y - .2, ['#ffd23f', '#e0b040', '#fff2a8'], 10, { up: 30, g: 120 }); burst(cr.x, cr.y - .9, ['#ff6b9a'], 3, { up: 50, g: 10, life: .9 });
    FLOATS.push({ t: '喂鸡 wèi jī', s: 'cho gà ăn', x: cr.x, y: cr.y - 1.2, life: 1.8 }); say('喂鸡'); see('喂鸡', 'wèi jī', 'cho gà ăn'); see('鸡', 'jī', 'con gà');
    dProg('hen'); xp(1);
    const fed = CRE.filter(c => c.t === 'hen').filter((c, j) => f.hen[j] === f.day).length;
    if (!f.q.fed1) { f.q.fed1 = 1; setTimeout(() => toast('🐔 Gà được ăn hôm nay thì sáng mai đẻ 1 quả 鸡蛋 jīdàn (trứng) quanh chuồng. Cho cả đàn ăn nhé!', 6500), 500); }
    else if (fed === HENS()) toast(`🐔 Cả ${fed} con gà đã no · sáng mai có ${fed} quả 鸡蛋`);
    H.save();
  }
  function layEggs(f, prevDay) {
    f.hen = f.hen || {}; const n = perk('hu') ? HENS() : Array.from({ length: HENS() }, (_, j) => f.hen[j] === prevDay).filter(Boolean).length; if (!n) return 0;
    const R = rnd(hn('egg' + f.day)), m = MAPS.out; let put = 0;
    for (let t = 0; t < 80 && put < n; t++) { const x = 12 + Math.floor(R() * 10), y = 5 + Math.floor(R() * 2), k = K(x, y); if (!walk(m, x, y, true) || f.fg[k] || m.int[k]) continue; f.fg[k] = 'jidan'; put++; }
    return put;
  }
  function addHen() { if (CRE.filter(c => c.t === 'hen').length < HENS()) CRE.splice(3, 0, { t: 'hen', x: 18, y: 6, vx: 0, vy: 0, wt: 0, f: 0, dir: -1 }); }
  /* ---- mèo (chương 8) ---- */
  const CAT_LOST = [45.5, 7.6], CAT_HOME = [6.5, 7.6];
  function catLost() { const c = curCh(), s = SCs(); return !!(c && c.id === 'h8' && !s.t.cat && (s.ph === 'open' || s.ph === 'task')); }
  function catNear(tx, ty) { const cr = CRE.find(c => c.t === 'cat'); return cr && Math.hypot(cr.x - (tx + .5), cr.y - .4 - (ty + .5)) < 1 ? cr : null; }
  function catTap(cr) {
    const f = F(); if (storyFor('cat')) { storyTalk('cat'); return; }
    if (catLost()) { FLOATS.push({ t: '喵！ miāo', s: 'con mèo trốn dưới gầm bàn', x: cr.x, y: cr.y - 1.2, life: 1.8 }); say('小猫'); return; }
    if (!f.q.cat) { FLOATS.push({ t: '小猫 xiǎo māo', s: 'con mèo nhỏ', x: cr.x, y: cr.y - 1.2, life: 1.8 }); say('小猫'); see('小猫', 'xiǎo māo', 'con mèo nhỏ'); snd('tap'); return; }
    burst(cr.x, cr.y - .9, ['#ff6b9a', '#ffd1dc'], 6, { up: 50, g: 10, life: 1 });
    if (f.cpd === f.day) { FLOATS.push({ t: '喵～ miāo', s: 'mèo đang vui', x: cr.x, y: cr.y - 1.2, life: 1.4 }); snd('tap'); return; }
    f.cpd = f.day; f.en = Math.min(EN_MAX, f.en + 10); snd('pick'); say('小猫很高兴！'); see('高兴', 'gāoxìng', 'vui'); xp(1); dProg('cat');
    FLOATS.push({ t: '小猫很高兴！', s: 'mèo vui lắm · +10 thể lực', x: cr.x, y: cr.y - 1.2, life: 2 });
    if (!f.q.cat1) { f.q.cat1 = 1; setTimeout(() => toast('🐱 Vuốt mèo mỗi ngày: +10 thể lực. Mèo vui thì sáng hôm sau hay tha quà về trước cửa', 6000), 600); }
    H.save();
  }
  function catGift(f, prevDay) {
    if (!f.q.cat || f.cpd !== prevDay || hn('cat' + f.day) % 3 === 0) return null;
    const se = season().i, pool = Object.values(IT).filter(x => x.fg && x.seasons.includes(se)).map(x => x.id).concat(['caoyu']), id = pool[hn('cg' + f.day) % pool.length], m = MAPS.out;
    for (const [x, y] of [[5, 8], [9, 8], [6, 9], [8, 9], [5, 9], [9, 9]]) { const k = K(x, y); if (walk(m, x, y, true) && !f.fg[k] && !m.int[k] && !f.obj[k]) { f.fg[k] = id; return id; } }
    return null;
  }
  function drawTable(c, x, y) { const X = Math.round(x * TS), Y = Math.round(y * TS); c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(X - 11, Y - 1, 22, 3); c.fillStyle = '#6b4423'; c.fillRect(X - 11, Y - 16, 2, 15); c.fillRect(X + 9, Y - 16, 2, 15); c.fillStyle = '#a0683a'; c.fillRect(X - 12, Y - 19, 24, 4); c.fillStyle = '#c08550'; c.fillRect(X - 12, Y - 19, 24, 1); }
  /* ---- đồng hồ nói giờ (chương 7) ---- */
  const TZ = ['现在晚上十二点','现在晚上十二点半','现在晚上一点','现在晚上一点半','现在晚上两点','现在晚上两点半','现在晚上三点','现在晚上三点半','现在晚上四点','现在晚上四点半','现在早上五点','现在早上五点半','现在早上六点','现在早上六点半','现在早上七点','现在早上七点半','现在早上八点','现在早上八点半','现在上午九点','现在上午九点半','现在上午十点','现在上午十点半','现在上午十一点','现在上午十一点半','现在中午十二点','现在中午十二点半','现在下午一点','现在下午一点半','现在下午两点','现在下午两点半','现在下午三点','现在下午三点半','现在下午四点','现在下午四点半','现在下午五点','现在下午五点半','现在晚上六点','现在晚上六点半','现在晚上七点','现在晚上七点半','现在晚上八点','现在晚上八点半','现在晚上九点','现在晚上九点半','现在晚上十点','现在晚上十点半','现在晚上十一点','现在晚上十一点半'];
  function timeZh(t) {
    const h = Math.floor(t / 60) % 24, m = t % 60, hh = m >= 45 ? (h + 1) % 24 : h, half = m >= 15 && m < 45 ? 1 : 0, h12 = hh % 12 || 12;
    const PY = ['', 'yī', 'liǎng', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ', 'shí', 'shíyī', 'shí\'èr'];
    const pp = hh < 5 ? ['wǎnshang', 'đêm'] : hh < 9 ? ['zǎoshang', 'sáng'] : hh < 12 ? ['shàngwǔ', 'sáng'] : hh === 12 ? ['zhōngwǔ', 'trưa'] : hh < 18 ? ['xiàwǔ', 'chiều'] : ['wǎnshang', 'tối'];
    return [TZ[hh * 2 + half], `xiànzài ${pp[0]} ${PY[h12]} diǎn${half ? ' bàn' : ''}`, `Bây giờ là ${h12} giờ${half ? ' rưỡi' : ''} ${pp[1]}`];
  }
  function sayTime() {
    const f = F(); if (!f.q.watch) return toast('⌚ Học xong chương 7 (Bây giờ mấy giờ?) thì bấm đồng hồ sẽ nghe được giờ bằng tiếng Trung', 4500);
    const z = timeZh(f.t); say(z[0]); see('现在', 'xiànzài', 'bây giờ'); see('点', 'diǎn', 'giờ'); toast(`⌚ ${z[0]} · ${z[1]} · ${z[2]}`, 5000);
  }
  /* ---- rạp phim thị trấn (chương 7) ---- */
  function filmLines(c) { return (c.open || []).map(a => a[0] === '~' ? ln('', '', a[1], { narr: 1 }) : a[0] === '?' ? (o => o ? ln(o[0], o[1], o[2], { me: 1 }) : null)(a[2].find(o => o[3])) : ln(a[1], a[2], a[3], Object.assign({ sp: a[0] }, a[0] === 'tel' ? { who: '📞', icon: '📞' } : {}))).filter(Boolean); }
  async function movie() {
    const f = F(), s = SCs(); if (f.mv === f.day) return toast('🎬 Hôm nay xem phim rồi, mai quay lại nhé'); if (f.gold < 20) return toast('Không đủ tiền (vé 20元)');
    const done = STC().filter(c => c.kind === 'hsk' && s.done[c.id]); if (!done.length) return;
    const c = done[hn('mv' + f.day) % done.length]; f.gold -= 20; f.t += 120; f.mv = f.day; snd('coin'); modal(''); H.save();
    const L = filmLines(c); LOCK = 1;
    try { await dialog(null, [ln('', '', `🎬 Đèn tắt, phim bắt đầu: «Làng Thanh Sơn · ${chName(c)}». Nghe kỹ nhé, cuối phim có câu hỏi!`, { narr: 1 }), ...L]); } finally { LOCK = 0; }
    const sp = L.filter(l => !l.narr && l[2] && !/^\(/.test(l[2])).map(l => ({ hz: l[0], py: l[1], vi: l[2] })), w = sp[hn('mq' + f.day) % sp.length];
    if (!w || sp.length < 4) return townView();
    ask(w, '🎬 Trong phim có câu này. Nghĩa là gì?', ok => { if (ok) { xp(4); f.en = Math.min(EN_MAX, f.en + 20); fr('mei', 10); toast('🎬 Hiểu phim! +20 thể lực, Tiểu Mỹ ❤️ +10', 4000); } else toast('🎬 Phim hay nhưng hơi khó hiểu… lần sau nghe kỹ hơn nhé', 3500); H.save(); townView(); }, sp, 'mean');
  }
  /* ---- tủ sách của bà (chương 9) ---- */
  function shelf() {
    const f = F(); if (!f.q.shelf) { FLOATS.push({ t: '书 shū', s: 'tủ sách của bà · bám bụi', x: P.x, y: P.y - 1.4, life: 2 }); say('书'); see('书', 'shū', 'sách'); return toast('📚 Tủ sách của bà. Mở sau chương 9 (Học ở trường)'); }
    if (f.rd === f.day) return toast('📚 Hôm nay đọc rồi. Mai đọc tiếp nhé · 明天见！');
    const pool = sentences(); STC().forEach(c => { if (SCs().done[c.id]) (c.diary || []).forEach(d => { if (!/^\(/.test(d[2])) pool.push({ hz: d[0], py: d[1], vi: d[2] }); }); });
    const W = shuf(pool.slice()).slice(0, 5); let i = 0, ok = 0;
    const next = () => {
      if (i >= W.length) { f.rd = f.day; const g = ok * 8 + (ok === W.length ? 30 : 0); f.gold += g; xp(ok); dProg('read'); snd(ok >= 4 ? 'lvl' : 'coin'); H.save();
        return modal(`<h3>📚 读书 <span class="py">dúshū</span> · Đọc xong!</h3><p>Hiểu đúng <b>${ok}/${W.length}</b> câu · +${g}元${ok === W.length ? ' (thưởng đọc hết +30元)' : ''}</p><p>Mai đọc tiếp nhé. Học thêm chương mới thì tủ sách có thêm câu.</p><button class="fw-btn" data-k="x">Cất sách ▸</button>`); }
      ask(W[i], `📚 读书 dúshū · đọc sách của bà ${i + 1}/${W.length}`, r => { if (r) ok++; i++; next(); }, pool, 'mean');
    };
    snd('open'); next();
  }
  /* ---- điện thoại (chương 6) ---- */
  const tomorrowWx = () => wxOf(F().day + 1);
  function phoneView() {
    const f = F(), c = (k, t, s) => `<button class="fw-call" data-k="call" data-c="${k}">${NPCS[k] ? `<img src="${BASE}f/${k}.png">` : `<span class="ph">${k === 'tel' ? '🍜' : F().q.aunt ? '👩‍⚕️' : '❓'}</span>`}<div><b>${t}</b><small>${s}</small></div><i>📞</i></button>`;
    modal(`<h3>📱 手机 <span class="py">shǒujī</span> · Điện thoại</h3>${sayL(['喂，你好！', 'wèi, nǐ hǎo', 'A lô, xin chào!'])}<div class="fw-calls">
      ${c('pang', '胖婶 <span class="py">Pàng shěn</span> · 包子铺 <span class="py">bāozipù</span>', 'Tiệm bánh bao: đặt 2 包子 giao tận tay · 60元')}${c('liu', '刘奶奶 <span class="py">Liú nǎinai</span> · 商店 <span class="py">shāngdiàn</span>', 'Cửa hàng: mua hạt giống không cần ra tiệm')}${c('you', '小邮 <span class="py">Xiǎo Yóu</span> · 天气 <span class="py">tiānqì</span>', 'Thời tiết: hỏi trời ngày mai')}${c('mei', '小美 <span class="py">Xiǎo Měi</span>', 'Tiểu Mỹ: gọi hỏi thăm (❤️ mỗi ngày 1 lần)')}${storyFor('tel') ? c('tel', '西安饭店 · nhà hàng Tây An', '❗ Số bà Lưu cho · gọi sau 3 giờ chiều') : ''}${F().q.aunt ? c('aunt', '胡医生 · 135 0268 9734', 'Số đầy đủ trong sách của bà') : c('aunt', '135 026 …', 'Số trên mẩu giấy của Tiểu Bưu')}
      </div><button class="fw-btn alt" data-k="x">挂了 guà le · Cúp máy</button>`);
  }
  async function call(k) {
    const f = F(); modal(''); snd('tap'); const me = (a, b, c) => ln(a, b, c, { me: 1 });
    if (k === 'pang') {
      if (f.gold < 60) return dialog('pang', [me('喂，胖婶！我想买包子。', 'wèi, Pàng shěn! wǒ xiǎng mǎi bāozi.', 'A lô, thím Bàn! Cháu muốn mua bánh bao.'), ln('六十块！你的钱不够。', 'liùshí kuài! nǐ de qián bú gòu.', '60 đồng! Tiền của cháu không đủ rồi.')]);
      if (!roomFor('baozi')) return toast('🎒 Túi đầy!');
      await dialog('pang', [me('喂，胖婶！我想买包子。', 'wèi, Pàng shěn! wǒ xiǎng mǎi bāozi.', 'A lô, thím Bàn! Cháu muốn mua bánh bao.'), ln('好！你要几个？', 'hǎo! nǐ yào jǐ gè?', 'Được! Cháu lấy mấy cái?'), me('两个！谢谢！', 'liǎng gè! xièxie!', 'Hai cái ạ! Cảm ơn thím!'), ln('小虎马上给你送去！', 'Xiǎo Hǔ mǎshàng gěi nǐ sòng qù!', 'Tiểu Hổ mang tới cho cháu ngay!')]);
      f.gold -= 60; add('baozi', 2); snd('coin'); pop('baozi', '🎁 '); H.save(); return;
    }
    if (k === 'liu') { await dialog('liu', [me('喂，刘奶奶！我想买种子。', 'wèi, Liú nǎinai! wǒ xiǎng mǎi zhǒngzi.', 'A lô, bà Lưu! Cháu muốn mua hạt giống.'), ln('好！你要买什么？', 'hǎo! nǐ yào mǎi shénme?', 'Được! Cháu muốn mua gì?')]); return shop(); }
    if (k === 'you') {
      const w = tomorrowWx(), a = { rain: XMAS ? ['明天下雪。', 'míngtiān xià xuě', 'Mai tuyết rơi. Không cần tưới cây đâu!'] : ['明天下雨。', 'míngtiān xià yǔ', 'Mai trời mưa. Không cần tưới cây đâu!'], fog: ['明天有雾。', 'míngtiān yǒu wù', 'Mai có sương mù.'], wind: ['明天刮风。', 'míngtiān guā fēng', 'Mai gió to.'], cloud: ['明天多云。', 'míngtiān duōyún', 'Mai nhiều mây.'], sun: ['明天是晴天。', 'míngtiān shì qíngtiān', 'Mai trời nắng. Nhớ tưới cây nhé!'] }[w];
      return dialog('you', [me('喂，小邮！明天天气怎么样？', 'wèi, Xiǎo Yóu! míngtiān tiānqì zěnmeyàng?', 'A lô, Tiểu Bưu! Thời tiết ngày mai thế nào?'), ln(a[0], a[1], a[2])]);
    }
    if (k === 'mei') {
      const first = f.mc !== f.day; f.mc = f.day; if (first) fr('mei', 15);
      const L = [['我在家。你呢？', 'wǒ zài jiā. nǐ ne?', 'Mình ở nhà. Còn bạn?'], ['我姐姐给我打电话了！', 'wǒ jiějie gěi wǒ dǎ diànhuà le!', 'Chị mình vừa gọi điện cho mình!'], ['明天我们一起去钓鱼吧！', 'míngtiān wǒmen yìqǐ qù diàoyú ba!', 'Mai tụi mình cùng đi câu cá nhé!'], ['我很想吃饺子！', 'wǒ hěn xiǎng chī jiǎozi!', 'Mình thèm sủi cảo quá!']][hn('m' + f.day) % 4];
      return dialog('mei', [me('喂，小美！你好！', 'wèi, Xiǎo Měi! nǐ hǎo!', 'A lô, Tiểu Mỹ! Chào bạn!'), ln('喂？阮明！你好！', 'wèi? Ruǎn Míng! nǐ hǎo!', 'A lô? Nguyễn Minh! Chào bạn!'), ln(L[0], L[1], L[2], { note: first ? '❤️ +15 · gọi điện mỗi ngày cũng làm thân' : '' })]);
    }
    if (k === 'tel') return storyTalk('tel');
    if (k === 'aunt' && f.q.aunt) return dialog(null, [me('喂？胡医生，你好！', 'wèi? Hú yīshēng, nǐ hǎo!', 'A lô? Bác sĩ Hồ, chào cô!'), ln('您拨打的电话暂时无法接通，请稍后再拨。', 'nín bōdǎ de diànhuà zànshí wúfǎ jiētōng, qǐng shāohòu zài bō.', 'Số máy quý khách vừa gọi tạm thời không liên lạc được, xin gọi lại sau.', { who: '📞 Tổng đài', icon: '📞', note: 'Không ai nghe máy… Có lẽ cô ấy đang trực ở bệnh viện. (truyện còn tiếp ở chương 10)' })]);
    if (k === 'aunt') return dialog(null, [me('喂？你好！', 'wèi? nǐ hǎo!', 'A lô? Xin chào!'), ln('对不起，您拨打的号码不完整。', 'duìbuqǐ, nín bōdǎ de hàomǎ bù wánzhěng.', 'Xin lỗi, số máy quý khách vừa gọi không đầy đủ.', { who: '📞 Tổng đài', icon: '📞', note: 'Chỉ có 6 số đầu. Phải tìm ra những số còn lại… (truyện còn tiếp ở các chương sau)' })]);
  }
  /* ---- xe buýt lên thị trấn (chương 6) ---- */
  const TOWN = [['mianfen', 20], ['dami', 15], ['niunai', 25], ['jidan', 30], ['pingguo', 45], ['tang', 20]];
  function busView() {
    const f = F(); if (!f.q.bus) return toast('🚌 车站 chēzhàn · bến xe. Xe lên thị trấn mở ở chương 6 (số điện thoại)');
    if (f.t < 480 || f.t >= 1020) return toast('🚌 Xe chạy 8:00–17:00 · 车站 chēzhàn');
    modal(`<h3>🚌 车站 <span class="py">chēzhàn</span> · Bến xe</h3>${sayL(['我想去超市。', 'wǒ xiǎng qù chāoshì', 'Tôi muốn đi siêu thị.'])}<p>Vé xe 10元 · đi mất 1 giờ · siêu thị bán 面粉, 大米, 牛奶, 鸡蛋… để nấu ăn.</p><div class="fw-row"><button class="fw-btn" data-k="bus" ${f.gold < 10 ? 'disabled' : ''}>坐车去 · Đi (10元)</button><button class="fw-btn alt" data-k="x">Thôi</button></div>`);
  }
  function goTown() { const f = F(); if (f.gold < 10) return; f.gold -= 10; f.t += 60; f.town = 1; snd('coin'); say('坐车去'); see('坐车', 'zuò chē', 'đi xe'); FADE = 1; townView(); }
  function townView() {
    const f = F();
    modal(`<div class="fw-shead"><div class="ph">🏪</div><div><h3>超市 <span class="py">chāoshì</span> · Siêu thị thị trấn · 💰 ${f.gold}元 · ⏰ ${clock()}</h3>${sayL(['欢迎！你想买什么？', 'huānyíng! nǐ xiǎng mǎi shénme', 'Chào mừng! Bạn muốn mua gì?'])}</div></div><div class="fw-shop">${TOWN.map(([id, p]) => { const it = IT[id]; return `<div class="fw-it"><img src="${icon(id)._url}"><div><b class="zh">${it.hz}</b> <span class="py">${it.py}</span><small class="rv on" data-k="rv"><em>👁 nghĩa?</em><span>${esc(it.vi)}</span></small></div><button data-k="tbuy" data-id="${id}" data-n="1" ${f.gold < p ? 'disabled' : ''}>${p}元</button><button data-k="tbuy" data-id="${id}" data-n="5" ${f.gold < p * 5 ? 'disabled' : ''}>×5</button></div>`; }).join('')}</div>
${f.q.movie ? `<p><b>🎬 电影院 diànyǐngyuàn</b> · rạp phim sau siêu thị: phim về làng Thanh Sơn, cuối phim có câu hỏi nghe hiểu.</p><div class="fw-row"><button class="fw-btn" data-k="movie" ${f.gold < 20 || f.mv === f.day ? 'disabled' : ''}>🎬 看电影 · Xem phim (20元, 2 giờ)${f.mv === f.day ? ' · đã xem' : ''}</button></div>` : ''}
      <p><b>Về làng:</b></p><div class="fw-row"><button class="fw-btn" data-k="home2" data-v="bus">🚌 坐车 · xe buýt (miễn phí, 1 giờ)</button><button class="fw-btn alt" data-k="home2" data-v="taxi" ${f.gold < 40 ? 'disabled' : ''}>🚕 出租车 · taxi (40元, 20 phút)</button></div>`);
  }
  function tbuy(id, n) { const f = F(), p = (TOWN.find(x => x[0] === id) || [])[1]; if (!p || f.gold < p * n || !add(id, n)) return; f.gold -= p * n; snd('coin'); say(`我想买${IT[id].hz}`); see('我想买', 'wǒ xiǎng mǎi', 'tôi muốn mua'); H.save(); townView(); }
  function backHome(v) {
    const f = F(); if (v === 'taxi') { if (f.gold < 40) return; f.gold -= 40; f.t += 20; say('坐出租车'); see('出租车', 'chūzūchē', 'taxi'); } else { f.t += 60; say('坐车'); }
    f.town = 0; modal(''); FADE = 1; P.m = 'out'; P.x = 58.5; P.y = 6.7; P.path = null; snd('open'); H.save();
    toast(v === 'taxi' ? '🚕 出租车 chūzūchē · về tới làng' : '🚌 Về tới bến xe làng'); }

  RCP.forEach(r => { if (!IT[r[0]]) def(r[0], r[1], r[2], r[3], { dish: 1, food: r[5], sell: r[6], shape: r[8], col: r[9] }); });

  /* ================= gắn bó lâu dài: chuỗi ngày · tim ❤️ · sân khấu · bình phun · rương · chợ phiên ================= */
  const perk = k => ((F().hm || {})[k] || 0) >= 2;
  const HEARTS = { // [mốc ❤️2: câu + quà], [❤️4: câu + đặc quyền], [❤️6: kỷ niệm về bà]
    wang: [['你是我们村的好孩子！这些给你。', 'nǐ shì wǒmen cūn de hǎo háizi! zhèxiē gěi nǐ.', 'Cháu là đứa trẻ ngoan của làng ta! Mấy thứ này cho cháu.', 's_tudou', 5], ['我的马给你坐！你去哪儿都很快。', 'wǒ de mǎ gěi nǐ zuò! nǐ qù nǎr dōu hěn kuài.', 'Ông cho cháu cưỡi ngựa! Cháu đi đâu cũng nhanh.', '🐴 Đi nhanh hơn 15%'], ['你奶奶来的那天，下大雪。她一个人，很冷，可是她很高兴。', 'nǐ nǎinai lái de nà tiān, xià dà xuě. tā yí gè rén, hěn lěng, kěshì tā hěn gāoxìng.', 'Ngày bà cháu tới làng, tuyết rơi dày. Bà ấy một mình, lạnh lắm, nhưng vui lắm.']],
    liu: [['你常常来看我，我很高兴！这些种子给你。', 'nǐ chángcháng lái kàn wǒ, wǒ hěn gāoxìng! zhèxiē zhǒngzi gěi nǐ.', 'Cháu hay đến thăm bà, bà vui lắm! Hạt giống này cho cháu.', 's_caomei', 3], ['我的种子，你买，便宜一点儿！', 'wǒ de zhǒngzi, nǐ mǎi, piányi yìdiǎnr!', 'Hạt giống của bà, cháu mua thì bà bớt cho!', '🌱 Hạt giống ở tiệm bà Lưu giảm 20%'], ['你奶奶和我天天一起喝茶。她说，她很想她的儿子。', 'nǐ nǎinai hé wǒ tiāntiān yìqǐ hē chá. tā shuō, tā hěn xiǎng tā de érzi.', 'Bà cháu với bà ngày nào cũng uống trà. Bà ấy nói rất nhớ con trai.']],
    pang: [['你喜欢我的包子吗？今天的包子给你！', 'nǐ xǐhuan wǒ de bāozi ma? jīntiān de bāozi gěi nǐ!', 'Cháu thích bánh bao của thím không? Bánh bao hôm nay cho cháu!', 'baozi', 4], ['你是我的好朋友！我的包子，你买，十五块！', 'nǐ shì wǒ de hǎo péngyou! wǒ de bāozi, nǐ mǎi, shíwǔ kuài!', 'Cháu là bạn thân của thím! Bánh bao cháu mua chỉ 15 đồng!', '🥟 Bánh bao chỉ 15元'], ['你奶奶的饺子非常好吃。她说，这是她女儿喜欢吃的。', 'nǐ nǎinai de jiǎozi fēicháng hǎochī. tā shuō, zhè shì tā nǚ’ér xǐhuan chī de.', 'Sủi cảo bà cháu làm ngon lắm. Bà bảo đó là món con gái bà thích.']],
    zhou: [['你身体很好！这个药给你，累了就喝。', 'nǐ shēntǐ hěn hǎo! zhège yào gěi nǐ, lèi le jiù hē.', 'Cháu khoẻ lắm! Thuốc này cho cháu, mệt thì uống.', 'buyao', 2], ['你是好孩子。我的药，你买，四十块。', 'nǐ shì hǎo háizi. wǒ de yào, nǐ mǎi, sìshí kuài.', 'Cháu ngoan lắm. Thuốc bổ của ta cháu mua chỉ 40 đồng.', '🌿 Thuốc bổ chỉ 40元'], ['你奶奶病了，她的女儿来看她。她们说越南语。', 'nǐ nǎinai bìng le, tā de nǚ’ér lái kàn tā. tāmen shuō Yuènán yǔ.', 'Hồi bà cháu ốm, con gái bà đến thăm. Hai mẹ con nói tiếng Việt với nhau.']],
    li: [['你学得很好！这些苹果给你。', 'nǐ xué de hěn hǎo! zhèxiē píngguǒ gěi nǐ.', 'Em học giỏi lắm! Mấy quả táo này cho em.', 'pingguo', 3], ['你是我的好学生！学一课，我给你五十块。', 'nǐ shì wǒ de hǎo xuésheng! xué yí kè, wǒ gěi nǐ wǔshí kuài.', 'Em là học trò giỏi của cô! Học xong một bài cô thưởng thêm 50 đồng.', '📚 Học xong mỗi bài ở lớp +50元'], ['你奶奶是我的老师。我小的时候，她教我读书。', 'nǐ nǎinai shì wǒ de lǎoshī. wǒ xiǎo de shíhou, tā jiāo wǒ dúshū.', 'Bà em là cô giáo của cô. Hồi cô còn nhỏ, bà dạy cô đọc sách.']],
    zhang: [['你的工作很好！这些石头给你。', 'nǐ de gōngzuò hěn hǎo! zhèxiē shítou gěi nǐ.', 'Cháu làm việc giỏi lắm! Chỗ đá này cho cháu.', 'shitou', 10], ['我给你做洒水器，便宜！', 'wǒ gěi nǐ zuò sǎshuǐqì, piányi!', 'Ta làm bình phun nước cho cháu, giá rẻ!', '💦 Bình phun nước rẻ hơn 40%'], ['你奶奶的锄头是我做的。她用了二十年！', 'nǐ nǎinai de chútou shì wǒ zuò de. tā yòng le èrshí nián!', 'Cái cuốc của bà cháu là ta rèn. Bà dùng suốt 20 năm!']],
    he: [['你的房子很好！这些木头给你。', 'nǐ de fángzi hěn hǎo! zhèxiē mùtou gěi nǐ.', 'Nhà cháu đẹp lắm! Chỗ gỗ này cho cháu.', 'mutou', 10], ['我给你的箱子做大一点儿！', 'wǒ gěi nǐ de xiāngzi zuò dà yìdiǎnr!', 'Bác đóng rương của cháu to thêm!', '📦 Rương trong nhà thêm 12 ô'], ['你奶奶的房子是我做的。她说：「我的孩子们会来这儿。」', 'nǐ nǎinai de fángzi shì wǒ zuò de. tā shuō: “wǒ de háizimen huì lái zhèr.”', 'Nhà của bà cháu do bác dựng. Bà ấy nói: "Các con tôi sẽ đến đây."']],
    chen: [['我们一起钓鱼吧！这些鱼给你。', 'wǒmen yìqǐ diàoyú ba! zhèxiē yú gěi nǐ.', 'Mình cùng đi câu nhé! Mấy con cá này cho cháu.', 'liyu', 3], ['我教你钓鱼！鱼来得很快。', 'wǒ jiāo nǐ diàoyú! yú lái de hěn kuài.', 'Chú dạy cháu câu cá! Cá cắn câu nhanh hơn.', '🎣 Cá cắn câu nhanh gấp đôi'], ['你奶奶常常坐在河边，看那边的山。她说，越南在那边。', 'nǐ nǎinai chángcháng zuò zài hébiān, kàn nàbiān de shān. tā shuō, Yuènán zài nàbiān.', 'Bà cháu hay ngồi bờ sông nhìn dãy núi đằng kia. Bà nói Việt Nam ở phía đó.']],
    mei: [['你是我的好朋友！这些花给你。', 'nǐ shì wǒ de hǎo péngyou! zhèxiē huā gěi nǐ.', 'Bạn là bạn thân của mình! Mấy bông hoa này tặng bạn.', 'yehua', 3], ['和你说话，我很高兴！你也很高兴吗？', 'hé nǐ shuōhuà, wǒ hěn gāoxìng! nǐ yě hěn gāoxìng ma?', 'Nói chuyện với bạn mình vui lắm! Bạn cũng vui chứ?', '💬 Nói chuyện với Tiểu Mỹ mỗi ngày +15 thể lực'], ['我小的时候，你奶奶教我唱歌。她唱越南歌，非常好听。', 'wǒ xiǎo de shíhou, nǐ nǎinai jiāo wǒ chàng gē. tā chàng Yuènán gē, fēicháng hǎotīng.', 'Hồi nhỏ bà bạn dạy mình hát. Bà hát bài tiếng Việt, hay lắm.']],
    hu: [['哥哥，这些糖给你！', 'gēge, zhèxiē táng gěi nǐ!', 'Anh ơi, kẹo này cho anh!', 'tang', 3], ['你的鸡，我天天来喂！', 'nǐ de jī, wǒ tiāntiān lái wèi!', 'Gà của anh, ngày nào em cũng sang cho ăn!', '🐔 Tiểu Hổ cho gà ăn giúp: sáng nào cũng đủ trứng'], ['你奶奶说，她有一个孙子，在河内。那是你吗？', 'nǐ nǎinai shuō, tā yǒu yí gè sūnzi, zài Hénèi. nà shì nǐ ma?', 'Bà anh nói bà có một đứa cháu ở Hà Nội. Đó là anh phải không?']],
    you: [['我天天送信，很累！这个给你，我们一起吃！', 'wǒ tiāntiān sòng xìn, hěn lèi! zhège gěi nǐ, wǒmen yìqǐ chī!', 'Ngày nào tôi cũng đưa thư, mệt lắm! Cái này cho cậu, mình cùng ăn!', 'baozi', 2], ['你的东西，我帮你卖，多一点儿钱！', 'nǐ de dōngxi, wǒ bāng nǐ mài, duō yìdiǎnr qián!', 'Đồ của cậu, tôi mang bán giúp, được thêm chút tiền!', '📦 Thùng bán được thêm 10% tiền'], ['你奶奶每个月都给越南写信。可是，没有回信。', 'nǐ nǎinai měi gè yuè dōu gěi Yuènán xiě xìn. kěshì, méiyǒu huí xìn.', 'Tháng nào bà cậu cũng viết thư về Việt Nam. Nhưng chẳng có thư hồi âm.']]
  };
  const HTIER = [200, 400, 600], HREPLY = [['谢谢你！', 'xièxie nǐ!', 'Cảm ơn nhé!'], ['太好了！谢谢！', 'tài hǎo le! xièxie!', 'Tuyệt quá! Cảm ơn!'], ['谢谢你！我想知道她的事。', 'xièxie nǐ! wǒ xiǎng zhīdào tā de shì.', 'Cảm ơn! Cháu muốn biết thêm chuyện của bà.']];
  async function heartEvent(k) {
    const f = F(); f.hm = f.hm || {}; const got = f.hm[k] || 0, T = HEARTS[k]; if (!T || got >= 3 || (f.fr[k] || 0) < HTIER[got]) return false;
    const e = T[got]; f.hm[k] = got + 1; let note = '';
    if (got === 0) { const ok = add(e[3], e[4]); if (!ok) { f.hm[k] = 0; return false; } note = `💖 ❤️2 · quà: <b class="zh">${IT[e[3]].hz}</b> ${IT[e[3]].py} ×${e[4]}`; snd('pick'); }
    if (got === 1) note = `💖 ❤️4 · đặc quyền mới: <b>${e[3]}</b>`;
    if (got === 2) note = '💖 ❤️6 · 📜 một kỷ niệm về bà (lưu trong ❤️ Sổ bạn bè)';
    H.save(); burst(P.x, P.y - 1.4, ['#ff6b9a', '#ffd1dc', '#fff'], 18, { up: 90, g: 40, life: 1.2 });
    await dialog(k, [ln(e[0], e[1], e[2], { note }), ln(...HREPLY[got], { me: 1 })]);
    if (got === 1) toast(`💖 ${NPCS[k].n}: ${e[3]}`, 5000); try { H.cheer(); } catch (er) { }
    return true;
  }
  function friendsView() {
    const f = F(), hm = f.hm || {}, mem = [];
    const rows = Object.keys(NPCS).map(k => { const fp = f.fr[k] || 0, got = hm[k] || 0, T = HEARTS[k];
      if (got >= 3) mem.push([k, T[2]]);
      const nx = got >= 3 ? '✅ Đã thân thiết hết mức' : `Mốc tiếp: ❤️${[2, 4, 6][got]} → ${got === 0 ? '🎁 quà' : got === 1 ? T[1][3] : '📜 kỷ niệm về bà'}`;
      const lv = (f.lv || {})[k] ? `💖 thích nhất: <b class="zh">${IT[LOVE[k]].hz}</b>` : '💖 thích nhất: ❓ (tặng thử nhiều món)';
      const pk = got >= 2 ? `<br>⭐ ${T[1][3]}` : '';
      return `<div class="fw-it"><img src="${BASE}f/${k}.png"><div><b class="zh">${NPCS[k].n}</b> <span class="py">${NPCS[k].py}</span> ${hearts(k)}<small>${nx} · ${(fp % 100)}/100<br>${f.talk[k] === f.day ? '🗣️ ✅' : '🗣️ ⬜'} ${f.gift[k] === f.day ? '🎁 ✅' : '🎁 ⬜'} · ${lv}${pk}</small></div></div>`; }).join('');
    modal(`<h3>❤️ Sổ bạn bè · 朋友 <span class="py">péngyou</span></h3><p>Mỗi ngày nói chuyện (+10) và tặng quà (+20 → +80) để tăng ❤️. Đủ ❤️2 có quà, ❤️4 có đặc quyền, ❤️6 người đó kể chuyện về bà.</p><div class="fw-shop">${rows}</div>${nsView()}
      ${mem.length ? `<h3>📜 Kỷ niệm về bà (${mem.length}/11)</h3><div class="fw-diary">${mem.map(([k, e]) => `<div class="fw-dl"><span class="zh">${zhHTML(e[0])}</span><button class="fw-say sm" data-k="sayv" data-hz="${esc(e[0])}" data-sp="${k}">🔊</button><div class="py rv" data-k="rv"><em>👁 ${NPCS[k].n} kể</em><span>${esc(e[1])}<br><b>${esc(e[2])}</b></span></div></div>`).join('')}</div>` : ''}
      <button class="fw-btn" data-k="x">Đóng</button>`);
  }

  /* ---- chuỗi ngày học (ngày thật) ---- */
  const STK = [['💰', '50元', f => { f.gold += 50; }], ['🌱', 'hạt giống ×5', f => { const s = Object.values(IT).find(x => x.seedOf && IT[x.seedOf].se === season().i); s && add(s.id, 5); }], ['💰', '100元', f => { f.gold += 100; }], ['🌿', '补药 ×1 thuốc bổ', () => add('buyao', 1)], ['💰', '150元', f => { f.gold += 150; }], ['🧧', '福袋 túi may mắn', () => luck()], ['💦', '洒水器 bình phun nước + 200元', f => { add('sasui', 1); f.gold += 200; }]];
  const dayKey = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function stkNext() { const f = F(), t = H.today, s = f.stk || { last: '', n: 0 }; const d = new Date(t + 'T12:00:00'); d.setDate(d.getDate() - 1); return s.last === dayKey(d) ? s.n + 1 : 1; }
  let STKW = 0;
  function streakTick() {
    const f = F(); if (STKW || SIT || !H.today || !f.q.arrived || modalOpen || DLG || CUT || LOCK || FISH || P.path || (f.stk && f.stk.last === H.today)) return;
    STKW = 1; setTimeout(() => { if (modalOpen || DLG || CUT) { STKW = 0; return; } streakView(); }, 1200);
  }
  function streakView() {
    const f = F(), n = stkNext(), cur = (n - 1) % 7;
    const box = STK.map((r, i) => `<div class="${i < cur ? 'ok' : i === cur ? 'on' : ''}"><b>${i + 1}</b><i>${i < cur ? '✅' : r[0]}</i><small>${r[1]}</small></div>`).join('');
    const nw = f.q.upd3 ? '' : '<p class="note">✨ <b>Mới:</b> ❤️ mốc tim có quà + đặc quyền (Sổ bạn bè trong 📖) · 🏮 góp đồ sửa sân khấu cũ ở quảng trường · 💦 bình phun nước tự tưới (lò rèn) · 📦 rương của bà trong nhà · 🛒 chợ phiên mỗi Chủ nhật</p>';
    modal(`<h3>🔥 连续 ${n} 天 <span class="py">liánxù ${n} tiān</span> · Chuỗi ${n} ngày</h3><p>Ngày nào (ngày thật) cũng mở game là có quà. Bỏ một ngày thì chuỗi về lại 1. Ngày thứ 7: 💦 bình phun nước!</p><div class="fw-stk">${box}</div>${nw}<button class="fw-btn" data-k="stk">领取 <span class="py">lǐngqǔ</span> · Nhận quà ngày ${n}</button>`);
    say('太好了！');
  }
  function streakClaim() {
    const f = F(); if (f.stk && f.stk.last === H.today) return modal(''); const n = stkNext(); f.stk = { last: H.today, n }; f.q.upd3 = 1;
    STK[(n - 1) % 7][2](f); snd('lvl'); confetti(); bar(); H.save(); modal(''); toast(`🔥 Chuỗi ${n} ngày · nhận ${STK[(n - 1) % 7][1]}`, 4000);
  }
  function luck() {
    const f = F(), r = Math.random(); let t;
    if (r < .4) { const g = 60 + Math.floor(Math.random() * 15) * 10; f.gold += g; t = `💰 ${g}元`; }
    else if (r < .65) { const s = Object.values(IT).filter(x => x.seedOf && IT[x.seedOf].se === season().i), it = s[Math.floor(Math.random() * s.length)]; add(it.id, 4); t = `🌱 ${it.hz} ${it.py} (${it.vi}) ×4`; }
    else if (r < .8) { add('buyao', 1); t = '🌿 补药 bǔyào (thuốc bổ) ×1'; }
    else if (r < .9) { add('sasui', 1); t = '💦 洒水器 ×1'; }
    else { add('jiaozi', 2); t = '🥟 饺子 ×2'; }
    snd('coin'); toast(`🧧 福袋 fúdài mở ra: ${t}`, 4500); see('福袋', 'fúdài', 'túi may mắn'); H.save(); return t;
  }

  /* ---- bình phun nước 洒水器 ---- */
  const SPRC = () => perk('zhang') ? 120 : 200;
  function sprBuy() { const f = F(), c = SPRC(); if (f.gold < c || have('shitou') < 5 || have('mutou') < 3 || !roomFor('sasui')) return; f.gold -= c; useUp('shitou', 5); useUp('mutou', 3); add('sasui', 1); snd('coin'); say('洒水器'); see('洒水器', 'sǎshuǐqì', 'bình phun nước'); H.save(); smithView(); toast('💦 Cầm 洒水器 rồi bấm một ô trên ruộng để đặt. Sáng nào nó cũng tưới 8 ô xung quanh', 6000); }
  function sprPlace(k) { const f = F(); f.spr = f.spr || {}; f.spr[k] = 1; take(f.sel, 1); snd('stone'); const [x, y] = k.split(',').map(Number); burst(x + .5, y + .5, ['#9ad7ff', '#fff'], 10, { g: 60 });
    FLOATS.push({ t: '洒水器 sǎshuǐqì', s: 'mỗi sáng tự tưới 8 ô quanh nó', x: x + .5, y: y - .6, life: 2.2 }); say('洒水器'); if (!f.q.spr1) { f.q.spr1 = 1; setTimeout(() => toast('💦 Xới đất + gieo hạt ở 8 ô quanh bình phun: sáng nào cũng được tưới. Muốn nhặt lại thì cầm cuốc chim 镐 bấm vào nó', 7000), 500); } H.save(); }
  function sprTap(k) { const f = F(), h = held(), [x, y] = k.split(',').map(Number);
    if (h && h.id === 'gao') { if (!add('sasui', 1)) return; delete f.spr[k]; snd('stone'); H.save(); return; }
    FLOATS.push({ t: '洒水器 sǎshuǐqì', s: 'tự tưới 8 ô quanh · cầm 镐 để nhặt lên', x: x + .5, y: y - .6, life: 2 }); say('洒水器'); }
  function sprWater(f) { let n = 0; Object.keys(f.spr || {}).forEach(k => { const [x, y] = k.split(',').map(Number); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const t = f.til[K(x + dx, y + dy)]; if (t && t.w !== f.day) { t.w = f.day; n++; } } }); return n; }
  function drawSprs(g, now) { const f = F(); for (const k in (f.spr || {})) { const [x, y] = k.split(',').map(Number), X = x * TS, Y = y * TS;
    g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(X + 4, Y + 12, 8, 2); g.fillStyle = '#7d8a96'; g.fillRect(X + 6, Y + 6, 4, 7); g.fillStyle = '#b8c4cf'; g.fillRect(X + 7, Y + 6, 1, 7); g.fillStyle = '#2f7fc1'; g.fillRect(X + 4, Y + 4, 8, 3); g.fillStyle = '#9ad7ff'; g.fillRect(X + 5, Y + 4, 2, 1);
    if (f.t < DAY0 + 90) { for (let i = 0; i < 6; i++) { const a = now / 200 + i * 1.05, r = 5 + (now / 60 + i * 7) % 10; g.fillStyle = 'rgba(154,215,255,.85)'; g.fillRect(X + 8 + Math.cos(a) * r, Y + 6 + Math.sin(a) * r * .6, 1.5, 1.5); } } } }

  /* ---- rương của bà 箱子 ---- */
  const CHC = () => perk('he') ? 36 : 24;
  function chestView() {
    const f = F(); f.chest = f.chest || []; const b = (k, i, s) => `<button data-k="${k}" data-i="${i}"><img src="${icon(s.id)._url}"><b>${s.n > 1 ? s.n : ''}</b><span class="zh">${IT[s.id].hz}</span><small class="cv">${esc(IT[s.id].vi.replace(/ \(.*/, ''))}</small></button>`;
    const bag = f.inv.map((s, i) => s && !IT[s.id].tool ? b('cin', i, s) : '').join('');
    modal(`<h3>📦 箱子 <span class="py">xiāngzi</span> · Rương của bà (${f.chest.length}/${CHC()} ô)</h3><p>Bấm món trong túi để cất vào rương · bấm món trong rương để lấy ra.</p><p><b>🎒 Túi</b></p><div class="fw-grid">${bag || '<small>Túi không có gì để cất (dụng cụ luôn mang theo).</small>'}</div><p><b>📦 Rương</b></p><div class="fw-grid">${f.chest.map((s, i) => b('cout', i, s)).join('') || '<small>Rương trống.</small>'}</div><button class="fw-btn" data-k="x">Đóng rương</button>`);
    if (!f.q.chest1) { f.q.chest1 = 1; say('箱子'); see('箱子', 'xiāngzi', 'cái rương'); }
  }
  function cin(i) { const f = F(), s = f.inv[i]; if (!s || IT[s.id].tool) return; f.chest = f.chest || []; const c = f.chest.find(x => x.id === s.id); if (c) c.n += s.n; else { if (f.chest.length >= CHC()) return toast('📦 Rương đầy rồi'); f.chest.push({ id: s.id, n: s.n }); } f.inv[i] = null; snd('pick'); bar(); H.save(); chestView(); }
  function cout(i) { const f = F(), s = (f.chest || [])[i]; if (!s) return; if (!add(s.id, s.n)) return; f.chest.splice(i, 1); snd('pick'); H.save(); chestView(); }

  /* ---- sửa sân khấu cũ 老戏台: góp đồ theo bộ ---- */
  const STB = [
    { id: 'veg', n: '🥬 Rau của làng', it: [['luobo', 5], ['baicai', 3], ['tudou', 2]], rw: ['300元 + 5 hạt 草莓', f => { f.gold += 300; add('s_caomei', 5); }] },
    { id: 'wild', n: '🌼 Quà của rừng', it: [['yehua', 2], ['yecai', 2], ['mogu', 2]], rw: ['3 补药 thuốc bổ', () => add('buyao', 3)] },
    { id: 'fish', n: '🐟 Cá sông', it: [['liyu', 1], ['caoyu', 1], ['jiyu', 1], ['xia', 2]], rw: ['1 洒水器 bình phun nước', () => add('sasui', 1)] },
    { id: 'food', n: '🍲 Bếp ăn của làng', it: [['luobotang', 1], ['jidantang', 1], ['yutang', 1]], rw: ['500元', f => { f.gold += 500; }] },
    { id: 'mat', n: '🪵 Gỗ và đá', it: [['mutou', 30], ['shitou', 30]], rw: ['2 洒水器 bình phun nước', () => add('sasui', 2)] },
    { id: 'gold', n: '💰 Góp tiền làm mái', gold: 2000, rw: ['❤️ +50 với cả làng', () => Object.keys(NPCS).forEach(k => fr(k, 50))] }
  ];
  const stDone = () => STB.filter(b => (F().bdone || {})[b.id]).length;
  function stageView() {
    const f = F(); f.bd = f.bd || {}; f.bdone = f.bdone || {}; const dn = stDone();
    const rows = STB.map(b => { const done = f.bdone[b.id], g = f.bd[b.id] || {};
      const ing = b.gold ? `<span class="${f.gold >= b.gold || done ? 'ok' : 'no'}">${b.gold}元</span>` : b.it.map(([id, n]) => { const d = g[id] || 0, hv = have(id); return `<span class="${done || d >= n ? 'ok' : hv ? 'ok' : 'no'}"><b class="zh">${IT[id].hz}</b> ${esc(IT[id].vi.replace(/ \(.*/, ''))} ${done ? n : d}/${n}${!done && d < n ? `<small>(túi ${hv})</small>` : ''}</span>`; }).join(' ');
      const can = !done && (b.gold ? f.gold >= b.gold : b.it.some(([id, n]) => (g[id] || 0) < n && have(id) > 0));
      return `<div class="fw-it${done ? ' lock' : ''}"><div><b>${b.n}</b>${done ? ' ✅' : ''}<div class="ing">${ing}</div><small>Thưởng: ${b.rw[0]}</small></div><button data-k="bdn" data-b="${b.id}" ${can ? '' : 'disabled'}>${done ? '✅' : '捐 Góp'}</button></div>`; }).join('');
    modal(`<h3>🏮 老戏台 <span class="py">lǎo xìtái</span> · Sửa sân khấu cũ (${dn}/${STB.length})</h3>${sayL(['我们一起修老戏台吧！', 'wǒmen yìqǐ xiū lǎo xìtái ba', 'Mình cùng nhau sửa sân khấu cũ nhé!'])}<p>Ngày xưa bà Hoa hay hát ở đây. Góp đủ mỗi bộ đồ thì được thưởng và sân khấu treo thêm một chiếc đèn lồng 🏮. Đủ ${STB.length} bộ: sân khấu sửa xong, <b>tối thứ Bảy nào cũng có đêm hội</b>.</p><div class="fw-shop">${rows}</div><button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function donate(bid) {
    const f = F(), b = STB.find(x => x.id === bid); if (!b || (f.bdone || {})[bid]) return; f.bd = f.bd || {}; f.bdone = f.bdone || {}; const g = f.bd[bid] = f.bd[bid] || {};
    if (b.gold) { if (f.gold < b.gold) return; f.gold -= b.gold; }
    else b.it.forEach(([id, n]) => { const t = Math.min(n - (g[id] || 0), have(id)); if (t > 0) { useUp(id, t); g[id] = (g[id] || 0) + t; } });
    snd('coin'); say('谢谢你！');
    if (b.gold || b.it.every(([id, n]) => (g[id] || 0) >= n)) {
      f.bdone[bid] = 1; b.rw[1](f); snd('lvl'); confetti(); xp(5); toast(`🏮 Xong bộ ${b.n} · thưởng ${b.rw[0]}`, 5000);
      if (stDone() === STB.length) { f.q.stage = 1; f.gold += 1000; setTimeout(() => { titleCard('老戏台修好了！', 'Sân khấu cũ đã sửa xong', '+1000元 · tối thứ Bảy 19:00–23:00 có đêm hội ở quảng trường', 5000); confetti(); }, 600); }
    }
    bar(); H.save(); stageView();
  }
  function drawStageFx(g, now) {
    const f = F(), n = stDone(), night = f.t >= 1080 || f.t < 360;
    for (let i = 0; i < n; i++) { const x = (36.35 + i * .66) * TS, y = (f.q.stage ? 14.75 : 13.8) * TS + (i % 2) * 3 + Math.sin(now / 700 + i) * .8;
      if (night) { g.fillStyle = 'rgba(255,120,60,.22)'; g.beginPath(); g.arc(x, y + 3, 7, 0, 7); g.fill(); }
      g.fillStyle = '#5a3b00'; g.fillRect(x - .5, y - 4, 1, 3); g.fillStyle = '#d62828'; g.beginPath(); g.ellipse(x, y + 2, 3, 3.6, 0, 0, 7); g.fill(); g.fillStyle = '#ffd23f'; g.fillRect(x - 2, y - 1.5, 4, 1); g.fillRect(x - 2, y + 5, 4, 1); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x - 1.5, y, 1, 2); }
    if (f.q.stage) { g.fillStyle = '#b71c1c'; g.fillRect(36.55 * TS, 14.35 * TS, 2.9 * TS, 5); g.fillStyle = '#ffd23f'; g.fillRect(36.55 * TS, 14.35 * TS + 5, 2.9 * TS, 1); }
  }
  async function festival() {
    const f = F(); if (f.fest === f.day) return toast('🏮 Đêm hội tối nay xong rồi, thứ Bảy tuần sau nhé!');
    f.fest = f.day; H.save(); LOCK = 1;
    try { await dialog('wang', [ln('', '', 'Cả làng tụ tập trước sân khấu. Đèn lồng đỏ sáng rực.', { narr: 1 }), ln('大家晚上好！今天晚上，我们一起唱歌！', 'dàjiā wǎnshang hǎo! jīntiān wǎnshang, wǒmen yìqǐ chàng gē!', 'Chào cả làng! Tối nay chúng ta cùng hát nhé!'), ln('我爱我的家，我爱青山村！', 'wǒ ài wǒ de jiā, wǒ ài Qīngshān cūn!', 'Tôi yêu nhà tôi, tôi yêu làng Thanh Sơn!', { sp: 'mei' }), ln('今天的月亮很漂亮！', 'jīntiān de yuèliang hěn piàoliang!', 'Trăng hôm nay đẹp quá!', { sp: 'mei' }), ln('你也来！我们一起玩吧！', 'nǐ yě lái! wǒmen yìqǐ wán ba!', 'Bạn cũng lên đây! Mình cùng chơi nhé!', { sp: 'hu' })]); } finally { LOCK = 0; }
    const pool = learnedList().length >= 4 ? learnedList() : allWords(), W = shuf(pool.slice()).slice(0, 3); let i = 0, ok = 0;
    const next = () => {
      if (i >= W.length) { const g = ok * 40; f.gold += g; Object.keys(NPCS).forEach(k => fr(k, 20)); xp(5); confetti(); snd('lvl'); H.save();
        return modal(`<h3>🏮 Đêm hội 晚会 <span class="py">wǎnhuì</span></h3><p>Đoán đúng ${ok}/${W.length} · +${g}元 · ❤️ +20 với cả làng</p><p>Thứ Bảy tuần sau lại có đêm hội nhé!</p><button class="fw-btn" data-k="x">晚安 · Chúc ngủ ngon ▸</button>`); }
      ask(W[i], `🏮 Trò chơi đêm hội · nghe và chọn ${i + 1}/${W.length}`, r => { if (r) ok++; i++; next(); }, pool, 'listen');
    };
    next();
  }

  /* ---- chợ phiên Chủ nhật 集市 ---- */
  const MKP = [['s_caomei', 65], ['sasui', 160], ['buyao', 55], ['pingguo', 30], ['niunai', 20], ['tang', 12], ['mianfen', 18], ['dami', 12]];
  const MKB = ['mogu', 'yehua', 'yecai', 'jidan', 'luobo', 'baicai', 'tudou', 'liyu', 'caoyu', 'jiyu', 'xia'];
  const mkOpen = () => { const f = F(); return season().wd === 6 && f.t >= 480 && f.t < 1080; };
  function mkStock() { const f = F(), R = rnd(hn('mk' + f.day)), p = MKP.slice(), out = []; while (out.length < 3) out.push(p.splice(Math.floor(R() * p.length), 1)[0]); return { st: out, buy: MKB[Math.floor(R() * MKB.length)] }; }
  function market() {
    const f = F(); if (!mkOpen()) return toast('🛒 集市 jíshì · chợ phiên chỉ họp Chủ nhật 8:00–18:00');
    f.mk = f.mk && f.mk.d === f.day ? f.mk : { d: f.day, fd: 0 }; const S = mkStock(), bi = IT[S.buy], hv = have(S.buy);
    const row = ([id, p]) => `<div class="fw-it"><img src="${icon(id)._url}"><div><b class="zh">${IT[id].hz}</b> <span class="py">${IT[id].py}</span><small>${esc(IT[id].vi)}</small></div><button data-k="mbuy" data-id="${id}" data-p="${p}" ${f.gold < p ? 'disabled' : ''}>${p}元</button></div>`;
    modal(`<div class="fw-shead"><div class="ph">🧓</div><div><h3>🛒 集市 <span class="py">jíshì</span> · Chợ phiên Chủ nhật · 💰 ${f.gold}元</h3>${sayL(['星期日的集市！看看吧！', 'xīngqīrì de jíshì! kànkan ba!', 'Chợ phiên Chủ nhật đây! Xem đi nào!'])}</div></div><div class="fw-shop">${row(['fudai', 100])}${S.st.map(row).join('')}
      <div class="fw-it"><img src="${icon(S.buy)._url}"><div><b>今天收 <span class="zh">${bi.hz}</span></b> <span class="py">jīntiān shōu ${bi.py}</span><small>Hôm nay ông mua ${esc(bi.vi)} giá gấp đôi: ${bi.sell * 2}元/cái · túi bạn có ${hv}</small></div><button data-k="msell" ${hv ? '' : 'disabled'}>Bán hết</button></div></div>
      <p>🧧 福袋 fúdài: túi may mắn, mở ra tiền, hạt giống, thuốc bổ hoặc bình phun nước (tối đa 2 túi mỗi phiên, đã mua ${f.mk.fd}).</p><button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button>`);
    say('星期日的集市！看看吧！'); see('集市', 'jíshì', 'chợ phiên');
  }
  function mbuy(id, p) { const f = F(); if (f.gold < p) return; if (id === 'fudai') { if (f.mk.fd >= 2) return toast('🧧 Hôm nay hết túi may mắn rồi'); f.gold -= p; f.mk.fd++; luck(); return market(); } if (!add(id, 1)) return; f.gold -= p; snd('coin'); say(`我要${IT[id].hz}`); H.save(); market(); }
  function msell() { const f = F(), id = mkStock().buy, n = have(id); if (!n) return; useUp(id, n); const v = IT[id].sell * 2 * n; f.gold += v; snd('coin'); toast(`🛒 Bán ${n} ${IT[id].hz} ${IT[id].py} (${IT[id].vi}) · +${v}元`); H.save(); market(); }
  function drawStall(g, now) { if (!mkOpen() || P.m !== 'out') return; const X = 32 * TS, Y = 12 * TS;
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(X - 2, Y + 27, 36, 4); g.fillStyle = '#6b4423'; g.fillRect(X, Y - 6, 2, 34); g.fillRect(X + 30, Y - 6, 2, 34);
    for (let i = 0; i < 9; i++) { g.fillStyle = i % 2 ? '#fff4e0' : '#d62828'; g.fillRect(X - 3 + i * 4.2, Y - 9, 4.2, 7); } g.fillStyle = '#b71c1c'; g.fillRect(X - 3, Y - 2, 38, 2);
    g.fillStyle = '#a0683a'; g.fillRect(X - 1, Y + 16, 34, 9); g.fillStyle = '#c08550'; g.fillRect(X - 1, Y + 16, 34, 2);
    [['#e53935', 4], ['#ffd23f', 11], ['#7ee05a', 18], ['#ff9ec7', 25]].forEach(([c, dx], i) => { g.fillStyle = c; g.beginPath(); g.arc(X + dx + 2, Y + 14 + Math.sin(now / 500 + i) * .5, 2.6, 0, 7); g.fill(); });
    g.fillStyle = '#d62828'; g.fillRect(X + 12, Y + 3, 8, 8); g.fillStyle = '#ffd23f'; g.fillRect(X + 15, Y + 4, 2, 6); g.fillRect(X + 13, Y + 6, 6, 2); }
  def('sasui', '洒水器', 'sǎshuǐqì', 'bình phun nước tự tưới', { sell: 60, shape: 'spr', col: '#2f7fc1' });
  def('fudai', '福袋', 'fúdài', 'túi may mắn', { shape: 'bag', col: '#d62828' });
  const SEEDP = s => perk('liu') ? Math.round(s.price * .8) : s.price, BUNP = () => perk('pang') ? 15 : 30, MEDP = () => perk('zhou') ? 40 : 80, se2wd = () => season().wd;
  function sprRow() { const f = F(), c = SPRC(), st = have('shitou'), mu = have('mutou'), ok = f.gold >= c && st >= 5 && mu >= 3; return `<div class="fw-it"><img src="${icon('sasui')._url}"><div><b class="zh">洒水器</b> <span class="py">sǎshuǐqì</span><small>bình phun nước · đặt trên ruộng, sáng nào cũng tự tưới 8 ô quanh nó</small><div class="ing"><span class="${f.gold >= c ? 'ok' : 'no'}">${c}元</span> + <span class="${st >= 5 ? 'ok' : 'no'}"><b class="zh">石头</b>×5<small>(${st})</small></span> + <span class="${mu >= 3 ? 'ok' : 'no'}"><b class="zh">木头</b>×3<small>(${mu})</small></span></div></div><button data-k="sprb" ${ok ? '' : 'disabled'}>做 Làm</button></div>`; }

  /* ================= pinyin bên cạnh mọi chữ Hán (21/12) ================= */
  // Chữ Hán nào hiện lên màn hình cũng phải có pinyin. pyDom() dò cụm chữ Hán chưa có pinyin đi kèm và chèn <span class="pyx">;
  // pyWatch() theo dõi mọi thay đổi giao diện (MutationObserver) nên cả phần làm sau này cũng tự có pinyin. Chữ vẽ trên canvas: pyStr().
  const TONEM = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  function numPy(s) {
    const m = /^([a-zü:v]+)([1-5])$/i.exec(String(s || '').trim()); if (!m) return String(s || ''); const w = m[1].toLowerCase().replace(/u:|v/g, 'ü'), t = +m[2]; if (t === 5) return w;
    let i = w.indexOf('a'); if (i < 0) i = w.indexOf('e'); if (i < 0 && w.includes('ou')) i = w.indexOf('o'); if (i < 0) for (let k = w.length - 1; k >= 0; k--) if ('aeiouü'.includes(w[k])) { i = k; break; }
    return i < 0 ? w : w.slice(0, i) + TONEM[w[i]][t - 1] + w.slice(i + 1);
  }
  let PYD = null;
  const HZ1 = /[㐀-鿿]/;
  function pyChar(c) {
    const d = dict()[c]; if (d && d.py && !/\s/.test(d.py.trim())) return d.py.trim();
    if (!PYD) { PYD = {}; String(window.PY_DATA || '').split(';').forEach(e => { const ch = e[0]; if (ch && !PYD[ch]) PYD[ch] = e.slice(1).split(',')[0]; }); }
    return PYD[c] ? numPy(PYD[c]) : '';
  }
  const PYW = { '音乐': 'yīnyuè', '大喇叭': 'dà lǎba', '还车': 'huán chē', '找一找': 'zhǎo yi zhǎo', '试试': 'shìshi', '看看': 'kànkan' }; // chữ nhiều âm: từ ghép không có trong từ điển game
  function PYX(hz) { // pinyin của chuỗi chữ Hán: từ ghép trong từ điển game trước, rồi từng chữ
    const D = dict(), a = [...String(hz || '')], out = []; let i = 0;
    while (i < a.length) { if (!HZ1.test(a[i])) { i++; continue; } let hit = null;
      for (let L = Math.min(6, a.length - i); L >= 2; L--) { const w = a.slice(i, i + L).join(''); if (PYW[w] || (D[w] && D[w].py)) { hit = w; break; } }
      if (hit) { out.push(PYW[hit] || D[hit].py.trim()); i += hit.length; } else { out.push(pyChar(a[i])); i++; } }
    return out.filter(Boolean).join(' ').replace(/\s+/g, ' ');
  }
  const tl = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
  const PUN = '，。！？、：；…—·「」“”‘’（）～';
  function pyRuns(txt) {
    const out = []; for (let i = 0; i < txt.length; i++) { if (!HZ1.test(txt[i])) continue; let j = i + 1, last = i;
      while (j < txt.length) { if (HZ1.test(txt[j])) { last = j; j++; } else if (PUN.includes(txt[j])) j++; else { const m = /^[\d ]{1,4}(?=\p{Script=Han})/u.exec(txt.slice(j, j + 5)); if (m) j += m[0].length; else break; } } // "连续 1 天" là một cụm
      out.push({ s: i, e: last + 1 }); i = last; }
    return out;
  }
  function pyHas(txt, e, run) { // ngay sau cụm chữ Hán (bỏ qua dấu, khoảng trắng, emoji) đã có pinyin đúng chưa
    let k = e; while (k < txt.length && !HZ1.test(txt[k]) && !/\p{L}/u.test(txt[k])) k++;
    if (k >= txt.length || HZ1.test(txt[k])) return false;
    const want = tl(PYX(run)); if (!want) return true; const n = Math.min(4, want.length);
    return tl(txt.slice(k, k + want.length * 2 + 12)).slice(0, n) === want.slice(0, n);
  }
  function pyBefore(txt, s0, run) { // pinyin đặt phía trên / phía trước chữ Hán
    let k = s0 - 1; while (k >= 0 && !HZ1.test(txt[k]) && !/\p{L}/u.test(txt[k])) k--;
    if (k < 0 || HZ1.test(txt[k])) return false;
    const want = tl(PYX(run)); if (!want) return true; const n = Math.min(4, want.length), got = tl(txt.slice(Math.max(0, k + 1 - want.length * 2 - 12), k + 1));
    return got.slice(-n) === want.slice(-n) && got.length >= want.length;
  }
  function pyStr(s) {
    s = String(s == null ? '' : s); if (!HZ1.test(s)) return s; const R = pyRuns(s).filter(r => !pyHas(s, r.e, s.slice(r.s, r.e)) && !pyBefore(s, r.s, s.slice(r.s, r.e)));
    for (let q = R.length - 1; q >= 0; q--) { const r = R[q], py = PYX(s.slice(r.s, r.e)); if (py) s = s.slice(0, r.e) + ' ' + py + s.slice(r.e); }
    return s;
  }
  const INL = /^(SPAN|B|STRONG|EM|I|SMALL|A|U|MARK)$/;
  function pyScan(root, skipHidden, raw) {
    const nodes = [], starts = []; let txt = '', lastBlk = null;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => { const p = n.parentElement; return !p || p.closest('script,style,svg,textarea,[data-nopy]') || (raw && p.closest('.pyx')) || (skipHidden && p.closest('[hidden]') && root.contains(p.closest('[hidden]'))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } });
    for (let n; (n = tw.nextNode());) { let b = n.parentElement; while (b && b !== root && INL.test(b.tagName)) b = b.parentElement; if (b !== lastBlk) { txt += '\n'; lastBlk = b; } nodes.push(n); starts.push(txt.length); txt += n.nodeValue; }
    return { nodes, starts, txt };
  }
  function pyMiss(root, skipHidden, raw) { if (!root) return []; const S = pyScan(root, skipHidden, raw); if (!HZ1.test(S.txt)) return []; return pyRuns(S.txt).filter(r => !pyHas(S.txt, r.e, S.txt.slice(r.s, r.e)) && !pyBefore(S.txt, r.s, S.txt.slice(r.s, r.e))).map(r => Object.assign(r, { S, hz: S.txt.slice(r.s, r.e) })); }
  function pyDom(root) {
    const R = pyMiss(root); let added = 0;
    for (let q = R.length - 1; q >= 0; q--) { const r = R[q], py = PYX(r.hz); if (!py) continue; const { nodes, starts } = r.S;
      let ni = nodes.length - 1; while (ni > 0 && starts[ni] > r.e - 1) ni--; const node = nodes[ni], off = r.e - starts[ni];
      const sp = document.createElement('span'); sp.className = 'pyx'; sp.textContent = py;
      if (off < node.nodeValue.length) { const rest = node.splitText(off); rest.parentNode.insertBefore(sp, rest); }
      else { let cur = node; while (cur.parentElement && cur.parentElement !== root && cur === cur.parentElement.lastChild && INL.test(cur.parentElement.tagName)) cur = cur.parentElement; cur.parentNode.insertBefore(sp, cur.nextSibling); }
      added++; }
    return added;
  }
  let PYMO = null, PYOFF = 0;
  const PYBOX = '.fw-talk,.fw-bike,.fw-sit,.fw-card,.fw-dlg,.fw-toast,.fw-title,.fw-tl,.fw-tr,.fw-tip,.fw-cut,.fw-name,.fw-rot';
  function pyWatch(root) {
    if (!root || PYMO || !window.MutationObserver) return; if (!PYOFF) pyDom(root);
    PYMO = new MutationObserver(ms => { if (PYOFF) return; const Q = new Set();
      for (const m of ms) { if (m.type === 'childList' && m.addedNodes.length && [...m.addedNodes].every(n => n.nodeType === 1 && n.classList.contains('pyx'))) continue;
        const t = m.type === 'characterData' ? m.target.parentElement : m.target; if (!t || !t.closest || t.closest('.pyx')) continue; Q.add(t.closest(PYBOX) || t); }
      Q.forEach(x => x.isConnected && pyDom(x)); });
    PYMO.observe(root, { childList: true, subtree: true, characterData: true });
  }
  // phần học cũ: chỉ những ô để xem (không chèn vào câu mẫu #tHz mà code đọc lại để phát âm/chấm)
  const OLDBOX = '#game,#gameCard,#bub,#path,#revCard,#miniRev,.brand,#grid,.pg[data-pg=more]';
  let PYMO2 = null;
  function pyOld() {
    if (PYMO2 || !window.MutationObserver || !document.body) return;
    if (!document.getElementById('pyCss')) { const st = document.createElement('style'); st.id = 'pyCss'; st.textContent = '.pyx{font-family:system-ui,sans-serif;font-size:max(11px,.5em);font-weight:600;opacity:1;margin-left:.3em;letter-spacing:0;white-space:nowrap;font-style:normal}.grid .c .pyx{font-size:10px;margin:0;line-height:1;display:block;opacity:1}.brand .pyx,.gmc-logo .pyx{opacity:1;text-shadow:0 1px 2px rgba(0,0,0,.45)}.fc .hz .pyx,.gmc-logo .pyx,.gm-logo .pyx{display:block;margin:0;font-size:12px}.tbadge .pyx{display:block;margin:-4px 0 0;font-size:11px}'; document.head.appendChild(st); }
    const one = b => { if (b.isConnected && !b.closest('#farm')) pyDom(b); };
    document.querySelectorAll(OLDBOX).forEach(one);
    PYMO2 = new MutationObserver(ms => { if (PYOFF) return; const Q = new Set();
      for (const m of ms) { if (m.type === 'childList' && m.addedNodes.length && [...m.addedNodes].every(n => n.nodeType === 1 && n.classList.contains('pyx'))) continue;
        const t = m.type === 'characterData' ? m.target.parentElement : m.target; if (!t || !t.closest || t.closest('#farm,.pyx,#gStart')) continue;
        const b = t.closest(OLDBOX); if (b) Q.add(b); else if (t.querySelectorAll) t.querySelectorAll(OLDBOX).forEach(x => Q.add(x)); }
      Q.forEach(one); });
    PYMO2.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pyOld); else setTimeout(pyOld, 0);
  function pyAudit(raw) { // cho test: các cụm chữ Hán đang hiện mà chưa có pinyin
    const out = []; [el, document.getElementById('gStart')].forEach(r => r && !r.hidden && pyMiss(r, 1, raw).forEach(x => out.push(x.hz))); return out;
  }
  /* ================= sống chậm: chuyện riêng của dân làng · hôm nay & ngày mai (21/12) ================= */
  // Mỗi người (小美, 陈叔, 小虎) có 3 cảnh, mở ở ❤️1 / ❤️3 / ❤️5, mỗi ngày tối đa 1 cảnh. Dòng: chuỗi = lời dẫn, [hz, py, vi] = người đó nói, ME(...) = bạn nói.
  const NS_T = [100, 300, 500];
  const ME = (hz, py, vi) => ln(hz, py, vi, { me: 1 });
  const NSTORY = {
    mei: { t: 'Cô gái thích vẽ', s: [
      { t: 'Cuốn sổ bên sông', L: ['Tiểu Mỹ ngồi một mình, cúi đầu vẽ gì đó vào cuốn sổ. Thấy bạn, cô vội gập lại.',
        ['啊！你看见了？', 'ā! nǐ kànjiàn le?', 'A! Bạn thấy rồi à?'],
        ['这是我画的画。我很喜欢画画。', 'zhè shì wǒ huà de huà. wǒ hěn xǐhuan huà huà.', 'Đây là tranh mình vẽ. Mình rất thích vẽ.'],
        ['我画山，画水，也画我们的村子。', 'wǒ huà shān, huà shuǐ, yě huà wǒmen de cūnzi.', 'Mình vẽ núi, vẽ sông, vẽ cả làng mình nữa.']],
        c: [[ME('你画得很好！', 'nǐ huà de hěn hǎo!', 'Bạn vẽ đẹp lắm!'), [['真的吗？谢谢你！', 'zhēn de ma? xièxie nǐ!', 'Thật không? Cảm ơn bạn!']]],
          [ME('我可以看看吗？', 'wǒ kěyǐ kànkan ma?', 'Mình xem được không?'), ['Tiểu Mỹ ngập ngừng rồi mở sổ ra. Trang nào cũng là núi Thanh Sơn.', ['你看，这是早上的山。', 'nǐ kàn, zhè shì zǎoshang de shān.', 'Bạn xem, đây là núi buổi sáng.']]]],
        A: [['你不要告诉别人，好吗？', 'nǐ bú yào gàosu biérén, hǎo ma?', 'Bạn đừng kể với ai nhé?'], 'Bạn gật đầu. Tiểu Mỹ cười, má hơi đỏ.'] },
      { t: 'Lá thư từ Bắc Kinh', L: ['Tiểu Mỹ cầm một lá thư, đọc đi đọc lại.',
        ['北京的大学给我写信了。', 'Běijīng de dàxué gěi wǒ xiě xìn le.', 'Trường đại học ở Bắc Kinh viết thư cho mình rồi.'],
        ['他们说，我可以去学画画。', 'tāmen shuō, wǒ kěyǐ qù xué huà huà.', 'Họ nói mình có thể đến đó học vẽ.'],
        ['可是……我妈妈一个人在家。', 'kěshì…… wǒ māma yí ge rén zài jiā.', 'Nhưng… mẹ mình ở nhà một mình.']],
        c: [[ME('你应该去。', 'nǐ yīnggāi qù.', 'Bạn nên đi.'), [['你说得对……我再想想。', 'nǐ shuō de duì…… wǒ zài xiǎngxiang.', 'Bạn nói đúng… để mình nghĩ thêm.']]],
          [ME('你妈妈怎么说？', 'nǐ māma zěnme shuō?', 'Mẹ bạn nói sao?'), [['我还没有问她。我明天问问。', 'wǒ hái méiyǒu wèn tā. wǒ míngtiān wènwen.', 'Mình chưa hỏi mẹ. Mai mình hỏi thử.']]]] },
      { t: 'Mẹ nói "đi đi"', L: [
        ['我问我妈妈了。', 'wǒ wèn wǒ māma le.', 'Mình hỏi mẹ rồi.'],
        ['她说：“去吧！你画画的时候最高兴。”', 'tā shuō: “qù ba! nǐ huà huà de shíhou zuì gāoxìng.”', 'Mẹ nói: "Đi đi con! Lúc vẽ là lúc con vui nhất."'],
        ['明年秋天，我去北京。', 'míngnián qiūtiān, wǒ qù Běijīng.', 'Mùa thu năm sau, mình đi Bắc Kinh.'],
        ['这张画给你。你看，是你的家。', 'zhè zhāng huà gěi nǐ. nǐ kàn, shì nǐ de jiā.', 'Bức tranh này tặng bạn. Bạn xem, là nhà bạn đấy.'],
        'Trong tranh là căn nhà của bà, khói bếp bay lên, và bạn đứng trước cửa, cười.'],
        A: [['你要常常给我打电话！', 'nǐ yào chángcháng gěi wǒ dǎ diànhuà!', 'Nhớ hay gọi điện cho mình nhé!']], note: '🖼 Bức tranh 画 huà của Tiểu Mỹ đã treo trên tường nhà bạn' }] },
    chen: { t: 'Bến câu của hai bố con', s: [
      { t: 'Cái phao không động', L: ['Chiều muộn. Chú Trần ngồi câu ở bến sông, nhưng chú không nhìn cái phao.',
        ['你来了。坐吧。', 'nǐ lái le. zuò ba.', 'Cháu đến à. Ngồi đi.'],
        ['我儿子小时候，天天和我在这儿钓鱼。', 'wǒ érzi xiǎo shíhou, tiāntiān hé wǒ zài zhèr diàoyú.', 'Hồi nhỏ, con trai chú ngày nào cũng câu cá với chú ở đây.'],
        ['现在他在上海工作，很忙。', 'xiànzài tā zài Shànghǎi gōngzuò, hěn máng.', 'Giờ nó làm việc ở Thượng Hải, bận lắm.'],
        ['一年……回来一次。', 'yì nián…… huílai yí cì.', 'Một năm… về một lần.']],
        c: [[ME('你想他吗？', 'nǐ xiǎng tā ma?', 'Chú nhớ anh ấy không?'), [['想。可是我不说。', 'xiǎng. kěshì wǒ bù shuō.', 'Nhớ chứ. Nhưng chú không nói ra.']]],
          [ME('我们一起钓鱼吧。', 'wǒmen yìqǐ diàoyú ba.', 'Mình cùng câu nhé.'), ['Hai chú cháu ngồi im, nghe nước chảy.', ['好。有你在，不一样。', 'hǎo. yǒu nǐ zài, bù yíyàng.', 'Ừ. Có cháu ngồi đây, khác hẳn.']]]],
        A: ['Chú cười, nhưng mắt vẫn nhìn về phía con đường ra bến xe.'] },
      { t: 'Một tin nhắn', L: [
        ['你有手机吗？', 'nǐ yǒu shǒujī ma?', 'Cháu có điện thoại không?'],
        ['我不会打字。你帮我给儿子写一句话，好吗？', 'wǒ bú huì dǎzì. nǐ bāng wǒ gěi érzi xiě yí jù huà, hǎo ma?', 'Chú không biết gõ chữ. Cháu viết giúp chú một câu gửi con trai nhé?']],
        c: [[ME('爸爸想你。', 'bàba xiǎng nǐ.', 'Bố nhớ con.'), [['好……就写这个。', 'hǎo…… jiù xiě zhège.', 'Được… viết câu đó đi.']]],
          [ME('你好吗？这儿的鱼很多！', 'nǐ hǎo ma? zhèr de yú hěn duō!', 'Con khỏe không? Ở đây cá nhiều lắm!'), [['哈哈，好！他会想回来钓鱼的。', 'hāha, hǎo! tā huì xiǎng huílai diàoyú de.', 'Haha, hay! Nó sẽ muốn về câu cá đấy.']]]],
        A: ['Bạn bấm gửi. Chú Trần nhìn màn hình rất lâu, rồi cẩn thận cất điện thoại vào túi áo.'] },
      { t: 'Tết này con về', L: ['Chú Trần đi nhanh về phía bạn, tay giơ cao chiếc điện thoại.',
        ['我儿子回信了！', 'wǒ érzi huí xìn le!', 'Con trai chú nhắn lại rồi!'],
        ['他说：“爸，春节我回家，我们一起钓鱼！”', 'tā shuō: “bà, Chūnjié wǒ huí jiā, wǒmen yìqǐ diàoyú!”', 'Nó nói: "Bố ơi, Tết con về, mình cùng đi câu!"'],
        ['谢谢你！这些鱼给你。', 'xièxie nǐ! zhèxiē yú gěi nǐ.', 'Cảm ơn cháu! Mấy con cá này cho cháu.']],
        A: [['你是我们家的朋友。', 'nǐ shì wǒmen jiā de péngyou.', 'Cháu là bạn của nhà chú.']], g: ['liyu', 3] }] },
    hu: { t: 'Cậu bé chờ bố mẹ', s: [
      { t: 'Bậc đá đầu làng', L: ['Tiểu Hổ ngồi trên bậc đá đầu làng, ôm đầu gối, nhìn ra con đường.',
        ['哥哥，你的爸爸妈妈在哪儿？', 'gēge, nǐ de bàba māma zài nǎr?', 'Anh ơi, bố mẹ anh ở đâu?'],
        ['我的爸爸妈妈在广州工作。', 'wǒ de bàba māma zài Guǎngzhōu gōngzuò.', 'Bố mẹ em làm việc ở Quảng Châu.'],
        ['我和奶奶住。春节他们才回来。', 'wǒ hé nǎinai zhù. Chūnjié tāmen cái huílai.', 'Em ở với bà. Tết bố mẹ mới về.'],
        ['我……有一点儿想他们。', 'wǒ…… yǒu yìdiǎnr xiǎng tāmen.', 'Em… hơi nhớ bố mẹ.']],
        c: [[ME('我们一起玩吧！', 'wǒmen yìqǐ wán ba!', 'Mình cùng chơi nhé!'), [['好！我们去看鸡！', 'hǎo! wǒmen qù kàn jī!', 'Dạ! Mình đi xem gà đi!']]],
          [ME('春节很快就到了。', 'Chūnjié hěn kuài jiù dào le.', 'Tết sắp đến rồi.'), [['真的吗？还有几天？', 'zhēn de ma? hái yǒu jǐ tiān?', 'Thật ạ? Còn mấy ngày nữa?']]]] },
      { t: 'Chữ 想 có trái tim', L: [
        ['哥哥，你会写字吗？', 'gēge, nǐ huì xiě zì ma?', 'Anh ơi, anh biết viết chữ không?'],
        ['我想给妈妈写信，可是我不会写“想”字。', 'wǒ xiǎng gěi māma xiě xìn, kěshì wǒ bú huì xiě “xiǎng” zì.', 'Em muốn viết thư cho mẹ, mà em không biết viết chữ 想 (nhớ).'],
        'Bạn nhặt một cành cây, viết chữ 想 xuống đất: phía trên là 相, phía dưới là 心, trái tim.',
        ['下面是“心”！', 'xiàmiàn shì “xīn”!', 'Bên dưới là "trái tim"!'],
        ['想一个人，心里有他！', 'xiǎng yí ge rén, xīn lǐ yǒu tā!', 'Nhớ một người là trong tim có người đó!']],
        A: [['谢谢哥哥！我会写了！', 'xièxie gēge! wǒ huì xiě le!', 'Cảm ơn anh! Em viết được rồi!']] },
      { t: 'Thư của mẹ', L: ['Tiểu Hổ chạy ào tới, giơ cao một lá thư.',
        ['哥哥！妈妈回信了！', 'gēge! māma huí xìn le!', 'Anh ơi! Mẹ viết thư lại rồi!'],
        ['妈妈说：“小虎，妈妈也想你。春节见！”', 'māma shuō: “Xiǎo Hǔ, māma yě xiǎng nǐ. Chūnjié jiàn!”', 'Mẹ nói: "Tiểu Hổ, mẹ cũng nhớ con. Tết gặp nhé!"'],
        ['妈妈说我的“想”字写得很好！', 'māma shuō wǒ de “xiǎng” zì xiě de hěn hǎo!', 'Mẹ khen chữ 想 em viết đẹp lắm!'],
        ['这些糖给你，是最好吃的！', 'zhèxiē táng gěi nǐ, shì zuì hǎochī de!', 'Kẹo này cho anh, loại ngon nhất đấy!']], g: ['tang', 3] }] }
  };
  const nsL = x => typeof x === 'string' ? ln('', '', x, { narr: 1 }) : x.me ? x : ln(x[0], x[1], x[2]);
  function nsReady(k, tmr) { const f = F(), S = NSTORY[k]; if (!S || !f.q.arrived || !(f.met || {})[k]) return false; const i = (f.ns || {})[k] || 0; return i < S.s.length && (f.fr[k] || 0) >= NS_T[i] && (tmr || (f.nsd || {})[k] !== f.day); }
  async function nsPlay(k, i, replay) {
    const f = F(), sc = NSTORY[k].s[i]; f.nsc = f.nsc || {};
    const head = ln('', '', `💗 ${NPCS[k].n} ${NPCS[k].py} · chuyện ${i + 1}/3: ${sc.t}`, { narr: 1 });
    if (sc.c && !replay) {
      const v = await dialog(k, [head, ...sc.L.map(nsL)], sc.c.map((c, j) => ({ t: `<span class="zh">${c[0][0]}</span> <span class="py">${c[0][1]}</span><small class="cv">${esc(c[0][2])}</small>`, v: 'c' + j })));
      const j = Math.max(0, +String(v || 'c0').slice(1) || 0), c = sc.c[j] || sc.c[0]; f.nsc[k + i] = j;
      await dialog(k, [c[0], ...c[1].map(nsL), ...(sc.A || []).map(nsL)]);
    } else {
      const c = sc.c ? sc.c[(f.nsc || {})[k + i] || 0] : null;
      await dialog(k, [head, ...sc.L.map(nsL), ...(c ? [c[0], ...c[1].map(nsL)] : []), ...(sc.A || []).map(nsL)]);
    }
  }
  async function npcStory(k) {
    if (!nsReady(k)) return false; const f = F(); f.ns = f.ns || {}; f.nsd = f.nsd || {};
    const i = f.ns[k] || 0, sc = NSTORY[k].s[i]; f.ns[k] = i + 1; f.nsd[k] = f.day; H.save();
    await nsPlay(k, i);
    fr(k, 30); xp(3); let note = sc.note ? ' · ' + sc.note : '';
    if (sc.g && add(sc.g[0], sc.g[1])) note += ` · 🎁 ${IT[sc.g[0]].hz} ${IT[sc.g[0]].py} ×${sc.g[1]}`;
    snd('lvl'); H.save(); toast(`💗 ${NPCS[k].n}: chuyện ${i + 1}/3 · xem lại trong ❤️ Sổ bạn bè${note}`, 6000);
    return true;
  }
  function nsView() { // phần "chuyện dân làng" trong Sổ bạn bè
    const f = F(), ns = f.ns || {};
    return `<h3>💗 Chuyện của dân làng · 故事 <span class="py">gùshi</span></h3><p>Thân dần (❤️1, ❤️3, ❤️5) thì họ kể chuyện riêng. Không vội: mỗi ngày nghe một đoạn.</p><div class="fw-shop">${Object.keys(NSTORY).map(k => {
      const S = NSTORY[k], n = ns[k] || 0, nx = n < 3 ? `Đoạn tiếp: khi đủ ❤️${[1, 3, 5][n]}${nsReady(k) ? ' · 💗 có chuyện muốn kể, tới nói chuyện nhé' : ''}` : '✅ Đã nghe hết';
      return `<div class="fw-it"><img src="${BASE}f/${k}.png"><div><b class="zh">${NPCS[k].n}</b> <span class="py">${NPCS[k].py}</span> · <b>${S.t}</b> (${n}/3)<small>${nx}</small>${S.s.slice(0, n).map((s, i) => `<button class="fw-btn alt sm" data-k="nsr" data-n="${k}" data-i="${i}">🔁 ${i + 1}. ${esc(s.t)}</button>`).join(' ')}</div></div>`; }).join('')}</div>`;
  }
  function drawPaint(c, e) { // tranh Tiểu Mỹ tặng, treo tường nhà
    if (((F().ns || {}).mei || 0) < 3) return; const X = Math.round(e.x * TS) + 1, Y = Math.round(e.y * TS);
    c.fillStyle = '#5a341a'; c.fillRect(X, Y, 14, 11); c.fillStyle = '#c9a86a'; c.fillRect(X + 1, Y + 1, 12, 9); c.fillStyle = '#bfe3ff'; c.fillRect(X + 2, Y + 2, 10, 7);
    c.fillStyle = '#5f9e4a'; c.beginPath(); c.moveTo(X + 2, Y + 9); c.lineTo(X + 6, Y + 3); c.lineTo(X + 10, Y + 9); c.fill(); c.fillStyle = '#7fb85c'; c.fillRect(X + 2, Y + 8, 10, 1);
    c.fillStyle = '#b5523b'; c.fillRect(X + 8, Y + 5, 3, 1); c.fillStyle = '#f3e7c8'; c.fillRect(X + 8, Y + 6, 3, 2); c.fillStyle = '#ffffff'; c.fillRect(X + 10, Y + 3, 1, 2);
  }

  /* ---- hôm nay của bạn · ngày mai ---- */
  const ACT = { chat: ['🏙️', '聊天', 'liáotiān', 'nói chuyện ở trấn'], gdn: ['🌸', '浇花', 'jiāo huā', 'tưới vườn ký ức'], calm: ['🍵', '发呆', 'fādāi', 'ngồi thả hồn'], poem: ['📜', '读诗', 'dú shī', 'đọc thơ'], pyin: ['🎤', '练发音', 'liàn fāyīn', 'luyện phát âm'], water: ['💧', '浇水', 'jiāo shuǐ', 'tưới cây'], harvest: ['🌾', '收菜', 'shōu cài', 'thu hoạch'], fish: ['🐟', '钓鱼', 'diàoyú', 'câu cá'], talk: ['💬', '聊天', 'liáotiān', 'trò chuyện'],
    gift: ['🎁', '送礼物', 'sòng lǐwù', 'tặng quà'], cook: ['🍳', '做饭', 'zuò fàn', 'nấu ăn'], hen: ['🐔', '喂鸡', 'wèi jī', 'chăm gà'], cat: ['🐱', '跟猫玩', 'gēn māo wán', 'chơi với mèo'],
    clear: ['🪓', '打扫', 'dǎsǎo', 'dọn đất'], forage: ['🍄', '采野菜', 'cǎi yěcài', 'hái lượm'], mine: ['⛏️', '挖石头', 'wā shítou', 'đào đá'], ship: ['📦', '卖东西', 'mài dōngxi', 'bán hàng'],
    read: ['📖', '看书', 'kàn shū', 'đọc sách'], word: ['🔤', '学生词', 'xué shēngcí', 'học từ'], find: ['🔍', '找东西', 'zhǎo dōngxi', 'tìm đồ'], tone: ['🐦', '听鸟叫', 'tīng niǎo jiào', 'nghe chim hót'],
    write: ['✍️', '写字', 'xiě zì', 'tập viết'], sent: ['🧩', '造句', 'zào jù', 'ghép câu'], pet: ['🐶', '摸狗', 'mō gǒu', 'vuốt ve chó'], milk: ['🥛', '挤牛奶', 'jǐ niúnǎi', 'vắt sữa'], qian: ['🎋', '求签', 'qiú qiān', 'xin quẻ'] };
  function actCount(k, n) { const f = F(); if (!f.td || f.td.d !== f.day) f.td = { d: f.day, c: {} }; f.td.c[k] = (f.td.c[k] || 0) + (n || 1); }
  const CALM = [['慢慢来。', 'mànmàn lái', 'Cứ từ từ thôi.'], ['今天很好。', 'jīntiān hěn hǎo', 'Hôm nay thật tốt.'], ['明天见！', 'míngtiān jiàn', 'Mai gặp lại!'], ['好好休息。', 'hǎohǎo xiūxi', 'Nghỉ ngơi cho tốt nhé.']];
  function wxOf(day) { let h = hn('wx' + day); h = Math.imul(h ^ (h >>> 16), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; const r = ((h ^ (h >>> 16)) >>> 0) % 100; /* trộn băm: hn liền ngày cho chuỗi 10 ngày mưa liền (21/12) */ return day === 2 ? 'sun' : r < 22 ? 'rain' : r < 34 ? 'cloud' : r < 42 ? 'fog' : r < 50 ? 'wind' : 'sun'; } function RB() { const f = F(); return !XMAS && f.day > 2 && f.wx !== 'rain' && f.wx !== 'fog' && wxOf(f.day - 1) === 'rain' && f.t >= 420 && f.t < 720; } /* cầu vồng sáng hôm sau ngày mưa */
  function todayHTML() {
    const f = F(), c = (f.td && f.td.d === f.day) ? f.td.c : {}, ks = Object.keys(c).filter(k => ACT[k]);
    const chips = ks.map(k => `<button data-k="sayw" data-hz="${esc(ACT[k][1])}">${ACT[k][0]} <span class="zh">${ACT[k][1]}</span><small>${ACT[k][2]} · ${ACT[k][3]}${c[k] > 1 ? ' ×' + c[k] : ''}</small></button>`).join('');
    const cl = CALM[f.day % CALM.length];
    return `<h3>🌿 Hôm nay của bạn · 今天 <span class="py">jīntiān</span></h3>${ks.length ? `<div class="fw-chips">${chips}</div>` : '<p>🍃 Hôm nay bạn chỉ đi dạo quanh làng. Một ngày như vậy cũng là một ngày vui.</p>'}<p class="fw-calm"><span class="zh">${cl[0]}</span> ${cl[1]} · ${cl[2]}</p>`;
  }
  function tmrHTML() {
    const f = F(), out = [], w = wxOf(f.day + 1), se = season(), wd = (se.wd + 1) % 7;
    out.push(w === 'rain' ? (XMAS ? '❄️ <span class="zh">明天下雪</span> míngtiān xià xuě · mai có tuyết, cây tự được tưới' : '🌧️ <span class="zh">明天下雨</span> míngtiān xià yǔ · mai mưa, khỏi phải tưới') : w === 'fog' ? '🌫️ <span class="zh">明天有雾</span> míngtiān yǒu wù · mai có sương mù' : w === 'wind' ? '🍃 <span class="zh">明天刮风</span> míngtiān guā fēng · mai gió to' : w === 'cloud' ? '⛅ <span class="zh">明天多云</span> míngtiān duōyún · mai nhiều mây' : '☀️ <span class="zh">明天晴天</span> míngtiān qíngtiān · mai trời nắng');
    let rp = 0, now = 0; Object.entries(f.crop).forEach(([k, c]) => { const d = IT[c.id].days, t = f.til[k], g = c.d + (t && t.w === f.day ? 1 : 0); if (c.d >= d) now++; else if (g >= d) rp++; });
    if (rp) out.push(`🌾 ${rp} cây sẽ chín · <span class="zh">熟了</span> shú le`); if (now) out.push(`🧺 ${now} cây đã chín, đang chờ bạn thu`);
    if (wd === 6) out.push('🛒 Mai Chủ nhật có chợ phiên <span class="zh">集市</span> jíshì'); if (wd === 5 && f.q.stage) out.push('🏮 Tối mai thứ Bảy có đêm hội ở sân khấu');
    Object.keys(NSTORY).forEach(k => { if (nsReady(k, 1)) out.push(`💗 <span class="zh">${NPCS[k].n}</span> ${NPCS[k].py} hình như có chuyện muốn kể`); });
    return `<h3>🌅 Ngày mai · 明天 <span class="py">míngtiān</span></h3><div class="fw-list">${out.map(x => `<div>${x}</div>`).join('')}</div>`;
  }
  function dtShort() { const d = DT(); return `📋 ${d.L.filter(t => t.c >= t.n).length}/${d.L.length}`; }

  /* ================= học quanh làng (20/12 · 6): gọi tên cảnh vật · con vật · 找一找 · chim hót thanh điệu · bảng đen · chữ tượng hình ================= */
  // Chạm đồ vật (đứng sát bên) để nghe tên: [chữ, pinyin, nghĩa]
  const LB = {
    flower: ['花', 'huā', 'bông hoa'], grass: ['草', 'cǎo', 'cỏ'], lamp: ['灯', 'dēng', 'cái đèn'], cliff: ['山', 'shān', 'núi'], wf: ['瀑布', 'pùbù', 'thác nước'],
    table: ['桌子', 'zhuōzi', 'cái bàn'], chair: ['椅子', 'yǐzi', 'cái ghế'], cup: ['杯子', 'bēizi', 'cái cốc'], pot: ['花', 'huā', 'chậu hoa'], paint: ['画', 'huà', 'bức tranh Tiểu Mỹ vẽ'],
    dog: ['狗', 'gǒu', 'con chó'], horse: ['马', 'mǎ', 'con ngựa'], cow: ['牛', 'niú', 'con bò'], frog: ['青蛙', 'qīngwā', 'con ếch'], bird: ['鸟', 'niǎo', 'con chim'], fish: ['鱼', 'yú', 'con cá'],
    jing: ['井', 'jǐng', 'cái giếng'], yifu: ['衣服', 'yīfu', 'quần áo'], cai: ['菜', 'cài', 'rau'], shuiguo: ['水果', 'shuǐguǒ', 'hoa quả'], tong: ['桶', 'tǒng', 'cái thùng'], baozi: ['包子', 'bāozi', 'bánh bao'], yao: ['药', 'yào', 'thuốc'], qizi: ['旗子', 'qízi', 'lá cờ'], tie: ['铁', 'tiě', 'sắt'], mutou: ['木头', 'mùtou', 'gỗ'], shitou: ['石头', 'shítou', 'hòn đá'], che: ['车', 'chē', 'cái xe']
  };
  function label(key) {
    const L = LB[key]; if (!L) return; FLOATS.push({ t: L[0] + ' ' + L[1], s: L[2], x: P.x, y: P.y - 1.4, life: 2.2 }); say(L[0]); see(L[0], L[1], L[2]); found(L[0]);
  }
  function lblTap(it) { const ks = it.k || []; it.i = ((it.i == null ? -1 : it.i) + 1) % ks.length; snd('tap'); label(ks[it.i]); }
  function decoKey(m, x, y) {
    if (!m.dk) { m.dk = {}; (m.deco || []).forEach(([sh, i, row, dx, dy]) => { const k = sh === 'fdetail' ? (i === 5 ? 'flower' : 'grass') : sh === 'nature' ? (row === 11 ? 'flower' : row === 10 ? 'grass' : null) : null; if (k) m.dk[K(dx, dy)] = k; }); }
    return m.dk[K(x, y)];
  }
  /* --- bản đồ: đồng cỏ, bảng đen, tên đèn (làng) · vách núi, thác (núi) --- */
  function carveMeadow(m) {
    const X0 = 23, X1 = 29, Y0 = 20, Y1 = 27;
    m.ent = m.ent.filter(e => { if (e.t !== 'spr' || e.sheet !== 'nature') return true; if (!(e.x + e.w - 1 >= 22 && e.x <= 30 && e.y + e.h - 1 >= 19 && e.y <= 28)) return true;
      for (let j = e.y; j < e.y + e.h; j++) for (let i = e.x; i < e.x + e.w; i++) if (inB(m, i, j)) { m.sol[j * m.W + i] = 0; const it = m.int[K(i, j)]; if (it && it.a === 'treeN') delete m.int[K(i, j)]; } return false; });
    for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const edge = x === X0 || x === X1 || y === Y0 || y === Y1, gate = x === X1 && (y === 23 || y === 24); if (!edge || gate) continue;
      m.sol[y * m.W + x] = 1; m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y, by: y + 1, fence: (y === Y0 || y === Y1) ? 'h' : 'v' }); }
    m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x: 30, y: 21, by: 22, sign2: '牧场', svi: 'đồng cỏ' }); m.sol[21 * m.W + 30] = 1; m.int[K(30, 21)] = { a: 'note', t: ['牧场', 'mùchǎng', 'đồng cỏ (ngựa 马, bò 牛)'] };
    // bảng đen 黑板 cạnh trường
    m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 2, h: 2, x: 40, y: 6, by: 8, hbd: 1 });
    for (let x = 40; x <= 41; x++) { m.sol[7 * m.W + x] = 1; m.int[K(x, 6)] = m.int[K(x, 7)] = { a: 'hb' }; }
    LAMPS.forEach(([x, y]) => { for (const yy of [y, y + 1]) if (!m.int[K(x, yy)]) m.int[K(x, yy)] = { a: 'lbl', k: ['lamp'] }; });
  }
  function shanExtra(m) {
    for (let y = 6; y <= 8; y++) for (let x = 0; x < m.W; x++) { if (x >= 36 && x <= 38) continue; if (m.int[K(x, y)]) continue; m.int[K(x, y)] = { a: 'lbl', k: x >= 21 && x <= 23 ? ['wf'] : ['cliff'] }; }
  }
  function drawFence(c, e) {
    const X = e.x * TS, Y = e.y * TS; c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(X, Y + 13, 16, 2);
    if (e.fence === 'h') { c.fillStyle = '#6b4423'; c.fillRect(X, Y + 5, 16, 2); c.fillRect(X, Y + 9, 16, 2); c.fillStyle = '#9a6a3c'; c.fillRect(X, Y + 5, 16, 1); c.fillRect(X, Y + 9, 16, 1); c.fillStyle = '#5a3418'; c.fillRect(X + 1, Y + 2, 3, 12); c.fillStyle = '#8a5a2b'; c.fillRect(X + 1, Y + 2, 1, 12); }
    else { c.fillStyle = '#5a3418'; c.fillRect(X + 6, Y, 3, 14); c.fillStyle = '#8a5a2b'; c.fillRect(X + 6, Y, 1, 14); c.fillStyle = '#6b4423'; c.fillRect(X + 5, Y + 4, 5, 2); c.fillRect(X + 5, Y + 10, 5, 2); }
  }
  function drawHb(c, e) {
    const X = e.x * TS, Y = e.y * TS; c.fillStyle = 'rgba(0,0,0,.22)'; c.fillRect(X + 2, Y + 29, 28, 3);
    c.fillStyle = '#5a3418'; c.fillRect(X + 4, Y + 16, 2, 14); c.fillRect(X + 26, Y + 16, 2, 14);
    c.fillStyle = '#8a5a2b'; c.fillRect(X + 1, Y + 2, 30, 20); c.fillStyle = '#2f4f3a'; c.fillRect(X + 3, Y + 4, 26, 16); c.fillStyle = '#3d6449'; c.fillRect(X + 3, Y + 4, 26, 1);
    c.font = 'bold 6.5px "Noto Serif SC",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f4f1e8'; c.fillText('黑板', X + 16, Y + 8.2); c.font = '600 4.4px system-ui'; c.fillText('hēibǎn', X + 16, Y + 13.2); c.fillText('bảng đen', X + 16, Y + 17.6);
    c.fillStyle = '#f4f1e8'; c.fillRect(X + 22, Y + 21, 4, 1);
  }
  function drawSign2(c, e) {
    const X = e.x * TS, Y = e.y * TS; c.fillStyle = '#5a341a'; c.fillRect(X + 7, Y + 9, 2, 8); c.fillStyle = '#8a5a2b'; c.fillRect(X - 6, Y - 9, 28, 19); c.fillStyle = '#f6e3b4'; c.fillRect(X - 5, Y - 8, 26, 17);
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#7a1f1f'; c.font = '6px "Noto Serif SC",serif'; c.fillText(e.sign2, X + 8, Y - 4); c.fillStyle = '#5a3a1a'; c.font = '600 4.4px system-ui'; c.fillText(PYX(e.sign2), X + 8, Y + 1.5); if (e.svi) c.fillText(e.svi, X + 8, Y + 6.2);
  }
  /* --- cây: rung cây, rơi 苹果 --- */
  function treeTap(it, tx, ty) {
    const m = M(), f = F(); const e = it.e || (it.e = m.ent.find(e => e.t === 'spr' && e.sheet === 'nature' && tx >= e.x && tx < e.x + e.w && ty >= e.y && ty < e.y + e.h));
    if (e) e.shk = performance.now(); snd('grass'); burst(tx + .5, ty + .2, XMAS ? ['#ffffff', '#e8f4ff'] : ['#55a630', '#7ac74f', '#3d8f2f'], 8, { up: 30, sp: 40, g: 60, life: 1 });
    FLOATS.push({ t: '树 shù', s: 'cái cây', x: P.x, y: P.y - 1.4, life: 1.8 }); say('树'); see('树', 'shù', 'cái cây'); found('树');
    f.ap = f.ap && f.ap.d === f.day ? f.ap : { d: f.day, n: 0 };
    if (!f.q.shake) { f.q.shake = 1; setTimeout(() => toast('🌳 Rung cây: thỉnh thoảng rơi 苹果 píngguǒ · quả táo (tối đa 3 quả mỗi ngày)', 4500), 1600); }
    if (f.ap.n < 3 && Math.random() < .3 && add('pingguo', 1)) { f.ap.n++; H.save(); setTimeout(() => { arcPop('pingguo', tx + .5, ty + .2); pop('pingguo', '🍎 '); found('苹果'); snd('pick'); }, 500); }
  }
  /* --- cá nhảy trên mặt nước --- */
  let SPL = null, splT = 4;
  function splTick(dt) {
    const m = M(); if (SPL) { SPL.t += dt; if (SPL.t > 4 || SPL.m !== m.id) SPL = null; return; }
    splT -= dt; if (splT > 0) return; splT = 5 + Math.random() * 6; if (m.home || m.cave) return;
    const c = []; for (let y = Math.floor(P.y) - 5; y <= Math.floor(P.y) + 5; y++) for (let x = Math.floor(P.x) - 8; x <= Math.floor(P.x) + 8; x++) { const it = inB(m, x, y) && m.int[K(x, y)]; if (it && it.a === 'water' && near8(x, y).some(([u, v]) => walk(m, u, v, true))) c.push([x, y]); }
    if (!c.length) return; const [x, y] = c[Math.floor(Math.random() * c.length)]; if (!bfs(m, Math.floor(P.x), Math.floor(P.y - .1), near8(x, y).filter(([u, v]) => walk(m, u, v, true)), true)) return; SPL = { m: m.id, x, y, t: 0 }; burst(x + .5, y + .5, ['#ffffff', '#cfefff'], 6, { up: 40, sp: 30, g: 120, life: .6 });
  }
  function drawSpl(c) {
    if (!SPL || SPL.m !== P.m) return; const X = SPL.x * TS + 8, Y = SPL.y * TS + 9, t = SPL.t; c.strokeStyle = `rgba(255,255,255,${Math.max(0, .85 - t * .2)})`; c.lineWidth = .8;
    for (let i = 0; i < 2; i++) { const r = 2 + ((t * 6 + i * 4) % 8); c.beginPath(); c.ellipse(X, Y, r, r * .45, 0, 0, 7); c.stroke(); }
    if (t < .7) { const k = t / .7, fx = X - 5 + k * 10, fy = Y - Math.sin(k * Math.PI) * 9; c.fillStyle = '#ff9a3c'; c.fillRect(fx - 2, fy - 1, 4, 2); c.fillRect(fx + (k < .5 ? 2 : -3), fy - 1, 1, 2); }
  }
  function splTap(tx, ty, h) {
    if (!SPL || SPL.m !== P.m || Math.abs(SPL.x - tx) > 1 || Math.abs(SPL.y - ty) > 1) return false; SPL = null;
    if (h && h.id === 'yugan') { found('鱼'); cast(tx, ty); if (FISH) { FISH.t = Math.min(FISH.t, .4); toast('🐟 Thả câu đúng chỗ cá nhảy · 鱼 yú cắn câu ngay!', 2200); } return true; }
    label('fish'); return true;
  }
  /* --- con vật --- */
  function creInit() {
    const add2 = (t, m, x, y, box, o) => CRE.push(Object.assign({ own: 1, t, m, x, y, box, dir: 1, wt: Math.random() * 3, sp: .7 }, o || {}));
    add2('dog', 'out', 42.5, 14.7, [30.6, 10.8, 46.4, 18.6], { sp: 1.3 });
    add2('horse', 'out', 25.5, 22.7, [24.4, 21.6, 28.6, 26.7], { sp: .8 });
    add2('cow', 'out', 27.5, 25.7, [24.4, 21.6, 28.6, 26.7], { sp: .5 });
    for (let i = 0; i < 3; i++) add2('sp', 'out', 40, 17, [33, 15.5, 46, 18.6], { hide: .1 + i * .3 });
    for (let i = 0; i < 3; i++) add2('sp', 'out', 25, 16, [22, 15.5, 29.5, 18.6], { hide: .1 + i * .3 });
    for (let i = 0; i < 3; i++) add2('sp', 'shan', 28, 16.8, [24.5, 16.2, 35, 17.9], { hide: .1 + i * .3 });
    for (let i = 0; i < 2; i++) add2('sp', 'yuan', 34, 17, [30.5, 12.5, 41, 17.6], { hide: .1 + i * .3 }); add2('frog', 'yuan', 15.6, 18.6, [14.4, 17.6, 17.4, 19.6], { sp: 1.1 });
    add2('frog', 'shan', 19.5, 14.8, [17.3, 14.4, 21.7, 15.8], { sp: 1.2 }); add2('frog', 'shan', 25.5, 14.8, [24.3, 14.4, 27.7, 15.8], { sp: 1.2 });
  }
  function creNear(tx, ty) {
    return CRE.find(cr => cr.own && cr.m === P.m && !(cr.hide > 0) && !(cr.fly > 0) && Math.hypot(cr.x - (tx + .5), cr.y - .4 - (ty + .5)) < (cr.t === 'horse' || cr.t === 'cow' ? 1.25 : .95)) || null;
  }
  function moveTo(cr, tx, ty, sp, dt, mm) {
    const dx = tx - cr.x, dy = ty - cr.y, d = Math.hypot(dx, dy); cr.tt = (cr.tt || 6) - dt;
    if (d < .08 || cr.tt <= 0) { cr.tx = null; return true; } const v = Math.min(d, sp * dt), nx = cr.x + dx / d * v, ny = cr.y + dy / d * v, ok = (x, y) => walk(mm, Math.floor(x), Math.floor(y - .1), true);
    let mv = false; if (ok(nx, cr.y)) { cr.x = nx; mv = true; } if (ok(cr.x, ny)) { cr.y = ny; mv = true; } if (!mv) { cr.tx = null; return true; }
    cr.mv = true; if (Math.abs(dx) > .05) cr.dir = dx > 0 ? 1 : -1; return false;
  }
  function creStep(cr, dt) {
    const mm = MAPS[cr.m]; if (!mm) return; if (cr.heart > 0) cr.heart -= dt; if (cr.hp > 0) cr.hp -= dt; if (cr.pk > 0) cr.pk -= dt; cr.mv = false;
    if (cr.t === 'sp') return spStep(cr, dt, mm);
    const pd = P.m === cr.m ? Math.hypot(P.x - cr.x, P.y - cr.y) : 99;
    if (cr.t === 'dog') {
      if (cr.fol > 0) { cr.fol -= dt; if (P.m !== 'out') cr.fol = 0;
        if (cr.dig > 0) { cr.dig -= dt; if (cr.dig <= 0) dogDig(cr); }
        if (pd > 7 && !SIT) { cr.x = P.x - .9; cr.y = P.y; } else if (pd > 1.5) { cr.tt = 1; moveTo(cr, P.x, P.y, 3.2, dt, mm); cr.tx = null; } else cr.dir = P.x > cr.x ? 1 : -1;
        return; }
      const b = cr.box; if (cr.x < b[0] - 1 || cr.x > b[2] + 1 || cr.y < b[1] - 1 || cr.y > b[3] + 1) { cr.home = (cr.home || 0) + dt; if (cr.home > 8) { cr.x = 42.5; cr.y = 14.7; cr.home = 0; } else { cr.tt = 1; moveTo(cr, 40.5, 14.7, 1.8, dt, mm); cr.tx = null; } return; }
    }
    if (pd < 2.2 && cr.t !== 'frog') { cr.dir = P.x > cr.x ? 1 : -1; cr.tx = null; cr.wt = Math.max(cr.wt, 1); return; }
    if (cr.tx == null) { cr.wt -= dt; if (cr.wt > 0) return; cr.wt = cr.t === 'frog' ? 2 + Math.random() * 4 : 2.5 + Math.random() * 5;
      const b = cr.box, tx = b[0] + Math.random() * (b[2] - b[0]), ty = b[1] + Math.random() * (b[3] - b[1]);
      if (walk(mm, Math.floor(tx), Math.floor(ty - .1), true)) { cr.tx = tx; cr.ty = ty; cr.tt = cr.t === 'frog' ? .5 : 7; if (cr.t === 'frog') cr.hp = .45; } return; }
    moveTo(cr, cr.tx, cr.ty, cr.sp * (cr.t === 'frog' ? 2.6 : 1), dt, mm);
  }
  function spStep(cr, dt, mm) {
    if (cr.hide > 0) { cr.hide -= dt; if (cr.hide <= 0) { const b = cr.box; for (let i = 0; i < 14; i++) { const x = b[0] + Math.random() * (b[2] - b[0]), y = b[1] + Math.random() * (b[3] - b[1]); if (walk(mm, Math.floor(x), Math.floor(y - .1), true)) { cr.x = x; cr.y = y; cr.z = 0; cr.fly = 0; return; } } cr.hide = 3; } return; }
    if (cr.fly > 0) { cr.fly -= dt; cr.x += cr.vx * dt; cr.y += cr.vy * dt; cr.z = (cr.z || 0) + dt * 2.2; if (cr.fly <= 0) cr.hide = 6 + Math.random() * 10; return; }
    const pd = P.m === cr.m ? Math.hypot(P.x - cr.x, P.y - cr.y) : 99; if (pd < .7 && P.moving) return spFly(cr);
    if (cr.m === 'out') { const dg = CRE.find(c => c.t === 'dog'); if (dg && Math.hypot(dg.x - cr.x, dg.y - cr.y) < .9) return spFly(cr); }
    cr.wt -= dt; if (cr.wt > 0) return; cr.wt = .5 + Math.random() * 1.8;
    if (Math.random() < .6) { const nx = cr.x + (Math.random() - .5) * 1.2, ny = cr.y + (Math.random() - .5) * .6; if (nx > cr.box[0] && nx < cr.box[2] && ny > cr.box[1] && ny < cr.box[3] && walk(mm, Math.floor(nx), Math.floor(ny - .1), true)) { cr.dir = nx > cr.x ? 1 : -1; cr.x = nx; cr.y = ny; cr.hp = .2; } }
    else cr.pk = .3;
  }
  function spFly(cr, quiet) {
    cr.fly = 1.4 + Math.random() * .5; const s = cr.x >= P.x ? 1 : -1; cr.vx = s * (2.5 + Math.random() * 1.5); cr.vy = -1.2 - Math.random(); cr.dir = s;
    if (!quiet && P.m === cr.m && (!spFly._t || performance.now() - spFly._t > 1500)) { spFly._t = performance.now(); snd('bird'); }
  }
  function creDraw(c, cr, now) {
    if (cr.hide > 0) return; const X = cr.x * TS, Y = cr.y * TS;
    if (cr.t === 'sp') {
      const z = (cr.z || 0) * TS, x = Math.round(X), y = Math.round(Y - 3 - z - (cr.hp > 0 ? 2 : 0)), d = cr.dir < 0 ? -1 : 1;
      if (!z) { c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x - 3, Math.round(Y) - 1, 6, 1); }
      const px = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(d > 0 ? x + a : x - a - w, y + b, w, h); };
      const hy = cr.pk > 0 ? 1 : 0; px(-3, -2, 6, 3, '#7a5230'); px(-2, -2, 4, 1, '#a7774a'); px(1, -4 + hy, 3, 3, '#5a3a20'); px(2, -3 + hy, 1, 1, '#111'); px(4, -3 + hy, 1, 1, '#e0a030'); px(-5, -2, 2, 1, '#5a3a20');
      if (cr.fly > 0) { const up = Math.sin(now / 45) > 0; px(-2, up ? -5 : 0, 4, 2, '#6a4528'); } else { px(-1, 1, 1, 1, '#c08040'); px(1, 1, 1, 1, '#c08040'); }
      return;
    }
    const s = A['c_' + cr.t]; if (!s) return; const fw = cr.t === 'horse' ? 23 : cr.t === 'cow' ? 24 : 16, fr = cr.mv ? Math.floor(now / 150) % 2 : (cr.hp > 0 ? 1 : 0);
    c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(X, Y, fw * .32, 2.2, 0, 0, 7); c.fill();
    const dx = Math.round(X - fw / 2), dy = Math.round(Y - 15 - (cr.hp > 0 ? Math.sin(Math.min(1, cr.hp / .45) * Math.PI) * 3 : 0));
    c.save(); if (cr.dir < 0 && cr.t !== 'frog') { c.translate(dx + fw, dy); c.scale(-1, 1); c.drawImage(s, fr * fw, 0, fw, 16, 0, 0, fw, 16); } else c.drawImage(s, fr * fw, 0, fw, 16, dx, dy, fw, 16); c.restore();
    if (cr.heart > 0) { const hx = Math.round(X) - 2, hy = Math.round(Y - 22 - (1.6 - cr.heart) * 4); c.fillStyle = '#ff4d6d'; c.fillRect(hx, hy, 2, 2); c.fillRect(hx + 3, hy, 2, 2); c.fillRect(hx, hy + 1, 5, 2); c.fillRect(hx + 1, hy + 3, 3, 1); c.fillRect(hx + 2, hy + 4, 1, 1); }
  }
  function creTap(cr) {
    const f = F(); face(Math.floor(cr.x), Math.floor(cr.y - .3));
    if (cr.t === 'sp') return toneGame(cr);
    if (cr.t === 'dog') return petDog(cr);
    if (cr.t === 'cow') return milkCow(cr);
    if (cr.t === 'horse') { label('horse'); snd('voice'); cr.heart = 1.4; cr.wt = 3; if (!f.q.horse) { f.q.horse = 1; setTimeout(() => toast('🐴 马 mǎ (thanh 3: xuống rồi lên) khác 妈 mā (mẹ, thanh 1). Bấm 🐦 chim sẻ để luyện 4 thanh', 6000), 1200); } return; }
    if (cr.t === 'frog') { FLOATS.push({ t: '呱呱！guāguā', s: 'ộp ộp', x: cr.x, y: cr.y - 1.5, life: 1.6 }); label('frog'); cr.hp = .45; return; }
  }
  function petDog(cr) {
    const f = F(); f.dg = f.dg && f.dg.d === f.day ? f.dg : { d: f.day, n: 0 }; f.dg.n++; cr.heart = 1.6; cr.wt = 2; snd('voice');
    FLOATS.push({ t: '汪汪！wāngwāng', s: 'gâu gâu', x: cr.x, y: cr.y - 1.5, life: 1.6 }); say('汪汪'); setTimeout(() => label('dog'), 900);
    if (!f.q.dog) { f.q.dog = 1; see('旺财', 'Wàngcái', 'tên con chó (nghĩa: phát tài)'); setTimeout(() => toast('🐶 Đây là 旺财 Wàngcái, chó của cả làng. Ở Trung Quốc hay đặt tên chó như vậy, nghĩa là "phát tài". Vuốt ve mỗi ngày: nó đi theo bạn và đào được đồ', 7500), 2300); }
    if (f.dg.n === 1) { dProg('pet'); cr.fol = 40; cr.dig = 8; }
    H.save();
  }
  function dogDig(cr) {
    if (P.m !== 'out') return; burst(cr.x, cr.y, ['#7a4a2a', '#93623a'], 12, { up: 40, sp: 50 }); snd('hoe');
    const se = season().i, pool = Object.values(IT).filter(x => x.fg && x.seasons.includes(se)).map(x => x.id), id = pool.length ? pool[Math.floor(Math.random() * pool.length)] : 'mutou';
    if (!add(id, 1)) return; arcPop(id, cr.x, cr.y - .3); const it = IT[id]; FLOATS.push({ t: '找到了！', s: it.hz + ' ' + it.py + ' · ' + it.vi, x: cr.x, y: cr.y - 1.5, life: 2.4 }); say('找到了');
    toast(`🐶 旺财 đào được <b>${esc(it.hz)}</b> ${esc(it.py)} · ${esc(it.vi)}! 找到了 zhǎodào le = tìm thấy rồi`, 4500); H.save();
  }
  function milkCow(cr) {
    const f = F(); label('cow'); FLOATS.push({ t: '哞～ mōu', s: 'ụm bò', x: cr.x, y: cr.y - 1.6, life: 1.6 }); cr.heart = 1.4; cr.wt = 3; snd('voice');
    if (f.milk === f.day) return; if (!add('niunai', 1)) return; f.milk = f.day; dProg('milk'); H.save();
    setTimeout(() => { arcPop('niunai', cr.x, cr.y - .5); pop('niunai', '🥛 '); snd('pick'); }, 1000);
  }
  /* --- câu nói theo giờ, thời tiết --- */
  const AMB = [[720, '中午了', 'zhōngwǔ le', 'trưa rồi'], [840, '下午了', 'xiàwǔ le', 'chiều rồi'], [1080, '晚上了', 'wǎnshang le', 'tối rồi'], [1290, '月亮出来了', 'yuèliang chūlái le', 'trăng lên rồi']];
  function envTick(dt) {
    splTick(dt); const f = F(), m = M(); if (!f.q.arrived || m.home || m.cave || DLG || modalOpen || LOCK || CUT) return;
    if (!f.amb || f.amb.d !== f.day) f.amb = { d: f.day };
    for (const a of AMB) if (f.t >= a[0] && f.t < a[0] + 90 && !f.amb[a[0]]) { f.amb[a[0]] = 1; FLOATS.push({ t: a[1] + ' ' + a[2], s: a[3], x: P.x, y: P.y - 1.9, life: 3 }); say(a[1]); see(a[1], a[2], a[3]); return; }
    if (f.wx === 'rain' && !f.amb.rain) { f.amb.rain = 1; const z = XMAS ? ['下雪了', 'xià xuě le', 'tuyết rơi rồi'] : ['下雨了', 'xià yǔ le', 'mưa rồi']; FLOATS.push({ t: z[0] + ' ' + z[1], s: z[2], x: P.x, y: P.y - 1.9, life: 3 }); say(z[0]); see(z[0], z[1], z[2]); found('雨'); } const wz = f.wx === 'fog' && !f.amb.fog ? ['fog', '有雾', 'yǒu wù', 'có sương mù', '雾', 'wù', 'sương mù'] : f.wx === 'wind' && !f.amb.wind ? ['wind', '刮风了', 'guā fēng le', 'nổi gió rồi', '刮风', 'guā fēng', 'nổi gió'] : RB() && !f.amb.rb ? ['rb', '彩虹', 'cǎihóng', 'cầu vồng', '彩虹', 'cǎihóng', 'cầu vồng'] : null; if (wz) { f.amb[wz[0]] = 1; FLOATS.push({ t: wz[1] + ' ' + wz[2], s: wz[3], x: P.x, y: P.y - 1.9, life: 3.2 }); say(wz[1]); see(wz[4], wz[5], wz[6]); }
  }
  /* --- 找一找: phiếu tìm đồ mỗi ngày --- */
  const HUNTW = {
    '猫': ['māo', 'con mèo', '🐱'], '狗': ['gǒu', 'con chó', '🐶'], '鸡': ['jī', 'con gà', '🐔'], '鸟': ['niǎo', 'con chim', '🐦'], '马': ['mǎ', 'con ngựa', '🐴'], '牛': ['niú', 'con bò', '🐮'], '鱼': ['yú', 'con cá', '🐟'],
    '树': ['shù', 'cái cây', '🌳'], '花': ['huā', 'bông hoa', '🌼'], '草': ['cǎo', 'cỏ', '🌿'], '水': ['shuǐ', 'nước', '💧'], '石头': ['shítou', 'hòn đá', '🪨'], '灯': ['dēng', 'cái đèn', '🏮'], '门': ['mén', 'cái cửa', '🚪'],
    '商店': ['shāngdiàn', 'cửa hàng', '🏪'], '学校': ['xuéxiào', 'trường học', '🏫'], '桌子': ['zhuōzi', 'cái bàn', '🪵'], '椅子': ['yǐzi', 'cái ghế', '🪑'], '杯子': ['bēizi', 'cái cốc', '☕'], '床': ['chuáng', 'cái giường', '🛏️'], '书': ['shū', 'sách', '📚'],
    '苹果': ['píngguǒ', 'quả táo', '🍎'], '山': ['shān', 'núi', '⛰️'], '青蛙': ['qīngwā', 'con ếch', '🐸']
  };
  function hunt() {
    const f = F(); if (!f.q.arrived) return null;
    if (!f.hu || f.hu.d !== f.day) { const R = rnd(hn('hu' + f.day)), pool = Object.keys(HUNTW).filter(k => f.q.shan || !['山', '青蛙'].includes(k)).map(k => [k, ((f.seen[k] || {}).n || 0) + R() * 6]).sort((a, b) => a[1] - b[1]);
      f.hu = { d: f.day, L: pool.slice(0, 4).map(x => x[0]), got: {}, hint: {} }; }
    return f.hu;
  }
  function found(hz) {
    const f = F(); f.lb = f.lb || {}; f.lb[hz] = (f.lb[hz] || 0) + 1; pictoChk(hz);
    const h = f.q.arrived ? hunt() : null; if (!h || !h.L.includes(hz) || h.got[hz]) return;
    h.got[hz] = 1; f.gold += 10; xp(1); snd('done', .15); const n = Object.keys(h.got).length, W = HUNTW[hz];
    FLOATS.push({ t: '✅ 找到了！', s: hz + ' ' + W[0] + ' · ' + W[1], x: P.x, y: P.y - 2.4, life: 2.6 }); burst(P.x, P.y - 1, ['#ffd23f', '#7ee05a', '#fff'], 14, { up: 90 });
    toast(`🔍 找到了 zhǎodào le · tìm được <b>${hz}</b> ${W[0]} = ${W[1]} · +10元 (${n}/${h.L.length})`, 3800);
    if (n >= h.L.length && !h.all) { h.all = 1; f.gold += 40; xp(3); dProg('find'); setTimeout(() => { confetti(); snd('lvl'); titleCard('找到了！', `Tìm đủ ${n} món hôm nay`, '+40元 · mai có phiếu mới', 2600); }, 1100); }
    hudS = ''; H.save();
  }
  function huntView() {
    const h = hunt(); if (!h) return;
    modal(`<h3>🔍 找一找 <span class="py">zhǎo yi zhǎo</span> · Phiếu tìm đồ hôm nay</h3><p>Đọc chữ, bấm 🔊 nghe, rồi đi <b>bấm đúng thứ đó</b> (đứng sát bên rồi bấm: con vật, cây, hoa, cỏ, đèn, cửa, bàn ghế trong nhà…). Mỗi món +10元, đủ ${h.L.length} món thêm +40元.</p>
      <div class="fw-hunt">${h.L.map(hz => { const W = HUNTW[hz], ok = h.got[hz], sh = ok || h.hint[hz]; return `<div class="hu${ok ? ' ok' : ''}"><b class="zh">${hz}</b><span class="py">${W[0]}</span><button class="fw-say sm" data-k="sayw" data-hz="${hz}">🔊</button><span class="vi">${W[1] + (sh ? ' ' + W[2] : ` <button class="fw-btn alt sm" data-k="huh" data-hz="${hz}">💡 Hình</button>`)}</span>${ok ? '<i>✅</i>' : ''}</div>`; }).join('')}</div>
      <button class="fw-btn" data-k="x">Đi tìm thôi ▸</button>`);
  }
  function huBadge() {
    const b = el && el.querySelector('.fw-hu'); if (!b) return; const h = F().q.arrived ? hunt() : null; b.hidden = !h; if (!h) return;
    const n = Object.keys(h.got).length, t = n >= h.L.length ? '✓' : n + '/' + h.L.length, s = b.querySelector('small'); if (s && s.textContent !== t) s.textContent = t;
  }
  /* --- 🐦 chim sẻ hót: đoán thanh điệu --- */
  const TONES = [
    [['妈', 'mā', 'mẹ'], ['麻', 'má', 'tê, cây gai'], ['马', 'mǎ', 'con ngựa'], ['骂', 'mà', 'mắng']],
    [['八', 'bā', 'số 8'], ['拔', 'bá', 'nhổ'], ['把', 'bǎ', 'cầm, nắm'], ['爸', 'bà', 'bố']],
    [['汤', 'tāng', 'canh'], ['糖', 'táng', 'đường, kẹo'], ['躺', 'tǎng', 'nằm'], ['烫', 'tàng', 'nóng bỏng']],
    [['飞', 'fēi', 'bay'], ['肥', 'féi', 'béo'], ['匪', 'fěi', 'thổ phỉ'], ['费', 'fèi', 'tốn, phí']],
    [['七', 'qī', 'số 7'], ['骑', 'qí', 'cưỡi'], ['起', 'qǐ', 'dậy'], ['气', 'qì', 'khí, tức giận']],
    [['屋', 'wū', 'căn phòng'], ['无', 'wú', 'không có'], ['五', 'wǔ', 'số 5'], ['雾', 'wù', 'sương mù']],
    [['搭', 'dā', 'dựng, đi nhờ'], ['答', 'dá', 'trả lời'], ['打', 'dǎ', 'đánh, gọi (điện)'], ['大', 'dà', 'to, lớn']],
    [['通', 'tōng', 'thông'], ['同', 'tóng', 'cùng'], ['桶', 'tǒng', 'cái thùng'], ['痛', 'tòng', 'đau']],
    [['诗', 'shī', 'thơ'], ['十', 'shí', 'số 10'], ['使', 'shǐ', 'khiến, dùng'], ['是', 'shì', 'là']],
    [['温', 'wēn', 'ấm'], ['文', 'wén', 'chữ, văn'], ['稳', 'wěn', 'vững'], ['问', 'wèn', 'hỏi']],
    [['香', 'xiāng', 'thơm'], ['祥', 'xiáng', 'điềm lành'], ['想', 'xiǎng', 'muốn, nhớ'], ['向', 'xiàng', 'hướng về']],
    [['眯', 'mī', 'nheo mắt'], ['迷', 'mí', 'lạc'], ['米', 'mǐ', 'gạo'], ['蜜', 'mì', 'mật ong']],
    [['衣', 'yī', 'áo'], ['姨', 'yí', 'dì'], ['椅', 'yǐ', 'ghế'], ['意', 'yì', 'ý']]
  ];
  const tSvg = i => `<svg viewBox="0 0 44 26"><path d="${['M4 6H40', 'M4 19L40 5', 'M4 10L18 21L40 6', 'M4 5L40 21'][i]}" stroke="#7a1f1f" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  let TG = null;
  function toneGame(cr) {
    const f = F(); TG = { i: 0, ok: 0, n: 5, cr, sets: shuf(TONES).slice(0, 5) }; found('鸟'); snd('bird');
    if (!f.q.tone) { f.q.tone = 1; H.save();
      return modal(`<h3>🐦 小鸟唱歌 <span class="py">xiǎoniǎo chànggē</span> · Chim hót</h3><p>Chim sẻ hót một tiếng tiếng Trung, bạn đoán <b>thanh mấy</b>. Tiếng Trung có 4 thanh:</p>
        <div class="fw-list"><div>${tSvg(0)} <b>mā</b> thanh 1: cao và đều, kéo dài như hát một nốt cao</div><div>${tSvg(1)} <b>má</b> thanh 2: đi lên, gần dấu sắc</div><div>${tSvg(2)} <b>mǎ</b> thanh 3: xuống thấp rồi lên, gần dấu hỏi</div><div>${tSvg(3)} <b>mà</b> thanh 4: rơi mạnh từ cao xuống, dứt khoát như quát. <b>Đừng đọc thành dấu huyền</b></div></div>
        <p>Đoán đúng 4/5 lần: +30元 (mỗi ngày một lần). Chơi lại lúc nào cũng được.</p><div class="fw-row"><button class="fw-btn" data-k="tgo">Nghe chim hót ▸</button><button class="fw-btn alt" data-k="x">Để sau</button></div>`); }
    tRound();
  }
  function tRound() {
    const t = TG; if (!t) return; if (t.i >= t.n) return tEnd(); const set = t.sets[t.i], a = Math.floor(Math.random() * 4); t.a = a; t.set = set; t.done = 0;
    modal(`<h3>🐦 小鸟唱歌 · ${t.i + 1}/${t.n} <span class="py">đúng ${t.ok}</span></h3><div class="fw-row"><button class="fw-say" data-k="tsay">🔊</button><p style="margin:0">Chim hót một tiếng. <b>Thanh mấy?</b> (bấm 🔊 nghe lại)</p><button class="fw-btn alt sm" data-k="x">Đóng</button></div>
      <div class="fw-tones">${set.map((w, i) => `<button class="fw-opt tn" data-k="tans" data-i="${i}">${tSvg(i)}<b>${esc(w[1])}</b><small>thanh ${i + 1}</small></button>`).join('')}</div><div class="fw-fb"></div>`);
    setTimeout(() => say(set[a][0]), 350);
  }
  function tAns(i) {
    const t = TG; if (!t || t.done) return; t.done = 1; const ok = i === t.a, w = t.set[t.a], bs = el.querySelectorAll('.fw-opt.tn'); if (ok) t.ok++;
    if (bs[t.a]) bs[t.a].classList.add('ok'); if (!ok && bs[i]) bs[i].classList.add('no'); snd(ok ? 'ok' : 'no'); say(w[0]); see(w[0], w[1], w[2]);
    const fb = el.querySelector('.fw-m .fw-fb'); if (fb) fb.innerHTML = `${ok ? '✅ Đúng! ' : '❌ Là thanh ' + (t.a + 1) + '. '}<span class="zh big2">${esc(w[0])}</span> <b>${esc(w[1])}</b> = ${esc(w[2])}<button class="fw-btn" data-k="tnx">${t.i + 1 < t.n ? 'Tiếng tiếp ▸' : 'Xem kết quả ▸'}</button>`;
  }
  function tEnd() {
    const t = TG, f = F(); let msg = '';
    if (t.ok >= 4 && f.tn !== f.day) { f.tn = f.day; f.gold += 30; xp(3); dProg('tone'); snd('done'); msg = '<p>🎉 Chim vui lắm! <b>+30元</b></p>'; }
    else if (t.ok >= 4) msg = '<p>🎉 Giỏi lắm! (hôm nay đã nhận thưởng rồi)</p>'; else msg = '<p>Cần đúng 4/5 để nhận thưởng. Bấm chim sẻ khác để thử lại nhé.</p>';
    H.save(); modal(`<h3>🐦 Đúng ${t.ok}/${t.n} thanh</h3>${t.ok >= 4 ? sayL(['你说得很好！', 'nǐ shuō de hěn hǎo', 'Bạn nói hay lắm!'], 1) : ''}${msg}<div class="fw-row"><button class="fw-btn" data-k="tagain">🔁 Chơi lại</button><button class="fw-btn alt" data-k="tbye">Đóng</button></div>`);
  }
  function tBye() { const cr = TG && TG.cr; TG = null; modal(''); if (cr) CRE.filter(c => c.t === 'sp' && c.m === cr.m && !(c.hide > 0) && Math.hypot(c.x - cr.x, c.y - cr.y) < 3).forEach(c => spFly(c)); }
  /* --- 🖍️ bảng đen: tập viết + ghép câu --- */
  function hbDay() { const f = F(); if (!f.hb || f.hb.d !== f.day) f.hb = { d: f.day, w: 0, s: 0 }; return f.hb; }
  function hbView() {
    const b = hbDay(); snd('open'); see('黑板', 'hēibǎn', 'bảng đen');
    modal(`<h3>🖍️ 黑板 <span class="py">hēibǎn</span> · Bảng đen của cô Lý</h3><p>Mỗi ngày: tập viết 3 chữ và ghép 3 câu. Xong mỗi phần <b>+30元</b>. Làm thêm để luyện lúc nào cũng được.</p>
      <div class="fw-row"><button class="fw-btn" data-k="hbw">✍️ 写字 Tập viết ${b.w ? '✅' : ''}</button><button class="fw-btn" data-k="hbs">🧩 组句 Ghép câu ${b.s ? '✅' : ''}</button></div>
      <div class="fw-row"><button class="fw-btn alt" data-k="picv">📜 Chữ tượng hình (${pictoN()}/${PICTO.length})</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`);
  }
  let HWP2 = null, WR = null;
  function hwLoad() {
    if (HWP2) return HWP2; const roots = [BASE.replace(/g\/$/, ''), ALT.replace(/g\/$/, '')].filter((v, i, a) => a.indexOf(v) === i);
    const get = p => roots.reduce((pr, r) => pr.catch(() => fetch(r + p).then(x => { if (!x.ok) throw 0; return x.json(); })), Promise.reject());
    const js = window.HanziWriter ? Promise.resolve() : roots.reduce((pr, r) => pr.catch(() => new Promise((res, rej) => { const s = document.createElement('script'); s.src = r + 'hw/hanzi-writer.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); })), Promise.reject());
    HWP2 = js.then(() => Promise.all([get('hw/chars.json?v=1213').catch(() => ({})), get('g/hz.json?v=2').catch(() => ({}))])).then(([a, b]) => { const D = Object.assign({}, a, b); if (!Object.keys(D).length) throw 0; return D; });
    HWP2.catch(() => { HWP2 = null; }); return HWP2;
  }
  const hwOpt = (D, sz, show) => ({ width: sz, height: sz, padding: 10, charDataLoader: (ch, ok, err) => D[ch] ? ok(D[ch]) : err(new Error(ch)), showCharacter: !!show, showOutline: true, strokeColor: '#2b2b2b', radicalColor: '#c0392b', outlineColor: '#e8dfd4', drawingColor: '#1f6f5c', drawingWidth: 18, highlightColor: '#e3a51c', strokeAnimationSpeed: 1.2, delayBetweenStrokes: 220, showHintAfterMisses: 2 });
  const wrSz = () => Math.max(130, Math.min(210, Math.round(innerHeight * .42)));
  function wrPick(D) {
    const f = F(), cs = new Set(); f.wr = f.wr || {};
    learnedList().forEach(w => [...w.hz].forEach(c => cs.add(c))); Object.keys(f.seen).forEach(h => [...h].forEach(c => cs.add(c))); PICTO.forEach(p => f.pc && f.pc[p[0]] && cs.add(p[0]));
    return [...cs].filter(c => /[一-鿿]/.test(c) && D[c]).map(c => [c, (f.wr[c] || 0) + Math.random() * 1.5]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  }
  function wrStart() {
    modal(`<h3>✍️ 写字 · Tập viết</h3><p>Đang tải nét chữ…</p>`);
    hwLoad().then(D => { const L = wrPick(D).slice(0, 3); if (!L.length) throw 0; WR = { L, i: 0, D }; wrOne(); })
      .catch(() => modal(`<h3>✍️ Tập viết</h3><p>Chưa tải được nét chữ (mạng yếu?). Thử lại sau nhé.</p><button class="fw-btn alt" data-k="x">Đóng</button>`));
  }
  function wrOne() {
    const w = WR, c = w.L[w.i], d = dict()[c] || {}, p = PICTO.find(x => x[0] === c);
    modal(`<h3>✍️ 写字 · chữ ${w.i + 1}/${w.L.length}</h3><div class="fw-two"><div class="fw-wr" id="fwWr"></div><div><div class="big">${esc(c)}</div><div class="py">${esc(d.py || (p && p[1]) || PYX(c))}</div><div class="vi">${esc(d.vi || (p && p[2]) || '')}</div>${hv(c)}
      <p class="tip" id="fwWs">Xem thứ tự nét, rồi tự viết vào ô.</p><div class="fw-row"><button class="fw-btn alt sm" data-k="wran">▶ Xem lại cách viết</button><button class="fw-say sm" data-k="sayw" data-hz="${esc(c)}">🔊</button><button class="fw-btn alt sm" data-k="x">Đóng</button></div></div></div>`);
    say(c); const box = el.querySelector('#fwWr'); w.hw = HanziWriter.create(box, c, hwOpt(w.D, wrSz(), 0)); w.hw.animateCharacter({ onComplete: () => wrQuiz() });
  }
  function wrQuiz() {
    const w = WR; if (!w || !w.hw) return; const s = el.querySelector('#fwWs'); if (s) s.textContent = 'Tới lượt bạn: viết từng nét theo đúng thứ tự (sai 2 lần sẽ có gợi ý).';
    w.hw.quiz({ onComplete: r => { if (WR !== w) return; const f = F(), c = w.L[w.i]; f.wr = f.wr || {}; f.wr[c] = (f.wr[c] || 0) + 1; snd('ok'); say(c); H.save();
      const s2 = el.querySelector('#fwWs'); if (!s2) return; const msg = `✅ 写得好！xiě de hǎo · ${r.totalMistakes ? 'sai ' + r.totalMistakes + ' nét' : 'không sai nét nào!'}`;
      s2.innerHTML = w.one ? msg : `${msg} <button class="fw-btn" data-k="wrnx">${w.i + 1 < w.L.length ? 'Chữ tiếp ▸' : 'Xong ▸'}</button>`; } });
  }
  function wrNext() {
    const w = WR; if (!w) return; w.i++; if (w.i < w.L.length) return wrOne(); WR = null; const f = F(), b = hbDay(); let msg = 'Luyện thêm lúc nào cũng được.';
    if (!b.w) { b.w = 1; f.gold += 30; xp(3); dProg('write'); msg = '<b>+30元</b>'; snd('done'); } H.save();
    modal(`<h3>✍️ Xong 3 chữ!</h3>${sayL(['写得很好！', 'xiě de hěn hǎo', 'Viết đẹp lắm!'], 1)}<p>${msg}</p><div class="fw-row"><button class="fw-btn" data-k="hb">🖍️ Về bảng đen</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`);
  }
  const SENT0 = [['我是学生。', 'wǒ shì xuéshēng', 'Tôi là học sinh.'], ['你叫什么名字？', 'nǐ jiào shénme míngzi', 'Bạn tên là gì?'], ['我喜欢吃苹果。', 'wǒ xǐhuan chī píngguǒ', 'Tôi thích ăn táo.'], ['今天天气很好。', 'jīntiān tiānqì hěn hǎo', 'Hôm nay thời tiết rất đẹp.'],
    ['我家有一只猫。', 'wǒ jiā yǒu yì zhī māo', 'Nhà tôi có một con mèo.'], ['这是我的书。', 'zhè shì wǒ de shū', 'Đây là sách của tôi.'], ['他在学校学习汉语。', 'tā zài xuéxiào xuéxí Hànyǔ', 'Anh ấy học tiếng Trung ở trường.'], ['明天我去商店。', 'míngtiān wǒ qù shāngdiàn', 'Ngày mai tôi đi cửa hàng.'],
    ['你想喝茶吗？', 'nǐ xiǎng hē chá ma', 'Bạn muốn uống trà không?'], ['小狗在桌子下面。', 'xiǎo gǒu zài zhuōzi xiàmiàn', 'Con chó nhỏ ở dưới gầm bàn.'], ['下雨了，我们回家吧。', 'xià yǔ le, wǒmen huí jiā ba', 'Mưa rồi, chúng ta về nhà thôi.'], ['我会写这个字。', 'wǒ huì xiě zhège zì', 'Tôi biết viết chữ này.']];
  function sentPool() {
    const f = F(), out = [], seen = {}; const push = (hz, py, vi) => { hz = String(hz || '').trim(); if (!hz || seen[hz] || !vi) return; const n = [...hz.replace(/[，。！？、…：；“”"'\s]/g, '')].length; if (n < 4 || n > 12) return; seen[hz] = 1; out.push({ hz, py, vi }); };
    STC().forEach(c => { if (!(f.sc && f.sc.done && f.sc.done[c.id])) return; (c.open || []).forEach(l => { if (Array.isArray(l) && l.length >= 4 && typeof l[1] === 'string' && !['~', '?'].includes(l[0])) push(l[1], l[2], l[3]); }); });
    CH.forEach(c => { if (!f.st.done[c.u]) return; const D = (window.DIALOG || {})[c.u]; (D && D.l || []).forEach(l => push(l[1], l[2], l[3])); });
    return out;
  }
  let SP = null;
  function sentStart() {
    const mine = shuf(sentPool()), base = shuf(SENT0.map(([hz, py, vi]) => ({ hz, py, vi }))), L = (mine.length >= 2 ? mine.slice(0, 2).concat(base.slice(0, 1)) : base.slice(0, 3));
    SP = { L: shuf(L), i: 0, err: 0 }; sentOne();
  }
  function sentOne() {
    const s = SP, q = s.L[s.i], core = q.hz.replace(/[，。！？、…：；“”"'\s]/g, ''); let tk = seg(core).map(p => p.w);
    while (tk.length > 6) { let bi = 0, bl = 99; for (let i = 0; i < tk.length - 1; i++) { const l = tk[i].length + tk[i + 1].length; if (l < bl) { bl = l; bi = i; } } tk.splice(bi, 2, tk[bi] + tk[bi + 1]); }
    let order = tk.map((_, i) => i); for (let k = 0; k < 6; k++) { order = shuf(order); if (order.some((v, i) => v !== i)) break; }
    s.tk = tk; s.order = order; s.pick = []; s.done = 0; sentDraw();
  }
  function sentDraw(bad) {
    const s = SP, q = s.L[s.i];
    modal(`<h3>🧩 组句 · câu ${s.i + 1}/${s.L.length}</h3><div class="fw-row"><p style="margin:0">Nghĩa: <b>${esc(q.vi)}</b></p><button class="fw-say sm" data-k="sps">🔊</button><button class="fw-btn alt sm" data-k="x">Đóng</button></div>
      <div class="fw-sent">${s.pick.map(i => `<span class="zh">${esc(s.tk[i])}</span>`).join('') || '<i>bấm các ô bên dưới theo đúng thứ tự</i>'}</div>
      <div class="fw-tiles">${s.order.map(i => `<button class="fw-opt tile${s.pick.includes(i) ? ' used' : ''}${bad === i ? ' bad' : ''}" data-k="spt" data-i="${i}"${s.pick.includes(i) || s.done ? ' disabled' : ''}><span class="zh">${esc(s.tk[i])}</span></button>`).join('')}</div>
      <div class="fw-fb">${s.done ? `✅ <span class="zh big2">${esc(q.hz)}</span><div class="py">${esc(q.py)}</div><button class="fw-btn" data-k="spnx">${s.i + 1 < s.L.length ? 'Câu tiếp ▸' : 'Xong ▸'}</button>` : ''}</div>`);
  }
  function spTap(i) {
    const s = SP; if (!s || s.done || s.pick.includes(i)) return; const goal = s.tk.join(''), built = s.pick.map(j => s.tk[j]).join('') + s.tk[i];
    if (!goal.startsWith(built)) { s.err++; snd('no'); return sentDraw(i); }
    s.pick.push(i); snd('tap'); if (s.pick.length === s.tk.length) { s.done = 1; snd('ok'); say(s.L[s.i].hz); see(s.L[s.i].hz, s.L[s.i].py, s.L[s.i].vi); }
    sentDraw();
  }
  function spNext() {
    const s = SP; if (!s) return; s.i++; if (s.i < s.L.length) return sentOne(); SP = null; const f = F(), b = hbDay(); let msg = 'Luyện thêm lúc nào cũng được.';
    if (!b.s) { b.s = 1; f.gold += 30; xp(3); dProg('sent'); msg = '<b>+30元</b>'; snd('done'); } H.save();
    modal(`<h3>🧩 Ghép xong ${s.L.length} câu!</h3><p>${s.err ? 'Chọn nhầm ' + s.err + ' lần.' : 'Không nhầm lần nào!'} ${msg}</p><div class="fw-row"><button class="fw-btn" data-k="hb">🖍️ Về bảng đen</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`);
  }
  /* --- 📜 chữ tượng hình: mở khi chạm đúng thứ ngoài làng --- */
  // [chữ, pinyin, nghĩa, Hán Việt, hình, chữ cổ vẽ gì, mở khi chạm (chữ), số lần]
  const PICTO = [
    ['木', 'mù', 'cây, gỗ', 'Mộc', '🌳', 'Thân cây đứng thẳng, một cành ngang, rễ toả xuống đất.', '树', 1],
    ['林', 'lín', 'rừng', 'Lâm', '🌳🌳', 'Hai cây 木 đứng cạnh nhau thành rừng.', '树', 5],
    ['森', 'sēn', 'rừng rậm', 'Sâm', '🌲🌳🌲', 'Ba cây 木 chồng lên nhau: rừng rậm. 森林 sēnlín = rừng.', '树', 12],
    ['山', 'shān', 'núi', 'Sơn', '⛰️', 'Ba đỉnh núi nhô lên, đỉnh giữa cao nhất.', '山', 1],
    ['水', 'shuǐ', 'nước', 'Thủy', '💧', 'Dòng nước chảy ở giữa, nước bắn ra hai bên.', '水', 1],
    ['火', 'huǒ', 'lửa', 'Hỏa', '🔥', 'Ngọn lửa bốc lên, hai tia lửa bắn ra hai bên.', '火', 1],
    ['日', 'rì', 'mặt trời, ngày', 'Nhật', '☀️', 'Mặt trời tròn có một chấm ở giữa; viết vuông thì thành 日.', '日', 1],
    ['月', 'yuè', 'mặt trăng, tháng', 'Nguyệt', '🌙', 'Vầng trăng khuyết, hai nét bên trong là bóng trên mặt trăng.', '月', 1],
    ['田', 'tián', 'ruộng', 'Điền', '🟫', 'Thửa ruộng chia thành ô bởi các bờ ruộng.', '田', 1],
    ['门', 'mén', 'cửa', 'Môn', '🚪', 'Hai cánh cửa. Chữ phồn thể 門 còn thấy rõ hai cánh.', '门', 1],
    ['人', 'rén', 'người', 'Nhân', '🧍', 'Người đứng nghiêng, hai chân bước đi.', '人', 1],
    ['口', 'kǒu', 'miệng', 'Khẩu', '👄', 'Cái miệng há ra.', '口', 1],
    ['鸟', 'niǎo', 'chim', 'Điểu', '🐦', 'Con chim: đầu, mắt, cánh và chân.', '鸟', 1],
    ['鱼', 'yú', 'cá', 'Ngư', '🐟', 'Con cá: đầu ở trên, thân có vảy, đuôi ở dưới.', '鱼', 1],
    ['马', 'mǎ', 'ngựa', 'Mã', '🐴', 'Con ngựa nhìn ngang: bờm tung bay, thân và chân. Phồn thể 馬 còn thấy 4 chân.', '马', 1],
    ['牛', 'niú', 'trâu, bò', 'Ngưu', '🐮', 'Đầu bò nhìn thẳng với hai cái sừng.', '牛', 1],
    ['犬', 'quǎn', 'chó', 'Khuyển', '🐕', 'Con chó đứng, dấu chấm là cái tai. Nói hằng ngày thì dùng 狗 gǒu.', '狗', 1],
    ['石', 'shí', 'đá', 'Thạch', '🪨', 'Hòn đá 口 nằm dưới chân vách núi 厂.', '石头', 1],
    ['雨', 'yǔ', 'mưa', 'Vũ', '🌧️', 'Bầu trời ở trên, những giọt mưa rơi xuống.', '雨', 1]
  ];
  const PCH = { '树': 'bấm vào cây', '山': 'bấm vách núi ở 后山', '水': 'bấm mặt nước', '火': 'bấm bếp trong nhà', '日': 'bấm đồng hồ ban ngày', '月': 'bấm đồng hồ buổi tối', '田': 'cuốc đất hoặc bấm cây trồng', '门': 'bấm một cánh cửa', '人': 'nói chuyện với dân làng', '口': 'ăn một món', '鸟': 'bấm chim sẻ', '鱼': 'câu cá hoặc bấm chỗ cá nhảy', '马': 'bấm con ngựa ở đồng cỏ', '牛': 'bấm con bò ở đồng cỏ', '狗': 'bấm chó 旺财', '石头': 'đập đá', '雨': 'ra ngoài lúc trời mưa' };
  const pictoN = () => PICTO.filter(p => (F().pc || {})[p[0]]).length;
  function pictoGive(p) {
    const f = F(); f.pc = f.pc || {}; if (f.pc[p[0]]) return; f.pc[p[0]] = f.day; see(p[0], p[1], p[2]); snd('lvl', .3);
    setTimeout(() => toast(`📜 Chữ tượng hình mới: <b>${p[0]}</b> ${p[1]} · ${p[2]} ${p[4]} · xem trong 📖 › Chữ tượng hình (${pictoN()}/${PICTO.length})`, 5000), 1300);
    if (!f.q.ins5) see('象形字', 'xiàngxíngzì', 'chữ tượng hình');
  }
  function pictoChk(hz) { const f = F(), n = (f.lb || {})[hz] || 0; PICTO.forEach(p => { if (p[6] === hz && n >= p[7]) pictoGive(p); }); }
  function pictoView() {
    const f = F(), pc = f.pc || {};
    modal(`<h3>📜 象形字 <span class="py">xiàngxíngzì</span> · Chữ tượng hình ${pictoN()}/${PICTO.length}</h3><p>Chữ Hán xưa vẽ lại sự vật. Bấm đúng thứ ngoài làng để mở chữ; mở rồi thì xem nét viết và tập viết.</p>
      <div class="fw-pics">${PICTO.map(p => pc[p[0]] ? `<button data-k="pic" data-c="${p[0]}"><b>${p[0]}</b><small>${p[4]} ${esc(p[2])}</small></button>` : `<button class="lk" data-k="pic" data-c="${p[0]}"><b>？</b><small>${esc(PCH[p[6]] || '')}${p[7] > 1 ? ` (${(f.lb || {})[p[6]] || 0}/${p[7]} lần)` : ''}</small></button>`).join('')}</div>
      <button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function picCard(ch) {
    const f = F(), p = PICTO.find(x => x[0] === ch); if (!p) return; if (!(f.pc || {})[ch]) { snd('no'); return toast(`🔒 Chưa mở: ${PCH[p[6]] || ''}${p[7] > 1 ? ` ${p[7]} lần` : ''}`, 3500); }
    say(ch);
    modal(`<h3>📜 <span class="zh">${p[0]}</span> <span class="py">${p[1]}</span> · ${esc(p[2])}</h3><div class="fw-two"><div class="fw-wr" id="fwWr"><div class="big">${p[0]}</div></div><div><div class="pc-em">${p[4]} → <span class="zh">${p[0]}</span></div><p>${esc(p[5])}</p><p class="py">Hán Việt: ${esc(p[3])}</p>
      <div class="fw-row"><button class="fw-say sm" data-k="sayw" data-hz="${p[0]}">🔊</button><button class="fw-btn sm" data-k="pcw">✍️ Viết thử</button><button class="fw-btn alt sm" data-k="picv">◂ Sổ chữ</button><button class="fw-btn alt sm" data-k="x">Đóng</button></div><p class="tip" id="fwWs"></p></div></div>`);
    hwLoad().then(D => { const box = el.querySelector('#fwWr'); if (!box || !D[ch]) return; box.innerHTML = ''; WR = { L: [ch], i: 0, D, one: 1 }; WR.hw = HanziWriter.create(box, ch, hwOpt(D, wrSz(), 1)); WR.hw.animateCharacter(); }).catch(() => { });
  }

  /* ================= 青河镇 thị trấn Thanh Hà (22/12): thế giới sống, học câu giao tiếp ngoài đời ================= */
  /* --- nhà phố + xe: vẽ bằng mã, cùng nét viền đậm với bộ hình làng --- */
  const ZSP = {};
  function zShade(h, k) { const n = parseInt(h.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(v * k))); return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join(''); }
  function shopSpr(b, night) { // b: {id, w, h (ô), c: màu tường, r: màu mái, a: màu mái hiên, dx: cột cửa, g: loại hàng bày, fl: số tầng}
    const key = 'zb_' + b.id + (night ? '_n' : ''); if (ZSP[key]) return ZSP[key]; const W = b.w * TS, Hh = b.h * TS, k = document.createElement('canvas'); k.width = W; k.height = Hh; const x = k.getContext('2d'), p = (a, c, w, h, cl) => { x.fillStyle = cl; x.fillRect(a, c, w, h); }, C = b.c, C2 = zShade(C, .82), C3 = zShade(C, 1.12), R0 = b.r, R2 = zShade(R0, .74), R3 = zShade(R0, 1.2), GL = night ? '#ffe08a' : '#8fd0e8', G2 = night ? '#ffc457' : '#5fa9cc', G3 = night ? '#fff6cf' : '#d8f3ff';
    const gy = Hh - 27; // tầng trệt cao 27 px
    if (b.roof === 'tile') { for (let i = 0; i < 13; i++) p(Math.max(1, 6 - i), 1 + i, W - 2 * Math.max(1, 6 - i), 1, i < 2 ? R3 : i > 10 ? R2 : R0); for (let i = 4; i < W - 4; i += 5) p(i, 4, 1, 8, R2); p(3, 0, W - 6, 2, R2); p(1, 14, W - 2, Hh - 15, C); }
    else { p(1, 5, W - 2, Hh - 6, C); p(0, 1, W, 5, R0); p(0, 1, W, 1, R3); p(0, 5, W, 1, R2); }
    p(1, b.roof === 'tile' ? 14 : 6, 2, Hh - 15, C3); p(W - 3, b.roof === 'tile' ? 14 : 6, 2, Hh - 15, C2); p(1, Hh - 3, W - 2, 2, zShade(C, .62));
    const win = (a, c, w, h) => { p(a - 1, c - 1, w + 2, h + 2, '#4a3222'); p(a, c, w, h, GL); p(a, c + h - 3, w, 3, G2); p(a + 1, c + 1, 2, 2, G3); p(a + (w >> 1), c, 1, h, '#4a3222'); };
    const top = b.roof === 'tile' ? 17 : 9; for (let y = top; y + 9 < gy - 9; y += 13) for (let a = 6; a + 9 < W - 3; a += 14) win(a, y, 9, 8); // cửa sổ tầng trên
    // mái hiên sọc
    const ay = gy + 1; for (let a = 2; a < W - 2; a++) { const s = Math.floor((a - 2) / 4) % 2; p(a, ay, 1, 6, s ? '#fbf3e2' : b.a); p(a, ay + 6, 1, (a - 2) % 4 === 0 || (a - 2) % 4 === 3 ? 0 : 1, s ? '#e6d8bd' : zShade(b.a, .8)); } p(2, ay, W - 4, 1, zShade(b.a, .7));
    // cửa ra vào
    const dx = b.dx * TS + 1; p(dx, gy + 9, 14, 17, '#3a2416'); p(dx + 1, gy + 10, 6, 16, night ? '#ffd87a' : '#4f7f96'); p(dx + 7, gy + 10, 6, 16, night ? '#ffca5c' : '#42708a'); p(dx + 2, gy + 11, 1, 6, G3); p(dx + 8, gy + 11, 1, 6, G3); p(dx + 5, gy + 18, 1, 3, '#f2c14e'); p(dx + 8, gy + 18, 1, 3, '#f2c14e'); p(dx - 1, Hh - 2, 16, 2, '#9b8f82');
    // tủ kính bày hàng
    const goods = (a, w) => { if (w < 9) return; const y = gy + 10, h = 12; p(a - 1, y - 1, w + 2, h + 2, '#4a3222'); p(a, y, w, h, night ? '#ffe9ad' : '#c9e8f2'); p(a, y + h - 2, w, 2, '#a9713f'); const base = y + h - 2; for (let i = a + 1; i + 4 < a + w; i += 6) { const j = ((i - a) / 6) | 0, col = [['#e2574c', '#f2b134', '#7bbf5a', '#e98fb0'], ['#ffffff', '#c98b5e', '#8a5a34', '#ffd9b0'], ['#e4572e', '#4d9de0', '#f6c945', '#7768ae'], ['#59b36a', '#d84f4f', '#f2f2f2', '#4d9de0']][b.g % 4][j % 4];
        if (b.g === 1) { p(i, base - 6, 4, 6, col); p(i, base - 6, 4, 1, '#fff'); p(i + 1, base - 8, 1, 2, '#d84f4f'); } else if (b.g === 2) { p(i + 1, base - 8, 3, 1, '#7a5a3a'); p(i, base - 7, 5, 3, col); p(i + 1, base - 4, 3, 3, zShade(col, .85)); } else if (b.g === 3) { p(i, base - 5, 4, 5, '#fff'); p(i + 1, base - 4, 2, 3, col); } else { p(i, base - 4, 4, 4, col); p(i + 1, base - 5, 2, 1, zShade(col, 1.2)); } } p(a + 1, y + 1, 1, 4, '#fff'); };
    goods(5, dx - 9); goods(dx + 19, W - dx - 24);
    if (b.x2 === 'cross') { p(W - 13, 9, 9, 9, '#fff'); p(W - 10, 10, 3, 7, '#d62828'); p(W - 12, 12, 7, 3, '#d62828'); } if (b.x2 === 'coin') { p(5, 8, 8, 8, '#f2c14e'); p(8, 9, 2, 6, '#8a5a12'); p(6, 11, 6, 1, '#8a5a12'); } if (b.x2 === 'star') { p(6, 9, 8, 8, '#1f4e8c'); p(9, 10, 2, 6, '#ffd23f'); p(7, 12, 6, 2, '#ffd23f'); } if (b.x2 === 'ac') { p(W - 13, gy - 11, 9, 6, '#e8e8ea'); p(W - 11, gy - 10, 4, 4, '#9aa3ab'); }
    outline(k); return (ZSP[key] = k); }
  function carSpr(t, col, night) { // xe nhìn ngang, đầu hướng phải
    const key = 'car' + t + col + (night ? 'n' : ''); if (ZSP[key]) return ZSP[key]; const bus = t === 'bus', W = bus ? 58 : t === 'van' ? 38 : 34, Hh = bus ? 27 : t === 'van' ? 22 : 19, k = document.createElement('canvas'); k.width = W; k.height = Hh; const x = k.getContext('2d'), p = (a, c, w, h, cl) => { x.fillStyle = cl; x.fillRect(a, c, w, h); }, D = zShade(col, .72), L = zShade(col, 1.2), GL = night ? '#ffe9a0' : '#9fd8ee';
    if (bus) { p(1, 2, W - 2, 19, col); p(2, 1, W - 4, 1, L); p(1, 17, W - 2, 4, D); p(1, 14, W - 2, 2, '#fbf3e2'); for (let i = 5; i < W - 12; i += 9) { p(i, 5, 7, 7, '#2b3a44'); p(i, 5, 7, 6, GL); p(i + 1, 6, 1, 2, '#fff'); } p(W - 7, 4, 5, 9, '#2b3a44'); p(W - 7, 4, 5, 8, GL); p(W - 2, 16, 1, 3, '#ffe27a'); p(1, 16, 1, 3, '#d62828'); [10, W - 14].forEach(a => { p(a, 19, 8, 7, '#1d1a1a'); p(a + 2, 21, 4, 3, '#9aa3ab'); }); }
    else if (t === 'van') { p(1, 3, 25, 14, col); p(2, 2, 23, 1, L); p(26, 7, 11, 10, col); p(26, 6, 7, 1, L); p(27, 8, 7, 5, GL); p(1, 14, W - 2, 3, D); p(5, 6, 14, 5, '#fff'); p(7, 7, 10, 3, D); p(W - 2, 12, 1, 2, '#ffe27a'); [6, 26].forEach(a => { p(a, 15, 7, 6, '#1d1a1a'); p(a + 2, 17, 3, 2, '#9aa3ab'); }); }
    else { p(1, 8, W - 2, 7, col); p(8, 2, 16, 6, col); p(7, 3, 18, 5, col); p(9, 1, 14, 1, L); p(9, 3, 6, 5, GL); p(17, 3, 6, 5, GL); p(10, 4, 1, 2, '#fff'); p(18, 4, 1, 2, '#fff'); p(1, 12, W - 2, 3, D); p(W - 3, 9, 2, 2, '#ffe27a'); p(1, 9, 2, 2, '#d62828'); if (t === 'taxi') { p(13, 0, 7, 2, '#fff'); p(1, 10, W - 2, 1, '#fbf3e2'); } [5, W - 13].forEach(a => { p(a, 12, 8, 6, '#1d1a1a'); p(a + 2, 14, 4, 2, '#9aa3ab'); }); }
    outline(k); return (ZSP[key] = k); }
  function bikeSpr() { if (ZSP.bike) return ZSP.bike; const k = document.createElement('canvas'); k.width = 22; k.height = 15; const x = k.getContext('2d'), p = (a, c, w, h, cl) => { x.fillStyle = cl; x.fillRect(a, c, w, h); }, ring = (cx, cy) => { for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; p(Math.round(cx + Math.cos(a) * 4), Math.round(cy + Math.sin(a) * 4), 1, 1, '#20262b'); } p(cx, cy, 1, 1, '#9aa3ab'); }; ring(5, 10); ring(16, 10); const O = '#ffb01f'; for (let i = 0; i < 6; i++) { p(5 + i, 10 - i, 1, 1, O); p(10 + Math.round(i * .4), 10 - i, 1, 1, O); p(12 + Math.round(i * .7), 5 + i, 1, 1, O); } p(8, 5, 6, 1, O); p(5, 10, 6, 1, O); p(7, 3, 4, 1, '#20262b'); p(9, 4, 1, 1, '#20262b'); p(12, 2, 1, 4, '#6b737a'); p(12, 2, 4, 1, '#20262b'); return (ZSP.bike = k); }
  const ZNPC = { // dân trấn: tên, vai, nơi làm; v = giọng
    hong: { n: '小红', py: 'Xiǎo Hóng', vi: 'Tiểu Hồng · phục vụ quán ăn', at: 'fan', v: 'mei' }, lin: { n: '小林', py: 'Xiǎo Lín', vi: 'Tiểu Lâm · quán trà sữa', at: 'nai', v: 'li' }, sun: { n: '孙大爷', py: 'Sūn dàye', vi: 'Ông Tôn · sạp hoa quả', at: 'guo', v: 'wang' },
    zhao: { n: '赵师傅', py: 'Zhào shīfu', vi: 'Bác Triệu · tài xế taxi', at: 'taxi', v: 'zhang' }, fang: { n: '小方', py: 'Xiǎo Fāng', vi: 'Tiểu Phương · lễ tân khách sạn', at: 'bin', v: 'd' }, yu: { n: '小雨', py: 'Xiǎo Yǔ', vi: 'Tiểu Vũ · cửa hàng quần áo', at: 'yi', v: 'mei' },
    tang: { n: '唐医生', py: 'Táng yīshēng', vi: 'Bác sĩ Đường · phòng khám', at: 'zhen', v: 'zhou' }, gao: { n: '高警官', py: 'Gāo jǐngguān', vi: 'Anh Cao · công an', at: 'pai', v: 'you' }, ma: { n: '小马', py: 'Xiǎo Mǎ', vi: 'Tiểu Mã · trạm chuyển phát', at: 'kuai', v: 'me' },
    tong: { n: '童师傅', py: 'Tóng shīfu', vi: 'Bác Đồng · thợ cắt tóc', at: 'fa', v: 'he' }, bai: { n: '小白', py: 'Xiǎo Bái', vi: 'Tiểu Bạch · nhân viên ngân hàng', at: 'yin', v: 'li' }, liuj: { n: '刘姐', py: 'Liú jiě', vi: 'Chị Lưu · thu ngân siêu thị', at: 'chao', v: 'liu' },
    ding: { n: '老丁', py: 'Lǎo Dīng', vi: 'Lão Đinh · bán vé ở bến xe', at: 'che', v: 'chen' }, dam: { n: '大明', py: 'Dàmíng', vi: 'Đại Minh · sinh viên', at: 'park', v: 'you' }, wayi: { n: '王阿姨', py: 'Wáng āyí', vi: 'Dì Vương · đội nhảy quảng trường', at: 'dance', v: 'pang' }
  };
  // tình huống: ['n', câu người trấn] · ['c', việc cần nói, [[chữ, pinyin, nghĩa, 1 ổn / 0 hỏng, câu đáp hoặc lý do hỏng]]]
  const ZSC = [
    { k: 'fan', who: 'hong', t: ['点菜', 'diǎn cài', 'Gọi món ở quán ăn'], kw: [['菜单', 'càidān', 'thực đơn'], ['好吃', 'hǎochī', 'ngon'], ['辣', 'là', 'cay'], ['买单', 'mǎidān', 'tính tiền'], ['扫码', 'sǎo mǎ', 'quét mã']], L: [
      ['n', '欢迎光临！您几位？', 'huānyíng guānglín! nín jǐ wèi?', 'Xin mời vào! Mình đi mấy người ạ?'],
      ['c', 'Bạn đi một mình', [['就我一个人。', 'jiù wǒ yí gè rén', 'Có mình tôi thôi.', 1], ['一位。', 'yí wèi', 'Một người.', 1], ['我一岁。', 'wǒ yí suì', 'Tôi một tuổi.', 0, '岁 suì là tuổi. Đếm khách thì nói 位 wèi hoặc 个人 gè rén.']]],
      ['n', '好的，这边坐。您想吃什么？', 'hǎo de, zhèbiān zuò. nín xiǎng chī shénme?', 'Vâng, mời ngồi bên này. Mình muốn ăn gì ạ?'],
      ['c', 'Hỏi món ngon hoặc xin thực đơn', [['你们这儿什么菜好吃？', 'nǐmen zhèr shénme cài hǎochī?', 'Quán mình món nào ngon?', 1, ['很多人喜欢宫保鸡丁。', 'hěn duō rén xǐhuan gōngbǎo jīdīng', 'Nhiều người thích gà Cung Bảo.']], ['我看看菜单。', 'wǒ kànkan càidān', 'Cho tôi xem thực đơn.', 1, ['好，给您。', 'hǎo, gěi nín', 'Vâng, đây ạ.']], ['我不吃你。', 'wǒ bù chī nǐ', 'Tôi không ăn bạn.', 0, 'Quên mất tên món rồi! Hỏi 什么菜 shénme cài (món gì) nhé.']]],
      ['n', '那来一份宫保鸡丁？', 'nà lái yí fèn gōngbǎo jīdīng?', 'Vậy cho một phần gà Cung Bảo nhé?'],
      ['c', 'Đồng ý, dặn thêm một chút', [['好，不要太辣。', 'hǎo, bú yào tài là', 'Được, đừng cay quá.', 1, ['没问题，少放辣椒。', 'méi wèntí, shǎo fàng làjiāo', 'Được ạ, cho ít ớt.']], ['行，再来一碗米饭。', 'xíng, zài lái yì wǎn mǐfàn', 'Được, thêm bát cơm nữa.', 1, ['好嘞！', 'hǎo lei!', 'Có ngay!']], ['我是宫保鸡丁。', 'wǒ shì gōngbǎo jīdīng', 'Tôi là gà Cung Bảo.', 0, '是 shì nghĩa là "là". Gọi món thì dùng 来 lái hoặc 要 yào.']]],
      ['n', '菜来了，请慢用！', 'cài lái le, qǐng màn yòng!', 'Món ra rồi, mời dùng bữa!'],
      ['c', 'Ăn xong, gọi tính tiền', [['服务员，买单！', 'fúwùyuán, mǎidān!', 'Em ơi, tính tiền!', 1], ['你好，一共多少钱？', 'nǐ hǎo, yígòng duōshao qián?', 'Chào bạn, tổng cộng bao nhiêu?', 1], ['我走了，再见！', 'wǒ zǒu le, zàijiàn!', 'Tôi đi đây, tạm biệt!', 0, 'Khoan, chưa trả tiền mà! Gọi 买单 mǎidān đã.']]],
      ['n', '一共三十八块。扫码还是现金？', 'yígòng sānshíbā kuài. sǎo mǎ háishi xiànjīn?', 'Tổng 38 tệ. Quét mã hay tiền mặt ạ?'],
      ['c', 'Chọn cách trả tiền', [['我扫码。', 'wǒ sǎo mǎ', 'Tôi quét mã.', 1], ['现金可以吗？', 'xiànjīn kěyǐ ma?', 'Tiền mặt được không?', 1, ['当然可以。', 'dāngrán kěyǐ', 'Tất nhiên là được.']], ['太贵了，我不吃了。', 'tài guì le, wǒ bù chī le', 'Đắt quá, tôi không ăn nữa.', 0, 'Ăn xong rồi thì phải trả tiền thôi!']]],
      ['n', '好了，谢谢！您慢走！', 'hǎo le, xièxie! nín màn zǒu!', 'Xong rồi, cảm ơn! Mình đi cẩn thận nhé!']] },
    { k: 'nai', who: 'lin', t: ['点奶茶', 'diǎn nǎichá', 'Gọi trà sữa'], kw: [['奶茶', 'nǎichá', 'trà sữa'], ['大杯', 'dà bēi', 'cốc lớn'], ['半糖', 'bàn táng', 'nửa đường'], ['少冰', 'shǎo bīng', 'ít đá'], ['打包', 'dǎbāo', 'gói mang về']], L: [
      ['n', '你好，喝点儿什么？', 'nǐ hǎo, hē diǎnr shénme?', 'Chào bạn, uống gì nào?'],
      ['c', 'Gọi một cốc trà sữa', [['我要一杯珍珠奶茶。', 'wǒ yào yì bēi zhēnzhū nǎichá', 'Cho tôi một cốc trà sữa trân châu.', 1], ['有什么好喝的？', 'yǒu shénme hǎohē de?', 'Có gì ngon không?', 1, ['珍珠奶茶最好喝，来一杯吧。', 'zhēnzhū nǎichá zuì hǎohē, lái yì bēi ba', 'Trà sữa trân châu ngon nhất, làm một cốc nhé.']], ['我要一个人。', 'wǒ yào yí gè rén', 'Tôi cần một người.', 0, 'Ở đây bán trà thôi! Cốc nước đếm bằng 杯 bēi.']]],
      ['n', '大杯还是中杯？', 'dà bēi háishi zhōng bēi?', 'Cốc lớn hay cốc vừa?'],
      ['c', 'Chọn cỡ cốc', [['大杯，谢谢。', 'dà bēi, xièxie', 'Cốc lớn, cảm ơn.', 1], ['中杯就行。', 'zhōng bēi jiù xíng', 'Cốc vừa là được.', 1], ['是。', 'shì', 'Vâng.', 0, 'Câu hỏi "A 还是 háishi B" là chọn một trong hai, không trả lời 是 shì.']]],
      ['n', '要几分糖？', 'yào jǐ fēn táng?', 'Mấy phần đường?'],
      ['c', 'Chọn độ ngọt', [['半糖。', 'bàn táng', 'Nửa đường.', 1], ['不加糖。', 'bù jiā táng', 'Không đường.', 1], ['五点。', 'wǔ diǎn', 'Năm giờ.', 0, '点 diǎn ở đây là giờ. Độ ngọt nói 半糖 bàn táng, 少糖 shǎo táng.']]],
      ['n', '加冰吗？', 'jiā bīng ma?', 'Có cho đá không?'],
      ['c', 'Nói về đá', [['少冰。', 'shǎo bīng', 'Ít đá.', 1], ['不要冰，要热的。', 'bú yào bīng, yào rè de', 'Không đá, lấy loại nóng.', 1], ['我很冷。', 'wǒ hěn lěng', 'Tôi rất lạnh.', 0, 'Câu này nói về bạn, chưa nói về cốc trà. Muốn nóng thì nói 要热的 yào rè de.']]],
      ['n', '好的，十五块，请稍等。', 'hǎo de, shíwǔ kuài, qǐng shāo děng', 'Được, 15 tệ, chờ chút nhé.'],
      ['c', 'Nhờ gói mang đi, hoặc cảm ơn', [['可以打包吗？', 'kěyǐ dǎbāo ma?', 'Gói mang về được không?', 1, ['可以，给你一个袋子。', 'kěyǐ, gěi nǐ yí gè dàizi', 'Được, cho bạn cái túi.']], ['谢谢，辛苦了！', 'xièxie, xīnkǔ le!', 'Cảm ơn, vất vả rồi!', 1], ['对不起。', 'duìbuqǐ', 'Xin lỗi.', 0, 'Có lỗi gì đâu mà xin lỗi! Cảm ơn là 谢谢 xièxie.']]],
      ['n', '你的奶茶好了，拿好！', 'nǐ de nǎichá hǎo le, ná hǎo!', 'Trà sữa của bạn xong rồi, cầm chắc nhé!']] },
    { k: 'guo', who: 'sun', t: ['讲价', 'jiǎngjià', 'Mua hoa quả, mặc cả'], kw: [['怎么卖', 'zěnme mài', 'bán thế nào'], ['便宜', 'piányi', 'rẻ'], ['新鲜', 'xīnxiān', 'tươi'], ['香蕉', 'xiāngjiāo', 'chuối'], ['斤', 'jīn', 'cân ta (nửa ký)']], L: [
      ['n', '来，看看，苹果又大又甜！', 'lái, kànkan, píngguǒ yòu dà yòu tián!', 'Nào, xem đi, táo vừa to vừa ngọt!'],
      ['c', 'Hỏi giá táo', [['苹果怎么卖？', 'píngguǒ zěnme mài?', 'Táo bán thế nào?', 1], ['苹果多少钱一斤？', 'píngguǒ duōshao qián yì jīn?', 'Táo bao nhiêu một cân?', 1], ['苹果卖我吗？', 'píngguǒ mài wǒ ma?', 'Quả táo bán tôi à?', 0, 'Nghe như quả táo đang bán bạn! Hỏi giá: 怎么卖 zěnme mài.']]],
      ['n', '八块一斤。', 'bā kuài yì jīn', 'Tám tệ một cân.'],
      ['c', 'Mặc cả', [['太贵了，便宜点儿吧。', 'tài guì le, piányi diǎnr ba', 'Đắt quá, rẻ chút đi.', 1], ['六块行不行？', 'liù kuài xíng bu xíng?', 'Sáu tệ được không?', 1], ['你太便宜了。', 'nǐ tài piányi le', 'Ông rẻ tiền quá.', 0, 'Ôi, câu này chê NGƯỜI rẻ tiền! Nói 便宜点儿吧 piányi diǎnr ba thôi.']]],
      ['n', '好吧，算你七块。要几斤？', 'hǎo ba, suàn nǐ qī kuài. yào jǐ jīn?', 'Thôi được, tính cháu bảy tệ. Lấy mấy cân?'],
      ['c', 'Nói số lượng', [['来两斤。', 'lái liǎng jīn', 'Lấy hai cân.', 1], ['先来一斤尝尝。', 'xiān lái yì jīn chángchang', 'Lấy một cân ăn thử đã.', 1], ['我要两点。', 'wǒ yào liǎng diǎn', 'Tôi muốn hai giờ.', 0, 'Hai cân là 两斤 liǎng jīn; 两点 liǎng diǎn là hai giờ.']]],
      ['n', '还要别的吗？', 'hái yào biéde ma?', 'Lấy gì nữa không?'],
      ['c', 'Thôi, hoặc mua thêm', [['不要了，就这些。', 'bú yào le, jiù zhèxiē', 'Thôi, từng này thôi.', 1], ['再来几根香蕉。', 'zài lái jǐ gēn xiāngjiāo', 'Thêm mấy quả chuối.', 1, ['好，香蕉很新鲜。', 'hǎo, xiāngjiāo hěn xīnxiān', 'Được, chuối tươi lắm.']], ['我是别的。', 'wǒ shì biéde', 'Tôi là cái khác.', 0, 'Không mua nữa thì nói 不要了 bú yào le.']]],
      ['n', '拿好！下次再来啊！', 'ná hǎo! xià cì zài lái a!', 'Cầm nhé! Lần sau lại đến!']] },
    { k: 'taxi', who: 'zhao', t: ['打车', 'dǎchē', 'Đi taxi'], kw: [['师傅', 'shīfu', 'bác tài, thợ'], ['机场', 'jīchǎng', 'sân bay'], ['堵车', 'dǔchē', 'tắc đường'], ['路边', 'lùbiān', 'ven đường'], ['安全带', 'ānquándài', 'dây an toàn']], L: [
      ['n', '你好，去哪儿？', 'nǐ hǎo, qù nǎr?', 'Chào bạn, đi đâu?'],
      ['c', 'Nói nơi muốn đến', [['师傅，去火车站。', 'shīfu, qù huǒchēzhàn', 'Bác tài, cho đến ga tàu.', 1], ['麻烦去机场。', 'máfan qù jīchǎng', 'Phiền bác cho ra sân bay.', 1], ['我去了。', 'wǒ qù le', 'Tôi đi rồi.', 0, 'Phải nói nơi đến: 去 qù + địa điểm.']]],
      ['n', '好嘞，系好安全带。', 'hǎo lei, jì hǎo ānquándài', 'Rồi, thắt dây an toàn vào nhé.'],
      ['c', 'Hỏi mất bao lâu, hoặc nói đang vội', [['大概要多长时间？', 'dàgài yào duō cháng shíjiān?', 'Mất khoảng bao lâu?', 1, ['不堵车的话，二十分钟。', 'bù dǔchē de huà, èrshí fēnzhōng', 'Không tắc đường thì 20 phút.']], ['能快一点儿吗？我赶时间。', 'néng kuài yìdiǎnr ma? wǒ gǎn shíjiān', 'Nhanh chút được không? Tôi đang vội.', 1, ['好，我尽量。', 'hǎo, wǒ jǐnliàng', 'Được, tôi cố.']], ['安全带很好吃。', 'ānquándài hěn hǎochī', 'Dây an toàn ngon lắm.', 0, 'Đừng ăn dây an toàn nhé! Hỏi thời gian: 多长时间 duō cháng shíjiān.']]],
      ['n', '你是哪国人？中文说得不错！', 'nǐ shì nǎ guó rén? Zhōngwén shuō de búcuò!', 'Bạn là người nước nào? Nói tiếng Trung khá đấy!'],
      ['c', 'Đáp lại lời khen', [['哪里哪里，我是越南人。', 'nǎlǐ nǎlǐ, wǒ shì Yuènán rén', 'Đâu có đâu có, tôi là người Việt Nam.', 1], ['谢谢，我还在学。', 'xièxie, wǒ hái zài xué', 'Cảm ơn, tôi vẫn đang học.', 1], ['我是中文。', 'wǒ shì Zhōngwén', 'Tôi là tiếng Trung.', 0, 'Quốc tịch: 我是越南人 wǒ shì Yuènán rén.']]],
      ['n', '前面就到了，停哪儿？', 'qiánmiàn jiù dào le, tíng nǎr?', 'Phía trước là đến rồi, dừng ở đâu?'],
      ['c', 'Bảo dừng xe', [['停路边就行。', 'tíng lùbiān jiù xíng', 'Dừng ven đường là được.', 1], ['在前面停一下。', 'zài qiánmiàn tíng yíxià', 'Dừng ở phía trước một chút.', 1], ['别停！', 'bié tíng!', 'Đừng dừng!', 0, 'Thế thì đi mãi không về mất! Bảo dừng: 停一下 tíng yíxià.']]],
      ['n', '二十六块。拿好东西，慢走！', 'èrshíliù kuài. ná hǎo dōngxi, màn zǒu!', '26 tệ. Nhớ cầm đồ, đi cẩn thận!']] },
    { k: 'bin', who: 'fang', t: ['住宾馆', 'zhù bīnguǎn', 'Nhận phòng khách sạn'], kw: [['预订', 'yùdìng', 'đặt trước'], ['护照', 'hùzhào', 'hộ chiếu'], ['房卡', 'fángkǎ', 'thẻ phòng'], ['密码', 'mìmǎ', 'mật khẩu'], ['早餐', 'zǎocān', 'bữa sáng']], L: [
      ['n', '您好，有预订吗？', 'nín hǎo, yǒu yùdìng ma?', 'Chào anh chị, mình có đặt trước không ạ?'],
      ['c', 'Có hoặc chưa đặt', [['有，我叫阮明。', 'yǒu, wǒ jiào Ruǎn Míng', 'Có, tôi tên Nguyễn Minh.', 1], ['没有，还有房间吗？', 'méiyǒu, hái yǒu fángjiān ma?', 'Chưa, còn phòng không?', 1, ['有，还有一间。', 'yǒu, hái yǒu yì jiān', 'Có, còn một phòng.']], ['我有两个孩子。', 'wǒ yǒu liǎng gè háizi', 'Tôi có hai con.', 0, 'Lễ tân hỏi 预订 yùdìng: đã đặt phòng trước chưa.']]],
      ['n', '您住几天？', 'nín zhù jǐ tiān?', 'Mình ở mấy ngày ạ?'],
      ['c', 'Nói số đêm', [['住两个晚上。', 'zhù liǎng gè wǎnshang', 'Ở hai đêm.', 1], ['就一天。', 'jiù yì tiān', 'Một ngày thôi.', 1], ['今天星期二。', 'jīntiān xīngqī\'èr', 'Hôm nay thứ Ba.', 0, 'Hỏi MẤY ngày 几天 jǐ tiān, không phải thứ mấy.']]],
      ['n', '请给我看一下护照。', 'qǐng gěi wǒ kàn yíxià hùzhào', 'Cho tôi xem hộ chiếu ạ.'],
      ['c', 'Đưa giấy tờ', [['给你。', 'gěi nǐ', 'Đây ạ.', 1], ['稍等，我找一下。', 'shāo děng, wǒ zhǎo yíxià', 'Chờ chút, để tôi tìm.', 1, ['不着急，慢慢找。', 'bù zháojí, mànmàn zhǎo', 'Không vội, cứ từ từ tìm ạ.']], ['我不认识护照。', 'wǒ bú rènshi hùzhào', 'Tôi không quen hộ chiếu.', 0, '护照 hùzhào là hộ chiếu, đưa ra là được: 给你 gěi nǐ.']]],
      ['n', '房间在三楼，这是房卡。', 'fángjiān zài sān lóu, zhè shì fángkǎ', 'Phòng ở tầng ba, đây là thẻ phòng.'],
      ['c', 'Hỏi mật khẩu mạng hoặc giờ ăn sáng', [['无线网密码是多少？', 'wúxiànwǎng mìmǎ shì duōshao?', 'Mật khẩu wifi là gì?', 1, ['八个八。', 'bā gè bā', 'Tám số tám.']], ['早餐几点开始？', 'zǎocān jǐ diǎn kāishǐ?', 'Bữa sáng bắt đầu lúc mấy giờ?', 1, ['七点到九点，在一楼。', 'qī diǎn dào jiǔ diǎn, zài yī lóu', '7 đến 9 giờ, ở tầng một.']], ['三楼很好吃。', 'sān lóu hěn hǎochī', 'Tầng ba rất ngon.', 0, '楼 lóu là tầng nhà, không ăn được đâu!']]],
      ['n', '祝您住得开心！', 'zhù nín zhù de kāixīn!', 'Chúc mình ở vui vẻ!']] },
    { k: 'yi', who: 'yu', t: ['买衣服', 'mǎi yīfu', 'Mua quần áo'], kw: [['试试', 'shìshi', 'thử xem'], ['合适', 'héshì', 'vừa, hợp'], ['打折', 'dǎzhé', 'giảm giá'], ['大号', 'dà hào', 'cỡ lớn'], ['有点儿', 'yǒudiǎnr', 'hơi (chê)']], L: [
      ['n', '随便看看，可以试穿。', 'suíbiàn kànkan, kěyǐ shì chuān', 'Cứ xem thoải mái, thử được nhé.'],
      ['c', 'Xin mặc thử hoặc hỏi cỡ', [['我想试试这件。', 'wǒ xiǎng shìshi zhè jiàn', 'Tôi muốn thử chiếc này.', 1, ['好，试衣间在那边。', 'hǎo, shìyījiān zài nàbiān', 'Vâng, phòng thử ở đằng kia.']], ['这件有大一点儿的吗？', 'zhè jiàn yǒu dà yìdiǎnr de ma?', 'Chiếc này có cỡ to hơn không?', 1, ['有，我给你拿。', 'yǒu, wǒ gěi nǐ ná', 'Có, để tôi lấy cho.']], ['我很随便。', 'wǒ hěn suíbiàn', 'Tôi dễ dãi lắm.', 0, '随便看看 là cứ xem thoải mái. Còn 我很随便 nghe rất dễ hiểu lầm!']]],
      ['n', '怎么样，合适吗？', 'zěnmeyàng, héshì ma?', 'Thế nào, có vừa không?'],
      ['c', 'Nhận xét', [['有点儿小。', 'yǒudiǎnr xiǎo', 'Hơi chật.', 1, ['我给你换大号的。', 'wǒ gěi nǐ huàn dà hào de', 'Để tôi đổi cỡ lớn cho.']], ['很合适，我很喜欢。', 'hěn héshì, wǒ hěn xǐhuan', 'Rất vừa, tôi rất thích.', 1], ['一点儿小。', 'yìdiǎnr xiǎo', '(nói sai ngữ pháp)', 0, 'Chê thì đặt 有点儿 yǒudiǎnr TRƯỚC tính từ: 有点儿小. Người Việt hay nhầm chỗ này.']]],
      ['n', '这件两百块。', 'zhè jiàn liǎng bǎi kuài', 'Chiếc này 200 tệ.'],
      ['c', 'Hỏi giảm giá, hoặc từ chối khéo', [['能打折吗？', 'néng dǎzhé ma?', 'Giảm giá được không?', 1, ['今天打八折，一百六。', 'jīntiān dǎ bā zhé, yìbǎi liù', 'Hôm nay giảm 20%, còn 160.']], ['我再看看。', 'wǒ zài kànkan', 'Tôi xem thêm đã.', 1, ['没关系，慢慢看。', 'méi guānxi, mànmàn kàn', 'Không sao, cứ từ từ xem.']], ['两百太少了。', 'liǎng bǎi tài shǎo le', '200 ít quá.', 0, 'Đừng tự trả giá lên chứ! 太贵了 tài guì le mới là đắt quá.']]],
      ['n', '要包起来吗？', 'yào bāo qǐlái ma?', 'Gói lại cho mình nhé?'],
      ['c', 'Mua hoặc thôi', [['好，我要了。', 'hǎo, wǒ yào le', 'Được, tôi lấy.', 1], ['不用了，谢谢。', 'búyòng le, xièxie', 'Thôi không cần, cảm ơn.', 1], ['包我。', 'bāo wǒ', 'Gói tôi lại.', 0, 'Người ta gói áo chứ không gói bạn! Mua: 我要了 wǒ yào le.']]],
      ['n', '谢谢，欢迎下次再来！', 'xièxie, huānyíng xià cì zài lái!', 'Cảm ơn, lần sau lại ghé nhé!']] },
    { k: 'zhen', who: 'tang', t: ['看病', 'kànbìng', 'Đi khám bệnh'], kw: [['头疼', 'tóuténg', 'đau đầu'], ['发烧', 'fāshāo', 'sốt'], ['肚子', 'dùzi', 'bụng'], ['感冒', 'gǎnmào', 'cảm cúm'], ['舒服', 'shūfu', 'dễ chịu']], L: [
      ['n', '你哪儿不舒服？', 'nǐ nǎr bù shūfu?', 'Bạn khó chịu ở đâu?'],
      ['c', 'Nói chỗ đau', [['我头疼，还有点儿发烧。', 'wǒ tóuténg, hái yǒudiǎnr fāshāo', 'Tôi đau đầu, còn hơi sốt.', 1], ['我肚子疼。', 'wǒ dùzi téng', 'Tôi đau bụng.', 1], ['椅子不舒服。', 'yǐzi bù shūfu', 'Cái ghế khó chịu.', 0, 'Bác sĩ hỏi người, không hỏi ghế! Mẫu: 我 + chỗ đau + 疼 téng.']]],
      ['n', '什么时候开始的？', 'shénme shíhou kāishǐ de?', 'Bắt đầu từ khi nào?'],
      ['c', 'Nói thời gian', [['昨天晚上。', 'zuótiān wǎnshang', 'Tối hôm qua.', 1], ['已经两天了。', 'yǐjīng liǎng tiān le', 'Đã hai ngày rồi.', 1], ['明天。', 'míngtiān', 'Ngày mai.', 0, 'Chưa đến ngày mai mà đã ốm sao? Quá khứ là 昨天 zuótiān.']]],
      ['n', '吃过什么药吗？', 'chīguo shénme yào ma?', 'Đã uống thuốc gì chưa?'],
      ['c', 'Trả lời', [['没吃过。', 'méi chīguo', 'Chưa uống.', 1], ['吃过感冒药。', 'chīguo gǎnmào yào', 'Uống thuốc cảm rồi.', 1], ['我爱吃药。', 'wǒ ài chī yào', 'Tôi thích uống thuốc.', 0, '过 guo hỏi đã từng chưa. Trả lời 吃过 chīguo hoặc 没吃过 méi chīguo.']]],
      ['n', '没什么大问题，多喝水，多休息。', 'méi shénme dà wèntí, duō hē shuǐ, duō xiūxi', 'Không có gì nghiêm trọng, uống nhiều nước, nghỉ nhiều vào.'],
      ['c', 'Hỏi cách uống thuốc, hoặc cảm ơn', [['这个药怎么吃？', 'zhège yào zěnme chī?', 'Thuốc này uống thế nào?', 1, ['一天三次，饭后吃。', 'yì tiān sān cì, fàn hòu chī', 'Ngày ba lần, uống sau ăn.']], ['知道了，谢谢医生。', 'zhīdào le, xièxie yīshēng', 'Tôi biết rồi, cảm ơn bác sĩ.', 1], ['我不喝水。', 'wǒ bù hē shuǐ', 'Tôi không uống nước.', 0, 'Nghe lời bác sĩ nào! 知道了 zhīdào le = tôi biết rồi.']]],
      ['n', '过两天就好了。', 'guò liǎng tiān jiù hǎo le', 'Vài hôm là khỏi thôi.']] },
    { k: 'pai', who: 'gao', t: ['问路', 'wèn lù', 'Lạc đường, hỏi đường'], kw: [['迷路', 'mílù', 'lạc đường'], ['一直走', 'yìzhí zǒu', 'đi thẳng'], ['右拐', 'yòu guǎi', 'rẽ phải'], ['左拐', 'zuǒ guǎi', 'rẽ trái'], ['旁边', 'pángbiān', 'bên cạnh']], L: [
      ['n', '你好，需要帮忙吗？', 'nǐ hǎo, xūyào bāngmáng ma?', 'Chào bạn, cần giúp không?'],
      ['c', 'Nói bạn bị lạc', [['不好意思，我迷路了。', 'bù hǎoyìsi, wǒ mílù le', 'Xin lỗi, tôi bị lạc đường.', 1], ['你好，我想问一下路。', 'nǐ hǎo, wǒ xiǎng wèn yíxià lù', 'Chào anh, tôi muốn hỏi đường.', 1], ['我是路。', 'wǒ shì lù', 'Tôi là con đường.', 0, 'Hỏi đường là 问路 wèn lù.']]],
      ['n', '别着急，慢慢说。你要去哪儿？', 'bié zháojí, mànmàn shuō. nǐ yào qù nǎr?', 'Đừng cuống, cứ từ từ nói. Bạn muốn đi đâu?'],
      ['c', 'Hỏi đường đến ngân hàng', [['去银行怎么走？', 'qù yínháng zěnme zǒu?', 'Đi đến ngân hàng thế nào?', 1], ['银行离这儿远吗？', 'yínháng lí zhèr yuǎn ma?', 'Ngân hàng cách đây xa không?', 1, ['不远，走路五分钟。', 'bù yuǎn, zǒulù wǔ fēnzhōng', 'Không xa, đi bộ năm phút.']], ['银行走吗？', 'yínháng zǒu ma?', 'Ngân hàng có đi không?', 0, 'Ngân hàng không tự đi được! Mẫu: 去…怎么走 qù … zěnme zǒu.']]],
      ['n', '一直走，到红绿灯往右拐。', 'yìzhí zǒu, dào hónglǜdēng wǎng yòu guǎi', 'Đi thẳng, đến đèn xanh đèn đỏ thì rẽ phải.'],
      ['c', 'Nhắc lại cho chắc, hoặc xin nói lại', [['一直走，然后往右拐，对吗？', 'yìzhí zǒu, ránhòu wǎng yòu guǎi, duì ma?', 'Đi thẳng rồi rẽ phải, đúng không?', 1], ['请再说一遍，好吗？', 'qǐng zài shuō yí biàn, hǎo ma?', 'Nói lại lần nữa được không?', 1, ['好，一直走，红绿灯往右拐。', 'hǎo, yìzhí zǒu, hónglǜdēng wǎng yòu guǎi', 'Được, đi thẳng, đèn đỏ rẽ phải.']], ['往左拐，谢谢！', 'wǎng zuǒ guǎi, xièxie!', 'Rẽ trái, cảm ơn!', 0, 'Ngược rồi! 右 yòu là phải, 左 zuǒ là trái.']]],
      ['n', '对，就在超市旁边。', 'duì, jiù zài chāoshì pángbiān', 'Đúng, ngay cạnh siêu thị.'],
      ['c', 'Cảm ơn', [['明白了，太谢谢您了！', 'míngbai le, tài xièxie nín le!', 'Tôi hiểu rồi, cảm ơn anh nhiều!', 1], ['麻烦您了！', 'máfan nín le!', 'Phiền anh quá!', 1], ['没关系。', 'méi guānxi', 'Không sao.', 0, '没关系 méi guānxi để đáp lại lời XIN LỖI, không phải để cảm ơn.']]],
      ['n', '不客气，路上小心。', 'bú kèqi, lùshang xiǎoxīn', 'Không có gì, đi đường cẩn thận.']] },
    { k: 'kuai', who: 'ma', t: ['取快递', 'qǔ kuàidì', 'Nhận bưu phẩm'], kw: [['快递', 'kuàidì', 'chuyển phát'], ['尾号', 'wěihào', 'số đuôi'], ['签字', 'qiānzì', 'ký tên'], ['包裹', 'bāoguǒ', 'bưu kiện'], ['借', 'jiè', 'mượn']], L: [
      ['n', '你好，取快递吗？', 'nǐ hǎo, qǔ kuàidì ma?', 'Chào bạn, lấy bưu phẩm à?'],
      ['c', 'Nói mục đích', [['对，我来取快递。', 'duì, wǒ lái qǔ kuàidì', 'Đúng, tôi đến lấy bưu phẩm.', 1], ['是，我有一个包裹。', 'shì, wǒ yǒu yí gè bāoguǒ', 'Vâng, tôi có một bưu kiện.', 1], ['我是快递。', 'wǒ shì kuàidì', 'Tôi là bưu phẩm.', 0, 'Bạn là người mà! Lấy hàng: 取快递 qǔ kuàidì.']]],
      ['n', '手机尾号多少？', 'shǒujī wěihào duōshao?', 'Mấy số cuối điện thoại là gì?'],
      ['c', 'Đọc bốn số cuối', [['尾号六八二五。', 'wěihào liù bā èr wǔ', 'Số cuối là 6825.', 1], ['等一下，我看看手机。', 'děng yíxià, wǒ kànkan shǒujī', 'Đợi chút, tôi xem điện thoại.', 1, ['好，不急。', 'hǎo, bù jí', 'Ừ, không vội.']], ['我的手机很大。', 'wǒ de shǒujī hěn dà', 'Điện thoại tôi to lắm.', 0, '尾号 wěihào là mấy số CUỐI, đọc từng số một.']]],
      ['n', '找到了，是这个吗？', 'zhǎodào le, shì zhège ma?', 'Tìm thấy rồi, cái này phải không?'],
      ['c', 'Xác nhận', [['对，就是这个。', 'duì, jiù shì zhège', 'Đúng, chính là cái này.', 1], ['不是，我的是小的。', 'bú shì, wǒ de shì xiǎo de', 'Không, của tôi là cái nhỏ.', 1, ['哦，是这个吧？给你。', 'ò, shì zhège ba? gěi nǐ', 'À, cái này nhỉ? Đây.']], ['你找我。', 'nǐ zhǎo wǒ', 'Bạn tìm tôi.', 0, 'Đang hỏi gói hàng. Đúng: 就是这个 jiù shì zhège.']]],
      ['n', '在这儿签个字。', 'zài zhèr qiān gè zì', 'Ký tên vào đây nhé.'],
      ['c', 'Ký tên', [['好，签这儿吗？', 'hǎo, qiān zhèr ma?', 'Được, ký chỗ này à?', 1], ['能借我一支笔吗？', 'néng jiè wǒ yì zhī bǐ ma?', 'Cho tôi mượn cái bút được không?', 1, ['给你，用吧。', 'gěi nǐ, yòng ba', 'Đây, dùng đi.']], ['我没有字。', 'wǒ méiyǒu zì', 'Tôi không có chữ.', 0, 'Thiếu bút thì mượn: 借我一支笔 jiè wǒ yì zhī bǐ.']]],
      ['n', '好了，慢走！', 'hǎo le, màn zǒu!', 'Xong rồi, đi nhé!']] },
    { k: 'fa', who: 'tong', t: ['剪头发', 'jiǎn tóufa', 'Cắt tóc'], kw: [['短', 'duǎn', 'ngắn'], ['洗头', 'xǐ tóu', 'gội đầu'], ['烫', 'tàng', 'nóng bỏng'], ['满意', 'mǎnyì', 'hài lòng'], ['头发', 'tóufa', 'tóc']], L: [
      ['n', '来了！想怎么剪？', 'lái le! xiǎng zěnme jiǎn?', 'Đến rồi à! Muốn cắt thế nào?'],
      ['c', 'Nói kiểu muốn cắt', [['剪短一点儿。', 'jiǎn duǎn yìdiǎnr', 'Cắt ngắn một chút.', 1], ['修一下就行。', 'xiū yíxià jiù xíng', 'Tỉa qua là được.', 1], ['剪我。', 'jiǎn wǒ', 'Cắt tôi đi.', 0, 'Nguy hiểm quá! Cắt TÓC: 剪头发 jiǎn tóufa.']]],
      ['n', '要洗头吗？', 'yào xǐ tóu ma?', 'Có gội đầu không?'],
      ['c', 'Trả lời', [['先洗一下吧。', 'xiān xǐ yíxià ba', 'Gội trước đi.', 1], ['不用洗，直接剪。', 'búyòng xǐ, zhíjiē jiǎn', 'Không cần gội, cắt luôn.', 1], ['我洗你。', 'wǒ xǐ nǐ', 'Tôi gội cho bác.', 0, 'Ai là khách vậy? 先洗一下吧 xiān xǐ yíxià ba.']]],
      ['n', '水烫不烫？', 'shuǐ tàng bu tàng?', 'Nước có nóng quá không?'],
      ['c', 'Nói cảm giác', [['刚刚好。', 'gānggāng hǎo', 'Vừa khéo.', 1], ['有点儿烫。', 'yǒudiǎnr tàng', 'Hơi nóng.', 1, ['好，我调一下。', 'hǎo, wǒ tiáo yíxià', 'Được, để tôi chỉnh lại.']], ['我不喝水。', 'wǒ bù hē shuǐ', 'Tôi không uống nước.', 0, 'Nước gội đầu thôi! 烫 tàng là nóng bỏng.']]],
      ['n', '剪好了，满意吗？', 'jiǎn hǎo le, mǎnyì ma?', 'Cắt xong rồi, hài lòng không?'],
      ['c', 'Nhận xét kiểu tóc', [['很好，我很满意。', 'hěn hǎo, wǒ hěn mǎnyì', 'Đẹp lắm, tôi rất hài lòng.', 1], ['前面再短一点儿。', 'qiánmiàn zài duǎn yìdiǎnr', 'Phía trước ngắn thêm chút nữa.', 1, ['没问题。', 'méi wèntí', 'Không vấn đề.']], ['你很短。', 'nǐ hěn duǎn', 'Bác ngắn quá.', 0, 'Ôi, đừng chê bác thợ! Nói phần tóc: 前面 qiánmiàn (phía trước).']]],
      ['n', '真好看！下次再来！', 'zhēn hǎokàn! xià cì zài lái!', 'Đẹp thật! Lần sau lại đến nhé!']] },
    { k: 'yin', who: 'bai', t: ['换钱', 'huàn qián', 'Đổi tiền ở ngân hàng'], kw: [['人民币', 'rénmínbì', 'nhân dân tệ'], ['美元', 'měiyuán', 'đô la Mỹ'], ['汇率', 'huìlǜ', 'tỷ giá'], ['意思', 'yìsi', 'ý nghĩa'], ['签名', 'qiānmíng', 'ký tên']], L: [
      ['n', '您好，请问办什么？', 'nín hǎo, qǐngwèn bàn shénme?', 'Chào anh chị, mình cần làm gì ạ?'],
      ['c', 'Nói muốn đổi tiền', [['我想换钱。', 'wǒ xiǎng huàn qián', 'Tôi muốn đổi tiền.', 1], ['我要换人民币。', 'wǒ yào huàn rénmínbì', 'Tôi cần đổi nhân dân tệ.', 1], ['给我钱！', 'gěi wǒ qián!', 'Đưa tiền đây!', 0, 'Nghe như cướp ngân hàng! Đổi tiền là 换钱 huàn qián.']]],
      ['n', '换多少？', 'huàn duōshao?', 'Đổi bao nhiêu ạ?'],
      ['c', 'Nói số tiền hoặc hỏi tỷ giá', [['两百美元。', 'liǎng bǎi měiyuán', '200 đô la.', 1], ['今天的汇率是多少？', 'jīntiān de huìlǜ shì duōshao?', 'Tỷ giá hôm nay bao nhiêu?', 1, ['一美元换七块一。', 'yì měiyuán huàn qī kuài yī', 'Một đô đổi 7,1 tệ.']], ['换你。', 'huàn nǐ', 'Đổi bạn.', 0, 'Không đổi người được đâu! Nói số + 美元 měiyuán.']]],
      ['n', '请填一下这张表。', 'qǐng tián yíxià zhè zhāng biǎo', 'Mời điền tờ đơn này.'],
      ['c', 'Hỏi chỗ chưa hiểu', [['这个字是什么意思？', 'zhège zì shì shénme yìsi?', 'Chữ này nghĩa là gì?', 1, ['是“名字”的意思。', 'shì “míngzi” de yìsi', 'Nghĩa là "tên".']], ['好，写在这儿吗？', 'hǎo, xiě zài zhèr ma?', 'Được, viết ở đây à?', 1], ['我吃饱了。', 'wǒ chībǎo le', 'Tôi ăn no rồi.', 0, '表 biǎo là tờ đơn, 饱 bǎo là no. Nghe kỹ b-iǎo và b-ǎo nhé.']]],
      ['n', '请在这儿签名。', 'qǐng zài zhèr qiānmíng', 'Mời ký tên ở đây.'],
      ['c', 'Ký tên', [['好的。', 'hǎo de', 'Vâng.', 1], ['签中文还是英文？', 'qiān Zhōngwén háishi Yīngwén?', 'Ký tiếng Trung hay tiếng Anh?', 1, ['都可以。', 'dōu kěyǐ', 'Đều được ạ.']], ['我叫签名。', 'wǒ jiào qiānmíng', 'Tôi tên là Ký Tên.', 0, '签名 qiānmíng là việc ký tên, không phải tên bạn.']]],
      ['n', '好了，请数一下。', 'hǎo le, qǐng shǔ yíxià', 'Xong rồi, mời đếm lại tiền.']] },
    { k: 'chao', who: 'liuj', t: ['结账', 'jiézhàng', 'Thanh toán ở siêu thị'], kw: [['袋子', 'dàizi', 'cái túi'], ['会员卡', 'huìyuánkǎ', 'thẻ thành viên'], ['现金', 'xiànjīn', 'tiền mặt'], ['洗手间', 'xǐshǒujiān', 'nhà vệ sinh'], ['自己', 'zìjǐ', 'tự mình']], L: [
      ['n', '你好，需要袋子吗？', 'nǐ hǎo, xūyào dàizi ma?', 'Chào bạn, cần túi không?'],
      ['c', 'Lấy túi hay không', [['要一个，谢谢。', 'yào yí gè, xièxie', 'Lấy một cái, cảm ơn.', 1], ['不用，我自己有。', 'búyòng, wǒ zìjǐ yǒu', 'Không cần, tôi có rồi.', 1], ['我是袋子。', 'wǒ shì dàizi', 'Tôi là cái túi.', 0, 'Cần thì nói 要一个 yào yí gè.']]],
      ['n', '有会员卡吗？', 'yǒu huìyuánkǎ ma?', 'Có thẻ thành viên không?'],
      ['c', 'Trả lời', [['没有。', 'méiyǒu', 'Không có.', 1], ['没有，怎么办会员？', 'méiyǒu, zěnme bàn huìyuán?', 'Chưa có, làm thẻ thế nào?', 1, ['扫这个码就行。', 'sǎo zhège mǎ jiù xíng', 'Quét mã này là được.']], ['我不会。', 'wǒ bú huì', 'Tôi không biết làm.', 0, '有 yǒu hỏi CÓ hay không: trả lời 有 yǒu / 没有 méiyǒu.']]],
      ['n', '一共四十二块五。', 'yígòng sìshí\'èr kuài wǔ', 'Tổng cộng 42 tệ rưỡi.'],
      ['c', 'Trả tiền', [['可以用手机付吗？', 'kěyǐ yòng shǒujī fù ma?', 'Trả bằng điện thoại được không?', 1, ['可以，扫这儿。', 'kěyǐ, sǎo zhèr', 'Được, quét ở đây.']], ['我付现金，给你五十。', 'wǒ fù xiànjīn, gěi nǐ wǔshí', 'Tôi trả tiền mặt, đưa bạn 50.', 1, ['找你七块五。', 'zhǎo nǐ qī kuài wǔ', 'Thối lại bạn 7 tệ rưỡi.']], ['我四十二岁。', 'wǒ sìshí\'èr suì', 'Tôi 42 tuổi.', 0, '块 kuài là tệ (tiền), 岁 suì là tuổi.']]],
      ['n', '还需要别的吗？', 'hái xūyào biéde ma?', 'Cần gì nữa không?'],
      ['c', 'Hỏi nhà vệ sinh, hoặc thôi', [['请问，洗手间在哪儿？', 'qǐngwèn, xǐshǒujiān zài nǎr?', 'Xin hỏi, nhà vệ sinh ở đâu?', 1, ['在二楼，左边。', 'zài èr lóu, zuǒbian', 'Ở tầng hai, bên trái.']], ['没有了，谢谢。', 'méiyǒu le, xièxie', 'Không, cảm ơn.', 1], ['我要买洗手间。', 'wǒ yào mǎi xǐshǒujiān', 'Tôi muốn mua nhà vệ sinh.', 0, 'Hỏi chỗ thì dùng 在哪儿 zài nǎr.']]],
      ['n', '慢走，再见！', 'màn zǒu, zàijiàn!', 'Đi cẩn thận, tạm biệt!']] },
    { k: 'che', who: 'ding', t: ['买票', 'mǎi piào', 'Mua vé tàu xe'], kw: [['票', 'piào', 'vé'], ['靠窗', 'kào chuāng', 'cạnh cửa sổ'], ['站台', 'zhàntái', 'sân ga'], ['上车', 'shàng chē', 'lên xe'], ['平安', 'píng\'ān', 'bình an']], L: [
      ['n', '你好，去哪儿的票？', 'nǐ hǎo, qù nǎr de piào?', 'Chào bạn, vé đi đâu?'],
      ['c', 'Nói nơi đến và số vé', [['一张去北京的票。', 'yì zhāng qù Běijīng de piào', 'Một vé đi Bắc Kinh.', 1], ['我要两张去上海的票。', 'wǒ yào liǎng zhāng qù Shànghǎi de piào', 'Cho tôi hai vé đi Thượng Hải.', 1], ['我是北京。', 'wǒ shì Běijīng', 'Tôi là Bắc Kinh.', 0, 'Mẫu: 一张去…的票 yì zhāng qù … de piào.']]],
      ['n', '今天的还是明天的？', 'jīntiān de háishi míngtiān de?', 'Vé hôm nay hay ngày mai?'],
      ['c', 'Chọn ngày', [['明天上午的。', 'míngtiān shàngwǔ de', 'Vé sáng mai.', 1], ['今天的，越早越好。', 'jīntiān de, yuè zǎo yuè hǎo', 'Hôm nay, càng sớm càng tốt.', 1], ['昨天的。', 'zuótiān de', 'Vé hôm qua.', 0, 'Hôm qua thì tàu chạy mất rồi!']]],
      ['n', '九点有一班。', 'jiǔ diǎn yǒu yì bān', 'Chín giờ có một chuyến.'],
      ['c', 'Đồng ý hoặc hỏi giờ đến', [['好，就要这个。', 'hǎo, jiù yào zhège', 'Được, lấy chuyến này.', 1], ['几点到？', 'jǐ diǎn dào?', 'Mấy giờ đến?', 1, ['下午两点到。', 'xiàwǔ liǎng diǎn dào', 'Hai giờ chiều đến.']], ['我有九个。', 'wǒ yǒu jiǔ gè', 'Tôi có chín cái.', 0, '九点 jiǔ diǎn là chín GIỜ.']]],
      ['n', '一百二十块。', 'yìbǎi èrshí kuài', '120 tệ.'],
      ['c', 'Trả tiền và hỏi thêm', [['给你。在哪儿上车？', 'gěi nǐ. zài nǎr shàng chē?', 'Đây. Lên xe ở đâu?', 1, ['二号站台。', 'èr hào zhàntái', 'Sân ga số hai.']], ['有靠窗的吗？', 'yǒu kào chuāng de ma?', 'Có chỗ cạnh cửa sổ không?', 1, ['有，给你靠窗的。', 'yǒu, gěi nǐ kào chuāng de', 'Có, cho bạn chỗ cạnh cửa sổ.']], ['我没有车。', 'wǒ méiyǒu chē', 'Tôi không có xe.', 0, 'Bạn đi tàu mà! Hỏi chỗ lên: 在哪儿上车 zài nǎr shàng chē.']]],
      ['n', '祝你一路平安！', 'zhù nǐ yílù píng\'ān!', 'Chúc bạn thượng lộ bình an!']] },
    { k: 'park', who: 'dam', t: ['交朋友', 'jiāo péngyou', 'Làm quen bạn mới'], kw: [['认识', 'rènshi', 'quen biết'], ['平时', 'píngshí', 'ngày thường'], ['周末', 'zhōumò', 'cuối tuần'], ['有空', 'yǒu kòng', 'rảnh'], ['联系', 'liánxì', 'liên lạc']], L: [
      ['n', '嗨，你好！我叫大明，你呢？', 'hāi, nǐ hǎo! wǒ jiào Dàmíng, nǐ ne?', 'Chào! Mình là Đại Minh, còn bạn?'],
      ['c', 'Giới thiệu tên', [['我叫阮明，很高兴认识你。', 'wǒ jiào Ruǎn Míng, hěn gāoxìng rènshi nǐ', 'Mình là Nguyễn Minh, rất vui được quen bạn.', 1], ['你好，叫我小明吧。', 'nǐ hǎo, jiào wǒ Xiǎo Míng ba', 'Chào bạn, gọi mình là Tiểu Minh nhé.', 1], ['我二十岁。', 'wǒ èrshí suì', 'Mình 20 tuổi.', 0, '你呢 nǐ ne ở đây hỏi lại TÊN bạn.']]],
      ['n', '你来这儿多久了？', 'nǐ lái zhèr duō jiǔ le?', 'Bạn đến đây lâu chưa?'],
      ['c', 'Trả lời', [['刚来不久。', 'gāng lái bù jiǔ', 'Mới đến chưa lâu.', 1], ['快半年了。', 'kuài bàn nián le', 'Gần nửa năm rồi.', 1], ['我明天来了。', 'wǒ míngtiān lái le', 'Ngày mai tôi đã đến.', 0, '多久 duō jiǔ hỏi bao lâu: 半年 bàn nián, 两个月 liǎng gè yuè…']]],
      ['n', '你平时喜欢做什么？', 'nǐ píngshí xǐhuan zuò shénme?', 'Bình thường bạn thích làm gì?'],
      ['c', 'Nói sở thích', [['我喜欢听音乐，你呢？', 'wǒ xǐhuan tīng yīnyuè, nǐ ne?', 'Mình thích nghe nhạc, còn bạn?', 1, ['我也喜欢！', 'wǒ yě xǐhuan!', 'Mình cũng thích!']], ['我喜欢打篮球。', 'wǒ xǐhuan dǎ lánqiú', 'Mình thích chơi bóng rổ.', 1, ['太好了，一起打吧！', 'tài hǎo le, yìqǐ dǎ ba!', 'Tuyệt, cùng chơi đi!']], ['我平时。', 'wǒ píngshí', 'Tôi bình thường.', 0, 'Mẫu: 我喜欢 wǒ xǐhuan + việc bạn thích.']]],
      ['n', '周末有空吗？一起吃饭吧。', 'zhōumò yǒu kòng ma? yìqǐ chīfàn ba', 'Cuối tuần rảnh không? Đi ăn đi.'],
      ['c', 'Nhận lời hoặc từ chối khéo', [['好啊，几点？在哪儿见？', 'hǎo a, jǐ diǎn? zài nǎr jiàn?', 'Được, mấy giờ? Gặp ở đâu?', 1, ['六点，在公园门口。', 'liù diǎn, zài gōngyuán ménkǒu', 'Sáu giờ, ở cổng công viên.']], ['不好意思，我有事。下次吧！', 'bù hǎoyìsi, wǒ yǒu shì. xià cì ba!', 'Ngại quá, mình bận rồi. Để lần sau nhé!', 1, ['没事儿，下次一起。', 'méi shìr, xià cì yìqǐ', 'Không sao, lần sau nhé.']], ['我不要你。', 'wǒ bú yào nǐ', 'Tôi không cần bạn.', 0, 'Phũ quá! Từ chối khéo: 不好意思，我有事 bù hǎoyìsi, wǒ yǒu shì.']]],
      ['n', '好，以后多联系！', 'hǎo, yǐhòu duō liánxì!', 'Được, sau này liên lạc nhiều nhé!']] },
    { k: 'dance', who: 'wayi', t: ['广场舞', 'guǎngchǎng wǔ', 'Nhảy quảng trường với các dì'], kw: [['跳舞', 'tiàowǔ', 'nhảy múa'], ['教', 'jiāo', 'dạy'], ['简单', 'jiǎndān', 'đơn giản'], ['热情', 'rèqíng', 'nhiệt tình'], ['想家', 'xiǎng jiā', 'nhớ nhà']], L: [
      ['n', '来，年轻人，一起跳！', 'lái, niánqīngrén, yìqǐ tiào!', 'Nào, người trẻ, nhảy cùng đi!'],
      ['c', 'Đáp lại', [['我不会跳，您教我吧。', 'wǒ bú huì tiào, nín jiāo wǒ ba', 'Cháu không biết nhảy, dì dạy cháu đi.', 1], ['好啊，试试看！', 'hǎo a, shìshi kàn!', 'Được ạ, thử xem!', 1], ['我不年轻。', 'wǒ bù niánqīng', 'Cháu không trẻ.', 0, 'Dì mời nhảy mà! Nhận lời: 好啊 hǎo a.']]],
      ['n', '很简单，跟我一起做。', 'hěn jiǎndān, gēn wǒ yìqǐ zuò', 'Dễ lắm, làm theo dì.'],
      ['c', 'Bảo chậm lại, hoặc hỏi đúng chưa', [['等一下，太快了！', 'děng yíxià, tài kuài le!', 'Đợi chút, nhanh quá!', 1, ['好，我慢一点儿。', 'hǎo, wǒ màn yìdiǎnr', 'Được, dì chậm lại.']], ['是这样吗？', 'shì zhèyàng ma?', 'Thế này phải không ạ?', 1, ['对对对，跳得真好！', 'duì duì duì, tiào de zhēn hǎo!', 'Đúng đúng, nhảy giỏi lắm!']], ['我做饭。', 'wǒ zuò fàn', 'Cháu nấu cơm.', 0, '做 zuò ở đây là làm động tác theo dì.']]],
      ['n', '你吃饭了吗？', 'nǐ chīfàn le ma?', 'Cháu ăn cơm chưa? (câu chào thân mật)'],
      ['c', 'Đáp câu chào', [['吃了，您呢？', 'chī le, nín ne?', 'Cháu ăn rồi, còn dì?', 1], ['还没呢。', 'hái méi ne', 'Cháu chưa ạ.', 1, ['那快回家吃饭！', 'nà kuài huí jiā chīfàn!', 'Thế thì mau về ăn đi!']], ['不告诉你。', 'bú gàosu nǐ', 'Không nói đâu.', 0, 'Đây là câu CHÀO, chỉ cần 吃了 chī le hoặc 还没 hái méi.']]],
      ['n', '一个人在这儿，想家吗？', 'yí gè rén zài zhèr, xiǎng jiā ma?', 'Một mình ở đây, có nhớ nhà không?'],
      ['c', 'Tâm sự', [['有时候有点儿想。', 'yǒu shíhou yǒudiǎnr xiǎng', 'Thỉnh thoảng cũng hơi nhớ.', 1, ['有空来阿姨家吃饺子！', 'yǒu kòng lái āyí jiā chī jiǎozi!', 'Rảnh thì đến nhà dì ăn sủi cảo!']], ['还好，大家都很热情。', 'hái hǎo, dàjiā dōu hěn rèqíng', 'Cũng ổn ạ, mọi người nhiệt tình lắm.', 1], ['我家很贵。', 'wǒ jiā hěn guì', 'Nhà cháu đắt lắm.', 0, '想家 xiǎng jiā là nhớ nhà.']]],
      ['n', '明天晚上还来啊！', 'míngtiān wǎnshang hái lái a!', 'Tối mai lại đến nhé!']] }
  ];
  // người trấn tự nói chuyện với nhau (nghe lỏm): A, B, A…
  const ZAMB = [
    [['吃了吗？', 'chī le ma?', 'Ăn chưa?'], ['吃了，你呢？', 'chī le, nǐ ne?', 'Ăn rồi, còn anh?'], ['还没呢，一起去吃面吧！', 'hái méi ne, yìqǐ qù chī miàn ba!', 'Chưa, cùng đi ăn mì đi!']],
    [['今天真热！', 'jīntiān zhēn rè!', 'Hôm nay nóng thật!'], ['是啊，喝点儿水吧。', 'shì a, hē diǎnr shuǐ ba', 'Ừ, uống chút nước đi.']],
    [['好久不见！最近怎么样？', 'hǎojiǔ bú jiàn! zuìjìn zěnmeyàng?', 'Lâu quá không gặp! Dạo này thế nào?'], ['还行，就是有点儿忙。', 'hái xíng, jiùshì yǒudiǎnr máng', 'Cũng được, chỉ là hơi bận.'], ['别太累了！', 'bié tài lèi le!', 'Đừng làm quá sức nhé!']],
    [['你去哪儿？', 'nǐ qù nǎr?', 'Đi đâu đấy?'], ['我去超市买东西。', 'wǒ qù chāoshì mǎi dōngxi', 'Mình đi siêu thị mua đồ.'], ['帮我买瓶水，行吗？', 'bāng wǒ mǎi píng shuǐ, xíng ma?', 'Mua giúp mình chai nước được không?'], ['没问题！', 'méi wèntí!', 'Không vấn đề!']],
    [['周末干什么了？', 'zhōumò gàn shénme le?', 'Cuối tuần làm gì thế?'], ['在家睡觉，你呢？', 'zài jiā shuìjiào, nǐ ne?', 'Ở nhà ngủ, còn cậu?'], ['我去爬山了，累死了。', 'wǒ qù páshān le, lèi sǐ le', 'Mình đi leo núi, mệt chết đi được.']],
    [['这件衣服真好看，在哪儿买的？', 'zhè jiàn yīfu zhēn hǎokàn, zài nǎr mǎi de?', 'Áo này đẹp thật, mua ở đâu thế?'], ['网上买的，很便宜。', 'wǎngshang mǎi de, hěn piányi', 'Mua trên mạng, rẻ lắm.']],
    [['喂，你到了吗？', 'wéi, nǐ dào le ma?', 'A lô, cậu đến chưa?'], ['快到了，再等五分钟！', 'kuài dào le, zài děng wǔ fēnzhōng!', 'Sắp đến rồi, đợi năm phút nữa!']],
    [['现在几点了？', 'xiànzài jǐ diǎn le?', 'Bây giờ mấy giờ rồi?'], ['快六点了，下班吧！', 'kuài liù diǎn le, xiàbān ba!', 'Sắp sáu giờ rồi, tan làm thôi!']],
    [['不好意思，我来晚了。', 'bù hǎoyìsi, wǒ lái wǎn le', 'Xin lỗi, mình đến muộn.'], ['没事儿，我也刚到。', 'méi shìr, wǒ yě gāng dào', 'Không sao, mình cũng vừa đến.']],
    [['晚上想吃什么？', 'wǎnshang xiǎng chī shénme?', 'Tối muốn ăn gì?'], ['随便，你定吧。', 'suíbiàn, nǐ dìng ba', 'Gì cũng được, cậu quyết đi.'], ['又是随便！', 'yòu shì suíbiàn!', 'Lại "gì cũng được"!']],
    [['听说明天要下雨。', 'tīngshuō míngtiān yào xià yǔ', 'Nghe nói mai sẽ mưa.'], ['那记得带伞。', 'nà jìde dài sǎn', 'Thế nhớ mang ô nhé.']],
    [['你的狗真可爱！叫什么？', 'nǐ de gǒu zhēn kě\'ài! jiào shénme?', 'Chó của bạn đáng yêu quá! Tên gì thế?'], ['叫豆豆，三岁了。', 'jiào Dòudou, sān suì le', 'Tên Đậu Đậu, ba tuổi rồi.']],
    [['能帮我拍张照吗？', 'néng bāng wǒ pāi zhāng zhào ma?', 'Chụp giúp tôi một tấm được không?'], ['好，一、二、三！', 'hǎo, yī, èr, sān!', 'Được, một, hai, ba!'], ['拍得真好，谢谢！', 'pāi de zhēn hǎo, xièxie!', 'Chụp đẹp quá, cảm ơn!']],
    [['我的手机没电了。', 'wǒ de shǒujī méi diàn le', 'Điện thoại mình hết pin rồi.'], ['用我的充电宝吧。', 'yòng wǒ de chōngdiànbǎo ba', 'Dùng sạc dự phòng của mình đi.']],
    [['考试考得怎么样？', 'kǎoshì kǎo de zěnmeyàng?', 'Thi cử thế nào?'], ['别问了……', 'bié wèn le……', 'Đừng hỏi nữa…'], ['哈哈，没关系，下次加油！', 'hāhā, méi guānxi, xià cì jiāyóu!', 'Ha ha, không sao, lần sau cố lên!']],
    [['借过一下。', 'jièguò yíxià', 'Cho tôi đi nhờ một chút.'], ['好，您先走。', 'hǎo, nín xiān zǒu', 'Vâng, mời đi trước.']],
    [['这家店好吃吗？', 'zhè jiā diàn hǎochī ma?', 'Quán này ngon không?'], ['味道不错，就是人太多。', 'wèidào búcuò, jiùshì rén tài duō', 'Vị ổn, chỉ là đông người quá.']],
    [['祝你生日快乐！', 'zhù nǐ shēngrì kuàilè!', 'Chúc mừng sinh nhật!'], ['谢谢！晚上来我家吃蛋糕！', 'xièxie! wǎnshang lái wǒ jiā chī dàngāo!', 'Cảm ơn! Tối đến nhà mình ăn bánh nhé!']]
  ];
  // người đi đường: chạm vào thì chào lại
  const ZHI = [['你好！', 'nǐ hǎo!', 'Xin chào!'], ['嗨！', 'hāi!', 'Chào!'], ['不好意思，我赶时间。', 'bù hǎoyìsi, wǒ gǎn shíjiān', 'Xin lỗi, tôi đang vội.'], ['今天天气不错啊。', 'jīntiān tiānqì búcuò a', 'Hôm nay trời đẹp nhỉ.'], ['你中文说得真好！', 'nǐ Zhōngwén shuō de zhēn hǎo!', 'Bạn nói tiếng Trung giỏi thật!'], ['吃了吗？', 'chī le ma?', 'Ăn cơm chưa?'], ['小心车！', 'xiǎoxīn chē!', 'Cẩn thận xe!'], ['有什么事吗？', 'yǒu shénme shì ma?', 'Có chuyện gì không?']];
  // nơi chốn trong trấn, dùng cho màn "người lạ hỏi đường"
  const ZASK = [['请问，超市在哪儿？', 'qǐngwèn, chāoshì zài nǎr?', 'Xin hỏi, siêu thị ở đâu?', 'chao'], ['请问，银行在哪儿？', 'qǐngwèn, yínháng zài nǎr?', 'Xin hỏi, ngân hàng ở đâu?', 'yin'], ['请问，宾馆在哪儿？', 'qǐngwèn, bīnguǎn zài nǎr?', 'Xin hỏi, khách sạn ở đâu?', 'bin'], ['请问，车站在哪儿？', 'qǐngwèn, chēzhàn zài nǎr?', 'Xin hỏi, bến xe ở đâu?', 'che'], ['请问，公园在哪儿？', 'qǐngwèn, gōngyuán zài nǎr?', 'Xin hỏi, công viên ở đâu?', 'park'], ['请问，饭馆在哪儿？', 'qǐngwèn, fànguǎn zài nǎr?', 'Xin hỏi, quán ăn ở đâu?', 'fan']];
  const ZDIR = { l: ['在左边。', 'zài zuǒbian', 'Ở bên trái.'], r: ['在右边。', 'zài yòubian', 'Ở bên phải.'], n: ['对不起，我也不知道。', 'duìbuqǐ, wǒ yě bù zhīdào', 'Xin lỗi, tôi cũng không biết.'] };
  const ZASKR = { ok: ['太好了，谢谢你！', 'tài hǎo le, xièxie nǐ!', 'Tốt quá, cảm ơn bạn!'], no: ['啊？好像不对吧……', 'á? hǎoxiàng bú duì ba……', 'Hả? Hình như không đúng…'], na: ['没关系，我问问别人。', 'méi guānxi, wǒ wènwen biérén', 'Không sao, tôi hỏi người khác.'] };
  const ZHUH = [['啊？你说什么？', 'á? nǐ shuō shénme?', 'Hả? Bạn nói gì cơ?'], ['不好意思，我没听懂。', 'bù hǎoyìsi, wǒ méi tīngdǒng', 'Xin lỗi, tôi chưa hiểu.']];
  const ZMISC = [['小心！', 'xiǎoxīn!', 'Cẩn thận!'], ['扫码骑车', 'sǎo mǎ qí chē', 'quét mã, đi xe'], ['还车', 'huán chē', 'trả xe'], ['红灯停，绿灯行。', 'hóngdēng tíng, lǜdēng xíng', 'Đèn đỏ dừng, đèn xanh đi.'], ['欢迎来到青河镇！', 'huānyíng láidào Qīnghé zhèn!', 'Chào mừng đến trấn Thanh Hà!']];
  /* --- bản đồ trấn --- */
  const zRoad = x => 20 + 2.4 * Math.sin(x / 9.5 + .4), zLane = x => 34.2 + 1.3 * Math.sin(x / 7.5 + 1.5), ZCON = [[4.4, .5], [22.6, .4], [41, .5]], zCon = (i, y) => ZCON[i][0] + ZCON[i][1] * Math.sin(y / 3.1 + i), ZX = [22.6, 41], ZPLZ = [47.6, 30.6, 3.3];
  const ZB = [ // nhà phố: mặt tiền quay xuống; n = dãy phố chính (bắc), s = dãy ngõ
    { id: 'che', nm: ['车站', 'chēzhàn', 'bến xe'], w: 5, h: 4, x: 3, c: '#e9dcc0', r: '#3f6f8f', a: '#4d8fb8', dx: 2, g: 3, x2: 'ac', n: 1 }, { id: 'bin', nm: ['宾馆', 'bīnguǎn', 'khách sạn'], w: 5, h: 6, x: 9, c: '#e7c9a9', r: '#7a4a2a', a: '#c0392b', dx: 2, g: 3, n: 1 },
    { id: 'fan', nm: ['饭馆', 'fànguǎn', 'quán ăn'], w: 5, h: 4, x: 15, c: '#f3d3a2', r: '#c0392b', a: '#d84f4f', dx: 2, g: 0, roof: 'tile', n: 1 }, { id: 'nai', nm: ['奶茶店', 'nǎichádiàn', 'quán trà sữa'], w: 4, h: 4, x: 24, c: '#ffd9e2', r: '#d9779a', a: '#e98fb0', dx: 1, g: 1, n: 1 },
    { id: 'chao', nm: ['超市', 'chāoshì', 'siêu thị'], w: 7, h: 4, x: 29, c: '#d9ecd0', r: '#3f8f5a', a: '#59b36a', dx: 3, g: 0, x2: 'ac', n: 1 }, { id: 'yin', nm: ['银行', 'yínháng', 'ngân hàng'], w: 5, h: 5, x: 37, c: '#dcdfe8', r: '#41526b', a: '#4d6fa8', dx: 2, g: 3, x2: 'coin', n: 1 },
    { id: 'zhen', nm: ['诊所', 'zhěnsuǒ', 'phòng khám'], w: 4, h: 4, x: 43, c: '#ffffff', r: '#8fb7c9', a: '#7fc4d8', dx: 1, g: 3, x2: 'cross', n: 1 }, { id: 'pai', nm: ['派出所', 'pàichūsuǒ', 'đồn công an'], w: 4, h: 4, x: 48, c: '#cfd9ea', r: '#1f4e8c', a: '#2f6fc0', dx: 2, g: 3, x2: 'star', n: 1 },
    { id: 'lou', nm: ['小区', 'xiǎoqū', 'khu dân cư'], w: 5, h: 7, x: 53, c: '#e8b99a', r: '#8a4f35', a: '#b7794f', dx: 2, g: 3, n: 1 },
    { id: 'yi', nm: ['服装店', 'fúzhuāngdiàn', 'cửa hàng quần áo'], w: 5, h: 4, x: 7, c: '#e6d4f0', r: '#7768ae', a: '#9b86cf', dx: 2, g: 2 }, { id: 'fa', nm: ['理发店', 'lǐfàdiàn', 'tiệm cắt tóc'], w: 4, h: 4, x: 13, c: '#f4e3c0', r: '#b0413e', a: '#4d9de0', dx: 1, g: 3 },
    { id: 'kuai', nm: ['快递站', 'kuàidìzhàn', 'trạm chuyển phát'], w: 5, h: 4, x: 25, c: '#ffe2b0', r: '#e07b18', a: '#f2a13b', dx: 2, g: 3, x2: 'ac' }, { id: 'ka', nm: ['咖啡馆', 'kāfēiguǎn', 'quán cà phê'], w: 5, h: 4, x: 32, c: '#e3cdb0', r: '#5b3a24', a: '#8a5a34', dx: 2, g: 1, roof: 'tile' }];
  const ZSPOT = {}; let ZT = null, ZPED = [], ZCAR = [], ZBUB = [], ZCH = null, BIKE = 0, ZCLK = 0, ZASKT = 40;
  const ZKEY = ['hong', 'lin', 'sun', 'zhao', 'fang', 'yu', 'tang', 'gao', 'ma', 'tong', 'bai', 'liuj', 'ding', 'dam', 'wayi', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6']; // hình người gộp trong zc.png (7×3 ô 64×64) và zf.png (mặt 38×38)
  function zCut() { if (A.c_z_hong || !A.zc) return; ZKEY.forEach((k, i) => { const c = document.createElement('canvas'); c.width = c.height = 64; c.getContext('2d').drawImage(A.zc, i % 7 * 64, Math.floor(i / 7) * 64, 64, 64, 0, 0, 64, 64); A['c_z_' + k] = c; }); }
  function buildZhen() { zCut();
    const m = mk('zhen', 60, 44), R = rnd(77); m.entry = [2, Math.floor(zRoad(2) + 2.2)]; const solid = (x, y) => { if (inB(m, x, y)) m.sol[y * m.W + x] = 1; }, G0 = (x, y) => m.G[y] && m.G[y][x];
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { const X = x + .5, Y = y + .5, d = Math.abs(Y - zRoad(X)); let t = 'g'; if (X > 3 && X < 43 && Math.abs(Y - zLane(X)) < 1.15) t = 'k'; ZCON.forEach((c, i) => { if (Y > zRoad(X) && Y < zLane(X) + .5 && Math.abs(X - zCon(i, Y)) < 1.05) t = 'k'; }); if (Math.hypot(X - ZPLZ[0], Y - ZPLZ[1]) < ZPLZ[2]) t = 'k'; if (Y > 32 && Y < 33.4 && X > 41 && X < 46) t = 'k'; if (d < 1.5) t = 'a'; else if (d < 2.8) t = 's'; m.G[y][x] = t; }
    const pond = (cx, cy, rx, ry) => { for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { const a = Math.atan2(y - cy, x - cx); if (((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2 < 1 + .15 * Math.sin(a * 3)) { m.G[y][x] = 'w'; solid(x, y); m.int[K(x, y)] = { a: 'water' }; } } }; pond(52, 37.4, 4.2, 2.6);
    m.apr = []; ZB.forEach(b => { let mn = 99; for (let x = b.x; x <= b.x + b.w; x++) mn = Math.min(mn, b.n ? zRoad(x) - 2.85 : zLane(x) - 1.35); b.y = Math.floor(mn) - b.h; m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: b.w, h: b.h, x: b.x, y: b.y, by: b.y + b.h - .15, zb: b }); for (let y = b.y + 1; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { solid(x, y); m.int[K(x, y)] = { a: 'zdoor', k: b.id }; }
      const dx = b.x + b.dx; m.apr.push([dx - .4, b.y + b.h, 1.9, 1.6]); for (let y = b.y + b.h; y < b.y + b.h + 2; y++) for (const x of [dx, dx + 1]) if (G0(x, y) === 'g') m.G[y][x] = 'k'; ZSPOT[b.id] = [dx + 1.75, b.y + b.h + .75]; m.lights.push([dx + .5, b.y + b.h + .1, 2.6]); });
    const obj = (sheet, sx, sy, w, h, x, y, a, all) => { const e = { t: 'spr', sheet, sx, sy, w, h, x, y, by: y + h }; m.ent.push(e); for (let i = 0; i < w; i++) { solid(x + i, y + h - 1); if (a) for (let j = all ? 0 : h - 1; j < h; j++) m.int[K(x + i, y + j)] = a; } return e; }, cus = (o, x, y, w, h, a) => { m.ent.push(Object.assign({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w, h, x, y, by: y + h }, o)); for (let i = 0; i < w; i++) { solid(x + i, y + h - 1); if (a) for (let j = 0; j < h; j++) m.int[K(x + i, y + j)] = a; } };
    { const y = Math.floor(zLane(19.5) - 1.35) - 2; cus({ stall: 1 }, 18, y, 3, 2, { a: 'zdoor', k: 'guo' }); ZSPOT.guo = [20.6, y + 2.75]; obj('house', 17, 13, 1, 1, 17, y + 1, { a: 'lbl', k: ['shuiguo'] }); }
    for (let x = 6.5; x < 58; x += 7.3) { const X = Math.floor(x), y = Math.floor(zRoad(X + .5) + 2.9); if (ZX.every(z => Math.abs(z - X) > 2) && G0(X, y) === 'g') { obj('elem', 6, 3, 1, 2, X, y - 1, { a: 'lbl', k: ['lamp'] }, 1); m.lights.push([X + .5, y + .2, 3.6]); } }
    [[10, 36], [30, 36], [45, 27], [51, 32], [56, 34], [44, 38]].forEach(([x, y]) => { if (G0(x, y + 1) === 'g') { obj('elem', 6, 3, 1, 2, x, y, { a: 'lbl', k: ['lamp'] }, 1); m.lights.push([x + .5, y + .7, 3.4]); } });
    [[46, 34], [52, 33], [36, 36], [15, 36]].forEach(([x, y]) => { let ok = 1; for (let i = 0; i < 3; i++) if (G0(x + i, y) !== 'g' || m.sol[y * m.W + x + i]) ok = 0; if (ok) obj('elem', 2, 10, 3, 1, x, y, { a: 'lbl', k: ['chair'] }); });
    ZX.slice(0, 1).forEach(zx => { const yc = zRoad(zx); cus({ tl: 1 }, Math.floor(zx + 1.6), Math.floor(yc - 3.2) - 1, 1, 2, { a: 'zlight' }); cus({ tl: 1 }, Math.floor(zx - 2.4), Math.floor(yc + 2.3) - 1, 1, 2, { a: 'zlight' }); });
    [[13.5, 0], [44.5, 0], [30, 0]].forEach(([x]) => { const X = Math.floor(x), y = Math.floor(zRoad(X) + 2.95); if (G0(X, y) === 'g' && G0(X + 1, y) === 'g') cus({ bk: 1 }, X, y, 2, 1, { a: 'zbike' }); });
    ZSPOT.taxi = [9.3, zRoad(9) + 2.35]; m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 3, h: 1, x: 6, y: Math.floor(zRoad(7) + .4), by: zRoad(7) + 1.55, ptx: 1 }); ZSPOT.park = [49.6, 34.6]; ZSPOT.dance = [ZPLZ[0], ZPLZ[1] - .6];
    const taken = (x, y) => !inB(m, x, y) || m.G[y][x] !== 'g' || m.sol[y * m.W + x] || m.int[K(x, y)], green = XMAS ? [[8, 0], [10, 0], [12, 0]] : [[0, 0], [2, 0], [16, 0], [18, 0], [6, 0]], nearSp = (x, y) => Object.values(ZSPOT).some(s => Math.abs(s[0] - x - 1) < 2 && Math.abs(s[1] - y - 1) < 2), tree = (x, y) => { for (let j = y; j < y + 2; j++) for (let i = x; i < x + 2; i++) if (taken(i, j)) return; if (nearSp(x, y)) return; const s = green[Math.floor(R() * green.length)]; m.ent.push({ t: 'spr', sheet: 'nature', tr: 1, sx: s[0], sy: s[1], w: 2, h: 2, x, y, by: y + 2 }); solid(x, y + 1); solid(x + 1, y + 1); for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) m.int[K(x + i, y + j)] = { a: 'treeN' }; };
    for (let x = 0; x < m.W; x += 2) { tree(x, R() < .4 ? 1 : 0); tree(x, m.H - 2 - (R() < .4 ? 1 : 0)); if (R() < .6) tree(x + (R() < .5 ? 1 : 0), 2 + Math.floor(R() * 3)); if (R() < .7) tree(x, 38 + Math.floor(R() * 3)); } for (let y = 0; y < m.H; y += 2) { tree(0, y); tree(m.W - 2, y); } for (let i = 0; i < 26; i++) tree(1 + Math.floor(R() * 56), 24 + Math.floor(R() * 6)); for (let i = 0; i < 18; i++) tree(43 + Math.floor(R() * 14), 26 + Math.floor(R() * 15));
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { if (taken(x, y)) continue; const r = R(); if (r < .09) m.deco.push(['fdetail', Math.floor(R() * 8), XMAS ? 3 : 2, x, y]); else if (r < .12 && !XMAS) m.deco.push(['nature', [0, 1, 3, 6][Math.floor(R() * 4)], 11, x, y]); else if (r < .15) { m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y, by: y + .9, fl: 1 + Math.floor(R() * 8) }); } }
    for (let y = 0; y < m.H; y++) for (const x of [0, m.W - 1]) if (Math.abs(y + .5 - zRoad(x)) > 2.9) solid(x, y); for (let y = 0; y < m.H; y++) if (Math.abs(y + .5 - zRoad(59)) < 2.9) solid(59, y);
    m.warps = [{ x0: 0, x1: 0, y0: Math.floor(zRoad(0) - 3), y1: Math.ceil(zRoad(0) + 3), to: 'out', tx: 57, ty: 7, dir: 'l' }];
    const s2 = m.sol.slice(); for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) if (m.G[y][x] === 'a' && !ZX.some(z => Math.abs(x + .5 - z) < 1.3)) s2[y * m.W + x] = 1; m.ped = Object.assign({}, m, { sol: s2 }); return m; }
  function paintZhen(m) { // vẽ đường theo từng điểm ảnh cho cong mượt
    const c = m.cache.getContext('2d'), W = m.W * TS, Hh = m.H * TS, im = c.getImageData(0, 0, W, Hh), D = im.data, R = rnd(9), hx = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)], C = { as: hx('#5d6168'), a2: hx('#666b73'), a3: hx('#54585f'), cu: hx('#d8d2c4'), cs: hx('#8d867a'), s1: hx('#dcc9a4'), s2: hx('#c9b48b'), s3: hx('#e6d6b5'), e: hx('#9b845c'), k1: hx('#cdb891'), k2: hx('#b59d73'), k3: hx('#dac7a2'), w: hx('#f1ead6'), y: hx('#f2d489'), sn: hx('#eef3fa') };
    const put = (i, q) => { D[i] = q[0]; D[i + 1] = q[1]; D[i + 2] = q[2]; D[i + 3] = 255; }, cob = (x, y) => { const r = Math.floor(y / 6), o = r % 2 * 5, h = Math.imul(Math.floor((x + o) / 10) * 73 + r * 151, 2654435761) >>> 29; return (y % 6 === 0 || (x + o) % 10 === 0) ? C.k2 : h > 5 ? C.k3 : C.k1; };
    for (let x = 0; x < W; x++) { const X = (x + .5) / TS, rc = zRoad(X) * TS, cs = Math.cos(Math.atan(2.4 / 9.5 * Math.cos(X / 9.5 + .4))), lc = zLane(X) * TS; for (let y = 0; y < Hh; y++) { const i = (y * W + x) * 4, d = Math.abs(y - rc) * cs, Y = (y + .5) / TS; let q = null;
        let k = X > 3 && X < 43 ? 19 - Math.abs(y - lc) : -99; for (let n = 0; n < 3; n++) if (y > rc && y < lc + 8) k = Math.max(k, 17.5 - Math.abs(x - zCon(n, Y) * TS)); const pr = Math.hypot(x - ZPLZ[0] * TS, y - ZPLZ[1] * TS); k = Math.max(k, ZPLZ[2] * TS + 3 - pr); if (Y > 31.6 && Y < 33.8 && X > 41 && X < 46.2) k = Math.max(k, Math.min(y - 31.6 * TS, 33.8 * TS - y));
        if (k > 0) { q = k < 1.4 ? C.e : pr < ZPLZ[2] * TS && (Math.abs(pr - 30) < 1.5 || Math.abs(pr - 44) < 1.5) ? C.k2 : cob(x, y); }
        if (d < 46) q = d > 44.6 ? C.e : d > 26 ? ((x % 12 === 0 || Math.floor(y - rc + 200) % 9 === 0) ? C.s2 : ((x / 12 | 0) + (Math.floor((y - rc + 200) / 9))) % 5 === 0 ? C.s3 : C.s1) : d > 24.6 ? C.cs : d > 23 ? C.cu : null; if (d <= 23) { const h = Math.imul(x * 7919 + y * 104729, 2654435761) >>> 27; q = h === 0 ? C.a2 : h === 1 ? C.a3 : C.as; if (d < 1 && x % 24 < 13) q = C.y; ZX.forEach(z => { if (Math.abs(x - z * TS) < 15 && Math.floor((y - rc + 23) / 4.6) % 2 === 0) q = C.w; }); if (ZX.some(z => Math.abs(Math.abs(x - z * TS) - 20) < 1.2) && (x > ZX[0] * TS - 24)) { const lf = ZX.some(z => x < z * TS && x > z * TS - 24); if (lf ? y > rc : y < rc) q = C.w; } }
        if (q) put(i, q); } }
    m.apr.forEach(([x, y, w, h]) => { for (let b = Math.round(y * TS); b < (y + h) * TS; b++) for (let a = Math.round(x * TS); a < (x + w) * TS; a++) { const X = a / TS, d = Math.abs(b - zRoad(X) * TS); if (d < 45) continue; put((b * W + a) * 4, cob(a, b)); } });
    c.putImageData(im, 0, 0); }
  function drawZB(c, e) { const b = e.zb, nt = F().t >= 1100 || F().t < 350, X = b.x * TS, Y = b.y * TS; c.fillStyle = 'rgba(0,0,0,.2)'; c.fillRect(X + 3, Y + b.h * TS - 2, b.w * TS - 2, 4); c.drawImage(shopSpr(b, nt), X, Y); if (XMAS) { c.fillStyle = '#f4f8ff'; for (let i = 1; i < b.w * TS - 1; i++) c.fillRect(X + i, Y - 1, 1, 3 + ((i * 7) % 5 === 0 ? 2 : 0) + Math.round(Math.sin(i * .7) * .8)); }
    c.textAlign = 'center'; c.textBaseline = 'middle'; const cx = X + b.w * TS / 2, cy = Y + b.h * TS - 35; c.font = 'bold 8px "Noto Serif SC",serif'; const w1 = c.measureText(b.nm[0]).width; c.font = '5px system-ui'; const w = Math.max(w1, c.measureText(b.nm[1]).width) + 9; c.fillStyle = '#2b1a0c'; c.fillRect(Math.round(cx - w / 2) - 1, cy - 9, Math.round(w) + 2, 18); c.fillStyle = nt ? '#ffefb8' : '#fff6dc'; c.fillRect(Math.round(cx - w / 2), cy - 8, Math.round(w), 16); c.fillStyle = '#a3211b'; c.font = 'bold 8px "Noto Serif SC",serif'; c.fillText(b.nm[0], cx, cy - 3); c.fillStyle = '#5a3414'; c.font = '5px system-ui'; c.fillText(b.nm[1], cx, cy + 4.5);
    if (c === g) { const v = b.nm[2], vw = c.measureText(v).width; c.fillStyle = '#2b1a0c'; c.fillRect(Math.round(cx - vw / 2) - 3, cy + 9, Math.round(vw) + 6, 8); c.fillStyle = '#fff'; c.fillText(v, cx, cy + 13.2); } }
  function drawZE(c, e, now) { const X = e.x * TS, Y = e.y * TS, p = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); };
    if (e.tl) { const s = zLight(); p(7, 12, 2, 20, '#3a3f46'); p(4, 0, 8, 15, '#20262b'); p(5, 1, 6, 4, s === 2 ? '#ff4136' : '#5a1f1c'); p(5, 6, 6, 3, s === 1 ? '#ffd23f' : '#5a4a18'); p(5, 10, 6, 4, s === 0 ? '#3ddc68' : '#1d4a2b'); p(5, 31, 6, 1, 'rgba(0,0,0,.3)'); return; }
    if (e.bk) { c.drawImage(bikeSpr(), X - 1, Y + 1); c.drawImage(bikeSpr(), X + 10, Y + 1); return; }
    if (e.ptx) { const k = carSpr('taxi', '#ffc02e'); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(X + 2, Y + 15, 30, 4); c.drawImage(k, X, Y - 1); return; }
    if (e.stall) { p(2, 8, 2, 23, '#6b4226'); p(44, 8, 2, 23, '#6b4226'); for (let i = 0; i < 48; i += 6) p(i, 0, 6, 9, (i / 6) % 2 ? '#fbf3e2' : '#59b36a'); p(0, 9, 48, 1, '#2f6b3a'); p(1, 19, 46, 5, '#a9713f'); p(1, 24, 46, 7, '#8a5630'); p(1, 18, 46, 1, '#2b1a0c'); [['#e2382d', 4], ['#f2b134', 13], ['#7bbf5a', 22], ['#8a4fb0', 31], ['#ff8a3d', 39]].forEach(([cl, a]) => { for (let i = 0; i < 3; i++) { p(a + i * 2.4, 16 - (i % 2), 3, 3, cl); } }); return; } }
  const zLight = () => { const t = ZCLK % 21; return t < 12 ? 0 : t < 13.6 ? 1 : 2; }; // 0 xanh, 1 vàng, 2 đỏ (cho xe)
  /* --- người và xe --- */
  function zInit() { if (ZPED.length) return; Object.keys(ZNPC).forEach(k => { const n = ZNPC[k], s = ZSPOT[n.at]; ZPED.push({ k, npc: n, x: s[0], y: s[1], hx: s[0], hy: s[1], dir: 'd', walk: 0, path: null, wt: 3 + Math.random() * 6, v: n.v }); }); ['p1', 'p2', 'p3', 'p4', 'p5', 'p6'].forEach((k, i) => { const s = zRandSpot(); ZPED.push({ k, x: s[0], y: s[1], dir: 'd', walk: 0, path: null, wt: Math.random() * 3, sp: 1.35 + i * .09, v: ['me', 'you', 'mei', 'he', 'li', 'liu'][i] }); });
    ZCAR = []; [['car', '#d84f4f', 1], ['bus', '#3f8f5a', -1], ['taxi', '#ffc02e', -1], ['van', '#4d9de0', 1], ['car', '#f2f2f2', -1], ['car', '#6a5acd', 1]].forEach(([t, col, dir], i) => ZCAR.push({ t, col, dir, x: (6 + i * 9.4) * TS, v: 0, mx: t === 'bus' ? 34 : 44 + i * 3, wait: 0 })); }
  function zRandSpot() { const L = Object.values(ZSPOT).concat([[24, zRoad(24) - 2.1], [36, zRoad(36) + 2.2], [12, zRoad(12) + 2.2], [52, zRoad(52) - 2.1], [30, zLane(30) + .3], [44.6, 32.9], [48, 35.4], [6, zLane(6) + .2]]), s = L[Math.floor(Math.random() * L.length)]; return [s[0] + Math.random() * 1.2 - .6, s[1] + Math.random() * .5]; }
  function zGo(p, x, y) { const m = MAPS.zhen.ped; let gx = Math.floor(x), gy = Math.floor(y - .1); if (m.sol[gy * m.W + gx]) { const n = near8(gx, gy).find(([a, b]) => inB(m, a, b) && !m.sol[b * m.W + a]); if (!n) return false; [gx, gy] = n; } let sx = Math.floor(p.x), sy = Math.floor(p.y - .1); if (m.sol[sy * m.W + sx]) { const n = near8(sx, sy).find(([a, b]) => inB(m, a, b) && !m.sol[b * m.W + a]); if (n) [sx, sy] = n; } const q = bfs(m, sx, sy, [[gx, gy]], true); if (!q || !q.length) return false; const jx = Math.random() * .4 - .2; p.path = q.map(([a, b]) => [a + .5 + jx, b + .75]); return true; }
  const zNight = () => F().t >= 1290 || F().t < 360, zOut = p => zNight() && (p.npc ? !['zhao', 'fang', 'gao'].includes(p.k) : !['p1', 'p4'].includes(p.k)), zDance = () => F().t >= 1050 && F().t < 1290;
  function zTick(dt, now) {
    if (P.m !== 'zhen') { if (BIKE && P.m !== 'out') BIKE = 0; if (ZT) zClose(); return; } zInit(); ZCLK += dt; const f = F(), dn = zDance();
    ZPED.forEach((p, i) => { if (zOut(p)) return; if (p.hold > 0) { p.hold -= dt; if (!p.path) return; p.path = null; return; } if (p.chat || (ZT && ZT.p === p)) return; if (p.path) { stepPath(p, dt, p.sp || 1.5); p.moving = !!p.path; return; } p.moving = false;
      if (dn && (p.k === 'wayi' || ['p2', 'p3', 'p6'].includes(p.k))) { const n = { wayi: 0, p2: 1, p3: 2, p6: 3 }[p.k], tx = ZPLZ[0] + (n ? (n - 2) * 1.5 : 0), ty = ZPLZ[1] + (n ? .9 : -.9); if (Math.hypot(p.x - tx, p.y - ty) > .5) { if (!zGo(p, tx, ty)) { p.x = tx; p.y = ty; } else if (p.path) p.path.push([tx, ty]); } else { p.dir = ['d', 'l', 'd', 'r'][Math.floor(now / 520) % 4]; p.walk += dt * .7; p.moving = Math.floor(now / 520) % 2 === 0; } return; }
      p.wt -= dt; const d = Math.hypot(P.x - p.x, P.y - p.y); if (d < 2 && !p.path) { zFace(p, P); p.wt = Math.max(p.wt, 1.5); return; } if (p.wt > 0) return;
      if (p.npc) { p.wt = 5 + Math.random() * 8; if (Math.hypot(p.x - p.hx, p.y - p.hy) > 1) zGo(p, p.hx, p.hy); else if (Math.random() < .35) zGo(p, p.hx + Math.random() * 3 - 1.5, p.hy + .4); else p.dir = 'dlr'[Math.floor(Math.random() * 3)]; } else { p.wt = 2 + Math.random() * 6; const s = zRandSpot(); zGo(p, s[0], s[1]); } });
    zCars(dt, now); zChat(dt); zAskTick(dt); for (let i = ZBUB.length - 1; i >= 0; i--) { const b = ZBUB[i]; b.t += dt; if (b.t > b.life) ZBUB.splice(i, 1); }
    if (BIKE && Math.random() < dt * 2 && P.moving && f.en > 0) f.en = Math.min(EN_MAX, f.en); }
  const zFace = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y; a.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'r' : 'l') : (dy > 0 ? 'd' : 'u'); };
  const zCarY = c => zRoad(c.x / TS) * TS + (c.dir > 0 ? 13 : -9);
  function zCars(dt) { const W = 60 * TS, lt = zLight(), folk = ZPED.filter(p => !zOut(p)).map(p => [p.x * TS, p.y * TS]); folk.push([P.x * TS, P.y * TS, 1]); ZCAR.forEach(c => { let tgt = c.mx, me = 0; const y = zCarY(c), hl = c.t === 'bus' ? 30 : 18; for (const o of ZCAR) if (o !== c && o.dir === c.dir) { const d = (o.x - c.x) * c.dir; if (d > 0 && d < hl + 40) tgt = Math.min(tgt, Math.max(0, (d - hl - 24) * 1.6)); }
      for (const [fx, fy, m] of folk) { const d = (fx - c.x) * c.dir; if (d > -4 && d < hl + 30 && Math.abs(fy - y - 1) < 12) { tgt = 0; if (m) me = 1; } } if (lt) { const d = (ZX[0] * TS - c.dir * 24 - c.x) * c.dir - hl; if (d > -6 && d < 34) tgt = Math.min(tgt, Math.max(0, d * 2)); }
      c.v += Math.max(-150 * dt, Math.min(34 * dt, tgt - c.v)); if (c.v < 0) c.v = 0; c.x += c.v * c.dir * dt; if (me && c.v < 3) { c.wait += dt; if (c.wait > 1.6) { c.wait = -7; ZBUB.push({ c, l: ['嘀嘀！小心！', 'dīdī! xiǎoxīn!', 'Bíp bíp! Cẩn thận!'], t: 0, life: 2.4 }); if (!ZT) say('小心！', 'w'); see('小心', 'xiǎoxīn', 'cẩn thận'); } } else if (!me && c.wait > 0) c.wait = 0;
      if (c.dir > 0 && c.x > W + 50) c.x = -50 - Math.random() * 120; if (c.dir < 0 && c.x < -50) c.x = W + 50 + Math.random() * 120; }); }
  /* --- dân trấn tự nói chuyện --- */
  let ZCW = 4;
  function zChat(dt) { if (ZCH) { const c = ZCH; if (c.ph === 0) { c.w -= dt; if (!c.b.path || c.w < 0) { if (Math.hypot(c.a.x - c.b.x, c.a.y - c.b.y) > 3) { c.a.chat = c.b.chat = 0; ZCH = null; ZCW = 3; return; } c.ph = 1; c.b.chat = c; c.b.path = null; c.i = -1; c.w = .5; zFace(c.a, c.b); zFace(c.b, c.a); } else { stepPath(c.b, dt, 1.7); c.b.moving = !!c.b.path; } return; }
      c.b.moving = false; c.w -= dt; if (c.w > 0) return; c.i++; if (c.i >= c.L.length) { c.a.chat = c.b.chat = 0; c.a.wt = 2; c.b.wt = .5; ZCH = null; ZCW = 5 + Math.random() * 6; return; } const l = c.L[c.i], who = c.i % 2 ? c.b : c.a, life = 1.5 + l[0].length * .27; ZBUB.push({ p: who, l, t: 0, life }); c.w = life + .25; if (!ZT && !modalOpen && !DLG && Math.hypot(P.x - who.x, P.y - who.y) < 7 && !VSRC) { say(l[0], who.v); F().zh.h = (F().zh.h || 0) + 1; } return; }
    ZCW -= dt; if (ZCW > 0 || ZT || modalOpen || DLG) return; ZCW = 3; const L = ZPED.filter(p => !zOut(p) && !p.chat && !(p.hold > 0) && !p.ask && Math.hypot(P.x - p.x, P.y - p.y) < 11 && !(zDance() && ['wayi', 'p2', 'p3', 'p6'].includes(p.k))); const a = shuf(L.filter(p => !p.path || p.npc))[0]; if (!a) return; const b = L.filter(p => p !== a && !p.npc).sort((x, y) => Math.hypot(x.x - a.x, x.y - a.y) - Math.hypot(y.x - a.x, y.y - a.y))[0]; if (!b || Math.hypot(b.x - a.x, b.y - a.y) > 14) return; a.path = null; if (Math.hypot(a.x - b.x, a.y - b.y) > 1.7 && !zGo(b, a.x + (b.x > a.x ? 1.2 : -1.2), a.y + .1)) return; const z = F().zh, n = z.ai0 = ((z.ai0 == null ? -1 : z.ai0) + 1) % ZAMB.length; ZCH = { a, b, L: ZAMB[n], n, ph: 0, w: 9 }; a.chat = ZCH; b.chat = ZCH; }
  function zEaves(c) { const L = ZAMB[c.n]; if (!L) return; modal(`<h3>👂 Nghe lỏm chuyện trong trấn</h3><div class="fw-list ea">${L.map((l, i) => `<div><button class="fw-say sm" data-k="zsay" data-hz="${esc(l[0])}" data-sp="${i % 2 ? c.b.v : c.a.v}" aria-label="Nghe">🔊</button><span><b>${i % 2 ? 'B' : 'A'}:</b> <span class="zh">${zhHTML(l[0])}</span> <span class="py">${esc(l[1])}</span><br><small>${esc(l[2])}</small></span></div>`).join('')}</div><div class="fw-row"><button class="fw-btn" data-k="zkeep" data-i="${c.n}">♡ Lưu vào sổ câu</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  /* --- người lạ hỏi đường --- */
  function zAskTick(dt) { ZASKT -= dt; if (ZASKT > 0 || ZT || modalOpen || DLG || SIT || zNight()) return; ZASKT = 75 + Math.random() * 60; const p = ZPED.filter(p => !p.npc && !p.chat && !zOut(p) && Math.hypot(P.x - p.x, P.y - p.y) < 16)[0]; if (!p || P.y < 3) return; zAskSet(p); if (p.ask && Math.hypot(P.x - p.x, P.y - p.y) > 2) zGo(p, P.x + (p.x > P.x ? 1.3 : -1.3), P.y); }
  function zAskSet(p) { const C = ZASK.filter(a => ZSPOT[a[3]] && Math.abs(ZSPOT[a[3]][0] - P.x) > 5); if (!C.length) return; p.ask = C[Math.floor(Math.random() * C.length)]; p.askT = 40; }
  /* --- vẽ --- */
  function zDraw(list, now) { ZPED.forEach(p => { if (zOut(p)) return; list.push([p.y, () => { drawChar(g, 'z_' + p.k, p, false); const n = p.npc, X = p.x * TS, Y = p.y * TS - 25 + Math.sin(now / 260 + p.x) * 1.1; if (ZBUB.some(b => b.p === p) || (ZT && ZT.p === p)) return; if (p.ask) { g.fillStyle = '#2b1a0c'; g.fillRect(X - 5, Y - 6, 10, 10); g.fillStyle = '#ffd23f'; g.font = 'bold 9px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', X, Y - .6); } else if (n && Math.hypot(P.x - p.x, P.y - p.y) < 9) { const dn = (F().zh.s || {})[n.at]; g.fillStyle = '#2b1a0c'; g.fillRect(X - 6, Y - 6, 12, 8); g.fillRect(X - 1, Y + 2, 3, 2); g.fillStyle = dn ? '#d9f2d0' : '#fff'; g.fillRect(X - 5, Y - 5, 10, 6); g.fillStyle = dn ? '#2f7d46' : '#b3261e'; for (let i = 0; i < 3; i++) g.fillRect(X - 4 + i * 3, Y - 3, 2, 2); } }]); });
    const nt = F().t >= 1080 || F().t < 370; ZCAR.forEach(c => { const y = zCarY(c), s = carSpr(c.t, c.col, nt); if (c.x < camX - 70 || c.x > camX + cv.width / Z + 70) return; list.push([y / TS + .1, () => { const X = Math.round(c.x - s.width / 2), Y = Math.round(y - s.height + 6 + (c.v > 5 ? Math.floor(now / 140) % 2 * .5 : 0)); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(X + 3, Y + s.height - 3, s.width - 6, 4); if (c.dir < 0) { g.save(); g.translate(X + s.width, Y); g.scale(-1, 1); g.drawImage(s, 0, 0); g.restore(); } else g.drawImage(s, X, Y); if (nt) { const hx = c.x + c.dir * s.width / 2, gr = g.createLinearGradient(hx, 0, hx + c.dir * 46, 0); gr.addColorStop(0, 'rgba(255,236,160,.4)'); gr.addColorStop(1, 'rgba(255,236,160,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(hx, Y + s.height - 9); g.lineTo(hx + c.dir * 46, Y + s.height - 18); g.lineTo(hx + c.dir * 46, Y + s.height + 4); g.fill(); } }]); });
    list.push([997, () => ZBUB.forEach(b => { const x = b.c ? b.c.x : b.p === P ? P.x * TS : b.p.x * TS, y = b.c ? zCarY(b.c) - 18 : b.p.y * TS - 19; zBubble(x, y, b.l, Math.min(1, b.t / .15, (b.life - b.t) / .25)); })]); }
  function zBubble(x, y, l, a) { if (a <= 0) return; g.save(); g.globalAlpha = Math.min(1, a); g.translate(Math.round(x), Math.round(y)); g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = 'bold 8px "Noto Serif SC",serif'; const w1 = g.measureText(l[0]).width; g.font = '5.4px system-ui'; const w = Math.max(w1, g.measureText(l[1]).width, g.measureText(l[2]).width) + 9; g.fillStyle = '#2b1a0c'; g.fillRect(-w / 2 - 1, -27, w + 2, 27); g.fillStyle = '#fffaf0'; g.fillRect(-w / 2, -26, w, 25); g.fillStyle = '#2b1a0c'; g.fillRect(-2, 0, 5, 1); g.fillRect(-1, 1, 3, 1); g.fillStyle = '#8f1d18'; g.font = 'bold 8px "Noto Serif SC",serif'; g.fillText(l[0], 0, -17.5); g.font = '5.4px system-ui'; g.fillStyle = '#6b5a3e'; g.fillText(l[1], 0, -10.6); g.fillStyle = '#2b2112'; g.fillText(l[2], 0, -3.6); g.restore(); }
  function zNear(tx, ty) { let b = null, bd = 1.05; ZPED.forEach(p => { if (zOut(p)) return; const d = Math.hypot(p.x - tx - .5, p.y - .55 - ty - .5); if (d < bd) { bd = d; b = p; } }); return b; }
  function zTap(p) { if (ZT) return; if (p.chat && p.chat.ph && !p.npc) return zEaves(p.chat); if (p.chat) { const c = p.chat; c.a.chat = c.b.chat = 0; c.b.wt = .5; ZCH = null; ZCW = 6; for (let i = ZBUB.length - 1; i >= 0; i--) if (ZBUB[i].p === c.a || ZBUB[i].p === c.b) ZBUB.splice(i, 1); } zFace(p, P); face(Math.floor(p.x), Math.floor(p.y - .5)); if (p.ask) return zTalkAsk(p); if (p.npc) return zMenu(p); if (Math.random() < .45) { zAskSet(p); if (p.ask) return zTalkAsk(p); } const l = ZHI[Math.floor(Math.random() * ZHI.length)]; p.hold = 2.6; ZBUB.push({ p, l, t: 0, life: 2.6 }); say(l[0], p.v); see(l[0].replace(/[！？。，]/g, ''), l[1], l[2]); zKeep(l, 'pho'); }
  function zDoor(k) { const p = ZPED.find(p => p.npc && p.npc.at === k); if (!p) { const b = ZB.find(b => b.id === k); if (b) { FLOATS.push({ t: b.nm[0] + ' ' + b.nm[1], s: b.nm[2], x: P.x, y: P.y - 1.4, life: 2.4 }); say(b.nm[0], 'w'); see(b.nm[0], b.nm[1], b.nm[2]); } return; } const b = ZB.find(b => b.id === k); if (b) see(b.nm[0], b.nm[1], b.nm[2]); if (zOut(p)) return toast('🌙 Đóng cửa rồi, sáng 6:00 mở lại. 关门了 guān mén le'); p.path = null; p.hold = 3; if (Math.hypot(p.x - P.x, p.y - P.y) > 3) { p.x = p.hx; p.y = p.hy; } zTap(p); }
  /* --- hội thoại đời thường: chọn hoặc nói bằng micro; làm lại lần sau khó hơn --- */
  const zS = () => { const f = F(); if (!f.zh) f.zh = { s: {}, ph: {}, h: 0, ai: {} }; return f.zh; }, zW = ms => new Promise(r => setTimeout(r, ms)), zHz = s => String(s).replace(/[^\u3400-\u9fff]/g, ''); let ZTK = 0;
  function zKeep(l, k) { const z = zS(); if (!z.ph[l[0]]) { z.ph[l[0]] = [l[1], l[2], k]; const K0 = Object.keys(z.ph); if (K0.length > 260) delete z.ph[K0[0]]; } }
  async function zSay(z, sp) { if (!vol().v) return zW(600 + z.length * 80); let d = z.length * .3; try { const b = await vBuf(z, sp); if (b) d = b.duration * (H.S && H.S.slow ? 1.25 : 1); } catch (e) { } say(z, sp); await zW(d * 1000 + 200); }
  function zPanel() { const k = el.querySelector('.fw-talk'); k.hidden = !ZT; el.classList.toggle('talk', !!ZT); if (ZT) { hMenu(0); qFold(); } return k; }
  function zClose() { if (!ZT) return; zMicOff(); const p = ZT.p; ZT = null; if (p) { p.wt = 2; p.hold = 0; } if (el) { zPanel(); } ++SAYN; stopVoice(); H.save(); }
  const zFaceImg = p => `<i class="zf" style="background-image:url('${BASE}zf.png');background-position:${-ZKEY.indexOf(p.k) * 38}px 0"></i>`, zHead = (p, r) => `<div class="tk-h">${zFaceImg(p)}<div><b><span class="zh">${p.npc ? p.npc.n : '路人'}</span> <span class="py">${p.npc ? p.npc.py : 'lùrén'}</span></b><small>${p.npc ? esc(p.npc.vi) : 'người đi đường'}</small></div><span class="tk-p">${r || ''}</span><button data-k="zx" aria-label="Đóng">✕</button></div>`;
  const zLine = (l, sp, c) => `<div class="tk-l ${c || ''}"><button class="fw-say sm" data-k="zsay" data-hz="${esc(l[0])}" data-sp="${sp || ''}" aria-label="Nghe lại">🔊</button><div><div class="zh">${zhHTML(l[0])}</div><div class="py">${esc(l[1])}</div><div class="vi">${esc(l[2])}</div></div></div>`;
  function zMenu(p) { const z = zS(), sc = ZSC.find(s => s.k === p.npc.at), n = z.s[sc.k] || 0; ZT = { p, menu: 1, tk: ++ZTK }; zPanel().innerHTML = zHead(p, n ? '⭐'.repeat(Math.min(3, n)) : '') + zLine(['你好！', 'nǐ hǎo!', 'Xin chào!'], p.v) + `<div class="tk-o"><button data-k="zgo"><b>▶ <span class="zh">${sc.t[0]}</span> <span class="py">${esc(sc.t[1])}</span></b><small>${esc(sc.t[2])}${n === 0 ? '' : n === 1 ? ' · lần này chỉ thấy nghĩa, tự nhớ câu tiếng Trung' : ' · luyện nói lại cho quen miệng'}</small></button><button data-k="zfree"><b>💬 Nói chuyện tự do</b><small>Hỏi gì cũng được, máy đóng vai ${esc(p.npc.vi.split(' · ')[0])} trả lời</small></button>${p.k === 'zhao' && n ? '<button data-k="ztaxi"><b>🚕 Đi taxi về làng</b><small>15元 · tới ngay đầu cầu</small></button>' : ''}</div>`; say('你好！', p.v); }
  function zScene() { const p = ZT.p, sc = ZSC.find(s => s.k === p.npc.at); ZT = { p, sc, i: 0, lv: zS().s[sc.k] || 0, tr: 0, said: 0, me: [], tk: ++ZTK }; const pl = ZSPOT[sc.k]; if (pl && Math.hypot(p.x - P.x, p.y - P.y) < 3) { zFace(p, P); } zNext(); }
  async function zNext() { const t = ZT; if (!t || !t.sc) return; const L = t.sc.L, l = L[t.i]; if (!l) return zEnd(); t.ops = t.why = t.huh = null; t.line = [l[1], l[2], l[3]]; zDrawT(); await zSay(l[1], t.p.v); if (ZT !== t) return; t.i++; const n = L[t.i]; if (!n) return zEnd(); if (n[0] === 'n') return zNext(); t.goal = n[1]; t.ops = shuf(n[2].map(o => ({ o, bad: 0 }))); t.show = !t.lv; zDrawT(); }
  function zDrawT() { const t = ZT; if (!t) return; const T = t.sc.L.filter(l => l[0] === 'c').length, dn = t.sc.L.slice(0, t.i).filter(l => l[0] === 'c').length;
    const lf = (t.my ? zLine(t.my, 'me', 'me') : '') + zLine(t.line, t.p.v) + (t.why ? `<div class="tk-w">😅 ${esc(t.why)}</div>` : '') + (t.ops ? `<div class="tk-b"><button class="mic" data-k="zmic">🎙 Nói câu bạn chọn</button>${t.show ? '' : '<button data-k="zshow">👁 Xem chữ</button>'}<span class="tk-s"></span></div>` : '');
    const rt = t.ops ? `<div class="tk-g">🎯 ${esc(t.goal)}</div><div class="tk-o">${t.ops.map((q, j) => q.bad ? '' : `<button data-k="zop" data-i="${j}">${t.show ? `<b class="zh">${q.o[0]}</b> <span class="py">${esc(q.o[1])}</span><small>${esc(q.o[2])}</small>` : `<b>${esc(q.o[2].replace(/[()]/g, ''))}</b><small>nói câu này bằng tiếng Trung</small>`}</button>`).join('')}</div>` : '<div class="tk-g">…</div>';
    zPanel().innerHTML = zHead(t.p, `<span class="zh">${t.sc.t[0]}</span> <span class="py">${esc(t.sc.t[1])}</span> ${Math.min(T, dn + (t.ops ? 1 : 0))}/${T}`) + `<div class="tk-2"><div class="tk-a">${lf}</div><div class="tk-c">${rt}</div></div>`; }
  async function zPick(j, via) { const t = ZT; if (!t || !t.ops || t.busy || !t.ops[j]) return; t.busy = 1; zMicOff(); const o = t.ops[j].o; t.my = [o[0], o[1], o[2]]; if (via) t.said++; else await zSay(o[0], 'me'); if (ZT !== t) return;
    if (o[3]) { snd('ok'); zKeep(o, t.sc.k); see(o[0].replace(/[！？。，]/g, ''), o[1], o[2]); t.me.push(o); xp(1); t.ops = null; if (Array.isArray(o[4])) { t.line = o[4]; zDrawT(); await zSay(o[4][0], t.p.v); if (ZT !== t) return; } t.i++; t.busy = 0; const l = t.sc.L[t.i]; if (l) { const m = t.my; await zNext(); void m; } else zEnd(); return; }
    snd('no'); t.tr++; t.ops[j].bad = 1; const h = ZHUH[Math.floor(Math.random() * ZHUH.length)]; const ln0 = t.line; t.line = h; t.why = o[4]; t.show = true; zDrawT(); await zSay(h[0], t.p.v); if (ZT !== t) return; t.line = ln0; t.my = null; t.busy = 0; zDrawT(); }
  function zEnd() { const t = ZT, z = zS(), k = t.sc.k, n = z.s[k] = (z.s[k] || 0) + 1, f = F(), g0 = n === 1 ? 40 : 15; f.gold += g0; xp(n === 1 ? 6 : 3); t.sc.kw.forEach(w => srAdd(w[0], w[1], w[2], 1)); dProg('chat'); H.save(); snd('done'); if (!t.tr) confetti(); t.sc0 = t.sc; t.ops = null; const dn = Object.keys(z.s).length;
    zPanel().innerHTML = zHead(t.p, '⭐'.repeat(Math.min(3, n))) + `<div class="tk-2"><div class="tk-a"><div class="tk-g">🎉 Xong tình huống <span class="zh">${t.sc.t[0]}</span> <span class="py">${esc(t.sc.t[1])}</span> · ${esc(t.sc.t[2])} · 💰+${g0}${t.said ? ` · 🎙 tự nói ${t.said} câu` : ''}</div><div class="tk-b"><button class="mic" data-k="zagain">🔁 ${n === 1 ? 'Làm lại, tự nhớ câu' : 'Làm lại'}</button><button data-k="zfree">💬 Nói tự do</button><button data-k="zx">Đi tiếp</button><span class="tk-s">${dn}/${ZSC.length} tình huống trong trấn</span></div></div><div class="tk-c"><p class="tk-n">Các câu bạn vừa dùng (đã vào Sổ câu giao tiếp):</p><div class="tk-r">${t.me.map(o => `<button data-k="zsay" data-hz="${esc(o[0])}" data-sp="me">🔊 <span class="zh">${o[0]}</span> <span class="py">${esc(o[1])}</span><small>${esc(o[2])}</small></button>`).join('')}</div></div></div>`; }
  function zTalkAsk(p) { const a = p.ask, d = ZSPOT[a[3]][0] - P.x, ok = d < 0 ? 'l' : 'r'; ZT = { p, ask: 1, ok, tk: ++ZTK }; zPanel().innerHTML = zHead(p, 'hỏi đường') + zLine(a, p.v) + `<div class="tk-g">🎯 Nhìn bản đồ quanh bạn rồi chỉ đường giúp họ</div><div class="tk-o">${['l', 'r', 'n'].map(k => `<button data-k="zdir" data-i="${k}"><b class="zh">${ZDIR[k][0]}</b> <span class="py">${ZDIR[k][1]}</span><small>${ZDIR[k][2]}</small></button>`).join('')}</div>`; say(a[0], p.v); see(a[0].replace(/[！？。，]/g, ''), a[1], a[2]); }
  async function zDirAns(k) { const t = ZT, p = t && t.p; if (!t || !t.ask || t.busy) return; t.busy = 1; const l = ZDIR[k]; zKeep(p.ask, 'lu'); zKeep(l, 'lu'); await zSay(l[0], 'me'); if (ZT !== t) return; const r = ZASKR[k === 'n' ? 'na' : k === t.ok ? 'ok' : 'no'], good = k === t.ok; if (good) { F().gold += 10; xp(2); snd('coin'); } zPanel().innerHTML = zHead(p, 'hỏi đường') + zLine(l, 'me', 'me') + zLine(r, p.v) + `<div class="tk-g">${good ? '✅ Chỉ đúng rồi! 💰+10' : k === 'n' ? 'Không biết thì nói thật, lịch sự như vậy là được.' : `Chỗ đó ở bên ${t.ok === 'l' ? 'TRÁI: 左边 zuǒbian' : 'PHẢI: 右边 yòubian'} so với bạn.`}</div><div class="tk-b"><button class="mic" data-k="zx">Đi tiếp ▸</button></div>`; const to = ZSPOT[p.ask[3]]; p.ask = null; await zSay(r[0], p.v); if (good) zGo(p, to[0], to[1]); }
  /* --- micro --- */
  function zMsg(m) { const s = el.querySelector('.fw-talk .tk-s'); if (s) s.textContent = m; }
  function zMicOff() { const t = ZT; if (!t || !t.rec) return; t.rec = 0; t.mt = (t.mt || 0) + 1; try { Speech.abort(); } catch (e) { } duckEnd(); const b = el.querySelector('.fw-talk .mic'); if (b) { b.classList.remove('on'); b.textContent = '🎙 Nói'; } }
  function zMic() { const t = ZT; if (!t || t.busy) return; sttWarm(); if (t.rec) { try { Speech.stop(); } catch (e) { } return; } if (!window.Speech) return zMsg('Máy này chưa nhận giọng. Bấm một câu nhé.'); ++SAYN; stopVoice(); ac(); t.rec = 1; const mt = t.mt = (t.mt || 0) + 1, live = () => ZT === t && t.mt === mt, b = el.querySelector('.fw-talk .mic'); if (b) { b.classList.add('on'); b.textContent = '⏹ Đang nghe…'; } zMsg('Nói xong thì dừng một chút'); if (BUS) { const q = AC.currentTime; duckTo(BUS.dk, 0, q, .03); duckTo(BUS.dfx, 0, q, .03); }
    const end = () => { t.rec = 0; duckEnd(); const b = el.querySelector('.fw-talk .mic'); if (b) { b.classList.remove('on'); b.textContent = '🎙 Nói lại'; } }, bad = m => { if (!live()) return; end(); zMsg(m); }, got = s => { if (!live()) return; end(); s = String(s || '').replace(/[0-9]/g, d => '零一二三四五六七八九'[d]); if (!zHz(s)) return zMsg('🤔 Chưa nghe ra tiếng Trung, thử lại nhé'); zHeard(s); };
    const rec = () => Speech.listenRec({ max: 12000, silence: 1200, onDone: async ({ blob, spoke }) => { if (!live()) return; if (!blob || !spoke) return bad('🤫 Chưa nghe thấy gì, nói to hơn nhé'); zMsg('👂 Đang nghe lại…'); try { const j = await fetch(window.HOC_API + 'stt?t=', { method: 'POST', body: blob, signal: AbortSignal.timeout(25000) }).then(r => r.json()); got(j.text); } catch (e) { bad('⚠️ Mạng chậm, thử lại hoặc bấm một câu'); } }, onError: m => bad('🎙️ ' + m) });
    if (Speech.isIOS && window.HOC_API && Speech.canRec()) return rec(); if (Speech.hasAny()) { let pt = ''; const h = Speech.listen({ lang: 'zh-CN', force: true, noRec: true, max: 12000, onPartial: s => { if (live() && s) { pt = s; zMsg('🎙 ' + s); } }, onDone: ({ alts }) => got((alts && alts[0]) || pt), onError: m => { if (window.HOC_API && Speech.canRec()) return live() && rec(); bad('🎙️ ' + (m || 'Chưa bật được micro')); } }); if (!h) bad('🎙️ Chưa bật được micro'); return; } if (window.HOC_API && Speech.canRec()) return rec(); bad('Máy này chưa nhận giọng. Bấm một câu nhé.'); }
  function zHeard(s) { const t = ZT; if (!t) return; if (t.free) return zSend(s); if (!t.ops) return; let bi = -1, bp = 0; t.ops.forEach((q, j) => { if (q.bad) return; let r = 0; try { r = Speech.score(zHz(q.o[0]), [s]).pct; } catch (e) { } if (r > bp) { bp = r; bi = j; } }); if (bi >= 0 && bp >= 55) { zMsg(`🎙 “${s}” · khớp ${bp}%`); return zPick(bi, 1); } zMsg(`Máy nghe: “${s}”. Chưa khớp câu nào, nói lại hoặc bấm một câu.`); }
  /* --- nói tự do với AI đóng vai --- */
  async function zAi(prompt) { // 23/12: bản riêng hỏi máy nhà (HOC_FETCH tự tìm lại địa chỉ khi đứt), bản Claude hỏi Claude
    if (!window.HOC_STANDALONE) { const s = H.ai && await H.ai(); if (!s || !s.json) throw Error('offline'); return s.json(prompt, { cache: false }); }
    const ask1 = (async () => { const r = await window.HOC_FETCH('ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt, json: true }) }, 25000); if (!r.ok) throw Error('ai ' + r.status); const t = String((await r.json()).text || ''), a = t.indexOf('{'), b = t.lastIndexOf('}'); return JSON.parse(t.slice(a, b + 1)); })();
    return window.HOC_API ? ask1 : Promise.race([ask1, new Promise((_, no) => setTimeout(() => no(Error('offline')), 6000))]); } // đang mất nối: không bắt người chơi chờ, việc tìm lại vẫn chạy nền
  /* câu có sẵn khi không hỏi được AI: [khoá, mẫu nhận câu, câu người chơi hỏi, câu đáp] */
  const ZOFF = [
    ['bye', /再见|拜拜|走了|tạm biệt|bye/i, ['我要走了，再见！', 'wǒ yào zǒu le, zàijiàn!', 'Tôi phải đi rồi, tạm biệt!'], ['慢走，明天见！', 'màn zǒu, míngtiān jiàn!', 'Đi cẩn thận nhé, mai gặp!']],
    ['tks', /谢|cảm ơn/i, null, ['不客气！', 'bú kèqi!', 'Không có gì!']],
    ['name', /名字|叫什么|tên/i, ['你叫什么名字？', 'nǐ jiào shénme míngzi?', 'Bạn tên là gì?'], n => [`大家都叫我${n.n}。你呢？`, `dàjiā dōu jiào wǒ ${n.py}. nǐ ne?`, `Mọi người đều gọi tôi là ${n.vi.split(' · ')[0]}. Còn bạn?`]],
    ['from', /哪里人|哪国|越南|việt nam|người (nước|ở)/i, ['你是哪里人？', 'nǐ shì nǎlǐ rén?', 'Bạn là người ở đâu?'], ['我是青河镇人。你呢？', 'wǒ shì Qīnghé zhèn rén. nǐ ne?', 'Tôi là người trấn Thanh Hà. Còn bạn?']],
    ['home', /几口人|家人|爸|妈|gia đình|mấy người/i, ['你家有几口人？', 'nǐ jiā yǒu jǐ kǒu rén?', 'Nhà bạn có mấy người?'], ['我家有四口人。你家呢？', 'wǒ jiā yǒu sì kǒu rén. nǐ jiā ne?', 'Nhà tôi có bốn người. Nhà bạn thì sao?']],
    ['cn', /中文|汉语|学习|tiếng trung/i, ['我在学中文。', 'wǒ zài xué Zhōngwén.', 'Tôi đang học tiếng Trung.'], ['你说得很好！慢慢来。', 'nǐ shuō de hěn hǎo! mànmàn lái.', 'Bạn nói tốt lắm! Cứ từ từ.']],
    ['eat', /吃|饭|(^|\s)ăn|cơm/i, ['你吃饭了吗？', 'nǐ chīfàn le ma?', 'Bạn ăn cơm chưa?'], ['我吃了面条，很好吃！你呢？', 'wǒ chī le miàntiáo, hěn hǎochī! nǐ ne?', 'Tôi ăn mì rồi, ngon lắm! Còn bạn?']],
    ['drink', /喝|茶|咖啡|uống|trà/i, ['你想喝什么？', 'nǐ xiǎng hē shénme?', 'Bạn muốn uống gì?'], ['我想喝热茶。你呢？', 'wǒ xiǎng hē rè chá. nǐ ne?', 'Tôi muốn uống trà nóng. Còn bạn?']],
    ['tq', /天气|冷|热|下雨|下雪|thời tiết|lạnh|nóng|mưa/i, ['今天冷吗？', 'jīntiān lěng ma?', 'Hôm nay lạnh không?'], ['有点儿冷，多穿衣服。', 'yǒudiǎnr lěng, duō chuān yīfu.', 'Hơi lạnh đấy, mặc thêm áo nhé.']],
    ['busy', /忙|累|工作|上班|bận|mệt|làm việc/i, ['你今天忙吗？', 'nǐ jīntiān máng ma?', 'Hôm nay bạn bận không?'], ['有点儿忙，可是很高兴。你呢？', 'yǒudiǎnr máng, kěshì hěn gāoxìng. nǐ ne?', 'Hơi bận, nhưng rất vui. Còn bạn?']],
    ['like', /喜欢|爱好|thích/i, ['你喜欢做什么？', 'nǐ xǐhuan zuò shénme?', 'Bạn thích làm gì?'], ['我喜欢看电影，也喜欢喝茶。你呢？', 'wǒ xǐhuan kàn diànyǐng, yě xǐhuan hē chá. nǐ ne?', 'Tôi thích xem phim, cũng thích uống trà. Còn bạn?']],
    ['go', /去|哪儿|哪里|đi đâu|muốn đi/i, ['你想去哪儿？', 'nǐ xiǎng qù nǎr?', 'Bạn muốn đi đâu?'], ['我想去公园走走。你呢？', 'wǒ xiǎng qù gōngyuán zǒuzou. nǐ ne?', 'Tôi muốn ra công viên đi dạo. Còn bạn?']],
    ['hi', /你好|您好|早上好|chào/i, null, ['你好！很高兴认识你。', 'nǐ hǎo! hěn gāoxìng rènshi nǐ.', 'Xin chào! Rất vui được quen bạn.']]];
  const ZNOVI = 'câu bạn vừa nói'; // không có AI thì chưa dịch được: hiện vậy, không cất vào sổ câu
  function zOff(s, t) { const q = ZOFF.find(r => r[1].test(s)), u = t.used = t.used || {}, n = t.p.npc, a = !q ? ['不好意思，我没听清楚。', 'bù hǎoyìsi, wǒ méi tīng qīngchu.', 'Xin lỗi, tôi nghe chưa rõ.'] : typeof q[3] === 'function' ? q[3](n) : q[3], me = ZOFF.find(r => r[2] && zHz(r[2][0]) === zHz(s));
    if (q) u[q[0]] = 1; let L = ZOFF.filter(r => r[2] && r[0] !== 'bye' && !u[r[0]]); if (L.length < 2) { t.used = q ? { [q[0]]: 1 } : {}; L = ZOFF.filter(r => r[2] && r[0] !== 'bye' && !t.used[r[0]]); } const h = shuf(L).slice(0, 2); if (Object.keys(u).length > 4) h[1] = ZOFF[0];
    return { off: 1, zh: a[0], py: a[1], vi: a[2], me_vi: me ? me[2][2] : zHz(s) ? ZNOVI : '', fix: null, hints: h.map(r => ({ zh: r[2][0], py: r[2][1], vi: r[2][2] })) }; }
  const zWhy = e => { const c = e && e.code, o = window.HOC_STANDALONE ? window.HOC_AI_OFF : ''; return /token/.test(o || '') ? '🔑 Trình duyệt này chưa có khoá nối máy nhà nên tạm đáp bằng câu có sẵn. Mở link có khoá trong Telegram một lần là được.' : o === 'offline' || !window.HOC_STANDALONE && !c ? '📴 Đang mất nối nên tạm đáp bằng câu có sẵn. Game tự nối lại.' : c === 'not_granted' ? '🔒 Claude chưa được phép trả lời ở đây nên tạm đáp bằng câu có sẵn.' : c === 'rate_limited' ? '⏳ Claude đang hết lượt nên tạm đáp bằng câu có sẵn.' : '🐢 AI đang chậm nên tạm đáp bằng câu có sẵn. Cứ nói tiếp nhé.'; };
  function zFree() { const p = ZT.p; zMicOff(); ZT = { p, free: 1, tk: ++ZTK, log: [['n', '你好！想聊什么？', 'nǐ hǎo! xiǎng liáo shénme?', 'Chào bạn! Muốn nói chuyện gì nào?']], hints: [['你今天忙吗？', 'nǐ jīntiān máng ma?', 'Hôm nay bạn bận không?'], ['你喜欢做什么？', 'nǐ xǐhuan zuò shénme?', 'Bạn thích làm gì?']] }; zDrawF(); say('你好！想聊什么？', p.v); }
  function zDrawF(st) { const t = ZT; if (!t || !t.free) return; zPanel().innerHTML = zHead(t.p, '💬 tự do') + `<div class="tk-2"><div class="tk-a tk-f">${t.log.slice(-7).map(l => l[0] === 'fix' ? `<div class="tk-w">💡 ${esc(l[4] || '')} <span class="zh">${esc(l[1])}</span> <span class="py">${esc(l[2])}</span> · ${esc(l[3])}</div>` : zLine([l[1], l[2] || PYX(l[1]), l[3] || ''], l[0] === 'me' ? 'me' : t.p.v, l[0] === 'me' ? 'me' : '')).join('')}${t.busy ? '<div class="tk-g">…</div>' : ''}</div><div class="tk-c">${t.hints && !t.busy ? `<div class="tk-o two">${t.hints.map((h, i) => `<button data-k="zhint" data-i="${i}"><b class="zh">${esc(h[0])}</b> <span class="py">${esc(h[1])}</span><small>${esc(h[2])}</small></button>`).join('')}</div>` : ''}<div class="tk-b"><button class="mic" data-k="zmic">🎙 Nói</button><input class="tk-i" placeholder="hoặc gõ (tiếng Trung, tiếng Việt đều được)" maxlength="80"><button data-k="zsend">Gửi</button><span class="tk-s">${esc(st || '')}</span></div></div></div>`; const b = el.querySelector('.tk-f'); if (b) b.scrollTop = 1e5; const i = el.querySelector('.tk-i'); if (i) i.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') zSend(i.value); }); }
  async function zSend(s, h) { const t = ZT; s = String(s || '').trim().slice(0, 80); if (!t || !t.free || t.busy || !s) return; const z = zS(), day = H.today; z.ai = z.ai && z.ai.d === day ? z.ai : { d: day, n: 0 }; if (z.ai.n >= 60) return zDrawF('Hôm nay nói nhiều rồi, mai nói tiếp nhé'); t.busy = 1; t.log.push(['me', s, h ? h[1] : zHz(s) ? PYX(s) : '', h ? h[2] : '']); const me = t.log[t.log.length - 1]; zDrawF();
    const n = t.p.npc, kn = Object.keys(srV()).slice(-90).join(' '), sc = ZSC.find(q => q.k === n.at), pr = `GAME ĐI LÀM (đường trả lời nhanh của máy nhà)\nBạn đóng vai một người Trung Quốc đời thường trong trò chơi học tiếng Trung cho người Việt.\nVAI: ${n.n} (${n.vi}), ở thị trấn nhỏ 青河镇. Nơi làm: ${sc ? sc.t[2] : ''}. Người chơi: 阮明, người Việt, trình độ HSK1.\nTỪ ĐÃ HỌC: ${kn}\nHỘI THOẠI:\n${t.log.filter(l => l[0] !== 'fix').slice(-9).map(l => (l[0] === 'me' ? 'Người chơi: ' : n.n + ': ') + l[1]).join('\n')}\nQUY TẮC: trả lời tự nhiên như người thật, thân thiện, khẩu ngữ, 1 câu tối đa 16 chữ Hán, dùng từ đơn giản, thường hỏi lại một câu để nói tiếp. Nếu người chơi viết tiếng Việt thì hiểu ý và đáp bằng tiếng Trung, đưa câu tiếng Trung tương ứng vào "fix". Nếu câu tiếng Trung của người chơi sai hoặc chưa tự nhiên thì sửa trong "fix" (chữ có thể do máy nhận giọng nhầm đồng âm, bỏ qua lỗi đó); đúng thì "fix" là null. Không nói chuyện người lớn, chính trị hay đòi thông tin cá nhân.\nTrả JSON: {"zh":"câu đáp","py":"pinyin có dấu","vi":"nghĩa tiếng Việt","me_vi":"nghĩa tiếng Việt câu người chơi vừa nói","fix":{"zh":"câu đúng","py":"...","vi":"nghĩa","why":"giải thích ngắn bằng tiếng Việt"} hoặc null,"hints":[{"zh":"gợi ý câu người chơi có thể nói tiếp","py":"...","vi":"..."},{"zh":"...","py":"...","vi":"..."}]}`;
    let v = null, st = ''; try { v = await zAi(pr); if (!v || !zHz(v.zh)) throw Error('ai'); z.ai.n++; } catch (e) { st = zWhy(e); v = zOff(s, t); } if (ZT !== t) return; t.busy = 0; const S = x => String(x || '').slice(0, 120); me[3] = me[3] || S(v.me_vi); if (v.fix && zHz(v.fix.zh) && zHz(v.fix.zh) !== zHz(s)) { t.log.push(['fix', S(v.fix.zh), S(v.fix.py), S(v.fix.vi), S(v.fix.why)]); zKeep([S(v.fix.zh), S(v.fix.py), S(v.fix.vi)], 'free'); } else if (zHz(s).length > 1 && me[3] && me[3] !== ZNOVI) zKeep([s, me[2], me[3]], 'free'); t.log.push(['n', S(v.zh), S(v.py) || PYX(v.zh), S(v.vi)]); t.hints = (Array.isArray(v.hints) ? v.hints : []).filter(h => h && zHz(h.zh)).slice(0, 2).map(h => [S(h.zh), S(h.py), S(h.vi)]); xp(1); t.n = (t.n || 0) + 1; if (t.n === 3) dProg('chat'); H.save(); zDrawF(st); say(S(v.zh), t.p.v); }
  /* --- sổ câu giao tiếp --- */
  function zBook() { const z = zS(), P0 = z.ph || {}, G = {}; Object.entries(P0).forEach(([h, v]) => (G[v[2]] = G[v[2]] || []).push([h, v[0], v[1]])); const nm = k => { const s = ZSC.find(s => s.k === k); return s ? `<span class="zh">${s.t[0]}</span> <span class="py">${esc(s.t[1])}</span> · ${esc(s.t[2])}` : { pho: 'Chào hỏi ngoài phố', lu: 'Chỉ đường', ea: 'Nghe lỏm', free: 'Nói chuyện tự do' }[k] || 'Khác'; }, n = Object.keys(P0).length;
    modal(`<h3>💬 <span class="zh">口语本</span> <span class="py">kǒuyǔběn</span> · Sổ câu giao tiếp (${n} câu)</h3><p>Tình huống đã làm ở trấn Thanh Hà: <b>${Object.keys(z.s).length}/${ZSC.length}</b>. Câu nào bạn nói hoặc nghe được trong trấn đều nằm ở đây.</p>${n >= 4 ? '<div class="fw-row"><button class="fw-btn" data-k="zq">🔁 Ôn câu</button><button class="fw-btn alt" data-k="pys" data-i="phr">🎤 Đọc theo</button></div>' : ''}${Object.keys(G).map(k => `<p><b>${nm(k)}</b></p><div class="fw-list ea">${G[k].map(l => `<div><button class="fw-say sm" data-k="zsay" data-hz="${esc(l[0])}" data-sp="me" aria-label="Nghe">🔊</button><span><span class="zh">${esc(l[0])}</span> <span class="py">${esc(l[1])}</span><br><small>${esc(l[2])}</small></span></div>`).join('')}</div>`).join('') || '<p>Chưa có câu nào. Đi qua cây cầu phía đông làng là tới trấn Thanh Hà, gặp ai cũng nói chuyện được.</p>'}<button class="fw-btn alt" data-k="x">Đóng</button>`); }
  function zQuiz() { const L = Object.entries(zS().ph).map(([h, v]) => ({ hz: h, py: v[0], vi: v[1] })), Q0 = shuf(L).slice(0, 6), pool = L.length >= 5 ? L : L.concat(ZSC[0].L.filter(l => l[0] === 'c').flatMap(l => l[2]).map(o => ({ hz: o[0], py: o[1], vi: o[2] }))); let i = 0, ok = 0; const go = () => { if (i >= Q0.length) { xp(3); dProg('chat'); snd('done'); return modal(`<h3>💬 Ôn xong ${Q0.length} câu</h3><p>Đúng ngay: <b>${ok}/${Q0.length}</b></p><div class="fw-row"><button class="fw-btn" data-k="zq">Ôn tiếp ▸</button><button class="fw-btn alt" data-k="zbook">Sổ câu</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); } ask(Q0[i], `💬 Ôn câu giao tiếp · ${i + 1}/${Q0.length}`, r => { if (r) ok++; i++; go(); }, pool, ['pick', 'listen', 'mean'][i % 3]); }; go(); }
  /* --- xe đạp chung + taxi --- */
  function zBike() { if (BIKE) return zBikeOff(); BIKE = 1; hudS = ''; snd('ok'); say('扫码骑车', 'w'); FLOATS.push({ t: '扫码骑车 sǎo mǎ qí chē', s: 'quét mã, đi xe', x: P.x, y: P.y - 1.6, life: 2.4 }); see('骑车', 'qí chē', 'đi xe đạp'); const b = el.querySelector('.fw-bike'); if (b) b.hidden = false; }
  function zBikeOff() { BIKE = 0; hudS = ''; const b = el && el.querySelector('.fw-bike'); if (b) b.hidden = true; say('还车', 'w'); FLOATS.push({ t: '还车 huán chē', s: 'trả xe', x: P.x, y: P.y - 1.6, life: 1.8 }); }
  function zTaxi() { const f = F(); if (f.gold < 15) return zMsg('Chưa đủ 15元'); f.gold -= 15; f.t += 10; zClose(); snd('coin'); warp({ to: 'out', tx: 57, ty: 7, dir: 'l' }); say('慢走！', 'zhang'); toast('🚕 Về tới làng Thanh Sơn · 慢走 màn zǒu (đi cẩn thận nhé)'); }
  function zHello() { const f = F(); zS(); const first = !f.q.zhen; f.q.zhen = 1; titleCard('青河镇', '<span class="py">Qīnghé zhèn</span>', 'Trấn Thanh Hà', 2600); if (first) { say('欢迎来到青河镇！', 'w'); see('镇', 'zhèn', 'thị trấn'); setTimeout(() => toast('🏙️ Ai có dấu 💬 thì bấm để nói chuyện, dùng 🎙 được. Hai người đang nói chuyện: bấm để nghe lỏm. 🚲 mượn xe ven đường', 7000), 2700); } H.save(); }

  /* ================= 记忆花园 vườn ký ức + thẻ kỷ niệm (22/12): mỗi từ trong sổ ôn là một bông hoa ================= */
  /* --- hoa: 8 loài × 7 bậc lớn (theo bậc nhớ) × tươi/héo, vẽ bằng mã, canvas 16×26, gốc ở y = 24 --- */
  const FSP = [ // [cánh, cánh đậm, nhuỵ, dáng]
    ['#ff8fb3', '#d94f7f', '#ffe27a', 'round'], ['#ffffff', '#d5dcea', '#ffc83d', 'daisy'], ['#ffb03a', '#e07b18', '#7a3d12', 'sun'], ['#b48cff', '#7d55d6', '#ffe9a8', 'spike'],
    ['#ff5a4d', '#bf2b2b', '#ffd23f', 'tulip'], ['#7ec8ff', '#3b86d1', '#fff3b0', 'daisy'], ['#ffd84a', '#dba012', '#c96a12', 'round'], ['#ff9f7a', '#dd5f45', '#fff0b8', 'tulip'] ];
  const FLC = {};
  function flowerSpr(sp, st, wilt) {
    const key = sp + '_' + st + (wilt ? 'w' : ''); if (FLC[key]) return FLC[key]; const c = document.createElement('canvas'); c.width = 16; c.height = 26; const x = c.getContext('2d'), S = FSP[sp], p = (a, b, w, h, cl) => { x.fillStyle = cl; x.fillRect(a, b, w, h); }, L1 = '#2f7d32', L2 = '#4fa336', L3 = '#8fd14f';
    const head = (cx, cy, r) => { const [A1, A2, C] = S; if (S[3] === 'round') { p(cx - r, cy - r + 1, r * 2 + 1, r * 2 - 1, A1); p(cx - r + 1, cy - r, r * 2 - 1, r * 2 + 1, A1); p(cx - r, cy + 1, r * 2 + 1, r - 1, A2); p(cx - r + 1, cy + r, r * 2 - 1, 1, A2); p(cx - 1, cy - 1, 2, 2, C); if (r > 2) { p(cx - 2, cy - 2, 1, 1, '#fff'); p(cx + 1, cy, 1, 2, A2); } }
      else if (S[3] === 'daisy') { p(cx - r, cy, r * 2 + 1, 1, A1); p(cx, cy - r, 1, r * 2 + 1, A1); p(cx - r + 1, cy - r + 1, r - 1 || 1, r - 1 || 1, A1); p(cx + 1, cy - r + 1, r - 1 || 1, r - 1 || 1, A1); p(cx - r + 1, cy + 1, r - 1 || 1, r - 1 || 1, A2); p(cx + 1, cy + 1, r - 1 || 1, r - 1 || 1, A2); p(cx - 1, cy - 1, r > 2 ? 3 : 2, r > 2 ? 3 : 2, C); }
      else if (S[3] === 'sun') { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r), 1, 1, A2); } p(cx - r + 1, cy - r + 1, r * 2 - 1, r * 2 - 1, A1); const q = Math.max(1, r - 1); p(cx - q + 1, cy - q + 1, q * 2 - 1, q * 2 - 1, C); }
      else if (S[3] === 'spike') { const h = r * 2 + 3; for (let i = 0; i < h; i++) { const w = i < 2 ? 1 : i % 2 ? 3 : 2; p(cx - (w >> 1), cy - r - 1 + i, w, 1, i % 3 === 2 ? A2 : A1); } p(cx, cy - r - 1, 1, 1, C); }
      else { p(cx - r + 1, cy - r, 1, 2, A1); p(cx, cy - r - 1, 1, 2, A1); p(cx + r - 1, cy - r, 1, 2, A1); p(cx - r + 1, cy - r + 1, r * 2 - 1, r + 1, A1); p(cx - r + 1, cy + 1, r * 2 - 1, 1, A2); p(cx - r + 2, cy + 2, Math.max(1, r * 2 - 3), 1, A2); if (r > 2) p(cx - 1, cy - 1, 1, 2, '#fff'); } };
    const stem = (x0, y0) => p(x0, y0, 1, 24 - y0, L1), leaf = (a, b, d) => { p(d > 0 ? a + 1 : a - 3, b, 3, 1, L3); p(d > 0 ? a + 1 : a - 3, b + 1, 3, 1, L2); p(d > 0 ? a + 3 : a - 4, b - 1, 2, 1, L3); };
    if (st === 0) { stem(8, 21); p(6, 20, 2, 1, L3); p(9, 19, 2, 1, L3); p(6, 21, 2, 1, L2); }
    else if (st === 1) { stem(8, 18); leaf(8, 19, 1); leaf(8, 21, -1); p(7, 16, 3, 2, L3); }
    else if (st === 2) { stem(8, 14); leaf(8, 20, 1); leaf(8, 18, -1); leaf(8, 16, 1); p(7, 12, 3, 3, L2); p(8, 11, 1, 2, L3); }
    else if (st === 3) { stem(8, 12); leaf(8, 20, -1); leaf(8, 17, 1); p(7, 10, 3, 3, L2); p(7, 8, 3, 3, S[0]); p(8, 7, 1, 1, S[1]); }
    else if (st === 4) { stem(8, 11); leaf(8, 20, 1); leaf(8, 17, -1); head(8, 9, 2); }
    else if (st === 5) { stem(8, 9); leaf(8, 20, -1); leaf(8, 17, 1); p(5, 15, 1, 9, L1); head(5, 13, 1); head(8, 7, 3); }
    else { stem(8, 8); p(4, 14, 1, 10, L1); p(12, 13, 1, 11, L1); leaf(8, 21, 1); leaf(8, 19, -1); leaf(8, 16, 1); head(4, 13, 2); head(12, 12, 2); head(8, 6, 3); p(6, 22, 5, 2, L2); }
    if (wilt) { const d = x.getImageData(0, 0, 16, 26), o = x.createImageData(16, 26); for (let y = 0; y < 26; y++) for (let i = 0; i < 16; i++) { const k = (y * 16 + i) * 4; if (!d.data[k + 3]) continue; const h = Math.max(0, 20 - y), X = Math.min(15, i + Math.round(h * h / 62)), Y = Math.min(25, y + Math.round(h * .36)), q = (Y * 16 + X) * 4, g2 = d.data[k] * .3 + d.data[k + 1] * .5 + d.data[k + 2] * .2; o.data[q] = d.data[k] * .42 + g2 * .32 + 34; o.data[q + 1] = d.data[k + 1] * .4 + g2 * .24 + 20; o.data[q + 2] = d.data[k + 2] * .4 + g2 * .12 + 12; o.data[q + 3] = 255; } x.putImageData(o, 0, 0); }
    outline(c); return (FLC[key] = c); }
  const GBED = [[39, 10, 4, 2.6], [38.5, 21, 4.6, 3], [32.4, 15.5, 2.6, 2.7], [31, 6.6, 4.4, 2.5], [31, 25, 5.2, 2.2], [22, 5.8, 5.4, 2.4], [20, 25.6, 5.6, 2.2], [13, 6.6, 4.2, 2.5], [13.6, 15.5, 2.2, 2.7], [10, 24.6, 4.2, 2.5], [5.6, 9, 2.9, 3.2], [4.8, 20.4, 2.6, 3.2]];
  function buildYuan() {
    const m = mk('yuan', 46, 30), R = rnd(57); m.entry = [43, 15]; const solid = (x, y) => { if (inB(m, x, y)) m.sol[y * m.W + x] = 1; };
    const PT = [[46, 15.5], [38.5, 15.5], [34, 11.6], [27, 10], [20, 9.4], [13, 10.6], [9.4, 15.4], [12.4, 20.2], [19, 22], [27, 21.7], [34, 19.6], [38.5, 15.5]]; // đường vòng quanh hồ
    for (let i = 0; i < PT.length - 1; i++) { const [a, b] = PT[i], [c, d] = PT[i + 1], n = Math.ceil(Math.hypot(c - a, d - b) * 3); for (let j = 0; j <= n; j++) { const X = a + (c - a) * j / n, Y = b + (d - b) * j / n; for (let y = Math.floor(Y - 1); y <= Y + 1; y++) for (let x = Math.floor(X - 1); x <= X + 1; x++) if (inB(m, x, y) && Math.hypot(x + .5 - X, y + .5 - Y) < 1.02) m.G[y][x] = 'p'; } }
    for (let y = 0; y < m.H; y++) for (let x = 0; x < m.W; x++) { const a = Math.atan2(y - 15.5, x - 22.5), d = ((x + .5 - 22.5) / 6.4) ** 2 + ((y + .5 - 15.6) / 3.5) ** 2; if (d < 1 + .16 * Math.sin(a * 3 + 1)) { m.G[y][x] = 'w'; solid(x, y); m.int[K(x, y)] = { a: 'water' }; } }
    const obj = (sheet, sx, sy, w, h, x, y, a, all) => { const e = { t: 'spr', sheet, sx, sy, w, h, x, y, by: y + h }; m.ent.push(e); for (let i = 0; i < w; i++) { solid(x + i, y + h - 1); if (a) for (let j = all ? 0 : h - 1; j < h; j++) m.int[K(x + i, y + j)] = a; } return e; };
    [[40, 13], [17, 7], [9, 21], [29, 22], [30, 11]].forEach(([x, y]) => { if (m.G[y + 1][x] !== 'g') return; obj('elem', 6, 3, 1, 2, x, y, { a: 'lbl', k: ['lamp'] }, 1); m.lights.push([x + .5, y + .7, 3.4]); });
    obj('elem', 2, 10, 3, 1, 21, 20, { a: 'lbl', k: ['chair'] }); obj('elem', 0, 2, 1, 1, 42, 13, { a: 'gds' });
    { const s = XMAS ? [4, 5] : [0, 2], e = obj('nature', s[0], s[1], 4, 3, 3, 13, { a: 'gtree' }, 1); e.tr = 1; } // cây của bà
    const taken = (x, y) => !inB(m, x, y) || m.G[y][x] !== 'g' || m.sol[y * m.W + x] || m.int[K(x, y)];
    m.slot = []; m.slk = {}; GBED.forEach(([cx, cy, rx, ry]) => { const L = []; for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const d = ((x + .5 - cx) / rx) ** 2 + ((y + .5 - cy) / ry) ** 2; if (d > 1 || x < 2 || y < 2 || x > m.W - 3 || y > m.H - 3 || taken(x, y) || R() < .1 + .16 * Math.abs(Math.sin(x * 1.7 + y * 2.3))) continue; L.push([x, y, d + R() * .3, Math.round((R() - .5) * 11), Math.round((R() - .5) * 9)]); } L.sort((a, b) => a[2] - b[2]).forEach(p => { m.slk[K(p[0], p[1])] = m.slot.length; m.slot.push([p[0], p[1], p[3], p[4]]); }); });
    const green = XMAS ? [[8, 0], [10, 0], [12, 0]] : [[0, 0], [2, 0], [16, 0], [18, 0], [6, 0]], tree = (x, y) => { for (let j = y; j < y + 2; j++) for (let i = x; i < x + 2; i++) if (taken(i, j) || m.slk[K(i, j)] != null) return; const s = green[Math.floor(R() * green.length)]; m.ent.push({ t: 'spr', sheet: 'nature', tr: 1, sx: s[0], sy: s[1], w: 2, h: 2, x, y, by: y + 2 }); solid(x, y + 1); solid(x + 1, y + 1); };
    for (let x = 0; x < m.W; x += 2) { tree(x, R() < .4 ? 1 : 0); tree(Math.min(m.W - 2, x + (R() < .3 ? 1 : 0)), m.H - 2 - (R() < .4 ? 1 : 0)); } for (let y = 2; y < m.H - 2; y += 2) { tree(0, y); if (y < 12 || y > 17) tree(m.W - 2, y); }
    for (let x = 0; x < m.W; x++) { solid(x, 0); solid(x, m.H - 1); } for (let y = 0; y < m.H; y++) { solid(0, y); if (y < 14 || y > 16) solid(m.W - 1, y); }
    for (let y = 2; y < m.H - 1; y++) for (let x = 1; x < m.W - 1; x++) { if (taken(x, y) || m.slk[K(x, y)] != null) continue; const r = R(); if (r < .12) m.deco.push(['fdetail', Math.floor(R() * 8), XMAS ? 3 : 2, x, y]); else if (r < .15) m.deco.push(['nature', [0, 1, 2, 6][Math.floor(R() * 4)], 10, x, y]); }
    m.warps = [{ x0: 45, x1: 45, y0: 14, y1: 16, to: 'out', tx: 2, ty: 7, dir: 'r' }]; return m; }
  function carveGate(m) { // cổng vườn ở phía tây nhà bà
    const hit = e => e.x <= 3 && e.x + e.w - 1 >= 0 && e.y <= 9 && e.y + e.h - 1 >= 6; m.ent = m.ent.filter(e => { if (e.t !== 'spr' || e.sheet !== 'nature' || !hit(e)) return true; for (let j = e.y; j < e.y + e.h; j++) for (let i = e.x; i < e.x + e.w; i++) if (inB(m, i, j)) { m.sol[j * m.W + i] = 0; const it = m.int[K(i, j)]; if (it && it.a === 'treeN') delete m.int[K(i, j)]; } return false; });
    for (let y = 7; y <= 8; y++) for (let x = 0; x <= 7; x++) { m.G[y][x] = 'p'; m.sol[y * m.W + x] = 0; } m.deco = m.deco.filter(d => !(d[3] <= 7 && d[4] >= 6 && d[4] <= 9));
    for (let y = 5; y <= 10; y++) for (const x of [0, 1]) if (y !== 7 && y !== 8) m.sol[y * m.W + x] = 1; [[2, 6, 0], [2, 9, 3]].forEach(([x, y, sp]) => { m.ent.push({ t: 'spr', sheet: 'none', sx: 0, sy: 0, w: 1, h: 1, x, y, by: y + 1, fl: sp + 1 }); m.sol[y * m.W + x] = 1; });
    m.ent.push({ t: 'spr', sheet: 'elem', sx: 0, sy: 2, w: 1, h: 1, x: 4, y: 6, by: 7 }); m.sol[6 * m.W + 4] = 1; m.int[K(4, 6)] = { a: 'note', t: ['花园', 'huāyuán', 'vườn ký ức của bà ←'] }; m.warps = (m.warps || []).concat({ x0: 0, x1: 0, y0: 7, y1: 8, to: 'yuan', tx: 43, ty: 15, dir: 'l' }, { x0: 59, x1: 59, y0: 5, y1: 9, to: 'zhen', tx: 1, ty: Math.floor(zRoad(1) + 1.9), dir: 'r' });
    for (let y = 5; y <= 9; y++) for (const x of [58, 59]) { m.G[y][x] = 'p'; m.sol[y * m.W + x] = 0; } m.ent.push({ t: 'spr', sheet: 'elem', sx: 0, sy: 2, w: 1, h: 1, x: 58, y: 10, by: 11 }); m.sol[10 * m.W + 58] = 1; m.int[K(58, 10)] = { a: 'note', t: ['青河镇', 'Qīnghé zhèn', 'trấn Thanh Hà →'] }; }
  /* --- từ nào mọc ở ô nào --- */
  let GDC = null; const gdSp = hz => hn('fl' + hz) % FSP.length;
  function gdList() { const f = F(), V = srV(), n = Object.keys(V).length; f.gd = f.gd || []; if (GDC && GDC.n === n && GDC.f === f && GDC.l === f.gd.length) return f.gd; const ok = k => SRW.test(k) && V[k] && V[k].py && V[k].vi; f.gd = f.gd.filter(ok); const has = new Set(f.gd); Object.keys(V).forEach(k => { if (ok(k) && !has.has(k)) f.gd.push(k); }); GDC = { n, f, l: f.gd.length }; return f.gd; }
  const gdDue = hz => { const w = srV()[hz]; return !!w && (w.n || '') <= H.today; }, gdSt = hz => Math.min(6, (srV()[hz] || {}).b || 0);
  function gdAt(tx, ty) { const m = MAPS.yuan, L = gdList(); for (const d of [0, 1]) { const i = m.slk[K(tx, ty + d)]; if (i != null && L[i]) return i; } return -1; }
  function gdDraw(list, now) { const m = MAPS.yuan, L = gdList(), x0 = camX / TS - 2, x1 = (camX + cv.width / Z) / TS + 1, y0 = camY / TS - 1, y1 = (camY + cv.height / Z) / TS + 2, near = [];
    for (let i = 0; i < Math.min(L.length, m.slot.length); i++) { const [x, y, ox, oy] = m.slot[i]; if (x < x0 || x > x1 || y < y0 || y > y1) continue; const hz = L[i], du = gdDue(hz), st = gdSt(hz), X = x * TS + ox, Y = y * TS + oy, d = Math.hypot(P.x - x - .5, P.y - y - .8), pop = GPOP && GPOP.hz === hz ? (now - GPOP.t) / 700 : 9; if (d < 1.9 && !du) near.push([d, hz, X, Y]);
      list.push([y + 1 + oy / 16, () => { g.fillStyle = 'rgba(70,42,20,.38)'; g.beginPath(); g.ellipse(X + 8, Y + 14.5, 6, 2.2, 0, 0, 7); g.fill(); const s = flowerSpr(gdSp(hz), st, du), sw = LITE ? 0 : swayAt(x, y, now) * (du ? .3 : .7); if (pop < 1) { const q = Math.sin(pop * Math.PI * 2.5) * (1 - pop) * .3; g.save(); g.translate(X + 8, Y + 15); g.scale(1 - q, 1 + q); g.drawImage(s, -8, -25); g.restore(); } else { g.drawImage(s, 0, 0, 16, 14, X + sw, Y - 10, 16, 14); g.drawImage(s, 0, 14, 16, 12, X, Y + 4, 16, 12); }
        if (du && !(GC && GC.hz === hz)) { const b = Math.sin(now / 420 + i) * 1.2, cx = X + 8, cy = Y - 13 + b + (st < 3 ? 9 : 0); g.fillStyle = '#1d4f8c'; g.fillRect(cx - 2, cy + 1, 5, 4); g.fillRect(cx - 1, cy - 1, 3, 7); g.fillRect(cx, cy - 2, 1, 1); g.fillStyle = '#6fc3ff'; g.fillRect(cx - 1, cy + 1, 3, 4); g.fillRect(cx, cy - 1, 1, 2); g.fillStyle = '#e8f7ff'; g.fillRect(cx - 1, cy + 2, 1, 1); } }]); }
    if (!SIT) near.sort((a, b) => a[0] - b[0]).slice(0, 2).forEach(([, hz, X, Y]) => list.push([999, () => { const w = srV()[hz]; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.lineWidth = 2.4; g.strokeStyle = '#2b1a0c'; g.font = 'bold 7px "Noto Serif SC",system-ui'; const t1 = hz + ' ' + w.py, t2 = viShort(w.vi), ty = Y - 18; g.strokeText(t1, X + 8, ty); g.fillStyle = '#fff6c8'; g.fillText(t1, X + 8, ty); g.font = '600 5.5px system-ui'; g.strokeText(t2, X + 8, ty + 6.8); g.fillStyle = '#fff'; g.fillText(t2, X + 8, ty + 6.8); }]));
    const nb = Math.min(9, Math.ceil(L.filter(z => gdSt(z) >= 4).length / 2)); if (F().t < 1110 && F().wx !== 'rain') for (let i = 0; i < nb; i++) { const p = m.slot[(i * 37) % Math.max(1, Math.min(L.length, m.slot.length))], a = now / 1700 + i * 2.1, bx = (p[0] + .5) * TS + Math.sin(a) * 34 + Math.sin(a * 2.3) * 9, by = p[1] * TS - 6 + Math.cos(a * 1.4) * 20, fl = Math.sin(now / 70 + i) > 0; list.push([998, () => { g.fillStyle = ['#fff', '#ffd23f', '#ff9ec7', '#9ad7ff'][i % 4]; g.fillRect(bx - (fl ? 2 : 1), by, fl ? 4 : 2, 2); g.fillStyle = '#3a2416'; g.fillRect(bx - .5, by, 1, 2); }]); } }
  /* --- thẻ kỷ niệm: nhớ nơi, giờ, thời tiết, người lúc gặp từ lần đầu; ảnh vẽ lại từ bản đồ --- */
  function memAdd(hz) { const f = F(); if (!f.q || !f.q.arrived || P.m === 'yuan' || CUT) return; hz = String(hz).replace(/[，。！？、\s]/g, ''); f.mem = f.mem || {}; if (f.mem[hz] || !SRW.test(hz)) return; const r = v => Math.round(v * 10) / 10; f.mem[hz] = [P.m, r(P.x), r(P.y), Math.round(f.t), f.wx === 'rain' && XMAS ? 'snow' : f.wx, f.day, DLG && NPC[DLG.k] ? DLG.k : SC ? 'li' : 0]; }
  function memPlace([mid, x, y]) { if (mid === 'home') return ['在家里', 'zài jiā lǐ', 'ở nhà']; if (mid === 'dong') return ['在山洞里', 'zài shāndòng lǐ', 'trong hang núi']; if (mid === 'shan') return ['在后山', 'zài hòushān', 'ở núi sau làng'];
    if (mid === 'zhen') { let b = null, bd = 5; ZB.forEach(e => { const d = Math.hypot(e.x + e.w / 2 - x, e.y + e.h - y); if (d < bd) { bd = d; b = e; } }); return b ? ['在' + b.nm[0] + '门口', 'zài ' + b.nm[1] + ' ménkǒu', 'trước ' + b.nm[2]] : ['在镇上', 'zài zhèn shang', 'ở trấn Thanh Hà']; }
    let b = null, bd = 4.6; BLDS.forEach(e => { const d = Math.hypot(e.x + e.w / 2 - x, e.y + e.h - y); if (d < bd) { bd = d; b = e; } }); if (b) return ['在' + (b.k === 'wang' ? '村长家' : b.nm[0]) + '旁边', 'zài ' + (b.k === 'wang' ? 'cūnzhǎng jiā' : b.nm[1]) + ' pángbiān', 'cạnh ' + b.nm[2].replace(/ \(.*/, '').replace(' của bà', ' bà')];
    if (x >= FARM.x0 && x <= FARM.x1 + 1 && y >= FARM.y0 && y <= FARM.y1 + 1) return ['在田里', 'zài tián lǐ', 'ngoài ruộng']; if (Math.hypot((x - 38) / 10, (y - 14.2) / 5.5) < 1) return ['在广场上', 'zài guǎngchǎng shang', 'ở quảng trường']; if (x > 54) return ['在河边', 'zài hébiān', 'bên sông']; return ['在村子里', 'zài cūnzi lǐ', 'trong làng']; }
  function memCap(me) { const t = me[3], pl = memPlace(me), T = t < 600 ? ['早上', 'zǎoshang', 'buổi sáng'] : t < 780 ? ['中午', 'zhōngwǔ', 'buổi trưa'] : t < 1080 ? ['下午', 'xiàwǔ', 'buổi chiều'] : ['晚上', 'wǎnshang', 'buổi tối'], W = { rain: ['下雨', 'xià yǔ', 'trời mưa'], snow: ['下雪', 'xià xuě', 'tuyết rơi'], fog: ['有雾', 'yǒu wù', 'có sương'], wind: ['刮风', 'guā fēng', 'gió to'] }[me[4]], who = me[6] && NPCS[me[6]]; return { zh: T[0] + '，' + pl[0] + (W ? '，' + W[0] : '') + '。', py: T[1] + ', ' + pl[1] + (W ? ', ' + W[1] : ''), vi: 'Gặp lần đầu ' + T[2] + ' ngày ' + me[5] + ', ' + pl[2] + (W ? ', ' + W[2] : '') + (who ? ', cùng ' + who.vi.split(' · ')[0] : '') }; }
  function drawPost(k, hz, me) { const m = MAPS[me[0]] || MAPS.out, c = k.getContext('2d'), s = 2, vw = k.width / s, vh = k.height / s, x = me[1], y = me[2]; if (!m.cache) paintGround(m); const mw = m.W * TS, mh = m.H * TS, cx = mw < vw ? (mw - vw) / 2 : Math.max(0, Math.min(mw - vw, (x + (me[6] ? .6 : 0)) * TS - vw / 2)), cy = mh < vh ? (mh - vh) / 2 : Math.max(0, Math.min(mh - vh, (y - .8) * TS - vh / 2));
    c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingEnabled = false; c.fillStyle = m.home || m.cave ? '#120c08' : '#2f5d2a'; c.fillRect(0, 0, k.width, k.height); c.setTransform(s, 0, 0, s, -Math.round(cx) * s, -Math.round(cy) * s); c.drawImage(m.cache, 0, 0); if (m.wf) drawWf(c, m, 0);
    const L = m.ent.filter(e => (e.x + (e.w || 1)) * TS > cx - 8 && e.x * TS < cx + vw + 8 && (e.y + (e.h || 1)) * TS > cy - 8 && e.y * TS < cy + vh + 24).map(e => [e.by, () => e.t === 'bld' ? drawBld(c, e) : drawEnt(c, e, 0)]); if (me[6] && A['c_' + me[6]]) L.push([y - .01, () => drawChar(c, me[6], { x: x + 1.25, y, dir: 'l', walk: 0, hx: 0 }, false)]); L.push([y, () => c.drawImage(A.c_me, (me[6] ? 3 : 0) * 16, 0, 16, 16, Math.round(x * TS - 8), Math.round(y * TS - 15), 16, 16)]); L.sort((a, b) => a[0] - b[0]).forEach(([, fn]) => { try { fn(); } catch (e) { } });
    c.setTransform(1, 0, 0, 1, 0, 0); const t = me[3], W = k.width, Hh = k.height, dk = m.home || m.cave ? 0 : t >= 1200 ? .5 : t >= 1080 ? .28 : 0; if (dk) { c.fillStyle = `rgba(16,20,58,${dk})`; c.fillRect(0, 0, W, Hh); } else if (t >= 960 && !m.home) { c.fillStyle = 'rgba(255,140,50,.14)'; c.fillRect(0, 0, W, Hh); } if (!m.home && !m.cave) { if (me[4] === 'rain') { c.fillStyle = 'rgba(40,50,80,.2)'; c.fillRect(0, 0, W, Hh); c.fillStyle = 'rgba(190,210,245,.6)'; for (let i = 0; i < 50; i++) c.fillRect((i * 97) % W, (i * 61) % Hh, 1, 8); } if (me[4] === 'snow') { c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) c.fillRect((i * 97) % W, (i * 61) % Hh, 2 + i % 2 * 2, 2 + i % 2 * 2); } if (me[4] === 'fog') { c.fillStyle = 'rgba(235,240,245,.34)'; c.fillRect(0, 0, W, Hh); } }
    c.fillStyle = 'rgba(255,226,170,.1)'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#b3261e'; c.fillRect(W - 40, Hh - 40, 32, 32); c.strokeStyle = '#ffe9c8'; c.lineWidth = 1.5; c.strokeRect(W - 37, Hh - 37, 26, 26); c.fillStyle = '#ffe9c8'; c.font = 'bold 19px "Noto Serif SC",serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(hz[0], W - 24, Hh - 23); }
  /* --- thẻ ôn: tự nhớ → lật → tự chấm (như Anki), rồi tưới nước cho cây --- */
  let GC = null, GDN = null, GPOP = null, GSES = null;
  const GSTN = ['mầm non', 'mầm lớn', 'cây con', 'có nụ', 'nở hoa', 'nở rộ', 'bụi hoa'];
  const gdLeft = () => gdList().filter(gdDue).length;
  function gdPlant(big) { const k = el.querySelector('.fw-mem .pl canvas'); if (!k || !GC) return; const x = k.getContext('2d'); x.imageSmoothingEnabled = false; x.clearRect(0, 0, k.width, k.height); x.fillStyle = '#7a4a2a'; x.beginPath(); x.ellipse(48, 143, 34, 8, 0, 0, 7); x.fill(); x.drawImage(flowerSpr(gdSp(GC.hz), gdSt(GC.hz), GC.due && !big), 8, 12, 80, 130); }
  function gdOpen(hz) { const w = srV()[hz]; if (!w) return; const due = gdDue(hz), b = w.b || 0; GC = { hz, due, flip: !due, ty: b >= 4 ? 2 : b >= 2 && vol().v ? 1 : 0 }; if (due && !GSES) GSES = { n: 0, r: [0, 0, 0] }; if (!due) return gdBack();
    const L = gdLeft(), ft = GC.ty === 0 ? `<div class="big">${esc(hz)}</div><button class="fw-say" data-k="sayw" data-hz="${esc(hz)}" aria-label="Nghe">🔊</button><p>Đọc là gì, nghĩa là gì?</p>` : GC.ty === 1 ? `<button class="fw-say lg" data-k="sayw" data-hz="${esc(hz)}" aria-label="Nghe">🔊</button><p>Nghe rồi nhớ lại chữ và nghĩa</p>` : `<div class="vi lg">${esc(w.vi)}</div><p>Nói to từ này bằng tiếng Trung</p>`;
    modal(`<h3>🌸 <span class="zh">记忆花园</span> <span class="py">jìyì huāyuán</span> · còn ${L} cây khát</h3><div class="fw-mem"><div class="pl"><canvas width="96" height="152"></canvas><small>${GSTN[gdSt(hz)]}, đang khát</small></div><div class="ft">${ft}</div></div><div class="fw-row"><button class="fw-btn" data-k="gdf">🔄 Lật thẻ</button><button class="fw-btn alt sm" data-k="gdx">Nghỉ</button></div>`); gdPlant(); if (GC.ty < 2) setTimeout(() => { if (GC && GC.hz === hz && !GC.flip) say(hz, 'w'); }, 300); }
  function gdBack() { const hz = GC.hz, w = srV()[hz], b = w.b || 0, me = (F().mem || {})[hz], cp = me && memCap(me), nx = n => n <= 1 ? 'mai gặp lại' : n + ' ngày nữa'; GC.flip = 1; const left = !GC.due ? Math.max(1, Math.round((new Date(w.n) - new Date(H.today)) / 864e5)) : 0;
    modal(`<h3>🌸 <span class="zh">记忆花园</span> <span class="py">jìyì huāyuán</span> · Vườn ký ức${GC.due ? '' : `, ${GSTN[gdSt(hz)]}`}</h3><div class="fw-mem">${me ? `<figure><canvas class="pc" width="288" height="150" role="img" aria-label="${esc(cp.vi)}"></canvas><figcaption><span class="zh">${cp.zh}</span> <span class="py">${esc(cp.py)}</span><small>${esc(cp.vi)}</small></figcaption></figure>` : `<div class="pl"><canvas width="96" height="152"></canvas><small>Chưa có ảnh kỷ niệm</small></div>`}
      <div class="ft"><div class="big">${esc(hz)}</div><div class="py lg">${esc(w.py)}</div><div class="vi">${esc(w.vi)}</div>${hv(hz)}<div class="fw-row"><button class="fw-say sm" data-k="sayw" data-hz="${esc(hz)}" aria-label="Nghe">🔊</button><button class="fw-btn alt sm" data-k="gdsl">🐢 Chậm</button></div></div></div>
      ${GC.due ? `<div class="fw-grd"><button data-k="gdg" data-i="0"><b class="zh">忘了</b> <span class="py">wàng le</span><small>Quên · mai gặp lại</small></button><button data-k="gdg" data-i="1"><b class="zh">有点儿难</b> <span class="py">yǒudiǎnr nán</span><small>Hơi khó · ${nx(srNext(w, 2).iv)}</small></button><button data-k="gdg" data-i="2"><b class="zh">记得</b> <span class="py">jìde</span><small>Nhớ · ${nx(srNext(w, 3).iv)}</small></button></div>` : `<p class="tip">Cây đang tươi. Hỏi lại sau <b>${left} ngày</b>${w.l ? ` · đã quên ${w.l} lần` : ''}.</p><div class="fw-row">${gdLeft() ? '<button class="fw-btn" data-k="gdn">Tới cây đang khát ▸</button>' : ''}<button class="fw-btn alt" data-k="gdx">Đóng</button></div>`}`);
    if (me) { try { drawPost(el.querySelector('.fw-mem .pc'), hz, me); } catch (e) { } } else gdPlant(1); say(hz, 'w'); }
  function srRate(hz, r) { srGrade(hz, r > 0, { hard: r === 1 }); }
  function gdGrade(r) { const c = GC; if (!c || !c.due || !c.flip) return; const b0 = gdSt(c.hz); srRate(c.hz, r); GSES = GSES || { n: 0, r: [0, 0, 0] }; GSES.n++; GSES.r[r]++; xp(1); if (r) { const t = DT().L.find(x => x.k === 'rev'); if (t) dStep(t, 1); } actCount('gdn'); GC = null; modal(''); H.save(); const i = gdList().indexOf(c.hz), m = MAPS.yuan, s = P.m === 'yuan' && m.slot[i], up = gdSt(c.hz) > b0;
    if (!s) return gdNext(); face(s[0], s[1]); swing('shuihu'); snd('water'); setTimeout(() => { if (P.m !== 'yuan') return; GPOP = { hz: c.hz, t: performance.now() }; burst(s[0] + .5, s[1] + .2, r ? ['#6fc3ff', '#e8f7ff', FSP[gdSp(c.hz)][0]] : ['#6fc3ff', '#bfe3ff'], r === 2 ? 16 : 8, { up: 46, sp: 40, g: 90 }); FLOATS.push(r === 2 ? { t: up ? '长高了！ zhǎng gāo le' : '记得！ jìde', s: up ? 'cây lớn thêm: ' + GSTN[gdSt(c.hz)] : 'cây tươi lại', x: s[0] + .5, y: s[1] - .7, life: 1.7 } : r === 1 ? { t: '喝到水了 hē dào shuǐ le', s: 'cây tươi lại', x: s[0] + .5, y: s[1] - .7, life: 1.7 } : { t: '没关系 méi guānxi', s: 'không sao, mai gặp lại', x: s[0] + .5, y: s[1] - .7, life: 1.7 }); if (r === 2) snd('pick'); }, 230); GDN = { w: 1.25 }; }
  function gdNext() { // tự đi tới cây khát gần nhất
    GDN = null; const L = gdList(), m = MAPS.yuan; let bi = -1, bd = 1e9; if (P.m === 'yuan') for (let i = 0; i < Math.min(L.length, m.slot.length); i++) if (gdDue(L[i])) { const d = Math.hypot(m.slot[i][0] + .5 - P.x, m.slot[i][1] + .8 - P.y); if (d < bd) { bd = d; bi = i; } }
    if (bi >= 0) { const [x, y] = m.slot[bi], p = plan(x, y); if (p && !p.walk) { doPlan(x, y, p); if (P.path || P.run || modalOpen) return; } return gdOpen(L[bi]); } const o = L.find(gdDue); if (o) return gdOpen(o); gdDone(); }
  function gdDone() { const f = F(), s = GSES; GSES = null; if (!s || !s.n) return; let gift = ''; if (s.n >= 3 && f.gdr !== f.day) { f.gdr = f.day; f.gold += 40; xp(3); gift = '<p>🎁 <b>+40元</b> tiền hoa</p>'; } H.save(); snd('done'); confetti(); modal(`<h3>🌸 <span class="zh">花都喝饱了</span> <span class="py">huā dōu hē bǎo le</span> · Cả vườn tươi rồi</h3><p>Bạn vừa tưới <b>${s.n} cây</b>: nhớ ${s.r[2]}, hơi khó ${s.r[1]}, quên ${s.r[0]}.</p>${gift}<div class="fw-row"><button class="fw-btn" data-k="calm">🍵 Ngồi ngắm vườn</button><button class="fw-btn alt" data-k="gdv">Xem cả vườn</button><button class="fw-btn alt" data-k="x">Dạo tiếp</button></div>`); }
  function gdTick(dt) { if (P.m !== 'yuan') { GDN = null; if (GSES && !GC) GSES = null; return; } if (GC && !modalOpen) GC = null; if (!GDN || modalOpen || DLG || LOCK || SIT) return; if (P.moving && !P.path) { GDN = null; return; } GDN.w -= dt; if (GDN.w <= 0) gdNext(); }
  function gdGo() { modal(''); if (LOCK || DLG || CUT || FISH) return; if (SIT) calmOff(1); if (P.m !== 'yuan') warp({ to: 'yuan', tx: 42, ty: 15, dir: 'l' }); GDN = { w: 1.1 }; }
  function gdView() { const V = srV(), L = gdList(), c = [0, 0, 0, 0], d7 = [0, 0, 0, 0, 0, 0, 0]; L.forEach(z => { const b = gdSt(z); c[b < 2 ? 0 : b < 4 ? 1 : b < 6 ? 2 : 3]++; for (let i = 1; i < 7; i++) if (V[z].n === srDay(i)) d7[i]++; }); const du = L.filter(gdDue), hard = L.filter(z => (V[z].l || 0) >= 2).sort((a, b) => V[b].l - V[a].l).slice(0, 6), chip = z => `<button data-k="gdw" data-hz="${esc(z)}"><span class="zh">${esc(z)}</span><small>${gdDue(z) ? '💧' : ['🌱', '🌱', '🌿', '🌿', '🌷', '🌷', '🌸'][gdSt(z)]} ${esc(V[z].py)} · ${esc(V[z].vi)}</small></button>`;
    modal(`<h3>🌸 <span class="zh">记忆花园</span> <span class="py">jìyì huāyuán</span> · Vườn ký ức (${L.length} từ)</h3><p>🌱 mầm ${c[0]} · 🌿 cây ${c[1]} · 🌷 nở hoa ${c[2]} · 🌸 bụi hoa ${c[3]} · 💧 đang khát <b>${du.length}</b></p><p class="tip">Sắp tới: ${d7[1] ? `mai ${d7[1]} cây` : 'mai không có cây nào'}${d7.slice(2).reduce((a, b) => a + b, 0) ? ` · 5 ngày sau đó ${d7.slice(2).reduce((a, b) => a + b, 0)} cây` : ''}. Càng nhớ lâu, cây càng lớn và càng lâu mới khát lại.</p>${du.length ? '<button class="fw-btn" data-k="gdn">💧 Tưới cây đang khát ▸</button>' : ''}${hard.length ? `<p><b>Hay quên nhất</b></p><div class="fw-chips">${hard.map(chip).join('')}</div>` : ''}<p><b>Tất cả</b></p><div class="fw-chips">${L.map(chip).join('') || '<p>Vườn còn trống. Học một bài hoặc bấm một chữ Hán trong hội thoại, từ đó sẽ mọc ở đây.</p>'}</div><button class="fw-btn alt" data-k="x">Đóng</button>`); }
  function gdIntro() { const f = F(); f.q.yuan = 1; H.save(); const o = { who: '👵 奶奶的字条 nǎinai de zìtiáo · giấy của bà', icon: '💌' }; dialog(null, [ln('', '', 'Sau hàng cây là khu vườn cũ của bà. Trên cổng còn kẹp một mẩu giấy.', { narr: 1 }), ln('一个字，一朵花。', 'yí gè zì, yì duǒ huā', 'Mỗi chữ, một bông hoa.', o), ln('记得它，它就开。', 'jìde tā, tā jiù kāi', 'Nhớ nó thì nó nở.', o), ln('忘了它，它会等你。', 'wàng le tā, tā huì děng nǐ', 'Quên nó, nó vẫn chờ cháu.', o), ln('', '', 'Từ bạn học trong làng đều mọc ở đây. Cây có giọt nước 💧 là từ sắp quên: bấm vào để nhớ lại và tưới.', { narr: 1 })]); }

  /* ================= 发呆 ngồi ngắm · 诗卷 cuộn thơ (22/12) ================= */
  // [chữ, pinyin, nghĩa, khi nào]: d ngày · m sáng · e chiều tà · n đêm · r mưa · s tuyết · w gió · f sương · h trong nhà · o ngoài trời · g trời quang · x không phải mùa lạnh · S trên núi
  const CHILL = [
    ['慢慢来。', 'mànmàn lái', 'Cứ từ từ thôi.', ''], ['不着急。', 'bù zháojí', 'Không vội.', ''], ['休息一会儿吧。', 'xiūxi yíhuìr ba', 'Nghỉ một lát đi.', ''], ['喝口茶。', 'hē kǒu chá', 'Uống ngụm trà.', ''], ['今天辛苦了。', 'jīntiān xīnkǔ le', 'Hôm nay vất vả rồi.', ''],
    ['什么都不用想。', 'shénme dōu búyòng xiǎng', 'Không cần nghĩ gì cả.', ''], ['心里很安静。', 'xīnlǐ hěn ānjìng', 'Trong lòng thật yên.', ''], ['听，多安静。', 'tīng, duō ānjìng', 'Nghe này, yên quá.', ''], ['一天一点儿，就够了。', 'yì tiān yìdiǎnr, jiù gòu le', 'Mỗi ngày một chút là đủ.', ''], ['忘了也没关系。', 'wàng le yě méi guānxi', 'Quên cũng không sao.', ''],
    ['学过的字，会回来的。', 'xuéguo de zì, huì huílái de', 'Chữ đã học rồi sẽ quay lại thôi.', ''], ['你已经走了很远。', 'nǐ yǐjīng zǒu le hěn yuǎn', 'Bạn đã đi được xa lắm rồi.', ''], ['这样就很好。', 'zhèyàng jiù hěn hǎo', 'Thế này là tốt lắm rồi.', ''],
    ['阳光真好。', 'yángguāng zhēn hǎo', 'Nắng đẹp thật.', 'dog'], ['云慢慢地走。', 'yún mànmàn de zǒu', 'Mây trôi chầm chậm.', 'do'], ['有鸟在唱歌。', 'yǒu niǎo zài chànggē', 'Có con chim đang hót.', 'dog'], ['天很蓝。', 'tiān hěn lán', 'Trời xanh quá.', 'dog'], ['草是绿的，花是红的。', 'cǎo shì lǜ de, huā shì hóng de', 'Cỏ thì xanh, hoa thì đỏ.', 'dox'], ['时间还早。', 'shíjiān hái zǎo', 'Vẫn còn sớm.', 'd'],
    ['早上的空气真好。', 'zǎoshang de kōngqì zhēn hǎo', 'Không khí buổi sáng thật trong.', 'mo'], ['新的一天开始了。', 'xīn de yì tiān kāishǐ le', 'Một ngày mới bắt đầu.', 'm'], ['村子刚醒。', 'cūnzi gāng xǐng', 'Làng vừa thức dậy.', 'mo'],
    ['太阳下山了。', 'tàiyáng xià shān le', 'Mặt trời xuống núi rồi.', 'eo'], ['天边是红色的。', 'tiānbiān shì hóngsè de', 'Chân trời màu đỏ.', 'eog'], ['大家都回家了。', 'dàjiā dōu huí jiā le', 'Mọi người về nhà cả rồi.', 'e'], ['有人在做晚饭。', 'yǒu rén zài zuò wǎnfàn', 'Có nhà đang nấu cơm tối.', 'eo'],
    ['月亮出来了。', 'yuèliang chūlái le', 'Trăng lên rồi.', 'nog'], ['星星很多。', 'xīngxing hěn duō', 'Nhiều sao quá.', 'nog'], ['村子睡着了。', 'cūnzi shuìzháo le', 'Làng ngủ rồi.', 'no'], ['夜里很安静。', 'yèlǐ hěn ānjìng', 'Đêm thật yên.', 'n'], ['早点儿睡吧。', 'zǎodiǎnr shuì ba', 'Ngủ sớm chút nhé.', 'n'], ['今天有什么开心的事？', 'jīntiān yǒu shénme kāixīn de shì', 'Hôm nay có chuyện gì vui không?', 'n'],
    ['听，雨的声音。', 'tīng, yǔ de shēngyīn', 'Nghe này, tiếng mưa.', 'r'], ['雨慢慢地下。', 'yǔ mànmàn de xià', 'Mưa rơi chầm chậm.', 'r'], ['下雨天，最适合喝茶。', 'xià yǔ tiān, zuì shìhé hē chá', 'Ngày mưa hợp nhất là uống trà.', 'r'],
    ['雪很白，很安静。', 'xuě hěn bái, hěn ānjìng', 'Tuyết trắng, và thật yên.', 's'], ['雪慢慢地下。', 'xuě mànmàn de xià', 'Tuyết rơi chầm chậm.', 's'], ['好冷，喝点儿热的吧。', 'hǎo lěng, hē diǎnr rè de ba', 'Lạnh quá, uống chút gì nóng nhé.', 's'],
    ['风来了，又走了。', 'fēng lái le, yòu zǒu le', 'Gió đến rồi lại đi.', 'wo'], ['树叶在跳舞。', 'shùyè zài tiàowǔ', 'Lá cây đang nhảy múa.', 'wox'], ['雾里的村子，像一个梦。', 'wù lǐ de cūnzi, xiàng yí gè mèng', 'Ngôi làng trong sương như một giấc mơ.', 'fo'],
    ['家里很暖和。', 'jiālǐ hěn nuǎnhuo', 'Trong nhà ấm quá.', 'h'], ['在家真好。', 'zài jiā zhēn hǎo', 'Ở nhà thật thích.', 'h'], ['奶奶也喜欢坐在这儿。', 'nǎinai yě xǐhuan zuò zài zhèr', 'Bà cũng thích ngồi ở đây.', 'h'], ['山很高，水很清。', 'shān hěn gāo, shuǐ hěn qīng', 'Núi cao, nước trong.', 'S'], ['听，水的声音。', 'tīng, shuǐ de shēngyīn', 'Nghe này, tiếng nước.', 'S'],
    ['花开了。', 'huā kāi le', 'Hoa nở rồi.', 'Y'], ['这些字，你都学过。', 'zhèxiē zì, nǐ dōu xuéguo', 'Những chữ này, bạn đều học rồi.', 'Y'], ['慢慢地，花就开了。', 'mànmàn de, huā jiù kāi le', 'Từ từ rồi hoa sẽ nở.', 'Y'], ['奶奶的花园真漂亮。', 'nǎinai de huāyuán zhēn piàoliang', 'Vườn của bà đẹp thật.', 'Y']
  ];
  const CHEND = ['茶凉了。', 'chá liáng le', 'Trà nguội rồi.'];
  // thơ cổ (tác giả mất đã hàng trăm năm), nghĩa tiếng Việt tự dịch. c: khi nào gặp · h: gợi ý
  const POEM = [
    { id: 'shancun', t: ['山村咏怀', 'Shāncūn yǒnghuái', 'Cảm hứng ở làng núi'], a: ['邵雍', 'Shào Yōng'], c: 'do', h: 'Ban ngày, ngồi ngoài trời trong làng', L: [['一去二三里，', 'yí qù èr sān lǐ', 'Đi một quãng, hai ba dặm'], ['烟村四五家。', 'yān cūn sì wǔ jiā', 'Làng khói bếp, bốn năm nhà'], ['亭台六七座，', 'tíngtái liù qī zuò', 'Đình đài sáu bảy toà'], ['八九十枝花。', 'bā jiǔ shí zhī huā', 'Tám, chín, mười cành hoa']] },
    { id: 'jingye', t: ['静夜思', 'Jìng yè sī', 'Nghĩ trong đêm vắng'], a: ['李白', 'Lǐ Bái'], c: 'nog', h: 'Một đêm quang trời, ngồi ngoài sân ngắm trăng', L: [['床前明月光，', 'chuáng qián míngyuè guāng', 'Trước giường ánh trăng sáng'], ['疑是地上霜。', 'yí shì dì shàng shuāng', 'Ngỡ là sương trên đất'], ['举头望明月，', 'jǔ tóu wàng míngyuè', 'Ngẩng đầu nhìn trăng sáng'], ['低头思故乡。', 'dī tóu sī gùxiāng', 'Cúi đầu nhớ quê nhà']] },
    { id: 'chunxiao', t: ['春晓', 'Chūn xiǎo', 'Sớm xuân'], a: ['孟浩然', 'Mèng Hàorán'], c: 'mA', h: 'Sáng sớm mùa xuân', L: [['春眠不觉晓，', 'chūn mián bù jué xiǎo', 'Giấc xuân chẳng biết trời đã sáng'], ['处处闻啼鸟。', 'chùchù wén tí niǎo', 'Khắp nơi nghe tiếng chim kêu'], ['夜来风雨声，', 'yè lái fēng yǔ shēng', 'Đêm qua có tiếng gió mưa'], ['花落知多少。', 'huā luò zhī duōshǎo', 'Hoa rụng biết bao nhiêu']] },
    { id: 'jiangxue', t: ['江雪', 'Jiāng xuě', 'Tuyết trên sông'], a: ['柳宗元', 'Liǔ Zōngyuán'], c: 'so', h: 'Ngày tuyết rơi, ngồi ngoài trời', L: [['千山鸟飞绝，', 'qiān shān niǎo fēi jué', 'Nghìn núi, chim bay hết'], ['万径人踪灭。', 'wàn jìng rén zōng miè', 'Vạn lối, không dấu chân người'], ['孤舟蓑笠翁，', 'gū zhōu suō lì wēng', 'Thuyền lẻ, ông già áo tơi nón lá'], ['独钓寒江雪。', 'dú diào hán jiāng xuě', 'Một mình câu giữa sông tuyết lạnh']] },
    { id: 'guanque', t: ['登鹳雀楼', 'Dēng Guànquè lóu', 'Lên lầu Quán Tước'], a: ['王之涣', 'Wáng Zhīhuàn'], c: 'eo', h: 'Lúc mặt trời xuống núi (17:00–19:00)', L: [['白日依山尽，', 'bái rì yī shān jìn', 'Mặt trời tựa núi lặn dần'], ['黄河入海流。', 'Huáng Hé rù hǎi liú', 'Hoàng Hà chảy vào biển'], ['欲穷千里目，', 'yù qióng qiān lǐ mù', 'Muốn nhìn xa nghìn dặm'], ['更上一层楼。', 'gèng shàng yì céng lóu', 'Hãy lên thêm một tầng lầu']] },
    { id: 'luzhai', t: ['鹿柴', 'Lù Zhài', 'Trại hươu'], a: ['王维', 'Wáng Wéi'], c: 'dS', h: 'Ban ngày, ngồi ở núi sau làng', L: [['空山不见人，', 'kōng shān bú jiàn rén', 'Núi vắng chẳng thấy ai'], ['但闻人语响。', 'dàn wén rén yǔ xiǎng', 'Chỉ nghe tiếng người vọng'], ['返景入深林，', 'fǎn yǐng rù shēn lín', 'Nắng xế rọi vào rừng sâu'], ['复照青苔上。', 'fù zhào qīng tái shàng', 'Lại chiếu lên thảm rêu xanh']] },
    { id: 'liushijiu', t: ['问刘十九', 'Wèn Liú Shíjiǔ', 'Hỏi bạn Lưu Thập Cửu'], a: ['白居易', 'Bái Jūyì'], c: 'Nh', h: 'Buổi tối, ngồi trong nhà cạnh bếp lửa', L: [['绿蚁新醅酒，', 'lǜ yǐ xīn pēi jiǔ', 'Rượu mới ủ, sủi bọt xanh'], ['红泥小火炉。', 'hóng ní xiǎo huǒlú', 'Lò than nhỏ bằng đất đỏ'], ['晚来天欲雪，', 'wǎn lái tiān yù xuě', 'Chiều tối trời sắp có tuyết'], ['能饮一杯无？', 'néng yǐn yì bēi wú', 'Uống với nhau một chén không?']] },
    { id: 'feng', t: ['风', 'Fēng', 'Gió'], a: ['李峤', 'Lǐ Qiáo'], c: 'wo', h: 'Một ngày gió to', L: [['解落三秋叶，', 'jiě luò sān qiū yè', 'Thổi rụng lá mùa thu'], ['能开二月花。', 'néng kāi èr yuè huā', 'Làm nở hoa tháng hai'], ['过江千尺浪，', 'guò jiāng qiān chǐ làng', 'Qua sông, sóng nghìn thước'], ['入竹万竿斜。', 'rù zhú wàn gān xié', 'Vào rừng trúc, vạn cây nghiêng']] },
    { id: 'minnong', t: ['悯农', 'Mǐn nóng', 'Thương nhà nông'], a: ['李绅', 'Lǐ Shēn'], c: 'Ko', h: 'Giữa trưa (11:00–14:00), ngồi ngoài trời', L: [['锄禾日当午，', 'chú hé rì dāng wǔ', 'Xới lúa giữa trưa nắng'], ['汗滴禾下土。', 'hàn dī hé xià tǔ', 'Mồ hôi nhỏ xuống đất'], ['谁知盘中餐，', 'shéi zhī pán zhōng cān', 'Ai hay cơm trong đĩa'], ['粒粒皆辛苦。', 'lì lì jiē xīnkǔ', 'Hạt nào cũng nhọc nhằn']] },
    { id: 'xiyu', t: ['春夜喜雨', 'Chūn yè xǐ yǔ', 'Mừng mưa đêm xuân'], a: ['杜甫', 'Dù Fǔ'], c: 'r', h: 'Một ngày mưa', L: [['好雨知时节，', 'hǎo yǔ zhī shíjié', 'Mưa lành biết đúng lúc'], ['当春乃发生。', 'dāng chūn nǎi fāshēng', 'Xuân về thì rơi xuống'], ['随风潜入夜，', 'suí fēng qián rù yè', 'Theo gió lặng lẽ vào đêm'], ['润物细无声。', 'rùn wù xì wú shēng', 'Tưới mát muôn vật, khẽ không tiếng động']] },
    { id: 'yinzhe', t: ['寻隐者不遇', 'Xún yǐnzhě bú yù', 'Tìm người ở ẩn không gặp'], a: ['贾岛', 'Jiǎ Dǎo'], c: 'f', h: 'Một ngày sương mù', L: [['松下问童子，', 'sōng xià wèn tóngzǐ', 'Dưới gốc thông hỏi cậu bé'], ['言师采药去。', 'yán shī cǎi yào qù', 'Đáp: thầy đi hái thuốc'], ['只在此山中，', 'zhǐ zài cǐ shān zhōng', 'Chỉ ở trong núi này thôi'], ['云深不知处。', 'yún shēn bù zhī chù', 'Mây dày chẳng biết nơi nào']] },
    { id: 'meihua', t: ['梅花', 'Méihuā', 'Hoa mai'], a: ['王安石', 'Wáng Ānshí'], c: 'dCo', h: 'Ban ngày mùa lạnh, ngồi ngoài trời', L: [['墙角数枝梅，', 'qiángjiǎo shù zhī méi', 'Góc tường mấy cành mai'], ['凌寒独自开。', 'líng hán dúzì kāi', 'Giữa giá rét một mình nở'], ['遥知不是雪，', 'yáo zhī bú shì xuě', 'Từ xa biết không phải tuyết'], ['为有暗香来。', 'wèi yǒu àn xiāng lái', 'Vì có hương thơm thoảng tới']] }
  ];
  let SIT = null; const CAMO = { x: 0, y: 0 };
  function sceneOk(c) { // các dấu trong c đều phải đúng với cảnh hiện tại
    const f = F(), m = M(), t = f.t, wet = f.wx === 'rain', cold = XMAS || season().i === 3, out = !m.home && !m.cave; const T = { d: t >= 330 && t < 1080, m: t < 600 && t >= 330, e: t >= 1020 && t < 1140, n: t >= 1140 || t < 330, N: t >= 1080 || t < 330, K: t >= 660 && t < 840, r: wet && !XMAS, s: XMAS && wet || XMAS && out, w: f.wx === 'wind', f: f.wx === 'fog', h: !!m.home, o: out, g: !wet && f.wx !== 'fog' && f.wx !== 'cloud', x: !cold, C: cold, A: season().i === 0, S: m.id === 'shan', Y: m.id === 'yuan' };
    return [...c].every(k => T[k]); }
  function poemNow() { const po = F().po || {}, L = POEM.filter(p => sceneOk(p.c)), nw = L.filter(p => !po[p.id]); return nw.length ? nw[Math.floor(Math.random() * nw.length)] : null; }
  function calmOn(seat) {
    const f = F(); if (SIT || ZT || DLG || modalOpen || CUT || LOCK || FISH || !f.q.arrived) return; P.path = null; P.run = null; QUEUE = []; P.moving = false;
    SIT = { from: { x: P.x, y: P.y, dir: P.dir }, seat: !!seat, t: 0, nx: 2.6, on: 0, ui: 6, cup: 0, left: 0, n: 0, last: [], day: f.day }; if (seat) { P.x = seat[0]; P.y = seat[1]; } P.dir = 'd'; if (!f.q.calm) { f.q.calm = 1; see('发呆', 'fādāi', 'ngồi thẫn thờ, thả hồn'); }
    el.classList.add('calm'); const k = el.querySelector('.fw-sit'); k.hidden = false; k.className = 'fw-sit ui'; calmBtns(); vBin('chill'); vBin('poem'); P.sw = 0; }
  function calmOff(quiet) { if (!SIT) return; const s = SIT, f = F(); SIT = null; P.x = s.from.x; P.y = s.from.y; P.dir = s.from.dir; el.classList.remove('calm'); const k = el.querySelector('.fw-sit'); k.hidden = true; k.querySelector('.cl-sub').className = 'cl-sub'; k.querySelector('.cl-poem').hidden = true; ++SAYN; stopVoice(); const dg = CRE.find(c => c.t === 'dog'); if (dg && s.dog) dg.fol = 0; Object.keys(keys).forEach(q => keys[q] = false); const mn = Math.round(s.t / 60); if (!quiet && s.t > 45) toast(`🍵 Ngồi được ${mn < 1 ? 'gần 1' : mn} phút${s.n ? ` · nghe ${s.n} câu` : ''}`, 2600); f.sit = Math.round((f.sit || 0) + s.t); H.save(); }
  function calmBtns() { const k = el.querySelector('.cl-ctl'); if (!k || !SIT) return; const fv = SIT.cur && (F().fav || []).some(x => x[0] === SIT.cur[0]); k.innerHTML = `<button data-k="clup">🚶 Đứng dậy</button><button data-k="clcup">🍵 ${SIT.cup ? SIT.cup + ' phút' : 'Ngồi bao lâu cũng được'}</button><button data-k="clvi">👁 ${F().cvi === 0 ? 'Hiện nghĩa' : 'Ẩn nghĩa'}</button>${SIT.cur ? `<button data-k="clfav">${fv ? '❤️ Đã giữ câu này' : '♡ Giữ câu này'}</button>` : ''}<button data-k="snap">📷 Chụp</button>`; }
  function calmWake() { if (!SIT) return; SIT.ui = 6; el.querySelector('.fw-sit').classList.add('ui'); }
  function calmSay(L) { SIT.cur = L; SIT.on = 1; const s = el.querySelector('.cl-sub'); s.innerHTML = `<div class="zh">${zhHTML(L[0])}</div><div class="py">${esc(L[1])}</div>${F().cvi === 0 ? '' : `<div class="vi">${esc(L[2])}</div>`}`; s.className = 'cl-sub on'; const z = L[0], q = SIT; setTimeout(() => { if (SIT === q && q.cur === L) say(z, 'w'); }, 700); q.n++; calmBtns(); dProg('calm'); }
  function calmLine() {
    const f = F(), q = SIT; if (q.n % 3 === 2) { const D = srDue().filter(z => !q.last.includes(z) && vEnt(z, 'w')); if (D.length) { const w = srW(D[Math.floor(Math.random() * Math.min(12, D.length))]); q.last.push(w.hz); return calmSay([w.hz, w.py, w.vi]); } const W = Object.entries(f.seen).filter(([z, o]) => /^[㐀-鿿]{1,4}$/.test(z) && o.py && o.vi && o.n < 12 && !q.last.includes(z) && vEnt(z, 'w')); if (W.length > 4) { const [z, o] = W[Math.floor(Math.random() * W.length)]; q.last.push(z); see(z, o.py, o.vi); return calmSay([z, o.py, o.vi]); } }
    let L = CHILL.filter(l => sceneOk(l[3]) && !q.last.includes(l[0])); if (!L.length) { q.last = q.last.slice(-3); L = CHILL.filter(l => sceneOk(l[3]) && !q.last.includes(l[0])); } const sp = L.filter(l => l[3]), p = sp.length && Math.random() < .6 ? sp : L, l = p[Math.floor(Math.random() * p.length)]; q.last.push(l[0]); calmSay(l); }
  function poemOn(p) { SIT.po = { p, i: -1, t: 0 }; SIT.cur = null; calmBtns(); const b = el.querySelector('.cl-poem'); b.hidden = false; b.innerHTML = `<div class="pt"><span class="zh">${p.t[0]}</span> <span class="py">${esc(p.t[1])}</span> · <span class="zh">${p.a[0]}</span> <span class="py">${esc(p.a[1])}</span></div>${p.L.map(l => `<div class="pl"><span class="zh">${l[0]}</span> <span class="py">${esc(l[1])}</span><small>${esc(l[2])}</small></div>`).join('')}<div class="pv">${esc(p.t[2])}</div>`; requestAnimationFrame(() => b.classList.add('on')); say(p.t[0] + '，' + p.a[0] + '。', 'w'); }
  function poemTick(dt) { const o = SIT.po, b = el.querySelector('.cl-poem'); o.t += dt; BUBS.length = 0; const nx = o.i < 0 ? 4.4 : o.i < 3 ? 5.4 : 6; if (o.t < nx) return; o.t = 0; o.i++; const pl = b.querySelectorAll('.pl'), pv = b.querySelector('.pv');
    if (o.i < 4) { pl[o.i].classList.add('on'); say(o.p.L[o.i][0].replace('？', '？'), 'w'); return; }
    if (o.i === 4) { const f = F(); f.po = f.po || {}; if (!f.po[o.p.id]) { f.po[o.p.id] = f.day; xp(4); dProg('poem'); } SIT.n++; H.save(); pv.innerHTML = `🖌️ Đã chép vào cuộn thơ <span class="zh">诗卷</span> <span class="py">shījuàn</span> · ${Object.keys(f.po).length}/${POEM.length}`; if (GZ && GZ.on) [0, 4, 7, 9].forEach((d, i) => gzNote(GZ, 62 + gzDeg(d), AC.currentTime + .1 + i * .13, .3)); return; }
    b.classList.remove('on'); SIT.po = null; SIT.nx = 5; setTimeout(() => { if (!SIT || !SIT.po) b.hidden = true; }, 1300); }
  function calmTick(dt) {
    const q = SIT, f = F(); if (!q) return; if (q.day !== f.day || CUT || DLG) return calmOff(1); if ((keys.a || keys.d || keys.w || keys.s || keys.ArrowLeft || keys.ArrowRight || keys.ArrowUp || keys.ArrowDown) && q.t > .5) return calmOff();
    const m0 = Math.floor(q.t / 60); q.t += dt; if (Math.floor(q.t / 60) > m0) { if (m0 < 5) xp(1); } f.en = Math.min(EN_MAX, f.en + dt * .3); f.pos = { m: P.m, x: q.from.x, y: q.from.y };
    if (q.ui > 0) { q.ui -= dt; if (q.ui <= 0) el.querySelector('.fw-sit').classList.remove('ui'); }
    if (!q.dog && q.t > 12 && P.m === 'out') { const d = CRE.find(c => c.t === 'dog'); q.dog = 1; if (d && Math.hypot(d.x - P.x, d.y - P.y) < 15) { d.fol = 3600; d.dig = 0; } }
    if (modalOpen) return; if (q.po) return poemTick(dt);
    if (q.cup) { q.left -= dt; if (q.left <= 0 && !q.end) { q.end = 1; q.nx = 7; calmSay(CHEND); return; } }
    q.nx -= dt; if (q.nx > 0) return; if (q.end) return calmOff();
    if (q.on) { q.on = 0; el.querySelector('.cl-sub').className = 'cl-sub'; q.nx = 4 + Math.random() * 4; if (q.n >= 2 && q.n % 2 === 0) { const p = poemNow(); if (p) { q.nx = 1e9; setTimeout(() => { if (SIT === q) poemOn(p); }, 1600); } } return; }
    calmLine(); q.nx = 6.5 + q.cur[0].length * .35; }
  function drawSeat(c, now) { // đệm cói + chén trà bốc khói cạnh người
    const X = Math.round(P.x * TS), Y = Math.round(P.y * TS); if (!SIT.seat) { c.fillStyle = 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(X, Y, 10, 4, 0, 0, 7); c.fill(); c.fillStyle = '#b98a4a'; c.beginPath(); c.ellipse(X, Y - 1, 9.5, 3.6, 0, 0, 7); c.fill(); c.strokeStyle = '#8f6430'; c.lineWidth = .7; c.beginPath(); c.ellipse(X, Y - 1, 6, 2.2, 0, 0, 7); c.stroke(); }
    const cx = X + 12, cy = Y - (SIT.seat ? 6 : 1); c.fillStyle = '#f3efe2'; c.fillRect(cx - 2, cy - 3, 5, 3); c.fillRect(cx - 1, cy, 3, 1); c.fillStyle = '#8fae5a'; c.fillRect(cx - 1, cy - 3, 3, 1); if (!SIT.end) for (let i = 0; i < 3; i++) { const k = ((now / 1900 + i / 3) % 1); c.globalAlpha = (1 - k) * .55 * Math.min(1, k * 5); c.fillStyle = '#fff'; c.fillRect(cx + Math.sin(k * 5 + i * 2) * 1.6, cy - 5 - k * 10, 1.2, 1.6); } c.globalAlpha = 1; }
  function drawClouds(g2, now) { const f = F(); if (LITE || f.t < 420 || f.t > 1050 || (f.wx !== 'sun' && f.wx !== 'cloud' && f.wx !== 'wind')) return; const m = M(); if (!drawClouds.c) { const k = document.createElement('canvas'); k.width = 220; k.height = 110; const x = k.getContext('2d'); [[60, 60, 44], [104, 48, 46], [150, 62, 42], [92, 70, 40]].forEach(([a, b, r]) => { const gr = x.createRadialGradient(a, b, r * .25, a, b, r); gr.addColorStop(0, 'rgba(20,34,60,.55)'); gr.addColorStop(1, 'rgba(20,34,60,0)'); x.fillStyle = gr; x.fillRect(0, 0, 220, 110); }); drawClouds.c = k; }
    const W = m.W * TS + 320, sp = f.wx === 'wind' ? 15 : 6; g2.globalAlpha = f.wx === 'cloud' ? .3 : .2; g2.imageSmoothingEnabled = true; for (let i = 0; i < 6; i++) { const x = ((i * 263 + now / 1000 * sp * (1 + i % 3 * .2)) % W) - 260, y = (i * 137) % (m.H * TS); if (x > camX + cv.width / Z || x + 240 < camX) continue; g2.drawImage(drawClouds.c, x, y, 240, 120); } g2.globalAlpha = 1; g2.imageSmoothingEnabled = false; }
  /* --- cuộn thơ + câu đã giữ --- */
  const knownSet = () => { const s = new Set(); Object.keys(F().seen).forEach(z => { for (const c of z) if (HZ1.test(c)) s.add(c); }); return s; };
  const poChars = p => p.L.map(l => l[0]).join('').replace(/[^㐀-鿿]/g, '');
  function poView() { const f = F(), po = f.po || {}, K0 = knownSet(), fv = f.fav || []; modal(`<h3>📜 <span class="zh">诗卷</span> <span class="py">shījuàn</span> · Cuộn thơ ${Object.keys(po).length}/${POEM.length}</h3><p class="tip">Bấm ☰ rồi chọn 🍵, ngồi xuống đúng lúc, đúng nơi, bài thơ sẽ tự đến.</p><div class="fw-pym po">${POEM.map(p => po[p.id] ? `<button data-k="poem" data-c="${p.id}"><b><span class="zh">${p.t[0]}</span> <span class="py">${esc(p.t[1])}</span></b><small>${esc(p.t[2])} · biết ${[...poChars(p)].filter(c => K0.has(c)).length}/20 chữ</small></button>` : `<button class="lk" disabled><b>？</b><small>${esc(p.h)}</small></button>`).join('')}</div>
      ${fv.length ? `<p><b>❤️ Câu bạn đã giữ (${fv.length})</b></p><div class="fw-list">${fv.map(x => `<div><button class="fw-say sm" data-k="sayw" data-hz="${esc(x[0])}" aria-label="Nghe">🔊</button><span><span class="zh">${esc(x[0])}</span> <span class="py">${esc(x[1])}</span><br><small>${esc(x[2])}</small></span></div>`).join('')}</div>` : ''}<div class="fw-row"><button class="fw-btn" data-k="calm">🍵 Ngồi một lát</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  function poCard(id) { const p = POEM.find(x => x.id === id), K0 = knownSet(); if (!p || !(F().po || {})[id]) return; const C = [...poChars(p)], kn = C.filter(c => K0.has(c)).length; modal(`<h3><span class="zh">${p.t[0]}</span> <span class="py">${esc(p.t[1])}</span> ${esc(p.t[2])} · <span class="zh">${p.a[0]}</span> <span class="py">${esc(p.a[1])}</span></h3><div class="fw-po">${p.L.map(l => `<div><button class="fw-say sm" data-k="sayw" data-hz="${esc(l[0])}" aria-label="Nghe">🔊</button><span><span class="zh">${[...l[0]].map(c => K0.has(c) ? `<i class="kn">${c}</i>` : c).join('')}</span> <span class="py">${esc(l[1])}</span><br><small>${esc(l[2])}</small></span></div>`).join('')}</div><p class="tip">Chữ <i class="kn">màu xanh</i> là chữ bạn đã gặp: <b>${kn}/20</b>. ${kn >= 14 ? 'Bạn gần như tự đọc được bài này rồi.' : 'Học thêm rồi quay lại, số này sẽ tăng.'}</p><div class="fw-row"><button class="fw-btn" data-k="poall" data-c="${id}">🔊 Nghe cả bài</button><button class="fw-btn alt" data-k="poems">◂ Cuộn thơ</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  function poAll(id) { const p = POEM.find(x => x.id === id); if (!p) return; let i = 0; const go = () => { const r = el.querySelectorAll('.fw-po>div'); if (!r.length || i >= 4) { r.forEach(e => e.classList.remove('on')); return; } r.forEach((e, k) => e.classList.toggle('on', k === i)); say(p.L[i][0], 'w'); const n = SAYN; i++; setTimeout(() => { if (SAYN === n) go(); else el.querySelectorAll('.fw-po>div').forEach(e => e.classList.remove('on')); }, 3900); }; go(); }
  function calmFav() { const f = F(), L = SIT && SIT.cur; if (!L) return; f.fav = f.fav || []; const i = f.fav.findIndex(x => x[0] === L[0]); if (i >= 0) f.fav.splice(i, 1); else { f.fav.unshift(L.slice(0, 3)); if (f.fav.length > 60) f.fav.length = 60; } H.save(); calmBtns(); calmWake(); }

  /* ================= 练音: luyện phát âm (22/12) ================= */
  /* --- đo cao độ & nhận thanh (chạy ngay trên máy, không gửi đi đâu) --- */
  function f0Track(b) { // → {st: nửa cung so với 100 Hz hoặc null, e}, mỗi khung 10 ms
    const x0 = b.getChannelData(0), q = Math.max(1, Math.round(b.sampleRate / 8000)), sr = b.sampleRate / q, M = Math.floor(x0.length / q), x = new Float32Array(M); for (let i = 0; i < M; i++) { let s = 0; for (let j = 0; j < q; j++) s += x0[i * q + j]; x[i] = s / q; }
    let pv = 0, pi = 0; for (let i = 0; i < M; i++) { const v = x[i]; pv = .97 * pv + v - pi; pi = v; x[i] = pv; } // bỏ ù thấp của micro
    const N = Math.round(sr * .036), H = Math.round(sr * .01), lo = Math.floor(sr / 520), hi = Math.ceil(sr / 70), st = [], en = []; let mx = 0;
    for (let s = 0; s + N + hi < M; s += H) { let e = 0; for (let i = 0; i < N; i++) e += x[s + i] * x[s + i]; en.push(e); if (e > mx) mx = e; }
    const C = new Float32Array(hi + 2);
    for (let k = 0; k < en.length; k++) { if (en[k] < mx * .015) { st.push(null); continue; } const s = k * H; let best = 0;
      for (let l = lo; l <= hi; l++) { let c = 0, e1 = 0; for (let i = 0; i < N; i++) { const v = x[s + i + l]; c += x[s + i] * v; e1 += v * v; } C[l] = c / Math.sqrt(en[k] * e1 + 1e-12); if (C[l] > best) best = C[l]; }
      let p = 0; if (best > .6) for (let l = lo + 1; l < hi; l++) if (C[l] >= best * .9 && C[l] >= C[l - 1] && C[l] >= C[l + 1]) { const a = C[l - 1], c = C[l + 1], d = a - 2 * C[l] + c; p = l + (d ? .5 * (a - c) / d : 0); break; }
      st.push(p ? 12 * Math.log2(sr / p / 100) : null); }
    const md = medOf(st.filter(v => v != null)); for (let i = 0; i < st.length; i++) if (st[i] != null && Math.abs(st[i] - md) > 11) st[i] = null;
    for (let i = 0; i < st.length; i++) { if (st[i] == null) continue; let j = i; while (j < st.length && st[j] != null && (j === i || Math.abs(st[j] - st[j - 1]) < 3.5)) j++; if (j - i < 4) for (let k = i; k < j; k++) st[k] = null; i = j - 1; }
    const sm = st.map((v, i) => v == null ? null : medOf(st.slice(Math.max(0, i - 2), i + 3).filter(u => u != null)));
    let a = sm.findIndex(v => v != null), z = sm.length - 1; while (z > a && sm[z] == null) z--; return a < 0 ? { st: [], e: [] } : { st: sm.slice(a, z + 1), e: en.slice(a, z + 1) }; }
  function medOf(a) { if (!a.length) return 0; const s = a.slice().sort((p, q) => p - q); return s[s.length >> 1]; }
  function sylCut(T, n) { // tách 2 âm tiết: chỗ ngắt dài nhất ở giữa, không có thì chỗ nhỏ tiếng nhất
    const L = T.st.length; if (n < 2) return [T.st]; const a = Math.floor(L * .25), b = Math.ceil(L * .75); let bs = 0, bl = 0; for (let i = a; i < b; i++) { let j = i; while (j < L && T.st[j] == null) j++; if (j - i > bl) { bl = j - i; bs = i; } if (j > i) i = j; }
    if (bl >= 3) return [T.st.slice(0, bs), T.st.slice(bs + bl)]; let m = a, mv = 1e9; for (let i = a; i < b; i++) { const w = Math.abs(i / L - .48) * .5 + 1, v = ((T.e[i - 1] || 0) + T.e[i] + (T.e[i + 1] || 0)) * w; if (v < mv) { mv = v; m = i; } } return [T.st.slice(0, m), T.st.slice(m)]; }
  const TPL = { 1: [[0, 0, 0, 0, 0], [-1.6, -.3, .4, .7, .8]], 2: [[-1.6, -2.2, -1, 1.3, 3.5], [-2.2, -1.4, 0, 1.4, 2.2]], 3: [[1.6, -.6, -2, -1.2, 2.2], [2, .3, -.7, -1.2, -.4]], 4: [[3, 2.3, .4, -2, -3.7], [1.6, 2.4, 1, -1.4, -3.6]] }, THI = { 1: 2.6, 2: -.6, 3: -4, 4: .8 };
  const TPRE = { 3: [[1.8, .8, -.3, -1, -1.3]], 4: [[.9, 1.5, .9, -.8, -2.5]] };
  function sylPts(seg) { const g = seg.filter(v => v != null); if (g.length < 7) return null; const h = g.slice(Math.floor(g.length * .08), Math.ceil(g.length * .95)), P = []; for (let i = 0; i < 5; i++) { const c = i * (h.length - 1) / 4, w = Math.max(1, h.length * .09); P.push(medOf(h.filter((_, j) => Math.abs(j - c) <= w))); } return P; }
  // want: thanh cần đọc; ref/mref: giọng giữa của người nói / giọng mẫu; mp: 5 điểm của giọng mẫu. Trả {ok, t: nghe giống thanh nào, q: 0..100}
  function toneJudge(P, want, ref, pre, mp, mref) {
    if (!P) return null; const mean = P.reduce((a, b) => a + b) / 5, u = P.map(v => v - mean), rg = Math.max(...u) - Math.min(...u), d = [0];
    const dist = (T, hi, ks) => { let b = 1e9; for (const k of ks) { let q = 0; for (let i = 0; i < 5; i++) q += (u[i] - T[i] * k) ** 2; b = Math.min(b, Math.sqrt(q / 5)); } return b + (ref != null ? .34 * Math.abs(mean - ref - hi) : 0); };
    for (let t = 1; t <= 4; t++) d.push(Math.min(...TPL[t].concat(pre && TPRE[t] || []).map(T => dist(T, THI[t] + (pre && t === 4 ? 1.5 : 0), t === 1 ? [1] : [.7, 1, 1.35, 1.7])))); if (rg > 3) d[1] += (rg - 3) * .4;
    if (mp) { const mm = mp.reduce((a, b) => a + b) / 5; d[want] = Math.min(d[want], dist(mp.map(v => v - mm), mm - mref, [.7, 1, 1.35])); }
    let t = 1; for (let i = 2; i <= 4; i++) if (d[i] < d[t]) t = i; let ok = d[want] - d[t] < (pre === null ? .7 : 1), cap = 100, flat = 0;
    // giọng gần như không lên xuống: thanh 2, 4 là sai; thanh 3 chỉ nhận khi giọng thật sự thấp
    const mr = mp ? Math.max(...mp) - Math.min(...mp) : 6, need = Math.min(pre === null ? 2.2 : 1.8, Math.max(1.1, mr * .36)); if ((want === 2 || want === 4) && rg < need || want === 3 && rg < 1.2 && (ref == null || mean - ref > -2.2)) { ok = false; flat = 1; t = 1; }
    if (want === 3 && ref == null && rg < 2.6) cap = 78; if (!ok && t === want) for (t = want === 1 ? 2 : 1; 0;); return { ok, flat, t: ok ? want : t, d, q: Math.round(Math.max(ok ? 72 : 20, Math.min(ok ? cap : 58, 112 - d[want] * 20))) }; }
  // chưa quen giọng người nói: từ hai chữ thì suy ra cao độ giữa từ chính hai chữ đó
  function pairRef(us, T) { const v = us.map((u, i) => u && T[i] < 5 ? u.reduce((a, b) => a + b) / 5 - THI[T[i]] - (i === 0 && T[i] === 4 ? 1.5 : 0) : null).filter(x => x != null); return v.length === 2 ? (v[0] + v[1]) / 2 : null; }
  /* --- nội dung --- */
  const PYG = [ // [nhóm, cách đọc, [cặp chữ cùng thanh, chỉ khác một âm]]
    ['zh / z', 'zh: cong lưỡi lên, đầu lưỡi gần vòm miệng. z: lưỡi thẳng, chạm sau răng.', [[['只', 'zhī', 'con (mèo, chó…)'], ['资', 'zī', 'tiền vốn']], [['找', 'zhǎo', 'tìm'], ['早', 'zǎo', 'sớm']], [['站', 'zhàn', 'đứng, bến'], ['赞', 'zàn', 'khen']]]],
    ['ch / c', 'ch: cong lưỡi và bật hơi mạnh. c: lưỡi thẳng, bật hơi như "ts-h".', [[['出', 'chū', 'ra'], ['粗', 'cū', 'thô']], [['炒', 'chǎo', 'xào'], ['草', 'cǎo', 'cỏ']], [['翅', 'chì', 'cánh'], ['次', 'cì', 'lần']]]],
    ['sh / s', 'sh: cong lưỡi, hơi xì dày. s: lưỡi thẳng, hơi xì mảnh như "x" tiếng Việt.', [[['是', 'shì', 'là'], ['四', 'sì', 'số 4']], [['山', 'shān', 'núi'], ['三', 'sān', 'số 3']], [['书', 'shū', 'sách'], ['苏', 'sū', 'họ Tô']]]],
    ['z / c', 'z: không bật hơi. c: bật hơi mạnh, để tay trước miệng phải thấy gió.', [[['字', 'zì', 'chữ'], ['次', 'cì', 'lần']], [['在', 'zài', 'ở'], ['菜', 'cài', 'rau, món ăn']], [['早', 'zǎo', 'sớm'], ['草', 'cǎo', 'cỏ']]]],
    ['j / zh', 'j: miệng cười, mặt lưỡi áp vòm miệng, gần "ch" tiếng Việt. zh: cong đầu lưỡi.', [[['鸡', 'jī', 'gà'], ['只', 'zhī', 'con (mèo, chó…)']], [['九', 'jiǔ', 'số 9'], ['肘', 'zhǒu', 'khuỷu tay']], [['叫', 'jiào', 'gọi, tên là'], ['照', 'zhào', 'chiếu, chụp']]]],
    ['q / ch', 'q: miệng cười, bật hơi ở mặt lưỡi. ch: cong đầu lưỡi rồi bật hơi.', [[['七', 'qī', 'số 7'], ['吃', 'chī', 'ăn']], [['桥', 'qiáo', 'cầu'], ['潮', 'cháo', 'thuỷ triều']]]],
    ['x / sh', 'x: miệng cười, lưỡi thấp, hơi xì nhẹ. sh: cong lưỡi, hơi xì dày.', [[['西', 'xī', 'phía tây'], ['诗', 'shī', 'thơ']], [['小', 'xiǎo', 'nhỏ'], ['少', 'shǎo', 'ít']], [['谢', 'xiè', 'cảm ơn'], ['射', 'shè', 'bắn']]]],
    ['j / q', 'j: không bật hơi. q: bật hơi mạnh.', [[['鸡', 'jī', 'gà'], ['七', 'qī', 'số 7']], [['见', 'jiàn', 'gặp'], ['欠', 'qiàn', 'nợ']]]],
    ['b / p', 'b: như "p" không bật hơi, không rung họng. p: bật hơi mạnh ra môi.', [[['爸', 'bà', 'bố'], ['怕', 'pà', 'sợ']], [['包', 'bāo', 'bao, túi'], ['抛', 'pāo', 'ném']], [['八', 'bā', 'số 8'], ['趴', 'pā', 'nằm sấp']]]],
    ['d / t', 'd: như "t" tiếng Việt. t: như "th" tiếng Việt, bật hơi.', [[['大', 'dà', 'to'], ['踏', 'tà', 'giẫm']], [['肚', 'dù', 'bụng'], ['兔', 'tù', 'thỏ']], [['弟', 'dì', 'em trai'], ['替', 'tì', 'thay cho']]]],
    ['g / k', 'g: như "c" tiếng Việt. k: bật hơi mạnh từ cổ họng.', [[['狗', 'gǒu', 'chó'], ['口', 'kǒu', 'miệng']], [['贵', 'guì', 'đắt'], ['愧', 'kuì', 'xấu hổ']]]],
    ['n / l', 'n: hơi ra mũi, bịt mũi là tắt tiếng. l: hơi ra hai bên lưỡi.', [[['牛', 'niú', 'con bò'], ['流', 'liú', 'chảy']], [['那', 'nà', 'kia'], ['辣', 'là', 'cay']], [['女', 'nǚ', 'nữ'], ['旅', 'lǚ', 'đi chơi xa']]]],
    ['r / l', 'r: cong lưỡi như zh nhưng rung họng, không rung lưỡi. l: đầu lưỡi chạm lợi.', [[['肉', 'ròu', 'thịt'], ['漏', 'lòu', 'rò rỉ']], [['入', 'rù', 'vào'], ['路', 'lù', 'đường']]]],
    ['an / ang', 'an: đầu lưỡi chạm lợi ở cuối. ang: miệng mở, âm vang trong họng.', [[['班', 'bān', 'lớp, ca'], ['帮', 'bāng', 'giúp']], [['饭', 'fàn', 'cơm'], ['放', 'fàng', 'đặt, thả']], [['蓝', 'lán', 'xanh lam'], ['狼', 'láng', 'con sói']]]],
    ['en / eng', 'en: như "ân", lưỡi chạm lợi. eng: như "âng", âm vang trong họng.', [[['门', 'mén', 'cửa'], ['萌', 'méng', 'đáng yêu']], [['分', 'fēn', 'phút, chia'], ['风', 'fēng', 'gió']], [['真', 'zhēn', 'thật'], ['蒸', 'zhēng', 'hấp']]]],
    ['in / ing', 'in: ngắn, lưỡi chạm lợi. ing: kéo dài, âm vang lên mũi.', [[['心', 'xīn', 'trái tim'], ['星', 'xīng', 'ngôi sao']], [['金', 'jīn', 'vàng'], ['京', 'jīng', 'kinh đô']], [['林', 'lín', 'rừng'], ['零', 'líng', 'số 0']]]],
    ['u / ü', 'u: tròn môi, lưỡi lùi. ü: đọc "i" rồi giữ nguyên lưỡi, chu môi lại.', [[['路', 'lù', 'đường'], ['绿', 'lǜ', 'xanh lá']], [['努', 'nǔ', 'gắng sức'], ['女', 'nǚ', 'nữ']]]]
  ];
  const PYT = [ // từ hai chữ theo cặp thanh (không có biến điệu)
    ['今天', 'jīntiān', 'hôm nay'], ['咖啡', 'kāfēi', 'cà phê'], ['中国', 'Zhōngguó', 'Trung Quốc'], ['今年', 'jīnnián', 'năm nay'], ['身体', 'shēntǐ', 'cơ thể'], ['铅笔', 'qiānbǐ', 'bút chì'], ['高兴', 'gāoxìng', 'vui'], ['车站', 'chēzhàn', 'bến xe'], ['妈妈', 'māma', 'mẹ'], ['他们', 'tāmen', 'họ'],
    ['昨天', 'zuótiān', 'hôm qua'], ['房间', 'fángjiān', 'căn phòng'], ['学习', 'xuéxí', 'học'], ['同学', 'tóngxué', 'bạn học'], ['苹果', 'píngguǒ', 'quả táo'], ['牛奶', 'niúnǎi', 'sữa bò'], ['学校', 'xuéxiào', 'trường học'], ['城市', 'chéngshì', 'thành phố'], ['朋友', 'péngyou', 'bạn bè'], ['儿子', 'érzi', 'con trai'],
    ['老师', 'lǎoshī', 'thầy cô'], ['火车', 'huǒchē', 'tàu hoả'], ['小学', 'xiǎoxué', 'tiểu học'], ['女儿', 'nǚ’ér', 'con gái'], ['米饭', 'mǐfàn', 'cơm trắng'], ['请问', 'qǐngwèn', 'xin hỏi'], ['椅子', 'yǐzi', 'cái ghế'], ['我们', 'wǒmen', 'chúng tôi'],
    ['面包', 'miànbāo', 'bánh mì'], ['上班', 'shàngbān', 'đi làm'], ['去年', 'qùnián', 'năm ngoái'], ['大学', 'dàxué', 'đại học'], ['电影', 'diànyǐng', 'phim'], ['汉语', 'Hànyǔ', 'tiếng Hán'], ['再见', 'zàijiàn', 'tạm biệt'], ['睡觉', 'shuìjiào', 'ngủ'], ['爸爸', 'bàba', 'bố'], ['谢谢', 'xièxie', 'cảm ơn'] ];
  const PYS = [['我是越南人。', 'wǒ shì Yuènán rén', 'Tôi là người Việt Nam.'], ['你叫什么名字？', 'nǐ jiào shénme míngzi', 'Bạn tên là gì?'], ['今天很热。', 'jīntiān hěn rè', 'Hôm nay nóng quá.'], ['我想喝茶。', 'wǒ xiǎng hē chá', 'Tôi muốn uống trà.'], ['这个多少钱？', 'zhège duōshao qián', 'Cái này bao nhiêu tiền?'], ['我去学校。', 'wǒ qù xuéxiào', 'Tôi đi đến trường.'], ['他是我朋友。', 'tā shì wǒ péngyou', 'Anh ấy là bạn tôi.'], ['明天见！', 'míngtiān jiàn', 'Mai gặp nhé!'], ['请问，车站在哪儿？', 'qǐngwèn, chēzhàn zài nǎr', 'Xin hỏi, bến xe ở đâu?'], ['我喜欢吃苹果。', 'wǒ xǐhuan chī píngguǒ', 'Tôi thích ăn táo.']];
  const TNAME = ['', 'thanh 1 (cao, ngang)', 'thanh 2 (đi lên)', 'thanh 3 (xuống thấp)', 'thanh 4 (rơi mạnh)', 'thanh nhẹ'];
  const TFIX = ['', 'Giữ giọng cao và ngang, kéo dài như hát một nốt.', 'Bắt đầu ở giữa rồi đẩy giọng lên, như hỏi lại "hả?".', 'Hạ giọng thật thấp, giữ ở đáy một chút rồi mới thả lên.', 'Bắt đầu thật cao rồi rơi nhanh, dứt khoát như quát. Đừng đọc thành dấu huyền.'];
  function pyTones(py, n) { // "xuéxiào" → [2,4]; chữ không dấu → 5
    const out = [], MK = '̄́̌̀'; for (const w of String(py).normalize('NFD').toLowerCase().replace(/ü/g, 'v').split(/[\s'’,，。？！?!-]+/)) for (const x of w.match(/[^aeiouv̀-ͯ]*[aeiouv̀-ͯ]+(?:ng(?![aeiouv])|n(?![aeiouv])|r(?![a-z]))?/g) || []) { const m = /[̄́̌̀]/.exec(x); out.push(m ? MK.indexOf(m[0]) + 1 : 5); }
    return out.length === n ? out : null; }
  /* --- sổ điểm: nhớ âm và thanh hay sai, bài sau gặp lại nhiều hơn --- */
  function pyq() { const f = F(); if (!f.pyq) f.pyq = { g: {}, t: {}, r: [], n: 0 }; return f.pyq; }
  function pyMark(o, k, ok) { const e = o[k] || (o[k] = [0, 0]); e[0]++; if (ok) e[1]++; if (e[0] > 30) { e[0] = 15; e[1] = Math.round(e[1] / 2); } }
  const pyWt = e => e ? .35 + 3 * (1 - (e[1] + 1) / (e[0] + 2)) : 1.6;
  function pyPick(a, w) { let s = a.reduce((q, x) => q + w(x), 0) * Math.random(); for (const x of a) { s -= w(x); if (s <= 0) return x; } return a[a.length - 1]; }
  function pyWeak() { const q = pyq(), L = []; PYG.forEach((g, i) => { const e = q.g[i]; if (e && e[0] >= 3 && e[1] / e[0] < .8) L.push([g[0], e[1] / e[0], 'pyg', i]); }); [1, 2, 3, 4].forEach(t => { const e = q.t[t]; if (e && e[0] >= 3 && e[1] / e[0] < .8) L.push(['thanh ' + t, e[1] / e[0], 'pys', 'mono']); }); return L.sort((a, b) => a[1] - b[1]).slice(0, 4); }
  let PR = null, PRN = 0;
  function pyStop() { PRN++; if (PR && PR.rec) { PR.rec = 0; try { Speech.abort(); } catch (e) { } duckEnd(); } PR = null; }
  function pyMenu() {
    if (!vol().v) { vol().v = 2; volApply(); } pyStop(); const f = F(), W = pyWeak(), paid = f.pyd === f.day; f.q.pyin = 1;
    modal(`<h3>🎤 练音 <span class="py">liànyīn</span> · Luyện phát âm</h3><div class="fw-pym">
      <button data-k="pys" data-i="mono">🎤 <b>Đọc theo: chữ đơn</b><small>4 thanh, máy vẽ đường giọng của bạn</small></button><button data-k="pys" data-i="duo">🎤 <b>Đọc theo: từ hai chữ</b><small>nối hai thanh cho mượt</small></button>
      <button data-k="pys" data-i="seen">🎤 <b>Từ bạn đã gặp</b><small>lấy từ Sổ từ</small></button><button data-k="pys" data-i="sent">🎤 <b>Đọc theo: cả câu</b><small>bắt chước nhịp và ngữ điệu</small></button>
      <button data-k="pyg" data-i="-1">👂 <b>Cặp âm dễ lẫn</b><small>zh/z, sh/s, in/ing, u/ü…</small></button><button data-k="pyt">👂 <b>Thanh đôi</b><small>nghe từ hai chữ, đoán thanh</small></button></div>
      ${W.length ? `<p>Cần luyện thêm: ${W.map(w => `<button class="fw-btn alt sm" data-k="${w[2]}" data-i="${w[3]}">${esc(w[0])} · ${Math.round(w[1] * 100)}%</button>`).join(' ')}</p>` : ''}
      <p class="tip">${paid ? 'Đã nhận thưởng luyện âm hôm nay. Luyện thêm vẫn được XP. Máy chấm gần đúng thôi, tai bạn nghe mẫu vẫn là chính.' : 'Xong một lượt, đạt từ 70%: +30元 (mỗi ngày một lần). Máy chấm gần đúng thôi, tai bạn nghe mẫu vẫn là chính.'}</p><button class="fw-btn alt" data-k="x">Đóng</button>`); H.save(); }
  /* --- nghe: cặp âm dễ lẫn / thanh đôi --- */
  function pyEar(kind, gi) { pyStop(); PR = { k: kind, gi: gi == null ? -1 : gi, i: 0, n: 8, ok: 0 }; pyEarQ(); }
  function pyEarQ() {
    const p = PR; if (!p) return; const q = pyq(); if (p.i >= p.n) return pyEnd(p.ok, p.n, p.k === 'g' ? 'pyg' : 'pyt', p.gi); p.done = 0; let body;
    if (p.k === 'g') { const gi = p.gi >= 0 ? p.gi : PYG.indexOf(pyPick(PYG, g => pyWt(q.g[PYG.indexOf(g)]))), g = PYG[gi], L = g[2].filter(x => x !== p.last), pr = p.last = L.length ? L[Math.floor(Math.random() * L.length)] : g[2][0]; p.g = gi; p.o = Math.random() < .5 ? pr.slice() : [pr[1], pr[0]]; p.a = Math.floor(Math.random() * 2);
      body = `<div class="fw-tones two">${p.o.map((w, i) => `<button class="fw-opt tn" data-k="pya" data-i="${i}"><b>${esc(w[1])}</b><span class="zh">${w[0]}</span><span class="py">${esc(w[1])}</span><small>${esc(w[2])}</small></button>`).join('')}</div>`; }
    else { const D = PYT.map(w => [w, pyTones(w[1], 2)]).filter(x => x[1]), pk = pyPick(D.filter(x => x[0] !== p.last), x => pyWt(q.t[x[1][0]]) + pyWt(q.t[x[1][1]])), T = pk[1]; p.last = pk[0]; const all = shuf(D.map(x => x[1].join('')).filter((v, i, a) => a.indexOf(v) === i && v !== T.join(''))), nearT = all.filter(v => +v[0] === T[0] || +v[1] === T[1]); p.o = shuf([T.join(''), ...nearT.slice(0, 3)]); p.a = p.o.indexOf(T.join('')); p.w = pk[0];
      body = `<div class="fw-tones">${p.o.map((v, i) => `<button class="fw-opt tn" data-k="pya" data-i="${i}"><span class="pt2">${v[0] < 5 ? tSvg(v[0] - 1) : '<i>·</i>'}${v[1] < 5 ? tSvg(v[1] - 1) : '<i>·</i>'}</span><b>${v[0]} + ${v[1] < 5 ? v[1] : 'nhẹ'}</b></button>`).join('')}</div>`; }
    modal(`<h3>👂 ${p.k === 'g' ? 'Cặp âm ' + esc(PYG[p.g][0]) : 'Thanh đôi'} · ${p.i + 1}/${p.n} <span class="py">đúng ${p.ok}</span></h3><div class="fw-row"><button class="fw-say" data-k="pyh" aria-label="Nghe lại">🔊</button><button class="fw-btn alt sm" data-k="pyhs">🐢 Chậm</button><p style="margin:0">Bạn vừa nghe ${p.k === 'g' ? 'chữ nào' : 'hai thanh nào'}?</p><button class="fw-btn alt sm" data-k="pym">Đổi bài</button></div>${body}<div class="fw-fb"></div>`);
    const n = PRN; setTimeout(() => { if (PR === p && n === PRN && !p.done) pyHear(); }, 350); }
  const pyWord = () => !PR ? '' : PR.k === 'g' ? PR.o[PR.a][0] : PR.w ? PR.w[0] : '';
  function pyHear(slow, z) { z = z || pyWord(); if (!z) return; if (!vol().v) return toast('🔇 Giọng đọc đang tắt. Bấm ☰ góc trên rồi chọn 🔊 để bật.'); if (slow) saySlow(z); else say(z, 'w'); }
  function saySlow(z, sp) { const n = ++SAYN; stopVoice(); ac(); vBuf(z, sp || 'w').then(b => { if (n !== SAYN || !b) return; const c = ac(), s = c.createBufferSource(), g = c.createGain(); s.buffer = voSlow(c, voPrep(c, b, false), .6); s.connect(g); g.connect(BUS.vo); const me = VSRC = { s, g }; s.onended = () => { if (VSRC === me) VSRC = null; }; s.start(); duck(s.buffer.duration); }); }
  function pyAns(i) {
    const p = PR; if (!p || p.done || !p.o) return; const q = pyq(), ok = i === p.a, bs = el.querySelectorAll('.fw-opt.tn'); p.done = 1; if (ok) p.ok++; if (bs[p.a]) bs[p.a].classList.add('ok'); if (!ok && bs[i]) bs[i].classList.add('no'); snd(ok ? 'ok' : 'no'); const nx = `<button class="fw-btn" data-k="pyn">${p.i + 1 < p.n ? 'Câu tiếp ▸' : 'Xem kết quả ▸'}</button>`;
    if (p.k === 'g') { pyMark(q.g, p.g, ok); const w = p.o[p.a]; see(w[0], w[1], w[2]); fb0(`${ok ? '✅ Đúng!' : '❌ Là <b>' + esc(w[1]) + '</b>.'} ${esc(PYG[p.g][1])}<div class="fw-row">${p.o.map(x => `<button class="fw-btn alt sm" data-k="pyx" data-hz="${x[0]}">🔊 <span class="zh">${x[0]}</span> <span class="py">${esc(x[1])}</span><small class="cv">${esc(x[2])}</small></button>`).join('')}${nx}</div>`); }
    else { const T = pyTones(p.w[1], 2); T.forEach((t, j) => { if (t < 5) pyMark(q.t, t, ok || +p.o[i][j] === t); }); see(p.w[0], p.w[1], p.w[2]); fb0(`${ok ? '✅ Đúng!' : '❌ Là ' + T.map(t => t < 5 ? 'thanh ' + t : 'thanh nhẹ').join(' + ') + '.'} <span class="zh big2">${p.w[0]}</span> <span class="py">${esc(p.w[1])}</span> = ${esc(p.w[2])}<div class="fw-row"><button class="fw-btn alt sm" data-k="pyhs">🐢 Nghe chậm</button>${nx}</div>`); }
    H.save(); setTimeout(() => { if (PR === p && p.done) pyHear(); }, 450); }
  function pyEnd(ok, n, k, i) { const f = F(), pct = Math.round(ok / n * 100); PR = null; let msg = ''; xp(pct >= 70 ? 3 : 1); if (pct >= 70) { dProg('pyin'); if (f.pyd !== f.day) { f.pyd = f.day; f.gold += 30; msg = '<p>🎉 <b>+30元</b></p>'; } } H.save(); snd(pct >= 70 ? 'done' : 'coin'); if (pct >= 90) confetti();
    modal(`<h3>${pct >= 90 ? '🌟 Rất chuẩn!' : pct >= 70 ? '👏 Tốt lắm!' : '💪 Thêm một lượt nữa nhé'}</h3><p>Đạt <b>${pct}%</b></p>${msg}<div class="fw-row"><button class="fw-btn" data-k="${k}" data-i="${i}">Luyện tiếp ▸</button><button class="fw-btn alt" data-k="pym">Đổi bài</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  /* --- nói: đọc theo mẫu, vẽ đường giọng --- */
  function pyDeck(kind) { const q = pyq(); if (kind === 'sent') return shuf(PYS).slice(0, 4);
    if (kind === 'phr') { const L = Object.entries(zS().ph).map(([h, v]) => [h, v[0], v[1]]); if (L.length) return shuf(L).slice(0, 5); }
    if (kind === 'seen') { const L = Object.entries(F().seen).map(([z, o]) => [z, o.py, o.vi]).filter(w => /^[㐀-鿿]{1,2}$/.test(w[0]) && pyTones(w[1], w[0].length) && vEnt(w[0], 'w')); if (L.length >= 5) return shuf(L).slice(0, 6); }
    const mono = kind === 'mono', L = (mono ? TONES.flat() : PYT).slice(), out = []; while (out.length < 6 && L.length) { const w = pyPick(L, x => (pyTones(x[1], x[0].length) || []).reduce((s, t) => s + (t < 5 ? pyWt(q.t[t]) : 0), .01)); L.splice(L.indexOf(w), 1); if (!mono || out.filter(x => pyTones(x[1], 1)[0] === pyTones(w[1], 1)[0]).length < 2) out.push(w); } return out; }
  function pySpeak(kind) { pyStop(); PR = { k: 's', kind, L: pyDeck(kind), i: 0, sum: 0, got: 0 }; PR.n = PR.L.length; pySpkQ(); }
  function pySpkQ() {
    const p = PR; if (!p) return; if (p.i >= p.n) return p.got ? pyEnd(p.sum / 100, p.got, 'pys', p.kind) : pyMenu(); p.w = p.L[p.i]; p.best = null; p.U = p.S = p.blob = null; const [z, py, vi] = p.w, n = z.replace(/[^㐀-鿿]/g, '').length; p.T = n <= 2 ? pyTones(py, n) : null; see(z.replace(/[。！？，]/g, ''), py, vi);
    modal(`<h3>🎤 Đọc theo · ${p.i + 1}/${p.n}</h3><div class="fw-pyw${p.T ? '' : ' st'}"><div class="wd"><div class="zh">${esc(z)}</div><div class="py">${esc(py)}</div><div class="vi">${esc(vi)}</div>${p.T ? `<div class="tn">${p.T.map(t => t < 5 ? tSvg(t - 1) : '<i>·</i>').join('')}</div>` : ''}</div>
      <div class="cvb"><canvas width="640" height="190" role="img" aria-label="Đường cao độ giọng mẫu và giọng bạn"></canvas><p class="lg"><i class="a"></i>giọng mẫu <i class="b"></i>giọng bạn</p></div></div>
      <div class="fw-row"><button class="fw-btn alt sm" data-k="pyh">🔊 Mẫu</button><button class="fw-btn alt sm" data-k="pyhs">🐢 Chậm</button><button class="fw-btn mic" data-k="pyr">🎤 Đọc theo</button><button class="fw-btn alt sm" data-k="pyme" disabled>▶ Giọng tôi</button><button class="fw-btn alt sm" data-k="pyn">${p.i + 1 < p.n ? 'Tiếp ▸' : 'Xong ▸'}</button><button class="fw-btn alt sm" data-k="pym">Đổi bài</button></div><div class="fw-fb"><span class="tip">Nghe mẫu, rồi bấm 🎤 và đọc to, rõ. Nói xong máy tự dừng.</span></div>`);
    pyDraw(); const id = PRN; vBuf(z, 'w').then(b => { if (PR !== p || p.w[0] !== z || id !== PRN || !b) return; p.S = f0Track(voPrep(ac(), b, false)); pyDraw(); }); setTimeout(() => { if (PR === p && p.w[0] === z && !p.rec) pyHear(); }, 400); }
  function pyDraw() { const p = PR, k = el && el.querySelector('.fw-pyw canvas'); if (!p || !k) return; const g = k.getContext('2d'), W = k.width, Hh = k.height; g.clearRect(0, 0, W, Hh); g.strokeStyle = '#e2d3a6'; g.lineWidth = 1; for (let i = 0; i < 5; i++) { const y = 16 + i * (Hh - 32) / 4; g.beginPath(); g.moveTo(52, y); g.lineTo(W - 6, y); g.stroke(); } g.fillStyle = '#5e4a2c'; g.font = '19px system-ui,sans-serif'; g.fillText('cao', 4, 24); g.fillText('thấp', 4, Hh - 10);
    const mid = T => medOf(T.st.filter(v => v != null)), line = (T, base, col, w) => { if (!T || !T.st.length) return; g.strokeStyle = col; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; let on = 0; g.beginPath(); T.st.forEach((v, i) => { if (v == null) { on = 0; return; } const x = 62 + i / Math.max(1, T.st.length - 1) * (W - 78), y = Math.max(8, Math.min(Hh - 8, Hh / 2 - (v - base) * Hh / 17)); if (on) g.lineTo(x, y); else g.moveTo(x, y); on = 1; }); g.stroke(); }, ur = p.T ? pyRef() : null;
    if (p.S) line(p.S, p.T && (ur != null || !p.U) ? PYREF : mid(p.S), '#2f7d46', 9); if (p.U) line(p.U, ur != null ? ur : mid(p.U), '#c2272d', 5); }
  const PYREF = 15.7; // cao độ giữa của giọng mẫu Xiaoxiao (nửa cung so với 100 Hz)
  function pyRef() { const r = pyq().r; return r.length >= 3 ? medOf(r) : null; }
  function pyRec() {
    const p = PR; if (!p || p.k !== 's') return; const bt = el.querySelector('.fw-m [data-k=pyr]'); if (p.rec) { try { Speech.stop(); } catch (e) { } return; }
    if (!window.Speech || !Speech.canRec()) return pyNoMic('Trình duyệt này chưa cho ghi âm.'); ++SAYN; stopVoice(); ac(); p.rec = 1; bt.textContent = '⏹ Đang nghe…'; bt.classList.add('on'); fb0('<div class="fw-lv"><i></i></div>Đọc to: <b>' + esc(p.w[1]) + '</b>'); if (BUS) { const t = AC.currentTime; duckTo(BUS.dk, 0, t, .03); duckTo(BUS.dfx, 0, t, .03); }
    const id = PRN, w0 = p.w, fin = () => { if (PR !== p || id !== PRN || p.w !== w0) return false; p.rec = 0; duckEnd(); const b = el.querySelector('.fw-m [data-k=pyr]'); if (b) { b.textContent = '🎤 Đọc lại'; b.classList.remove('on'); } return true; };
    const useSR = !Speech.isIOS && !/Android/i.test(navigator.userAgent) && (window.SpeechRecognition || window.webkitSpeechRecognition) && !p.noSR, done = r => { if (fin()) pyJudge(r); };
    const rec = () => Speech.listenRec({ max: p.kind === 'sent' ? 9000 : 5000, silence: 800, onLevel: v => { const i = el.querySelector('.fw-lv i'); if (i) i.style.width = Math.round(v * 100) + '%'; }, onDone: done, onError: m => { if (fin()) pyNoMic(m); } });
    if (useSR) Speech.listen({ force: 1, max: 6000, onDone: done, onError: () => { p.noSR = 1; if (PR === p && id === PRN && p.rec) rec(); } }); else rec(); }
  function pyNoMic(m) { let fr2 = 0; try { fr2 = window.top !== window; } catch (e) { fr2 = 1; } fb0('🎙️ ' + (fr2 ? 'Khung trang này không cho ghi âm. Mở <b>anniehihi.github.io/hoc-tieng-trung</b> bằng trình duyệt để máy nghe và chấm.' : esc(m)) + ' Vẫn luyện được: nghe 🐢 chậm rồi đọc theo đường màu xanh.'); }
  function pySim(A, B) { const nz = T => { const v = []; let l = null; T.st.forEach(x => { if (x != null) l = x; if (l != null) v.push(l); }); if (v.length < 12) return null; const o = []; for (let i = 0; i < 60; i++) o.push(v[Math.round(i * (v.length - 1) / 59)]); const m = o.reduce((a, b) => a + b) / 60; return o.map(x => x - m); }, a = nz(A), b = nz(B); if (!a || !b) return null; const D = Array.from({ length: 61 }, () => new Float64Array(61).fill(1e9)); D[0][0] = 0; for (let i = 1; i <= 60; i++) for (let j = Math.max(1, i - 12); j <= Math.min(60, i + 12); j++) D[i][j] = Math.abs(a[i - 1] - b[j - 1]) + Math.min(D[i - 1][j - 1], D[i - 1][j], D[i][j - 1]); return Math.max(0, Math.min(100, Math.round(115 - D[60][60] / 60 * 22))); }
  async function pyJudge({ blob, alts, spoke }) {
    const p = PR, id = PRN, w0 = p.w; if (!blob || spoke === false) return fb0('🤫 Chưa nghe thấy gì. Bấm 🎤 rồi đọc to hơn, gần micro hơn.'); fb0('Đang chấm…');
    let U = null; try { U = f0Track(await dec(ac(), await blob.arrayBuffer())); } catch (e) { } if (PR !== p || id !== PRN || p.w !== w0) return; p.blob = blob; const mb = el.querySelector('.fw-m [data-k=pyme]'); if (mb) mb.disabled = false;
    if (!U || U.st.filter(v => v != null).length < 10) return fb0('🤔 Giọng nhỏ quá, máy chưa đo được. Đọc to và ngân dài hơn một chút nhé.'); return pyJudged(U, alts); }
  async function pyJudged(U, alts) { // tách riêng để kiểm thử được bằng tệp giọng
    const p = PR, id = PRN, w0 = p.w, q = pyq(), hz = p.w[0].replace(/[^㐀-鿿]/g, ''), tips = []; p.U = U; let pct, chips = '';
    if (p.T) { const n = p.T.length, us = sylCut(U, n).map(sylPts), ss = p.S ? sylCut(p.S, n).map(sylPts) : [], ref = pyRef() == null ? pairRef(us, p.T) : pyRef(), R = p.T.map((t, i) => t > 4 ? null : toneJudge(us[i], t, ref, n > 1 ? i === 0 : null, ss[i], PYREF));
      us.forEach((u, i) => { if (u && p.T[i] < 5) { q.r.push(+(u.reduce((a, b) => a + b) / 5 - THI[p.T[i]]).toFixed(2)); if (q.r.length > 15) q.r.shift(); } }); R.forEach((r, i) => { if (r) pyMark(q.t, p.T[i], r.ok); }); const v = R.filter(Boolean); pct = v.length ? Math.round(v.reduce((a, r) => a + r.q, 0) / v.length) : 60; if (v.some(r => !r.ok)) pct = Math.min(pct, 65); // còn chữ sai thanh thì chưa đạt
      chips = [...hz].map((c, i) => `<span class="${!R[i] ? 'n' : R[i].ok ? 'y' : 'b'}">Chữ ${i + 1}${p.T[i] < 5 ? tSvg(p.T[i] - 1) : ''}<small>${!R[i] ? (p.T[i] > 4 ? 'thanh nhẹ' : 'chưa rõ') : R[i].ok ? 'đúng thanh' : R[i].flat ? 'phẳng quá' : 'như thanh ' + R[i].t}</small></span>`).join('');
      R.forEach((r, i) => { if (r && !r.ok) tips.push(`Chữ ${i + 1} cần ${TNAME[p.T[i]]}, ${r.flat ? 'nhưng giọng còn phẳng quá' : 'nghe như ' + TNAME[r.t]}. ${TFIX[p.T[i]]}`); }); }
    else { const s = p.S && pySim(p.S, U); pct = s == null ? 60 : s; tips.push(pct >= 75 ? 'Nhịp và ngữ điệu gần giống mẫu.' : 'So hai đường: chỗ nào đường đỏ phẳng hơn đường xanh thì lên xuống giọng mạnh hơn.'); }
    let H2 = null; if (alts && alts.length) { const r = Speech.score(hz, alts); if (!r.none) H2 = r.items; }
    else if (window.HOC_API && hz.length === 1 && p.blob) { fb0('Đang nghe kỹ âm đầu và vần…'); const j = await Speech.serverJudge(hz, p.blob).catch(() => null); if (PR !== p || id !== PRN || p.w !== w0) return; const r = j && Speech.scoreHeard(hz, j.heards || (j.heard ? [j.heard] : null)); if (r) H2 = r.items; }
    if (H2) { const B = H2.filter(x => x.st === 'near' || x.st === 'bad'); B.slice(0, 2).forEach(x => { if (x.hpy) tips.push(`Âm <b>${esc(Speech.mark(x.py))}</b> nghe như <b>${esc(Speech.mark(x.hpy))}</b>.` + pyTipOf(x.py, x.hpy)); }); if (B.length) pct = Math.min(pct, Math.round(100 - 45 * B.length / H2.length)); }
    pyShow(pct, chips, tips); }
  function fb0(t) { const e = el.querySelector('.fw-m .fw-fb'); if (e) e.innerHTML = t; }
  function pyTipOf(a, b) { const s = x => x.replace(/\d/, '').replace('v', 'ü'), I = x => (/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/.exec(x) || [''])[0], A = s(a), B = s(b), k = I(A) !== I(B) ? [I(A), I(B)] : [A.slice(I(A).length), B.slice(I(B).length)], g = PYG.find(x => { const y = x[0].split(' / '); return y.includes(k[0]) && y.includes(k[1]); }); return g ? ' ' + esc(g[1]) : ''; }
  function pyShow(pct, chips, tips) { const p = PR; if (!p) return; if (p.best == null) { p.best = pct; p.sum += pct; p.got++; } else if (pct > p.best) { p.sum += pct - p.best; p.best = pct; } pyq().n++; pyDraw(); snd(pct >= 70 ? 'ok' : 'no'); H.save();
    fb0(`<div class="fw-pyr"><b class="pc ${pct >= 85 ? 'y' : pct >= 70 ? 'm' : 'b'}">${pct}</b>${chips}<em>${pct >= 85 ? '🌟 Rất chuẩn!' : pct >= 70 ? '👍 Được rồi, thử cho giống đường xanh hơn.' : '💪 Nghe mẫu rồi đọc lại nhé.'}</em></div>${tips.map(t => '<p>' + t + '</p>').join('')}`); }
  async function pyMe() { const p = PR; if (!p || !p.blob) return; ++SAYN; stopVoice(); const c = ac(); try { const b = await dec(c, await p.blob.arrayBuffer()), s = c.createBufferSource(), g = c.createGain(); s.buffer = voNorm(c, b); s.connect(g); g.connect(BUS.vo); const me = VSRC = { s, g }; s.onended = () => { if (VSRC === me) VSRC = null; }; s.start(); duck(b.duration); } catch (e) { toast('Chưa phát lại được bản ghi'); } }

  /* ================= 复习 sổ ôn: lịch FSRS (từ 22/12), chung kho với phần học (H.S.vocab {py, vi, b: bậc, n: ngày đến hạn, l: số lần quên, a: ngày thêm, s/d/r/f: FSRS}) ================= */
  const GAPS = [1, 2, 4, 7, 15, 30, 60], SRW = /^[\u3400-\u9fff]{1,6}$/;
  const srV = () => H.S.vocab = H.S.vocab || {}, srDay = n => H.addDays(H.today, n);
  function srAdd(hz, py, vi, days) { const V = srV(); hz = String(hz || '').replace(/[，。！？、\s]/g, ''); if (!SRW.test(hz) || !py || !vi || V[hz]) return false; V[hz] = { py, vi: String(vi).slice(0, 60), b: 0, n: srDay(days == null ? 1 : days), a: H.today }; return true; }
  // Lịch ôn FSRS-6 (thuật toán mở của open-spaced-repetition, bộ số mặc định): s = độ bền (ngày), d = độ khó, r = ngày ôn gần nhất, f = hạn do FSRS đặt.
  // b (bậc 0-6) vẫn giữ để vườn hoa và phần học cũ dùng; phần khác tự đổi n thì suy lại s từ b.
  const FW = [.212, 1.2931, 2.3065, 8.2956, 6.4133, .8334, 3.0194, .001, 1.8722, .1666, .796, 1.4835, .0614, .2629, 1.6483, .6014, 1.8729, .5425, .0912, .0658, .1542], FDEC = -FW[20], FFAC = Math.pow(.9, 1 / FDEC) - 1, KEEP = .92;
  const fD0 = g => FW[4] - Math.exp(FW[5] * (g - 1)) + 1, fIvl = s => Math.max(1, Math.min(180, Math.round(s / FFAC * (Math.pow(KEEP, 1 / FDEC) - 1)))), dayN = (a, b) => { const q = x => { const [y, m, d] = String(x).split('-').map(Number); return Date.UTC(y, m - 1, d); }; return Math.round((q(b) - q(a)) / 864e5); };
  function srNext(w, g) { // g: 1 quên, 2 khó, 3 nhớ → {s, d, iv}
    let s = w.s, d = w.d, r = w.r; if (s == null || !r || (w.f && w.f !== w.n)) { const b = w.b || 0; if (!b) { s = null; } else { s = GAPS[b]; d = 5; r = H.addDays(w.n || H.today, -GAPS[b]); } }
    if (s == null) { s = FW[g - 1]; d = Math.min(10, Math.max(1, fD0(g))); return { s, d, iv: g < 2 ? 1 : fIvl(s) }; }
    const t = Math.max(0, dayN(r, H.today)); let n;
    if (!t) { let q = Math.exp(FW[17] * (g - 3 + FW[18])) * Math.pow(s, -FW[19]); if (g > 1) q = Math.max(1, q); n = s * q; }
    else { const R = Math.pow(1 + FFAC * t / s, FDEC); n = g < 2 ? Math.min(FW[11] * Math.pow(d, -FW[12]) * (Math.pow(s + 1, FW[13]) - 1) * Math.exp((1 - R) * FW[14]), s / Math.exp(FW[17] * FW[18])) : s * (1 + Math.exp(FW[8]) * (11 - d) * Math.pow(s, -FW[9]) * (Math.exp((1 - R) * FW[10]) - 1) * (g < 3 ? FW[15] : 1)); }
    n = Math.max(.1, Math.min(3650, n)); d = Math.min(10, Math.max(1, FW[7] * fD0(4) + (1 - FW[7]) * (d + (10 - d) * -(FW[6] * (g - 3)) / 9))); return { s: n, d, iv: g < 2 ? 1 : fIvl(n) }; }
  function srGrade(hz, ok, o) { const w = srV()[hz]; if (!w) return; if (ok && (w.n || '') > H.today) return; const g = !ok ? 1 : o && o.hard ? 2 : 3, x = srNext(w, g); let iv = x.iv; if (iv > 5) iv += Math.round((Math.random() - .5) * iv * .12); // xê dịch chút cho khỏi dồn một ngày
    w.s = +x.s.toFixed(3); w.d = +x.d.toFixed(2); w.r = H.today; w.n = w.f = srDay(iv); if (!ok) { w.l = (w.l || 0) + 1; w.b = Math.max(0, (w.b || 0) - 2); } else { let b = 0; GAPS.forEach((q, i) => { if (iv >= q) b = i; }); w.b = b; } }
  function srDue() { const V = srV(); return Object.keys(V).filter(k => SRW.test(k) && V[k].py && V[k].vi && (V[k].n || '') <= H.today).sort((a, b) => (V[a].n || '') < (V[b].n || '') ? -1 : (V[a].n || '') > (V[b].n || '') ? 1 : (V[a].b || 0) - (V[b].b || 0)); }
  const srW = k => { const w = srV()[k]; return { hz: k, py: w.py, vi: w.vi }; };
  function srPick(skip) { // từ đến hạn trước; hết thì từ hay quên / mới gặp; cuối cùng là từ bài 1
    const no = k => skip && skip.includes(k), D = srDue().filter(k => !no(k)); if (D.length) return srW(D[Math.floor(Math.random() * Math.min(6, D.length))]);
    const f = F(), V = srV(), N = Object.entries(f.seen).filter(([z, o]) => SRW.test(z) && z.length < 5 && o.py && o.vi && !V[z] && !no(z)); if (N.length) { const [z, o] = N[Math.floor(Math.random() * N.length)]; return { hz: z, py: o.py, vi: o.vi }; }
    const K0 = Object.keys(V).filter(k => SRW.test(k) && V[k].py && V[k].vi && !no(k)).sort((a, b) => (V[a].b || 0) - (V[b].b || 0) || (V[b].l || 0) - (V[a].l || 0)); if (K0.length) return srW(K0[Math.floor(Math.random() * Math.min(10, K0.length))]);
    const c = curCh(), W = words(UNIT(c ? c.u : 'p1')); return W[Math.floor(Math.random() * W.length)] || { hz: '你好', py: 'nǐ hǎo', vi: 'xin chào' }; }
  function srInit() { const f = F(); if (f.sr0) return; f.sr0 = 1; let i = 0; learnedList().forEach(w => srAdd(w.hz, w.py, w.vi, i++ % 6)); } // từ đã học trước đây: rải ra 6 ngày cho khỏi dồn
  // hỏi lần lượt n từ; sai thì từ đó quay lại; xong gọi cb(số từ nhớ ngay). Bấm "Để sau" là thôi
  function srRun(n, head, cb, each, list) {
    const L = list ? list.slice() : [], used = []; while (L.length < n) { const w = srPick(used); if (!w || used.includes(w.hz)) break; used.push(w.hz); L.push(w); } const N = L.length; let done = 0, first = 0; const miss = {};
    const go = () => { if (!L.length) { modal(''); return cb && cb(first, N); } const w = L.shift(); ask(w, `${head} · ${done + 1}/${N} <button class="fw-btn alt sm" data-k="x">Để sau</button>`, r => { if (r) { done++; if (!miss[w.hz]) first++; each && each(); } else { miss[w.hz] = 1; L.splice(Math.min(1, L.length), 0, w); } go(); }, null, miss[w.hz] ? 'mean' : null); }; go(); }
  /* nhiệm vụ ôn: làm việc trong làng thì được hỏi từ sắp quên; trả lời đúng mới tính */
  const RV = { k: '', n: 0, w: 0 };
  function rvTick(dt) { if (!RV.n) return; if (modalOpen || DLG || CUT || LOCK || FISH || SIT || P.sw > 0) { RV.w = .45; return; } RV.w -= dt; if (RV.w > 0) return; const d = DT(), t = d.L.find(x => x.k === RV.k), n = t ? Math.min(RV.n, t.n - t.c) : 0; RV.n = 0; if (n > 0) srRun(n, '🔁 Ôn từ', () => { }, () => dStep(t, 1)); }
  function srGo() { const n = Math.min(10, Math.max(5, srDue().length)); srRun(n, '🔁 Ôn từ sắp quên', (a, b) => { const lf = srDue().length; xp(3); snd('done'); H.save(); modal(`<h3>🔁 Ôn xong ${b} từ</h3><p>Nhớ ngay từ lần đầu: <b>${a}/${b}</b>. Từ nào nhớ thì càng lâu mới hỏi lại; từ nào quên thì mai gặp lại.</p><div class="fw-row">${lf ? `<button class="fw-btn" data-k="srgo">Ôn tiếp (${lf}) ▸</button>` : ''}<button class="fw-btn alt" data-k="x">Xong</button></div>`); }, () => { const t = DT().L.find(x => x.k === 'rev'); if (t && t.c < t.n) dStep(t, 1); }); }

  /* ================= ⚡ học nhanh 速成 · 🌉 cầu Hán Việt · 🎧 nghe rảnh tay (22/12) ================= */
  // Mục tiêu: ít phút nhất mà nhớ nhiều nhất. Buổi học = ôn từ sắp quên → từ mới theo cụm 3 → câu → nói → Hán Việt → chốt lại từ mới.
  const FDATA = () => window.FAST || { rules: [], words: [], hv: {}, tips: {} };
  const HVC = c => (window.HV || {})[c] || FDATA().hv[c] || '';
  const hvOf = hz => { const w = FDATA().words.find(x => x[0] === hz); if (w && w[3]) return w[3]; const t = [...String(hz)].filter(c => HZ1.test(c)).map(HVC); return t.length && t.every(Boolean) ? t.join(' ') : ''; };
  const tipOf = hz => FDATA().tips[hz] || '';
  function fsS() { const f = F(), s = f.fs = f.fs || {}; s.m = s.m || 15; s.d = s.d || {}; s.r = s.r || {}; return s; }
  /* --- âm tiết và thanh --- */
  const SYL = /^(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(?:iang|iong|uang|ang|eng|ing|ong|iao|ian|uai|uan|üan|ai|ei|ao|ou|an|en|in|un|ün|er|ia|ie|iu|ua|uo|ui|ue|üe|a|o|e|i|u|ü)r?$/, TMK = '̄́̌̀';
  const noTone = s => String(s).normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC').toLowerCase(), toneIn = s => { const m = /[̄́̌̀]/.exec(String(s).normalize('NFD')); return m ? TMK.indexOf(m[0]) + 1 : 5; };
  function pySyl(py, hz) { // "xuésheng" → ['xué','sheng'] (đủ số chữ; 儿 có thể dính vào chữ trước)
    const W = String(py || '').toLowerCase().replace(/[，。！？!?,.…]/g, ' ').split(/[\s'’\-\/]+/).filter(Boolean), n = [...String(hz)].filter(c => HZ1.test(c)).length;
    const rec = (ci, p, left) => { if (ci === W.length) return left ? null : []; const rem = W[ci].slice(p); if (!rem) return rec(ci + 1, 0, left); if (left < 1 || (p && !/^[bpmfdtnlgkhjqxrzcsyw]/.test(noTone(rem)))) return null;
      for (let L = Math.min(6, rem.length); L; L--) { const a = rem.slice(0, L); if (!SYL.test(noTone(a))) continue; const r = rec(ci, p + L, left - 1); if (r) return [a, ...r]; } return null; };
    return rec(0, 0, n) || (/儿/.test(hz) ? rec(0, 0, n - 1) : null); }
  const reTone = (s, t) => numPy(noTone(s) + t);
  function toneSet(w) { const S = pySyl(w.py, w.hz); if (!S || S.length > 4) return null; const ix = S.map((s, i) => toneIn(s) < 5 ? i : -1).filter(i => i >= 0); if (!ix.length) return null; const ok = S.join(' '), out = new Set([ok]); let k = 0;
    while (out.size < 4 && k++ < 60) { const c = S.slice(), i = ix[Math.floor(Math.random() * ix.length)], t = 1 + Math.floor(Math.random() * 4); c[i] = reTone(c[i], t); if (ix.length > 1 && Math.random() < .35) { const j = ix[Math.floor(Math.random() * ix.length)]; c[j] = reTone(c[j], 1 + Math.floor(Math.random() * 4)); } out.add(c.join(' ')); }
    return out.size < 3 ? null : { ok, L: shuf([...out]) }; }
  /* --- kho câu: câu giáo trình, hội thoại, câu đời thường ở trấn; tách sẵn từng từ kèm pinyin --- */
  let SBK = null, FDI = null, FSL = null;
  const zOnly = s => String(s || '').replace(/[^㐀-鿿]/g, '');
  function fsAll() { if (FSL) return FSL; const seen = {}, L = []; for (let i = 1; i <= 15; i++) words(UNIT('h' + i)).forEach(w => { if (!seen[w.hz] && w.py && w.vi) { seen[w.hz] = 1; L.push(Object.assign({ u: i }, w)); } }); if (L.length) FSL = L; return L; }
  function fDict() { if (FDI) return FDI; const D = FDI = Object.assign({}, dict()), put = (z, p, v) => { if (z && p && v && !(D[z] && D[z].py)) D[z] = { py: p, vi: v }; }; fsAll().forEach(w => { D[w.hz] = { py: w.py, vi: w.vi }; }); FDATA().words.forEach(w => { if (!D[w[0]]) D[w[0]] = { py: w[1], vi: w[2], x: 1 }; }); /* x: từ ghép tặng, không dùng để tách câu (有时间 không phải 有时+间) */ ZSC.forEach(s => s.kw.forEach(w => put(w[0], w[1], w[2]))); return D; }
  function fSeg(s) { const D = fDict(), a = [...zOnly(s)], out = []; let i = 0; while (i < a.length) { let h = ''; for (let L = Math.min(6, a.length - i); L; L--) { const w = a.slice(i, i + L).join(''); if (D[w] && D[w].py && !D[w].x) { h = w; break; } } if (!h) return null; out.push(h); i += h.length; } return out; }
  function sBank() { if (SBK) return SBK; const D = fDict(), seen = {}, out = []; const add = (hz, py, vi, tk, sp) => { const z = zOnly(hz); if (!z || !py || !vi || seen[z] || z.length < 3 || z.length > 16) return; tk = tk || fSeg(z); if (!tk || tk.length < 2 || tk.length > 9 || tk.some(t => !D[t] || !D[t].py)) return; seen[z] = 1; out.push({ hz, py, vi, tk, sp }); };
    (window.COURSE_ALL || window.COURSE || []).forEach(u => (u.s || []).forEach(x => { const [h, p, v] = x.split('|'); add(h.replace(/\//g, ''), p, v, h.split('/').map(zOnly).filter(Boolean)); })); SENT0.forEach(x => add(...x)); (FDATA().sents || []).forEach(x => add(x[0], x[1], x[2]));
    Object.values(window.DIALOG || {}).forEach(d => (d.l || []).forEach(l => add(l[1], l[2], l[3]))); const vo = {}; Object.values(ZNPC).forEach(n => vo[n.at] = n.v);
    ZSC.forEach(s => s.L.forEach(l => { if (l[0] === 'n') add(l[1], l[2], l[3], 0, vo[s.k]); else l[2].forEach(o => { if (o[3] === 1) add(o[0], o[1], o[2], 0, 'me'); }); })); ZAMB.forEach(c => c.forEach(l => add(l[0], l[1], l[2], 0, 'me')));
    if (out.length > 60) SBK = out; return out; }
  const knows = z => !!srV()[z] || !!F().st.learned[z];
  function sentWith(hz, lo, hi) { const R = sBank().filter(s => s.tk.includes(hz) && s.tk.length >= (lo || 2) && s.tk.length <= (hi || 8)).map(s => ({ s, u: s.tk.filter(t => t !== hz && !knows(t)).length + s.tk.length * .12 })).sort((a, b) => a.u - b.u); return R.length ? R[Math.floor(Math.random() * Math.min(3, R.length))].s : null; }
  const tkHTML = (tk, blank) => tk.map(t => t === blank ? '<span class="fs-w bl"><b></b><span class="py">?</span></span>' : `<span class="fs-w"><b class="zh">${esc(t)}</b><span class="py">${esc(fDict()[t].py)}</span></span>`).join('');
  /* --- chọn kiểu câu hỏi theo độ nhớ: từ mới thì nhận mặt, từ đã quen thì phải tự nhớ ra --- */
  function askTy(w) { const v = srV()[w.hz], b = v ? v.b || 0 : 0, L = b < 1 ? ['mean', 'listen', 'lmean'] : b < 3 ? ['lmean', 'pick', 'tone', 'cloze', 'cloze'] : ['pick', 'tone', 'cloze', 'cloze'];
    for (const t of shuf(L)) { if (t === 'cloze' && !sentWith(w.hz, 3)) continue; if (t === 'tone' && !(vol().v && toneSet(w))) continue; if ((t === 'listen' || t === 'lmean') && !vol().v) continue; return t; } return 'mean'; }
  /* --- kế hoạch một buổi --- */
  const FSN = { 5: [3, 1, 1, 0], 10: [6, 3, 2, 1], 15: [8, 4, 3, 2], 20: [11, 5, 4, 2] }; // [từ mới tối đa, câu, nói, từ ghép Hán Việt]
  function fsNewList(n) { const c = curCh(), L = fsAll(), V = srV(), u = c && c.kind === 'hsk' ? +String(c.u).slice(1) || 1 : 1, N = L.filter(w => !V[w.hz]); return N.filter(w => w.u >= u).concat(N.filter(w => w.u < u)).slice(0, n); }
  // chia giờ: câu ôn ~7 giây, từ mới trọn vòng ~47 giây. Ôn được ưu tiên; nợ ôn nhiều thì tự bớt từ mới (chạy thử 32 ngày: cách cũ để nợ dồn tới 68 từ)
  function fsPlan(m) { const q = FSN[m] || FSN[15], due = srDue().length, nt = Object.values(srV()).filter(v => v.a === H.today && v.fs).length, T = m * 57 - q[1] * 18 - q[2] * 20 - (q[3] ? 30 + q[3] * 15 : 0), cap = Math.floor((T - (due * 7 > T ? 47 : 0)) / 7), d = Math.min(due, cap), nn = Math.max(0, Math.min(q[0], 24 - nt, Math.max(due > cap * 2 ? 0 : 1, Math.floor((T - d * 7) / 47)))); return { due: d, left: due - d, nw: fsNewList(nn), st: q[1], sp: q[2], cw: d > cap * .7 ? 0 : q[3], hv: q[3] > 0, nt }; }
  const fsFree = () => FDATA().words.filter(w => !srV()[w[0]] && [...w[0]].every(c => fsChars().has(c))); let FCH = null, FCHN = -1;
  function fsChars() { const V = srV(), n = Object.keys(V).length; if (FCHN !== n) { FCHN = n; FCH = new Set(Object.keys(V).concat(Object.keys(F().st.learned)).flatMap(z => [...z])); } return FCH; }
  function fsFore() { const L = fsAll(), V = srV(), met = L.filter(w => V[w.hz]).length, firm = L.filter(w => V[w.hz] && (V[w.hz].b || 0) >= 3).length, n7 = L.filter(w => V[w.hz] && V[w.hz].a && V[w.hz].a > srDay(-7)).length, left = L.length - met, eta = p => p > 0 ? srDay(Math.ceil(left / p)) : ''; return { all: L.length, met, firm, p7: n7 / 7, left, eta }; }
  const dVi = d => { const [y, m, a] = String(d).split('-'); return +a + '/' + +m + (y !== String(H.today).slice(0, 4) ? '/' + y : ''); };
  let FS = null;
  function fsView() { if (DLG || CUT || LOCK) return; if (FS) FS = null; pyStop(); const s = fsS(), p = fsPlan(s.m), k = fsFore(), hv = FDATA().rules.filter(r => s.r[r.k]).length, today = s.d[H.today], rows = [p.due ? `🌸 ôn ${p.due} từ` : '', p.nw.length ? `🌱 ${p.nw.length} từ mới` : '', `🧩 ${p.st} câu`, `🎤 nói ${p.sp} câu`].filter(Boolean).join(' · ');
    modal(`<h3>⚡ <span class="zh">速成</span> <span class="py">sùchéng</span> · Học nhanh${today ? ` <small>hôm nay đã học ${Math.max(1, Math.round(today.t / 60))} phút</small>` : ''}</h3>
      <div class="fs-seg" role="group" aria-label="Thời lượng">${[5, 10, 15, 20].map(m => `<button data-k="fsm" data-i="${m}" class="${m === s.m ? 'on' : ''}">${m} phút</button>`).join('')}</div>
      <p class="fs-pl">${rows}${p.left ? ` · còn ${p.left} từ chờ ôn buổi sau` : ''}${p.nt >= 24 ? '. Hôm nay đã nhận đủ từ mới, giờ ôn cho chắc' : ''}</p>
      <button class="fw-btn" data-k="fsgo">▶ Bắt đầu ${s.m} phút</button>
      <div class="fs-pr"><div class="bar"><i class="m" style="width:${(k.met / k.all * 100).toFixed(1)}%"></i><i class="f" style="width:${(k.firm / k.all * 100).toFixed(1)}%"></i></div><p>HSK1: đã gặp <b>${k.met}/${k.all}</b> từ, nhớ chắc <b>${k.firm}</b>. ${k.left ? `Mỗi ngày một buổi ${s.m} phút thì gặp hết khoảng <b>${dVi(k.eta(FSN[s.m][0]))}</b>${k.p7 >= .5 ? `; theo nhịp 7 ngày qua là ${dVi(k.eta(k.p7))}` : ''}.` : 'Đã gặp hết từ HSK1!'}</p></div>
      <div class="fs-3"><button class="fw-btn alt" data-k="hvv">🌉 Cầu Hán Việt<small>${hv}/${FDATA().rules.length} nhịp</small></button><button class="fw-btn alt" data-k="wkv">🎧 Nghe rảnh tay<small>tắt màn hình vẫn nghe</small></button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  /* --- chạy buổi học --- */
  const FSST = { on: ['🌸', 'Ôn từ sắp quên'], nw: ['🌱', 'Từ mới'], st: ['🧩', 'Câu'], sp: ['🎤', 'Nói'], hv: ['🌉', 'Hán Việt'], ch: ['🏁', 'Chốt từ mới'] };
  const fsDueTy = w => { const b = (srV()[w.hz] || {}).b || 0; if (b >= 2 && Math.random() < .6 && pySyl(w.py, w.hz)) return 'spell'; return askTy(w); };
  function fsSteps(p) { const Q = [], add = (st, o) => Q.push(Object.assign({ st }, o)), N = p.nw;
    srDue().slice(0, p.due).forEach(k => { const w = srW(k); add('on', { k: 'q', w, ty: fsDueTy(w), gr: 1 }); });
    for (let i = 0; i < N.length; i += 3) { const g = N.slice(i, i + 3), [a, b, c] = g, q = (w, ty) => w && add('nw', { k: 'q', w, ty }); add('nw', { k: 'card', w: a }); if (b) add('nw', { k: 'card', w: b }); q(a, 'lmean'); if (c) add('nw', { k: 'card', w: c }); q(b, 'mean'); q(c, 'lmean'); q(a, 'pick'); q(b, 'listen'); q(c, 'pick'); if (i) { const o = N[i - 3 + Math.floor(Math.random() * 3)]; q(o, 'tone'); } }
    const pool = shuf(N.map(w => w.hz).concat(srDue().slice(0, p.due), Object.keys(srV()).filter(z => SRW.test(z)))), used = new Set(), S = []; const nh = new Set(N.map(w => w.hz)); for (const z of pool) { if (S.length >= p.st + p.sp) break; const s = sentWith(z, 3, 7); if (s && !used.has(s.hz) && s.tk.filter(t => !knows(t) && !nh.has(t)).length < 2) { used.add(s.hz); S.push(Object.assign({ key: z }, s)); } }
    S.slice(0, p.st).forEach((s, i) => add('st', { k: ['lsent', 'build', 'build'][i % 3], s })); const sp = S.slice(p.st); for (const w of N) { if (sp.length >= p.sp) break; if (w.hz.length > 1) sp.push({ hz: w.hz, py: w.py, vi: w.vi, tk: [w.hz] }); } sp.slice(0, p.sp).forEach(s => add('sp', { k: 'say', s }));
    if (p.hv) { const fr = shuf(fsFree()).slice(0, p.cw); if (fr.length) fr.forEach(w => add('hv', { k: 'cw', w })); const r = FDATA().rules.find(r => !fsS().r[r.k]); if (r) hvSteps(r, fr.length ? 2 : 3).forEach(o => add('hv', o)); }
    shuf(N).forEach(w => add('ch', { k: 'q', w, ty: pySyl(w.py, w.hz) ? 'spell' : 'pick', fin: 1 })); return Q; }
  const hvSteps = (r, n) => [{ k: 'hvc', r }].concat(shuf(r.q).slice(0, n || 4).map((q, i, a) => ({ k: 'hvq', r, q, last: i === a.length - 1 })));
  function fsRun(Q, o) { modal(''); sttWarm(); FS = Object.assign({ Q, i: -1, n0: Q.length, ok: 0, all: 0, miss: {}, t: 0, at: 0, nw: [], cw: [], id: {} }, o); fsNext(); }
  function fsGo() { const s = fsS(), p = fsPlan(s.m), Q = fsSteps(p); if (!Q.length) return toast('Chưa có gì để học, vào làng gặp thêm từ mới nhé'); fsRun(Q, { kind: 'day', m: s.m }); }
  function fsTime() { if (!FS) return; const n = Date.now(); if (FS.at) FS.t += Math.min(45, (n - FS.at) / 1000); FS.at = n; }
  function fsNext() { fsTime(); const s = FS; if (!s) return; s.i++; s.x = null; if (s.i >= s.Q.length) return fsEnd(); fsDraw(); }
  function fsHead() { const s = FS, c = s.Q[s.i], S = s.Q.filter(q => q.st === c.st), [ic, t] = FSST[c.st] || ['', '']; return `<div class="fs-h"><span>${s.kind === 'day' ? ic + ' ' + t + ` ${S.indexOf(c) + 1}/${S.length}` : esc(s.title || '')}</span><div class="bar"><i style="width:${Math.round(s.i / s.Q.length * 100)}%"></i></div><button class="fw-btn alt sm" data-k="fsx">Nghỉ</button></div>`; }
  function fsRes(ok, c) { const s = FS; if (!s) return; s.all++; if (ok) s.ok++; else if (c && c.w) { const z = c.w.hz || c.w[0]; s.miss[z] = (s.miss[z] || 0) + 1; if (c.k === 'q' && s.miss[z] <= 3) s.Q.splice(Math.min(s.Q.length, s.i + 4), 0, { st: c.st, k: 'q', w: c.w, ty: s.miss[z] > 1 ? 'mean' : 'pick', re: 1 }); } }
  function fsDraw() { const s = FS, c = s.Q[s.i], me = s.i; if (c.k === 'card') return fsCard(c); if (c.k === 'q' && c.ty === 'spell') return fsSpell(c); if (c.k === 'build') return fsBuild(c); if (c.k === 'say') return fsSay(c); if (c.k === 'hvc') return hvCard(c.r);
    if (c.k === 'q') return ask(c.w, fsHead(), r => { if (FS !== s || s.i !== me) return; fsRes(r, c); fsNext(); }, fsPool(c.w), c.ty === 'tone' && !toneSet(c.w) ? 'listen' : c.ty === 'cloze' && !sentWith(c.w.hz, 3) ? 'pick' : c.ty, { ng: !c.gr });
    if (c.k === 'lsent') { const o = shuf(sBank().filter(x => x.hz !== c.s.hz && x.vi !== c.s.vi && Math.abs(x.tk.length - c.s.tk.length) < 3)).slice(0, 2); fsPick(`<p>Nghe rồi chọn nghĩa</p><button class="fw-say lg" data-k="fsay" aria-label="Nghe lại">🔊</button><button class="fw-btn alt sm" data-k="fslow">🐢 Chậm</button>`, shuf([{ h: esc(c.s.vi), ok: 1 }, ...o.map(x => ({ h: esc(x.vi) }))]), `<div class="fs-tk sm" style="justify-content:center;display:inline-flex">${tkHTML(c.s.tk)}</div><small style="display:block">${esc(c.s.vi)}</small>`); return setTimeout(() => FS === s && s.i === me && say(c.s.hz, c.s.sp), 250); }
    if (c.k === 'hvq') { const [z, py, h, vi] = c.q, bad = c.q.slice(4), fk = c.r.k === 'fake'; return fsPick(fk ? `<div class="fs-w big1"><b class="zh">${esc(z)}</b><span class="py">${esc(py)}</span></div><p>Hán Việt là <b>${esc(h)}</b>. Nghĩa thật là gì?</p>` : `<p>Hán Việt</p><div class="fs-hv">${esc(h)}</div><p>nghĩa: ${esc(vi)}. Đọc là gì?</p>`, shuf([{ h: esc(fk ? vi : py), ok: 1 }, ...bad.map(x => ({ h: esc(x) }))]), `<span class="fs-w"><b class="zh">${esc(z)}</b><span class="py">${esc(py)}</span></span> <span>${esc(h)}: ${esc(vi)}</span>`, z); }
    if (c.k === 'cw') { const [z, py, vi] = c.w, o = shuf(FDATA().words.filter(x => x[0] !== z && x[2] !== vi)).slice(0, 3); return fsPick(`<p>Ghép các chữ đã biết</p><div class="fs-tk">${hvChips(z, py)}</div><p>Hán Việt: <b>${esc(hvOf(z))}</b>. Nghĩa là gì?</p>`, shuf([{ h: esc(vi), ok: 1 }, ...o.map(x => ({ h: esc(x[2]) }))]), `<span class="fs-w"><b class="zh">${esc(z)}</b><span class="py">${esc(py)}</span></span> <span>${esc(vi)}. Được tặng thêm một từ!</span>`, z); } }
  const fsPool = w => { const a = fsAll(), i = a.findIndex(x => x.hz === w.hz); return i < 0 ? null : a.slice(Math.max(0, i - 14), i + 15); };
  function fsPick(top, os, fb, zh) { const s = FS; s.x = { os, fb, zh }; modal(`${fsHead()}<div class="fw-two fs-k"><div class="fw-q">${top}</div><div class="fw-opts${os.length === 4 ? ' g2' : ''}">${os.map((o, i) => `<button class="fw-opt" data-k="fsa" data-i="${i}">${o.h}</button>`).join('')}<div class="fw-fb"></div></div></div>`); }
  function fsAns(i) { const s = FS, x = s && s.x; if (!x || !x.os || x.done) return; x.done = 1; const c = s.Q[s.i], o = x.os[i], bs = el.querySelectorAll('.fw-m .fw-opt'), ok = !!o.ok; x.os.forEach((q, k) => { if (q.ok) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no'); snd(ok ? 'ok' : 'no'); if (c.k === 'lsent') { if (!ok) say(c.s.hz, c.s.sp); } else say(x.zh, 'w');
    if (c.k === 'cw') { const [z, py, vi] = c.w; see(z, py, vi); srAdd(z, py, vi, ok ? 3 : 1); s.cw.push(z); } if (c.k === 'hvq' && c.last && c.r) { fsS().r[c.r.k] = 1; } fsRes(ok, c.k === 'cw' ? null : c); el.querySelector('.fw-m .fw-fb').innerHTML = `${ok ? '✅' : '❌'} ${x.fb}<button class="fw-btn" data-k="fsn">Tiếp ▸</button>`; }
  function hvChips(z, py) { const S = pySyl(py, z) || [], a = [...z]; return a.map((ch, i) => `${i ? '<i>+</i>' : ''}<span class="fs-w"><b class="zh">${esc(ch)}</b><span class="py">${esc(S[i] || pyChar(ch))}</span><small>${esc(HVC(ch) || '')}</small></span>`).join(''); }
  function fsCard(c) { const w = c.w, s = FS; see(w.hz, w.py, w.vi); if (srAdd(w.hz, w.py, w.vi, 1)) { const v = srV()[w.hz]; v.fs = 1; s.nw.push(w); } const ex = sentWith(w.hz, 2, 7), h = hvOf(w.hz), tip = tipOf(w.hz); s.x = { ex };
    modal(`${fsHead()}<div class="fw-two fs-c"><div class="fw-q"><div class="big">${esc(w.hz)}</div><div class="py lg">${esc(w.py)}</div><div class="fw-row" style="justify-content:center"><button class="fw-say" data-k="sayw" data-hz="${esc(w.hz)}" aria-label="Nghe">🔊</button><button class="fw-btn alt sm" data-k="fslw" data-hz="${esc(w.hz)}">🐢 Chậm</button></div></div>
      <div><div class="vi">${esc(w.vi)}</div>${h ? `<div class="fs-tk sm">${hvChips(w.hz, w.py)}<i>=</i><b class="hvw">${esc(h)}</b></div>` : ''}${tip ? `<p class="fs-tip">💡 ${esc(tip)}</p>` : ''}${ex ? `<div class="fs-ex"><button class="fw-say sm" data-k="fsex" aria-label="Nghe câu">🔊</button><div><div class="fs-tk sm">${tkHTML(ex.tk)}</div><small>${esc(ex.vi)}</small></div></div>` : ''}</div></div><button class="fw-btn" data-k="fsn">Đọc to 2 lần rồi bấm tiếp ▸</button>`);
    const me = s.i; setTimeout(() => FS === s && s.i === me && say(w.hz, 'w'), 250); }
  /* --- ghép âm: nhìn nghĩa, tự nhớ cách đọc --- */
  function fsSpell(c) { const w = c.w, S = pySyl(w.py, w.hz), bag = new Set(S); let k = 0; while (bag.size < Math.max(4, S.length + 3) && k++ < 80) { const a = S[Math.floor(Math.random() * S.length)], t = 1 + Math.floor(Math.random() * 4); if (Math.random() < .6) bag.add(reTone(a, t)); else { const o = fsAll()[Math.floor(Math.random() * fsAll().length)], q = pySyl(o.py, o.hz); if (q) bag.add(q[0]); } } const T = shuf([...bag].concat(S.filter((x, i) => S.indexOf(x) !== i))); FS.x = { S, T, pick: [], err: 0, w, t0: Date.now() }; fsSpDraw(); }
  function fsSpDraw(bad) { const x = FS.x, c = FS.Q[FS.i], w = x.w; modal(`${fsHead()}<div class="fw-two fs-k"><div class="fw-q"><p>Đọc thế nào?</p><div class="vi lg">${esc(w.vi)}</div>${x.done ? `<div class="big">${esc(w.hz)}</div><div class="py lg">${esc(w.py)}</div>` : `<p class="tip">${S1(x.S.length)}</p>`}</div><div><div class="fw-sent">${x.pick.map(i => `<b>${esc(x.T[i])}</b>`).join(' ') || '<i>nhẩm trong đầu trước, rồi bấm từng âm</i>'}</div>
      <div class="fw-tiles">${x.T.map((t, i) => `<button class="fw-opt tile${x.pick.includes(i) ? ' used' : ''}${bad === i ? ' bad' : ''}" data-k="fst" data-i="${i}"${x.pick.includes(i) || x.done ? ' disabled' : ''}>${esc(t)}</button>`).join('')}</div><div class="fw-fb">${x.done ? `${x.err ? '🟡 Nhớ thêm chút nữa' : '✅ Nhớ rồi!'} ${esc(tipOf(w.hz))}<button class="fw-btn" data-k="fsn">Tiếp ▸</button>` : '<button class="fw-btn alt" data-k="fsgv">Không nhớ, xem đáp án</button>'}</div></div></div>`); }
  const S1 = n => n === 1 ? '1 âm' : n + ' âm, bấm theo thứ tự';
  function fsTap(i) { const s = FS, x = s && s.x; if (!x || x.done || x.pick.includes(i)) return; const c = s.Q[s.i]; if (c.k === 'build') return fsBTap(i); if (x.T[i] !== x.S[x.pick.length]) { x.err++; snd('no'); if (x.err >= 3) return fsGive(); return fsSpDraw(i); } x.pick.push(i); snd('tap'); if (x.pick.length < x.S.length) return fsSpDraw(); x.done = 1; snd('ok'); fsSpEnd(!x.err); }
  function fsSpEnd(ok) { const s = FS, x = s.x, c = s.Q[s.i]; if (c.gr) srGrade(x.w.hz, ok, { hard: Date.now() - x.t0 > 20000 }); fsRes(ok, c); fsSpDraw(); say(x.w.hz, 'w'); }
  function fsGive() { const s = FS, x = s && s.x; if (!x || x.done || !x.S) return; x.done = 1; x.err = x.err || 1; x.pick = []; fsSpEnd(false); }
  /* --- xếp câu --- */
  function fsBuild(c) { const tk = c.s.tk; let o = tk.map((_, i) => i); for (let k = 0; k < 8; k++) { o = shuf(o); if (o.some((v, i) => v !== i)) break; } FS.x = { o, pick: [], err: 0 }; fsBDraw(); }
  function fsBDraw(bad) { const s = FS, x = s.x, q = s.Q[s.i].s, D = fDict(); modal(`${fsHead()}<p class="fs-pl">Xếp thành câu: <b>${esc(q.vi)}</b></p><div class="fw-sent fs-tk">${x.pick.length ? tkHTML(x.pick.map(i => q.tk[i])) : '<i>bấm các ô bên dưới theo đúng thứ tự</i>'}</div>
      ${x.done ? '' : `<div class="fw-tiles">${x.o.map(i => `<button class="fw-opt tile two${x.pick.includes(i) ? ' used' : ''}${bad === i ? ' bad' : ''}" data-k="fst" data-i="${i}"${x.pick.includes(i) ? ' disabled' : ''}><span class="zh">${esc(q.tk[i])}</span> <span class="py">${esc(D[q.tk[i]].py)}</span><small>${esc(viShort(D[q.tk[i]].vi))}</small></button>`).join('')}</div>`}<div class="fw-fb">${x.done ? `${x.err ? '🟡' : '✅'} <span>${esc(q.py)}</span> <button class="fw-say sm" data-k="fsay" aria-label="Nghe">🔊</button><button class="fw-btn" data-k="fsn">Tiếp ▸</button>` : ''}</div>`); }
  const viShort = v => { v = String(v).split(/[;,(]/)[0].trim(); return v.length > 16 ? v.slice(0, 15) + '…' : v; };
  function fsBTap(i) { const s = FS, x = s.x, q = s.Q[s.i].s, goal = q.tk.join(''), b = x.pick.map(j => q.tk[j]).join('') + q.tk[i]; if (!goal.startsWith(b)) { x.err++; snd('no'); return fsBDraw(i); } x.pick.push(i); snd('tap'); if (x.pick.length < q.tk.length) { say(q.tk[i], 'w'); return fsBDraw(); } x.done = 1; snd('ok'); fsRes(x.err < 2); q.tk.forEach(t => { const d = fDict()[t]; see(t, d.py, d.vi); }); fsBDraw(); say(q.hz, q.sp); }
  /* --- nói: máy nhà nghe rồi chấm theo từng âm; không có micro thì tự chấm --- */
  function sttWarm() { try { if (window.HOC_API) fetch(window.HOC_API + 'stt', { cache: 'no-store' }).catch(() => { }); } catch (e) { } }
  let MICN = 0; function micStop() { MICN++; try { Speech.abort(); } catch (e) { } duckEnd(); }
  function micOnce(o) { // {max, sil, st(chữ), lv(0-1), got(chữ nghe được), bad(lời báo, hỏng hẳn?)}
    if (!window.Speech) return o.bad('Máy này chưa nhận giọng', 1); const me = ++MICN, live = () => me === MICN; ++SAYN; stopVoice(); ac(); if (BUS) { const t = AC.currentTime; duckTo(BUS.dk, 0, t, .03); duckTo(BUS.dfx, 0, t, .03); }
    const end = f => { if (!live()) return; MICN++; duckEnd(); f(); }, got = s => { s = zOnly(String(s || '').replace(/[0-9]/g, d => '零一二三四五六七八九'[d])); end(() => s ? o.got(s) : o.bad('Chưa nghe ra tiếng Trung, nói lại nhé')); };
    const native = () => { let pt = ''; const h = Speech.hasAny() && Speech.listen({ lang: 'zh-CN', force: true, noRec: true, max: o.max || 9000, onPartial: s => { pt = s || pt; }, onDone: ({ alts }) => got((alts && alts[0]) || pt), onError: m => end(() => o.bad(m || 'Chưa bật được micro', !/Bấm đọc lại/.test(m || ''))) }); /* trang Claude: mic trình duyệt bị chặn thì chuyển sang mic của Claude, bấm lại là được */ if (!h) end(() => o.bad('Chưa bật được micro', 1)); };
    if (window.HOC_API && Speech.canRec()) return Speech.listenRec({ max: o.max || 9000, silence: o.sil || 1000, onLevel: v => live() && o.lv && o.lv(v), onDone: async ({ blob, spoke }) => { if (!live()) return; if (!blob || !spoke) return end(() => o.bad('Chưa nghe thấy gì, nói to hơn nhé')); o.st && o.st('Đang nghe lại…'); try { const j = await fetch(window.HOC_API + 'stt?t=', { method: 'POST', body: blob, signal: AbortSignal.timeout(20000) }).then(r => r.json()); if (!live()) return; if (!j.ok) throw 0; got(j.text); } catch (e) { end(() => o.bad('Chưa nối được máy nghe, thử lại nhé')); } }, onError: m => end(() => o.bad(m, 1)) });
    native(); }
  const noMic = () => { return !window.Speech || !(Speech.hasAny() || (window.HOC_API && Speech.canRec())); };
  function fsSay(c) { FS.x = { self: FS.nomic || noMic(), tr: 0 }; fsSayDraw(); }
  function fsSayDraw(msg) { const s = FS, x = s.x, q = s.Q[s.i].s, D = fDict(), md = x.show ? (x.it ? `<div class="fs-tk">${(P => [...zOnly(q.hz)].map((ch, i) => { const it = x.it[i] || {}; return `<span class="fs-w ${{ ok: 'y', tone: 'm', near: 'm' }[it.st] || 'b'}"><b class="zh">${esc(ch)}</b><span class="py">${esc(P[i] || Speech.mark(it.py || '') || pyChar(ch))}</span></span>`; }).join(''))(q.tk.flatMap(t => { const S = pySyl(D[t].py, t) || [], n = [...t].length; return Array.from({ length: n }, (_, i) => S.length === n ? S[i] : ''); }))}</div>` : `<div class="fs-tk">${tkHTML(q.tk)}</div>`) + '' : '';
    modal(`${fsHead()}<div class="fw-two fs-k"><div class="fw-q"><p>Nói bằng tiếng Trung</p><div class="vi lg">${esc(q.vi)}</div>${x.show ? '<button class="fw-say" data-k="fsay" aria-label="Nghe mẫu">🔊</button>' : ''}</div><div>${md}<div class="fw-fb" aria-live="polite">${msg || (x.self ? 'Đọc to câu này, rồi mở câu mẫu để so.' : 'Nhẩm trong đầu rồi bấm nói.')}</div>
      ${x.self ? x.show ? '<div class="fw-row"><button class="fw-btn" data-k="fsok" data-i="1">Nói được ▸</button><button class="fw-btn alt" data-k="fsok" data-i="0">Chưa được ▸</button></div>' : '<button class="fw-btn" data-k="fssh">👁 Mở câu mẫu</button>' : `<div class="fw-row"><button class="fw-btn${x.res != null ? ' alt' : ''} fs-mic" data-k="fsmic">${x.rec ? '⏹ Đang nghe…' : x.res != null ? '🎤 Nói lại' : '🎤 Nói'}</button>${x.res != null ? '<button class="fw-btn" data-k="fsn">Tiếp ▸</button>' : '<button class="fw-btn alt" data-k="fssh">👁 Xem câu mẫu</button>'}</div>`}</div></div>`); }
  function fsMic() { const s = FS, x = s && s.x; if (!x || x.wait) return; if (x.rec) { try { Speech.stop(); } catch (e) { } return; } const q = s.Q[s.i].s, me = s.i, live = () => FS === s && s.i === me; x.rec = 1; fsSayDraw('<div class="fw-lv"><i></i></div>Nói xong thì dừng một chút');
    micOnce({ st: t => { if (live()) { x.wait = 1; fsSayDraw(t); } }, lv: v => { const i = live() && el.querySelector('.fw-m .fw-lv i'); if (i) i.style.width = Math.round(v * 100) + '%'; }, bad: (m, dead) => { if (!live()) return; x.rec = x.wait = 0; if (dead) { s.nomic = x.self = 1; m += '. Chuyển sang tự chấm nhé.'; } fsSayDraw('🎙 ' + esc(m)); },
      got: t => { if (!live()) return; x.rec = x.wait = 0; x.tr++; let r = null; try { r = Speech.score(zOnly(q.hz), [t]); } catch (e) { } const pct = r ? r.pct : 0, first = x.res == null; x.res = Math.max(x.res || 0, pct); x.show = 1; x.it = r && !r.none ? r.items : null; snd(pct >= 70 ? 'ok' : 'no'); if (first) fsRes(pct >= 70); fsSayDraw(`${pct >= 85 ? '🌟' : pct >= 70 ? '👍' : '💪'} <b>${pct}</b> điểm. Máy nghe được: “${esc(PYX(t))}”${pct < 70 ? '. Nghe mẫu rồi nói lại nhé.' : ''}`); if (pct < 85) setTimeout(() => live() && say(q.hz, q.sp), 500); } }); }
  function fsShow() { const s = FS, x = s && s.x; if (!x || x.rec) return; const q = s.Q[s.i].s; x.show = 1; if (!x.self && x.res == null) { x.res = 0; s.all++; } fsSayDraw(x.self ? 'So với câu mẫu: bạn nói được chưa?' : 'Nghe mẫu, rồi thử nói lại.'); say(q.hz, q.sp); }
  /* --- kết buổi --- */
  function fsFirst(hz, m) { const w = srV()[hz]; if (!w) return; const g = !m ? 3 : m < 2 ? 2 : 1; w.s = FW[g - 1]; w.d = +Math.min(10, Math.max(1, fD0(g))).toFixed(2); w.r = H.today; w.b = 0; w.n = srDay(1); w.f = w.n; if (g === 1) w.l = (w.l || 0) + 1; }
  function fsQuit() { const s = FS; if (!s) return modal(''); micStop(); if (s.i < 2 || s.kind !== 'day') { FS = null; Q = null; s.nw.forEach(w => fsFirst(w.hz, 1)); H.save(); return s.kind === 'hv' ? hvView() : modal(''); } fsEnd(1); }
  function fsEnd(cut) { fsTime(); const s = FS; FS = null; Q = null; if (s.kind === 'hv') { H.save(); snd('done'); xp(2); const n = FDATA().rules.filter(r => fsS().r[r.k]).length; return hvView(`🎉 Xong nhịp cầu này, đúng ${s.ok}/${s.all}. Đã xây ${n}/${FDATA().rules.length} nhịp.`); }
    s.nw.forEach(w => fsFirst(w.hz, s.miss[w.hz] || (cut ? 1 : 0))); const f = F(), S = fsS(), d = S.d[H.today] = S.d[H.today] || { t: 0, nw: 0, ok: 0, all: 0, n: 0 }, full = !cut; d.t += Math.round(s.t); d.nw += s.nw.length; d.ok += s.ok; d.all += s.all; d.n++; const K = Object.keys(S.d).sort(); while (K.length > 60) delete S.d[K.shift()];
    let gold = 0, dn = 0; if (full || s.t > 240) { gold = full && !d.g ? 60 : 15; if (full) d.g = 1; f.gold += gold; xp(full ? 15 : 6); const D = DT(); ['less', 'rev'].forEach(k => { const t = D.L.find(t => t.k === k); if (t && t.c < t.n) { dn++; dStep(t, t.n - t.c, 1); } }); actCount('fast'); } H.save(); snd('done'); try { confetti(); } catch (e) { }
    const hard = Object.entries(s.miss).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([z]) => z).filter(z => srV()[z]), k = fsFore(), wk = Array.from({ length: 7 }, (_, i) => S.d[srDay(i - 6)]), mx = Math.max(600, ...wk.map(x => x ? x.t : 0));
    modal(`<h3>🎉 <span class="zh">学得好！</span> <span class="py">xué de hǎo!</span> · Học tốt lắm</h3><div class="fs-sum"><div><b>${Math.max(1, Math.round(s.t / 60))}</b>phút</div><div><b>${s.nw.length + s.cw.length}</b>từ mới</div><div><b>${s.all ? Math.round(s.ok / s.all * 100) : 0}%</b>trả lời đúng</div><div class="wk" role="img" aria-label="Phút học 7 ngày qua">${wk.map((x, i) => `<i style="height:${x ? Math.max(12, Math.round(x.t / mx * 100)) : 4}%" class="${x ? 'on' : ''}${i === 6 ? ' td' : ''}"></i>`).join('')}<small>7 ngày qua</small></div></div>
      ${hard.length ? `<p><b>Mai gặp lại kỹ hơn</b></p><div class="fw-chips">${hard.map(z => `<button data-k="sayw" data-hz="${esc(z)}"><span class="zh">${esc(z)}</span><small>${esc(srV()[z].py)} · ${esc(srV()[z].vi)}</small></button>`).join('')}</div>` : ''}
      <p>HSK1: đã gặp <b>${k.met}/${k.all}</b> từ, nhớ chắc <b>${k.firm}</b>${k.left ? `, đều nhịp này thì gặp hết khoảng <b>${dVi(k.eta(FSN[s.m || 15][0]))}</b>` : ''}.${gold ? ` Thưởng <b>+${gold + dn * 25}元</b>${dn ? `, xong luôn ${dn === 2 ? 'việc Học và Ôn' : 'một việc'} hôm nay` : ''}.` : ''}</p>
      <p class="tip">Nghe lại các từ hôm nay trước khi ngủ, sáng mai nhớ chắc hơn nhiều.</p><div class="fw-row"><button class="fw-btn" data-k="wkgo" data-i="new">🎧 Nghe lại ${s.nw.length ? 'từ vừa học' : 'từ dễ quên'}</button><button class="fw-btn alt" data-k="x">Vào làng chơi</button></div>`); }
  /* --- 🌉 cầu Hán Việt --- */
  function hvView(msg) { FS = null; Q = null; const s = fsS(), R = FDATA().rules, nx = R.findIndex(r => !s.r[r.k]), fr = fsFree(), got = FDATA().words.filter(w => srV()[w[0]]).length;
    modal(`<h3>🌉 <span class="zh">汉越桥</span> <span class="py">Hàn Yuè qiáo</span> · Cầu Hán Việt</h3><p class="fs-pl">${msg ? esc(msg) : 'Tiếng Việt có rất nhiều từ gốc Hán. Biết cách đổi âm thì đoán được cả từ chưa học.'} Đã đoán được ${got}/${FDATA().words.length} từ ghép${fr.length ? '' : ', học thêm chữ mới thì có từ mới'}.</p>
      <div class="fs-br">${R.map((r, i) => `<button data-k="hvr" data-i="${i}" class="${s.r[r.k] ? 'y' : i === nx ? 'nx' : ''}"><b>${i + 1}</b>${esc(r.b || r.t)}${s.r[r.k] ? ' ✓' : ''}</button>`).join('')}</div>
      <div class="fw-row"><button class="fw-btn" data-k="hvw"${fr.length ? '' : ' disabled'}>🎁 Đoán ${fr.length ? Math.min(6, fr.length) + ' ' : ''}từ ghép</button><button class="fw-btn alt" data-k="fsv">◂ Học nhanh</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  function hvCard(r) { const s = FS; s.x = {}; modal(`${fsHead()}<h3>🌉 ${esc(r.t)}</h3><p class="fs-rl">${esc(r.s)}</p><div class="fs-gr">${r.ex.map(e => `<button data-k="sayw" data-hz="${esc(e[0])}"><span class="hvw">${esc(e[2])}</span><i>→</i><span class="fs-w"><b class="zh">${esc(e[0])}</b><span class="py">${esc(e[1])}</span></span><small>${esc(e[3])}</small></button>`).join('')}</div><button class="fw-btn" data-k="fsn">Bấm nghe thử từng ô, rồi làm thử ▸</button>`); }
  /* --- 🎧 nghe rảnh tay: ghép giọng thu sẵn (Trung + Việt) thành một bản nghe, tắt màn hình vẫn chạy --- */
  let WK = null; const viSay = v => String(v || '').replace(/\([^)]*\)/g, '').replace(/[;\/]/g, ',').replace(/\s+/g, ' ').replace(/\s+,/g, ',').replace(/^[,\s]+|[,\s]+$/g, '').trim();
  const WKK = { new: ['🌙 Trước khi ngủ', 'từ mới hôm nay và từ sắp phải ôn'], weak: ['🌧 Từ hay quên', 'những từ nhớ kém nhất'], less: ['📖 Bài đang học', 'từ và câu của chương hiện tại'], town: ['🏙 Câu đời thường', 'đi chợ, gọi món, hỏi đường ở trấn'] };
  function wavOf(x, R) { const ab = new ArrayBuffer(44 + x.length * 2), d = new DataView(ab), W = (o, s) => { for (let i = 0; i < s.length; i++) d.setUint8(o + i, s.charCodeAt(i)); }; W(0, 'RIFF'); d.setUint32(4, 36 + x.length * 2, true); W(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, R, true); d.setUint32(28, R * 2, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); W(36, 'data'); d.setUint32(40, x.length * 2, true); const p = new Int16Array(ab, 44); for (let i = 0; i < x.length; i++) p[i] = Math.max(-1, Math.min(1, x[i])) * 32000; return new Blob([ab], { type: 'audio/wav' }); }
  function wkList(k) { const V = srV(), out = [], W = z => { const w = srW(z); return { hz: z, py: w.py, vi: w.vi, sp: 'w' }; }, all = Object.keys(V).filter(z => SRW.test(z) && V[z].py && V[z].vi), S = s => ({ hz: s.hz, py: s.py, vi: s.vi, sp: s.sp, st: 1 }), add = (L, ns) => { L.forEach(z => out.push(W(z))); const u = new Set(); for (const z of L) { if (u.size >= ns) break; const s = sentWith(z, 3, 8); if (s && !u.has(s.hz)) { u.add(s.hz); out.push(S(s)); } } };
    if (k === 'town') { shuf(ZSC).slice(0, 2).forEach(sc => { const v = Object.values(ZNPC).find(n => n.at === sc.k); sc.L.forEach(l => { const o = l[0] === 'c' && l[2].find(o => o[3] === 1); if (l[0] === 'n') out.push({ hz: l[1], py: l[2], vi: l[3], sp: v && v.v, st: 1 }); else if (o) out.push({ hz: o[0], py: o[1], vi: o[2], sp: 'me', st: 1 }); }); }); return out; }
    if (k === 'less') { const c = curCh(), u = UNIT(c && c.kind === 'hsk' ? c.u : 'h1'), L = words(u).slice(0, 16); L.forEach(w => out.push({ hz: w.hz, py: w.py, vi: w.vi, sp: 'w' })); (u && u.s || []).slice(0, 6).forEach(x => { const [h, p, v] = x.split('|'); out.push({ hz: h.replace(/\//g, ''), py: p, vi: v, st: 1 }); }); return out; }
    if (k === 'weak') { add(all.sort((a, b) => (V[b].l || 0) - (V[a].l || 0) || (V[a].b || 0) - (V[b].b || 0)).slice(0, 16), 4); return out; }
    const T = all.filter(z => V[z].a === H.today), N = all.filter(z => !T.includes(z)).sort((a, b) => (V[a].n || '') < (V[b].n || '') ? -1 : 1); add(T.slice(-14).concat(N.slice(0, Math.max(4, 14 - T.length))), 5); return out; }
  function wkView() { FS = null; Q = null; if (WK && WK.au) return wkDraw(); modal(`<h3>🎧 <span class="zh">随身听</span> <span class="py">suíshēntīng</span> · Nghe rảnh tay</h3><p class="fs-pl">Đeo tai nghe, bấm chạy rồi tắt màn hình. Mỗi từ đọc tiếng Trung, chừa lúc để nhẩm nghĩa, đọc tiếng Việt, rồi đọc lại chậm.</p><div class="fs-wk">${Object.entries(WKK).map(([k, v]) => `<button data-k="wkgo" data-i="${k}"><b>${v[0]}</b><small>${v[1]}</small></button>`).join('')}</div><div class="fw-row"><button class="fw-btn alt" data-k="fsv">◂ Học nhanh</button><button class="fw-btn alt" data-k="x">Đóng</button></div>`); }
  const wkCSec = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  async function wkGo(k) { wkStop(); const L = wkList(k), me = WK = { k, L, cue: [] }; if (!L.length) { WK = null; return toast('Chưa có từ nào để nghe'); } modal(`<h3>🎧 ${WKK[k][0]}</h3><p class="fs-pl" id="fsWk">Đang ghép ${L.length} mục…</p><div class="fs-h"><div class="bar"><i></i></div></div>`);
    const au = new Audio(); au.preload = 'auto'; const u0 = URL.createObjectURL(wavOf(new Float32Array(4800), 24000)); au.src = u0; au.play().catch(() => { }); // iPhone: phải bấm chạy ngay trong lúc chạm
    try { const c = ac(), R = 24000, ev = []; let t = .4; const put = (b, g) => { if (!b) return 0; ev.push([t, b]); t += b.duration + g; return 1; };
      for (let i = 0; i < L.length; i++) { const x = L[i], z = await vBuf(x.hz, x.sp || 'w'), v = await vBuf(viSay(x.vi), 'vi'); if (WK !== me) return; const ii = el.querySelector('.fw-m .fs-h .bar i'); if (ii) ii.style.width = Math.round((i + 1) / L.length * 100) + '%'; if (!z) continue; const n = voPrep(c, z, false), sl = voPrep(c, z, true), t0 = t; if (x.st) { put(sl, .9); if (v) put(voPrep(c, v, false), .4); else t += .9; put(n, Math.min(3, n.duration + .6)); put(n, 1.3); } else { put(n, .9); if (v) put(voPrep(c, v, false), .4); else t += .8; put(sl, Math.min(1.8, n.duration + .7)); put(n, 1); } me.cue.push([t0, x]); }
      if (!ev.length) throw 0; const O = window.OfflineAudioContext || window.webkitOfflineAudioContext, len = Math.ceil((t + .6) * R), oc = new O(1, len, R); ev.forEach(([a, b]) => { const s = oc.createBufferSource(); s.buffer = b; s.connect(oc.destination); s.start(a); }); const r = await new Promise((ok, no) => { oc.oncomplete = e => ok(e.renderedBuffer); const p = oc.startRendering(); if (p && p.then) p.then(ok, no); }); if (WK !== me) return;
      URL.revokeObjectURL(u0);
      me.url = URL.createObjectURL(wavOf(r.getChannelData(0), R)); me.au = au; me.dur = t; au.loop = !!me.lp; au.src = me.url; au.ontimeupdate = wkTick; au.onplay = au.onpause = () => { wkBtns(); }; au.onended = () => { wkBtns(); if (WK === me && !me.cnt) { me.cnt = 1; xp(4); actCount('walk'); H.save(); } };
      try { if (navigator.mediaSession) { navigator.mediaSession.metadata = new MediaMetadata({ title: WKK[k][0].replace(/^\S+ /, ''), artist: 'Hành trình Thanh Sơn', album: L.length + ' mục' }); const A = (n, h) => { try { navigator.mediaSession.setActionHandler(n, h); } catch (e) { } }; A('play', () => au.play()); A('pause', () => au.pause()); A('seekbackward', () => wkJump(-1)); A('seekforward', () => wkJump(1)); A('previoustrack', () => wkJump(-1)); A('nexttrack', () => wkJump(1)); } } catch (e) { }
      wkDraw(); au.play().catch(() => wkBtns());
    } catch (e) { if (WK === me) WK = null; modal(`<h3>🎧 Chưa ghép được bản nghe</h3><p>Kiểm tra mạng rồi thử lại nhé.</p><button class="fw-btn" data-k="wkgo" data-i="${k}">Thử lại</button><button class="fw-btn alt" data-k="x">Đóng</button>`); } }
  function wkCur() { const w = WK; if (!w || !w.au) return -1; let i = -1; w.cue.forEach((c, k) => { if (c[0] <= w.au.currentTime + .05) i = k; }); return Math.max(0, i); }
  function wkDraw() { const w = WK, i = wkCur(), x = (w.cue[i] || [])[1] || {}; w.i = i; modal(`<h3>🎧 ${WKK[w.k][0]} <small class="wk-n">${i + 1}/${w.cue.length}</small></h3><div class="wk-c"><div class="zh${x.st ? ' s' : ''}">${esc(x.hz)}</div><div class="py lg">${esc(x.py)}</div><div class="vi">${esc(x.vi)}</div></div><div class="fs-h"><div class="bar"><i class="wk-p"></i></div><span class="wk-t"></span></div>
      <div class="fw-row"><button class="fw-btn alt" data-k="wkj" data-i="-1" aria-label="Mục trước">⏮</button><button class="fw-btn wk-b" data-k="wkp"></button><button class="fw-btn alt" data-k="wkj" data-i="1" aria-label="Mục sau">⏭</button><button class="fw-btn alt" data-k="wkl">${w.au.loop ? '🔁 Đang lặp' : '🔁 Lặp lại'}</button></div><div class="fw-row"><button class="fw-btn alt" data-k="wkh">Vừa nghe vừa dạo làng</button><button class="fw-btn alt" data-k="wkx">Dừng hẳn</button></div>`); wkBtns(); wkTick(); }
  function wkTick() { const w = WK; if (!w || !w.au || !el) return; if (!w.au.paused && BUS && AC) { duckTo(BUS.dk, .12, AC.currentTime, .2); } const p = el.querySelector('.fw-m .wk-p'); if (!p) return; if (wkCur() !== w.i) return wkDraw(); p.style.width = (w.au.currentTime / (w.au.duration || w.dur) * 100).toFixed(1) + '%'; el.querySelector('.wk-t').textContent = wkCSec(w.au.currentTime) + ' / ' + wkCSec(w.au.duration || w.dur); }
  function wkBtns() { const w = WK, on = !!(w && w.au && !w.au.paused), b = el && el.querySelector('.fw-m .wk-b'), c = el && el.querySelector('.fw-wkb'); if (b) b.textContent = on ? '⏸ Dừng' : '▶ Chạy'; if (c) { c.hidden = !(w && w.au); c.textContent = on ? '🎧 Đang nghe' : '🎧 Đã dừng'; } if (!on) duckEnd(); }
  function wkJump(n) { const w = WK; if (!w || !w.au) return; const i = Math.max(0, Math.min(w.cue.length - 1, wkCur() + n)); w.au.currentTime = w.cue[i][0] + .01; wkTick(); }
  function wkStop() { const w = WK; WK = null; if (w && w.au) { try { w.au.ontimeupdate = w.au.onpause = w.au.onplay = w.au.onended = null; w.au.pause(); w.au.removeAttribute('src'); } catch (e) { } if (w.url) URL.revokeObjectURL(w.url); } wkBtns(); }
  function viList() { const s = new Set(), out = [], add = v => { v = viSay(v); if (v && /[a-zà-ỹ0-9]/i.test(v) && !s.has(v)) { s.add(v); out.push(v); } }; fsAll().forEach(w => add(w.vi)); FDATA().words.forEach(w => add(w[2])); (window.COURSE_ALL || window.COURSE || []).forEach(u => (u.s || []).forEach(x => add(x.split('|')[2]))); ZSC.forEach(c => { c.kw.forEach(w => add(w[2])); c.L.forEach(l => l[0] === 'n' ? add(l[3]) : l[2].forEach(o => o[3] === 1 && add(o[2]))); }); sBank().forEach(x => add(x.vi)); Object.values(fDict()).forEach(d => add(d.vi)); Object.values(srV()).forEach(d => add(d.vi)); return out; }
  function fsClick(k, b) { // true = đã xử lý
    if (k === 'fsv') fsView(); else if (k === 'fsm') { fsS().m = +b.dataset.i; H.save(); fsView(); } else if (k === 'fsgo') fsGo(); else if (k === 'fsx') fsQuit(); else if (k === 'fsn') { micStop(); fsNext(); } else if (k === 'fsa') fsAns(+b.dataset.i); else if (k === 'fst') fsTap(+b.dataset.i); else if (k === 'fsgv') fsGive();
    else if (k === 'fsay') { const c = FS && FS.Q[FS.i]; if (c && c.s && !(FS.x && FS.x.rec)) say(c.s.hz, c.s.sp); } else if (k === 'fslow') { const c = FS && FS.Q[FS.i]; if (c && c.s) saySlow(c.s.hz, c.s.sp); } else if (k === 'fslw') saySlow(b.dataset.hz); else if (k === 'fsex') { const e = FS && FS.x && FS.x.ex; if (e) say(e.hz, e.sp); }
    else if (k === 'fsmic') fsMic(); else if (k === 'fssh') fsShow(); else if (k === 'fsok') { if (FS && FS.x) { fsRes(b.dataset.i === '1'); fsNext(); } }
    else if (k === 'hvv') hvView(); else if (k === 'hvr') { const r = FDATA().rules[+b.dataset.i]; fsRun(hvSteps(r), { kind: 'hv', title: '🌉 Nhịp ' + (+b.dataset.i + 1) }); } else if (k === 'hvw') { const L = shuf(fsFree()).slice(0, 6); if (L.length) fsRun(L.map(w => ({ k: 'cw', w })), { kind: 'hv', title: '🎁 Đoán từ ghép' }); }
    else if (k === 'wkv') wkView(); else if (k === 'wkgo') wkGo(b.dataset.i); else if (k === 'wkp') { const a = WK && WK.au; if (a) a.paused ? a.play().catch(() => { }) : a.pause(); } else if (k === 'wkj') wkJump(+b.dataset.i); else if (k === 'wkl') { if (WK && WK.au) { WK.au.loop = !WK.au.loop; wkDraw(); } } else if (k === 'wkh') modal(''); else if (k === 'wkx') { wkStop(); wkView(); } else return false; return true; }

  /* ================= việc hôm nay ================= */
  // NGUYÊN TẮC (sếp, 22/12): mọi nhiệm vụ đều là HỌC BÀI hoặc ÔN BÀI. [mô tả, số lượng, số từ ôn mỗi lần làm (0 = tự nó đã là học)]
  const DTK = {
    less: [() => `📖 Học tiếp: ${(c => c ? chName(c) : 'chương mới')(curCh())} · 学习 xuéxí`, 1, 0], rev: [n => `🌸 Tưới ${n} cây đang khát trong vườn ký ức · 复习 fùxí`, 5, 0],
    talk: [n => `🗣️ Nói chuyện với ${n} người, mỗi lần ôn 1 từ · 说话 shuōhuà`, 3, 1], forage: [n => `✨ Nhặt ${n} đồ quanh làng, mỗi món ôn 1 từ`, 3, 1],
    clear: [n => `🪓 Dọn ${n} cỏ/đá/cành, mỗi cái ôn 1 từ`, 3, 1], ship: [n => `📦 Bỏ hàng vào thùng bán rồi ôn ${n} từ`, 3, 3],
    gift: [n => `🎁 Tặng quà một người rồi ôn ${n} từ`, 3, 3], fish: [n => `🎣 Câu một con 鱼 yú rồi ôn ${n} từ`, 3, 3],
    water: [n => `💧 Tưới ${n} cây, mỗi cây ôn 1 từ · 水 shuǐ`, 3, 1], hen: [n => `🐔 Cho ${n} con gà ăn, mỗi con ôn 1 từ · 喂鸡 wèi jī`, 3, 1], cook: [n => `🍳 Nấu một món rồi ôn ${n} từ · 做菜 zuò cài`, 3, 3], harvest: [n => `🧺 Thu hoạch cây chín rồi ôn ${n} từ`, 3, 3], cat: [n => `🐱 Vuốt ve mèo rồi ôn ${n} từ · 小猫 xiǎo māo`, 3, 3],
    qian: [n => `🎋 Lên miếu rút quẻ, đọc quẻ rồi ôn ${n} từ · 签 qiān`, 3, 3], mine: [n => `⛏️ Đập ${n} hòn đá trong hang, mỗi hòn ôn 1 từ · 山洞 shāndòng`, 3, 1], pet: [n => `🐶 Vuốt ve chó 旺财 Wàngcái rồi ôn ${n} từ · 狗 gǒu`, 3, 3], milk: [n => `🥛 Vắt sữa bò rồi ôn ${n} từ · 牛奶 niúnǎi`, 3, 3],
    word: [n => `👆 Bấm ${n} chữ Hán trong hội thoại để nghe nghĩa`, 5, 0], read: [() => `📚 Đọc sách ở tủ sách trong nhà · 读书 dúshū`, 1, 0],
    find: [() => `🔍 Nghe tên, tìm đủ 4 đồ trong phiếu 找一找`, 1, 0], tone: [() => `🐦 Bấm chim sẻ, đoán đúng 4/5 thanh điệu · 声调 shēngdiào`, 1, 0], write: [() => `✍️ Tập viết 3 chữ ở bảng đen 黑板 (cạnh trường)`, 1, 0],
    calm: [n => `🍵 Ngồi nghe ${n} câu tiếng Trung · 发呆 fādāi`, 3, 0], chat: [() => `🏙️ Qua cầu phía đông sang trấn Thanh Hà, nói chuyện một tình huống đời thường · 聊天 liáotiān`, 1, 0], pyin: [() => `🎤 Luyện phát âm một lượt, đạt 70% · 练音 liànyīn`, 1, 0], sent: [() => `🧩 Ghép 3 câu ở bảng đen 黑板`, 1, 0]
  };
  const DTGO = { less: 'fsv', rev: 'fsv', find: 'hunt', calm: 'calm', pyin: 'pym' }; // việc có màn riêng: bấm thẳng từ danh sách
  const dTag = k => k === 'less' ? 'Học' : k === 'rev' || DTK[k][2] ? 'Ôn' : 'Luyện';
  const stSig = () => { const s = SCs(), t = F().st; return [s.i, s.ph, Object.keys(s.t).length, t.part || 0, t.ch].join(); };
  function dLess() { const d = F().dt, t = d && d.L.find(x => x.k === 'less'); if (t && t.c < t.n && d.sig && d.sig !== stSig()) dStep(t, 1); } // học tiến được một bước là xong
  function DT() { const f = F(); if (!f.dt || f.dt.d !== f.day || f.dt.v !== 2) {
      const farm = ['talk', 'talk', 'forage', 'clear', 'ship', 'gift', 'hen', 'pet', 'milk']; if (f.q.cooked || f.day >= 5) farm.push('cook'); if (f.q.cat) farm.push('cat'); if (f.q.rod) farm.push('fish', 'fish'); if (f.day >= 2) farm.push('qian', 'mine'); if (Object.keys(f.crop).length > 2) farm.push('water', 'water', 'water'); if (Object.values(f.crop).some(c => cropStage(c) === 4)) farm.push('harvest', 'harvest');
      const skill = ['chat', 'chat', 'chat', 'chat', 'pyin', 'pyin', 'pyin', 'calm', 'calm', 'word', 'find', 'tone', 'write', 'sent']; if (f.q.shelf) skill.push('read', 'read');
      const R = rnd(hn('dt' + f.day)), pk = a => a[Math.floor(R() * a.length)], c = chLive(), A0 = c ? 'less' : 'rev'; // mỗi ngày: 1 học bài + 1 ôn khi làm việc trong làng + 1 luyện kỹ năng
      f.dt = { d: f.day, v: 2, sig: stSig(), L: [A0, pk(farm), pk(skill)].map(k => ({ k, n: DTK[k][1], c: 0 })), all: 0 }; } return f.dt; }
  function dProg(k, n) { const f = F(); if (!f.q.arrived) return; actCount(k, n); const t = DT().L.find(t => t.k === k); if (!t || t.c >= t.n) return; const q = DTK[k][2]; if (!q) return dStep(t, n || 1); if (RV.k !== k) RV.n = 0; RV.k = k; RV.n = Math.min(t.n - t.c, RV.n + q * (n || 1)); RV.w = .7; }
  function dStep(t, n, q) { const f = F(), d = DT(); if (t.c >= t.n) return; t.c = Math.min(t.n, t.c + n);
    if (t.c >= t.n) { f.gold += 25; xp(2); snd('coin'); if (!q) toast(`✅ Xong: ${DTK[t.k][0](t.n)} · +25元`, 3500); FLOATS.push({ t: '+25元', s: 'xong việc', x: P.x, y: P.y - 1.6, life: 1.6 });
      if (!d.all && d.L.every(t => t.c >= t.n)) { d.all = 1; f.gold += 60; xp(5); if (!q) setTimeout(() => { confetti(); snd('lvl'); titleCard('太好了！', 'Học xong cả 3 việc hôm nay', 'Thưởng thêm +60元 · giờ thì thong thả chơi, hoặc 🍵 ngồi ngắm làng', 3000); }, 900); } }
    else FLOATS.push({ t: `${t.c}/${t.n}`, s: dTag(t.k), x: P.x, y: P.y - 1.6, life: 1.2 });
    hudS = ''; H.save(); }
  function dtLine() { const d = DT(), dn = d.L.filter(t => t.c >= t.n).length, nx = d.L.find(t => t.c < t.n); return nx ? `📋 Việc hôm nay ${dn}/3 · ${DTK[nx.k][0](nx.n).replace(/ · .*$/, '').replace(/ \(.*?\)/, '')} (${nx.c}/${nx.n})` : '📋 Xong 3/3 việc hôm nay 🎉 · bấm xem gợi ý'; }
  function dtView() { const f = F(), d = DT();
    const due = srDue().length, fh = farmHints(); modal(`<h3>📋 Việc hôm nay · 今天 jīntiān</h3><div class="fw-list">${d.L.map(t => `<div>${t.c >= t.n ? '✅' : '⬜'} <b class="tg">${dTag(t.k)}</b> <span>${DTK[t.k][0](t.n)} <small>${t.c}/${t.n} · 💰25</small></span>${t.c < t.n && DTGO[t.k] ? `<button class="fw-btn sm" data-k="${DTGO[t.k]}">Mở ▸</button>` : ''}</div>`).join('')}</div><button class="fw-btn" data-k="fsv">⚡ Học nhanh ${fsS().m} phút · xong luôn phần Học và Ôn</button><div class="fw-row"><button class="fw-btn alt" data-k="gdo">🌸 Vườn ký ức${due ? ` · ${due} cây khát` : ''}</button><button class="fw-btn alt" data-k="srgo">🔁 Chỉ ôn từ</button></div><p>Xong cả 3: thưởng thêm <b>+60元</b>. Sáng mai có 3 việc mới.</p>
      ${fh.length ? `<p><b>Ngoài ruộng</b> (thích thì làm, không phải nhiệm vụ)</p><div class="fw-list">${fh.map(x => `<div>${x}</div>`).join('')}</div>` : ''}<p><b>Còn muốn chơi thêm?</b></p><div class="fw-list ns"><div>🌱 Cây chỉ lớn qua đêm: tưới xong thì đi làm việc khác</div>${f.q.rod ? '<div>🎣 Câu cá ở sông phía đông (cầm cần, bấm mặt nước)</div>' : '<div>🎣 Sáng mai chú Trần ở bờ sông tặng cần câu</div>'}<div>⛰️ Núi sau làng (lối xuống ở phía nam quảng trường): câu 金鱼 ở hồ dưới thác, rút quẻ ở miếu, hang đá có 💎 水晶 và 5 chữ khắc cổ</div><div>🔍 Phiếu 找一找 (☰ góc trên) · 🐦 bấm chim sẻ đoán thanh điệu · 🖍️ bảng đen cạnh trường: tập viết, ghép câu · 🐴🐮 đồng cỏ phía nam quảng trường (vắt sữa mỗi ngày) · 🐶 vuốt ve chó 旺财 · 🌳 rung cây hái 苹果</div><div>🎁 Tặng quà để thân với dân làng (❤️ tăng, có quà đáp lễ)</div><div>🐔 Cho gà cạnh nhà ăn mỗi ngày → sáng mai nhặt 鸡蛋 trứng</div><div>🍳 Nấu ăn ở bếp trong nhà: món ăn bán giá cao, hồi nhiều thể lực, tặng ai cũng thích</div>${f.q.phone ? '<div>📱 Gọi điện: đặt bánh bao, mua hạt, hỏi thời tiết mai</div>' : ''}${f.q.bus ? '<div>🚌 Đi xe lên thị trấn mua 大米, 牛奶 để nấu món mới</div>' : ''}${f.q.cat ? '<div>🐱 Vuốt ve mèo trước nhà mỗi ngày (+10 thể lực, có khi được quà)</div>' : ''}${f.q.shelf ? '<div>📚 Đọc 5 câu ở tủ sách của bà (trong nhà), đúng nhiều được nhiều tiền</div>' : ''}${f.q.movie ? '<div>🎬 Lên thị trấn xem phim, luyện nghe</div>' : ''}${f.q.watch ? '<div>⌚ Bấm đồng hồ góc trên để nghe giờ bằng tiếng Trung</div>' : ''}<div>❤️ Sổ bạn bè (trong 📖): ai sắp lên mốc tim, ai thích quà gì</div>${f.q.stage ? '' : '<div>🏮 Góp đồ sửa sân khấu cũ ở quảng trường: mỗi bộ có thưởng lớn</div>'}<div>🛒 Chủ nhật có chợ phiên: túi may mắn, ông mua đồ giá gấp đôi</div><div>💦 Lò rèn làm bình phun nước: đặt trên ruộng, khỏi phải tưới</div><div>📦 Ruộng nhiều đồ quá? Cất vào rương của bà trong nhà</div><div>⚒️ Gom 5 石头 + 5 木头 + 400元 → lò rèn lão Trương làm bình tưới lớn (tưới 3 ô một lần)</div><div>📌 Bảng tin cạnh nhà ông Vương có việc nhờ, trả tiền cao</div><div>🏫 18:00–21:00 lớp cô Lý mở</div><div>🛏️ Hết việc? Về nhà ngủ lúc nào cũng được, sang ngày mới ngay</div></div>
      <button class="fw-btn" data-k="x">Đi làm thôi ▸</button>`); }

  /* ================= sinh động ================= */
  const AMBL = [['你好！', 'nǐ hǎo', 'Xin chào!'], ['谢谢！', 'xièxie', 'Cảm ơn!'], ['我很高兴。', 'wǒ hěn gāoxìng', 'Tôi rất vui.'], ['你好吗？', 'nǐ hǎo ma', 'Khoẻ không?'], ['再见！', 'zàijiàn', 'Tạm biệt!'], ['你吃饭了吗？', 'nǐ chīfàn le ma', 'Ăn cơm chưa?'], ['我想喝茶。', 'wǒ xiǎng hē chá', 'Tôi muốn uống trà.'], ['今天很冷。', 'jīntiān hěn lěng', 'Hôm nay lạnh quá.'], ['下雪了！', 'xià xuě le', 'Tuyết rơi rồi!'], ['下雨了！', 'xià yǔ le', 'Mưa rồi!'], ['圣诞快乐！', 'Shèngdàn kuàilè', 'Giáng sinh vui vẻ!'], ['我想睡觉。', 'wǒ xiǎng shuìjiào', 'Tôi muốn đi ngủ.'], ['太好了！', 'tài hǎo le', 'Tuyệt quá!'], ['今天天气很好。', 'jīntiān tiānqì hěn hǎo', 'Hôm nay trời đẹp.'], ['好大的雾！', 'hǎo dà de wù', 'Sương mù dày quá!'], ['风好大！', 'fēng hǎo dà', 'Gió to quá!'], ['你看，彩虹！', 'nǐ kàn, cǎihóng', 'Nhìn kìa, cầu vồng!'], ['冬至快乐！', 'Dōngzhì kuàilè', 'Đông chí vui vẻ!']];
  let SHAKE = 0, stepT = 0, smokeT = 0, bubT = 3, birdT = 8, VIG = null, VIGK = '';
  const STEPS = [], SMOKE = [], BUBS = [], BIRDS = [], LEAVES = [];
  const shake = a => { SHAKE = Math.max(SHAKE, a); };
  const SMK = { home: '#8e8a86', pang: '#a9a5a0', chen: '#9c9894', zhang: '#5d5a58' };
  function ambPick(k) {
    const f = F(), A2 = AMBL; let p = [0, 1, 2, 3, 4, 5, 12];
    if (k === 'chen' || k === 'wang') p.push(6); if (f.wx === 'rain') p.push(XMAS ? 8 : 9, XMAS ? 8 : 9); else p.push(13);
    if (XMAS) p.push(7, 10, 10); if (f.wx === 'fog') p.push(14, 14); if (f.wx === 'wind') p.push(15, 15); if (RB()) p.push(16, 16, 16); if (DZDAY) p.push(17, 17); if (f.t >= 1140) p = [11, 4, 11];
    return A2[p[Math.floor(Math.random() * p.length)]];
  }
  function titleCard(big, sub, small, ms) {
    if (!el) return; let d = el.querySelector('.fw-title'); if (!d) { d = document.createElement('div'); d.className = 'fw-title'; el.appendChild(d); }
    d.innerHTML = `<div class="b">${big}</div><div class="s">${sub || ''}</div>${small ? `<div class="m">${small}</div>` : ''}`;
    d.classList.remove('on'); void d.offsetWidth; d.style.animationDuration = (ms || 3200) + 'ms'; d.classList.add('on');
  }
  const cnN = n => n <= 10 ? '零一二三四五六七八九十'[n] : (n < 20 ? '十' : '零一二三四五六七八九'[Math.floor(n / 10)] + '十') + (n % 10 ? '零一二三四五六七八九'[n % 10] : '');
  function chCard(c) {
    if (c.kind === 'hsk') titleCard(`第${cnN(chNo(c))}章`, esc(c.t), `Chương ${chNo(c)} · HSK 1`, 3600);
    else titleCard('发音', esc(c.t), 'Phát âm · Pinyin', 3000);
    snd('lvl');
  }
  function juiceUpdate(dt, now) {
    const f = F(), m = M(); SHAKE = Math.max(0, SHAKE - dt * 7);
    // thẻ mở chương
    const s = SCs(), c = chLive(); if (c && s.ph === 'open' && s.tc !== c.id && !DLG && !modalOpen && !CUT && !LOCK) { s.tc = c.id; chCard(c); }
    // dấu chân / bụi
    if (m.id === 'out' && P.moving) { stepT -= dt; if (stepT <= 0) { stepT = .17; const sd = (STEPS.k = !STEPS.k) ? 1 : -1, v = P.dir === 'u' || P.dir === 'd';
      if (XMAS) { STEPS.push({ x: P.x + (v ? sd * .13 : 0), y: P.y - .05 + (v ? 0 : sd * .07), v, t: 0 }); if (STEPS.length > 70) STEPS.shift(); }
      else if (f.wx !== 'rain') FX.push({ x: P.x * TS + (Math.random() - .5) * 5, y: P.y * TS - 1, vx: (Math.random() - .5) * 12, vy: -5 - Math.random() * 6, g: 0, life: .4, t: 0, c: 'rgba(214,196,150,.75)', s: 2 }); } }
    for (let i = STEPS.length - 1; i >= 0; i--) if ((STEPS[i].t += dt) > 8) STEPS.splice(i, 1);
    // khói bếp
    if (m.id === 'out') { smokeT -= dt; if (smokeT <= 0) { smokeT = .22; BLDS.forEach(b => { if (!SMK[b.k] || Math.random() < .45) return; const fire = b.k === 'zhang';
      SMOKE.push({ x: b.x + b.w - .85 + (Math.random() - .5) * .1, y: b.y + 1.1, vx: .18 + Math.random() * .1, vy: -.45 - Math.random() * .2, r: 1.5, t: 0, life: 2.6 + Math.random(), c: SMK[b.k] });
      if (fire && Math.random() < .5) FX.push({ x: (b.x + b.dx + .5) * TS + (Math.random() - .5) * 8, y: (b.y + b.h - .6) * TS, vx: (Math.random() - .5) * 30, vy: -30 - Math.random() * 30, g: 60, life: .5, t: 0, c: Math.random() < .5 ? '#ffb347' : '#ffe08a', s: 1 }); }); } }
    for (let i = SMOKE.length - 1; i >= 0; i--) { const p = SMOKE[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= .995; p.r += dt * 2.2; if (p.t > p.life) SMOKE.splice(i, 1); }
    // bong bóng nói chuyện của dân làng
    bubT -= dt; if (bubT <= 0 && m.id === 'out' && !DLG && !modalOpen) { bubT = 4 + Math.random() * 5;
      const cand = Object.keys(NPC).filter(k => !away(k) && !questFor(k) && !BUBS.some(b => b.k === k) && Math.hypot(NPC[k].x - P.x, NPC[k].y - P.y) < 7);
      if (cand.length) { const k = cand[Math.floor(Math.random() * cand.length)], l = ambPick(k), d = Math.hypot(NPC[k].x - P.x, NPC[k].y - P.y);
        BUBS.push({ k, l, t: 0, life: 3.4 }); if (d < 3.2) say(l[0], k); } }
    for (let i = BUBS.length - 1; i >= 0; i--) if ((BUBS[i].t += dt) > BUBS[i].life || DLG) BUBS.splice(i, 1);
    // chim bay ngang trời
    birdT -= dt; if (birdT <= 0) { birdT = 16 + Math.random() * 22; if (m.id === 'out' && f.t < 1080 && f.wx !== 'rain' && cv) { const L = Math.random() < .5, n = 3 + Math.floor(Math.random() * 3), y0 = cv.height * (.08 + Math.random() * .25), sp = (70 + Math.random() * 40) * Z / 3;
      for (let i = 0; i < n; i++) BIRDS.push({ x: L ? -30 - i * 26 * Z / 3 : cv.width + 30 + i * 26 * Z / 3, y: y0 + (i % 2) * 14 * Z / 3 + i * 4, vx: L ? sp : -sp, ph: Math.random() * 6 });
      if (Math.random() < .6) snd('bird'); } }
    for (let i = BIRDS.length - 1; i >= 0; i--) { const b = BIRDS[i]; b.x += b.vx * dt; b.y += Math.sin(now / 400 + b.ph) * dt * 6; if (!cv || b.x < -400 || b.x > cv.width + 400) BIRDS.splice(i, 1); }
  }
  function drawCoop(g) { // bãi rơm cho gà (chuồng 鸡窝) để gà trắng không lẫn vào tuyết
    const x0 = 12.6 * TS, x1 = 21.4 * TS, y0 = 5 * TS + 3, y1 = 7 * TS - 1;
    g.fillStyle = '#c9a24c'; g.fillRect(x0, y0, x1 - x0, y1 - y0); g.fillStyle = '#e2c271';
    for (let y = y0 + 2; y < y1; y += 4) for (let x = x0 + ((y / 4) % 2 ? 2 : 0); x < x1; x += 7) g.fillRect(x, y, 3, 1);
    g.fillStyle = '#a8803a'; for (let y = y0 + 4; y < y1; y += 6) for (let x = x0 + ((y / 6) % 2 ? 5 : 1); x < x1; x += 9) g.fillRect(x, y, 2, 1);
    g.fillStyle = '#7a4a22'; g.fillRect(x0, y0 - 1, x1 - x0, 2); g.fillRect(x0, y1 - 2, x1 - x0, 2);
    for (let x = x0; x <= x1 - 2; x += TS) { g.fillStyle = '#5e3818'; g.fillRect(x, y0 - 5, 2, 7); g.fillRect(x, y1 - 6, 2, 7); }
    g.fillStyle = '#8d5a2b'; g.fillRect(x1 - 22, y0 + 1, 18, 10); g.fillStyle = '#b5783c'; g.fillRect(x1 - 24, y0 - 2, 22, 4); g.fillStyle = '#3b220f'; g.fillRect(x1 - 16, y0 + 5, 6, 6);
  }
  function drawGroundFx(g, now) { // sau khi vẽ nền: dấu chân + nước lấp lánh
    STEPS.forEach(s => { g.fillStyle = `rgba(150,160,190,${.55 * (1 - s.t / 8)})`; if (s.v) g.fillRect(s.x * TS - 1, s.y * TS - 1, 2, 3); else g.fillRect(s.x * TS - 1.5, s.y * TS - 1, 3, 2); });
    const m = M(), x0 = Math.floor(camX / TS), y0 = Math.floor(camY / TS), x1 = x0 + Math.ceil(cv.width / Z / TS) + 1, y1 = y0 + Math.ceil(cv.height / Z / TS) + 1, fr = Math.floor(now / 450);
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (tileAt(m, x, y) !== 'w') continue; const h = hn(x + ',' + y + ',' + fr) % 19; if (h > 1) continue; const a = .5 + .5 * Math.sin(now / 120 + x);
      g.fillStyle = `rgba(255,255,255,${.75 * a})`; g.fillRect(x * TS + 3 + (h * 7) % 9, y * TS + 4 + (h * 5) % 8, h ? 3 : 2, 1); }
  }
  function drawSkyFx(g, now) { // trên các vật (toạ độ thế giới): khói + bong bóng
    drawStageFx(g, now);
    SMOKE.forEach(p => { const a = Math.min(1, p.t * 3) * (1 - p.t / p.life) * .7; g.fillStyle = p.c; g.globalAlpha = a; g.beginPath(); g.arc(p.x * TS, p.y * TS, p.r, 0, 7); g.fill(); });
    g.globalAlpha = 1;
    BUBS.forEach(b => { const n = NPC[b.k]; if (!n) return; const sc = Math.min(1, b.t / .15), a = Math.min(1, (b.life - b.t) / .3); g.save(); g.globalAlpha = a; g.translate(n.x * TS, n.y * TS - 22); g.scale(sc, sc);
      g.font = 'bold 8px "Noto Serif SC",serif'; const w1 = g.measureText(b.l[0]).width; g.font = '5px system-ui'; const w2 = g.measureText(b.l[1]).width, w3 = b.l[2] ? g.measureText(b.l[2]).width : 0; const w = Math.max(w1, w2, w3) + 8, h = b.l[2] ? 24 : 17;
      g.fillStyle = '#5a341a'; g.fillRect(-w / 2 - 1, -h - 1, w + 2, h + 2); g.fillStyle = '#fff8e6'; g.fillRect(-w / 2, -h, w, h); g.fillStyle = '#5a341a'; g.fillRect(-2, 1, 4, 1); g.fillRect(-1, 2, 2, 1); g.fillStyle = '#fff8e6'; g.fillRect(-2, 0, 4, 1);
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#7a1f1f'; g.font = 'bold 8px "Noto Serif SC",serif'; g.fillText(b.l[0], 0, b.l[2] ? -15 : -8); g.fillStyle = '#6b5a3e'; g.font = '5px system-ui'; g.fillText(b.l[1], 0, b.l[2] ? -9 : -2); if (b.l[2]) { g.fillStyle = '#2b2112'; g.fillText(b.l[2], 0, -2.5); } g.restore(); });
  }
  function questTarget() {
    const f = F(), s = SCs(), c = chLive(); if (P.m !== 'out' || !f.q.arrived) return null;
    if (c && s.ph === 'class' && (s.clsTold || !c.cls) && f.t >= 1080 && f.t < 1260) { const b = BLDS.find(b => b.k === 'li'); return { x: b.x + b.dx + .5, y: b.y + b.h, k: 'li', sch: 1 }; }
    let best = null, bd = 1e9; for (const k in NPC) { if (away(k)) continue; const st = storyFor(k), q = st || questFor(k); if (!q) continue; const n = NPC[k], d = Math.hypot(n.x - P.x, n.y - P.y) - (st ? 1000 : 0); if (d < bd) { bd = d; best = { x: n.x, y: n.y - .5, k }; } }
    return best;
  }
  function drawScreenFx(g, now) { // toạ độ màn hình
    const f = F(), m = M(), W = cv.width, Hh = cv.height, t = f.t;
    if (!m.home && !m.cave) {
      { const si0 = season().i; g.fillStyle = XMAS || si0 === 3 ? 'rgba(185,210,255,.07)' : ['rgba(255,222,232,.05)', 'rgba(255,236,150,.05)', 'rgba(240,165,80,.07)'][si0]; g.fillRect(0, 0, W, Hh);
        if (RB()) { const a = Math.min(1, (t - 420) / 40, (720 - t) / 60) * .17, cx = W * .8, cy = Hh * 1.08, R0 = Hh * .78, bw = Math.max(3, Hh * .018); ['255,60,60', '255,150,40', '255,230,60', '80,200,90', '60,150,255', '90,90,220', '160,90,210'].forEach((c, i) => { g.strokeStyle = `rgba(${c},${a})`; g.lineWidth = bw; g.beginPath(); g.arc(cx, cy, R0 + i * bw, Math.PI * 1.02, Math.PI * 1.98); g.stroke(); }); } if (t >= 1140) drawFwk(g, now, W, Hh); const sh = m.id === 'shan', fog = f.wx === 'fog', mEnd = fog ? 9999 : (sh ? 570 : 500) + (f.wx === 'cloud' ? 60 : 0); if (t < mEnd && f.wx !== 'rain') { const k0 = fog ? (t < 600 ? .6 : .4) * (sh ? 1.15 : 1) : Math.min(1, (mEnd - t) / 120) * (sh ? .42 : .26) * (f.wx === 'cloud' ? 1.3 : 1), mc = t >= 1140 ? '120,130,155' : '240,244,250'; g.fillStyle = `rgba(${mc},${k0 * .35})`; g.fillRect(0, 0, W, Hh); for (let i = 0; i < (LITE ? 0 : 4); i++) { const yc = Hh * (.2 + i * .22) + Math.sin(now / 6000 + i * 1.7) * Hh * .04, hb = Hh * .16, a = k0 * (.55 + .45 * Math.sin(now / 4300 + i * 2.1)), gr = g.createLinearGradient(0, yc - hb, 0, yc + hb); gr.addColorStop(0, `rgba(${mc},0)`); gr.addColorStop(.5, `rgba(${mc},${a})`); gr.addColorStop(1, `rgba(${mc},0)`); g.fillStyle = gr; g.fillRect(0, yc - hb, W, hb * 2); } } } // sương sớm + tông mùa (21/12 vibe)
      if (t >= 960 && t < 1140) { const k = t < 1080 ? (t - 960) / 120 : 1 - (t - 1080) / 60; g.fillStyle = `rgba(255,140,50,${.13 * k})`; g.fillRect(0, 0, W, Hh); }
      if (t < 450) { g.fillStyle = `rgba(255,236,190,${.1 * (450 - t) / 90})`; g.fillRect(0, 0, W, Hh); }
      // lá / cánh hoa theo mùa (mùa đông + Giáng sinh đã có tuyết)
      const si = season().i; if (!XMAS && f.wx !== 'rain' && si !== 3) { const col = [['#ffb7c9', '#ff9ec7', '#fff'], ['#8fd16a', '#5fae43'], ['#f08a24', '#d9541e', '#f2c14e']][si]; const N = f.wx === 'wind' ? 30 : si === 1 ? 6 : 16;
        if (LEAVES.length !== N) { LEAVES.length = 0; for (let i = 0; i < N; i++) LEAVES.push({ x: Math.random() * W, y: Math.random() * Hh, s: .6 + Math.random() * .8, ph: Math.random() * 6, c: col[i % col.length] }); }
        LEAVES.forEach(p => { p.y += .35 * p.s * Z; p.x += (Math.sin(now / 700 + p.ph) * .6 + .25 + (f.wx === 'wind' ? 2.4 : 0)) * Z * .5; if (p.y > Hh + 10) { p.y = -10; p.x = Math.random() * W; } if (p.x > W + 10) p.x = -10; const fl = Math.sin(now / 200 + p.ph); g.fillStyle = p.c; g.fillRect(p.x, p.y, Z * 1.6 * Math.abs(fl) + Z * .4, Z * 1.2); }); }
      // chim
      BIRDS.forEach(b => { const up = Math.sin(now / 90 + b.ph) > 0, u = Z * .9; g.fillStyle = '#2d2a32'; g.fillRect(b.x - u * 3, b.y + (up ? -u : u * .5), u * 2.5, u); g.fillRect(b.x + u * .5, b.y + (up ? -u : u * .5), u * 2.5, u); g.fillRect(b.x - u * .5, b.y, u, u);
        g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(b.x - u * 2, b.y + Hh * .32, u * 4, u); });
    }
    // mũi tên chỉ nhiệm vụ ngoài màn hình
    const q = !DLG && !modalOpen && !SIT && questTarget(); if (q) { const sx = (q.x * TS - camX) * Z, sy = (q.y * TS - camY) * Z, ak = PC ? UIS * cv.width / innerWidth : 1, mg = 46 * ak;
      if (sx < 0 || sy < 0 || sx > W || sy > Hh) { const cx = W / 2, cy = Hh / 2, ang = Math.atan2(sy - cy, sx - cx), k = Math.min((W / 2 - mg) / Math.abs(Math.cos(ang) || 1e-6), (Hh / 2 - mg) / Math.abs(Math.sin(ang) || 1e-6)), px = cx + Math.cos(ang) * k, py = cy + Math.sin(ang) * k, bob = Math.sin(now / 180) * 3;
        g.save(); g.translate(px + Math.cos(ang) * bob, py + Math.sin(ang) * bob); g.scale(ak, ak); g.fillStyle = 'rgba(58,36,16,.85)'; g.beginPath(); g.arc(0, 0, 21, 0, 7); g.fill(); g.strokeStyle = '#ffd23f'; g.lineWidth = 3; g.stroke();
        g.save(); g.rotate(ang); g.fillStyle = '#ffd23f'; g.beginPath(); g.moveTo(31, 0); g.lineTo(21, -8); g.lineTo(21, 8); g.fill(); g.restore();
        const s = q.sch ? null : A['c_' + q.k]; g.imageSmoothingEnabled = false; if (s) g.drawImage(s, 0, 0, 16, 16, -16, -18, 32, 32); else { g.font = '20px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🏫', 0, 1); }
        g.restore(); } }
    // viền tối nhẹ
    const vk = W + 'x' + Hh; if (VIGK !== vk) { VIGK = vk; VIG = g.createRadialGradient(W / 2, Hh / 2, Math.min(W, Hh) * .45, W / 2, Hh / 2, Math.hypot(W, Hh) * .6); VIG.addColorStop(0, 'rgba(0,0,0,0)'); VIG.addColorStop(1, 'rgba(20,10,0,.32)'); }
    g.fillStyle = VIG; g.fillRect(0, 0, W, Hh);
  }
  function confetti() { burst(P.x, P.y - 1.2, ['#ff3b30', '#ffd23f', '#34c3ff', '#7ee05a', '#ff9ec7', '#fff'], 80, { up: 190, sp: 170, life: 1.8, g: 170, s: 2 }); shake(1.4); }

  /* ================= chơi trên máy tính (22/12) =================
     PC = có chuột thật. Giao diện phóng bằng CSS zoom (--uis) theo cỡ cửa sổ, bản đồ có mức phóng riêng (zFor).
     Bàn phím đọc theo e.code (phím thật) nên bật gõ tiếng Việt vẫn đi được; Unikey/EVKey nuốt phím thật rồi gõ thay chữ có dấu -> imeKey suy ngược ra phím. */
  let PC = false, UIS = 1, ACTT = performance.now(), INM = '', AWAY = false, KT = null, ktT = 0, whA = 0, whT = 0, PKEY = '';
  const HOV = { on: 0, cx: 0, cy: 0, k: '', t: 0, v: null };
  const pcS = () => { if (!pcS.v) { try { pcS.v = JSON.parse(localStorage.getItem('hoc_pc') || '{}') || {}; } catch (e) { pcS.v = {}; } } return pcS.v; }; // cỡ chữ, cỡ bản đồ: nhớ riêng từng máy
  const pcSave = () => { try { localStorage.setItem('hoc_pc', JSON.stringify(pcS())); } catch (e) { } };
  function isPC() { const q = /[?&]pc=([01])/.exec(location.search); if (q) return q[1] === '1'; try { return matchMedia('(hover:hover) and (pointer:fine)').matches; } catch (e) { return false; } }
  function pcScale() { return isPC() ? Math.max(.9, Math.min(2.8, Math.round(Math.max(1, Math.min(innerWidth / 1240, innerHeight / 700)) * (pcS().ui || 1) * 20) / 20)) : 1; }
  function zFor(m) { // số điểm ảnh màn hình cho 1 điểm ảnh của hình vẽ
    const W = cv.width, Hh = cv.height; let z; { const zz = /[?&]zz=(\d)/.exec(location.search); if (zz) return +zz[1]; }
    if (!PC) { z = Math.max(1, Math.round(Hh / (9.5 * TS))); if (W / z / TS < 13) z = Math.max(1, Math.floor(W / (13 * TS))); return z; }
    z = Math.max(2, Math.min(12, Math.round(Hh / (15 * TS)) + (pcS().z || 0)));
    if (m && m.W * TS * z < W && m.H * TS * z < Hh * .8) z = Math.max(z, Math.min(Math.floor(Math.min(W / (m.W * TS), Hh / (m.H * TS)) * .92), Math.round(z * 1.7))); // trong nhà: phòng nhỏ thì phóng cho đầy màn
    return z;
  }
  const act = () => { ACTT = performance.now(); window.FARM_ACT = Date.now(); }; // lần cuối người chơi động tay: quyết định máy nào có tiến độ mới hơn
  const clearKeys = () => { Object.keys(keys).forEach(k => keys[k] = false); JOY.on = false; };
  function awayChk(now) { // PC: chuyển sang cửa sổ khác hoặc bỏ đi 5 phút -> đồng hồ trong game đứng lại (ngồi nghỉ nghe nhạc thì vẫn chạy)
    const a = PC && !CUT && !DLG && !modalOpen && !SIT && !ZT && !LOCK && (!document.hasFocus() || now - ACTT > 300000);
    if (a !== AWAY) { AWAY = a; const w = el.querySelector('.fw-away'); if (w) w.hidden = !a; if (a) clearKeys(); } return a;
  }
  /* --- phím --- */
  const IMK = { '́': 's', '̀': 'f', '̉': 'r', '̃': 'x', '̣': 'j', '̂': '^', '̆': 'w', '̛': 'w' }, IME = { m: [], b: [], key: null }, DOWN = {};
  function imeKey(ch) { // trả về [phím, có dấu mới]
    const n = ch.toLowerCase().normalize('NFD'), dd = n[0] === 'đ', b = dd ? 'd' : n[0], m = dd ? ['d'] : [...n.slice(1)].map(x => IMK[x]).filter(Boolean), nw = m.filter(x => !IME.m.includes(x)); IME.b.push(...m);
    if (!nw.length) return [b, 0]; const x = nw[nw.length - 1]; return [x === '^' ? b : x, 1];
  }
  function keyOf(e) {
    const c = e.code || ''; if (/^Key[A-Z]$/.test(c)) return c[3].toLowerCase(); if (/^Digit\d$/.test(c)) return c[5]; if (/^Numpad\d$/.test(c)) return c[6];
    return { NumpadEnter: 'Enter', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Space: ' ' }[c] || (e.key.length === 1 ? e.key.toLowerCase() : e.key);
  }
  const HOT = { b: 'book', f: 'fsv', q: 'quest', j: 'dtv', p: 'phone', g: 'hunt', t: 'pym', n: 'calm', c: 'snap', v: 'mus', m: 'hmenu', h: 'keys' };
  const vis = b => b && b.offsetParent && !b.disabled;
  const PKS = '.fw-opt,.fw-ch,.tk-o button,.fw-grd button', PNX = ['next', 'fsn', 'dnext', 'tnext', 'tnx', 'spnx', 'wrnx', 'gdn', 'pyn'];
  function pcPanel() { return modalOpen ? el.querySelector('.fw-m') : DLG ? el.querySelector('.fw-dlg') : ZT ? el.querySelector('.fw-talk') : null; }
  function pkKey(p, k, e) { // phím trong hội thoại / bảng; trả về true nếu đã xử lý
    const i = '1234567890-='.indexOf(k), q = s => [...p.querySelectorAll(s)].filter(vis);
    if (i >= 0) { const o = q(PKS)[i]; if (o && !e.repeat) o.click(); return true; }
    if (k === 'r') { const b = q('.fw-say')[0]; if (b && !e.repeat) b.click(); return true; }
    if (k === 't') { const b = q('.mic,.fs-mic')[0]; if (b) { if (!e.repeat) b.click(); return true; } }
    if (k === 'Enter' || k === ' ' || k === 'e') {
      const ae = document.activeElement; if (k !== 'e' && ae && ae.tagName === 'BUTTON' && p.contains(ae)) return true; // đang chọn nút bằng mũi tên: để trình duyệt tự bấm
      e.preventDefault(); if (e.repeat) return true;
      if (DLG && !modalOpen) { const L = DLG.lines[DLG.i], end = DLG.i === DLG.lines.length - 1 && DLG.btns.length; if (!L.ch && !end) dlgNext(); else if (!L.ch && DLG.btns.length === 1) { const b = q('.fw-ch')[0]; if (b) b.click(); } return true; }
      const n = q(PNX.map(x => `[data-k=${x}]`).join(',')).filter(b => !b.classList.contains('sm'))[0]; if (n) { n.click(); return true; }
      if (!q(PKS).length) { const b = q('.fw-btn:not(.alt):not(.sm)'); if (b.length === 1) b[0].click(); } return true;
    }
    if (/^Arrow/.test(k)) {
      const c = p.querySelector('.fw-card') || p, sc = c.scrollHeight > c.clientHeight + 6;
      if (sc && (k === 'ArrowUp' || k === 'ArrowDown')) { c.scrollBy({ top: k === 'ArrowDown' ? 90 : -90, behavior: 'smooth' }); return true; }
      const L = q('button'); if (!L.length) return true; const at = L.indexOf(document.activeElement), d = k === 'ArrowDown' || k === 'ArrowRight' ? 1 : -1; L[at < 0 ? (d > 0 ? 0 : L.length - 1) : (at + d + L.length) % L.length].focus(); return true;
    }
    return false;
  }
  function closeModal() { const x = el.querySelector('.fw-m [data-k=x]'); if (x) x.click(); if (modalOpen) { Q = null; modal(''); } }
  function hotKey(k) { // phím mở bảng; bấm lại phím đó thì đóng
    const id = HOT[k]; if (!id) return;
    if (modalOpen) { if (PKEY === k && !FS && !Q) { PKEY = ''; closeModal(); } return; }
    if (DLG || CUT || ZT || SIT || LOCK || FISH) return;
    const b = [...el.querySelectorAll(`[data-k="${id}"]`)].find(x => !x.closest('.fw-m') && !x.hidden); if (b) { b.click(); PKEY = k; }
  }
  function onKey(k, e) {
    if (CUT) { if (k === 'Escape') cutEnd(); else if (!e.repeat && (k === ' ' || k === 'Enter' || k === 'e')) cutNext(); return; }
    if (k === 'Escape') { if (el._mOpen) return hMenu(0); if (ZT) return zClose(); if (SIT && !modalOpen) return calmOff(); if (FS) return fsQuit(); if (modalOpen) return closeModal(); if (!DLG) hMenu(1); return; }
    const p = pcPanel(); if (p) { if (!pkKey(p, k, e) && !e.repeat) hotKey(k); return; }
    if (HOT[k]) { if (!e.repeat) hotKey(k); return; }
    if (k === '[' || k === ']') return pcZoom(k === ']' ? 1 : -1);
    if (k === ' ' || k === 'e' || k === 'Enter') {
      if (el._mOpen) return hMenu(0); if (SIT) return calmWake(); if (FISH) return e.repeat ? 0 : fishTap(); if (LOCK || P.sw > 0) return;
      const t = kbTarget(); if (t) { P.path = null; P.run = null; QUEUE = []; face(t.tx, t.ty); KT = null; t.p.run(); } return;
    }
    const si = '1234567890-='.indexOf(k); if (si >= 0) { const b = el.querySelector(`.fw-bar .sl[data-i="${si}"]`); if (b && !e.repeat) b.click(); return; } // như bấm vào ô: bấm lại số đang chọn thì ăn / dùng
    keys[k] = true; if (el._mOpen && /^([wasd]|Arrow.*)$/.test(k)) hMenu(0);
  }
  function slotGo(i) { const f = F(); if (f.sel === i) return; f.sel = i; bar(); if (f.inv[i]) nameTag(f.inv[i].id); }
  function pcZoom(d) { const s = pcS(); s.z = Math.max(-3, Math.min(5, (s.z || 0) + d)); pcSave(); Z = zFor(M()); }
  function pcUi(d) { const s = pcS(); s.ui = Math.max(.7, Math.min(1.5, Math.round(((s.ui || 1) + d * .1) * 10) / 10)); pcSave(); resize(); }
  function pcFull() { const no = () => toast('Bấm F11 để mở toàn màn hình'); try { document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen().catch(no); } catch (e) { no(); } }
  function keysView() {
    const R = [['W A S D', 'đi lại (hoặc 4 phím mũi tên)'], ['E', 'nói chuyện, mở cửa, nhặt, cuốc, tưới, giật cần câu'], ['1 … 0 - =', 'chọn đồ trên thanh dưới (hoặc lăn chuột)'], ['1 2 3 4', 'chọn câu trả lời trong bảng'], ['Enter', 'câu tiếp theo'], ['R', 'nghe lại câu'], ['T', 'luyện nói, hoặc bật micro trong bảng'], ['F', 'học nhanh'], ['Q · J', 'nhiệm vụ · việc hôm nay'], ['B', 'sổ từ'], ['P · G', 'điện thoại · tìm đồ'], ['N', 'ngồi nghỉ'], ['C · V', 'chụp ảnh · âm thanh'], ['[ · ]', 'thu nhỏ · phóng to bản đồ'], ['Esc', 'đóng bảng, mở ☰'], ['Chuột', 'bấm để đi và làm việc, giữ để đi theo con trỏ']];
    modal(`<h3>⌨️ Phím tắt</h3><div class="fw-keys">${R.map(r => `<div><b>${r[0].split(' ').map(x => /^[·…]$/.test(x) ? x : `<kbd>${x}</kbd>`).join(' ')}</b><span>${r[1]}</span></div>`).join('')}</div><button class="fw-btn" data-k="x">Chơi tiếp</button>`);
  }
  function bindPC() {
    let ib = [], it = 0; // các chữ do bộ gõ bơm vào trong cùng một nhịp
    const flush = () => { const b = ib; ib = []; IME.b = []; let r = null; b.forEach(c => { const x = imeKey(c); if (!r || x[1] || !r[1]) r = x; }); IME.m = [...new Set(IME.b)]; if (r) { IME.key = r[0]; onKey(r[0], { repeat: false, preventDefault() { } }); } };
    window.addEventListener('keydown', e => {
      if (!el || el.hidden || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) || e.ctrlKey || e.metaKey || e.altKey) return;
      act(); if (INM !== 'kb') { INM = 'kb'; ktT = 0; }
      if (!e.code) { if (e.key.length === 1 && e.key !== ' ') { ib.push(e.key); clearTimeout(it); it = setTimeout(flush, 6); } return; }
      const k = keyOf(e); DOWN[k] = 1; if (!/^[a-z]$/.test(k)) IME.m = [];
      const ae = document.activeElement; if (/^Arrow/.test(k) || (k === ' ' && !(pcPanel() && ae && ae.tagName === 'BUTTON'))) e.preventDefault();
      onKey(k, e);
    });
    window.addEventListener('keyup', e => { if (!e.code) return; const k = keyOf(e); keys[k] = false; if (IME.key && !DOWN[k]) { keys[IME.key] = false; IME.key = null; } delete DOWN[k]; }); // phím thật được nhả -> nhả luôn phím suy ra từ bộ gõ
    window.addEventListener('blur', () => { clearKeys(); Object.keys(DOWN).forEach(k => delete DOWN[k]); IME.key = null; HOV.on = 0; });
    window.addEventListener('focus', () => { ACTT = performance.now(); });
    el.addEventListener('pointerdown', act, { passive: true, capture: true });
    el.addEventListener('click', e => { ACTT = performance.now(); if (PC && e.detail) { const b = document.activeElement; if (b && b.tagName === 'BUTTON') b.blur(); } }); // bấm chuột xong thì bỏ chọn nút, kẻo phím cách bấm lại nút đó
    el.addEventListener('contextmenu', e => { if (!PC || (e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) return; e.preventDefault(); if (modalOpen && !FS && !Q) closeModal(); else if (el._mOpen) hMenu(0); });
    el.addEventListener('pointerover', e => { if (!PC || e.pointerType !== 'mouse') return; const b = e.target.closest && e.target.closest('.sl'); if (!b) return; const s = F().inv[+b.dataset.i]; if (s) nameTag(s.id, 1); });
    el.addEventListener('wheel', e => {
      if (!PC || e.ctrlKey || (e.target !== cv && !(e.target.closest && e.target.closest('.fw-bar')))) return; e.preventDefault(); if (DLG || modalOpen || CUT || SIT || ZT) return;
      const now = performance.now(), n = F().inv.length; if (now - whT > 300) whA = 0; whA += e.deltaY * (e.deltaMode === 1 ? 30 : 1); if (Math.abs(whA) < 50 || (now - whT < 70 && Math.abs(whA) < 100)) return;
      const d = whA > 0 ? 1 : -1; whA = 0; whT = now; act(); slotGo((F().sel + d + n) % n);
    }, { passive: false });
    cv.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (Math.abs(e.clientX - HOV.cx) + Math.abs(e.clientY - HOV.cy) > 2) { INM = 'ms'; ACTT = performance.now(); } HOV.on = 1; HOV.cx = e.clientX; HOV.cy = e.clientY; });
    cv.addEventListener('pointerleave', () => { HOV.on = 0; });
  }
  /* --- phím E: việc gần nhất quanh người chơi · chuột: ô đang trỏ --- */
  function kbTarget() {
    const m = M(), f = F(), D = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[P.dir], px = Math.floor(P.x), py = Math.floor(P.y - .1), sd = D[0] ? [0, 1] : [1, 0];
    const L = [D, [D[0] + sd[0], D[1] + sd[1]], [D[0] - sd[0], D[1] - sd[1]], sd, [-sd[0], -sd[1]], [-D[0], -D[1]], [D[0] * 2, D[1] * 2]]; // ô cuối: người đứng cách một ô phía trước
    let front = null; const mv = P.moving; P.moving = false; // nhãn hoa cỏ chỉ có khi đứng yên
    for (let i = 0; i < L.length; i++) {
      const tx = px + L[i][0], ty = py + L[i][1], k = K(tx, ty), p = plan(tx, ty, 1); if (!p || p.walk) continue; const it = m.int[k];
      const live = (m.id === 'out' && (npcNear(tx, ty) || f.fg[k] || henNear(tx, ty) >= 0 || catNear(tx, ty))) || creNear(tx, ty) || (m.id === 'zhen' && zNear(tx, ty)) || (m.id === 'yuan' && gdAt(tx, ty) >= 0) || (m.res && mres(m).fg[k]);
      if (live || (i < 6 && it && !/^(water|treeN|lbl)$/.test(it.a)) || (i < 6 && m.id === 'out' && f.crop[k] && cropStage(f.crop[k]) === 4)) { P.moving = mv; return { tx, ty, p, hot: 1, nm: hovName(tx, ty) }; }
      if (!i) front = { tx, ty, p, hot: 0 };
    }
    P.moving = mv; return front;
  }
  function entAt(tx, ty) { // người hoặc con vật ở ô này: khung bám theo thân, không bám ô
    if (P.m === 'out') { const nk = npcNear(tx, ty); if (nk) return NPC[nk]; const h = henNear(tx, ty); if (h >= 0) return CRE[h]; const c = catNear(tx, ty); if (c) return c; }
    return creNear(tx, ty) || (P.m === 'zhen' && zNear(tx, ty)) || null;
  }
  function hovName(tx, ty) {
    const m = M(), f = F(), k = K(tx, ty), T = id => IT[id] && [IT[id].hz, IT[id].py, IT[id].vi];
    if (m.id === 'out') { const nk = npcNear(tx, ty); if (nk) return [NPCS[nk].n, NPCS[nk].py, NPCS[nk].vi.split(' · ')[0]]; if (f.crop[k]) return T(f.crop[k].id); if (f.fg[k]) return T(f.fg[k]); }
    if (m.res && mres(m).fg[k]) return T(mres(m).fg[k]); return null;
  }
  function pcTick(now) {
    if (!PC) return;
    if (DLG || modalOpen || SIT || ZT || LOCK || AWAY || FISH || el._mOpen) { KT = null; HOV.v = null; }
    else if (INM === 'kb') { HOV.v = null; if (now - ktT > 110) { ktT = now; KT = kbTarget(); } }
    else { KT = null; if (!HOV.on || (JOY.on && JOY.moved)) HOV.v = null; else { const [tx, ty] = screenTile(HOV.cx, HOV.cy), k = K(tx, ty); if (k !== HOV.k || now - HOV.t > 160) { HOV.k = k; HOV.t = now; const p = plan(tx, ty, 1); HOV.v = p ? { tx, ty, hot: !p.walk, nm: p.walk ? null : hovName(tx, ty) } : null; } } }
    const c = HOV.v && HOV.v.hot ? 'pointer' : ''; if (cv._cur !== c) { cv._cur = c; cv.style.cursor = c; }
  }
  function drawPC(now) { // khung quanh thứ sắp bấm + phím E, vẽ sau lớp trời tối
    const t = KT || HOV.v; if (!PC || !t || !t.hot) return; const en = entAt(t.tx, t.ty), X = en ? en.x * TS - 8 : t.tx * TS, Y = en ? en.y * TS - 15 : t.ty * TS, x = X + 8, y = Y - (en ? 11 : 13);
    g.setTransform(Z, 0, 0, Z, -camX * Z, -camY * Z); g.lineCap = 'round';
    [['#2b1a08', 2.2], ['#fff3c4', 1]].forEach(([c, w]) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); [[X, Y, 1, 1], [X + TS, Y, -1, 1], [X, Y + TS, 1, -1], [X + TS, Y + TS, -1, -1]].forEach(([a, b, i, j]) => { g.moveTo(a + i * 4, b); g.lineTo(a, b); g.lineTo(a, b + j * 4); }); g.stroke(); });
    g.lineCap = 'butt'; g.textAlign = 'center'; g.lineJoin = 'round';
    if (t === KT) { const ky = y + Math.sin(now / 220) * .8 - (t.nm ? 14 : 0); g.fillStyle = '#2b1a08'; g.fillRect(x - 6, ky - 6, 12, 13); g.fillStyle = '#c9a66b'; g.fillRect(x - 5, ky - 5, 10, 11); g.fillStyle = '#fff8e1'; g.fillRect(x - 5, ky - 5, 10, 9); g.fillStyle = '#2b1a08'; g.font = '800 7.5px system-ui'; g.textBaseline = 'middle'; g.fillText('E', x, ky); }
    if (t.nm) { g.textBaseline = 'alphabetic'; g.strokeStyle = '#2b1a08'; g.lineWidth = 2.4; const a = t.nm[0] + ' ' + t.nm[1]; g.font = 'bold 7px "Noto Serif SC",system-ui'; g.strokeText(a, x, y); g.fillStyle = '#fff6c8'; g.fillText(a, x, y); g.font = '600 5.6px system-ui'; g.strokeText(t.nm[2], x, y + 7); g.fillStyle = '#fff'; g.fillText(t.nm[2], x, y + 7); }
    g.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* ================= cập nhật ================= */
  const keys = {}, JOY = { on: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0, moved: false };
  function update(dt, now) {
    const f = F(); stepTime(dt); stepFish(dt); streakTick();
    if (MARK) { MARK.t -= dt; if (MARK.t <= 0) MARK = null; }
    if (P.sw > 0) P.sw = Math.max(0, P.sw - dt);
    // di chuyển tự do (phím / cần điều khiển)
    let vx = 0, vy = 0;
    if (!LOCK && !DLG && !modalOpen && !FISH && !SIT && !ZT) {
      if (keys.a || keys.ArrowLeft) vx--; if (keys.d || keys.ArrowRight) vx++; if (keys.w || keys.ArrowUp) vy--; if (keys.s || keys.ArrowDown) vy++;
      if (JOY.on && JOY.ms) { if (!JOY.moved && now - JOY.t0 > 260) JOY.moved = true; if (JOY.moved) { const q = cv.width / innerWidth; JOY.dx = JOY.cx - (P.x * TS - camX) * Z / q; JOY.dy = JOY.cy - ((P.y - .45) * TS - camY) * Z / q; if (Math.hypot(JOY.dx, JOY.dy) < TS * Z / q * .5) JOY.dx = JOY.dy = 0; } }
      if (JOY.on && JOY.moved) { const L = Math.hypot(JOY.dx, JOY.dy); if (L > 8) { vx = JOY.dx / Math.max(L, 46); vy = JOY.dy / Math.max(L, 46); } }
    }
    const mag = Math.hypot(vx, vy); const m = M();
    if (mag > .1) {
      P.path = null; P.run = null; QUEUE = []; const sp = P.speed * Math.min(1, mag) / Math.max(1, mag) * (mag > 1 ? 1 : 1), nx = P.x + vx / Math.max(1, mag) * P.speed * dt, ny = P.y + vy / Math.max(1, mag) * P.speed * dt;
      const ok = (x, y) => [[x - .28, y - .18], [x + .28, y - .18], [x - .28, y + .12], [x + .28, y + .12]].every(([a, b]) => walk(m, Math.floor(a), Math.floor(b)));
      if (ok(nx, P.y)) P.x = nx; if (ok(P.x, ny)) P.y = ny;
      P.dir = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 'r' : 'l') : (vy > 0 ? 'd' : 'u'); P.walk += dt; P.moving = true; void sp;
    } else if (P.path) { P.moving = true; stepPath(P, dt, P.sp || P.speed); if (!P.path) { P.moving = false; P.sp = 0; if (P.onArrive) { const r = P.onArrive; P.onArrive = null; r(); } if (P.run) { const r = P.run; P.run = null; const p = plan(r.tx, r.ty); if (p && !p.walk) { face(r.tx, r.ty); p.run(); } } } }
    else P.moving = false;
    if (!P.path && !P.run && QUEUE.length && P.sw <= 0) nextQueue();
    // cửa nhà khi đi bộ vào
    if (m.home && Math.floor(P.y) >= 7 && !LOCK) goOut();
    if (m.id === 'out' && !LOCK && mag > .1 && P.dir === 'u' && Math.floor(P.x) === 8 && Math.floor(P.y - .45) === 6) goIn();
    if (m.warps && !LOCK && !DLG && !modalOpen) { const px = Math.floor(P.x), py = Math.floor(P.y - .1), w = m.warps.find(w => px >= w.x0 && px <= w.x1 && py >= w.y0 && py <= w.y1); if (w) warp(w); }
    if (m.id === 'shan' && Math.random() < dt * 7) burst(21 + Math.random() * 3, 9.7, ['#ffffff', '#d8f0ff'], 1, { up: 28, sp: 22, g: 12, life: .9 });
    // NPC
    for (const k in NPC) {
      const n = NPC[k];
      if (n.path) { stepPath(n, dt, n.sp || n.speed); if (!n.path) { n.sp = 0; if (n.onArrive) { const r = n.onArrive; n.onArrive = null; r(); } } continue; }
      if (P.m === 'out' && !n.script && Math.hypot(n.x - P.x, n.y - P.y) < (DLG && DLG.k === k ? 6 : 2.2)) { n.dir = Math.abs(P.x - n.x) > Math.abs(P.y - n.y) ? (P.x > n.x ? 'r' : 'l') : (P.y > n.y ? 'd' : 'u'); n.wt = Math.max(n.wt, 1.2); continue; }
      if (n.script || DLG) continue; n.wt -= dt;
      if (n.wt <= 0) { n.wt = 3 + Math.random() * 5; if (Math.random() < .55 && P.m === 'out') { const r = n.wander, tx = Math.floor(n.hx + (Math.random() * 2 - 1) * r), ty = Math.floor(n.hy + (Math.random() * 2 - 1) * Math.min(r, 1.5)); const mm = MAPS.out; if (walk(mm, tx, ty, true) && !(Math.floor(P.x) === tx && Math.floor(P.y) === ty)) { const sx = Math.floor(n.x), sy = Math.floor(n.y - .1), p = bfs(mm, sx, sy, [[tx, ty]], true); if (p && p.length < 10) n.path = p.map(([a, b]) => [a + .5, b + .7]); } } else n.dir = ['d', 'l', 'r', 'd'][Math.floor(Math.random() * 4)]; }
    }
    // sinh vật
    CRE.forEach(cr => {
      if (cr.own) return creStep(cr, dt);
      if (cr.t === 'bf') { cr.a += dt; cr.x += Math.sin(cr.a * 1.3) * dt * .9; cr.y += Math.cos(cr.a * .9) * dt * .6; return; }
      if (cr.t === 'cat') { const p = catLost() ? CAT_LOST : CAT_HOME; cr.x = p[0]; cr.y = p[1]; }
      if (cr.sit) return; cr.wt -= dt; if (cr.wt <= 0) { cr.wt = 1 + Math.random() * 3; const r = Math.random(); if (r < .5) { cr.vx = (Math.random() - .5) * 1.4; cr.vy = (Math.random() - .5) * .8; if (cr.vx) cr.dir = cr.vx > 0 ? 1 : -1; } else { cr.vx = cr.vy = 0; } }
      const nx = cr.x + cr.vx * dt, ny = cr.y + cr.vy * dt; if (nx > 12 && nx < 22 && ny > 5.2 && ny < 6.8 && walk(MAPS.out, Math.floor(nx), Math.floor(ny), true)) { cr.x = nx; cr.y = ny; } else { cr.vx = -cr.vx; cr.vy = -cr.vy; cr.dir = -cr.dir; }
    });
    for (let i = FX.length - 1; i >= 0; i--) { const p = FX[i]; p.t += dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.t > p.life) FX.splice(i, 1); }
    for (let i = FLOATS.length - 1; i >= 0; i--) { const fl = FLOATS[i]; fl.life -= dt; fl.y -= dt * .5; if (fl.life <= 0) FLOATS.splice(i, 1); }
    juiceUpdate(dt, now); envTick(dt); rvTick(dt); gdTick(dt); zTick(dt, now);
    f.pos = { m: P.m, x: P.x, y: P.y }; if (SIT) calmTick(dt);
    if (!update._s || now - update._s > 15000) { update._s = now; try { H.save(); } catch (e) { } }
  }
  let hudS = '';
  /* HUD gọn (22/12): góc phải chỉ còn giờ · tiền · 💪 + ⚡ + ☰; mọi nút khác nằm trong ☰, có tên tiếng Việt + chữ Hán + pinyin */
  const HMENU = [['phone', ' fw-ph', '📱', '手机', 'shǒujī', 'Điện thoại'], ['hunt', ' fw-hu', '🔍', '找', 'zhǎo', 'Tìm đồ'], ['book', '', '📖', '生词', 'shēngcí', 'Sổ từ'], ['pym', '', '🎤', '练音', 'liànyīn', 'Luyện nói'],
    ['calm', '', '🍵', '发呆', 'fādāi', 'Ngồi nghỉ'], ['snap', '', '📷', '拍照', 'pāizhào', 'Chụp ảnh'], ['mus', '', '🔊', '声音', 'shēngyīn', 'Âm thanh'], ['full', ' fw-pc', '🖥️', '全屏', 'quánpíng', 'Toàn màn hình'], ['keys', ' fw-pc', '⌨️', '按键', 'ànjiàn', 'Phím tắt'], ['close', '', '🚪', '出去', 'chūqù', 'Thoát game']], HKEY = { phone: 'P', hunt: 'G', book: 'B', pym: 'T', calm: 'N', snap: 'C', mus: 'V', keys: 'H' }; // fw-pc: chỉ hiện trên máy tính
  const WDP = ['yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'rì'];
  function hMenuHead() { const f = F(), se = season(), h = el.querySelector('.fw-menu .mh'), S = SEASONS[se.i], W = WD[se.wd], t = `<div><span class="zh">${S[0]}天</span> <span class="py">${S[2]}tiān</span> Mùa ${S[1].toLowerCase()} · ngày ${se.n}</div><div><span class="zh">周${W[0]}</span> <span class="py">zhōu ${WDP[se.wd]}</span> ${W[1]}</div><div><span class="zh">体力</span> <span class="py">tǐlì</span> Thể lực ${Math.round(f.en)}/${EN_MAX}</div>${f.stk ? `<div>🔥 ${f.stk.n} ngày liền</div>` : ''}`; if (h._s !== t) { h._s = t; h.innerHTML = t; } }
  function hMenu(on) { if (!el) return; const v = on == null ? !el._mOpen : !!on; if (v && (DLG || CUT || modalOpen || SIT)) return; if (!!el._mOpen === v) return; el._mOpen = v; const m = el.querySelector('.fw-menu'), b = el.querySelector('.fw-mb'); if (v) { qFold(); toastCut(); hMenuHead(); } m.hidden = !v; b.textContent = v ? '✕' : '☰'; b.setAttribute('aria-expanded', String(v)); }
  function qFold() { if (!el || !el._qOpen) return; el._qOpen = 0; el.classList.remove('qo'); hudS = ''; el.querySelector('.fw-q2')._s = ''; }
  function hud() {
    const f = F(), se = season(), wx = f.wx === 'rain' ? (XMAS ? '🌨️' : '🌧️') : f.t >= 1140 ? '🌙' : f.wx === 'fog' ? '🌫️' : f.wx === 'wind' ? '🍃' : f.wx === 'cloud' ? '⛅' : '☀️';
    const s = `${f.day}|${Math.floor(f.t / 10)}|${f.gold}|${f.wx}|${Math.round(f.en)}|${Math.floor(performance.now() / 1000)}`;
    if (s !== hudS) {
      hudS = s; if (f.q.arrived) { srInit(); dLess(); if (!f.q.hudT && !DLG && !modalOpen && !CUT && !SIT && !FADE) { f.q.hudT = 1; if (f.q.fsT) toast('Góc phải gọn lại rồi: bấm <b>☰</b> để mở điện thoại, sổ từ, luyện nói, chụp ảnh, âm thanh, thoát', 7000); } else if (!f.q.fsT && !DLG && !modalOpen && !CUT && !SIT && !FADE) { f.q.fsT = 1; toast('⚡ Mới: Học nhanh 5–20 phút (nút ⚡), 🌉 Cầu Hán Việt và 🎧 nghe lúc tắt màn hình', 8000); } else if (!f.q.calmT && f.t > 380 && !DLG && !modalOpen && !CUT && !SIT) { f.q.calmT = 1; toast('🍵 Mới: ngồi xuống nghỉ, nghe đàn và gặp thơ · 🎤 luyện nói · 📋 việc nào cũng là học hoặc ôn', 7000); } } P.speed = (perk('wang') ? 5.3 : 4.6) * (BIKE ? 1.75 : 1); const c = el.querySelector('.fw-clock');
      c.innerHTML = `<span class="t">${wx} ${clock()}</span><span class="g">💰 ${f.gold}</span><span class="e">💪<u><i style="width:${Math.max(0, Math.min(1, f.en / EN_MAX)) * 100}%"></i></u></span>`; if (hud._g != null && f.gold > hud._g) { const ge = c.querySelector('.g'); if (ge) ge.classList.add('bump'); } hud._g = f.gold;
      c.classList.toggle('low', f.en / EN_MAX < .25); if (el._mOpen) hMenuHead();
      { const pe = el.querySelector('.fw-ph'); if (pe) pe.hidden = !F().q.phone; } huBadge();
      { const de = el.querySelector('.fw-dt'); if (de) { const on = !!F().q.arrived, t2 = on ? (el._qOpen ? dtLine() : dtShort()) : ''; de.hidden = !on; if (de._s !== t2) { de._s = t2; de.textContent = t2; } } }
      const q = objectives(), qe = el.querySelector('.fw-q2'); const qs = q.join('<br>'); if (qe._s !== qs) { qe._s = qs; qe.querySelector('span').innerHTML = el._qOpen ? q.slice(0, 4).join('<br>') : (q.length ? `<b class="qn">${q.length}</b>` : '');  }
    }
    toastPos();
  }

  /* ================= giao diện ================= */
  const vwFix = t => t.replace(/(\d*\.?\d+)v([wh])\b/g, (m, a, b) => `calc(var(--v${b}) * ${a})`).replace(/1V([wh])/g, '1v$1'); // máy tính phóng giao diện bằng zoom: vw/vh phải chia lại cho mức phóng (viết 1Vw = để nguyên)
  const PCCSS = `#farm.pc{--vw:calc(1Vw / var(--uis));--vh:calc(1Vh / var(--uis))}#farm.pc>*:not(canvas){zoom:var(--uis)}
#gStart.pc{--vw:calc(1Vw / var(--uis));--vh:calc(1Vh / var(--uis))}#gStart.pc .box{zoom:var(--uis)}#gStart kbd,#farm kbd{display:inline-block;min-width:18px;box-sizing:border-box;padding:0 5px;border:1.5px solid #8a5426;border-bottom-width:3px;border-radius:5px;background:#fffdf6;color:#2b1a08;font:700 12px/17px system-ui;text-align:center}
#farm .fw-pc,#farm .fw-pcs{display:none}#farm.pc .fw-mi.fw-pc{display:flex}#farm .fw-mi>kbd{position:absolute;left:4px;top:4px;display:none}#farm.pc .fw-mi>kbd{display:block}#farm.pc .fw-menu{width:min(540px,calc(100vw - 20px))}#farm.pc .fw-menu .mg{grid-template-columns:repeat(5,1fr)}#farm.pc .fw-pcs{display:flex;gap:8px 18px;flex-wrap:wrap;margin-top:8px;font-size:13px;font-weight:700}#farm .fw-pcs span{display:flex;align-items:center;gap:6px}#farm .fw-pcs button{width:34px;height:32px;border:2px solid #b08a50;border-radius:8px;background:#fffaf0;color:#2b1a08;font:800 16px/1 system-ui;padding:0}
#farm.pc [data-k],#farm.pc button,#gStart button{cursor:pointer}#farm.pc button:disabled{cursor:default}@media(hover:hover){#farm.pc button:not(:disabled):hover,#farm.pc .fw-clock:hover,#gStart .go:hover{filter:brightness(1.05) saturate(1.08)}#farm.pc .w:hover{background:#ffe9a8}}#farm.pc button:focus{outline:none}#farm.pc button:focus-visible{outline:3px solid #1f5f99;outline-offset:2px}
@counter-style pk{system:fixed;symbols:"1" "2" "3" "4" "5" "6" "7" "8" "9" "0" "-" "=";suffix:""}#farm.pc .fw-m,#farm.pc .fw-dlg,#farm.pc .fw-talk{counter-reset:pk}#farm.pc .fw-opt:not(:disabled)::before,#farm.pc .fw-ch::before,#farm.pc .tk-o button:not(:disabled)::before,#farm.pc .fw-grd button:not(:disabled)::before{counter-increment:pk;content:counter(pk,pk);display:inline-block;min-width:18px;box-sizing:border-box;margin-right:8px;border:1.5px solid #b08a50;border-bottom-width:2.5px;border-radius:5px;background:#fff8e1;color:#5a3b00;font:700 12px/16px system-ui;text-align:center;vertical-align:2px}
#farm.pc .fw-opt.tile,#farm.pc .fw-opt.tn{position:relative}#farm.pc .fw-opt.tile:not(:disabled)::before,#farm.pc .fw-opt.tn:not(:disabled)::before{position:absolute;left:3px;top:3px;margin:0;min-width:15px;font-size:11px;line-height:13px}#farm.pc .fw-opt.tile{padding-left:24px}
#farm.pc .fw-bar{counter-reset:sl}#farm.pc .sl::before{counter-increment:sl;content:counter(sl,pk);position:absolute;left:3px;top:0;font:800 11px/13px system-ui;color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 1px #000}
#farm.pc .fw-card,#farm.pc .fw-talk,#farm.pc .fw-list,#farm.pc .fw-chips{scrollbar-width:thin;scrollbar-color:#b08a50 transparent}#farm.pc .fw-cut .cap{font-size:18px}#farm.pc .fw-cut .tap{font-size:13px}
#farm .fw-keys{display:grid;grid-template-columns:1fr 1fr;gap:6px 18px;margin:8px 0;font-size:14px;line-height:1.35}#farm .fw-keys div{display:flex;gap:10px;align-items:center}#farm .fw-keys b{flex:none;min-width:104px}@media(max-width:700px){#farm .fw-keys{grid-template-columns:1fr}}
#farm .fw-away{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(43,26,8,.9);color:#fff6dc;border:2px solid #f0c98a;border-radius:12px;padding:12px 22px;text-align:center;pointer-events:none;z-index:6;font-size:14px}#farm .fw-away b{display:block;font-size:18px}#farm .fw-away[hidden]{display:none}
#farm .fw-it.lock{opacity:1;background:#efe9d8;border-style:dashed}#farm .fw-it.lock img{opacity:.45}
`;
  function css() {
    if (document.getElementById('farmCss')) return;
    const s = document.createElement('style'); s.id = 'farmCss';
    const WOOD = `background:#f8ebcb;border:3px solid #8a5426;box-shadow:0 0 0 2px #3b220f,inset 0 0 0 2px #f0c98a,0 4px 0 2px rgba(0,0,0,.3);border-radius:5px;color:#2b1a08`;
    s.textContent = vwFix(`
:root{--vw:1Vw;--vh:1Vh}
#farm{position:fixed;inset:0;z-index:60;background:#1b2a14;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:system-ui,sans-serif;color:#2b2112}
#farm canvas{position:absolute;inset:0;image-rendering:pixelated}
#farm .zh{font-family:"Noto Serif SC",serif}
#farm .fw-tl{position:absolute;top:calc(6px + env(safe-area-inset-top));left:calc(8px + env(safe-area-inset-left));max-width:46vw;display:flex;gap:7px;align-items:flex-start}#farm.qo .fw-tl{flex-direction:column;max-width:calc(100vw - 366px - env(safe-area-inset-left) - env(safe-area-inset-right))}
#farm .fw-hunt{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:6px 0}#farm .fw-hunt .hu{position:relative;display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#fff8e1;border:2px solid #c9a66b;border-radius:8px;padding:5px 8px}#farm .fw-hunt .hu.ok{background:#e6f7dc;border-color:#6aaa4f}#farm .fw-hunt .hu b.zh{font-size:26px;line-height:1}#farm .fw-hunt .hu .vi{font-size:12.5px;width:100%}#farm .fw-hunt .hu i{position:absolute;right:6px;top:4px;font-style:normal}
#farm .fw-btn.sm{padding:4px 9px;font-size:12.5px;width:auto;margin:0;min-height:0}#farm .fw-say.sm{width:34px;height:34px;font-size:16px}
#farm .fw-hu{position:relative}#farm .fw-hu small{position:absolute;right:-5px;bottom:-5px;font-size:9px;background:#d62828;color:#fff;border-radius:8px;padding:0 3px;line-height:13px;font-weight:700}#farm .fw-hu[hidden]{display:none}
#farm .fw-tones{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}#farm .fw-opt.tn{display:flex;flex-direction:column;align-items:center;padding:6px 2px;text-align:center}#farm .fw-opt.tn b{font-size:20px}#farm .fw-opt.tn small{font-size:10px;opacity:.7}#farm .fw-opt.tn svg,#farm .fw-list svg{width:40px;height:22px;vertical-align:middle}
#farm .fw-wr{background:#fffdf6;border:2px solid #c9a66b;border-radius:8px;display:flex;align-items:center;justify-content:center;touch-action:none;min-width:130px;min-height:130px}#farm .fw-wr .big{font-size:84px}
#farm .fw-sent{min-height:42px;background:#2f4f3a;color:#fff;border-radius:6px;padding:8px;font-size:22px;letter-spacing:2px;border:4px solid #8a5a2b;margin:6px 0}#farm .fw-sent i{font-size:12px;opacity:.75;letter-spacing:0}
#farm .fw-tiles{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}#farm .fw-opt.tile{width:auto;font-size:20px;padding:6px 12px}#farm .fw-opt.tile.used{opacity:.3}#farm .fw-opt.tile.bad{animation:fwshake .3s;border-color:#d62828}
@keyframes fwshake{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
#farm .fw-pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(66px,1fr));gap:6px;margin:6px 0}#farm .fw-pics button{background:#fff8e1;border:2px solid #c9a66b;border-radius:8px;padding:4px;font:inherit;cursor:pointer;color:#2b2112}#farm .fw-pics button b{display:block;font-size:26px;font-family:"Noto Serif SC",serif}#farm .fw-pics button small{font-size:10px;line-height:1.2;display:block}#farm .fw-pics button.lk{opacity:.6;background:#eee}#farm .pc-em{font-size:26px}
#farm .pyx,#gStart .pyx{font-family:system-ui,sans-serif;font-size:max(10px,.5em);font-weight:600;opacity:.8;margin-left:.3em;letter-spacing:0;white-space:nowrap;font-style:normal}#farm .fw-opt.tile .pyx,#farm .big .pyx,#farm .big2 .pyx{display:block;margin:0;font-size:max(11px,.45em)}
#farm .fw-q2 .qn{display:inline-block;min-width:16px;padding:0 5px;margin-left:2px;border-radius:9px;background:#d62828;color:#fff;font:700 11px/16px system-ui;text-align:center}#farm .fw-calm{text-align:center;color:#6b4a2a;margin:6px 0 10px}
#farm .fw-dt{${WOOD};display:block;font-size:12px;font-weight:700;padding:3px 9px;text-align:left;background:#fff3c4}#farm .fw-dt[hidden]{display:none}
#farm .fw-q2{${WOOD};font-size:12.5px;line-height:1.45;text-align:left;padding:4px 9px;font-weight:700;min-height:34px}
#farm .fw-tr{position:absolute;top:calc(6px + env(safe-area-inset-top));right:calc(8px + env(safe-area-inset-right));display:flex;flex-direction:column;align-items:flex-end;gap:5px}
#farm .fw-stk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:6px 0}#farm .fw-stk div{background:#fffaf0;border:2px solid #e6d7aa;border-radius:9px;text-align:center;padding:3px 1px;font-size:11px;line-height:1.2}#farm .fw-stk div.ok{opacity:.55}#farm .fw-stk div.on{border-color:#ff8a1f;background:#fff1cf;box-shadow:0 0 0 2px #ffd34d}#farm .fw-stk i{display:block;font-style:normal;font-size:20px}#farm .fw-stk small{display:block;color:#7a6440;font-size:10px}
#farm .fw-grid{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}#farm .fw-grid button{position:relative;width:62px;min-height:62px;border:2px solid #e6d7aa;border-radius:10px;background:#fffaf0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2px}#farm .fw-grid img{width:28px;height:28px;image-rendering:pixelated}#farm .fw-grid b{position:absolute;right:4px;top:2px;font-size:12px;color:#7a4a00}#farm .fw-grid .zh{font-size:12px}
#farm .fw-clock{cursor:pointer;${WOOD};box-sizing:border-box;height:36px;display:flex;align-items:center;gap:11px;padding:0 10px;font-size:14px;font-weight:800;white-space:nowrap;line-height:1}
#farm .fw-clock .t{font-size:15.5px;font-weight:900}#farm .fw-clock .g{color:#7a4a00}#farm .fw-clock .e{display:flex;align-items:center;gap:4px}#farm .fw-clock u{display:block;width:46px;height:9px;border-radius:5px;background:#2b1c0e;padding:2px;box-sizing:border-box;text-decoration:none}#farm .fw-clock u i{display:block;height:100%;border-radius:3px;background:#5cc741}#farm .fw-clock.low u i{background:#ff5a4d}#farm .fw-clock.low .e{animation:fwLow 1.2s ease-in-out infinite}@keyframes fwLow{50%{transform:scale(1.12)}}
#farm .fw-btns{display:flex;gap:7px;align-items:center}
#farm .fw-menu{${WOOD};width:min(420px,calc(100vw - 20px));box-sizing:border-box;padding:7px 9px 9px}#farm .fw-menu[hidden],#farm .fw-mi[hidden]{display:none}
#farm .fw-menu .mh{display:flex;flex-wrap:wrap;gap:1px 14px;font-size:13px;font-weight:600;line-height:1.5;margin-bottom:6px}#farm .fw-menu .zh{font-size:15px}
#farm .fw-menu .mg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#farm .fw-mi{position:relative;border:2px solid #d9c08a;border-radius:9px;background:#fffaf0;color:#2b1a08;font:inherit;padding:5px 2px 4px;min-height:68px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.25}#farm .fw-mi:active{background:#ffe9a8}
#farm .fw-mi.fw-hu small{top:3px;right:4px;bottom:auto}#farm .fw-mi>i{font-style:normal;font-size:20px;line-height:1.15}#farm .fw-mi>b{font-size:13px}#farm .fw-mi>span{white-space:nowrap}#farm .fw-mi .zh{font-size:14px}#farm .fw-mi .py{font-size:12px}
#farm .ns{max-height:none!important;overflow:visible!important}#farm .fw-list.ns>div{display:block}@media(max-height:430px){#farm .fw-card{padding:9px 15px}#farm .fw-card p{margin:6px 0}}
#farm .fw-cx{position:sticky;top:0;height:0;z-index:4;text-align:right}#farm .fw-cx button{margin:-9px -11px 0 0;width:36px;height:34px;border-radius:10px;border:2px solid #7a4a22;background:#fff1cf;color:#2b1a08;font-size:16px;font-weight:800;padding:0;box-shadow:0 2px 6px rgba(60,36,10,.35)}#farm .fw-cx+h3,#farm .fw-cx+.fs-h{padding-right:34px;min-height:22px}
#farm .fw-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;margin:2px 0 8px}#farm .fw-tabs .fw-btn{margin:0;min-height:40px;padding:3px 6px;font-size:13.5px;line-height:1.2}@media(max-width:560px){#farm .fw-tabs{grid-template-columns:repeat(2,1fr)}#farm .fw-menu .mg{grid-template-columns:repeat(3,1fr)}}
#farm .fw-x{box-sizing:border-box;width:38px;height:36px;${WOOD};font-size:17px;padding:0;line-height:1}
#farm .fw-bar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(4px + env(safe-area-inset-bottom));display:flex;gap:1px;${WOOD};padding:3px;background:#8a5426}
#farm .sl{position:relative;width:min(40px,calc((100vw - 120px)/12));height:min(40px,calc((100vw - 120px)/12));min-width:27px;min-height:27px;border:0;background:url(${BASE}cell.png) 0 0/100% 100%;image-rendering:pixelated;padding:0;display:flex;align-items:center;justify-content:center}
#farm .sl.on{outline:3px solid #e53935;outline-offset:-3px;z-index:1;transform:translateY(-3px)}
#farm .sl img{width:72%;height:72%;image-rendering:pixelated}
#farm .sl b{position:absolute;right:2px;bottom:0;font-size:10px;color:#fff;text-shadow:0 0 2px #000,0 0 2px #000}
#farm .sl i{position:absolute;left:4px;bottom:3px;height:3px;background:#3d8fd6;border-radius:2px;max-width:calc(100% - 8px)}
@media(max-height:430px){#farm .sl{width:min(36px,calc((100vw - 120px)/12));height:min(36px,calc((100vw - 120px)/12))}#farm .fw-bar{padding:2px}#farm .fw-name{bottom:calc(54px + env(safe-area-inset-bottom))!important}#farm .fw-bike{bottom:calc(54px + env(safe-area-inset-bottom))!important}}
#farm .fw-name{position:absolute;left:50%;bottom:calc(62px + env(safe-area-inset-bottom));transform:translate(-50%,6px);${WOOD};padding:3px 10px;font-size:14px;opacity:0;transition:.2s;pointer-events:none;white-space:nowrap}
#farm .fw-name.on{opacity:1;transform:translate(-50%,0)}#farm .fw-name .zh{font-size:18px}
#farm .fw-toast{position:absolute;left:50%;top:calc(58px + env(safe-area-inset-top));transform:translate(-50%,-10px);${WOOD};padding:6px 12px;font-weight:700;font-size:14px;opacity:0;transition:.25s;pointer-events:none;max-width:min(560px,70vw);text-align:center;z-index:5}
#farm .fw-toast.on{opacity:1;transform:translate(-50%,0)}
#farm .fw-tip{position:absolute;z-index:8;${WOOD};padding:6px 10px;width:200px;font-size:14px;pointer-events:none}#farm .fw-tip .zh{font-size:22px}
#farm .fw-dlg{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));width:min(860px,calc(100vw - 16px - env(safe-area-inset-left) - env(safe-area-inset-right)));box-sizing:border-box;display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;${WOOD};padding:8px 12px;z-index:6}
#farm .fw-dlg[hidden],#farm .fw-tip[hidden]{display:none}
#farm .fw-dlg.pop{animation:fwDlgIn .25s cubic-bezier(.2,1.4,.5,1)}@keyframes fwDlgIn{from{transform:translate(-50%,40px);opacity:0}to{transform:translate(-50%,0);opacity:1}}
#farm .fw-txt .zh.big2 .wi{display:inline-block;animation:fwWi .28s ease-out both}@keyframes fwWi{from{opacity:0;transform:translateY(6px) scale(.9)}to{opacity:1;transform:none}}
#farm .fw-face img.talk{animation:fwTalk .26s steps(2) infinite}@keyframes fwTalk{0%{transform:translateY(0)}100%{transform:translateY(-4px)}}
#farm .fw-face img.jmp{animation:fwJmp .45s cubic-bezier(.3,1.6,.5,1) 2}@keyframes fwJmp{0%,100%{transform:none}40%{transform:translateY(-10px) scale(1.06,.95)}}
#farm .fw-face img.tilt{animation:fwTilt .6s ease-in-out 2 alternate}@keyframes fwTilt{0%{transform:none}100%{transform:rotate(-8deg) translateY(-2px)}}
#farm .fw-title{position:absolute;left:0;right:0;top:26%;text-align:center;pointer-events:none;z-index:7;opacity:0;padding:14px 0 12px;background:linear-gradient(90deg,transparent,rgba(30,16,6,.78) 20%,rgba(30,16,6,.78) 80%,transparent);color:#fff6dc}
#farm .fw-title.on{animation:fwCard 3.2s ease both}@keyframes fwCard{0%{opacity:0;transform:scale(1.15);letter-spacing:.5em}14%{opacity:1;transform:none;letter-spacing:.18em}82%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}
#farm .fw-title .b{font:900 46px/1.1 "Noto Serif SC",serif;letter-spacing:.18em;color:#ffd970;text-shadow:0 3px 0 #7a1f1f,0 0 18px rgba(255,190,80,.6)}
#farm .fw-title .s{font-weight:800;font-size:20px;margin-top:4px}#farm .fw-title .m{font-size:13px;opacity:.85;margin-top:2px}
#farm .fw-face{text-align:center;width:92px}#farm .fw-face img,#farm .fw-face .ph{width:76px;height:76px;image-rendering:pixelated;border:3px solid #7a4a22;border-radius:6px;background:#f3d9a4;display:block;margin:0 auto;font-size:44px;line-height:70px}
#farm .fw-face .nm{font-weight:800;font-size:13px;margin-top:2px;line-height:1.15}#farm .fw-face .nm .py{display:block;font-weight:500}
#farm .fw-txt{min-width:0}#farm .fw-txt .big2{font-size:25px;line-height:1.35}#farm .fw-txt .note{margin-top:4px;font-size:13.5px;background:#fff4d6;border-left:4px solid #d9a441;padding:4px 8px;border-radius:6px}#farm .narr{font-size:16px;line-height:1.5;color:#4a2c12;font-style:italic;padding:4px 0}#farm .stars{font-size:22px;letter-spacing:2px;margin:4px 0}
#farm .w{border-bottom:2px dotted #b08a50;cursor:pointer;padding:0 1px}#farm .w.nw{color:#a3261b;border-bottom-color:#e08a7a}#farm .w:active{background:#ffe58a}
#farm .fw-side{display:flex;flex-direction:column;gap:6px;align-items:flex-end}
#farm .fw-nx{width:54px;height:54px;border-radius:10px;border:0;background:#ffd34d;color:#5a3b00;font-size:26px;font-weight:900;box-shadow:0 3px 0 #b08a1c;animation:fwB 1s infinite}@keyframes fwB{50%{transform:translateY(-3px)}}
#farm .fw-chs{display:grid;gap:5px;max-width:260px}#farm .fw-ch{min-height:42px;border:2px solid #b08a50;border-radius:10px;background:#fffaf0;padding:3px 10px;text-align:left;font-size:14px;color:#2b1a08}#farm .fw-ch .zh{font-size:19px}#farm .fw-ch.alt{background:#efe0bd}
#farm .fw-m{position:absolute;inset:0;background:rgba(20,12,0,.5);display:flex;align-items:center;justify-content:center;padding:10px;z-index:7}
#farm .fw-card{${WOOD};padding:12px 16px;box-sizing:border-box;width:min(740px,calc(96vw - env(safe-area-inset-left) - env(safe-area-inset-right)));max-height:94vh;overflow:auto;color:#2b1a08}
#farm .fw-card h3{margin:0 0 6px;font-size:16px}
#farm .fw-shead{display:flex;gap:10px;align-items:center}#farm .fw-shead img{width:64px;height:64px;image-rendering:pixelated;border:3px solid #7a4a22;border-radius:6px;background:#f3d9a4;flex:none}#farm .fw-shead>div{flex:1;min-width:0}
#farm .fw-two{display:grid;grid-template-columns:minmax(150px,1fr) 1.5fr;gap:14px;align-items:center}
@media (max-aspect-ratio:1/1){#farm .fw-two{grid-template-columns:1fr}#farm .fw-dlg{grid-template-columns:1fr auto}#farm .fw-face{display:none}}
#farm .fw-q{text-align:center}
#farm .big{font-family:"Noto Serif SC",serif;font-size:54px;line-height:1.1}
#farm .big2{font-size:26px}
#farm .py{color:#8a6a35;font-size:13px}#farm .py.lg{font-size:18px}
#farm .vi{font-size:20px;font-weight:700}#farm .vi2{font-size:15px;color:#3d3220}
#farm .rv{cursor:pointer}#farm .rv span{display:none}#farm .rv em{color:#a08a5a;font-size:12.5px}#farm .rv.on span{display:inline}#farm .rv.on em{display:none}
#farm .tip{color:#7a6440;font-size:13px}
#farm .hearts{font-size:11px;font-weight:600;color:#c2185b}
#farm .dots i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e6d7aa;margin:0 1px}#farm .dots i.on{background:#43a047}
#farm .fw-line{background:#fffaf0;border:2px solid #e6d7aa;border-radius:10px;padding:5px 10px;margin:6px 0}
#farm .fw-opts{display:grid;gap:7px}
#farm .fw-opt{min-height:46px;border:2px solid #d9c898;background:#fff;border-radius:12px;font-size:15.5px;padding:6px 12px;text-align:left;color:#2b2112}
#farm .fw-opt .zh{font-size:20px}
#farm .fw-opt.ok{border-color:#2e9d4a;background:#e5f7e8}#farm .fw-opt.no{border-color:#e0322b;background:#fde8e6}
#farm .fw-fb{font-weight:700;text-align:center;min-height:4px;font-size:14px}
#farm .fw-btn{min-height:46px;border:0;border-radius:10px;padding:0 16px;font-weight:800;font-size:15px;background:#3d9be0;color:#fff;box-shadow:0 3px 0 #1f6aa3;width:100%;margin-top:8px}
#farm .fw-btn.alt{background:#f1e2b8;color:#4a3410;box-shadow:0 3px 0 #c9b27a}
#farm .fw-row{display:flex;gap:8px;align-items:center}#farm .fw-row.wrap{flex-wrap:wrap}
#farm .fw-say{border:0;background:#ffe9a8;border-radius:50%;width:46px;height:46px;font-size:21px;flex:none}
#farm .fw-say.sm{width:38px;height:38px;font-size:17px}
#farm .fw-say.lg{width:76px;height:76px;font-size:34px}
#farm .ic48{width:48px;height:48px;image-rendering:pixelated}
#farm .fw-shop{display:grid;grid-template-columns:1fr 1fr;gap:7px}
@media (max-width:520px){#farm .fw-shop{grid-template-columns:1fr}}
#farm .fw-it{display:flex;align-items:center;gap:8px;background:#fffaf0;border:2px solid #e6d7aa;border-radius:10px;padding:6px 8px}
#farm .fw-it img{width:32px;height:32px;image-rendering:pixelated}#farm .fw-it div{flex:1;font-size:14px}#farm .fw-it b.zh{font-size:18px}#farm .fw-it small{display:block;color:#7a6440;font-size:12px}
#farm .fw-it button{min-height:40px;border:0;border-radius:10px;padding:0 9px;font-weight:800;background:#ffd34d;color:#5a3b00}
#farm .fw-it button:disabled{background:#e9e3d2;color:#9a8f72}
#farm .fw-it.lock{opacity:.6}#farm .fw-it .ing{font-size:12.5px;margin-top:2px;display:flex;flex-wrap:wrap;gap:3px 6px}#farm .fw-it .ing span{white-space:nowrap}#farm .fw-it .ing .ok{color:#2e7d32}#farm .fw-it .ing .no{color:#b23b2b}#farm .fw-it .ing small{display:inline;font-size:11px;color:inherit;opacity:.8}
#farm .fw-shead .ph{width:56px;height:56px;flex:none;display:grid;place-items:center;font-size:34px;border:3px solid #7a4a22;border-radius:6px;background:#f3d9a4}
#farm .fw-x[hidden]{display:none}#farm .fw-calls{display:flex;flex-direction:column;gap:6px;margin:8px 0}#farm .fw-call{display:flex;align-items:center;gap:10px;text-align:left;background:#fffaf0;border:2px solid #e6d7aa;border-radius:10px;padding:6px 10px;min-height:52px;font:inherit;color:inherit}
#farm .fw-call img,#farm .fw-call .ph{width:40px;height:40px;image-rendering:pixelated;border-radius:6px;background:#f3d9a4;display:grid;place-items:center;font-size:22px;flex:none}#farm .fw-call div{flex:1}#farm .fw-call b{display:block;font-size:15px}#farm .fw-call small{color:#7a6440;font-size:12px}#farm .fw-call i{font-style:normal;font-size:22px}
#farm .fw-list{display:grid;gap:4px;max-height:34vh;overflow:auto}#farm .fw-list div{display:flex;align-items:center;gap:6px;background:#fffaf0;border-radius:8px;padding:3px 8px}#farm .fw-list img{width:24px;height:24px;image-rendering:pixelated}#farm .fw-list b,#farm .fw-list small{margin-left:auto}
#farm.calm .fw-tl,#farm.calm .fw-tr,#farm.calm .fw-bar,#farm.calm .fw-name,#farm.calm .fw-title{opacity:0!important;pointer-events:none!important;transition:opacity 1.2s}#farm .fw-tl,#farm .fw-tr,#farm .fw-bar{transition:opacity .8s}#farm.calm .fw-tl *,#farm.calm .fw-tr *,#farm.calm .fw-bar *{pointer-events:none!important}
#farm .fw-sit{position:absolute;inset:0;z-index:5;pointer-events:none;color:#fff8e6;text-align:center;animation:clIn 2s ease-out}#farm .fw-sit::before,#farm .fw-sit::after{content:"";position:absolute;left:0;right:0;height:5.5vh;background:rgba(10,7,4,.86)}#farm .fw-sit::before{top:0}#farm .fw-sit::after{bottom:0}@keyframes clIn{from{opacity:0}}#farm .fw-sit[hidden],#farm .cl-poem[hidden]{display:none}
#farm .cl-sub{position:absolute;left:0;right:0;bottom:5.5vh;opacity:0;transition:opacity 1.6s;padding:46px 8vw 50px;background:linear-gradient(rgba(16,10,4,0),rgba(16,10,4,.62) 38%,rgba(16,10,4,.8))}#farm .cl-sub.on{opacity:1}#farm .cl-sub.on .zh{pointer-events:auto}#farm .cl-sub .zh{font-size:30px;line-height:1.35;letter-spacing:.06em;color:#fff8e6}#farm .cl-sub .zh .w{color:inherit;border:0;text-decoration:none;background:none}#farm .cl-sub .py{font-size:17px;color:#ffe6a8}#farm .cl-sub .vi{font-size:15px;color:#f3e8d0;margin-top:2px}
#farm .cl-ctl{position:absolute;left:0;right:0;bottom:calc(5.5vh + 4px + env(safe-area-inset-bottom));display:flex;justify-content:center;flex-wrap:wrap;gap:6px;opacity:0;transition:opacity .9s}#farm .fw-sit.ui .cl-ctl{opacity:1}#farm .fw-sit.ui .cl-ctl button{pointer-events:auto}#farm .cl-ctl button{font:inherit;font-size:13.5px;min-height:34px;padding:4px 12px;border-radius:17px;border:1.5px solid rgba(255,240,205,.55);background:#2a1a0c;color:#fff3d6}
#farm .cl-poem{position:absolute;inset:5.5vh 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:rgba(14,10,6,.8);opacity:0;transition:opacity 1.6s}#farm .cl-poem.on{opacity:1}#farm .cl-poem .pt{font-size:17px;margin-bottom:4px;color:#ffe6a8}#farm .cl-poem .pt .zh{font-size:20px;color:#ffe6a8}#farm .cl-poem .py{color:#ffe6a8}#farm .cl-poem .pl{opacity:0;transform:translateY(5px);transition:opacity 1.8s,transform 2s}#farm .cl-poem .pl.on{opacity:1;transform:none}#farm .cl-poem .pl .zh{font-size:25px;line-height:1.15;letter-spacing:.14em;color:#fff8e6}#farm .cl-poem .pl .py{font-size:14.5px;display:block;margin-top:-3px}#farm .cl-poem .pv{font-size:15.5px;margin-top:8px;min-height:22px;color:#f7ecd4}#farm .cl-poem .pv .zh{font-size:18px;color:inherit}#farm .fw-sit:has(.cl-poem.on) .cl-ctl{display:none}
#farm .fw-pym.po{grid-template-columns:repeat(3,1fr)}#farm .fw-pym.po .zh{font-size:19px}#farm .fw-pym.po .lk{background:#efe6cd;color:#5e4a2c}#farm .fw-po{display:grid;grid-template-columns:repeat(2,1fr);gap:5px;margin:6px 0}#farm .fw-po>div{display:flex;gap:8px;align-items:center;text-align:left;background:#fffaf0;border:2px solid #e6d7aa;border-radius:10px;padding:4px 8px}#farm .fw-po>div.on{border-color:#2f7d46;background:#eef8ea}#farm .fw-po .zh{font-size:23px;letter-spacing:.05em}#farm .fw-po small{font-size:13px;color:#4e3e24}#farm .kn{font-style:normal;color:#1f6b38}@media(max-width:560px){#farm .fw-pym.po{grid-template-columns:repeat(2,1fr)}#farm .fw-po{grid-template-columns:1fr}}
#farm small.cv{display:block;font-size:12.5px;font-weight:500;color:#4e3e24;line-height:1.25}#farm .fw-btn small.cv{color:inherit}#farm .nm small.cv{color:inherit}#farm .cl-poem .pl small{display:block;font-size:13px;color:#f3e8d0;margin-top:-1px}
#farm.talk .fw-bar,#farm.talk .fw-tl,#farm.dlg .fw-bar,#farm.dlg .fw-tl{opacity:0;pointer-events:none}#farm.dlg .fw-tl *,#farm.dlg .fw-bar *,#farm.talk .fw-tl *,#farm.talk .fw-bar *{pointer-events:none}#farm .fw-bike{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(70px + env(safe-area-inset-bottom));z-index:4;border:2px solid #5a341a;background:#fff1cf;color:#2b2112;border-radius:18px;font:inherit;font-size:14px;font-weight:700;min-height:38px;padding:4px 14px}#farm .fw-bike[hidden],#farm .fw-talk[hidden]{display:none}
#farm.talk .fw-toast{opacity:0!important}#farm.talk .fw-x,#farm.dlg .fw-x{display:none}#farm .fw-talk{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(6px + env(safe-area-inset-bottom));width:min(860px,calc(100vw - 16px - env(safe-area-inset-left) - env(safe-area-inset-right)));box-sizing:border-box;max-height:72vh;overflow:auto;z-index:6;background:#fbf0d3;border:3px solid #5a341a;border-radius:16px;padding:8px 12px 9px;box-shadow:0 8px 24px rgba(30,16,6,.4);color:#2b2112;overscroll-behavior:contain}
#farm .tk-h{display:flex;align-items:center;gap:8px;margin-bottom:5px}#farm .tk-h .zf{flex:none;box-sizing:content-box;width:38px;height:38px;border-radius:9px;border:2px solid #5a341a;image-rendering:pixelated;background:#e6c98f}#farm .tk-h>div{flex:1;min-width:0;line-height:1.2}#farm .tk-h b .zh{font-size:17px}#farm .tk-h small{display:block;font-size:12.5px;color:#4e3e24}#farm .tk-h .tk-p{font-size:13px;color:#4e3e24;text-align:right}#farm .tk-h .tk-p .zh{font-size:15px}#farm .tk-h button{width:36px;height:36px;border-radius:10px;border:2px solid #5a341a;background:#fff6dc;font-size:15px;color:#2b2112}
#farm .tk-l{display:flex;gap:8px;align-items:flex-start;background:#fffaf0;border:2px solid #e0cd9b;border-radius:12px;border-top-left-radius:3px;padding:5px 9px;margin-bottom:5px}#farm .tk-l>div{flex:1}#farm .tk-l .zh{font-size:22px;line-height:1.3}#farm .tk-l .py{font-size:14.5px}#farm .tk-l .vi{font-size:14px;color:#3b2f1c;font-weight:500}#farm .tk-l.me{background:#e4f3e2;border-color:#a9d0a4;border-top-left-radius:12px;border-top-right-radius:3px;margin-left:44px}#farm .tk-l.me .zh{font-size:18px}
#farm .tk-2{display:grid;gap:4px 12px}@media(min-width:600px){#farm .tk-2{grid-template-columns:minmax(0,43fr) minmax(0,57fr);align-items:start}#farm .tk-2 .tk-o,#farm .tk-2 .tk-r{grid-template-columns:1fr;gap:4px}#farm .tk-2 .tk-o button,#farm .tk-2 .tk-r button{padding:3px 10px;min-height:42px}#farm .tk-2 .tk-r{max-height:44vh;overflow:auto}#farm .tk-l.me{margin-left:14px}#farm .tk-h{margin-bottom:3px}#farm .tk-l .zh{font-size:20px}}
#farm .tk-g{font-size:14.5px;font-weight:700;margin:3px 2px 5px}#farm .tk-g .zh{font-size:17px}#farm .tk-w{font-size:14px;background:#fde8e0;border-left:4px solid #b3261e;border-radius:6px;padding:4px 9px;margin:0 0 5px}#farm .tk-w .zh{font-size:17px}#farm .tk-n{margin:2px 0 4px;font-size:13.5px}
#farm .tk-o{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:6px;margin-bottom:6px}#farm .tk-o button,#farm .tk-r button{font:inherit;text-align:left;border:2px solid #cfb987;background:#fff;color:#2b2112;border-radius:12px;padding:5px 10px;min-height:44px;font-size:15px}#farm .tk-o button .zh,#farm .tk-r .zh{font-size:18px;font-weight:600}#farm .tk-o .py,#farm .tk-r .py{font-size:13.5px}#farm .tk-o small,#farm .tk-r small{display:block;font-size:13px;color:#4e3e24}#farm .tk-r{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:5px;margin-bottom:6px}
#farm .tk-b{display:flex;flex-wrap:wrap;align-items:center;gap:6px}#farm .tk-b button{font:inherit;font-size:14px;font-weight:700;border:2px solid #cfb987;background:#fff6dc;color:#2b2112;border-radius:12px;min-height:40px;padding:4px 13px}#farm .tk-b .mic{background:#1f5f99;border-color:#174a78;color:#fff}#farm .tk-b .mic.on{background:#b3261e;border-color:#7c1711}#farm .tk-s{font-size:13.5px;color:#4e3e24;flex:1;min-width:120px}#farm .tk-i{flex:2;min-width:150px;min-height:40px;border:2px solid #cfb987;border-radius:12px;padding:4px 10px;font:inherit;font-size:16px;background:#fff;color:#2b2112;user-select:text;-webkit-user-select:text}#farm .tk-f{max-height:46vh;overflow:auto;margin-bottom:4px}#farm .fw-list.ea{max-height:none}#farm .fw-list.ea .zh{font-size:19px}
#farm .fw-mem{display:flex;gap:12px;align-items:center;margin:2px 0 6px}#farm .fw-mem canvas{position:static;display:block;image-rendering:pixelated}#farm .fw-mem .pl{width:104px;flex:none;text-align:center}#farm .fw-mem .pl canvas{width:88px;height:139px;margin:0 auto}#farm .fw-mem .pl small{display:block;font-size:12.5px;line-height:1.3;color:#4e3e24}#farm .fw-mem .ft{flex:1;min-width:0;text-align:center}#farm .fw-mem .ft .fw-row{justify-content:center}#farm .fw-mem .vi.lg{font-size:24px;font-weight:700}#farm .fw-mem .big{font-size:46px;line-height:1.1;margin:0}#farm .fw-mem .py.lg{font-size:20px;margin:0}#farm .fw-mem .ft .fw-row{margin:3px 0 0}#farm .fw-mem .ft p{margin:4px 0}
#farm .fw-mem figure{margin:0;flex:none;width:238px;background:#fffdf6;border:2px solid #d9c898;border-radius:4px;padding:6px 6px 4px;box-shadow:0 3px 8px rgba(60,36,10,.28);transform:rotate(-1.2deg)}#farm .fw-mem .pc{width:226px;height:118px}#farm .fw-mem figcaption{font-size:13px;line-height:1.35;color:#4e3e24;margin-top:3px}#farm .fw-mem figcaption .zh{font-size:15px;color:#2b2112}#farm .fw-mem figcaption small{display:block;font-size:12.5px}
#farm .fw-grd{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}#farm .fw-grd button{min-height:52px;border:2px solid #b3261e;background:#fdeceb;color:#2b2112;border-radius:12px;font:inherit;padding:4px 6px}#farm .fw-grd button:nth-child(2){border-color:#b98216;background:#fff5da}#farm .fw-grd button:nth-child(3){border-color:#2f7d46;background:#e9f7ea}#farm .fw-grd .zh{font-size:19px}#farm .fw-grd .py{font-size:13px}#farm .fw-grd small{display:block;font-size:13px;color:#3b2f1c}@media(max-width:560px){#farm .fw-mem{flex-direction:column}}
#farm .fw-list b.tg{flex:none;margin:0;min-width:44px;text-align:center;font-size:13px;background:#2f6b3a;color:#fff;border-radius:8px;padding:2px 7px}#farm .fw-list b.tg+span{flex:1;text-align:left}#farm .fw-chips button.bad{opacity:.45;border-color:#c2272d}#farm h3 .fw-btn.sm{float:right;margin-left:8px}
#farm .fw-pym{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:6px 0}#farm .fw-pym button{min-height:50px;border:2px solid #d9c898;background:#fffaf0;color:#2b2112;border-radius:12px;font:inherit;font-size:15px;padding:4px 10px;text-align:left}#farm .fw-pym small{display:block;font-size:12.5px;color:#5e4a2c}#farm .fw-tones.two{grid-template-columns:repeat(2,1fr)}#farm .fw-tones.two b{font-size:24px}#farm .fw-tones.two .py{display:none}#farm .fw-tones.two small{font-size:13px}
#farm .pt2{display:flex;gap:4px;align-items:center}#farm .pt2 svg{width:34px}#farm .pt2 i,#farm .fw-pyw .tn i{font-style:normal;font-size:26px;line-height:.7;color:#7a1f1f}#farm .fw-pyw{display:flex;gap:10px;align-items:center}#farm .fw-pyw .wd{min-width:120px;text-align:center}#farm .fw-pyw .wd .zh{font-size:40px;line-height:1.15}#farm .fw-pyw .wd .py{font-size:20px}#farm .fw-pyw .wd .vi{font-size:14px}#farm .fw-pyw.st .wd{width:42%}#farm .fw-pyw.st .wd .zh{font-size:24px}#farm .fw-pyw.st .wd .py{font-size:15px}#farm .fw-pyw .tn svg{width:36px;margin:0 2px}#farm .fw-pyw .cvb{flex:1;min-width:0}#farm .fw-pyw canvas{position:static;width:100%;height:auto;max-height:118px;background:#fffdf6;border:2px solid #d9c898;border-radius:10px;display:block}
#farm .fw-pyw .lg{margin:2px 0 0;font-size:12.5px}#farm .fw-pyw .lg i{display:inline-block;width:18px;height:5px;border-radius:3px;margin:0 5px 2px 8px;vertical-align:middle;background:#2f7d46}#farm .fw-pyw .lg i.b{background:#c2272d}#farm .fw-btn.mic{width:auto;margin:0;min-width:130px;padding:9px 14px}#farm .fw-btn.mic.on{background:#b3261e;box-shadow:0 3px 0 #7c1711}#farm .fw-lv{height:8px;background:#e6d7aa;border-radius:4px;overflow:hidden;margin:4px 0}#farm .fw-lv i{display:block;height:100%;width:0;background:#2f7d46}
#farm .fw-pyr{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;font-size:14px}#farm .fw-pyr em{font-style:normal}#farm .fw-pyr .pc{font-size:30px;line-height:1;min-width:46px;text-align:center}#farm .fw-pyr .pc.y{color:#226235}#farm .fw-pyr .pc.m{color:#7a5200}#farm .fw-pyr .pc.b{color:#a3211b}#farm .fw-pyr>span{display:inline-flex;align-items:center;gap:4px;border-radius:10px;padding:2px 8px;border:2px solid #d9c898;background:#fffaf0}#farm .fw-pyr>span.y{border-color:#2e9d4a;background:#e5f7e8}#farm .fw-pyr>span.b{border-color:#e0322b;background:#fde8e6}#farm .fw-pyr svg{width:26px}#farm .fw-pyr small{font-size:12.5px}#farm .fw-fb p{margin:3px 0;font-size:14px}#farm .fw-fb .fw-btn .zh{font-size:19px}#farm .fw-fb .fw-btn .py{font-size:13px}@media(max-width:560px){#farm .fw-pyw{flex-direction:column;align-items:stretch}#farm .fw-pyw.st .wd{width:auto}}
#farm .fw-vol{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 10px;margin:0 0 8px;text-align:left}#farm .fw-vol b{font-size:13px}#farm .fw-vol .lv .on .py,#farm .fw-vol .lv .on .zh{color:#fff}#farm .fw-vol .lv .zh{font-size:15px}@media(min-width:600px){#farm .fw-vol br{display:none}#farm .fw-vol{margin-bottom:4px!important}}#farm .fw-vol .lv{display:flex;gap:4px}#farm .fw-vol .lv button{min-width:46px;min-height:36px;border:2px solid #cdb98a;background:#fffaf0;color:#4e3e24;border-radius:9px;font:inherit;font-size:13px}#farm .fw-vol .lv button.on{background:#2f6b3a;border-color:#2f6b3a;color:#fff;font-weight:700}
#farm .fw-chips{display:flex;flex-wrap:wrap;gap:6px;max-height:46vh;overflow:auto}
#farm .fw-chips button{border:2px solid #e6d7aa;background:#fffaf0;border-radius:10px;padding:4px 9px;text-align:center;min-height:44px}
#farm .fw-chips .zh{font-size:20px;display:block}#farm .fw-chips small{font-size:11px;color:#7a6440}
#farm .fw-diary{background:#f6ecd2;border:2px solid #c9a86a;border-radius:6px;padding:8px 12px;box-shadow:inset 0 0 18px rgba(140,100,40,.25)}
#farm .fw-dl{margin:2px 0 6px}#farm .fw-dl .zh{font-size:22px;line-height:1.35}#farm .fw-dl .fw-say{vertical-align:middle;margin-left:6px}
#farm .blur{filter:blur(3px);font-size:22px;letter-spacing:3px;color:#7a5a30}
#farm .fw-meter{position:relative;height:22px;background:#e8d9b0;border-radius:11px;margin:8px 0;overflow:hidden}#farm .fw-meter i{position:absolute;left:0;top:0;bottom:0;background:linear-gradient(90deg,#7ad35a,#3fae2a)}#farm .fw-meter span{position:relative;font-size:12.5px;font-weight:700;padding-left:10px;line-height:22px}
#farm .fw-letter{background:#fbf3df;border:2px dashed #c9a86a;border-radius:8px;padding:6px 12px}
#farm .fw-rot{position:absolute;inset:0;background:rgba(20,40,20,.92);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;z-index:9}
#farm .fw-rot[hidden],#farm .fw-m[hidden]{display:none}
#farm .fw-rot .ph{font-size:54px;animation:fwR 1.6s infinite}@keyframes fwR{50%{transform:rotate(90deg)}}
#farm .fw-joy{position:absolute;width:96px;height:96px;margin:-48px 0 0 -48px;border-radius:50%;border:3px solid rgba(255,255,255,.5);background:rgba(0,0,0,.15);pointer-events:none;z-index:3}#farm .fw-joy i{position:absolute;left:50%;top:50%;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;background:rgba(255,255,255,.55)}
#farm .fw-joy[hidden]{display:none}
#farm .fw-cut{position:absolute;inset:0;z-index:20;background:#000}
#farm .fw-cut canvas{position:absolute;inset:0;width:100%;height:100%}
#farm .fw-cut .cap{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(720px,90vw);background:rgba(0,0,0,.62);color:#fff;padding:12px 16px;border-radius:14px;font-size:17px;line-height:1.55;min-height:52px}
#farm .fw-cut .tap{position:absolute;right:calc(20px + env(safe-area-inset-right));bottom:4px;color:#ccc;font-size:11px}
#farm .fw-cut .skip{position:absolute;top:calc(10px + env(safe-area-inset-top));right:calc(10px + env(safe-area-inset-right));background:rgba(255,255,255,.2);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:10px;padding:8px 12px;font-size:13px}
#gStart{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(#5db7ff 0%,#a8dcff 45%,#78c257 45%,#4f9a3a 100%);font-family:system-ui,sans-serif;z-index:50;image-rendering:pixelated}
#gStart.xmas{background:linear-gradient(#21305f 0%,#5d6fa8 48%,#eef5fb 48%,#d8e4ee 100%)}
#gStart .snow{position:absolute;inset:0;pointer-events:none;overflow:hidden}#gStart .snow i{position:absolute;top:-10px;width:5px;height:5px;border-radius:50%;background:#fff;opacity:.85;animation:gsn linear infinite}
@keyframes gsn{to{transform:translate(30px,110vh)}}
body.gameonly>*:not(#gStart):not(#farm):not(#toast):not(#fx):not(script):not(style){display:none!important}
body.gameonly{background:#1e3d1f}
#gStart .box{${WOOD};padding:16px 20px;max-width:540px;width:100%;text-align:center;position:relative}
#gStart h1{margin:0;font-size:26px;color:#5a3b00}#gStart .zh{font-family:"Noto Serif SC",serif;font-size:34px;color:#b3261e;letter-spacing:4px}
#gStart p{color:#5a4a2a;margin:8px 0}
#gStart .cast{display:flex;justify-content:center;gap:4px;margin:6px 0}#gStart .cast img{width:44px;height:44px;image-rendering:pixelated;border:2px solid #7a4a22;border-radius:6px;background:#f3d9a4}
#gStart .go{display:block;width:100%;min-height:56px;border:0;border-radius:12px;background:#ffd34d;color:#4a3000;font-weight:900;font-size:18px;box-shadow:0 4px 0 #b08a1c;margin-top:12px}
#gStart .go:disabled{opacity:.6}#gStart .go.f{background:#2a73b5;color:#fff;box-shadow:0 4px 0 #1a5288;min-height:48px;font-size:17px}@media(max-height:480px){#gStart{padding:8px}#gStart .box{padding:8px 20px 6px;max-height:100%;overflow:auto;box-sizing:border-box}#gStart .box>.zh{font-size:28px;line-height:1.2}#gStart h1{font-size:22px}#gStart .cast{display:none}#gStart p{margin:4px 0}#gStart .gos{display:flex;gap:10px}#gStart .gos .go{min-height:54px;font-size:17px;margin-top:6px}#gStart .old{margin-top:0!important}}
#farm .fw-wkb{display:block;border:2px solid #5a341a;background:#fff1cf;color:#2b2112;border-radius:14px;font:inherit;font-size:13px;font-weight:700;min-height:34px;padding:3px 11px}#farm .fw-wkb[hidden]{display:none}
#farm .fs-h{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:14px;font-weight:700}#farm .fs-h>span{white-space:nowrap}#farm .fs-h .bar{flex:1}#farm .fs-h .bar,#farm .fs-pr .bar{height:9px;border-radius:5px;background:#e2cf9d;overflow:hidden;position:relative}#farm .fs-h .bar i{display:block;height:100%;background:#2e8b57;border-radius:5px;transition:width .25s}
#farm .fs-pr{margin:10px 0 2px}#farm .fs-pr .bar{height:12px}#farm .fs-pr .bar i{position:absolute;left:0;top:0;height:100%;border-radius:5px}#farm .fs-pr .bar .m{background:#8cc49b}#farm .fs-pr .bar .f{background:#2e8b57}#farm .fs-pr p{margin:5px 0 0;font-size:14px;line-height:1.45}
#farm .fs-seg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#farm .fs-seg button{min-height:42px;border:2px solid #b08a50;border-radius:10px;background:#fffaf0;color:#2b1a08;font:inherit;font-weight:700;font-size:15px}#farm .fs-seg button.on{background:#ffd34d;border-color:#7a4a22}
#farm .fs-pl{margin:8px 0;font-size:14.5px;line-height:1.45;color:#3d2f18}#farm .fs-3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}#farm .fs-3 .fw-btn{padding:4px 8px;line-height:1.25}#farm .fs-3 small{display:block;font-weight:500;font-size:12.5px}
#farm .fs-tk{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center;justify-content:center;margin:4px 0}#farm .fs-tk>i{font-style:normal;color:#6f5126}#farm .fs-w{display:inline-flex;flex-direction:column;align-items:center;line-height:1.15;vertical-align:middle}#farm .fs-w .zh{font-size:26px;font-weight:700}#farm .fs-w .py{font-size:14px}#farm .fs-w small{font-size:13px;color:#4e3e24}#farm .fs-tk.sm{justify-content:flex-start}#farm .fs-tk.sm .zh{font-size:21px}#farm .fs-tk.sm .py{font-size:13px}#farm .fs-w.big1 .zh{font-size:44px}#farm .fs-w.big1{display:flex}#farm .fs-w.bl b{width:52px;height:30px;border-bottom:3px solid #2a73b5}#farm .fw-sent .fs-w .py,#farm .fw-sent.fs-tk>i{color:#e6efdc}#farm .fw-sent .fs-w .zh{color:#fff}#farm .fs-k{min-height:min(262px,64vh)}#farm .fw-opts.g2{grid-template-columns:1fr 1fr}#farm .fw-opts.g2 .fw-opt{min-height:58px;line-height:1.25}#farm .fw-opts.g2 .fw-fb{grid-column:1/-1}#farm .fs-k .fw-opts>.fw-fb{min-height:88px}#farm .fs-k .fw-opts:not(.g2) .fw-opt{min-height:42px}#farm .fs-k .fw-fb .fw-btn{margin-top:6px}#farm .fs-w.y .zh{color:#1f6b38}#farm .fs-w.m .zh{color:#8a5a00}#farm .fs-w.b .zh{color:#b3261e}
#farm .hvw{font-size:18px;color:#7a1f1f;font-weight:700}#farm .fs-hv{font-size:38px;font-weight:800;color:#7a1f1f;line-height:1.2}#farm .fs-tip{margin:5px 0;font-size:14px;line-height:1.4;color:#4a3a1c;font-weight:500}#farm .fs-ex{display:flex;gap:8px;align-items:center;background:#fffaf0;border:2px solid #e6d7aa;border-radius:10px;padding:5px 8px;margin-top:6px}#farm .fs-ex small{font-size:13.5px;color:#3d3220}#farm .fs-c .vi{font-size:22px}
#farm .vi.lg{font-size:23px;line-height:1.3}#farm .fw-opt.tile.two{display:inline-flex;flex-direction:column;align-items:center;padding:4px 11px;line-height:1.2}#farm .fw-opt.tile.two .py{font-size:13.5px}#farm .fw-opt.tile.two small{font-size:12.5px;color:#5e4a2c}#farm .fw-sent.fs-tk{min-height:52px;justify-content:flex-start}#farm .fw-fb .fs-w{margin:0 6px}#farm .fw-fb small{font-weight:500}
#farm .fs-sum{display:grid;grid-template-columns:repeat(3,auto) 1fr;gap:14px;align-items:end;margin:6px 0}#farm .fs-sum>div{font-size:13.5px;text-align:center}#farm .fs-sum b{display:block;font-size:28px;line-height:1.1}#farm .fs-sum .wk{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;height:58px;align-items:end;position:relative;padding-bottom:18px}#farm .fs-sum .wk i{background:#dcc890;border-radius:3px 3px 0 0;display:block}#farm .fs-sum .wk i.on{background:#6fb487}#farm .fs-sum .wk i.td{background:#2e8b57}#farm .fs-sum .wk small{position:absolute;left:0;right:0;bottom:0;font-size:12.5px}
#farm .fs-br{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:6px;margin:4px 0 8px}#farm .fs-br button{display:flex;gap:7px;align-items:center;min-height:40px;text-align:left;border:2px solid #c9a66b;border-radius:9px;background:#f6e8c4;color:#2b1a08;font:inherit;font-size:13.5px;line-height:1.25;padding:3px 9px}#farm .fs-br button.y{background:#dff0dc;border-color:#5c9a68}#farm .fs-br button.nx{background:#ffe48a;border-color:#7a4a22;font-weight:700}#farm .fs-br b{min-width:18px;color:#7a1f1f}
#farm .fs-rl{font-size:15px;line-height:1.5;margin:4px 0 8px}#farm .fs-gr{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:7px}#farm .fs-gr button{display:flex;gap:9px;align-items:center;border:2px solid #d9c898;border-radius:10px;background:#fffaf0;color:#2b1a08;font:inherit;padding:4px 10px;min-height:54px}#farm .fs-gr button>i{font-style:normal;color:#6f5126}#farm .fs-gr small{font-size:13px;text-align:left;margin-left:auto}
#farm .fs-wk{display:grid;grid-template-columns:1fr 1fr;gap:8px}#farm .fs-wk button{border:2px solid #c9a66b;border-radius:10px;background:#fffaf0;color:#2b1a08;font:inherit;text-align:left;padding:8px 12px;min-height:58px}#farm .fs-wk b{display:block;font-size:15.5px}#farm .wk-c{text-align:center;min-height:128px;display:flex;flex-direction:column;justify-content:center;gap:3px}#farm .wk-c .zh{font-size:44px;line-height:1.15;font-weight:700}#farm .wk-c .zh.s{font-size:28px}#farm .wk-c .py.lg{font-size:19px}#farm .wk-n{font-weight:500}#farm .wk-t{font-size:13px;font-weight:500}#farm .fs-mic{min-width:120px}
@media(max-width:560px){#farm .fs-3,#farm .fs-wk{grid-template-columns:1fr}#farm .fs-sum{grid-template-columns:repeat(3,1fr)}#farm .fs-sum .wk{grid-column:1/-1}}
#gStart .old{display:inline-block;margin-top:10px;font-size:12px;color:#8a7a5a;background:none;border:0;text-decoration:underline;min-height:32px}
#gStart .cr{font-size:10.5px;color:#8a7a5a}
#farm .pyx,#gStart .pyx{font-size:max(11px,.5em);opacity:1}#farm .fw-opt.tile .pyx,#farm .big .pyx,#farm .big2 .pyx{font-size:max(12px,.45em)}
#farm .sl b{font-size:12px;font-weight:800}#farm .fw-hu small{font-size:11px;line-height:15px;padding:0 4px}
#farm .fw-stk div{font-size:12px}#farm .fw-stk small{font-size:11.5px;color:#5e4a2c}#farm .fw-it small{font-size:13px;color:#5e4a2c}#farm .fw-it .ing{font-size:13px}
#farm .fw-dt{font-size:13px;min-height:34px}#farm .fw-face .nm{font-size:14px}#farm .rv{padding:4px 0}#farm .fw-btn.sm{min-height:34px}
#farm .py{color:#6f5126}#farm .fw-btn .py{color:inherit;opacity:.9}#farm .fw-btn{background:#2f80c6;box-shadow:0 3px 0 #1b5c94}
#farm .fw-opt.tn small{font-size:11px;opacity:.85}#farm .fw-pics button small{font-size:11px}#farm .fw-grid .zh{font-size:14px}#farm .fw-sent i{font-size:12.5px}
#gStart .old{font-size:13px;color:#6b5a3a;min-height:40px}#gStart .cr{font-size:11px;color:#6b5a3a}
#farm .fw-chips small{font-size:12.5px;color:#5e4a2c}#farm .fw-pics button.lk{opacity:1;background:#eeeae0}#farm .fw-pics button.lk b{opacity:.4}#farm .fw-pics button small{color:#4e3e24}#farm .fw-it .ing .no{color:#962617}#farm .rv em{color:#6f5a36}
#farm .fw-card small{font-size:13px}#farm .fw-pics button small{font-size:13px}#farm .fw-pics{grid-template-columns:repeat(auto-fill,minmax(84px,1fr))}#farm .fw-it button{font-size:15px}
#farm .fw-stk small{font-size:14px}#farm .fw-stk div.ok{opacity:1;background:#eef6e4;border-color:#b9d9a0}#farm .fw-it .ing small{opacity:1}#farm .fw-it .ing .ok{color:#1f6b25}
#farm .fw-btn{background:#2a73b5;box-shadow:0 3px 0 #1a5288}#farm .fw-btn .py,#farm .fw-btn .pyx{opacity:1}#farm .fw-toast{z-index:8}.fw-flash{position:absolute;inset:0;background:#fff;opacity:.85;pointer-events:none;z-index:9;animation:fwFlash .45s ease-out forwards}@keyframes fwFlash{to{opacity:0}}.fw-alb{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:8px;margin:6px 0}.fw-alb figure{margin:0;background:#fff8e6;border:2px solid #5a341a;border-radius:6px;padding:4px}.fw-alb img{width:100%;display:block;border-radius:3px}.fw-alb figcaption{font-size:13px;color:#3a2410;line-height:1.4;margin-top:3px}.fw-alb figcaption .zh{font-size:15px}.fw-alb figcaption small{font-size:12px;color:#5e4a2c}.fw-diary{background:#fff8e6;border:2px solid #5a341a;border-radius:6px;padding:8px 10px;margin:6px 0;line-height:1.5}.fw-diary .zh{font-size:20px}#farm .fw-txt .note .zh{font-size:15px}#farm .fw-alb .fw-say,#farm .fw-list .fw-say{width:36px;height:36px;font-size:17px;margin:0 2px 0 0}@keyframes fwBump{0%{transform:scale(1)}35%{transform:scale(1.25)}100%{transform:scale(1)}}#farm .sl.bump{animation:fwBump .38s ease-out}#farm .fw-clock .g.bump{animation:fwBump .45s ease-out;transform-origin:right center}
.fmc{background:linear-gradient(160deg,#2f7a20,#235f18);color:#fff;border:0}.fmc h2{color:#fff;margin:0}.fmc .st{color:#f2fff0}
.fmc .fmc-top{display:flex;gap:12px;align-items:center}.fmc .fmc-ic{font-size:40px}
.fmc .fmc-go{background:#ffd34d;color:#4a3000;margin-top:10px;width:100%;min-height:48px;border:0;border-radius:14px;font-weight:800;font-size:15px}
${PCCSS}`);
    document.head.appendChild(s);
  }
  function resize() {
    if (!el) return; const dpr = Math.min(3, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    PC = isPC(); UIS = pcScale(); el.classList.toggle('pc', PC); el.style.setProperty('--uis', UIS); { const b = el.querySelector('.fw-toast'); if (b) b._t0 = null; } if (CUT) { const q = Math.min(2, dpr); CUT.c.width = w * q; CUT.c.height = h * q; }
    Z = zFor(MAPS[P.m]);
    g = cv.getContext('2d'); g.imageSmoothingEnabled = false;
    const rot = el.querySelector('.fw-rot'); if (rot) rot.hidden = PC || !(h > w * 1.1) || !!el._rotOk;
  }
  function screenTile(cx, cy) { const r = cv.getBoundingClientRect(), dpr = cv.width / r.width; return [Math.floor(((cx - r.left) * dpr / Z + camX) / TS), Math.floor(((cy - r.top) * dpr / Z + camY) / TS)]; }
  function onClick(e) {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
    if (k === 'gl') { e.stopPropagation(); return gloss(b.dataset.hz, e.clientX, e.clientY); }
    if (k !== 'rv' && k !== 'dnx') snd('tap');
    if (k === 'pcz') return pcZoom(+b.dataset.d); if (k === 'pcu') return pcUi(+b.dataset.d);
    if (k === 'hmenu') return hMenu(); if (b.closest('.fw-menu') || k === 'fsv' || k === 'clock') hMenu(0);
    if (k === 'close') return close(); if (k === 'full') return pcFull(); if (k === 'keys') return DLG || CUT || modalOpen ? 0 : keysView();
    if ((k === 'fsv' || k === 'wkv') && !b.closest('.fw-m') && (DLG || CUT || modalOpen)) return;
    if (/^(fs|hv|wk)/.test(k) && fsClick(k, b)) return;
    if (k === 'x') { Q = null; SC = null; FS = null; pyStop(); return modal(''); }
    if (k === 'pym') { if (DLG || CUT || (modalOpen && !b.closest('.fw-m'))) return; return pyMenu(); }
    if (k === 'calm') { if (b.closest('.fw-m')) modal(''); return calmOn(); }
    if (k === 'clup') return calmOff();
    if (k === 'clcup') { if (!SIT) return; SIT.cup = { 0: 5, 5: 10, 10: 20, 20: 0 }[SIT.cup]; SIT.left = SIT.cup * 60; SIT.end = 0; calmBtns(); return calmWake(); }
    if (k === 'clvi') { F().cvi = F().cvi === 0 ? 1 : 0; const v = el.querySelector('.cl-sub'); if (SIT && SIT.cur && v) { const o = v.querySelector('.vi'); if (F().cvi === 0) o && o.remove(); else if (!o) v.insertAdjacentHTML('beforeend', '<div class="vi">' + esc(SIT.cur[2]) + '</div>'); } calmBtns(); return calmWake(); }
    if (k === 'clfav') return calmFav();
    if (k === 'poems') return DLG || CUT ? null : poView();
    if (k === 'poem') return poCard(b.dataset.c);
    if (k === 'poall') return poAll(b.dataset.c);
    if (k === 'mst') { F().mst = +b.dataset.i; musicStop(); H.save(); return volView(); }
    if (k === 'pys') return pySpeak(b.dataset.i);
    if (k === 'pyg') return pyEar('g', +b.dataset.i);
    if (k === 'pyt') return pyEar('t');
    if (k === 'pya') return pyAns(+b.dataset.i);
    if (k === 'pyn') { if (!PR) return; if (PR.rec) { PR.rec = 0; PRN++; try { Speech.abort(); } catch (e) { } duckEnd(); } PR.i++; return PR.k === 's' ? pySpkQ() : pyEarQ(); }
    if (k === 'pyh' || k === 'pyhs') return PR && !PR.rec && pyHear(k === 'pyhs');
    if (k === 'pyx') return pyHear(0, b.dataset.hz);
    if (k === 'pyr') return pyRec();
    if (k === 'pyme') return PR && !PR.rec && pyMe();
    if (k === 'rv') { b.classList.add('on'); if (DLG) { F().vi = 1; } return; }
    if (k === 'dnx') return dlgNext();
    if (k === 'dch') return dlgChoice(+b.dataset.i);
    if (k === 'dbtn') { const v = DLG.btns[+b.dataset.i].v, r = DLG.res; DLG = null; renderDlg(); return r(v); }
    if (k === 'slot') { const f = F(), i = +b.dataset.i, again = f.sel === i; f.sel = i; bar(); const s = f.inv[i]; if (s) { if (again && IT[s.id].food) return askEat(); nameTag(s.id); } return; }
    if (k === 'book') return modalOpen || DLG ? null : book();
    if (k === 'dtv') return dtView();
    if (k === 'quest') { hMenu(0); el._qOpen = !el._qOpen; el.classList.toggle('qo', !!el._qOpen); hudS = ''; el.querySelector('.fw-q2')._s = ''; return; }
    if (k === 'mus') return volView();
    if (k === 'vol') return volSet(b.dataset.c, +b.dataset.i);
    if (k === 'cutskip') { CUT && cutEnd(); return; }
    if (k === 'xgift') return xgift();
    if (k === 'next') { const q = Q; Q = null; return q && q.done && q.done(q.res); }
    if (k === 'ans') return answer(+b.dataset.i);
    if (k === 'mans') return mans(+b.dataset.i);
    if (k === 'dans') return dans(+b.dataset.i);
    if (k === 'qans') {
      if (!Q || Q.answered) return; Q.answered = true; const i = +b.dataset.i, o = Q.os[i], bs = el.querySelectorAll('.fw-opt');
      Q.os.forEach((x, j) => { if (x.ok) bs[j].classList.add('ok'); }); if (!o.ok) bs[i].classList.add('no'); snd(o.ok ? 'ok' : 'no');
      el.querySelector('.fw-m .fw-fb').innerHTML = (o.ok ? '✅ Chính xác!' : '❌ Đáp án đúng là ô xanh') + `<button class="fw-btn" data-k="fin" data-i="${Q.ci}">Hoàn thành bài ▸</button>`; return;
    }
    if (k === 'fin') { Q = null; return finish(+b.dataset.i); }
    if (k === 'say') return Q && say(Q.w.hz);
    if (k === 'sayw') return say(b.dataset.hz);
    if (k === 'sayv') return say(b.dataset.hz, b.dataset.sp);
    if (k === 'nsr') { modal(''); return nsPlay(b.dataset.n, +b.dataset.i, 1); }
    if (k === 'lgo') { const c = curCh(); return c && listenGame(c); }
    if (k === 'says') return Q && Q.s && say(Q.s.hz);
    if (k === 'tnext') { const s = SC; return s && teach(s.ci, s.pi, s.wi + 1); }
    if (k === 'dnext') { const s = SC; Q = null; return s && dialogL(s.ci, s.li + 1); }
    if (k === 'les') { const ci = +b.dataset.i, a = b.dataset.a, f = F(); if (a === 'go') { f.st.seenIntro = 1; H.save(); } if (a === 'retry') return teach(ci, +b.dataset.p, 0); if (f.t >= 1260) return modal(''); return lesson(ci); }
    if (k === 'dpg') return diary(+b.dataset.i);
    if (k === 'buy') return buy(b.dataset.id, +b.dataset.n || 1);
    if (k === 'bun') return bun();
    if (k === 'flour') return flour();
    if (k === 'med') return med();
    if (k === 'smith') return smith();
    if (k === 'cook') return cook(+b.dataset.i);
    if (k === 'stk') return streakClaim();
    if (k === 'snap') return snap(); if (k === 'album') return albumView(); if (k === 'mydiary') return myDiary(); if (k === 'jnl') return jnlView(); if (k === 'jact') return jnlFeel(+b.dataset.i); if (k === 'jfeel') return jnlSave(+b.dataset.i); if (k === 'friends') return friendsView();
    if (k === 'stagev') return stageView();
    if (k === 'bdn') { const id = b.dataset.b; return srRun(2, '🏮 Ôn 2 từ rồi góp', () => donate(id)); }
    if (k === 'rqa') return rqAns(+b.dataset.i, b);
    if (k === 'srgo') return srGo();
    if (k === 'zx') return zClose();
    if (k === 'zgo' || k === 'zagain') return ZT && zScene();
    if (k === 'zfree') return ZT && zFree();
    if (k === 'zop') return zPick(+b.dataset.i);
    if (k === 'zmic') return zMic();
    if (k === 'zshow') { if (ZT) { ZT.show = true; zDrawT(); } return; }
    if (k === 'zdir') return zDirAns(b.dataset.i);
    if (k === 'zhint') { const h = ZT && ZT.hints && ZT.hints[+b.dataset.i]; return h && zSend(h[0], h); }
    if (k === 'zsend') { const i = el.querySelector('.tk-i'); return i && zSend(i.value); }
    if (k === 'zsay') { if (ZT) zMicOff(); return say(b.dataset.hz, b.dataset.sp || 'w'); }
    if (k === 'zkeep') { ZAMB[+b.dataset.i].forEach(l => zKeep(l, 'ea')); H.save(); modal(''); return toast('♡ Đã lưu vào Sổ câu giao tiếp (trong 📖)'); }
    if (k === 'zbook') return DLG || CUT ? null : zBook();
    if (k === 'zq') return zQuiz();
    if (k === 'zbk') return zBikeOff();
    if (k === 'ztaxi') return zTaxi();
    if (k === 'gdo') return gdGo();
    if (k === 'gdv') return gdView();
    if (k === 'gdf') return GC && gdBack();
    if (k === 'gdg') return gdGrade(+b.dataset.i);
    if (k === 'gdn') { modal(''); GC = null; return P.m === 'yuan' ? gdNext() : gdGo(); }
    if (k === 'gdx') { GC = GDN = null; return modal(''); }
    if (k === 'gdw') return gdOpen(b.dataset.hz);
    if (k === 'gdsl') return GC && saySlow(GC.hz);
    if (k === 'cin') return cin(+b.dataset.i);
    if (k === 'cout') return cout(+b.dataset.i);
    if (k === 'mbuy') return mbuy(b.dataset.id, +b.dataset.p);
    if (k === 'msell') return msell();
    if (k === 'sprb') return sprBuy();
    if (k === 'clock') { if (modalOpen || DLG) return; found(F().t >= 1080 || F().t < 360 ? '月' : '日'); return sayTime(); }
    if (k === 'movie') return movie();
    if (k === 'phone') return modalOpen || DLG || LOCK ? null : phoneView();
    if (k === 'call') return call(b.dataset.c);
    if (k === 'bus') return goTown();
    if (k === 'tbuy') return tbuy(b.dataset.id, +b.dataset.n || 1);
    if (k === 'home2') return backHome(b.dataset.v);
    if (k === 'acc') { const f = F(); f.req.acc = 1; f.req.d = f.day; H.save(); snd('ok'); say('接受'); see('接受', 'jiēshòu', 'nhận, chấp nhận'); return board(); }
    if (k === 'eat') return eat();
    if (k === 'sleep') return endDay(false);
    if (k === 'day') return newDay(F().t >= DAYEND);
    if (k === 'hunt') return (modalOpen && !b.closest('.fw-m')) || DLG ? null : huntView();
    if (k === 'huh') { const h = hunt(); if (h) { h.hint[b.dataset.hz] = 1; H.save(); } return huntView(); }
    if (k === 'tgo') return tRound();
    if (k === 'tsay') return TG && TG.set && say(TG.set[TG.a][0]);
    if (k === 'tans') return tAns(+b.dataset.i);
    if (k === 'tnx') { if (TG) TG.i++; return tRound(); }
    if (k === 'tagain') return TG && toneGame(TG.cr);
    if (k === 'tbye') return tBye();
    if (k === 'hb') return hbView();
    if (k === 'hbw') return wrStart();
    if (k === 'hbs') return sentStart();
    if (k === 'wran') return WR && WR.hw && WR.hw.animateCharacter({ onComplete: () => wrQuiz() });
    if (k === 'wrnx') return wrNext();
    if (k === 'spt') return spTap(+b.dataset.i);
    if (k === 'sps') return SP && say(SP.L[SP.i].hz);
    if (k === 'spnx') return spNext();
    if (k === 'picv') return pictoView();
    if (k === 'pic') return picCard(b.dataset.c);
    if (k === 'pcw') { const s2 = el.querySelector('#fwWs'); if (WR && WR.hw) return wrQuiz(); if (s2) s2.textContent = 'Đang tải nét chữ…'; return; }
    if (k === 'rotok') { el.querySelector('.fw-rot').hidden = true; el._rotOk = 1; return; }
  }
  function bind() {
    el.addEventListener('click', onClick); el.addEventListener('pointerdown', unlockAudio, { passive: true });
    const joyEl = el.querySelector('.fw-joy');
    cv.addEventListener('pointerdown', e => { if (e.button > 0) return; unlockAudio(); if (el._mOpen) return hMenu(0); qFold(); // chạm bản đồ: đóng ☰ (không đi), gập bảng nhiệm vụ rồi đi như thường
      if (DLG) { const L = DLG.lines[DLG.i]; if (!L.ch && !(DLG.i === DLG.lines.length - 1 && DLG.btns.length)) dlgNext(); return; }
      if (modalOpen) return; JOY.on = true; JOY.id = e.pointerId; JOY.ox = e.clientX; JOY.oy = e.clientY; JOY.dx = JOY.dy = 0; JOY.moved = false; JOY.ms = e.pointerType === 'mouse'; JOY.cx = e.clientX; JOY.cy = e.clientY; JOY.t0 = performance.now(); JOY.far = false; try { cv.setPointerCapture(e.pointerId); } catch (x) { }
    });
    cv.addEventListener('pointermove', e => { if (!JOY.on || e.pointerId !== JOY.id) return; if (JOY.ms) { JOY.cx = e.clientX; JOY.cy = e.clientY; if (Math.hypot(JOY.cx - JOY.ox, JOY.cy - JOY.oy) > 14) JOY.moved = JOY.far = true; return; } JOY.dx = e.clientX - JOY.ox; JOY.dy = e.clientY - JOY.oy; if (!JOY.moved && Math.hypot(JOY.dx, JOY.dy) > 14) { JOY.moved = true; joyEl.hidden = false; joyEl.style.left = JOY.ox + 'px'; joyEl.style.top = JOY.oy + 'px'; } if (JOY.moved) { const L = Math.hypot(JOY.dx, JOY.dy), c = Math.min(1, 34 / L); joyEl.firstChild.style.transform = `translate(${JOY.dx * c}px,${JOY.dy * c}px)`; } });
    const end = e => { if (e.pointerId !== JOY.id || !JOY.on) return; const was = JOY.moved && !(JOY.ms && !JOY.far && performance.now() - JOY.t0 < 450); JOY.on = false; JOY.dx = JOY.dy = 0; joyEl.hidden = true; if (!was && e.type === 'pointerup') { const [tx, ty] = screenTile(e.clientX, e.clientY); tapTile(tx, ty); } };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    bindPC();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => { if (document.hidden) { musicStop(); ambOff(); try { H.save(); } catch (e) { } } });
  }
  async function open() {
    H = window.HOCX; if (!H) return; css();
    const go = document.getElementById('gGo'); if (go) { go.disabled = true; go.textContent = 'Đang tải hình… 0%'; }
    await load(p => { if (go) go.textContent = 'Đang tải hình… ' + Math.round(p * 100) + '%'; });
    if (!MAPS.out) { MAPS.out = buildOut(); MAPS.home = buildHome(); MAPS.shan = buildShan(); MAPS.dong = buildDong(); MAPS.yuan = buildYuan(); MAPS.zhen = buildZhen(); initNpc(); initCre(); }
    const f = F();
    if (!f.obj) { f.obj = {}; genDebris(f, 85, true); spawnForage(f); newReq(f); f.mail = { d: f.day, read: false }; H.save(); }
    el = document.getElementById('farm');
    if (!el) {
      el = document.createElement('div'); el.id = 'farm';
      el.innerHTML = `<canvas></canvas><div class="fw-tl"><button class="fw-q2" data-k="quest">📜 <span></span></button><button class="fw-dt" data-k="dtv" hidden></button><button class="fw-wkb" data-k="wkv" hidden></button></div>
        <div class="fw-tr"><div class="fw-btns"><div class="fw-clock" data-k="clock" aria-label="Giờ, tiền, thể lực"></div><button class="fw-x fw-fs" data-k="fsv" aria-label="Học nhanh">⚡</button><button class="fw-x fw-mb" data-k="hmenu" aria-label="Mở bảng nút" aria-expanded="false">☰</button></div><div class="fw-menu" hidden><div class="mh"></div><div class="mg">${HMENU.map(m => `<button class="fw-mi${m[1]}" data-k="${m[0]}"${m[1] && m[1] !== ' fw-pc' ? ' hidden' : ''}>${HKEY[m[0]] ? `<kbd>${HKEY[m[0]]}</kbd>` : ''}<i>${m[2]}</i><b>${m[5]}</b><span><span class="zh">${m[3]}</span> <span class="py">${m[4]}</span></span>${m[0] === 'hunt' ? '<small></small>' : ''}</button>`).join('')}</div><div class="fw-pcs"><span>Bản đồ <button data-k="pcz" data-d="-1" aria-label="Thu nhỏ bản đồ">−</button><button data-k="pcz" data-d="1" aria-label="Phóng to bản đồ">+</button></span><span>Chữ và nút <button data-k="pcu" data-d="-1" aria-label="Chữ nhỏ hơn">−</button><button data-k="pcu" data-d="1" aria-label="Chữ to hơn">+</button></span></div></div></div>
        <div class="fw-name"></div><div class="fw-bar"></div><div class="fw-joy" hidden><i></i></div>
        <div class="fw-sit" hidden><div class="cl-poem" hidden></div><div class="cl-sub"></div><div class="cl-ctl"></div></div><button class="fw-bike" data-k="zbk" hidden>🚲 还车 huán chē · Trả xe</button><div class="fw-talk" hidden></div><div class="fw-toast"></div><div class="fw-tip" hidden></div><div class="fw-dlg" hidden></div><div class="fw-m" hidden></div><div class="fw-away" hidden><b>⏸ Tạm dừng</b>Bấm vào game để chơi tiếp</div>
        <div class="fw-rot" hidden><div class="ph">📱</div><b>Xoay ngang điện thoại để chơi</b><button class="fw-btn alt" style="width:auto" data-k="rotok">Vẫn chơi màn dọc</button></div>`;
      document.body.appendChild(el); cv = el.querySelector('canvas'); g = cv.getContext('2d'); bind(); pyWatch(el);
    }
    el.hidden = false; document.body.style.overflow = 'hidden';
    window.FARM_ACT = f.at || Date.now(); ACTT = performance.now(); try { window.focus(); } catch (e) { }
    window.FARM_ON = 1; // từ đây mỗi lần lưu là tiến độ game mới nhất
    try { if (matchMedia('(pointer:coarse)').matches && el.requestFullscreen) el.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { })).catch(() => { }); } catch (e) { }
    P.m = f.pos.m || 'out'; P.x = f.pos.x; P.y = f.pos.y; if (!MAPS[P.m] || !walk(M(), Math.floor(P.x), Math.floor(P.y - .1), true)) { P.m = 'out'; P.x = 8.5; P.y = 7.7; }
    resize(); bar(); hudS = '';
    volIcon();
    cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(render);
    voiceInit(); clearInterval(open._np); open._np = setInterval(nearPrefetch, 1500); if (f._ending && f.q.arrived) setTimeout(() => { const g = F(); if (g._ending && !modalOpen && !DLG) newDay(false); }, 1200); /* thoát game giữa màn hết ngày -> cờ _ending kẹt, giờ đứng im (21/12) */
    if (!f.cutSeen) playCut();
    else if (!f.q.arrived) arrival();
    else if (!f.q.upd4) { f.q.upd4 = 1; FADE = 1; setTimeout(() => toast('⛰️ Mới: lối xuống 后山 núi sau làng ở phía nam quảng trường (cạnh biển chỉ đường) · thác nước, câu 金鱼, miếu rút quẻ, hang đá có 💎 水晶', 8000), 1200); }
    else if (!f.q.upd5) { f.q.upd5 = 1; FADE = 1; setTimeout(() => toast('🆕 Mới: 🔍 phiếu 找一找 (☰ góc trên) · 🐦 bấm chim sẻ đoán thanh điệu · 🖍️ bảng đen cạnh trường: tập viết, ghép câu · 🐴🐮 đồng cỏ phía nam · 🐶 chó 旺财 · bấm hoa, cỏ, đèn, cây, bàn ghế để nghe tên', 9000), 1200); }
    else { FADE = 1; const nw = PC && !pcS().hi; if (nw) { pcS().hi = 1; pcSave(); } setTimeout(() => toast(!PC ? 'Bấm để đi & làm việc · kéo để đi bằng cần điều khiển · bấm chữ Hán để xem nghĩa' : 'WASD để đi · E để nói chuyện, làm việc · Esc mở ☰ · H xem mọi phím', nw ? 9000 : 4000), 500); }
  }
  function close() {
    hMenu(0); qFold(); zClose(); wkStop(); FS = null; if (BIKE) { BIKE = 0; } calmOff(1); Q = null; SC = null; cancelAnimationFrame(raf); raf = 0; musicStop(); ambOff(); if (CUT) { CUT.d.remove(); CUT = null; } modal(''); DLG = null; if (el) renderDlg(); LOCK = 0; try { H && H.save(); } catch (e) { }
    try { window.stopSay && stopSay(); } catch (e) { } try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { }
    if (el) el.hidden = true; document.body.style.overflow = ''; start();
  }
  function start() { // trang học chỉ còn game
    H = window.HOCX; if (!H) return; css();
    if (H.S.classic) { document.body.classList.remove('gameonly'); const s = document.getElementById('gStart'); if (s) s.remove(); card(); return; }
    document.body.classList.add('gameonly');
    let s = document.getElementById('gStart'); if (!s) { s = document.createElement('div'); s.id = 'gStart'; document.body.appendChild(s); }
    const f = F(), se = season(), begun = f.q.arrived;
    const pz = () => { s.classList.toggle('pc', isPC()); s.style.setProperty('--uis', pcScale()); }; s.classList.toggle('xmas', XMAS); pz(); if (!s._pz) { s._pz = 1; window.addEventListener('resize', pz); }
    s.innerHTML = (XMAS ? '<div class="snow">' + Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-duration:${6 + (i * 7) % 9}s;animation-delay:-${(i * 13) % 10}s;width:${3 + i % 4}px;height:${3 + i % 4}px"></i>`).join('') + '</div>' : '') + `<div class="box">${XMAS ? '<p style="margin:0 0 4px;color:#b3261e;font-weight:800">🎄 圣诞快乐 · Giáng sinh ở Thanh Sơn ❄️</p>' : ''}<div class="zh">青山村</div><p style="margin:0">Qīngshān cūn · làng Thanh Sơn</p><h1>Hành trình Thanh Sơn</h1>
      <div class="cast">${['wang', 'liu', 'li', 'chen', 'mei', 'pang'].map(k => `<img src="${BASE}f/${k}.png" alt="">`).join('')}</div>
      <p>${begun ? `Mùa ${SEASONS[se.i][1]} · ngày ${se.n} · 💰 ${f.gold}元 · 📖 ${Object.keys(f.seen).length} từ · bài học ${Math.min(f.st.ch, CH.length)}/${CH.length}` : 'Bà ngoại để lại cho bạn một căn nhà, mảnh ruộng ở ngôi làng giữa núi bên Trung Quốc… và cuốn nhật ký viết toàn chữ Hán. Trồng rau, làm quen dân làng, học tiếng Trung để đọc được nhật ký của bà.'}</p>
      <div class="gos"><button class="go" id="gGo">${begun ? '▶ Chơi tiếp' : '▶ Bắt đầu'}</button>${begun ? `<button class="go f" id="gFast">⚡ Học nhanh ${fsS().m} phút</button>` : ''}</div><p style="font-size:${isPC() ? 13 : 12}px">${isPC() ? '<kbd>WASD</kbd> đi · <kbd>E</kbd> nói chuyện, làm việc · <kbd>Esc</kbd> mở menu · hoặc chỉ dùng chuột' : 'Chơi màn hình ngang · bật tiếng'}</p><button class="old" id="gOld">Mở phần học cũ</button><div class="cr">Hình & nhạc: Ninja Adventure (CC0) · Pixel-boy & AAA</div></div>`;
    pyDom(s);
    const gw = async b => { b.disabled = true; if (window.HOC_SYNC) { b.textContent = 'Đang lấy tiến độ…'; await Promise.race([window.HOC_SYNC, new Promise(r => setTimeout(r, 4000))]); } }; // chờ tiến độ từ máy khác về trước khi vào
    s.querySelector('#gGo').onclick = async e => { unlockAudio(); await gw(e.currentTarget || e.target); open(); };
    if (begun) s.querySelector('#gFast').onclick = async e => { unlockAudio(); await gw(e.currentTarget || e.target); await open(); setTimeout(() => { if (!DLG && !CUT && !LOCK) fsView(); }, 700); };
    if (isPC()) s.querySelector('#gGo').focus({ preventScroll: true }); // Enter là vào chơi
    s.querySelector('#gOld').onclick = () => { H.S.classic = 1; H.save(); start(); };
    load();
  }
  function card() { // chỉ hiện khi đang ở phần học cũ
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home || !H.S.classic) { const b = document.getElementById('farmCard'); if (b && H && !H.S.classic) b.remove(); return; } css();
    let box = document.getElementById('farmCard'); if (!box) { box = document.createElement('div'); box.id = 'farmCard'; box.className = 'card fmc'; home.insertBefore(box, home.firstChild); }
    box.innerHTML = `<div class="fmc-top"><div class="fmc-ic">🌾</div><div><h2>Hành trình Thanh Sơn</h2><p class="st">Game học tiếng Trung · ngày ${F().day}</p></div></div><button class="fmc-go" id="fmGo">▶ Quay lại chơi game</button>`;
    document.getElementById('fmGo').onclick = () => { H.S.classic = 0; H.save(); start(); };
  }
  return {
    open, close, card, start, _q: () => Q, _f: () => F(), _p: P, _dlg: () => DLG, _tap: (x, y) => tapTile(x, y), _npc: NPC, _lock: () => LOCK, _juice: () => ({ smoke: SMOKE.length, s0: SMOKE[0], bubs: BUBS.length, birds: BIRDS.length, steps: STEPS.length, cam: [camX, camY] }), _maps: MAPS, _fish: () => FISH, _sc: () => SCs(), _aud: () => ({ buf: Object.keys(BUF).length, ac: AC && AC.state, idx: VB.idx && Object.keys(VB.idx.k).length, bins: Object.keys(VB.bins), dec: VB.dec.size, lat: VB.lat }), _wx: d => wxOf(d), _fwk: () => FWK.length, _cropB: k => { CROPB[k] = performance.now(); }, _lite: v => { if (v != null) LITE = v; return LITE; }, _amb: () => { if (!ASND) return null; if (!ASND.an) { ASND.an = ASND.c.createAnalyser(); ASND.an.fftSize = 2048; ASND.out.connect(ASND.an); } const b = new Float32Array(2048); ASND.an.getFloatTimeDomainData(b); let q = 0; b.forEach(x => q += x * x); return { st: ASND.c.state, mo: ASND.mo, lv: ASND.lv, rms: Math.sqrt(q / b.length) }; }, _mus: () => ({ k: musK, on: !!MUS || !!(GZ && GZ.on), v: MUS ? MUS.g.gain.value : GZ && GZ.v }), _mix: () => ({ AC, BUS, say, snd, music, volSet, vol, busy: () => !!VSRC, step: () => stepNoise(AC.currentTime + .01, .06, 'bandpass', 1000, .8, .55), py: { pairRef, f0Track, sylCut, sylPts, toneJudge, pyTones, PYG, PYT, PYS, TONES, pyMenu, pySpeak, pyEar, pyJudged, pyAns, pr: () => PR, voNorm }, slow: (b, r) => voSlow(AC, b, r), vBuf }), _talk: k => talk(k),
    _next: () => dlgNext(), _ch: i => dlgChoice(i), _plan: (x, y) => { const p = plan(x, y); return p && (p.walk ? 'walk' : 'act'); }, _skip: () => { if (CUT) cutEnd(); }, _cre: CRE, _feed: i => feedHen(i), _cookV: () => cookView(), _cook: i => cook(i), _phone: () => phoneView(), _call: k => call(k), _bus: () => busView(), _town: () => goTown(), _home2: v => backHome(v), _day: () => newDay(false), _fin: t => finishCh(t), _add: (id, n) => add(id, n), _st: k => storyTalk(k), _catTap: () => catTap(CRE.find(c => c.t === 'cat')), _catLost: () => catLost(), _clock: () => sayTime(), _tz: t => timeZh(t), _movie: () => movie(), _shelf: () => shelf(), _int: (a) => interact({ a }, 0, 0), _stk: () => streakView(), _stkC: () => streakClaim(), _fv: () => friendsView(), _pyx: PYX, _z: { ped: ZPED, car: () => ZCAR, sc: ZSC, amb: ZAMB, hi: ZHI, ask: ZASK, dirs: ZDIR, askr: ZASKR, huh: ZHUH, misc: ZMISC, npc: ZNPC, b: ZB, spot: ZSPOT, t: () => ZT, menu: zMenu, scene: zScene, pick: zPick, close: zClose, free: zFree, send: zSend, heard: zHeard, tap: zTap, askset: zAskSet, chat: () => ZCH, door: zDoor, bike: zBike, isbike: () => BIKE, book: zBook, quiz: zQuiz, st: zS, light: zLight, clk: v => { ZCLK = v; }, init: zInit, cars: zCars, chatw: () => { ZCW = 0; } }, _zGo: () => { P.m = 'zhen'; P.x = 24.5; P.y = 24.6; zInit(); }, _zM: () => { zInit(); zMenu(ZPED[0]); }, _zS: () => { zInit(); zMenu(ZPED[2]); zScene(); }, _zF: () => { zInit(); zMenu(ZPED[1]); zFree(); }, _zA: () => { zInit(); const p = ZPED.find(p => !p.npc); p.ask = ZASK[0]; zTalkAsk(p); }, _zB: () => { ZSC[0].L.filter(l => l[0] === 'c').forEach(l => zKeep(l[2][0], 'fan')); zBook(); }, _zL: () => { zInit(); zEaves({ n: 0, a: ZPED[0], b: ZPED[1] }); }, _sr: { add: srAdd, grade: srGrade, due: srDue, pick: srPick, run: srRun, go: srGo, V: srV, rv: RV, dt: DT, prog: dProg, sig: stSig, obj: objectives, tick: rvTick }, _fs: { view: fsView, go: fsGo, run: fsRun, plan: fsPlan, steps: fsSteps, st: () => FS, next: fsNext, ans: fsAns, tap: fsTap, give: fsGive, show: fsShow, mic: fsMic, end: fsEnd, quit: fsQuit, syl: pySyl, tone: toneSet, bank: sBank, sent: sentWith, free: fsFree, fore: fsFore, all: fsAll, next1: srNext, hv: hvView, hvs: hvSteps, wk: wkGo, wkv: wkView, wks: () => WK, wkl: wkList, stop: wkStop, vi: viList, vs: viSay, vEnt, ask, ty: askTy }, _srgo: () => srGo(), _gdV: () => gdView(), _gdF: () => { const z = gdList()[0]; srV()[z].n = H.today; srV()[z].b = 0; gdOpen(z); }, _gdB: () => { const f = F(), z = gdList()[1] || gdList()[0]; f.mem = f.mem || {}; f.mem[z] = f.mem[z] || ['out', 53, 23, 1150, 'rain', 3, 'chen']; srV()[z].n = H.today; gdOpen(z); gdBack(); }, _gd: { list: gdList, open: gdOpen, back: gdBack, grade: gdGrade, next: gdNext, go: gdGo, due: gdDue, st: gdSt, ses: () => GSES, cur: () => GC, mem: memAdd, cap: memCap, place: memPlace, post: drawPost, rate: srRate, intro: gdIntro, warp }, _brd: () => { newReq(F()); board(); }, _brd2: () => { newReq(F()); F().req.acc = 1; board(); }, _dtv: () => dtView(), _calm: () => { calmOn(); if (SIT) { SIT.nx = .01; } return !!SIT; }, _sit: () => SIT, _calmOff: () => calmOff(1), _poemOn: id => { calmOn(); poemOn(POEM.find(p => p.id === id)); }, _poV: () => { const f = F(); f.po = f.po || {}; ['shancun', 'jingye'].forEach(k => f.po[k] = 1); poView(); }, _poC: () => { const f = F(); f.po = f.po || {}; f.po.shancun = 1; poCard('shancun'); }, _poems: () => POEM, _chill: () => CHILL, _scene: c => sceneOk(c), _gz: () => GZ && { on: GZ.on, bar: GZ.bar, v: GZ.v, mood: gzMood() }, _pyM: () => pyMenu(), _pyG: () => { pyEar('g'); pyAns(1 - PR.a); }, _pyT: () => { pyEar('t'); pyAns((PR.a + 1) % PR.o.length); }, _pyD: () => { pySpeak('duo'); pyShow(58, '<span class="b">Chữ 1' + tSvg(3) + '<small>như thanh 2</small></span><span class="y">Chữ 2' + tSvg(2) + '<small>đúng thanh</small></span>', ['Chữ 1 cần ' + TNAME[4] + ', nghe như ' + TNAME[2] + '. ' + TFIX[4]]); }, _pyS: () => { pySpeak('sent'); pyShow(80, '', ['Nhịp và ngữ điệu gần giống mẫu.']); }, _pyO: () => pySpeak('mono'), _sv: () => stageView(), _don: b => donate(b), _chest: () => chestView(), _cin: i => cin(i), _mk: () => market(), _fest: () => festival(), _sprW: () => sprWater(F()), _stw: () => { STKW = 0; }, _warp: (to, x, y) => warp({ to, tx: x, ty: y }), _mres: id => mres(MAPS[id]), _maps: MAPS, _qian: () => qian(), _ins: ch => insTap(ch),
    _pc: () => ({ PC, UIS, Z, INM, KT: KT && { tx: KT.tx, ty: KT.ty, hot: KT.hot, nm: KT.nm }, HOV: HOV.v, AWAY, keys: Object.keys(keys).filter(k => keys[k]).join(''), set: pcS(), sel: F().sel, menu: !!el._mOpen, modal: modalOpen }), _keysV: () => keysView(), _hunt: () => hunt(), _found: hz => found(hz), _hv: () => huntView(), _tg: () => toneGame(CRE.find(c => c.t === 'sp' && c.m === 'out')), _tgs: () => TG, _tans: i => tAns(i), _hb: () => hbView(), _wr: () => wrStart(), _wrs: () => WR, _sent: () => sentStart(), _sp: () => SP, _spt: i => spTap(i), _pic: () => pictoView(), _picc: c => picCard(c), _cre2: t => CRE.find(c => c.t === t), _creTap: t => creTap(CRE.find(c => c.t === t)), _spl: () => SPL, _lbl: k => label(k), _tree: (x, y) => treeTap(M().int[K(x, y)] || {}, x, y), _pyAudit: r => pyAudit(r), _ns: k => npcStory(k), _nsR: (k, t) => nsReady(k, t), _nsP: (k, i) => nsPlay(k, i, 1), _nsv: () => nsView(), _today: () => todayHTML() + tmrHTML(), _end: p => endDay(!!p), _cut: () => playCut(), _pyRoot: (q, r) => pyMiss(document.querySelector(q), 1, r).map(x => { const S = x.S; let i = S.nodes.length - 1; while (i > 0 && S.starts[i] > x.s) i--; const e = S.nodes[i].parentElement; return [x.hz, e.checkVisibility ? e.checkVisibility() : !!e.offsetParent, (e.closest('[id]') || {}).id || '', String(e.className || e.tagName)]; }), _pyOff: v => { PYOFF = v ? 1 : 0; }, _PYX: t => PYX(t), _pyStr: t => pyStr(t), _modal: h => modal(h), _floats: () => FLOATS.map(f => f.t + ' | ' + (f.s || ''))
  };
})();
