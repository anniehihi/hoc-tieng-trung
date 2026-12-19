/* 19/12 sếp: "phải làm giống mô típ Stardew Valley, vừa chơi game vừa học".
   v4 "Nông trại Thanh Sơn" (青山村): vòng chơi kiểu nông trại nhìn từ trên xuống (thiết kế, hình, bản đồ, nhân vật riêng):
   đồng hồ trong game + ngủ sang ngày mới, thể lực 体力, thanh công cụ (锄头 水壶 镰刀 斧头 镐), dọn cỏ/đá/cành,
   cuốc → gieo → tưới mỗi ngày → cây lớn → thu hoạch → thùng bán 📦 (bán lúc ngủ), hạt giống theo mùa ở tiệm 商店,
   hái lượm, dân làng (nói chuyện mỗi ngày, tặng quà, ❤️), bảng việc 公告栏, hòm thư.
   Tiếng Trung nằm trong lúc chơi: mọi đồ vật/công cụ có tên chữ Hán + pinyin + đọc to; dân làng nói câu trong giáo trình
   (chạm để xem nghĩa); việc làng viết bằng tiếng Trung; bài học Hán ngữ (15 bài) là nhiệm vụ ❗ của dân làng; 📖 sổ từ.
   Bản trước: scratchpad farm_v1_menu.js, farm_v2_world.js, farm_v3_story.js. */
window.Farm = (function () {
  let H = null, el = null, cv = null, g = null, Q = null, raf = 0, last = 0, bg = null, SC = null;
  const TS = 16, MW = 58, MH = 30, XP_CAP = 40, PART = 8, DAY0 = 360, DAYEND = 1560, EN_MAX = 120, CAN_MAX = 40, SEC10 = 6;
  const SEASONS = [['春', 'Xuân', 'chūn'], ['夏', 'Hạ', 'xià'], ['秋', 'Thu', 'qiū'], ['冬', 'Đông', 'dōng']];
  const WD = [['一', 'Thứ hai'], ['二', 'Thứ ba'], ['三', 'Thứ tư'], ['四', 'Thứ năm'], ['五', 'Thứ sáu'], ['六', 'Thứ bảy'], ['日', 'Chủ nhật']];
  const XMAS = (() => { const d = new Date(), m = d.getMonth(); return m === 11 || (m === 0 && d.getDate() <= 6); })(), XYEAR = (() => { const d = new Date(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); })();
  const XDAY = (() => { const d = new Date(); return d.getMonth() === 11 && (d.getDate() === 24 || d.getDate() === 25); })();
  const WIN = [], LAN = [], EAVE = [], CHIM = [], FX = [], CRE = [], SNOWF = [];
  let CUT = null, ARR = null, BUS = null, FADE = 0, smokeT = 0, stepT = 0;
  const NUM = [['零', 'líng'], ['一', 'yī'], ['两', 'liǎng'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ']];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const hn = s => { let x = 0; for (const c of String(s)) x = (x * 31 + c.charCodeAt(0)) >>> 0; return x; };
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const K = (x, y) => x + ',' + y;
  const sfx = k => { try { H.sfx(k); } catch (e) { } };
  const say = t => { try { H.say(t); } catch (e) { } };
  const toast = t => { const b = el && el.querySelector('.fw-toast'); if (!b) return; b.innerHTML = t; b.classList.add('on'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.remove('on'), 2800); };

  /* ---------- đồ vật ---------- */
  const IT = {};
  const def = (id, hz, py, vi, o) => (IT[id] = Object.assign({ id, hz, py, vi }, o || {}));
  def('chutou', '锄头', 'chútou', 'cái cuốc', { tool: 1, verb: 'cuốc đất' });
  def('shuihu', '水壶', 'shuǐhú', 'bình tưới', { tool: 1, verb: 'tưới' });
  def('liandao', '镰刀', 'liándāo', 'cái liềm', { tool: 1, verb: 'cắt cỏ' });
  def('futou', '斧头', 'fǔtou', 'cái rìu', { tool: 1, verb: 'chặt cành' });
  def('gao', '镐', 'gǎo', 'cuốc chim', { tool: 1, verb: 'đập đá' });
  def('mutou', '木头', 'mùtou', 'gỗ', { sell: 2, shape: 'wood' });
  def('shitou', '石头', 'shítou', 'đá', { sell: 2, shape: 'stone' });
  def('cao', '草', 'cǎo', 'cỏ', { sell: 1, shape: 'grass' });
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
  def('pingguo', '苹果', 'píngguǒ', 'quả táo', { sell: 40, food: 30, shape: 'round', col: '#d62828' });
  def('tang', '糖', 'táng', 'kẹo', { sell: 20, food: 15, shape: 'candy', col: '#e53935' });
  const BAD = ['shitou', 'cao', 'mutou'];
  const XLINES = [['圣诞节快到了！', 'Shèngdànjié kuài dào le', 'Sắp tới Giáng sinh rồi!'], ['你喜欢下雪吗？', 'nǐ xǐhuan xià xuě ma', 'Cháu có thích tuyết rơi không?'], ['外面很冷。', 'wàimiàn hěn lěng', 'Bên ngoài lạnh lắm.'],
    ['你看，那是圣诞树！', 'nǐ kàn, nà shì Shèngdànshù', 'Nhìn kìa, đó là cây thông Noel!'], ['圣诞老人会来吗？', 'Shèngdàn lǎorén huì lái ma', 'Ông già Noel có tới không nhỉ?'], ['我们一起堆雪人吧！', 'wǒmen yìqǐ duī xuěrén ba', 'Mình cùng đắp người tuyết đi!']];
  const XWORDS = [['圣诞节', 'Shèngdànjié', 'lễ Giáng sinh'], ['圣诞快乐', 'Shèngdàn kuàilè', 'Giáng sinh vui vẻ'], ['圣诞树', 'Shèngdànshù', 'cây thông Noel'], ['圣诞老人', 'Shèngdàn lǎorén', 'ông già Noel'],
    ['礼物', 'lǐwù', 'quà'], ['雪', 'xuě', 'tuyết'], ['下雪', 'xià xuě', 'tuyết rơi'], ['雪人', 'xuěrén', 'người tuyết'], ['平安夜', "Píng'ānyè", 'đêm Giáng sinh 24/12'], ['平安果', "píng'ānguǒ", 'quả bình an (táo tặng đêm 24/12)'], ['新年快乐', 'xīnnián kuàilè', 'chúc mừng năm mới']];

  /* ---------- dân làng & bài học ---------- */
  const NPCS = {
    wang: { n: '王大爷', py: 'Wáng dàye', vi: 'Ông Vương · trưởng thôn', x: 25.5, y: 8.6, hair: '#e6e6e6', shirt: '#3b5b92', pants: '#3a3a3a' },
    liu: { n: '刘奶奶', py: 'Liú nǎinai', vi: 'Bà Lưu · tiệm hạt giống', x: 31.5, y: 8.6, hair: '#d9d9d9', shirt: '#8e44ad', pants: '#5d4037' },
    you: { n: '小邮', py: 'Xiǎo Yóu', vi: 'Tiểu Bưu · đưa thư', x: 37.5, y: 8.6, hair: '#3b2a1a', shirt: '#2f80ed', pants: '#1f3b63', walk: [[37.5, 8.6], [40.5, 8.6]] },
    li: { n: '李老师', py: 'Lǐ lǎoshī', vi: 'Cô Lý · giáo viên', x: 44.5, y: 8.6, hair: '#1d1d1d', shirt: '#e07a5f', pants: '#3d405b' },
    xz: { n: '赵校长', py: 'Zhào xiàozhǎng', vi: 'Thầy Triệu · hiệu trưởng', x: 46.5, y: 8.8, hair: '#5a5a5a', shirt: '#264653', pants: '#1d3557' },
    chen: { n: '陈叔', py: 'Chén shū', vi: 'Chú Trần · quán trà', x: 25.5, y: 13.6, hair: '#2b2b2b', shirt: '#2a9d8f', pants: '#264653' },
    pang: { n: '胖婶', py: 'Pàng shěn', vi: 'Thím Bàn · bánh bao', x: 31.5, y: 13.6, hair: '#3b2a1a', shirt: '#f4a261', pants: '#6d4c41' },
    zhao: { n: '赵大叔', py: 'Zhào dàshū', vi: 'Chú Triệu · hoa quả', x: 37.5, y: 13.6, hair: '#2b2b2b', shirt: '#55a630', pants: '#3e2723' },
    sun: { n: '孙小姐', py: 'Sūn xiǎojiě', vi: 'Cô Tôn · ngân hàng', x: 43.5, y: 13.6, hair: '#4a2c17', shirt: '#c1121f', pants: '#2b2d42' },
    zhou: { n: '周大夫', py: 'Zhōu dàifu', vi: 'Thầy Chu · tiệm thuốc', x: 49.5, y: 13.6, hair: '#9e9e9e', shirt: '#f1faee', pants: '#457b9d' },
    mei: { n: '小美', py: 'Xiǎo Měi', vi: 'Tiểu Mỹ · cô gái trong làng', x: 49.5, y: 8.8, hair: '#2b1a10', shirt: '#ff6b9a', pants: '#3d405b', walk: [[49.5, 8.8], [47.5, 11.6], [51.5, 11.6]] }
  };
  const LOVE = { wang: 'nangua', liu: 'caomei', you: 'yumi', li: 'xigua', xz: 'hongshu', chen: 'songguo', pang: 'baicai', zhao: 'xihongshi', sun: 'tudou', zhou: 'mogu', mei: 'yehua' };
  const CH = [
    { u: 'n1', who: 'wang', t: 'Những câu chào đầu tiên', intro: 'Ông Vương thấy bạn chỉ biết mỗi câu 你好. Ông kéo ghế ra hiên, chỉ từng chữ đơn giản nhất cho bạn đọc theo.', outro: 'Ông Vương gật gù: "Cháu học nhanh lắm! Chăm ruộng cho tốt nhé."' },
    { u: 'n2', who: 'liu', t: 'Tiệm hạt giống của bà Lưu', intro: 'Bà Lưu tò mò về người lạ. Bà muốn hỏi về gia đình bạn, bố mẹ, anh chị em… và xem học tiếng Trung có khó không.', outro: 'Bà Lưu cười híp mắt: "Lần sau mua hạt, bà chọn hạt tốt nhất cho!"' },
    { u: 'n3', who: 'you', t: 'Lá thư gửi về nhà', intro: 'Bạn muốn gửi thư về Việt Nam báo bình an. Tiểu Bưu sẽ chỉ bạn cách nói gửi thư, rút tiền, và hẹn gặp lại.', outro: 'Tiểu Bưu hứa ngày nào cũng ghé hòm thư làng.' },
    { u: 'n4', who: 'li', t: 'Trường làng', intro: 'Cô Lý dạy ở trường làng. Cô hỏi bạn hôm nay thứ mấy, đi đâu, và dạy bạn cách xin lỗi lịch sự.', outro: 'Cô Lý mời bạn ghé lớp bất cứ lúc nào.' },
    { u: 'n5', who: 'chen', t: 'Chén trà đầu tiên', intro: 'Chú Trần mời bạn vào quán trà. Muốn làm khách cho lịch sự thì phải biết mời ngồi, cảm ơn, không có gì…', outro: 'Chú Trần rót thêm một chén: "Lần sau tự gọi trà nhé!"' },
    { u: 'n6', who: 'mei', t: 'Người bạn mới', intro: 'Tiểu Mỹ hay đi dạo ở cuối làng. Cô ấy hỏi tên bạn, bạn là người nước nào, học gì…', outro: 'Tiểu Mỹ: "Chúng ta là bạn rồi nhé!"' },
    { u: 'n7', who: 'pang', t: 'Mùi bánh bao buổi sáng', intro: 'Mùi bánh bao thơm lừng từ quầy của thím Bàn. Bụng đói rồi, phải biết gọi món mới được ăn!', outro: 'Thím Bàn dúi thêm cho bạn bánh bao nóng.' },
    { u: 'n8', who: 'zhao', t: 'Mặc cả ở sạp hoa quả', intro: 'Chú Triệu bán táo, quýt. Bạn cần hỏi giá bao nhiêu một cân, mua mấy cân, trả tiền và nhận tiền thối.', outro: 'Chú Triệu: "Mua hàng như người bản xứ rồi đấy!"' },
    { u: 'n9', who: 'sun', t: 'Đổi tiền ở ngân hàng', intro: 'Cô Tôn ở ngân hàng giúp bạn đổi tiền, nhưng phải nói đúng số tiền.', outro: 'Bạn đổi tiền thành công.' },
    { u: 'n10', who: 'wang', t: 'Địa chỉ và số điện thoại', intro: 'Ông Vương muốn làm sổ tạm trú cho bạn: bạn ở đâu, nhà số mấy, số điện thoại là gì?', outro: 'Ông Vương ghi tên bạn vào sổ làng. Bạn chính thức là người Thanh Sơn!' },
    { u: 'n11', who: 'xz', t: 'Ra mắt cả trường', intro: 'Thầy hiệu trưởng muốn giới thiệu bạn với học sinh trong trường. Bạn phải tự giới thiệu mình và mọi người.', outro: 'Cả lớp vỗ tay chào đón bạn.' },
    { u: 'n12', who: 'li', t: 'Học ở đâu, học thế nào', intro: 'Cô Lý hỏi bạn học tiếng Trung thế nào: nghe, nói, đọc, viết cái nào dễ, cái nào khó?', outro: 'Cô Lý: "Tiến bộ nhanh lắm!"' },
    { u: 'n13', who: 'zhou', t: 'Tiệm thuốc bắc', intro: 'Bạn bị cảm mưa. Thầy Chu ở tiệm thuốc hỏi bạn có gì trong túi, cần thuốc bắc hay thuốc tây.', outro: 'Uống thuốc của thầy Chu, sáng hôm sau bạn khoẻ hẳn.' },
    { u: 'n14', who: 'you', t: 'Chiếc xe đạp cũ', intro: 'Tiểu Bưu muốn cho bạn mượn xe đạp. Xe mới hay cũ, màu gì, đi có được không?', outro: 'Bạn có xe đạp, từ giờ đi lại nhanh hơn.' },
    { u: 'n15', who: 'wang', t: 'Lên thị trấn', intro: 'Ông Vương bảo: một công ty ngoại thương trên thị trấn đang cần người biết tiếng Việt. Ông hỏi bạn có muốn thử không…', outro: 'Bạn đã học hết Hán ngữ quyển 1 cùng cả làng! Phần thị trấn sẽ mở sau.' }
  ];
  const BLD = {
    wang: ['村长', 'cūnzhǎng', 'trưởng thôn'], liu: ['商店', 'shāngdiàn', 'cửa hàng'], you: ['邮局', 'yóujú', 'bưu điện'], li: ['学校', 'xuéxiào', 'trường học'],
    chen: ['茶馆', 'cháguǎn', 'quán trà'], pang: ['包子', 'bāozi', 'bánh bao'], zhao: ['水果', 'shuǐguǒ', 'hoa quả'], sun: ['银行', 'yínháng', 'ngân hàng'], zhou: ['药店', 'yàodiàn', 'hiệu thuốc']
  };
  const BASIC = [['你好！', 'nǐ hǎo', 'Xin chào!'], ['你好吗？', 'nǐ hǎo ma', 'Bạn khoẻ không?'], ['我很好。', 'wǒ hěn hǎo', 'Tôi rất khoẻ.'], ['谢谢！', 'xièxie', 'Cảm ơn!'],
    ['今天天气很好。', 'jīntiān tiānqì hěn hǎo', 'Hôm nay trời rất đẹp.'], ['你忙吗？', 'nǐ máng ma', 'Bạn bận không?'], ['明天见！', 'míngtiān jiàn', 'Mai gặp lại!']];

  /* ---------- trạng thái ---------- */
  function F() {
    const S = H.S; let f = S.farm;
    if (!f || f.v !== 4) { const old = f && f.st; f = S.farm = { v: 4 }; if (old) f.st = old; }
    f.st = f.st || { ch: 0, part: 0, learned: {}, done: {} }; f.st.unlock = f.st.unlock || {}; f.st.learned = f.st.learned || {}; f.st.done = f.st.done || {};
    if (f.gold == null) f.gold = 500; if (!f.day) f.day = 1; if (f.t == null) f.t = DAY0; if (f.en == null) f.en = EN_MAX; if (f.can == null) f.can = CAN_MAX;
    f.inv = f.inv || [{ id: 'chutou', n: 1 }, { id: 'shuihu', n: 1 }, { id: 'liandao', n: 1 }, { id: 'futou', n: 1 }, { id: 'gao', n: 1 }, null, null, null, null, null, null, null];
    f.sel = f.sel || 0; f.til = f.til || {}; f.crop = f.crop || {}; f.fg = f.fg || {}; f.fr = f.fr || {}; f.talk = f.talk || {}; f.gift = f.gift || {};
    f.bin = f.bin || []; f.seen = f.seen || {}; f.xp = f.xp || {}; f.newT = f.newT || []; f.wx = f.wx || 'sun';
    if (!f.pos) f.pos = { x: 53.5, y: 11.6 };
    return f;
  }
  const UNIT = id => (window.COURSE || []).find(u => u.id === id);
  const words = u => (u && u.w || []).map(w => { const [hz, py, vi] = w.split('|'); return { hz, py, vi }; });
  const parts = u => { const W = words(u), n = Math.max(1, Math.ceil(W.length / PART)), out = []; for (let i = 0; i < n; i++) out.push(W.slice(Math.floor(i * W.length / n), Math.floor((i + 1) * W.length / n))); return out; };
  function learnedList() { const L = F().st.learned, out = [], seen = {}; CH.forEach(c => words(UNIT(c.u)).forEach(w => { if (L[w.hz] && !seen[w.hz]) { seen[w.hz] = 1; out.push(w); } })); return out; }
  const allWords = () => CH.map(c => words(UNIT(c.u))).flat();
  const chapterOf = k => CH.findIndex(c => c.who === k && !F().st.done[c.u]);
  function season() { const d = F().day, i = Math.floor((d - 1) / 28) % 4; return { i, n: ((d - 1) % 28) + 1, wd: (d - 1) % 7 }; }
  const clock = () => { const t = Math.floor(F().t / 10) * 10, h = Math.floor(t / 60) % 24; return h + ':' + String(t % 60).padStart(2, '0'); };
  function xp(n) {
    const f = F(), t = H.today, room = XP_CAP - (f.xp[t] || 0), v = Math.min(n, Math.max(0, room));
    if (v > 0) { f.xp[t] = (f.xp[t] || 0) + v; try { H.addXP(v, 'game'); } catch (e) { } }
    try { const tu = H.S.tutor = H.S.tutor || {}; tu.days = tu.days || {}; tu.days[t] = 1; } catch (e) { } // chơi game = đã học hôm nay (hoc_remind đọc tutor.days)
  }
  function see(hz, py, vi) { const f = F(), o = f.seen[hz]; if (!o) { f.newT.push(hz); } f.seen[hz] = { py, vi, n: ((o && o.n) || 0) + 1, d: f.day }; }
  const seeIt = id => { const it = IT[id]; if (it) see(it.hz, it.py, it.vi); };
  const fr = (k, n) => { const f = F(); f.fr[k] = Math.max(0, Math.min(1000, (f.fr[k] || 0) + n)); };
  const hearts = k => { const h = Math.floor((F().fr[k] || 0) / 100); return `<span class="hearts">${'❤️'.repeat(Math.min(h, 10)) || '🤍'} ${h}/10</span>`; };

  /* ---------- túi đồ ---------- */
  const held = () => { const f = F(); return f.inv[f.sel]; };
  const heldIt = () => { const h = held(); return h && IT[h.id]; };
  function add(id, n) {
    const f = F(); let s = !IT[id].tool && f.inv.find(x => x && x.id === id);
    if (s) s.n += n; else { const i = f.inv.findIndex(x => !x); if (i < 0) { toast('🎒 Túi đầy! Bỏ bớt vào thùng bán 📦'); return false; } f.inv[i] = { id, n }; }
    seeIt(id); bar(); return true;
  }
  function take(i, n) { const f = F(), s = f.inv[i]; if (!s) return; s.n -= n; if (s.n <= 0) f.inv[i] = null; bar(); }
  function selTool(id) { const f = F(), i = f.inv.findIndex(x => x && x.id === id); if (i >= 0 && f.sel !== i) { f.sel = i; bar(); nameTag(id); } return i >= 0; }
  function bar() {
    if (!el) return; const f = F(), b = el.querySelector('.fw-bar');
    b.innerHTML = f.inv.map((s, i) => `<button class="sl${i === f.sel ? ' on' : ''}" data-k="slot" data-i="${i}">${s ? `<img src="${icon(s.id)._url}" alt="">${s.n > 1 ? `<b>${s.n}</b>` : ''}${s.id === 'shuihu' ? `<i style="width:${f.can / CAN_MAX * 100}%"></i>` : ''}` : ''}</button>`).join('');
  }
  function nameTag(id) {
    const it = IT[id], t = el && el.querySelector('.fw-name'); if (!it || !t) return;
    t.innerHTML = `<span class="zh">${it.hz}</span> ${esc(it.py)} · ${esc(it.vi)}`; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2500);
    say(it.hz); seeIt(id);
  }

  /* ---------- hình đồ vật 16x16 ---------- */
  const ICC = {};
  function icon(id) {
    if (ICC[id]) return ICC[id];
    const c = document.createElement('canvas'); c.width = c.height = 16; drawIcon(c.getContext('2d'), IT[id] || {}); c._url = c.toDataURL(); return (ICC[id] = c);
  }
  function drawIcon(c, it) {
    const p = (a, b, w, h, col) => { c.fillStyle = col; c.fillRect(a, b, w, h); }, col = it.col || '#999';
    const ell = (x, y, rx, ry, cl, r) => { c.fillStyle = cl; c.beginPath(); c.ellipse(x, y, rx, ry, r || 0, 0, 7); c.fill(); };
    switch (it.shape || it.id) {
      case 'chutou': for (let i = 0; i < 9; i++) p(2 + i, 13 - i, 2, 2, '#8a5a2b'); p(9, 2, 6, 3, '#b0b6bc'); p(13, 5, 2, 3, '#8d939a'); break;
      case 'shuihu': p(3, 6, 8, 7, '#3d8fd6'); p(3, 6, 8, 2, '#6bb2ee'); p(11, 7, 3, 2, '#3d8fd6'); p(13, 5, 2, 2, '#3d8fd6'); p(5, 3, 4, 1, '#2a6aa8'); p(4, 4, 1, 2, '#2a6aa8'); p(9, 4, 1, 2, '#2a6aa8'); break;
      case 'liandao': p(3, 8, 2, 7, '#8a5a2b'); p(4, 3, 8, 2, '#c0c6cc'); p(11, 4, 3, 2, '#c0c6cc'); p(13, 6, 2, 2, '#c0c6cc'); break;
      case 'futou': p(7, 3, 2, 11, '#8a5a2b'); p(2, 3, 6, 5, '#b0b6bc'); p(2, 3, 2, 5, '#dde2e6'); break;
      case 'gao': p(7, 4, 2, 10, '#8a5a2b'); p(2, 3, 12, 2, '#9aa0a6'); p(1, 4, 2, 2, '#9aa0a6'); p(13, 4, 2, 2, '#9aa0a6'); break;
      case 'wood': p(2, 6, 12, 5, '#8a5a2b'); p(2, 6, 12, 1, '#a5733f'); p(12, 6, 3, 5, '#d2a679'); p(13, 8, 1, 1, '#8a5a2b'); break;
      case 'stone': p(3, 6, 10, 7, '#9aa0a6'); p(4, 5, 8, 2, '#b8bec4'); p(3, 12, 10, 1, '#6c7378'); p(6, 8, 2, 1, '#c8ced4'); break;
      case 'grass': p(4, 6, 2, 8, '#55a630'); p(7, 3, 2, 11, '#3d8f2f'); p(10, 6, 2, 8, '#55a630'); break;
      case 'bun': ell(8, 10, 6, 4.5, col); p(6, 5, 4, 2, '#e6d5b8'); p(7, 4, 2, 1, '#e6d5b8'); p(4, 12, 8, 1, '#e0cfae'); break;
      case 'seed': p(3, 2, 10, 12, '#e8d3a0'); p(3, 2, 10, 2, '#c9ab6a'); p(3, 13, 10, 1, '#b8975a'); ell(8, 9, 3, 3, col); break;
      case 'root': c.fillStyle = col; c.beginPath(); c.moveTo(4, 6); c.lineTo(12, 6); c.lineTo(8, 15); c.closePath(); c.fill(); p(6, 1, 2, 5, '#3fa34d'); p(9, 2, 2, 4, '#2e7d32'); p(4, 6, 8, 1, 'rgba(0,0,0,.08)'); break;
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
      default: ell(8, 8, 5, 5, col);
    }
  }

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
    rect(4, 3, 8, 6, 'h'); rect(6, 7, 6, 10, 'p'); rect(6, 10, 55, 11, 'p'); set(20, 10, 'G'); set(20, 11, 'G');
    rect(4, 14, 8, 18, 'w'); set(4, 14, 'g'); set(8, 18, 'g'); set(4, 18, 'g'); set(8, 14, 'g');
    rect(23, 3, 27, 7, 'B'); rect(29, 3, 33, 7, 'B'); rect(35, 3, 39, 7, 'B'); rect(41, 3, 47, 7, 'B');
    [23, 29, 35, 41, 47].forEach(x => rect(x, 15, x + 4, 18, 'B'));
    if (XMAS) { set(34, 13, 'X'); set(3, 8, 'N'); }
    set(9, 6, 'S'); set(28, 8, 'Q'); set(40, 8, 'm'); set(53, 8, 'Z'); set(51, 7, 'b'); set(22, 13, 'b');
    [[21, 4], [21, 7], [52, 4], [54, 6], [22, 22], [30, 24], [40, 23], [50, 21], [33, 21], [17, 18], [3, 9], [3, 12], [28, 13], [46, 21], [53, 16], [55, 20]].forEach(([x, y]) => set(x, y, 't'));
    [[14, 22], [26, 21], [44, 22], [37, 20]].forEach(([x, y]) => set(x, y, 'r'));
    [[28, 22], [29, 22], [47, 24], [48, 24], [54, 13], [54, 14], [10, 3], [11, 3]].forEach(([x, y]) => set(x, y, 'x'));
    return M;
  }
  const tile = (x, y) => (MAP[y] && MAP[y][x]) || 't';
  const tillable = (x, y) => x >= 3 && x <= 19 && y >= 3 && y <= 19 && tile(x, y) === 'g';
  const solid = (x, y) => { const t = tile(x, y); if (t === 'G') return !F().st.unlock.farm; if (F().obj && F().obj[K(x, y)]) return true; return /[tfhBwmbrZSQXN]/.test(t); };

  function rnd(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function genDebris(f, n, first) {
    const R = rnd(hn('d' + f.day + n)); let put = 0;
    for (let tries = 0; tries < n * 6 && put < n; tries++) {
      const x = 3 + Math.floor(R() * 17), y = 3 + Math.floor(R() * 17), k = K(x, y);
      if (!tillable(x, y) || f.obj[k] || f.til[k] || f.crop[k]) continue;
      if (first && x >= 9 && x <= 16 && y >= 4 && y <= 8) continue; // chừa một khoảnh trống gần nhà
      if (Math.abs(x + .5 - P.x) < 1.2 && Math.abs(y + .5 - P.y) < 1.2) continue;
      const r = R(); f.obj[k] = r < .45 ? 'weed' : r < .75 ? 'stone' : 'twig'; put++;
    }
  }
  function spawnForage(f) {
    f.fg = {}; const se = season().i, pool = Object.values(IT).filter(x => x.fg && x.seasons.includes(se)); if (!pool.length) return;
    const R = rnd(hn('f' + f.day));
    for (let tries = 0, put = 0; tries < 80 && put < 5; tries++) {
      const x = 22 + Math.floor(R() * 34), y = 8 + Math.floor(R() * 19);
      if (tile(x, y) !== 'g' || (y >= 9 && y <= 12)) continue;
      f.fg[K(x, y)] = pool[Math.floor(R() * pool.length)].id; put++;
    }
  }
  function newReq(f) {
    const se = season().i, pool = Object.values(IT).filter(x => (x.crop && x.se === se) || (x.fg && x.seasons.includes(se)));
    const R = rnd(hn('q' + f.day)), ks = Object.keys(NPCS), it = pool[Math.floor(R() * pool.length)];
    f.req = { k: ks[Math.floor(R() * ks.length)], id: it.id, n: it.fg ? 1 + Math.floor(R() * 2) : 1 + Math.floor(R() * 3), d: f.day, acc: 0 };
  }

  function paintBG() {
    bg = document.createElement('canvas'); bg.width = MW * TS; bg.height = MH * TS; const c = bg.getContext('2d'); const R = rnd(7);
    const px = (x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) {
      const X = x * TS, Y = y * TS, t = tile(x, y);
      px(X, Y, TS, TS, (x + y) % 2 ? '#78c257' : '#73bd52');
      for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 15), Y + Math.floor(R() * 14), 1, 2, '#5fa743');
      const sv = Math.sin(x * .33) + Math.sin(y * .41 + x * .13) + Math.sin((x - y) * .21 + 1), snowy = XMAS && t !== 'w' && t !== 'p' && sv > -.9;
      if (snowy) { px(X, Y, TS, TS, '#edf3f8'); for (let i = 0; i < 4; i++) px(X + Math.floor(R() * 15), Y + Math.floor(R() * 15), 2, 1, '#d9e5ee'); if (R() < .5) px(X + Math.floor(R() * 13), Y + 6 + Math.floor(R() * 8), 1, 2, '#7fb36a'); }
      else if (XMAS && t === 'g') for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 15), Y + Math.floor(R() * 15), 1, 1, '#ffffff');
      if (XMAS && t === 'p') for (let i = 0; i < 2; i++) px(X + Math.floor(R() * 14), Y + Math.floor(R() * 14), 2, 1, '#f3eee4');
      if (t === 'N') { c.fillStyle = '#fbfdff'; c.beginPath(); c.arc(X + 8, Y + 11, 5.5, 0, 7); c.fill(); c.beginPath(); c.arc(X + 8, Y + 4, 4, 0, 7); c.fill(); px(X + 6, Y + 3, 1, 1, '#222'); px(X + 9, Y + 3, 1, 1, '#222'); px(X + 8, Y + 4, 3, 1, '#ff8a1f'); px(X + 4, Y + 7, 8, 2, '#e53935'); px(X + 10, Y + 8, 2, 4, '#e53935'); px(X + 5, Y - 1, 6, 2, '#222'); px(X + 6, Y - 4, 4, 3, '#222'); px(X + 8, Y + 10, 1, 1, '#222'); px(X + 8, Y + 13, 1, 1, '#222'); }
      if (t === 'p') { px(X, Y, TS, TS, '#d8b47a'); for (let i = 0; i < 3; i++) px(X + Math.floor(R() * 14), Y + Math.floor(R() * 14), 2, 1, '#c29b62'); }
      if (t === 'w') { px(X, Y, TS, TS, '#4c9fe0'); px(X + 2 + Math.floor(R() * 8), Y + 4 + Math.floor(R() * 8), 5, 1, '#8cc8f5'); }
      if (t === 'x') for (let i = 0; i < 4; i++) { const fx = X + 2 + Math.floor(R() * 11), fy = Y + 2 + Math.floor(R() * 11); px(fx, fy, 2, 2, ['#ff6b9a', '#ffd23f', '#ffffff', '#b388ff'][i]); px(fx, fy + 2, 1, 2, '#3d8f2f'); }
      if (t === 'r') { px(X + 3, Y + 7, 10, 6, '#9aa0a6'); px(X + 4, Y + 6, 8, 2, '#b8bec4'); px(X + 3, Y + 12, 10, 1, '#6c7378'); }
      if (t === 'f') { px(X, Y + 5, TS, 2, '#a5733f'); px(X, Y + 10, TS, 2, '#a5733f'); px(X + 2, Y + 3, 3, 11, '#8a5a2b'); px(X + 11, Y + 3, 3, 11, '#8a5a2b'); }
      if (t === 'b') { px(X + 1, Y + 7, 14, 3, '#a0663a'); px(X + 2, Y + 10, 2, 4, '#6e4422'); px(X + 12, Y + 10, 2, 4, '#6e4422'); px(X + 1, Y + 3, 14, 2, '#a0663a'); }
      if (t === 'm') { px(X + 7, Y + 8, 2, 7, '#6e4422'); px(X + 3, Y + 3, 10, 6, '#2f80ed'); px(X + 3, Y + 3, 10, 2, '#1c5fb8'); px(X + 12, Y + 2, 2, 4, '#e53935'); }
      if (t === 'Z') { px(X + 7, Y + 2, 2, 13, '#5b5b5b'); px(X + 1, Y + 1, 14, 8, '#1f8a70'); c.fillStyle = '#fff'; c.font = 'bold 7px system-ui'; c.textAlign = 'center'; c.fillText('BUS', X + 8, Y + 7); }
      if (t === 'S') { px(X + 1, Y + 5, 14, 10, '#9c6b3c'); px(X + 1, Y + 3, 14, 3, '#b8834f'); px(X + 1, Y + 9, 14, 1, '#6e4422'); px(X + 6, Y + 4, 4, 1, '#ffd23f'); }
      if (t === 'Q') { px(X + 2, Y + 4, 2, 11, '#6e4422'); px(X + 12, Y + 4, 2, 11, '#6e4422'); px(X, Y + 1, 16, 10, '#a0663a'); px(X + 2, Y + 3, 5, 6, '#fff8e6'); px(X + 9, Y + 3, 5, 5, '#fff8e6'); px(X + 3, Y + 5, 3, 1, '#999'); px(X + 10, Y + 5, 3, 1, '#999'); }
    }
    const house = (x0, y0, w, h, roof, wall, sign, chim) => {
      const X = x0 * TS, Y = y0 * TS, W = w * TS, Hh = h * TS;
      px(X + 2, Y + Hh * .42, W - 4, Hh * .58, wall);
      for (let i = 0; i < W - 4; i += 6) px(X + 2 + i, Y + Hh * .42, 1, Hh * .58, 'rgba(0,0,0,.06)');
      if (chim) { px(X + W - 16, Y - 6, 6, 12, '#7a4a3a'); px(X + W - 17, Y - 7, 8, 2, '#5a3428'); CHIM.push([X + W - 13, Y - 8]); if (XMAS) px(X + W - 17, Y - 9, 8, 2, '#f4f8ff'); }
      c.fillStyle = roof; c.beginPath(); c.moveTo(X - 3, Y + Hh * .46); c.lineTo(X + 6, Y + 2); c.lineTo(X + W - 6, Y + 2); c.lineTo(X + W + 3, Y + Hh * .46); c.closePath(); c.fill();
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(X - 3, Y + Hh * .46 - 3, W + 6, 3);
      c.fillStyle = 'rgba(255,255,255,.16)'; for (let i = 8; i < W - 8; i += 7) c.fillRect(X + i, Y + 4, 2, Hh * .4);
      if (XMAS) { c.fillStyle = '#f4f8ff'; c.beginPath(); c.moveTo(X + 3, Y + 9); c.lineTo(X + 6, Y + 1); c.lineTo(X + W - 6, Y + 1); c.lineTo(X + W - 3, Y + 9); c.closePath(); c.fill(); for (let i = 4; i < W - 4; i += 5) px(X + i, Y + 9, 3, 2 + (i % 3), '#f4f8ff'); }
      for (let i = 0; i <= W + 2; i += 6) EAVE.push([X - 2 + i, Y + Hh * .46 - 1]);
      WIN.push([X + 13, Y + Hh * .58 + 5], [X + W - 13, Y + Hh * .58 + 5]);
      const dx = X + W / 2 - 6; px(dx, Y + Hh - 18, 12, 18, '#6b3f1f'); px(dx + 9, Y + Hh - 10, 2, 2, '#ffd23f');
      px(X + 7, Y + Hh * .58, 12, 10, '#bfe6ff'); px(X + 12, Y + Hh * .58, 2, 10, '#7a5230'); px(X + W - 19, Y + Hh * .58, 12, 10, '#bfe6ff'); px(X + W - 14, Y + Hh * .58, 2, 10, '#7a5230');
      if (sign) { px(X + W / 2 - 15, Y + Hh * .26, 30, 12, '#7a1f1f'); px(X + W / 2 - 14, Y + Hh * .26 + 1, 28, 10, '#b3261e'); c.fillStyle = '#ffd23f'; c.font = 'bold 9px "Noto Serif SC",serif'; c.textAlign = 'center'; c.fillText(sign, X + W / 2, Y + Hh * .26 + 9); }
      [[X + 4, Y + Hh * .5], [X + W - 8, Y + Hh * .5]].forEach(([a, b]) => { LAN.push([a + 1.5, b + 2]); px(a + 1, b - 3, 1, 3, '#333'); c.fillStyle = '#e63946'; c.beginPath(); c.ellipse(a + 1.5, b + 2, 3, 3.5, 0, 0, 7); c.fill(); px(a, b + 5, 3, 1, '#ffd23f'); });
    };
    house(4, 3, 5, 4, '#7a3b2e', '#e9d8b4', '家', 1);
    house(23, 3, 5, 5, '#5c4033', '#efe2c6', '村长', 1); house(29, 3, 5, 5, '#3f8f5a', '#f6ead0', '商店'); house(35, 3, 5, 5, '#2f6db5', '#eef2f6', '邮局'); house(41, 3, 7, 5, '#b5483b', '#f4ecd8', '学校');
    house(23, 15, 5, 4, '#2a9d8f', '#efe2c6', '茶馆', 1); house(29, 15, 5, 4, '#d17b2f', '#f6ead0', '包子', 1); house(35, 15, 5, 4, '#55a630', '#f6ead0', '水果'); house(41, 15, 5, 4, '#6c757d', '#eef2f6', '银行'); house(47, 15, 5, 4, '#8d6e63', '#f4ecd8', '药店');
    for (let y = 0; y < MH; y++) for (let x = 0; x < MW; x++) if (tile(x, y) === 't') {
      const X = x * TS, Y = y * TS; px(X + 6, Y + 9, 4, 7, '#6e4422');
      c.fillStyle = '#2f7d32'; c.beginPath(); c.arc(X + 8, Y + 6, 8, 0, 7); c.fill();
      c.fillStyle = '#3d9a40'; c.beginPath(); c.arc(X + 6, Y + 4, 5, 0, 7); c.fill();
      c.fillStyle = '#57b65a'; c.fillRect(X + 4, Y + 1, 3, 2);
      if (XMAS) { c.fillStyle = '#f4f8ff'; c.beginPath(); c.arc(X + 7, Y + 1, 5, Math.PI, 0); c.fill(); c.fillRect(X + 1, Y + 5, 3, 1); c.fillRect(X + 11, Y + 4, 3, 1); }
    }
  }

  /* ---------- người, cây, vật ---------- */
  const P = { x: 53.5, y: 11.6, dir: 'l', walk: 0, moving: false, sw: 0, swId: null };
  const NPC = {}, FLOATS = [];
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
    if (isP) px(0, 6, 3, 6, '#3d6b3d');
    if (XMAS) { px(4, -3, 8, 3, '#d62828'); px(6, -5, 6, 2, '#d62828'); px(10, -6, 3, 2, '#d62828'); px(12, -6, 2, 2, '#fff'); px(3, -1, 10, 2, '#fff'); }
    else if (isP) { px(2, -1, 12, 2, '#e8c66a'); px(4, -3, 8, 2, '#e8c66a'); px(4, -1, 8, 1, '#c0473a'); }
  }
  function drawCrop(c, k, cr) {
    const [x, y] = k.split(',').map(Number), X = x * TS, Y = y * TS, it = IT[cr.id], fr = cr.d / it.days;
    const px = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); }, leaf = '#3fa34d', leaf2 = '#2e7d32';
    if (fr >= 1) { px(7, 8, 2, 6, leaf2); px(3, 10, 5, 3, leaf); px(8, 9, 5, 3, leaf); c.drawImage(icon(cr.id), X, Y - 5 + Math.sin(performance.now() / 400 + x) * .8); return; }
    if (fr < .25) { px(7, 10, 2, 3, leaf2); px(5, 9, 3, 2, leaf); px(8, 9, 3, 2, leaf); }
    else if (fr < .5) { px(7, 8, 2, 5, leaf2); px(4, 8, 4, 2, leaf); px(8, 7, 4, 2, leaf); }
    else if (fr < .75) { px(7, 6, 2, 7, leaf2); px(3, 7, 5, 3, leaf); px(8, 5, 5, 3, leaf); px(5, 10, 3, 2, leaf); }
    else { px(7, 3, 2, 10, leaf2); px(3, 5, 5, 3, leaf); px(8, 4, 5, 3, leaf); px(3, 9, 5, 3, leaf); px(8, 8, 5, 3, leaf); c.fillStyle = it.col; c.globalAlpha = .55; c.beginPath(); c.arc(X + 8, Y + 6, 2.5, 0, 7); c.fill(); c.globalAlpha = 1; }
  }
  function drawObj(c, k, o) {
    const [x, y] = k.split(',').map(Number), X = x * TS, Y = y * TS, px = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); };
    if (o === 'weed') { px(2, 8, 2, 6, '#3d8f2f'); px(5, 5, 2, 9, '#55a630'); px(8, 7, 2, 7, '#3d8f2f'); px(11, 6, 2, 8, '#55a630'); px(13, 9, 2, 5, '#3d8f2f'); px(4, 12, 9, 2, '#2e6b22'); }
    else if (o === 'stone') { px(2, 6, 12, 8, '#8d939a'); px(3, 5, 10, 3, '#aab0b6'); px(2, 13, 12, 1, '#5f666b'); px(5, 7, 3, 1, '#c8ced4'); }
    else { px(1, 9, 13, 2, '#7a4a1a'); px(3, 7, 2, 3, '#7a4a1a'); px(9, 10, 2, 4, '#6e4422'); px(11, 6, 2, 3, '#8a5a2b'); px(1, 9, 13, 1, '#a5733f'); }
  }
  function label(c, x, y, t, size) { c.font = (size || 8) + 'px "Noto Serif SC",system-ui'; c.textAlign = 'center'; const w = c.measureText(t).width + 6; c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(x - w / 2, y - size, w, size + 3); c.fillStyle = '#fff'; c.fillText(t, x, y); }
  function bubble(c, x, y, t, sub) {
    c.font = '9px "Noto Serif SC",system-ui'; c.textAlign = 'center';
    const w1 = c.measureText(t).width; c.font = '7px system-ui'; const w2 = sub ? c.measureText(sub).width : 0; const w = Math.max(w1, w2) + 10, h = sub ? 22 : 14;
    c.fillStyle = '#fffdf4'; c.strokeStyle = '#7a5a2b'; c.lineWidth = 1; c.beginPath(); c.rect(x - w / 2, y - h, w, h); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x, y + 4); c.lineTo(x + 3, y); c.fill();
    c.fillStyle = '#2b2112'; c.font = '9px "Noto Serif SC",system-ui'; c.fillText(t, x, y - h + 11); if (sub) { c.fillStyle = '#8a6a35'; c.font = '7px system-ui'; c.fillText(sub, x, y - 4); }
  }
  function pop(id, pre) { const it = IT[id]; if (!it) return; FLOATS.push({ t: (pre || '') + it.hz + ' ' + it.py, s: it.vi, x: P.x, y: P.y - 1.3, life: 2 }); say(it.hz); }

  /* ---------- âm thanh (tự tổng hợp) ---------- */
  const AU = { ctx: null, master: null, t: 0, i: 0, bar: 0, song: 'pe', timer: 0 };
  function au() { if (AU.ctx) return AU.ctx; try { const C = window.AudioContext || window.webkitAudioContext; AU.ctx = new C(); AU.master = AU.ctx.createGain(); AU.master.gain.value = .55; AU.master.connect(AU.ctx.destination); } catch (e) { } return AU.ctx; }
  function tone(fq, t, d, type, vol) { const c = AU.ctx, o = c.createOscillator(), gn = c.createGain(); o.type = type || 'triangle'; o.frequency.value = fq; gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(vol, t + .015); gn.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(gn); gn.connect(AU.master); o.start(t); o.stop(t + d + .05); }
  function noise(t, d, fq, vol) { const c = AU.ctx, n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / n); const sr = c.createBufferSource(), fl = c.createBiquadFilter(), gn = c.createGain(); sr.buffer = b; fl.type = 'bandpass'; fl.frequency.value = fq; gn.gain.value = vol; sr.connect(fl); fl.connect(gn); gn.connect(AU.master); sr.start(t); }
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);
  function snd(k) {
    const c = au(); if (!c || F().snd === 0) return; if (c.state === 'suspended') c.resume(); const t = c.currentTime;
    try {
      if (k === 'till') { noise(t, .18, 420, .6); tone(95, t, .15, 'sine', .3); }
      else if (k === 'water') { noise(t, .4, 1900, .3); tone(1200, t + .05, .08, 'sine', .04); }
      else if (k === 'chop') { tone(170, t, .09, 'square', .1); noise(t, .1, 900, .5); }
      else if (k === 'stone') { tone(880, t, .12, 'square', .06); tone(1320, t + .02, .12, 'triangle', .06); noise(t, .08, 2600, .35); }
      else if (k === 'cut') { noise(t, .14, 3200, .35); }
      else if (k === 'pop') { tone(660, t, .08, 'sine', .16); tone(990, t + .06, .14, 'sine', .16); }
      else if (k === 'coin') { tone(1320, t, .08, 'square', .05); tone(1760, t + .07, .25, 'square', .05); }
      else if (k === 'plant') { tone(520, t, .07, 'sine', .1); noise(t, .08, 600, .25); }
      else if (k === 'bell') { [0, .12, .24].forEach((d, i) => bell(mf([79, 83, 86][i]), t + d, .6)); }
    } catch (e) { }
  }
  function bell(fq, t, d) { tone(fq, t, Math.min(1.4, d + .5), 'sine', .07); tone(fq * 2.01, t, .45, 'sine', .022); tone(fq * 3, t, .2, 'sine', .01); }
  // Jingle Bells (J. Pierpont 1857, phạm vi công cộng): [nốt MIDI, số phách]
  const JB = [[64, 1], [64, 1], [64, 2], [64, 1], [64, 1], [64, 2], [64, 1], [67, 1], [60, 1.5], [62, .5], [64, 4], [65, 1], [65, 1], [65, 1.5], [65, .5], [65, 1], [64, 1], [64, 1], [64, .5], [64, .5], [64, 1], [62, 1], [62, 1], [64, 1], [62, 2], [67, 2],
    [64, 1], [64, 1], [64, 2], [64, 1], [64, 1], [64, 2], [64, 1], [67, 1], [60, 1.5], [62, .5], [64, 4], [65, 1], [65, 1], [65, 1], [65, 1], [65, 1], [64, 1], [64, 1], [64, .5], [64, .5], [67, 1], [67, 1], [65, 1], [62, 1], [60, 4]];
  const PENTA = [0, 2, 4, 7, 9];
  function musicStart() { const c = au(); if (!c) return; if (c.state === 'suspended') c.resume(); if (AU.timer) return; AU.t = c.currentTime + .3; AU.i = 0; AU.bar = 0; AU.song = XMAS ? 'jb' : 'pe'; AU.timer = setInterval(musicTick, 120); }
  function musicStop() { clearInterval(AU.timer); AU.timer = 0; }
  function musicTick() {
    const c = AU.ctx; if (!c) return; if (F().music === 0 || document.hidden) { AU.t = c.currentTime + .2; return; }
    let guard = 0;
    while (AU.t < c.currentTime + .4 && guard++ < 40) {
      if (AU.song === 'jb') {
        const beat = 60 / 138, [m, d] = JB[AU.i]; bell(mf(m + 12), AU.t, d * beat);
        if ([0, 3, 6, 11, 16, 21, 26, 29, 32, 37, 42, 47].includes(AU.i)) tone(mf([48, 48, 48, 53, 53, 55, 48, 48, 48, 53, 55, 48][[0, 3, 6, 11, 16, 21, 26, 29, 32, 37, 42, 47].indexOf(AU.i)]), AU.t, beat * 2.5, 'sine', .05);
        AU.t += d * beat; AU.i++; if (AU.i >= JB.length) { AU.i = 0; AU.song = 'pe'; AU.bar = 0; AU.t += beat * 4; }
      } else {
        const beat = 60 / 80, ch = [0, 9, 5, 7][AU.bar % 4], root = 48 + ch, Rn = rnd(hn('b' + (AU.bar % 8)));
        tone(mf(root), AU.t, beat * 3.6, 'sine', .055); tone(mf(root + 7), AU.t + beat * 2, beat * 1.8, 'sine', .03);
        for (let i = 0; i < 8; i++) if (Rn() < .55) { const p = PENTA[Math.floor(Rn() * 5)] + 72 + (Rn() < .3 ? -12 : 0); (XMAS ? bell : (fq, t, d) => tone(fq, t, d, 'triangle', .04))(mf(p), AU.t + i * beat / 2, beat * (Rn() < .3 ? 1.2 : .6)); }
        AU.t += beat * 4; AU.bar++; if (XMAS && AU.bar >= 16) { AU.song = 'jb'; AU.i = 0; AU.bar = 0; AU.t += beat; }
      }
    }
  }

  /* ---------- hạt bay, sinh vật ---------- */
  function burst(x, y, col, n, o) { o = o || {}; for (let i = 0; i < n; i++) FX.push({ x: x * TS, y: y * TS, vx: (Math.random() - .5) * (o.sp || 70), vy: -Math.random() * (o.up || 70) - 10, g: o.g == null ? 230 : o.g, life: o.life || .6, max: o.life || .6, col: Array.isArray(col) ? col[i % col.length] : col, s: o.s || 2 }); }
  function arcPop(id, x, y) { FX.push({ icon: id, x: x * TS, y: y * TS, vx: (P.x - x) * 30, vy: -110, g: 300, life: .75, max: .75 }); }
  function initCre() {
    CRE.length = 0;
    for (let i = 0; i < 3; i++) CRE.push({ k: 'hen', x: 30 + i * 7, y: 13, vx: 0, vy: 0, t: 0, pen: [23.5, 12.2, 52.5, 14.4], col: i === 1 ? '#c98b4a' : '#fff' });
    for (let i = 0; i < 6; i++) CRE.push({ k: 'bf', x: 5 + Math.random() * 45, y: 4 + Math.random() * 20, a: Math.random() * 7, col: ['#fff', '#ffd23f', '#ff9ad5', '#9ad0ff'][i % 4] });
    for (let i = 0; i < 16; i++) CRE.push({ k: 'ff', x: 3 + Math.random() * 50, y: 12 + Math.random() * 12, a: Math.random() * 7 });
    CRE.push({ k: 'bird', x: -9, y: 6, t: 6, n: 3 });
  }
  function stepCre(dt) {
    CRE.forEach(c => {
      if (c.k === 'hen') {
        c.t -= dt; if (c.t < 0) { c.t = 1 + Math.random() * 3; const an = Math.random() * 7; c.vx = Math.cos(an) * .8; c.vy = Math.sin(an) * .5; if (Math.random() < .5) c.vx = c.vy = 0; }
        if (Math.hypot(P.x - c.x, P.y - c.y) < 1.2) { const d = Math.hypot(c.x - P.x, c.y - P.y) || 1; c.vx = (c.x - P.x) / d * 3; c.vy = (c.y - P.y) / d * 2; c.t = .4; }
        const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt; if (nx > c.pen[0] && nx < c.pen[2] && ny > c.pen[1] && ny < c.pen[3] && !blocked(nx, ny)) { c.x = nx; c.y = ny; } else c.t = 0;
      } else if (c.k === 'bf') { c.a += (Math.random() - .5) * 5 * dt; c.x += Math.cos(c.a) * 1.1 * dt; c.y += Math.sin(c.a) * .8 * dt; if (c.x < 3 || c.x > 54 || c.y < 3 || c.y > 26) c.a += Math.PI; }
      else if (c.k === 'ff') { c.a += dt; c.x += Math.cos(c.a * .7) * .3 * dt; c.y += Math.sin(c.a) * .3 * dt; }
      else if (c.k === 'bird') {
        if (c.t > 0) { c.t -= dt; if (c.t <= 0) { c.x = camX / TS - 3; c.y = camY / TS + 1 + Math.random() * 4; c.n = 3 + Math.floor(Math.random() * 3); } }
        else { c.x += 4.5 * dt; c.y -= .3 * dt; if (c.x > camX / TS + 45) c.t = 10 + Math.random() * 15; }
      }
    });
    for (let i = FX.length - 1; i >= 0; i--) { const p = FX[i]; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) FX.splice(i, 1); }
    smokeT -= dt; if (smokeT < 0) { smokeT = .5; CHIM.forEach(([x, y]) => FX.push({ x, y, vx: 3 + Math.random() * 4, vy: -10, g: -1.5, life: 2.8, max: 2.8, col: '#e4e4ea', s: 3, smoke: 1 })); }
    SNOWF.forEach(p => { p.y += p.v * dt; p.x += Math.sin(p.y / 30 + p.p) * 12 * dt; if (p.y > innerHeight + 4) { p.y = -4; p.x = Math.random() * innerWidth; } });
  }
  const TREE_ORN = [[-9, -8], [6, -9], [-2, -12], [7, -17], [-6, -18], [1, -21], [-3, -27], [3, -28], [-11, -7], [10, -7], [0, -15]];
  function drawTree(c, now) {
    const X = 34 * TS + 8, Y = 13 * TS + 15, px = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(a, b, w, h); };
    px(X - 3, Y - 7, 6, 7, '#6e4422');
    [[Y - 6, 15, 13], [Y - 15, 12, 12], [Y - 24, 9, 11]].forEach(([b, w, h]) => { c.fillStyle = '#1f6f3a'; c.beginPath(); c.moveTo(X - w, b); c.lineTo(X, b - h); c.lineTo(X + w, b); c.closePath(); c.fill(); c.fillStyle = '#2f8f4a'; c.beginPath(); c.moveTo(X - 2, b - h + 3); c.lineTo(X - w + 4, b - 1); c.lineTo(X - 2, b - 1); c.fill(); px(X - w + 2, b - 2, w * 2 - 4, 2, '#f4f8ff'); });
    TREE_ORN.forEach(([dx, dy], i) => px(X + dx - 1, Y + dy - 1, 2, 2, ['#ff3b30', '#ffd23f', '#4aa8ff', '#ff9ad5'][(i + Math.floor(now / 500)) % 4]));
    star(c, X, Y - 37, 4.5, '#ffd23f');
    [[X - 17, Y - 5, '#e53935', '#ffd23f'], [X + 9, Y - 4, '#2f80ed', '#fff'], [X - 7, Y - 2, '#2e9d4a', '#e53935']].forEach(([gx, gy, a, b]) => { px(gx, gy, 8, 6, a); px(gx + 3, gy, 2, 6, b); px(gx, gy + 2, 8, 1, b); px(gx + 2, gy - 2, 4, 2, b); });
  }
  function star(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } c.closePath(); c.fill(); }
  function drawBus(c) { const X = BUS.x * TS - 24, Y = 10.25 * TS - 18, px = (a, b, w, h, cl) => { c.fillStyle = cl; c.fillRect(X + a, Y + b, w, h); }; px(0, 2, 48, 16, '#1f8a70'); px(0, 2, 48, 3, '#26a383'); for (let i = 4; i < 42; i += 8) px(i, 6, 6, 5, '#bfe6ff'); px(42, 6, 5, 8, '#bfe6ff'); px(0, 14, 48, 2, '#14634f'); if (XMAS) px(2, 0, 44, 3, '#f4f8ff'); c.fillStyle = '#222'; [8, 38].forEach(a => { c.beginPath(); c.arc(X + a, Y + 18, 3.5, 0, 7); c.fill(); }); px(46, 12, 2, 2, '#ffd23f'); }

  /* ---------- phim mở đầu ---------- */
  const CUTS = ['Hà Nội, một tối tháng Mười Hai. Ngày nào cũng như ngày nào: deadline, kẹt xe, mưa phùn…',
    'Rồi bạn thấy một tấm ảnh: ngôi làng nhỏ giữa núi tuyết ở Trung Quốc, tên là 青山村 (Thanh Sơn). Làng đang tìm người trông giúp một mảnh ruộng bỏ hoang. Chỉ có một vấn đề: bạn không biết một chữ tiếng Trung nào.',
    'Vài hôm sau, bạn ngồi trên chuyến xe khách lắc lư qua những con đèo phủ tuyết. Một cuộc sống mới đang chờ ở cuối đường…'];
  function playCut() {
    const d = document.createElement('div'); d.className = 'fw-cut'; d.innerHTML = '<canvas></canvas><div class="cap"></div><div class="tap">chạm để tiếp ▸</div><button class="skip" data-k="cutskip">Bỏ qua ⏭</button>'; el.appendChild(d);
    CUT = { d, c: d.querySelector('canvas'), cap: d.querySelector('.cap'), sc: 0, n: 0, t: 0 }; modalOpen = true;
    d.addEventListener('pointerdown', e => { if (e.target.closest('.skip')) return; e.stopPropagation(); cutNext(); });
    const r = CUT.c, dpr = Math.min(2, window.devicePixelRatio || 1); r.width = innerWidth * dpr; r.height = innerHeight * dpr;
  }
  function cutNext() { const t = CUTS[CUT.sc]; if (CUT.n < t.length) { CUT.n = t.length; CUT.cap.textContent = t; return; } CUT.sc++; CUT.n = 0; CUT.t = 0; if (CUT.sc >= CUTS.length) cutEnd(); }
  function cutEnd() {
    if (!CUT) return; CUT.d.remove(); CUT = null; modalOpen = false; const f = F(); f.cutSeen = 1; H.save();
    FADE = 1; NPC.wang.x = 46.5; NPC.wang.y = 11.6; ARR = 1; BUS = { x: 51.5, t: 0 }; P.x = 53.5; P.y = 11.7; P.dir = 'l';
  }
  function drawCut(now, dt) {
    const C = CUT, x = C.c.getContext('2d'), W = C.c.width, Hh = C.c.height, k = W / 480, h = Hh / k, t = (C.t += dt), txt = CUTS[C.sc];
    if (C.n < txt.length) { C.n = Math.min(txt.length, C.n + dt * 34); C.cap.textContent = txt.slice(0, Math.floor(C.n)); }
    const R = rnd(11 + C.sc), p = (a, b, w, hh, cl) => { x.fillStyle = cl; x.fillRect(a, b, w, hh); };
    x.setTransform(k, 0, 0, k, 0, 0);
    const grad = (a, b) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, a); gr.addColorStop(1, b); x.fillStyle = gr; x.fillRect(0, 0, 480, h); };
    if (C.sc === 0) {
      grad('#0b1026', '#2b2f5a'); x.fillStyle = '#f5f1d6'; x.beginPath(); x.arc(400, 40, 14, 0, 7); x.fill();
      for (let bx = -10, i = 0; bx < 490; i++) { const w = 30 + R() * 34, hh = 70 + R() * 150; p(bx, h - 40 - hh, w, hh, i % 2 ? '#141a30' : '#1a2140'); for (let wy = h - 36 - hh + 6; wy < h - 48; wy += 10) for (let wx = bx + 4; wx < bx + w - 6; wx += 8) if (R() < .4 && ((Math.floor(t * 1.5) + wx + wy) % 23)) p(wx, wy, 4, 5, '#ffd77a'); bx += w + 2; }
      p(0, h - 40, 480, 40, '#1a1a22'); for (let i = 0; i < 480; i += 30) p((i - t * 60) % 480 + 480 * ((i - t * 60) % 480 < 0), h - 21, 14, 2, '#c9c9a0');
      const cx = (t * 110) % 600 - 60; p(cx, h - 30, 34, 10, '#7a1f1f'); p(cx + 6, h - 36, 20, 7, '#7a1f1f'); p(cx + 32, h - 27, 3, 2, '#fff6b0'); x.globalAlpha = .25; x.fillStyle = '#fff6b0'; x.beginPath(); x.moveTo(cx + 35, h - 27); x.lineTo(cx + 95, h - 36); x.lineTo(cx + 95, h - 16); x.fill(); x.globalAlpha = 1;
      x.strokeStyle = 'rgba(180,200,255,.35)'; x.lineWidth = 1; for (let i = 0; i < 90; i++) { const rx = (i * 37 + t * 40) % 480, ry = (i * 53 + t * 380) % h; x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx - 2, ry + 7); x.stroke(); }
    } else if (C.sc === 1) {
      p(0, 0, 480, h, '#2b2440'); p(40, 40, 120, 90, '#1a2a4a'); p(40, 40, 120, 4, '#4a3a2a'); p(98, 40, 4, 90, '#4a3a2a'); p(40, 84, 120, 4, '#4a3a2a');
      x.strokeStyle = 'rgba(180,200,255,.4)'; for (let i = 0; i < 25; i++) { const rx = 42 + (i * 37) % 116, ry = 42 + (i * 29 + t * 120) % 86; x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx - 1, ry + 5); x.stroke(); }
      const sx = 250, sy = h - 175; x.globalAlpha = .18 + Math.sin(t * 3) * .03; x.fillStyle = '#9fd3ff'; x.beginPath(); x.arc(sx + 55, sy + 35, 110, 0, 7); x.fill(); x.globalAlpha = 1;
      p(sx - 4, sy - 4, 118, 78, '#333'); const gr = x.createLinearGradient(0, sy, 0, sy + 70); gr.addColorStop(0, '#bfe3ff'); gr.addColorStop(1, '#fff'); x.fillStyle = gr; x.fillRect(sx, sy, 110, 70);
      [[sx + 10, 40], [sx + 45, 52], [sx + 85, 38]].forEach(([mx, mh]) => { x.fillStyle = '#7d8fb3'; x.beginPath(); x.moveTo(mx - 28, sy + 70); x.lineTo(mx, sy + 70 - mh); x.lineTo(mx + 28, sy + 70); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(mx - 9, sy + 70 - mh + 13); x.lineTo(mx, sy + 70 - mh); x.lineTo(mx + 9, sy + 70 - mh + 13); x.fill(); });
      p(sx + 60, sy + 52, 22, 14, '#f4ecd8'); x.fillStyle = '#b5483b'; x.beginPath(); x.moveTo(sx + 56, sy + 53); x.lineTo(sx + 71, sy + 43); x.lineTo(sx + 86, sy + 53); x.fill(); p(sx + 68, sy + 58, 5, 8, '#6b3f1f');
      p(sx - 20, sy + 74, 150, 6, '#555'); p(150, h - 100, 300, 12, '#5b3a22'); p(165, h - 88, 8, 88, '#4a2f1a'); p(430, h - 88, 8, 88, '#4a2f1a');
      p(400, h - 118, 14, 18, '#e9e2d0'); for (let i = 0; i < 3; i++) { x.globalAlpha = .3; x.fillStyle = '#fff'; x.beginPath(); x.arc(407 + Math.sin(t * 2 + i) * 3, h - 126 - ((t * 12 + i * 8) % 24), 3, 0, 7); x.fill(); x.globalAlpha = 1; }
      x.fillStyle = '#11101a'; x.beginPath(); x.arc(205, h - 150, 17, 0, 7); x.fill(); p(183, h - 135, 44, 70, '#11101a'); p(175, h - 70, 60, 70, '#1d1a28');
    } else {
      grad('#8fc0ff', '#ffd6e0');
      const layer = (sp, col, cap, base, amp, step, seed) => { const off = (t * sp) % step; for (let i = -1; i < 480 / step + 2; i++) { const Rr = rnd(seed + i + Math.floor(t * sp / step)), mx = i * step - off, mh = amp * (.6 + Rr() * .5); x.fillStyle = col; x.beginPath(); x.moveTo(mx - step * .8, h - base); x.lineTo(mx, h - base - mh); x.lineTo(mx + step * .8, h - base); x.fill(); if (cap) { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(mx - mh * .25, h - base - mh * .7); x.lineTo(mx, h - base - mh); x.lineTo(mx + mh * .25, h - base - mh * .7); x.fill(); } } };
      layer(8, '#a9b8d6', 1, 60, 150, 120, 3); layer(25, '#5f8a7a', 0, 55, 70, 70, 9);
      for (let i = -1; i < 14; i++) { const tx = i * 40 - (t * 60) % 40; x.fillStyle = '#2e5a46'; x.beginPath(); x.moveTo(tx - 9, h - 52); x.lineTo(tx, h - 80); x.lineTo(tx + 9, h - 52); x.fill(); x.fillStyle = '#fff'; x.fillRect(tx - 3, h - 76, 6, 2); }
      p(0, h - 55, 480, 55, '#e8eef5'); p(0, h - 45, 480, 22, '#6b6b72'); for (let i = 0; i < 520; i += 40) p(i - (t * 140) % 40, h - 35, 18, 2, '#fff');
      const by = h - 70 + Math.abs(Math.sin(t * 8)) * -2; p(180, by, 110, 34, '#1f8a70'); p(180, by, 110, 6, '#26a383'); p(180, by - 3, 110, 3, '#f4f8ff'); for (let i = 188; i < 270; i += 18) p(i, by + 9, 13, 11, '#bfe6ff'); p(274, by + 9, 12, 16, '#bfe6ff'); p(180, by + 27, 110, 4, '#14634f');
      x.fillStyle = '#222'; [200, 265].forEach(a => { x.beginPath(); x.arc(a, by + 34, 7, 0, 7); x.fill(); });
      x.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { const fx2 = (i * 61 + Math.sin(t + i) * 10 - t * 30 + 960) % 480, fy2 = (i * 37 + t * 30) % h; x.fillRect(fx2, fy2, 2, 2); }
    }
    x.setTransform(1, 0, 0, 1, 0, 0); if (t < .8) { x.fillStyle = 'rgba(0,0,0,' + (1 - t / .8) + ')'; x.fillRect(0, 0, W, Hh); }
  }

  /* ---------- vòng lặp ---------- */
  const keys = {}, joy = { on: false, id: null, ox: 0, oy: 0, dx: 0, dy: 0 };
  let scale = 3, camX = 0, camY = 0, modalOpen = false;
  function resize() {
    if (!cv) return; const dpr = Math.min(2, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.width = w + 'px'; cv.style.height = h + 'px';
    scale = Math.max(2, Math.round(Math.min(w / (TS * 17), h / (TS * 10)) * dpr)) / dpr; cv._dpr = dpr;
    const rot = el.querySelector('.fw-rot'); if (rot) rot.hidden = !(h > w * 1.1) || !!el._rotOk;
    SNOWF.length = 0; if (XMAS) for (let i = 0; i < 120; i++) SNOWF.push({ x: Math.random() * w, y: Math.random() * h, v: 18 + Math.random() * 30, r: Math.random() < .2 ? 2.5 : 1.5, p: Math.random() * 7 });
  }
  function front() { const tx = Math.floor(P.x), ty = Math.floor(P.y), d = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[P.dir]; return [tx + d[0], ty + d[1]]; }
  const blocked = (x, y) => [[x - .3, y - .1], [x + .3, y - .1], [x - .3, y + .35], [x + .3, y + .35]].some(([a, b]) => solid(Math.floor(a), Math.floor(b)));
  const away = () => !ARR && F().t >= 1260;
  const hitNpc = (x, y) => !away() && Object.values(NPC).some(n => Math.abs(n.x - x) < .62 && Math.abs(n.y - y) < .5);
  function step(dt) {
    const f = F();
    if (!modalOpen && f.st.unlock.farm) {
      const t0 = f.t; f.t += dt * 10 / SEC10;
      if (t0 < 1440 && f.t >= 1440) toast('🌙 12 giờ đêm rồi, về nhà 家 ngủ thôi!');
      if (f.t >= DAYEND) { f.t = DAYEND; return endDay(true); }
    }
    let vx = 0, vy = 0;
    if (keys.ArrowLeft || keys.a) vx -= 1; if (keys.ArrowRight || keys.d) vx += 1; if (keys.ArrowUp || keys.w) vy -= 1; if (keys.ArrowDown || keys.s) vy += 1;
    if (joy.on) { const m = Math.hypot(joy.dx, joy.dy); if (m > 8) { vx = joy.dx / Math.max(m, 40); vy = joy.dy / Math.max(m, 40); } }
    if (ARR || CUT) vx = vy = 0;
    const m = Math.hypot(vx, vy); P.moving = !modalOpen && m > .1;
    if (P.moving) {
      if (m > 1) { vx /= m; vy /= m; }
      P.dir = Math.abs(vx) > Math.abs(vy) ? (vx < 0 ? 'l' : 'r') : (vy < 0 ? 'u' : 'd');
      const sp = (f.st.done.n14 ? 6.5 : 4.6) * dt, nx = P.x + vx * sp, ny = P.y + vy * sp;
      if (!blocked(nx, P.y) && !(hitNpc(nx, P.y) && !hitNpc(P.x, P.y))) P.x = nx; if (!blocked(P.x, ny) && !(hitNpc(P.x, ny) && !hitNpc(P.x, P.y))) P.y = ny; P.walk += dt;
      f.pos = { x: +P.x.toFixed(2), y: +P.y.toFixed(2) };
      stepT -= dt; if (stepT < 0) { stepT = .26; const tt = tile(Math.floor(P.x), Math.floor(P.y)); burst(P.x, P.y + .4, XMAS ? '#ffffff' : tt === 'p' ? '#c9b38a' : '#9fd27a', 2, { sp: 20, up: 15, g: 30, life: .35 }); }
    }
    stepCre(dt);
    if (P.sw > 0) P.sw -= dt; stepArr(dt);
    for (let i = FLOATS.length - 1; i >= 0; i--) { FLOATS[i].life -= dt; FLOATS[i].y -= dt * .5; if (FLOATS[i].life <= 0) FLOATS.splice(i, 1); }
    Object.entries(NPC).forEach(([k, n]) => {
      if (k === 'wang' && ARR) return;
      const dP = Math.hypot(n.x - P.x, n.y - P.y);
      if (n.route && dP > 2.2) {
        if (n.wait > 0) { n.wait -= dt; n.moving = false; } else {
          const [tx, ty] = n.route[n.ri], dx = tx - n.x, dy = ty - n.y, d = Math.hypot(dx, dy); n.moving = d > .05;
          if (n.moving) { const s = Math.min(d, 1.5 * dt); n.x += dx / d * s; n.y += dy / d * s; n.dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'l' : 'r') : (dy < 0 ? 'u' : 'd'); n.walk += dt; }
          else { n.ri = (n.ri + 1) % n.route.length; n.wait = 2 + Math.random() * 4; n.dir = 'd'; }
        }
      } else { n.moving = false; if (dP < 3) n.dir = Math.abs(P.x - n.x) > Math.abs(P.y - n.y) ? (P.x < n.x ? 'l' : 'r') : (P.y < n.y ? 'u' : 'd'); }
      n.sayT -= dt; if (n.sayT < 0) { if (n.say) { n.say = null; n.sayT = 6 + Math.random() * 8; } else { const s = line(k); n.say = { t: s[0], sub: s[1] }; n.sayT = 4; } }
    });
  }
  function stepArr(dt) {
    if (BUS) { BUS.t += dt; if (BUS.t > 1.4) BUS.x += Math.min(9, (BUS.t - 1.4) * 6) * dt; if (BUS.x > 62) BUS = null; }
    if (!ARR) return; const w = NPC.wang, tx = P.x - 1.15, d = tx - w.x;
    if (Math.abs(d) > .05) { w.x += Math.sign(d) * Math.min(Math.abs(d), 2.2 * dt); w.y += (11.6 - w.y) * Math.min(1, dt * 3); w.moving = true; w.dir = 'r'; w.walk += dt; w.say = null; }
    else if (FADE < .05 && !modalOpen) { w.moving = false; w.dir = 'r'; ARR = null; intro(0); }
  }
  function nearNpc() {
    if (away()) return null;
    const [fx, fy] = front();
    const nn = Object.entries(NPC).filter(([, n]) => Math.hypot(n.x - (fx + .5), n.y - (fy + .5)) < 1.1 || Math.hypot(n.x - P.x, n.y - P.y) < 1.25).sort((a, b) => Math.hypot(a[1].x - P.x, a[1].y - P.y) - Math.hypot(b[1].x - P.x, b[1].y - P.y))[0];
    return nn && nn[0];
  }
  function hint() {
    const f = F(), [fx, fy] = front(), k = K(fx, fy), t = tile(fx, fy), h = held(), it = h && IT[h.id];
    const nk = nearNpc();
    if (nk) {
      const r = f.req; if (r && r.acc && !r.done && r.k === nk && h && h.id === r.id && h.n >= r.n) return { a: 'deliver', l: '📋 Giao hàng', k: nk };
      if (it && !it.tool && f.gift[nk] !== f.day) return { a: 'gift', l: '🎁 Tặng ' + it.hz, k: nk };
      const cur = CH[f.st.ch]; return { a: 'talk', l: (cur && cur.who === nk ? '❗ ' : '') + 'Nói chuyện', k: nk };
    }
    if (t === 'X') return { a: 'xmas', l: '🎄 圣诞树' };
    if (t === 'N') return { a: 'snowman', l: '⛄ 雪人' };
    if (t === 'Q') return { a: 'board', l: '公告栏 · việc' };
    if (t === 'm') return { a: 'mail', l: 'Hòm thư' };
    if (t === 'Z') return { a: 'bus', l: 'Bến xe' };
    if (t === 'S') return it && it.sell && !it.tool ? { a: 'ship', l: '📦 Bán ' + it.hz } : { a: 'bin', l: 'Thùng bán' };
    if (t === 'h' && fx === 6 && fy === 6) return { a: 'sleep', l: '家 · Đi ngủ' };
    if (t === 'G' && !f.st.unlock.farm) return { a: 'gate', l: 'Cổng khoá' };
    if (t === 'w') return { a: 'refill', l: '水 · múc nước' };
    if (t === 'B') { const b = Object.keys(BLD).find(w => Math.abs(fx + .5 - NPCS[w].x) < 2.6 && Math.abs(fy + .5 - NPCS[w].y) < 2.2); if (b) return { a: 'sign', l: 'Đọc biển', k: b }; }
    const me = K(Math.floor(P.x), Math.floor(P.y)), pk = f.fg[k] ? k : f.fg[me] ? me : null;
    if (pk) return { a: 'forage', l: 'Nhặt ' + IT[f.fg[pk]].hz, k: pk };
    const c = f.crop[k];
    if (c && c.d >= IT[c.id].days) return { a: 'harvest', l: '🧺 Thu ' + IT[c.id].hz, k };
    const o = f.obj && f.obj[k];
    if (o) { const tl = { weed: 'liandao', stone: 'gao', twig: 'futou' }[o]; return { a: 'tool', tool: tl, l: IT[tl].hz + ' · ' + IT[tl].verb, k }; }
    if (f.til[k]) {
      if (!c) {
        if (it && it.seedOf) return { a: 'plant', l: '🌱 Gieo ' + IT[it.seedOf].hz, k };
        const si = f.inv.findIndex(x => x && IT[x.id].seedOf && IT[IT[x.id].seedOf].se === season().i); if (si >= 0) return { a: 'plant', l: '🌱 Gieo hạt', k, si };
      }
      if (f.til[k].w !== f.day) return { a: 'tool', tool: 'shuihu', l: '水壶 · tưới', k };
      if (c) return { a: 'look', l: 'Xem cây', k };
      return null;
    }
    if (tillable(fx, fy) && f.st.unlock.farm && (!it || it.id === 'chutou' || it.seedOf)) return { a: 'tool', tool: 'chutou', l: '锄头 · cuốc đất', k };
    if (it && it.food) return { a: 'eat', l: '吃 · Ăn' };
    return null;
  }
  function render(now) {
    raf = requestAnimationFrame(render);
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    step(dt); if (!raf) return;
    if (!modalOpen && FADE > 0) FADE = Math.max(0, FADE - dt * .9);
    const f = F(), dpr = cv._dpr || 1, s = scale * dpr, vw = cv.width / s, vh = cv.height / s;
    camX = Math.max(0, Math.min(MW * TS - vw, P.x * TS - vw / 2)); camY = Math.max(0, Math.min(MH * TS - vh, P.y * TS - vh / 2));
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#2f7d32'; g.fillRect(0, 0, cv.width, cv.height);
    g.imageSmoothingEnabled = false; g.setTransform(s, 0, 0, s, -Math.round(camX * s), -Math.round(camY * s));
    g.drawImage(bg, 0, 0);
    const tw = Math.floor(now / 500);
    for (let y = 14; y <= 18; y++) for (let x = 4; x <= 8; x++) if (tile(x, y) === 'w' && (x * 7 + y * 3 + tw) % 5 === 0) { g.fillStyle = 'rgba(255,255,255,.55)'; g.fillRect(x * TS + 4, y * TS + 6, 4, 1); }
    if (!f.st.unlock.farm) { [[20, 10], [20, 11]].forEach(([x, y]) => { g.fillStyle = '#7a4a1a'; g.fillRect(x * TS + 1, y * TS + 2, 14, 12); g.fillStyle = '#5e3a14'; for (let i = 0; i < 3; i++) g.fillRect(x * TS + 2 + i * 5, y * TS + 2, 2, 12); }); }
    Object.keys(f.til).forEach(k => { const [x, y] = k.split(',').map(Number), wet = f.til[k].w === f.day; g.fillStyle = wet ? '#5a3820' : '#93623a'; g.fillRect(x * TS, y * TS, TS, TS); g.fillStyle = wet ? '#472c18' : '#7d5130'; for (let i = 3; i < TS; i += 4) g.fillRect(x * TS + 1, y * TS + i, TS - 2, 1); });
    const objs = [];
    Object.keys(f.obj || {}).forEach(k => objs.push({ y: +k.split(',')[1] + .8, d: () => drawObj(g, k, f.obj[k]) }));
    Object.keys(f.crop).forEach(k => objs.push({ y: +k.split(',')[1] + .9, d: () => drawCrop(g, k, f.crop[k]) }));
    Object.keys(f.fg).forEach(k => { const [x, y] = k.split(',').map(Number); objs.push({ y: y + .7, d: () => g.drawImage(icon(f.fg[k]), x * TS, y * TS + Math.sin(now / 350 + x) * 1) }); });
    objs.push({ y: P.y, d: () => drawPerson(g, P.x, P.y, P, true) });
    if (!away()) Object.values(NPC).forEach(n => objs.push({ y: n.y, d: () => drawPerson(g, n.x, n.y, n) }));
    if (XMAS) objs.push({ y: 13.95, d: () => drawTree(g, now) });
    if (BUS) objs.push({ y: 10.6, d: () => drawBus(g) });
    CRE.forEach(c => { if (c.k !== 'hen') return; objs.push({ y: c.y, d: () => { const X = c.x * TS, Y = c.y * TS, L = c.vx < 0, pk = !c.vx && Math.sin(now / 200 + c.x) > .7 ? 2 : 0; g.fillStyle = c.col; g.fillRect(X - 4, Y - 6, 8, 6); g.fillRect(X + (L ? -5 : 2), Y - 9 + pk, 4, 4); g.fillStyle = '#e53935'; g.fillRect(X + (L ? -4 : 3), Y - 10 + pk, 2, 1); g.fillStyle = '#ffb300'; g.fillRect(X + (L ? -6 : 5), Y - 8 + pk, 2, 1); g.fillRect(X - 2, Y, 1, 2); g.fillRect(X + 1, Y, 1, 2); } }); });
    objs.sort((a, b) => a.y - b.y).forEach(o => o.d());
    FX.forEach(p => { const a = Math.max(0, p.life / p.max); if (p.icon) { g.globalAlpha = Math.min(1, a * 2); g.drawImage(icon(p.icon), p.x - 8, p.y - 8); } else if (p.smoke) { g.globalAlpha = a * .5; g.fillStyle = p.col; const r = p.s + (1 - a) * 5; g.beginPath(); g.arc(p.x, p.y, r, 0, 7); g.fill(); } else { g.globalAlpha = a; g.fillStyle = p.col; g.fillRect(p.x, p.y, p.s, p.s); } }); g.globalAlpha = 1;
    const day = f.t < 1080 && f.wx !== 'rain';
    CRE.forEach(c => { if (c.k === 'bf' && day && !XMAS) { const X = c.x * TS, Y = c.y * TS, w = Math.sin(now / 70 + c.a * 9) > 0 ? 3 : 1; g.fillStyle = c.col; g.fillRect(X - w, Y, w, 3); g.fillRect(X + 1, Y, w, 3); g.fillStyle = '#333'; g.fillRect(X, Y, 1, 3); }
      if (c.k === 'bird' && c.t <= 0) for (let i = 0; i < c.n; i++) { const X = (c.x - i * .9) * TS, Y = (c.y + (i % 2) * .5) * TS, w = Math.sin(now / 90 + i) > 0 ? -2 : 1; g.fillStyle = '#2b2b3a'; g.fillRect(X - 3, Y + w, 3, 1); g.fillRect(X, Y, 1, 1); g.fillRect(X + 1, Y + w, 3, 1); } });
    if (XMAS) EAVE.forEach(([x, y], i) => { g.fillStyle = ['#ff3b30', '#ffd23f', '#34c759', '#4aa8ff'][(i + Math.floor(now / 450)) % 4]; g.fillRect(x, y, 2, 2); });
    if (P.sw > 0 && P.swId) { const [fx, fy] = front(); g.save(); g.translate(fx * TS + 8, fy * TS + 6); g.rotate((P.dir === 'l' ? -1 : 1) * (1 - P.sw * 4) * .9); g.drawImage(icon(P.swId), -8, -12); g.restore(); }
    const cur = CH[f.st.ch];
    Object.entries(NPC).forEach(([k, n]) => {
      const d = Math.hypot(n.x - P.x, n.y - P.y), X = n.x * TS, Y = n.y * TS, q = (cur && cur.who === k && f.st.unlock.farm) || (k === 'wang' && !f.st.unlock.farm) || (f.req && f.req.acc && !f.req.done && f.req.k === k);
      if (q) { const b = Math.sin(now / 250) * 1.5; g.fillStyle = '#ffd23f'; g.strokeStyle = '#7a5a2b'; g.lineWidth = 1; g.beginPath(); g.arc(X, Y - 30 + b, 6, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#7a1f1f'; g.font = 'bold 9px system-ui'; g.textAlign = 'center'; g.fillText(cur && cur.who === k ? '!' : '?', X, Y - 27 + b); }
      if (away()) return;
      if (d < 4.5 && n.say) bubble(g, X, Y - (q ? 38 : 20), n.say.t, n.say.sub);
      else if (d < 3) label(g, X, Y - 19, n.n, 8);
    });
    FLOATS.forEach(o => { g.globalAlpha = Math.min(1, o.life); bubble(g, o.x * TS, o.y * TS, o.t, o.s); g.globalAlpha = 1; });
    const h = modalOpen ? null : hint();
    if (h && !['talk', 'gift', 'deliver'].includes(h.a)) { const [fx, fy] = front(); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1; g.strokeRect(fx * TS + .5, fy * TS + .5, TS - 1, TS - 1); }
    g.setTransform(1, 0, 0, 1, 0, 0);
    const t = f.t, dark = t >= 1200 ? .45 : t >= 1080 ? (t - 1080) / 120 * .45 : 0;
    if (dark > 0) {
      g.fillStyle = `rgba(20,30,80,${dark})`; g.fillRect(0, 0, cv.width, cv.height);
      const k = dark / .45; g.setTransform(s, 0, 0, s, -Math.round(camX * s), -Math.round(camY * s)); g.globalCompositeOperation = 'lighter';
      const glow = (x, y, r, col, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0)); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); };
      WIN.forEach(([x, y]) => glow(x, y, 16, 'rgba(255,200,90,A)', .55 * k));
      LAN.forEach(([x, y]) => glow(x, y, 9, 'rgba(255,80,60,A)', .5 * k));
      if (XMAS) { EAVE.forEach(([x, y], i) => i % 2 || glow(x + 1, y + 1, 4, ['rgba(255,60,48,A)', 'rgba(255,210,63,A)', 'rgba(52,199,89,A)', 'rgba(74,168,255,A)'][(i + Math.floor(now / 450)) % 4], .7 * k)); glow(34 * TS + 8, 13 * TS - 22, 26, 'rgba(255,220,120,A)', .45 * k); }
      CRE.forEach(c => { if (c.k === 'ff' && !XMAS && f.wx !== 'rain') glow(c.x * TS, c.y * TS, 4, 'rgba(210,255,120,A)', (.5 + Math.sin(now / 300 + c.a * 5) * .5) * k); });
      g.globalCompositeOperation = 'source-over'; g.setTransform(1, 0, 0, 1, 0, 0);
    }
    if (XMAS) { g.fillStyle = 'rgba(255,255,255,.85)'; const n = f.wx === 'rain' ? SNOWF.length : 60; for (let i = 0; i < n; i++) { const p = SNOWF[i]; g.fillRect(p.x * dpr, p.y * dpr, p.r * dpr, p.r * dpr); } }
    if (f.wx === 'rain' && !XMAS) { g.strokeStyle = 'rgba(200,220,255,.5)'; g.lineWidth = dpr; for (let i = 0; i < 70; i++) { const x = (i * 97 + now * .35) % cv.width, y = (i * 53 + now * .9) % cv.height; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 3 * dpr, y + 9 * dpr); g.stroke(); } }
    if (joy.on) { g.fillStyle = 'rgba(255,255,255,.18)'; g.beginPath(); g.arc(joy.ox * dpr, joy.oy * dpr, 48 * dpr, 0, 7); g.fill(); const m = Math.min(1, 40 / Math.max(1, Math.hypot(joy.dx, joy.dy))); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc((joy.ox + joy.dx * m) * dpr, (joy.oy + joy.dy * m) * dpr, 22 * dpr, 0, 7); g.fill(); }
    if (FADE > 0) { g.fillStyle = `rgba(0,0,0,${FADE})`; g.fillRect(0, 0, cv.width, cv.height); }
    if (CUT) drawCut(now, dt);
    const a = el.querySelector('.fw-a'), lab = h ? h.l : ''; if (a._l !== lab) { a._l = lab; a.querySelector('span').textContent = lab || ' '; a.classList.toggle('dim', !h); }
    if (!render._hud || now - render._hud > 400) { render._hud = now; hud(); }
  }
  function hud() {
    const f = F(), se = season(), wx = f.wx === 'rain' ? (XMAS ? '🌨️' : '🌧️') : f.t >= 1140 ? '🌙' : f.wx === 'cloud' ? '⛅' : '☀️';
    el.querySelector('.fw-hud').innerHTML = `<b><span class="zh">${SEASONS[se.i][0]}</span> ${se.n} · 周<span class="zh">${WD[se.wd][0]}</span></b><span>${clock()} ${wx}</span><span class="g">💰 ${f.gold}元</span>`;
    el.querySelector('.fw-quest').innerHTML = objective();
    el.querySelector('.fw-en i').style.height = Math.max(0, f.en / EN_MAX * 100) + '%';
    el.querySelector('.fw-en').classList.toggle('low', f.en < 20);
  }
  function objective() {
    const f = F(); if (!f.st.unlock.farm) return '🚌 Bạn vừa tới làng. Đi tới ông cụ có dấu ❗';
    const out = [], tl = Object.keys(f.til), se = season().i;
    const ripe = Object.values(f.crop).filter(c => c.d >= IT[c.id].days).length, dry = tl.filter(k => f.til[k].w !== f.day && f.crop[k]).length;
    const seeds = f.inv.filter(x => x && IT[x.id].seedOf && IT[IT[x.id].seedOf].se === se).reduce((a, x) => a + x.n, 0), empty = tl.filter(k => !f.crop[k]).length;
    if (f.t >= 1320) out.push('🌙 Khuya rồi, về 家 ngủ');
    if (ripe) out.push(`🧺 ${ripe} cây chín · thu hoạch → thùng 📦 cạnh nhà`);
    if (dry) out.push(`💧 ${dry} cây chưa tưới · 水壶`);
    if (seeds && !empty) out.push(`⛏️ Cầm 锄头 cuốc đất để gieo ${seeds} hạt`);
    else if (seeds) out.push(`🌱 Gieo ${seeds} hạt vào đất đã cuốc`);
    if (!seeds && !Object.keys(f.crop).length) out.push('🏪 Sang tiệm 商店 bà Lưu mua hạt');
    if (f.req && f.req.acc && !f.req.done) out.push(`📋 ${NUM[f.req.n][0]}个${IT[f.req.id].hz} → ${NPCS[f.req.k].n}`);
    if (XMAS && f.xmasGift !== f.day && out.length < 3) out.push('🎄 Ghé cây thông 圣诞树 giữa làng nhận quà');
    const cur = CH[f.st.ch]; if (cur && out.length < 3) out.push(`📖 Học với ${NPCS[cur.who].n} ❗`);
    return out.slice(0, 3).join('<br>');
  }

  /* ---------- hộp thoại ---------- */
  function modal(html) { if (!el) return; const m = el.querySelector('.fw-m'); modalOpen = !!html; m.innerHTML = html ? `<div class="fw-card">${html}</div>` : ''; m.hidden = !html; joy.on = false; Object.keys(keys).forEach(k => keys[k] = false); }
  const who = k => { const n = NPCS[k]; return `<span class="zh">${n.n}</span> <span class="py">${n.py}</span>`; };
  const sayL = (s, open) => `<div class="fw-line"><div class="fw-row"><span class="zh big2">${esc(s[0])}</span><button class="fw-say sm" data-k="sayw" data-hz="${esc(s[0])}">🔊</button></div><div class="py">${esc(s[1])}</div><div class="vi2 rv${open ? ' on' : ''}" data-k="rv"><em>👁 chạm để xem nghĩa</em><span>${esc(s[2])}</span></div></div>`;
  function line(k) {
    const f = F(), pool = BASIC.slice(); if (f.wx === 'rain') pool.push(XMAS ? ['今天下雪了。', 'jīntiān xià xuě le', 'Hôm nay tuyết rơi rồi.'] : ['今天下雨了。', 'jīntiān xià yǔ le', 'Hôm nay trời mưa rồi.']);
    if (XMAS) pool.push(...XLINES, ...XLINES);
    CH.forEach((c, i) => { if (f.st.done[c.u] || i === f.st.ch) ((UNIT(c.u) || {}).s || []).forEach(s => { const [hz, py, vi] = s.split('|'); pool.push([hz.replace(/\//g, ''), py, vi]); }); });
    return pool[(hn(k + f.day + Math.floor(f.t / 60)) + Math.floor(Math.random() * 3)) % pool.length];
  }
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
    if (type !== 'pick') setTimeout(() => say(w.hz), 250);
  }
  function answer(i) {
    if (!Q || Q.answered) return; Q.answered = true;
    const o = Q.os[i], ok = o.hz === Q.w.hz, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x.hz === Q.w.hz) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    say(Q.w.hz); sfx(ok ? 'ok' : 'no'); Q.res = ok;
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Đúng! ' : '❌ Chưa đúng. ') + `<span class="zh">${esc(Q.w.hz)}</span> ${esc(Q.w.py)} = ${esc(Q.w.vi)}<button class="fw-btn" data-k="next">Tiếp ▸</button>`;
  }

  /* ---------- mở đầu ---------- */
  function intro(step) {
    if (!step) return modal(`<h3>🚌 青山村 · Làng Thanh Sơn</h3><p class="story">Xe khách đi khuất. Tuyết lất phất rơi. Một ông cụ chống gậy chậm rãi đi tới, mỉm cười với bạn:</p>${sayL(['你好！', 'nǐ hǎo', 'Xin chào!'], 1)}<p><b>Bạn đáp lại thế nào?</b></p><div class="fw-opts">${shuf([['你好！', 'nǐ hǎo', 1], ['再见！', 'zàijiàn', 0], ['谢谢！', 'xièxie', 0]]).map(o => `<button class="fw-opt" data-k="intro" data-s="${o[2] ? 2 : 1}"><span class="zh">${o[0]}</span> <span class="py">${o[1]}</span></button>`).join('')}</div>`), setTimeout(() => say('你好'), 300);
    if (step === 1) { sfx('no'); return modal(`<h3>😅 Ông cụ bật cười</h3><p>Người ta chào <b>你好 nǐ hǎo</b> (xin chào) thì mình cũng đáp <b>你好</b>. (再见 = tạm biệt, 谢谢 = cảm ơn)</p><button class="fw-btn" data-k="intro" data-s="2">Nói 你好！ ▸</button>`), say('你好'); }
    if (step === 2) { sfx('ok'); return modal(`<h3>${who('wang')}</h3>${sayL(['我是王大爷。这是你的家。', 'wǒ shì Wáng dàye. zhè shì nǐ de jiā', 'Ta là ông Vương. Đây là nhà của cháu.'], 1)}<p class="story">Ông Vương trao chìa khoá nhà và một túi <b>萝卜种子</b> (hạt củ cải). Ông dẫn bạn về mảnh ruộng phía tây làng: cỏ dại, đá, cành cây mọc kín… Việc đầu tiên là dọn ruộng, cuốc đất, gieo hạt và tưới nước.</p><button class="fw-btn" data-k="intro" data-s="3">谢谢！ Cảm ơn ông ▸</button>`), say('我是王大爷。这是你的家。'); }
    const f = F(); f.st.unlock.farm = 1; add('s_luobo', 15); NPC.wang.x = NPCS.wang.x; NPC.wang.y = NPCS.wang.y; BUS = null; FADE = 1; see('你好', 'nǐ hǎo', 'xin chào'); see('家', 'jiā', 'nhà'); xp(2);
    P.x = 6.5; P.y = 8.2; P.dir = 'd'; f.pos = { x: P.x, y: P.y }; f.t = 380; H.save(); modal(''); say('谢谢');
    setTimeout(() => toast('🎒 Chạm ô 锄头 ở thanh đồ dưới cùng rồi bấm nút vàng để cuốc đất'), 600);
  }

  /* ---------- ruộng & việc nhà ---------- */
  function useTool(id, k) {
    const f = F(); selTool(id); const cost = { chutou: 2, shuihu: 1, futou: 2, gao: 2, liandao: 0 }[id];
    if (f.en < cost) return toast('😮‍💨 Mệt quá! Ăn gì đó (吃) hoặc về nhà ngủ');
    if (id === 'shuihu' && f.can <= 0) return toast('Bình hết nước. Ra ao múc <b>水 shuǐ</b>');
    f.en -= cost; P.sw = .25; P.swId = id; const [tx, ty] = k.split(',').map(Number);
    if (id === 'chutou') { f.til[k] = { w: f.wx === 'rain' ? f.day : 0 }; burst(tx + .5, ty + .6, ['#7a4a2a', '#93623a', '#5e3a20'], 9); snd('till'); }
    else if (id === 'shuihu') { f.can--; f.til[k].w = f.day; burst(tx + .5, ty + .4, ['#6bb2ee', '#bfe3ff', '#ffffff'], 12, { up: 45, sp: 55 }); snd('water'); }
    else { const o = f.obj[k]; burst(tx + .5, ty + .5, { weed: ['#55a630', '#3d8f2f', '#9fd27a'], stone: ['#9aa0a6', '#c8ced4', '#6c7378'], twig: ['#8a5a2b', '#d2a679'] }[o], 11); snd({ weed: 'cut', stone: 'stone', twig: 'chop' }[o]); delete f.obj[k]; const drop = { weed: 'cao', stone: 'shitou', twig: 'mutou' }[o]; if (add(drop, 1)) pop(drop); }
    bar(); H.save();
  }
  function act() {
    if (modalOpen) return; const h = hint(); if (!h) return; const f = F();
    switch (h.a) {
      case 'talk': return talk(h.k);
      case 'gift': return gift(h.k);
      case 'deliver': return deliver(h.k);
      case 'board': return board();
      case 'mail': return mail();
      case 'sign': return sign(h.k);
      case 'bus': return toast('🚌 Bến xe. Chuyến lên thị trấn còn lâu lắm…');
      case 'gate': return toast('Cổng khoá. Ông Vương 王大爷 giữ chìa');
      case 'ship': return ship();
      case 'bin': return binView();
      case 'sleep': return askSleep();
      case 'refill': if (!selTool('shuihu')) return; f.can = CAN_MAX; sfx('xp'); FLOATS.push({ t: '水 shuǐ', s: 'nước · đầy bình', x: P.x, y: P.y - 1.3, life: 1.8 }); say('水'); see('水', 'shuǐ', 'nước'); bar(); H.save(); return;
      case 'forage': { const id = f.fg[h.k], [tx, ty] = h.k.split(',').map(Number); if (add(id, 1)) { delete f.fg[h.k]; snd('pop'); arcPop(id, tx + .5, ty + .5); burst(tx + .5, ty + .3, ['#ffd23f', '#fff'], 6, { g: 40 }); pop(id); xp(1); H.save(); } return; }
      case 'harvest': { const c = f.crop[h.k], [tx, ty] = h.k.split(',').map(Number); if (add(c.id, 1)) { delete f.crop[h.k]; snd('pop'); arcPop(c.id, tx + .5, ty + .3); burst(tx + .5, ty + .3, ['#ffd23f', '#fff', '#7ee05a'], 10, { g: 40, life: .8 }); burst(tx + .5, ty + .7, ['#7a4a2a', '#93623a'], 5); pop(c.id, '🧺 '); xp(1); H.save(); } return; }
      case 'xmas': return xmasTree();
      case 'snowman': { const s = ['雪人', 'xuěrén', 'người tuyết']; FLOATS.push({ t: '⛄ 雪人 xuěrén', s: 'người tuyết', x: P.x, y: P.y - 1.3, life: 2 }); say('雪人'); see(...s); snd('bell'); return; }
      case 'plant': {
        if (h.si != null) { f.sel = h.si; bar(); }
        const s = held(), cr = IT[IT[s.id].seedOf];
        if (cr.se !== season().i) return toast(`Hạt ${cr.hz} chỉ trồng mùa ${SEASONS[cr.se][0]} ${SEASONS[cr.se][1]}`);
        f.crop[h.k] = { id: cr.id, d: 0 }; take(f.sel, 1); snd('plant'); { const [tx, ty] = h.k.split(',').map(Number); burst(tx + .5, ty + .6, ['#7a4a2a', '#3fa34d'], 6, { up: 40 }); } pop(cr.id, '🌱 '); H.save(); return;
      }
      case 'look': { const c = f.crop[h.k], it = IT[c.id], left = it.days - c.d; pop(c.id); return toast(`${it.hz} ${it.py} · ${it.vi}: còn ${left} ngày nữa chín`); }
      case 'eat': return askEat();
      case 'tool': return useTool(h.tool, h.k);
    }
  }
  function ship() { snd('coin'); burst(9.5, 6.2, ['#ffd23f', '#fff'], 8, { g: 60 }); const f = F(), h = held(), it = IT[h.id]; const b = f.bin.find(x => x.id === h.id); if (b) b.n += h.n; else f.bin.push({ id: h.id, n: h.n }); f.inv[f.sel] = null; bar(); sfx('xp'); toast(`📦 ${it.hz} ×${h.n} vào thùng · tiền về khi bạn đi ngủ`); say(it.hz); H.save(); }
  function binView() {
    const f = F(), tot = f.bin.reduce((a, x) => a + IT[x.id].sell * x.n, 0);
    modal(`<h3>📦 Thùng bán hàng</h3><p>Cầm đồ trên thanh đồ rồi bấm vào thùng để bỏ vào. Tối đi ngủ, người thu mua sẽ lấy hàng và trả tiền.</p>${f.bin.length ? `<div class="fw-list">${f.bin.map(x => `<div><img src="${icon(x.id)._url}"> <span class="zh">${IT[x.id].hz}</span> ×${x.n} <small>${IT[x.id].sell * x.n}元</small></div>`).join('')}</div><p>Dự kiến: <b>${tot}元</b></p>` : '<p>Thùng đang trống.</p>'}<button class="fw-btn alt" data-k="x">Đóng</button>`);
  }
  function askEat() { const it = heldIt(); modal(`<h3>吃 <span class="py">chī</span> · Ăn</h3><div class="fw-row"><img class="ic48" src="${icon(it.id)._url}"><div><span class="zh big2">${it.hz}</span> <span class="py">${it.py}</span><div>${esc(it.vi)} · +${it.food} 体力 tǐlì (thể lực)</div></div></div><div class="fw-row"><button class="fw-btn" data-k="eat">吃！ Ăn</button><button class="fw-btn alt" data-k="x">Thôi</button></div>`); }
  function eat() { const f = F(), it = heldIt(); if (!it || !it.food) return modal(''); f.en = Math.min(EN_MAX, f.en + it.food); take(f.sel, 1); sfx('done'); say('好吃'); FLOATS.push({ t: '好吃！ hǎochī', s: 'ngon quá!', x: P.x, y: P.y - 1.3, life: 2 }); see('好吃', 'hǎochī', 'ngon'); H.save(); modal(''); }
  function askSleep() { const f = F(); modal(`<h3>🏠 家 <span class="py">jiā</span> · Nhà</h3><p>Đi ngủ? Ngày hôm nay sẽ kết thúc, thùng 📦 được bán, cây đã tưới sẽ lớn thêm.</p><p class="py">晚安 wǎn'ān · Chúc ngủ ngon</p><div class="fw-row"><button class="fw-btn" data-k="sleep">😴 Ngủ</button><button class="fw-btn alt" data-k="x">Chưa</button></div><button class="fw-btn alt" data-k="close">🚪 Thoát game (đã lưu)</button>`); say('晚安'); }
  function endDay(pass) {
    const f = F(); if (f._ending) return; f._ending = 1; FADE = 1;
    let tot = 0; const rows = f.bin.map(x => { const it = IT[x.id], v = it.sell * x.n; tot += v; return `<div><img src="${icon(x.id)._url}"> <span class="zh">${it.hz}</span> <span class="py">${it.py}</span> · ${esc(it.vi)} ×${x.n} <b>${v}元</b></div>`; });
    f.gold += tot; f.bin = []; let lost = 0; if (pass) { lost = Math.min(1000, Math.floor(f.gold * .1)); f.gold -= lost; }
    const nw = f.newT.slice(0, 24);
    xp(2); H.save(); if (tot) setTimeout(() => snd('coin'), 400);
    modal(`<h3>🌙 Hết ngày ${season().n} · mùa ${SEASONS[season().i][0]} ${SEASONS[season().i][1]}</h3>${pass ? `<p>😵 Bạn thức quá khuya nên ngất đi. Dân làng đưa bạn về nhà (mất ${lost}元).</p>` : ''}
      ${rows.length ? `<div class="fw-list">${rows.join('')}</div><p>Tổng thu: <b>${tot}元</b></p>` : '<p>Hôm nay không bán gì.</p>'}
      ${nw.length ? `<p>📗 Từ mới hôm nay (${f.newT.length}):</p><div class="fw-chips">${nw.map(hz => { const o = f.seen[hz] || {}; return `<button data-k="sayw" data-hz="${esc(hz)}"><span class="zh">${esc(hz)}</span><small>${esc(o.py || '')} · ${esc(o.vi || '')}</small></button>`; }).join('')}</div>` : ''}
      <button class="fw-btn" data-k="day">☀️ Sang ngày mới</button>`);
    sfx('done');
  }
  function newDay(pass) {
    const f = F(); f._ending = 0;
    Object.entries(f.crop).forEach(([k, c]) => { const t = f.til[k]; if (t && t.w === f.day) c.d++; });
    f.day++; f.t = DAY0; f.en = pass ? Math.round(EN_MAX * .6) : EN_MAX; f.can = f.can || 0;
    const se = season();
    if ((f.day - 1) % 28 === 0) { let dead = 0; Object.keys(f.crop).forEach(k => { if (IT[f.crop[k].id].se !== se.i) { delete f.crop[k]; dead++; } }); setTimeout(() => toast(`🍂 Sang mùa ${SEASONS[se.i][0]} ${SEASONS[se.i][2]} · ${SEASONS[se.i][1]}${dead ? ` · ${dead} cây trái mùa đã tàn` : ''}`), 2900); }
    const r = hn('wx' + f.day) % 100; f.wx = r < 22 ? 'rain' : r < 40 ? 'cloud' : 'sun';
    if (f.wx === 'rain') Object.values(f.til).forEach(t => t.w = f.day);
    Object.keys(f.til).forEach(k => { if (!f.crop[k] && hn(k + f.day) % 5 === 0) delete f.til[k]; }); // đất bỏ không lâu ngày thì cứng lại
    genDebris(f, 3); spawnForage(f);
    if (!f.req || f.req.done || (!f.req.acc && f.req.d < f.day) || (f.req.acc && f.day - f.req.d > 3)) newReq(f);
    f.mail = { d: f.day, read: false }; f.newT = [];
    P.x = 6.5; P.y = 7.7; P.dir = 'd'; f.pos = { x: P.x, y: P.y }; bar(); H.save(); modal(''); FADE = 1; snd('bell');
    const wx = { rain: XMAS ? '🌨️ 下雪 xià xuě · tuyết rơi, cây tự được tưới' : '🌧️ 下雨 xià yǔ · trời mưa, cây tự được tưới', cloud: '⛅ 多云 duōyún · nhiều mây', sun: '☀️ 晴天 qíngtiān · trời nắng' }[f.wx];
    toast(`早上好！ zǎoshang hǎo · Ngày ${se.n} · 星期${WD[se.wd][0]} (${WD[se.wd][1]})<br>${wx}`); say('早上好');
  }

  /* ---------- dân làng ---------- */
  function talk(k) {
    const f = F(), first = f.talk[k] !== f.day; if (first) { f.talk[k] = f.day; fr(k, 10); xp(1); }
    if (k === 'wang' && !f.st.unlock.farm) return intro(0);
    const gr = XDAY ? ['圣诞快乐！', 'Shèngdàn kuàilè', 'Giáng sinh vui vẻ!'] : f.t < 720 ? ['早上好！', 'zǎoshang hǎo', 'Chào buổi sáng!'] : f.t < 1080 ? ['下午好！', 'xiàwǔ hǎo', 'Chào buổi chiều!'] : ['晚上好！', 'wǎnshang hǎo', 'Chào buổi tối!'];
    const s = line(k), ci = chapterOf(k), cur = ci >= 0 && ci === f.st.ch, r = f.req;
    see(gr[0].replace(/！/, ''), gr[1], gr[2]); see(s[0], s[1], s[2]);
    f.xg = f.xg || {}; let xg = '';
    if (XMAS && f.xg[k] !== XYEAR) { const gid = ['pingguo', 'tang', 'baozi', 'pingguo'][hn(k) % 4]; if (add(gid, 1)) { f.xg[k] = XYEAR; fr(k, 30); snd('bell'); const xs = ['圣诞快乐！这是给你的礼物。', 'Shèngdàn kuàilè! zhè shì gěi nǐ de lǐwù', 'Giáng sinh vui vẻ! Đây là quà cho cháu.']; see(xs[0], xs[1], xs[2]); xg = sayL(xs) + `<p>🎁 Nhận <b class="zh">${IT[gid].hz}</b> ${IT[gid].py} (${IT[gid].vi})${gid === 'pingguo' ? ' · ở Trung Quốc đêm 平安夜 (24/12) người ta tặng nhau táo 苹果 vì chữ 苹 píng đọc giống 平安 píng\'ān (bình an)' : ''}</p>`; H.save(); } }
    const reqTxt = r && r.acc && !r.done && r.k === k ? `<p>📋 Đang chờ bạn mang tới: <b class="zh">${NUM[r.n][0]}个${IT[r.id].hz}</b> (${r.n} ${IT[r.id].vi}). Cầm đúng món trên tay rồi nói chuyện.</p>` : '';
    modal(`<h3>${who(k)} <span class="py">· ${esc(NPCS[k].vi)}</span> ${hearts(k)}</h3>${sayL(gr)}${sayL(s)}${xg}${reqTxt}<div class="fw-row wrap">${cur ? `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="open">📖 Học: ${esc(CH[ci].t)}</button>` : ''}${k === 'liu' ? '<button class="fw-btn" data-k="shop">🏪 商店 · Mua hạt giống</button>' : ''}${k === 'pang' ? '<button class="fw-btn" data-k="bun">🥟 包子 · 30元</button>' : ''}<button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button></div>${first ? '<p class="py">❤️ +10 vì hỏi thăm hôm nay. Tặng quà: cầm món đồ rồi bấm nút vàng cạnh người đó.</p>' : ''}`);
    say(gr[0] + s[0]);
  }
  function gift(k) {
    const f = F(), h = held(), it = IT[h.id]; f.gift[k] = f.day; take(f.sel, 1);
    const love = LOVE[k] === it.id, bad = BAD.includes(it.id), like = !bad && (it.crop || it.fg || it.food);
    const r = love ? ['太好了！我很喜欢！', 'tài hǎo le! wǒ hěn xǐhuan', 'Tuyệt quá! Tôi rất thích!', 80] : bad ? ['我不喜欢这个。', 'wǒ bù xǐhuan zhège', 'Tôi không thích cái này.', -20] : like ? ['谢谢你！', 'xièxie nǐ', 'Cảm ơn cháu!', 45] : ['谢谢。', 'xièxie', 'Cảm ơn.', 20];
    fr(k, r[3]); xp(1); see(r[0], r[1], r[2]); H.save();
    modal(`<h3>🎁 ${who(k)} nhận <span class="zh">${it.hz}</span></h3>${sayL(r, 1)}<p>${love ? '💖 Đúng món yêu thích nhất! ' : ''}❤️ ${r[3] > 0 ? '+' : ''}${r[3]}</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    say(r[0]); sfx(love ? 'done' : bad ? 'no' : 'ok');
  }
  const reward = r => IT[r.id].sell * r.n * 3 + 30;
  function deliver(k) {
    const f = F(), r = f.req, v = reward(r); take(f.sel, r.n); f.gold += v; fr(k, 150); xp(5); r.done = 1; H.save(); sfx('done'); try { H.cheer(); } catch (e) { }
    const s = ['太谢谢你了！', 'tài xièxie nǐ le', 'Cảm ơn cháu nhiều lắm!']; see(s[0], s[1], s[2]);
    modal(`<h3>📋 ${who(k)}</h3>${sayL(s, 1)}<p>+${v}元 · ❤️ +150</p><button class="fw-btn" data-k="x">不客气！ Không có gì ▸</button>`); say(s[0]);
  }
  function board() {
    const f = F(), r = f.req;
    if (!r || r.done) return modal(`<h3>📋 公告栏 <span class="py">gōnggàolán</span> · Bảng việc</h3><p>Hôm nay hết việc rồi, mai quay lại nhé.</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const it = IT[r.id], n = NUM[r.n], s = [`${NPCS[r.k].n}：我要${n[0]}个${it.hz}。`, `${NPCS[r.k].py}: wǒ yào ${n[1]} gè ${it.py}`, `${NPCS[r.k].vi.split(' · ')[0]}: Tôi cần ${r.n} ${it.vi}.`];
    modal(`<h3>📋 公告栏 <span class="py">gōnggàolán</span> · Bảng việc làng</h3>${sayL(s)}<p>报酬 <span class="py">bàochou</span> (tiền công): <b>${reward(r)}元</b> · ❤️ +150 · ${r.acc ? 'hạn tới ngày ' + (((r.d + 2) % 28) + 1) : 'nhận trong hôm nay'}</p>${r.acc ? '<p>✅ Đã nhận. Cầm đủ hàng trên tay rồi tới nói chuyện với người nhờ (có dấu ?).</p>' : '<button class="fw-btn" data-k="acc">接受 jiēshòu · Nhận việc</button>'}<button class="fw-btn alt" data-k="x">Đóng</button>`);
    say(s[0].split('：')[1]); see('我要', 'wǒ yào', 'tôi cần, tôi muốn'); see(n[0], n[1], String(r.n));
  }
  function shop() {
    const f = F(), se = season().i, list = Object.values(IT).filter(x => x.seedOf && IT[x.seedOf].se === se);
    modal(`<h3>🏪 商店 <span class="py">shāngdiàn</span> · Tiệm bà Lưu · 💰 ${f.gold}元</h3><p class="py">Mùa ${SEASONS[se][0]} ${SEASONS[se][1]} · hạt nào chỉ trồng được mùa đó · chạm dòng chữ nhỏ để xem nghĩa</p><div class="fw-shop">${list.map(s => { const c = IT[s.seedOf]; return `<div class="fw-it"><img src="${icon(c.id)._url}"><div><b class="zh">${s.hz}</b> <span class="py">${s.py}</span><small class="rv" data-k="rv"><em>👁 nghĩa?</em><span>${esc(s.vi)} · ${c.days} ngày · bán ${c.sell}元</span></small></div><button data-k="buy" data-id="${s.id}" data-n="1" ${f.gold < s.price ? 'disabled' : ''}>${s.price}元</button><button data-k="buy" data-id="${s.id}" data-n="5" ${f.gold < s.price * 5 ? 'disabled' : ''}>×5</button></div>`; }).join('')}</div><button class="fw-btn alt" data-k="x">再见 · Tạm biệt</button>`);
    say('欢迎');
  }
  function buy(id, n) { const f = F(), s = IT[id]; if (f.gold < s.price * n) return; if (!add(id, n)) return; f.gold -= s.price * n; sfx('xp'); say(s.hz); H.save(); shop(); }
  function bun() { const f = F(); if (f.gold < 30) return toast('Không đủ tiền'); if (!add('baozi', 1)) return; f.gold -= 30; sfx('xp'); say('包子'); H.save(); toast('🥟 包子 bāozi +1 · cầm trên tay rồi bấm nút vàng để ăn (吃)'); }
  function xmasTree() {
    const f = F(), open = f.xmasGift !== f.day; snd('bell');
    modal(`<h3>🎄 圣诞树 <span class="py">Shèngdànshù</span> · Cây thông Noel của làng</h3>${sayL(['圣诞快乐！新年快乐！', 'Shèngdàn kuàilè! Xīnnián kuàilè!', 'Giáng sinh vui vẻ! Chúc mừng năm mới!'])}
      <p class="py">Từ vựng Giáng sinh (chạm để nghe):</p><div class="fw-chips">${XWORDS.map(w => `<button data-k="sayw" data-hz="${esc(w[0])}"><span class="zh">${esc(w[0])}</span><small>${esc(w[1])} · ${esc(w[2])}</small></button>`).join('')}</div>
      <div class="fw-row">${open ? '<button class="fw-btn" data-k="xgift">🎁 Mở quà dưới gốc cây (礼物)</button>' : '<p>🎁 Hôm nay mở quà rồi, mai quay lại nhé!</p>'}<button class="fw-btn alt" data-k="x">Đóng</button></div>`);
    say('圣诞快乐'); XWORDS.forEach(w => { if (!f.seen[w[0]]) see(w[0], w[1], w[2]); });
  }
  function xgift() {
    const f = F(); if (f.xmasGift === f.day) return; const pool = [['pingguo', 2], ['tang', 3], ['s_caomei', 3], ['baozi', 2], ['s_xigua', 2], ['s_nangua', 1]], [id, n] = pool[hn('xg' + f.day) % pool.length];
    if (!add(id, n)) return; f.xmasGift = f.day; f.gold += 50; xp(2); H.save(); snd('bell'); burst(34.5, 12.5, ['#ffd23f', '#ff3b30', '#fff', '#34c759'], 24, { up: 120, sp: 120, life: 1 }); try { H.cheer(); } catch (e) { }
    modal(`<h3>🎁 圣诞礼物 <span class="py">Shèngdàn lǐwù</span> · Quà Giáng sinh</h3><div class="fw-row"><img class="ic48" src="${icon(id)._url}"><div><span class="zh big2">${IT[id].hz}</span> <span class="py">${IT[id].py}</span><div>${esc(IT[id].vi)} ×${n} · +50元</div></div></div>${sayL(['谢谢圣诞老人！', 'xièxie Shèngdàn lǎorén', 'Cảm ơn ông già Noel!'], 1)}<button class="fw-btn" data-k="x">Tuyệt! ▸</button>`); say(IT[id].hz);
  }
  function sign(k) { const b = BLD[k]; modal(`<h3>🪧 Biển hiệu</h3><p class="zh" style="font-size:44px;text-align:center;margin:4px">${b[0]}</p><p style="text-align:center" class="py">${b[1]}</p><p style="text-align:center" class="rv" data-k="rv"><em>👁 chạm để xem nghĩa</em><span><b>${b[2]}</b></span></p><button class="fw-btn alt" data-k="x">Đóng</button>`); say(b[0]); see(b[0], b[1], b[2]); }
  function sentences() { const out = []; CH.filter(c => F().st.done[c.u]).forEach(c => ((UNIT(c.u) || {}).s || []).forEach(s => { const [hz, py, vi] = s.split('|'); out.push({ hz: hz.replace(/\//g, ''), py, vi }); })); return out.length >= 3 ? out : BASIC.map(([hz, py, vi]) => ({ hz, py, vi })); }
  function mail() {
    const f = F(); if (f.mail && f.mail.read && f.mail.d === f.day) return modal(`<h3>✉️ 邮箱 <span class="py">yóuxiāng</span></h3><p>Hôm nay đọc thư rồi. ${sayL(['明天见！', 'míngtiān jiàn', 'Mai gặp lại!'])}</p><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const ss = sentences(), s = ss[hn('m' + f.day) % ss.length], os = shuf([s, ...shuf(ss.filter(x => x.vi !== s.vi)).slice(0, 2)]);
    Q = { mail: true, s, os, answered: false };
    modal(`<h3>✉️ Thư hôm nay</h3><div class="fw-two"><div class="fw-q"><div class="big" style="font-size:30px">${esc(s.hz)}</div><div class="py">${esc(s.py)}</div><button class="fw-say" data-k="says">🔊</button><p>Thư viết gì?</p></div><div class="fw-opts">${os.map((o, i) => `<button class="fw-opt" data-k="mans" data-i="${i}">${esc(o.vi)}</button>`).join('')}<div class="fw-fb"></div></div></div>`);
    setTimeout(() => say(s.hz), 250);
  }
  function mans(i) {
    if (!Q || Q.answered) return; Q.answered = true; const f = F(), ok = Q.os[i] === Q.s, bs = el.querySelectorAll('.fw-opt');
    Q.os.forEach((x, k) => { if (x === Q.s) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no');
    f.mail = { d: f.day, read: true }; if (ok) { f.gold += 30; xp(2); } see(Q.s.hz, Q.s.py, Q.s.vi); H.save(); sfx(ok ? 'ok' : 'no');
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Hiểu thư rồi! +30元' : '❌ Nghĩa đúng: ' + esc(Q.s.vi)) + '<button class="fw-btn" data-k="x">Xong</button>';
  }
  function book() {
    const f = F(), all = Object.entries(f.seen).sort((a, b) => b[1].d - a[1].d || b[1].n - a[1].n);
    modal(`<h3>📖 Sổ từ · ${all.length} từ đã gặp · bài học ${Math.min(f.st.ch, CH.length)}/${CH.length}</h3><p class="py">Chạm để nghe. Số nhỏ = số lần đã gặp trong game.</p><div class="fw-chips">${all.map(([hz, o]) => `<button data-k="sayw" data-hz="${esc(hz)}"><span class="zh">${esc(hz)}</span><small>${esc(o.py)} · ${esc(o.vi)} · ${o.n}</small></button>`).join('') || '<p>Chưa có từ nào.</p>'}</div><button class="fw-btn alt" data-k="x">Đóng</button>`);
  }

  /* ---------- bài học Hán ngữ (nhiệm vụ ❗) ---------- */
  function lesson(ci) {
    const f = F(), c = CH[ci], u = UNIT(c.u);
    if (!u) return modal(`<h3>Chưa tải được bài</h3><button class="fw-btn alt" data-k="x">Đóng</button>`);
    const ps = parts(u), pi = f.st.part || 0;
    if (pi === 0 && !f.st.seenIntro) return modal(`<h3>${who(c.who)} · Bài ${ci + 1}: ${esc(c.t)}</h3><p class="story">${c.intro}</p><p class="py">Bài ${u.b} sách Hán ngữ: ${esc(u.t)} · ${ps.length} phần${(window.DIALOG || {})[u.id] ? ' + hội thoại' : ''} · thưởng 100元 + ❤️100</p><button class="fw-btn" data-k="les" data-i="${ci}" data-a="go">Bắt đầu học ▸</button><button class="fw-btn alt" data-k="x">Để lát nữa</button>`);
    if (pi < ps.length) return teach(ci, pi, 0);
    return dialog(ci, 0);
  }
  function teach(ci, pi, wi) {
    const c = CH[ci], ps = parts(UNIT(c.u)), W = ps[pi], w = W[wi];
    if (!w) return quiz(ci, pi);
    SC = { ci, pi, wi }; see(w.hz, w.py, w.vi);
    const dots = W.map((_, i) => `<i class="${i <= wi ? 'on' : ''}"></i>`).join('');
    modal(`<h3>${who(c.who)} dạy · phần ${pi + 1}/${ps.length} <span class="dots">${dots}</span></h3><div class="fw-two"><div class="fw-q"><div class="big">${esc(w.hz)}</div><div class="py lg">${esc(w.py)}</div><button class="fw-say" data-k="sayw" data-hz="${esc(w.hz)}">🔊</button></div>
      <div><div class="vi">${esc(w.vi)}</div>${hv(w.hz)}<p class="tip">Nghe và đọc to theo 2 lần.</p><button class="fw-btn" data-k="tnext">${wi + 1 < W.length ? 'Từ tiếp ▸' : 'Kiểm tra phần này ▸'}</button></div></div>`);
    setTimeout(() => say(w.hz), 200);
  }
  function hv(hz) { const t = [...hz].map(ch => (window.HV || {})[ch]).filter(Boolean); return t.length ? `<p class="py">Hán Việt: ${esc(t.join(' '))}</p>` : ''; }
  function quiz(ci, pi) {
    const c = CH[ci], ps = parts(UNIT(c.u)), W = ps[pi], prev = ps.slice(0, pi).flat();
    const qs = shuf(W).concat(shuf(prev).slice(0, 2)).slice(0, Math.min(6, W.length + 2)), pool = ps.flat().concat(learnedList());
    let i = 0, ok = 0;
    const next = () => {
      if (i >= qs.length) {
        const pass = ok >= Math.ceil(qs.length * .7);
        if (pass) { const f = F(); W.forEach(w => f.st.learned[w.hz] = 1); f.st.part = pi + 1; f.gold += 20; xp(4); H.save(); sfx('done'); }
        const more = pi + 1 < ps.length ? 'Học phần tiếp ▸' : ((window.DIALOG || {})[c.u] ? 'Sang hội thoại ▸' : 'Hoàn thành bài ▸');
        return modal(`<h3>${pass ? '🎉 Qua phần ' + (pi + 1) + ' · +20元' : '😅 Chưa qua'}</h3><p>Đúng <b>${ok}/${qs.length}</b> câu.${pass ? '' : ' Ôn lại các từ rồi thử lần nữa.'}</p>
          <div class="fw-row">${pass ? `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="cont">${more}</button>` : `<button class="fw-btn" data-k="les" data-i="${ci}" data-a="retry" data-p="${pi}">Học lại phần này</button>`}<button class="fw-btn alt" data-k="x">Đi làm ruộng đã</button></div>`);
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
    Q.os.forEach((x, k) => { if (x[1] === Q.right) bs[k].classList.add('ok'); }); if (!ok) bs[i].classList.add('no'); sfx(ok ? 'ok' : 'no'); say(Q.right);
    el.querySelector('.fw-fb').innerHTML = (ok ? '✅ Nói đúng rồi! Đọc to theo nhé' : '❌ Câu đúng là ô màu xanh, đọc theo nhé') + '<button class="fw-btn" data-k="dnext">Tiếp ▸</button>';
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
    words(UNIT(c.u)).forEach(w => { f.st.learned[w.hz] = 1; see(w.hz, w.py, w.vi); });
    f.st.done[c.u] = 1; f.st.ch = Math.max(f.st.ch, ci + 1); f.st.part = 0; f.st.seenIntro = 0; f.gold += 100; fr(c.who, 100); xp(10);
    try { const t = H.S.tutor = H.S.tutor || {}; t.passed = t.passed || {}; t.passed[c.u] = 1; t.lesson = (CH[ci + 1] || c).u; } catch (e) { }
    H.save(); sfx('done'); try { H.cheer(); } catch (e) { }
    const nx = CH[ci + 1];
    modal(`<h3>🎉 Xong bài ${ci + 1}: ${esc(c.t)}</h3><p class="story">${c.outro}</p><p>+100元 · ❤️ ${esc(NPCS[c.who].n)} +100 · dân làng sẽ nói thêm các câu của bài này</p>${nx ? `<p>📖 Bài tiếp: <b>${esc(nx.t)}</b> với <b>${esc(NPCS[nx.who].n)}</b> (${esc(NPCS[nx.who].vi.split(' · ')[1] || '')}) có dấu ❗.</p>` : ''}<button class="fw-btn" data-k="x">Tuyệt! ▸</button>`);
  }

  /* ---------- giao diện ---------- */
  function css() {
    if (document.getElementById('farmCss')) return;
    const s = document.createElement('style'); s.id = 'farmCss';
    s.textContent = `
#farm{position:fixed;inset:0;z-index:60;background:#2f7d32;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:system-ui,sans-serif;color:#2b2112}
#farm canvas{position:absolute;inset:0;image-rendering:pixelated}
#farm .zh{font-family:"Noto Serif SC",serif}
#farm .fw-top{position:absolute;top:calc(6px + env(safe-area-inset-top));left:calc(8px + env(safe-area-inset-left));right:calc(8px + env(safe-area-inset-right));display:flex;gap:8px;align-items:flex-start;pointer-events:none}
#farm .fw-hud{display:flex;gap:10px;align-items:center;background:rgba(255,248,230,.95);border:3px solid #7a5a2b;border-radius:12px;padding:5px 10px;font-size:13px;white-space:nowrap}
#farm .fw-hud .g{background:#ffd34d;border-radius:10px;padding:2px 8px;font-weight:800;color:#5a3b00}
#farm .fw-quest{background:rgba(0,0,0,.5);color:#fff;border-radius:10px;padding:5px 9px;font-size:12.5px;line-height:1.4;max-width:44vw}
#farm .fw-x{pointer-events:auto;width:42px;height:42px;border-radius:12px;border:3px solid #7a5a2b;background:#fff8e6;font-size:18px;flex:none}
#farm .fw-top .fw-x:nth-of-type(1){margin-left:auto}
#farm .fw-a{position:absolute;right:calc(18px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));width:86px;height:86px;border-radius:50%;border:4px solid #7a5a2b;background:#ffd34d;font-weight:900;font-size:22px;color:#5a3b00;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 5px 0 #b08a1c;padding:0}
#farm .fw-a span{font-size:11px;font-weight:800;line-height:1.1;margin-top:1px;max-width:80px;text-align:center}
#farm .fw-a.dim{opacity:.55}#farm .fw-a:active{transform:translateY(3px);box-shadow:0 2px 0 #b08a1c}
#farm .fw-en{z-index:0;position:absolute;right:calc(112px + env(safe-area-inset-right));bottom:calc(18px + env(safe-area-inset-bottom));width:16px;height:86px;border:3px solid #7a5a2b;border-radius:8px;background:#3b2a14;overflow:hidden;pointer-events:none}
#farm .fw-en i{position:absolute;left:0;right:0;bottom:0;background:linear-gradient(#7ee05a,#3fae2a);display:block}
#farm .fw-en.low i{background:#e0322b}
#farm .fw-en b{position:absolute;top:-1px;left:0;right:0;text-align:center;font-size:9px;color:#fff;z-index:1;font-family:"Noto Serif SC",serif}
#farm .fw-bar{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));display:flex;gap:3px;background:rgba(122,90,43,.92);padding:4px;border-radius:10px;border:2px solid #4a2f17}
#farm .sl{position:relative;width:min(38px,calc((100vw - 250px)/12));height:min(38px,calc((100vw - 250px)/12));min-width:26px;min-height:26px;border:2px solid #c9a86a;background:#f3dfb0;border-radius:6px;padding:0;display:flex;align-items:center;justify-content:center}
#farm .sl.on{border-color:#e53935;box-shadow:0 0 0 2px #ffd23f inset}
#farm .sl img{width:80%;height:80%;image-rendering:pixelated}
#farm .sl b{position:absolute;right:1px;bottom:0;font-size:10px;color:#fff;text-shadow:0 0 2px #000,0 0 2px #000}
#farm .sl i{position:absolute;left:2px;bottom:2px;height:3px;background:#3d8fd6;border-radius:2px}
#farm .fw-name{position:absolute;left:50%;bottom:calc(60px + env(safe-area-inset-bottom));transform:translate(-50%,6px);background:#fff8e6;border:2px solid #7a5a2b;border-radius:10px;padding:3px 10px;font-size:14px;opacity:0;transition:.2s;pointer-events:none;white-space:nowrap}
#farm .fw-name.on{opacity:1;transform:translate(-50%,0)}#farm .fw-name .zh{font-size:18px}
#farm .fw-toast{position:absolute;left:50%;top:64px;transform:translate(-50%,-10px);background:#fff8e6;border:3px solid #7a5a2b;border-radius:12px;padding:6px 12px;font-weight:700;font-size:14px;opacity:0;transition:.25s;pointer-events:none;max-width:80vw;text-align:center}
#farm .fw-toast.on{opacity:1;transform:translate(-50%,0)}
#farm .fw-m{position:absolute;inset:0;background:rgba(20,12,0,.5);display:flex;align-items:center;justify-content:center;padding:10px}
#farm .fw-card{background:#fffdf4;border:4px solid #7a5a2b;border-radius:18px;padding:12px 16px;width:min(700px,96vw);max-height:94vh;overflow:auto;box-shadow:0 6px 0 #4a2f17}
#farm .fw-card h3{margin:0 0 6px;font-size:16px}
#farm .fw-two{display:grid;grid-template-columns:minmax(150px,1fr) 1.5fr;gap:14px;align-items:center}
@media (max-aspect-ratio:1/1){#farm .fw-two{grid-template-columns:1fr}}
#farm .fw-q{text-align:center}
#farm .big{font-family:"Noto Serif SC",serif;font-size:54px;line-height:1.1}
#farm .big2{font-size:26px}
#farm .py{color:#8a6a35;font-size:13px}#farm .py.lg{font-size:18px}
#farm .vi{font-size:20px;font-weight:700}#farm .vi2{font-size:15px;color:#3d3220}
#farm .rv{cursor:pointer}#farm .rv span{display:none}#farm .rv em{color:#a08a5a;font-size:12.5px}#farm .rv.on span{display:inline}#farm .rv.on em{display:none}
#farm .story{font-size:15px;line-height:1.5;background:#fff4d6;border-left:4px solid #d9a441;padding:8px 10px;border-radius:8px}
#farm .tip{color:#7a6440;font-size:13px}
#farm .hearts{font-size:12px;font-weight:600;color:#c2185b}
#farm .dots i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#e6d7aa;margin:0 1px}#farm .dots i.on{background:#43a047}
#farm .fw-line{background:#fff;border:2px solid #e6d7aa;border-radius:12px;padding:6px 12px;margin:6px 0}
#farm .fw-opts{display:grid;gap:7px}
#farm .fw-opt{min-height:46px;border:2px solid #d9c898;background:#fff;border-radius:12px;font-size:15.5px;padding:6px 12px;text-align:left;color:#2b2112}
#farm .fw-opt .zh{font-size:20px}
#farm .fw-opt.ok{border-color:#2e9d4a;background:#e5f7e8}#farm .fw-opt.no{border-color:#e0322b;background:#fde8e6}
#farm .fw-fb{font-weight:700;text-align:center;min-height:4px}
#farm .fw-btn{min-height:46px;border:0;border-radius:12px;padding:0 16px;font-weight:800;font-size:15px;background:#3d9be0;color:#fff;box-shadow:0 3px 0 #1f6aa3;width:100%;margin-top:8px}
#farm .fw-btn.alt{background:#f1e2b8;color:#4a3410;box-shadow:0 3px 0 #c9b27a}
#farm .fw-row{display:flex;gap:8px;align-items:center}#farm .fw-row.wrap{flex-wrap:wrap}#farm .fw-row.wrap .fw-btn{flex:1 1 180px}
#farm .fw-say{border:0;background:#ffe9a8;border-radius:50%;width:46px;height:46px;font-size:21px;flex:none}
#farm .fw-say.sm{width:36px;height:36px;font-size:17px}
#farm .fw-say.lg{width:76px;height:76px;font-size:34px}
#farm .ic48{width:48px;height:48px;image-rendering:pixelated}
#farm .fw-shop{display:grid;grid-template-columns:1fr 1fr;gap:7px}
@media (max-width:520px){#farm .fw-shop{grid-template-columns:1fr}}
#farm .fw-it{display:flex;align-items:center;gap:8px;background:#fff;border:2px solid #e6d7aa;border-radius:12px;padding:6px 8px}
#farm .fw-it img{width:32px;height:32px;image-rendering:pixelated}#farm .fw-it div{flex:1;font-size:14px}#farm .fw-it b.zh{font-size:18px}#farm .fw-it small{display:block;color:#7a6440;font-size:12px}
#farm .fw-it button{min-height:40px;border:0;border-radius:10px;padding:0 9px;font-weight:800;background:#ffd34d;color:#5a3b00}
#farm .fw-it button:disabled{background:#e9e3d2;color:#9a8f72}
#farm .fw-list{display:grid;gap:4px;max-height:34vh;overflow:auto}#farm .fw-list div{display:flex;align-items:center;gap:6px;background:#fff;border-radius:8px;padding:3px 8px}#farm .fw-list img{width:24px;height:24px;image-rendering:pixelated}#farm .fw-list b,#farm .fw-list small{margin-left:auto}
#farm .fw-chips{display:flex;flex-wrap:wrap;gap:6px;max-height:46vh;overflow:auto}
#farm .fw-chips button{border:2px solid #e6d7aa;background:#fff;border-radius:10px;padding:4px 9px;text-align:center;min-height:44px}
#farm .fw-chips .zh{font-size:20px;display:block}#farm .fw-chips small{font-size:11px;color:#7a6440}
#farm .fw-rot{position:absolute;inset:0;background:rgba(20,40,20,.9);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:20px;z-index:5}
#farm .fw-rot[hidden],#farm .fw-m[hidden]{display:none}
#farm .fw-rot .ph{font-size:54px;animation:fwR 1.6s infinite}@keyframes fwR{50%{transform:rotate(90deg)}}
#farm .fw-cut{position:absolute;inset:0;z-index:20;background:#000}
#farm .fw-cut canvas{position:absolute;inset:0;width:100%;height:100%}
#farm .fw-cut .cap{position:absolute;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(720px,90vw);background:rgba(0,0,0,.62);color:#fff;padding:12px 16px;border-radius:14px;font-size:17px;line-height:1.55;min-height:52px}
#farm .fw-cut .tap{position:absolute;right:calc(20px + env(safe-area-inset-right));bottom:4px;color:#ccc;font-size:11px}
#farm .fw-cut .skip{position:absolute;top:calc(10px + env(safe-area-inset-top));right:calc(10px + env(safe-area-inset-right));background:rgba(255,255,255,.2);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:10px;padding:8px 12px;font-size:13px}
#gStart.xmas{background:linear-gradient(#21305f 0%,#5d6fa8 48%,#eef5fb 48%,#d8e4ee 100%)}
#gStart .snow{position:absolute;inset:0;pointer-events:none;overflow:hidden}#gStart .snow i{position:absolute;top:-10px;width:5px;height:5px;border-radius:50%;background:#fff;opacity:.85;animation:gsn linear infinite}
@keyframes gsn{to{transform:translate(30px,110vh)}}
body.gameonly>*:not(#gStart):not(#farm):not(#toast):not(#fx):not(script):not(style){display:none!important}
body.gameonly{background:#1e3d1f}
#gStart{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:20px;background:linear-gradient(#5db7ff 0%,#a8dcff 45%,#78c257 45%,#4f9a3a 100%);font-family:system-ui,sans-serif;z-index:50}
#gStart .box{background:#fffdf4;border:4px solid #7a5a2b;border-radius:20px;padding:20px 22px;max-width:520px;width:100%;text-align:center;box-shadow:0 8px 0 #4a2f17}
#gStart h1{margin:0;font-size:26px;color:#5a3b00}#gStart .zh{font-family:"Noto Serif SC",serif;font-size:34px;color:#b3261e;letter-spacing:4px}
#gStart p{color:#5a4a2a;margin:8px 0}
#gStart .go{display:block;width:100%;min-height:56px;border:0;border-radius:16px;background:#ffd34d;color:#4a3000;font-weight:900;font-size:18px;box-shadow:0 4px 0 #b08a1c;margin-top:12px}
#gStart .old{display:inline-block;margin-top:12px;font-size:12px;color:#8a7a5a;background:none;border:0;text-decoration:underline;min-height:32px}
.fmc{background:linear-gradient(160deg,#6fbf4a,#3d8f2f);color:#fff;border:0}.fmc h2{color:#fff;margin:0}.fmc .st{color:#eaffdf}
.fmc .fmc-top{display:flex;gap:12px;align-items:center}.fmc .fmc-ic{font-size:40px}
.fmc .fmc-go{background:#ffd34d;color:#4a3000;margin-top:10px;width:100%;min-height:48px;border:0;border-radius:14px;font-weight:800;font-size:15px}
`;
    document.head.appendChild(s);
  }
  function onClick(e) {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; if (k !== 'rv') sfx('tap');
    if (k === 'close') return close();
    if (k === 'x') { Q = null; SC = null; return modal(''); }
    if (k === 'rv') { b.classList.add('on'); return; }
    if (k === 'slot') { const f = F(), i = +b.dataset.i; f.sel = i; bar(); if (f.inv[i]) nameTag(f.inv[i].id); return; }
    if (k === 'book') return modalOpen ? null : book();
    if (k === 'mus') { const f = F(); f.music = f.music === 0 ? 1 : 0; b.textContent = f.music ? '🎵' : '🔇'; if (f.music) musicStart(); H.save(); return toast(f.music ? '🎵 Bật nhạc' : '🔇 Tắt nhạc'); }
    if (k === 'cutskip') { CUT && cutEnd(); return; }
    if (k === 'xgift') return xgift();
    if (k === 'intro') return intro(+b.dataset.s);
    if (k === 'next') { const q = Q; Q = null; return q && q.done && q.done(q.res); }
    if (k === 'ans') return answer(+b.dataset.i);
    if (k === 'mans') return mans(+b.dataset.i);
    if (k === 'dans') return dans(+b.dataset.i);
    if (k === 'qans') {
      if (!Q || Q.answered) return; Q.answered = true; const i = +b.dataset.i, o = Q.os[i], bs = el.querySelectorAll('.fw-opt');
      Q.os.forEach((x, j) => { if (x.ok) bs[j].classList.add('ok'); }); if (!o.ok) bs[i].classList.add('no'); sfx(o.ok ? 'ok' : 'no');
      el.querySelector('.fw-fb').innerHTML = (o.ok ? '✅ Chính xác!' : '❌ Đáp án đúng là ô xanh') + `<button class="fw-btn" data-k="fin" data-i="${Q.ci}">Hoàn thành bài ▸</button>`; return;
    }
    if (k === 'fin') { Q = null; return finish(+b.dataset.i); }
    if (k === 'say') return Q && say(Q.w.hz);
    if (k === 'sayw') return say(b.dataset.hz);
    if (k === 'says') return Q && Q.s && say(Q.s.hz);
    if (k === 'tnext') { const s = SC; return s && teach(s.ci, s.pi, s.wi + 1); }
    if (k === 'dnext') { const s = SC; Q = null; return s && dialog(s.ci, s.li + 1); }
    if (k === 'les') { const ci = +b.dataset.i, a = b.dataset.a, f = F(); if (a === 'go') { f.st.seenIntro = 1; H.save(); } if (a === 'retry') return teach(ci, +b.dataset.p, 0); return lesson(ci); }
    if (k === 'shop') return shop();
    if (k === 'bun') return bun();
    if (k === 'buy') return buy(b.dataset.id, +b.dataset.n || 1);
    if (k === 'acc') { const f = F(); f.req.acc = 1; f.req.d = f.day; H.save(); sfx('ok'); say('接受'); see('接受', 'jiēshòu', 'nhận, chấp nhận'); return board(); }
    if (k === 'eat') return eat();
    if (k === 'sleep') return endDay(false);
    if (k === 'day') return newDay(F().t >= DAYEND);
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
    window.addEventListener('keydown', e => {
      if (!el || el.hidden) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      if (k === ' ' || k === 'e' || k === 'Enter') { if (!modalOpen) act(); return; }
      if (k === 'Escape') { if (modalOpen) { Q = null; modal(''); } else close(); return; }
      const si = '1234567890-='.indexOf(k); if (si >= 0 && !modalOpen) { const f = F(); f.sel = si; bar(); if (f.inv[si]) nameTag(f.inv[si].id); return; }
      keys[k] = true;
    });
    window.addEventListener('keyup', e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; keys[k] = false; });
    window.addEventListener('resize', resize);
  }
  function open() {
    H = window.HOCX; if (!H) return; css();
    if (!MAP) { MAP = buildMap(); paintBG(); initNpc(); initCre(); }
    musicStart();
    const f = F();
    if (!f.obj) { f.obj = {}; genDebris(f, 70, true); spawnForage(f); newReq(f); f.mail = { d: f.day, read: false }; H.save(); }
    el = document.getElementById('farm');
    if (!el) {
      el = document.createElement('div'); el.id = 'farm';
      el.innerHTML = `<canvas></canvas><div class="fw-top"><div class="fw-hud"></div><div class="fw-quest"></div><button class="fw-x" data-k="mus" aria-label="Nhạc">🎵</button><button class="fw-x" data-k="book" aria-label="Sổ từ">📖</button><button class="fw-x" data-k="close" aria-label="Thoát">✕</button></div>
        <div class="fw-name"></div><div class="fw-bar"></div><div class="fw-en"><b>体</b><i></i></div>
        <button class="fw-a" aria-label="Làm việc">A<span></span></button><div class="fw-toast"></div><div class="fw-m" hidden></div>
        <div class="fw-rot" hidden><div class="ph">📱</div><b>Xoay ngang điện thoại để chơi</b><button class="fw-btn alt" style="width:auto" data-k="rotok">Vẫn chơi màn dọc</button></div>`;
      document.body.appendChild(el); cv = el.querySelector('canvas'); g = cv.getContext('2d'); bind();
    }
    el.hidden = false; document.body.style.overflow = 'hidden';
    try { if (matchMedia('(pointer:coarse)').matches && el.requestFullscreen) el.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { })).catch(() => { }); } catch (e) { }
    P.x = f.pos.x; P.y = f.pos.y; resize(); bar();
    const mb = el.querySelector('[data-k=mus]'); if (mb) mb.textContent = f.music === 0 ? '🔇' : '🎵';
    if (!f.st.unlock.farm && !f.cutSeen) playCut();
    else if (!f.st.unlock.farm) { FADE = 1; NPC.wang.x = 46.5; NPC.wang.y = 11.6; ARR = 1; P.x = 53.5; P.y = 11.7; P.dir = 'l'; }
    else setTimeout(() => toast(matchMedia('(pointer:coarse)').matches ? 'Kéo màn hình để đi · chạm ô đồ để chọn · nút vàng để làm' : 'WASD đi · phím 1-9 chọn đồ · Space làm việc'), 500);
    cancelAnimationFrame(raf); last = 0; raf = requestAnimationFrame(render);
  }
  function close() {
    Q = null; SC = null; cancelAnimationFrame(raf); raf = 0; musicStop(); if (CUT) { CUT.d.remove(); CUT = null; } modal(''); try { H && H.save(); } catch (e) { }
    try { window.stopSay && stopSay(); } catch (e) { } try { document.fullscreenElement && document.exitFullscreen(); } catch (e) { }
    if (el) el.hidden = true; document.body.style.overflow = ''; start();
  }
  function start() { // trang học chỉ còn game
    H = window.HOCX; if (!H) return; css();
    if (H.S.classic) { document.body.classList.remove('gameonly'); const s = document.getElementById('gStart'); if (s) s.remove(); card(); return; }
    document.body.classList.add('gameonly');
    let s = document.getElementById('gStart'); if (!s) { s = document.createElement('div'); s.id = 'gStart'; document.body.appendChild(s); }
    const f = F(), se = season(), begun = f.st.unlock.farm;
    s.classList.toggle('xmas', XMAS);
    s.innerHTML = (XMAS ? '<div class="snow">' + Array.from({ length: 40 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-duration:${6 + (i * 7) % 9}s;animation-delay:-${(i * 13) % 10}s;width:${3 + i % 4}px;height:${3 + i % 4}px"></i>`).join('') + '</div>' : '') + `<div class="box" style="position:relative">${XMAS ? '<p style="margin:0 0 4px;color:#b3261e;font-weight:800">🎄 圣诞快乐 · Giáng sinh ở Thanh Sơn ❄️</p>' : ''}<div class="zh">青山村</div><h1>Nông trại Thanh Sơn</h1><p>${begun ? `Mùa ${SEASONS[se.i][1]} · ngày ${se.n} · 💰 ${f.gold}元 · 📖 ${Object.keys(f.seen).length} từ · bài học ${Math.min(f.st.ch, CH.length)}/${CH.length}` : 'Bạn không biết một chữ tiếng Trung nào. Một mảnh ruộng bỏ hoang ở ngôi làng giữa núi đang chờ bạn. Trồng rau, làm quen dân làng, và học tiếng Trung từ chính họ.'}</p>
      <button class="go" id="gGo">${begun ? '▶ Chơi tiếp' : '▶ Bắt đầu'}</button><p style="font-size:12px">Chơi màn hình ngang · bật tiếng</p><button class="old" id="gOld">Mở phần học cũ</button></div>`;
    s.querySelector('#gGo').onclick = open;
    s.querySelector('#gOld').onclick = () => { H.S.classic = 1; H.save(); start(); };
  }
  function card() { // chỉ hiện khi đang ở phần học cũ
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home || !H.S.classic) { const b = document.getElementById('farmCard'); if (b && H && !H.S.classic) b.remove(); return; } css();
    let box = document.getElementById('farmCard'); if (!box) { box = document.createElement('div'); box.id = 'farmCard'; box.className = 'card fmc'; home.insertBefore(box, home.firstChild); }
    box.innerHTML = `<div class="fmc-top"><div class="fmc-ic">🌾</div><div><h2>Nông trại Thanh Sơn</h2><p class="st">Game học tiếng Trung · ngày ${F().day}</p></div></div><button class="fmc-go" id="fmGo">▶ Quay lại chơi game</button>`;
    document.getElementById('fmGo').onclick = () => { H.S.classic = 0; H.save(); start(); };
  }
  return { open, close, card, start, _q: () => Q, _f: () => F(), _hint: () => hint(), _act: () => act(), _p: P };
})();
