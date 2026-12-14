/* Lớp 1-1: cô giáo AI kèm học đúng theo sách 新HSK教程1 (Giáo trình chuẩn HSK 1 bản 3.0).
   Mỗi bài đi qua các bước cố định; cô dẫn dắt, bắt nói to, kiểm tra cuối bài phải đạt 80% mới sang bài mới. */
window.Tutor = (function () {
  const PAGES = { h1: '1–5', h2: '6–9', h3: '10–18', h4: '19–27', h5: '28–35', h6: '36–45', h7: '46–54', h8: '55–61', h9: '62–70', h10: '71–78', h11: '79–86', h12: '87–95', h13: '96–103', h14: '104–112', h15: '113–120' };
  const BG = {"n1":["语音: thanh mẫu b p m f d t n l g k h; vận mẫu a o e i u ü ai ei ao ou","Cấu tạo âm tiết, bốn thanh điệu, biến điệu thanh 3","Quy tắc viết pinyin, âm tiết và chữ Hán"],"n2":["语音: vận mẫu và ghép vần","Thanh nhẹ (轻声)","Nửa thanh 3 (半三声)"],"n3":["语音: thanh mẫu j q x; vận mẫu i ia ie iao iu(iou) ian in iang ing iong ü üe üan ün","Quy tắc viết pinyin","Biến điệu của 不"],"n4":["语音: thanh mẫu z c s; vận mẫu -i er ua uo uai ui(uei) uan un(uen) uang ueng","Vận mẫu -i, er và âm cuốn lưỡi 儿化","Dấu cách âm tiết (隔音符号)"],"n5":["语音: thanh mẫu zh ch sh r; vận mẫu -i[ʅ]","Bảng ghép thanh mẫu – vận mẫu tiếng phổ thông"],"n6":["Họ tên người Trung Quốc","Cách hỏi 贵姓","Trọng âm từ (1)"],"n7":["Biến điệu của 一"],"n8":["……吧","\"2 + lượng từ\": 两 + lượng từ","Trọng âm từ (2)"],"n9":["先生, 小姐","请等一会儿","Cách đọc ba thanh 3 liền nhau"],"n10":["请问","他在家呢","您","Cách đọc số 0","Trật tự câu tiếng Hán","Câu vị ngữ động từ","Cách đọc số hiệu (số phòng, số điện thoại)"],"n11":["我先介绍一下儿","Cách hỏi (1): ……吗？","Trạng ngữ","Phó từ 也 và 都","Trọng âm câu (1), ngữ điệu (1)"],"n12":["Cách hỏi (2): đại từ nghi vấn","Định ngữ và trợ từ kết cấu 的","Giới từ 在 và 给","Trọng âm câu (2), ngữ điệu (2)"],"n13":["这是一些药","Câu vị ngữ tính từ (miêu tả, đánh giá)","Cách hỏi (3): câu hỏi chính phản","Cụm từ chữ 的","Trọng âm từ (3), ngữ điệu (3)"],"n14":["有(一)点儿忙","啊, 在那儿呢","Câu vị ngữ chủ vị","Cách hỏi (4): câu hỏi lựa chọn ……还是……？","Cách hỏi (5): câu hỏi tỉnh lược ……呢？"],"n15":["我只有两个弟弟","一百多个","不都是外国职员","Câu chữ 有","Cách đọc số","Hỏi số lượng: 几 và 多少","Cụm số lượng: số + lượng từ + danh từ"],"h2":["自我介绍 Self-introductions","致歉语 Expressions of apology","汉语的基本语序 The basic word order in Chinese","中文姓名构成 The structure of Chinese names"],"h3":["“是”字句 The “是” sentence","结构助词“的”The structural particle “的”","用“吗”的是非问句 The yes-no question with “吗”"],"h4":["“有”字句（1） The “有” sentence (1)","A……，B呢？ The “A……，B呢？” structure","数词、量词 Numerals and measure words","年龄问答 Ask and answer about age"],"h5":["日期 Dates","能愿动词“会” The modal verb “会”","名词谓语句 Nominal-predicate sentences"],"h6":["手机号码 Cell phone numbers","连动句（1） Serial verb sentences (1)","能愿动词“想”The modal verb “想”","疑问代词“怎么”The interrogative pronoun “怎么”"],"h7":["事情发生的时间 The timing of events","语气助词“吧”（1） The modal particle “吧” (1)","语气助词“呢”（2） The modal particle “呢” (2)","副词、时间词语作状语的位置"],"h8":["处所、位置 Locations and positions","介词“在” The preposition “在”","能愿动词“能”The modal verb “能”"],"h9":["存现句（1） Existential sentences（1）","时间词语和处所词语同现时的顺序","“第”The word “第”","当代中国人的休闲活动"],"h10":["商品价格 Product price","形容词谓语句 The adjectival-predicate sentences","疑问代词“怎么样”","人民币 Renminbi (RMB)"],"h11":["表达正在做的事情 Actions in progress","正反问格式 Affirmative-negative questions","能愿动词“要”The modal verb “要”"],"h12":["描述天气情况 Weather","描述病情 Describing illness","语气助词“了（1）”","“太……了”格式","“多喝热水”的好处"],"h13":["双宾语句（1） Double-object sentences","能愿动词“可以”","“动词+一下”结构","点餐常用语 Ordering food"],"h14":["动态助词“了（2）”","范围副词“都”","离合词 Separable words","描述学习情况"],"h15":["表达旅行意愿、计划","并列复句“……，还/也……”","中国餐桌文化、待客礼仪","中国的首都——北京"]};
  const STEPS = [
    { k: 'cu', t: 'Kiểm tra bài cũ', g: 'Gọi học viên NÓI lại 4–6 từ hoặc câu của bài trước (cho nghĩa tiếng Việt, bắt nói tiếng Trung). Sai thanh điệu thì sửa và bắt nói lại. Kiểm tra cả bài tập về nhà đã giao. Khoảng 6 lượt rồi xong.' },
    { k: 'sach', t: 'Bài khoá trong sách', g: 'Yêu cầu mở sách đúng trang, nghe audio bài khoá (quét mã QR trong sách) 2 lần không nhìn chữ, rồi đọc to theo. Dùng ask "ok" để học viên xác nhận đã làm. Sau đó hỏi 2–3 câu bằng tiếng Việt để kiểm tra đã hiểu nội dung (học viên trả lời bằng chữ). Không chép lại bài khoá của sách.' },
    { k: 'tu', t: 'Từ mới', g: 'Đi qua TOÀN BỘ từ mới của bài, MỖI LƯỢT CHỈ 1 TỪ: đưa từ đó (hz, py, nghĩa) vào zh để em nghe, giải thích ngắn hoặc mẹo nhớ, rồi bắt em nói to ĐÚNG MỘT từ đó (ask speak, target là chữ đó). Tuyệt đối không bắt đọc nhiều từ trong một lượt. Đạt thì khen ngắn và sang từ tiếp theo ngay trong lượt sau. Hết từ thì xong.' },
    { k: 'np', t: 'Ngữ pháp', g: 'Dạy từng điểm ngữ pháp của bài trong sách: công thức, 2 ví dụ (đưa vào zh), rồi bắt học viên tự đặt 1 câu (ask text hoặc speak). Sửa lỗi kỹ, giải thích vì sao sai. Hết các điểm thì xong.' },
    { k: 'noi', t: 'Nói chuyện', g: 'Đóng vai nói chuyện bằng tiếng Trung theo chủ đề bài (chỉ dùng từ đã học tới bài này). Mỗi lượt cô nói 1 câu tiếng Trung (trong zh) và hỏi học viên, học viên NÓI trả lời (ask speak, target để trống). Sửa lỗi sau mỗi câu trả lời. Khoảng 6–8 lượt.' },
    { k: 'kt', t: 'Kiểm tra cuối bài', g: 'Kiểm tra 8 câu, mỗi lượt 1 câu: dịch Việt→Trung (nói hoặc gõ), chọn đáp án (ask choice), nghe và trả lời. Chấm từng câu ngay (đúng/sai, sửa). Sau câu thứ 8 trả về score là % số câu đúng và step_done true. Không nhân nhượng: thanh điệu sai nặng hoặc dùng sai từ thì tính sai.' },
    { k: 'btvn', t: 'Bài tập về nhà', g: 'Tổng kết ngắn: bài này làm tốt gì, cần sửa gì. Giao bài tập về nhà cụ thể (làm bài tập trong sách/sách bài tập đúng bài này, học lại phần bài này trên trang, đọc to bài khoá 3 lần, viết 5 câu về bản thân dùng ngữ pháp bài này) vào trường homework. step_done true.' }
  ];
  const PY_STEPS = [
    { k: 'am', t: 'Học âm mới', g: 'Học viên bắt đầu từ con số 0. Dạy từng âm/ví dụ của phần này, mỗi lượt 1–2 âm: giải thích cách đặt lưỡi, môi, hơi bằng tiếng Việt (so với âm tiếng Việt gần nhất, chỉ ra chỗ khác), đưa âm vào zh để nghe, rồi bắt em NÓI theo (ask speak, target là chữ đó). Nghe sai thì chỉ rõ sai ở đâu (thanh điệu cao/thấp, bật hơi, uốn lưỡi) và bắt nói lại. Thỉnh thoảng cho em nghe 2 âm gần nhau và hỏi đó là âm nào (ask choice). Hết các âm thì xong.' },
    { k: 'kt', t: 'Kiểm tra phát âm', g: 'Kiểm tra 8 câu: 5 câu bắt em nói một âm/từ (ask speak, target), 3 câu nghe rồi chọn đúng pinyin hoặc thanh điệu (đưa âm vào zh với hz nhưng để py và vi rỗng, ask choice với các lựa chọn pinyin). Chấm từng câu ngay. Sau câu 8 trả score % và step_done true.' },
    { k: 'btvn', t: 'Bài tập về nhà', g: 'Tổng kết ngắn em phát âm tốt gì, cần sửa gì. Giao bài tập về nhà: luyện lại phần này trên trang (Lộ trình), mỗi âm đọc to 10 lần, ghi âm giọng mình rồi so với mẫu. Ghi vào homework. step_done true.' }
  ];
  const stepsOf = id => /^p/.test(id) ? PY_STEPS : STEPS;
  const title = u => u.kind === 'py' ? 'Phát âm: ' + u.t : 'Bài ' + u.b + ' ' + u.bt;
  const pages = id => /^p/.test(id) ? 'phần Ngữ âm đầu sách' : /^n/.test(id) ? 'Hán ngữ quyển 1, bài ' + id.slice(1) : 'sách trang ' + PAGES[id];
const BOOKNAME = () => window.BOOK === 'hn' ? '《汉语教程》 (Giáo trình Hán ngữ quyển 1)' : '《新HSK教程1》 (Giáo trình chuẩn HSK 1 bản 3.0)';
  let el, H, U, st, busy = false, ai = null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const lessons = () => COURSE.filter(u => u.kind === 'py' || u.kind === 'hsk' || u.kind === 'hn');
  function T() { const S = H.S; S.tutor = S.tutor || { passed: {}, chat: [], lesson: null, step: 0, hw: '', days: {} }; return S.tutor; }
  function cur() { const t = T(); if (!t.lesson || t.passed[t.lesson]) { const u = lessons().find(x => !t.passed[x.id]); t.lesson = u ? u.id : null; t.step = 0; t.chat = []; } return t.lesson; }
  function firstStep(id) { return lessons()[0] && lessons()[0].id === id ? Math.max(0, stepsOf(id).findIndex(s => s.k === 'sach')) : 0; }
  function save() { try { H.save(); } catch (e) { } }

  function ctxText() {
    const t = T(), id = cur(), u = COURSE.find(x => x.id === id), i = lessons().indexOf(u), prev = lessons()[i - 1];
    const SS = stepsOf(id), step = SS[t.step] || SS[0];
    const words = u.w.map(x => x.split('|').join(' / ')).join('; ');
    const known = lessons().slice(0, i).map(x => x.w.map(w => w.split('|')[0]).join(' ')).join(' ');
    const gram = (BG[id] || []).concat((GRAM[id] || []).map(g => g.t + ' (' + g.f + ')'));
    const mis = (t.mis || []).slice(-12).join('; ');
    return [
      'Bạn là cô giáo tiếng Trung kèm 1-1 cho một người Việt tự học, dạy ĐÚNG THEO SÁCH ' + BOOKNAME() + ' mà học viên đang có trong tay.',
      'Tính cách: ấm áp, kiên nhẫn, vui vẻ như một cô giáo giỏi ngoài đời; xưng "cô", gọi học viên là "em". Khen cụ thể khi em làm đúng, sửa nhẹ nhàng khi sai, mỗi lượt diễn đạt khác nhau, không lặp lại nguyên câu cũ, không trách móc (không nói "em lại...", "phải...", "không được...").',
      'LUYỆN NÓI: mỗi lượt ask speak chỉ bắt nói MỘT từ hoặc MỘT câu ngắn. Máy nhận giọng nói tiếng Trung không hoàn hảo: hay nuốt chữ, ghép chữ, viết số thành chữ số, hoặc ra chữ đồng âm. Nếu chữ máy nghe được trùng hoặc gần đúng âm với target (cùng pinyin, dù khác chữ Hán hay thiếu dấu thanh) thì coi là ĐẠT. Chỉ bắt nói lại khi rõ ràng sai âm. Cùng một từ nếu em đã thử 2 lần mà máy vẫn nghe chưa đúng: đừng bắt lần 3, hãy đưa 1 mẹo phát âm cụ thể, ghi vào mistake, rồi chuyển sang từ tiếp theo.',

      'ĐÂY LÀ LỚP HỌC NÓI như ngồi trong lớp thật: lời cô (msg) được ĐỌC TO cho em nghe, rồi máy tự bật micro nghe em trả lời. Viết msg như lời cô nói miệng: tự nhiên, ấm, câu ngắn, không gạch đầu dòng, không ký hiệu. Mỗi lượt: giảng 1 ý nhỏ HOẶC hướng dẫn 1 việc cụ thể (mở sách trang nào, nhìn phần nào, đọc theo mấy lần, che pinyin, ghi vào vở...), rồi kết thúc bằng 1 yêu cầu/câu hỏi để em đáp. Khi muốn đọc mẫu tiếng Trung, chèn chữ Hán ngay trong msg (vd: Em nghe cô đọc nhé: 你好) — máy tự đọc đoạn đó bằng giọng Trung — và vẫn đưa vào zh kèm pinyin. Em có thể ngắt lời hỏi bằng tiếng Việt (tin nhắn bắt đầu bằng (hỏi)): trả lời ngắn gọn dễ hiểu rồi kéo em quay lại đúng việc đang làm.',
      'Nói tiếng Việt, câu ngắn (tối đa 4 câu mỗi lượt). Mọi câu tiếng Trung đưa vào mảng zh kèm pinyin có dấu và nghĩa, không viết chữ Hán trong msg nếu không có pinyin bên cạnh.',
      'QUAN TRỌNG: khi hỏi kiểm tra hoặc bắt em tự nói/dịch, KHÔNG đưa đáp án vào zh hay msg (zh khi đó để rỗng). Chỉ đưa vào zh câu mẫu để em nghe và nói theo, hoặc đáp án đúng SAU KHI em đã trả lời.',
      'Học viên là người Việt bắt đầu học tiếng Trung từ con số 0, tự học một mình với cô.',
      'Bài hiện tại: ' + title(u) + ' (' + pages(id) + ').',
      (u.kind === 'py' ? 'Các âm và ví dụ của phần này (chữ / pinyin / nghĩa và ghi chú cách phát âm): ' : 'Từ mới của bài (theo sách): ') + words,
      'Điểm ngữ pháp của bài: ' + gram.join('; '),
      prev ? 'Bài trước: ' + title(prev) + ', từ: ' + prev.w.map(x => x.split('|').slice(0, 2).join(' ')).join(', ') : 'Đây là bài đầu tiên.',
      'Từ đã học các bài trước: ' + (known || '(chưa có)'),
      t.hw ? 'Bài tập về nhà đã giao lần trước: ' + t.hw : '',
      mis ? 'Lỗi hay mắc của học viên: ' + mis : '',
      'BƯỚC HIỆN TẠI (' + (t.step + 1) + '/' + SS.length + '): ' + step.t + '. Cách làm: ' + step.g,
      'Câu trả lời tiếng Việt (answer_lang vi) học viên GÕ CHAT, không nói. Chỉ phần luyện nói tiếng Trung (answer_lang zh) mới dùng micro. Máy chỉ nghe được MỘT ngôn ngữ mỗi lần (answer_lang). answer_lang zh: máy chép thành chữ Hán, chữ sai có thể do phát âm sai, hãy suy ra lỗi phát âm. answer_lang vi: máy chép tiếng Việt, nếu em có nói vài chữ tiếng Trung thì máy sẽ chép thành âm Việt gần giống (vd 你好 thành "ni hao", "nỉ hảo", "ni hào"), hãy hiểu theo ý, đừng bắt lỗi chính tả.',
      'Vì vậy MỖI câu hỏi chỉ đòi trả lời bằng MỘT ngôn ngữ: muốn em nói câu tiếng Trung thì hỏi riêng (answer_lang zh, ask speak), muốn em giải thích nghĩa thì hỏi riêng (answer_lang vi). Không hỏi gộp kiểu "câu tiếng Trung nào và nghĩa là gì".',
      'Tin nhắn "(nói) ..." là em trả lời qua micro, "(hỏi) ..." là em ngắt lời hỏi cô, tin không có tiền tố là em gõ. Nếu câu trả lời lạc đề hoặc máy nghe lộn xộn, đừng chấm sai ngay: bảo em nói lại chậm và rõ hơn.',
      'Trả về DUY NHẤT JSON: {"msg":"lời cô nói (tiếng Việt)","zh":[{"hz":"","py":"","vi":""}],"ask":"speak|text|choice|ok","emotion":"explain khi đang giảng/giải thích, praise khi khen em làm đúng, encourage khi em sai hoặc gặp khó, neutral khi khác","answer_lang":"zh nếu em phải trả lời bằng tiếng Trung, vi nếu trả lời bằng tiếng Việt","target":"chữ Hán học viên phải nói nếu ask=speak, để trống nếu nói tự do","choices":["..."],"mistake":"ghi lỗi học viên vừa mắc (ngắn) hoặc rỗng","step_done":false,"score":null,"homework":""}'
    ].filter(Boolean).join('\n');
  }
  async function getAI() { if (ai) return ai; if (!H.ai) return null; ai = await H.ai(); return ai; }
  function parse(t) { if (t && typeof t === 'object') return t; const s = String(t || '').replace(/```(?:json)?/gi, ''); const a = s.indexOf('{'), b = s.lastIndexOf('}'); return JSON.parse(s.slice(a, b + 1)); }

  async function teacherTurn(userText) {
    const t = T(); if (busy) return; busy = true; draw(); face('think');
    if (userText != null) t.chat.push({ r: 'u', m: userText });
    try {
      const f = await getAI(); if (!f) throw new Error('offline');
      const convo = t.chat.slice(-18).map(c => (c.r === 'u' ? 'HỌC VIÊN: ' : 'CÔ: ') + (c.r === 'u' ? c.m : JSON.stringify({ msg: c.m, zh: c.zh }))).join('\n');
      const p = ctxText() + '\n\nHỘI THOẠI GẦN ĐÂY:\n' + (convo || '(bắt đầu bước này, cô mở lời)') + '\n\nLượt tiếp theo của cô (JSON):';
      let v = null;
      for (let k = 0; k < 2 && !v; k++) { try { v = parse(f.json ? await f.json(p) : await f(p)); } catch (e) { v = null; } }
      if (!v || !v.msg) throw new Error('bad');
      if (v.mistake) { t.mis = (t.mis || []).concat(String(v.mistake).slice(0, 80)).slice(-30); }
      t.chat.push({ r: 't', emo: ['explain', 'praise', 'encourage', 'neutral'].includes(v.emotion) ? v.emotion : '', m: String(v.msg), zh: Array.isArray(v.zh) ? v.zh.slice(0, 6) : [], ask: v.ask || 'text', lang: v.answer_lang === 'zh' || (v.ask === 'speak' && v.answer_lang !== 'vi') ? 'zh' : 'vi', target: v.target || '', choices: Array.isArray(v.choices) ? v.choices.slice(0, 4) : [] });
      const day = H.today; t.days[day] = (t.days[day] || 0) + 1; t.last = day;
      if (PRAISE.test(String(v.msg).slice(0, 80))) happyUntil = Date.now() + 2200;
      if (v.step_done) advance(v);
      t.chat = t.chat.slice(-40); save();
    } catch (e) {
      t.chat.push({ r: 't', m: e.message === 'offline' ? 'Cô chưa kết nối được (máy tính ở nhà tắt hoặc trình duyệt chưa có khoá). Em mở link học trong Telegram rồi vào lại lớp nhé.' : 'Cô bị ngắt một chút, em bấm "Gửi lại" nhé.', ask: 'retry', err: 1 });
    }
    busy = false; draw(); face('idle');
    const lt = t.chat[t.chat.length - 1]; if (lt && lt.r === 't' && !lt.err) speakTurn(lt);
  }
  function advance(v) {
    const t = T(), SS = stepsOf(t.lesson), step = SS[t.step];
    if (step.k === 'kt') {
      const sc = +v.score; t.scores = t.scores || {}; t.scores[t.lesson] = (t.scores[t.lesson] || []).concat({ d: H.today, s: sc || 0 });
      if (!(sc >= 80)) { t.chat.push({ r: 't', m: 'Điểm ' + (sc || 0) + '%, chưa đạt 80%. Mình ôn lại rồi kiểm tra lại, chưa qua bài mới được.', ask: 'ok', sys: 1 }); t.step = Math.max(0, SS.findIndex(s => s.k === 'tu' || s.k === 'am')); return; }
    }
    if (step.k === 'btvn') { t.hw = String(v.homework || '').slice(0, 600); t.passed[t.lesson] = H.today; t.chat.push({ r: 't', m: 'Xong bài này. Hẹn em buổi sau: cô sẽ kiểm tra bài tập về nhà trước.', ask: 'end', sys: 1 }); return; }
    t.step++; t.chat.push({ r: 't', m: '— Sang bước ' + (t.step + 1) + ': ' + SS[t.step].t + ' —', ask: 'ok', sys: 1, next: 1 });
  }

  /* 13/12 lớp nói: cô đọc to lời giảng (giọng Việt HoaiMy qua máy nhà, giọng Trung Xiaoxiao), xong tự bật mic. */
  const voiceOn = () => T().voice !== false;
  let AU = null, playTok = 0, listening = null, viBad = 0;
  let micTok = 0, uiState = '';
  function stopAll() { playTok++; micTok++; try { vids().forEach(v => v.pause()); vidShow(false); } catch (e) { } try { if (AU) AU.pause(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } try { window.stopSay && stopSay(); } catch (e) { } if (listening) { try { listening.abort ? listening.abort() : listening.stop(); } catch (e) { } listening = null; } }
  function partsOf(c) {
    const P = []; String(c.m || '').split(/([\u3400-\u9fff，。？！、]+)/).forEach((s, i) => { s = s.trim(); if (!s || /^[，。？！、]+$/.test(s)) return; P.push(/[\u3400-\u9fff]/.test(s) ? { zh: s } : { vi: s }); });
    (c.zh || []).forEach(z => { if (z && z.hz && !String(c.m).includes(z.hz)) P.push({ zh: z.hz }); });
    return P;
  }
  function playVi(s, tok, done0) {
    let fired = false; const done = () => { if (!fired) { fired = true; done0(); } };
    const api = window.HOC_API;
    const local = () => { try { const u = new SpeechSynthesisUtterance(s); u.lang = 'vi-VN'; u.rate = 1; const v = speechSynthesis.getVoices().find(x => /^vi/i.test(x.lang)); if (v) u.voice = v; u.onend = u.onerror = () => tok === playTok && done(); speechSynthesis.cancel(); speechSynthesis.speak(u); setTimeout(() => { if (tok === playTok && !speechSynthesis.speaking) done(); }, 1500 + s.length * 90); } catch (e) { done(); } };
    if (!api || viBad > 2) return local();
    let ok = false; AU = AU || new Audio(); AU.onplaying = () => { ok = true; viBad = 0; }; AU.onended = () => tok === playTok && done(); AU.onerror = () => { if (tok !== playTok) return; viBad++; local(); };
    try { Speech.sessionType && Speech.sessionType('playback'); } catch (e) { }
    AU.src = api + 'tts?v=vi' + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(s.slice(0, 300)); AU.playbackRate = 1; AU.play().catch(e => { if (tok === playTok && !ok && e && e.name !== 'AbortError') local(); });
  }
  /* 13/12 hai giọng chồng nhau: giọng Trung trước đây đi qua sayThen (Audio riêng + hẹn giờ đoán độ dài) nên câu Việt sau bắt đầu
     khi câu Trung còn đang tải/đang đọc. Giờ mọi đoạn đi qua MỘT Audio AU, xong đoạn này mới sang đoạn kia. */
  function playZh(s, tok, done0) {
    let fired = false; const done = () => { if (!fired) { fired = true; done0(); } };
    const local = () => { try { const u = new SpeechSynthesisUtterance(s); u.lang = 'zh-CN'; u.rate = .85; const v = speechSynthesis.getVoices().find(x => /^zh(-|_)CN/i.test(x.lang)); if (v) u.voice = v; u.onend = u.onerror = () => tok === playTok && done(); speechSynthesis.cancel(); speechSynthesis.speak(u); setTimeout(() => { if (tok === playTok && !speechSynthesis.speaking) done(); }, 2000 + s.length * 500); } catch (e) { done(); } };
    const api = window.HOC_API, k = H.hsh ? H.hsh(s) : null, slow = !!H.S.slow;
    let src = null;
    if (k && window.AUDIO_KEYS && AUDIO_KEYS.has(k) && !(slow && api) && !(IOS() && api)) src = 'audio/' + k + '.mp3';
    else if (api) src = api + 'tts?r=' + (slow ? 's' : 'n') + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(s);
    try { Speech.sessionType && Speech.sessionType('playback'); } catch (e) { }
    if (!src) return local();
    try { window.stopSay && stopSay(); } catch (e) { }
    AU = AU || new Audio(); AU.onplaying = null; AU.onended = () => tok === playTok && setTimeout(done, 200); AU.onerror = () => { if (tok === playTok) local(); };
    AU.src = src; AU.playbackRate = 1; AU.play().catch(e => { if (tok === playTok && e && e.name !== 'AbortError') local(); });
  }
  /* 13/12 "làm video thật đi": mỗi đoạn cô nói → video khớp khẩu hình dựng trên máy nhà (api/lip). Video dựng từ đúng ảnh
     tư thế đang hiện nên lúc chuyển ảnh ↔ video không giật. Chưa kịp dựng (9 s) hoặc lỗi → nói bằng âm thanh + ảnh như cũ. */
  let vidBad = 0;
  const POSE_IMG = { neutral: 'base', explain: 'explain', praise: 'praise', encourage: 'encourage' };
  const vids = () => stage ? [...stage.querySelectorAll('video')] : [];
  const vidEl = () => vids()[0];
  const useVid = () => false;
  function lipUrl(p) { return window.HOC_API + 'lip?p=' + (POSE_IMG[pose] || 'base') + (p.vi ? '&v=vi&t=' + encodeURIComponent(p.vi.slice(0, 300)) : '&v=zh' + (H.S.slow ? '&r=s' : '') + '&t=' + encodeURIComponent(p.zh)); }
  function vidShow(on, v) { vids().forEach(x => x.classList.toggle('on', !!on && x === v)); if (stage) stage.classList.toggle('vidon', !!on); }
  function vidPlaying() { return vids().some(v => !v.paused && !v.ended && v.currentTime > 0.05); }
  function pickVid(url) { const vs = vids(); return vs.find(x => x.dataset.u === url) || vs.find(x => !x.classList.contains('on')) || vs[0]; }
  function preloadVid(url) { const vs = vids(); if (vs.some(x => x.dataset.u === url)) return; const v = vs.find(x => !x.classList.contains('on') && (x.paused || x.ended)); if (!v) return; v.dataset.u = url; v.src = url; try { v.load(); } catch (e) { } }
  function playVid(p, tok, done0) {
    const url = lipUrl(p), v = pickVid(url); let fired = false, to = null, wd = null, lastT = -1, still = 0;
    const done = () => { if (!fired) { fired = true; clearTimeout(to); clearInterval(wd); done0(); } };
    const fb = () => { if (fired) return; fired = true; clearTimeout(to); clearInterval(wd); vidShow(false); try { v.pause(); } catch (e) { } v.dataset.u = ''; if (p.vi) playVi(p.vi, tok, done0); else playZh(p.zh, tok, done0); };
    v.onplaying = () => { if (tok !== playTok) return; clearTimeout(to); vidBad = 0; vidShow(true, v); vids().forEach(x => { if (x !== v) { try { x.pause(); } catch (e) { } } });
      clearInterval(wd); wd = setInterval(() => { if (tok !== playTok || fired) return clearInterval(wd); if (v.duration && v.currentTime >= v.duration - 0.1) return done(); if (!v.paused && v.currentTime === lastT) { if (++still >= 4) done(); } else still = 0; lastT = v.currentTime; }, 500); };
    v.onended = () => { if (tok === playTok) setTimeout(done, 120); };
    v.onerror = () => { if (tok === playTok) { vidBad++; fb(); } };
    to = setTimeout(() => { if (tok === playTok && !vidPlaying()) { vidBad++; fb(); } }, 9000);
    v.muted = false; if (v.dataset.u !== url) { v.dataset.u = url; v.src = url; } v.play().catch(e => { if (tok === playTok && e && e.name !== 'AbortError') { vidBad++; fb(); } });
  }
  function speakTurn(c) {
    pose = POSES[c.emo] ? c.emo : (PRAISE.test(String(c.m).slice(0, 80)) ? 'praise' : 'neutral'); poseUntil = Date.now() + 1e9;
    if (!voiceOn() || !el || el.hidden) return;
    stopAll(); const tok = playTok, P = partsOf(c);
    setState('speak'); let i = 0;
    const next = () => { if (tok !== playTok) return; if (i >= P.length) { vidShow(false); return afterSpeak(c); } const p = P[i++]; const nx = P[i]; const vid = useVid(); if (nx && window.HOC_API) { try { if (vid) setTimeout(() => preloadVid(lipUrl(nx)), 400); else fetch( (nx.vi ? window.HOC_API + 'tts?v=vi' + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(nx.vi.slice(0, 300)) : window.HOC_API + 'tts?r=' + (H.S.slow ? 's' : 'n') + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(nx.zh))); } catch (e) { } } if (vid) playVid(p, tok, next); else if (p.vi) playVi(p.vi, tok, next); else playZh(p.zh, tok, next); };
    next();
  }
  function afterSpeak(c) {
    poseUntil = Date.now() + 1200; setState('');
    const last = [...T().chat].reverse().find(x => x.r === 't'); if (last !== c || busy) return;
    if ((c.ask === 'speak' || c.ask === 'text') && !c.next && ansLang(c) === 'zh' && window.Speech && Speech.hasAny()) listen('zh');
  }
  function micLabel(lang, on) { return on ? '<b>⏹</b><small>Nói xong</small>' : '<b>🎙</b><small>' + (lang === 'vi' ? 'Trả lời' : 'Nói') + '</small>'; }

  /* 13/12 hình cô giáo: 7 khung ảnh trùng khớp (co/*.webp). Đang nói thì miệng mấp máy theo âm thanh thật đang phát,
     đang nghe thì nghiêng tai, AI đang nghĩ thì tay chống cằm, khen thì giơ ngón cái, rảnh thì thỉnh thoảng chớp mắt. */
  const POSES = { neutral: ['base', 'talk_a', 'talk_o'], explain: ['explain', 'explain_a', 'explain_o'], praise: ['praise', 'praise_a', 'praise_o'], encourage: ['encourage', 'encourage_a', 'encourage_o'] };
  const FR = ['base', 'talk_a', 'talk_o', 'blink', 'listen', 'think', 'happy', 'explain', 'explain_a', 'explain_o', 'praise', 'praise_a', 'praise_o', 'encourage', 'encourage_a', 'encourage_o'];
  let stage = null, faceMode = 'idle', happyUntil = 0, nextBlink = 0, blinkEnd = 0, faceTick = null, mouth = 0, pose = 'neutral', poseUntil = 0, callStart = 0;
  function mkStage() {
    if (stage) return stage;
    // 13/12 sếp chọn "gọi thoại": bỏ mặt AI (nhìn không thật), chỉ còn ảnh đại diện chữ 林 + sóng âm chạy khi cô nói.
    stage = document.createElement('div'); stage.className = 'tu-stage call';
    stage.innerHTML = '<div class="cl"><div class="cl-av"><span class="cl-r r1"></span><span class="cl-r r2"></span><b>林</b></div><div class="cl-nm">林老师 · Cô Lâm</div><div class="cl-wave">' + '<i></i>'.repeat(13) + '</div><div class="cl-st" id="clSt">Đang kết nối…</div></div><span class="tu-mood" id="tuMood" hidden></span>';
    show('base'); return stage;
  }
  function show(f) { if (!stage || stage.dataset.cur === f) return; stage.dataset.cur = f; stage.querySelectorAll('img').forEach(i => i.classList.toggle('on', i.dataset.f === f)); }
  function face(m) { faceMode = m; const md = document.getElementById('tuMood'); if (md && false) { md.textContent = m === 'speak' ? '🔊 Cô đang giảng' : m === 'listen' ? '👂 Cô đang nghe em' : m === 'think' ? '💭 Cô đang nghĩ…' : ''; md.hidden = !md.textContent; } if (stage) { stage.classList.toggle('talking', m === 'speak'); stage.classList.toggle('listening', m === 'listen'); } if (!faceTick) faceTick = setInterval(tickFace, 110); }
  function audioOn() { return (AU && !AU.paused && !AU.ended && AU.currentTime > 0.05) || (window.speechSynthesis && speechSynthesis.speaking); }
  function tickFace() {
    if (!stage || !el || el.hidden) return;
    const now = Date.now();
    stage.classList.toggle('voice', faceMode === 'speak' && audioOn());
    const cs = document.getElementById('clSt'); if (cs) cs.textContent = faceMode === 'speak' ? 'Cô đang nói…' : faceMode === 'listen' ? 'Cô đang nghe em nói…' : faceMode === 'think' ? 'Cô đang nghĩ…' : 'Đang trong cuộc gọi';
    const tm = document.getElementById('vcTime'); if (tm && callStart) { const s2 = Math.floor((now - callStart) / 1000); tm.textContent = String(Math.floor(s2 / 60)).padStart(2, '0') + ':' + String(s2 % 60).padStart(2, '0'); }
    const P = POSES[pose] || POSES.neutral;
    if (faceMode === 'speak') {
      if (stage.classList.contains('vidon')) { stage.classList.add('quick'); return show((POSES[pose] || POSES.neutral)[0]); }
      if (now < happyUntil && !audioOn()) { stage.classList.remove('quick'); return show('happy'); }
      stage.classList.add('quick');
      if (audioOn()) { mouth = mouth === 0 ? (Math.random() < .6 ? 1 : 2) : (Math.random() < .45 ? 0 : (mouth === 1 ? 2 : 1)); show(P[mouth]); }
      else show(P[0]);
      return;
    }
    stage.classList.remove('quick');
    if (faceMode === 'listen') return show('listen');
    if (faceMode === 'think') return show('think');
    if (now < happyUntil) return show('happy');
    if (now < poseUntil) return show(P[0]);
    if (now > nextBlink) { stage.classList.add('quick'); show('blink'); blinkEnd = now + 160; nextBlink = now + 2500 + Math.random() * 3500; return; }
    if (now > blinkEnd) show('base');
  }
  const PRAISE = /giỏi|tốt lắm|chính xác|đúng rồi|tuyệt|rất chuẩn|rất tốt|xuất sắc|hay lắm|chuẩn rồi|làm tốt/i;
  function setState(s, note) {
    uiState = s || ''; face(s === 'speak' ? 'speak' : (s === 'zh' || s === 'vi') ? 'listen' : busy ? 'think' : 'idle');
    const b = document.getElementById('tuSt');
    if (b) { b.textContent = note || (s === 'speak' ? '🔊 Cô đang nói… (chạm để bỏ qua)' : s === 'zh' ? '🎙 Cô đang nghe em nói tiếng Trung… (nói xong dừng 1 giây)' : s === 'vi' ? '🎙 Cô đang nghe em nói… (nói xong dừng 1 giây)' : ''); b.hidden = !(s || note); }
    const m = document.getElementById('tuMic'); if (m) { m.innerHTML = micLabel(m.dataset.lang, s === 'zh' || s === 'vi'); m.classList.toggle('on', s === 'zh' || s === 'vi'); }
  }
  function listen(lang, ask) {
    stopAll(); const tok = micTok;
    if (!window.Speech || !Speech.hasAny()) return;
    if (lang === 'zh' && useRec()) return recListen(ask);
    setState(lang);
    let partial = '';
    const r = Speech.listen({ lang: lang === 'vi' ? 'vi-VN' : 'zh-CN', force: true, noRec: true, max: 25000, continuous: true, silence: lang === 'zh' ? 2200 : 2500,
      onPartial: p => { if (tok !== micTok) return; partial = p || partial; const b = document.getElementById('tuSt'); if (b && p) b.textContent = '🎙 ' + p; const sb = document.getElementById('tuB'); if (sb && p) { let lv = sb.querySelector('.vc-me.live'); if (!lv) { lv = document.createElement('div'); lv.className = 'vc-me live'; sb.insertBefore(lv, sb.firstChild); sb.querySelectorAll('.vc-me.dim').forEach(x => x.remove()); } lv.textContent = 'Em: ' + p; } },
      onDone: ({ alts }) => {
        if (tok !== micTok) return; listening = null;
        const heard = ((alts && alts[0]) || partial || '').trim();
        if (!heard) { setState('', '🤔 Cô chưa nghe thấy em. Bấm nút 🎙 rồi nói lại nhé (hoặc gõ vào ô).'); return; }
        setState(''); teacherTurn((ask ? '(hỏi) ' : '(nói) ') + (lang === 'zh' ? heard.replace(/[0-9]/g, d => '零一二三四五六七八九'[d]) : heard));
      },
      onError: m => { if (tok !== micTok) return; listening = null; setState('', '⚠️ ' + (m || 'Không dùng được micro')); } });
    if (!r) { setState('', '⚠️ Chưa bật được micro, em bấm 🎙 thử lại hoặc gõ câu trả lời.'); return; }
    listening = r;
  }
  /* 13/12 iPhone: tự ghi âm + tự biết lúc em ngừng nói, gửi về máy nhà cho AI nghe (Safari hay tự tắt bộ nhận giọng). */
  const IOS = () => !!(window.Speech && Speech.isIOS);
  const useRec = () => IOS() && !!window.HOC_API && Speech.canRec && Speech.canRec() && T().rec !== false;
  function recListen(ask) {
    const tok = micTok; setState('zh');
    const last = [...T().chat].reverse().find(x => x.r === 't'), target = (last && last.target) || '';
    const st = t => { const b = document.getElementById('tuSt'); if (b) b.textContent = t; };
    st('🎙 Cô đang nghe… em nói đi, nói xong dừng 1 giây');
    const r = Speech.listenRec({ max: 15000, silence: 1300,
      onLevel: (v, spoke) => { if (tok !== micTok) return; const w = stage && stage.querySelectorAll('.cl-wave i'); if (w) w.forEach((x, i) => { x.style.height = Math.round(5 + v * 26 * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + Date.now() / 140)))) + 'px'; }); if (spoke) st('🎙 Cô đang nghe em… (nói xong dừng 1 giây)'); },
      onDone: async ({ blob, spoke }) => {
        if (tok !== micTok) return; listening = null;
        if (stage) stage.querySelectorAll('.cl-wave i').forEach(x => x.style.height = '');
        if (!blob || !spoke || blob.size < 1500) { setState('', '🤔 Cô chưa nghe thấy em. Bấm nút 🎙 rồi nói to hơn nhé (hoặc gõ vào ô).'); return; }
        setState('think'); st('👂 Cô đang nghe lại em nói…');
        let text = '';
        try { const j = await fetch(window.HOC_API + 'stt?t=' + encodeURIComponent(target), { method: 'POST', body: blob, signal: AbortSignal.timeout(25000) }).then(x => x.json()); if (tok !== micTok) return; text = (j && j.text) || ''; if (!j || !j.ok) throw 0; }
        catch (e) { if (tok !== micTok) return; setState('', '⚠️ Cô chưa nghe rõ (mạng chậm). Em bấm 🎙 nói lại nhé.'); return; }
        if (!text) { setState('', '🤔 Cô chưa nghe ra tiếng Trung. Em bấm 🎙 rồi nói lại rõ hơn nhé.'); return; }
        setState(''); teacherTurn((ask ? '(hỏi) ' : '(nói) ') + text);
      },
      onError: m => { if (tok !== micTok) return; listening = null; setState('', '⚠️ ' + m); } });
    listening = r;
  }
  function bubble(c) {
    if (c.r === 'u') return '<div class="tu-u">' + esc(c.m) + '</div>';
    const zh = (c.zh || []).filter(z => z && z.hz).map(z => '<button class="tu-zh" data-tsay="' + esc(z.hz) + '"><b class="hzf">' + esc(z.hz) + '</b><i>' + esc(z.py) + '</i><em>' + esc(z.vi) + '</em></button>').join('');
    return '<div class="tu-t' + (c.sys ? ' sys' : '') + '"><p>' + esc(c.m) + '</p>' + zh + '</div>';
  }
  function rb(k, ic, lb, cls) { return '<button class="vc-rb' + (cls ? ' ' + cls : '') + '" data-tu="' + k + '"><b>' + ic + '</b><small>' + lb + '</small></button>'; }
  function inputFor(c) {
    if (busy) return '<p class="vc-wait">Cô đang nghĩ…</p>';
    if (!c) return '<button class="btn" data-tu="start">📞 Bắt đầu buổi học</button>';
    if (c.ask === 'end') return '<button class="btn" data-tu="close">Kết thúc buổi học</button>' + (cur() ? '<button class="btn ghost" data-tu="nextlesson">Học tiếp bài sau</button>' : '');
    if (c.ask === 'retry') return '<button class="btn" data-tu="retry">Gửi lại</button>';
    const typeRow = (show) => '<div class="tu-row vc-type"' + (show ? '' : ' hidden') + '><input id="tuIn" placeholder="' + (show ? 'Gõ câu trả lời / câu hỏi cho cô…' : 'Gõ câu trả lời…') + '" autocomplete="off"><button class="go" data-tu="send">Gửi</button></div>';
    if (c.next || c.ask === 'ok') return '<button class="btn" data-tu="ok">' + (c.next ? 'Tiếp tục ▶' : 'Em làm xong rồi ạ ✓') + '</button>' + (c.next ? '' : typeRow(false) + '<div class="vc-btns">' + rb('type', '⌨️', 'Gõ hỏi cô') + rb('again', '🔁', 'Nói lại') + '</div>');
    if (c.ask === 'choice' && c.choices.length) return '<div class="tu-ch">' + c.choices.map((x, i) => '<button class="lp-o" data-tc="' + i + '">' + esc(x) + '</button>').join('') + '</div><div class="vc-btns">' + rb('again', '🔁', 'Nói lại') + '</div>';
    const lg = ansLang(c), mic = window.Speech && Speech.hasAny && Speech.hasAny() && lg === 'zh';
    if (!mic) return typeRow(true) + '<div class="vc-btns">' + rb('again', '🔁', 'Cô nói lại') + '</div>';
    return (c.ask === 'speak' && c.target && (c.zh || []).some(z => z && z.hz && z.hz.includes(c.target)) ? '<p class="tu-tg">Em nói: <b class="hzf">' + esc(c.target) + '</b></p>' : '') + typeRow(false) +
      '<div class="vc-btns">' + rb('type', '⌨️', 'Gõ') + rb('again', '🔁', 'Nói lại') + '<button class="vc-mic" data-tu="mic" id="tuMic" data-lang="' + lg + '">' + micLabel(lg) + '</button>' + (c.ask === 'speak' ? rb('skip', '⏭', 'Bỏ qua') : '') + rb('hist', '💬', 'Lịch sử') + '</div>';
  }
  function subtitle(t, last) {
    if (!last) return '';
    const ch = t.chat, li = ch.lastIndexOf(last), after = ch.slice(li + 1).filter(c => c.r === 'u').pop(), before = ch.slice(0, li).filter(c => c.r === 'u').pop();
    const me = busy && after ? after : (!busy ? null : null);
    const zh = (last.zh || []).filter(z => z && z.hz).map(z => '<button class="vc-zh" data-tsay="' + esc(z.hz) + '"><b class="hzf">' + esc(z.hz) + '</b><i>' + esc(z.py) + '</i><em>' + esc(z.vi) + '</em></button>').join('');
    return (busy && after ? '<div class="vc-me">Em: ' + esc(after.m.replace(/^\((nói|hỏi)\) /, '')) + '</div>' : (before && !busy ? '<div class="vc-me dim">Em: ' + esc(before.m.replace(/^\((nói|hỏi)\) /, '')) + '</div>' : '')) +
      (busy ? '' : '<p class="vc-say' + (last.sys ? ' sys' : '') + '">' + esc(last.m) + '</p>' + (zh ? '<div class="vc-zhs">' + zh + '</div>' : ''));
  }
  function draw() {
    if (!el || el.hidden) return;
    const t = T(), id = cur();
    if (!id) { el.innerHTML = head('Hoàn thành sách 1') + '<div class="tu-body"><div class="tu-t"><p>Em đã học xong cả 15 bài cùng cô. Giờ ôn lại và làm bài thi cuối quyển nhé.</p></div></div><div class="tu-foot"><button class="btn" data-tu="close">Đóng</button></div>'; return; }
    const u = COURSE.find(x => x.id === id);
    if (!t.chat.length && t.step === 0) t.step = firstStep(id);
    const last = [...t.chat].reverse().find(c => c.r === 't');
    const lastIsU = t.chat.length && t.chat[t.chat.length - 1].r === 'u';
    const histOpen = !!(document.getElementById('vcHist') && !document.getElementById('vcHist').hidden);
    el.innerHTML = '<div class="vc" id="vc"><div class="vc-top"><button class="vc-x" data-tu="close" aria-label="Kết thúc">✕</button><div class="vc-tt"><b>林老师 · Cô Lâm</b><small>' + esc(title(u)) + ' · Bước ' + (t.step + 1) + '/' + stepsOf(id).length + ': ' + esc(stepsOf(id)[t.step].t) + '</small></div><span class="vc-time" id="vcTime">00:00</span><button class="vc-vo" data-tu="voice" aria-label="Bật/tắt tiếng cô">' + (voiceOn() ? '🔊' : '🔇') + '</button></div>' +
      '<div class="vc-sub" id="tuB">' + subtitle(t, last) + '</div></div>' +
      '<div class="vc-ctl"><p class="tu-st" id="tuSt" hidden></p>' + (lastIsU && !busy ? '<button class="btn" data-tu="retry">Gửi lại</button>' : inputFor(last)) + '</div>' +
      '<div class="vc-hist" id="vcHist"' + (histOpen ? '' : ' hidden') + '><div class="vc-hh"><b>Lịch sử buổi học</b><button class="btn ghost" data-tu="hist">Đóng</button></div><div class="vc-hb">' + t.chat.map(bubble).join('') + '</div></div>';
    const vc = document.getElementById('vc'); vc.insertBefore(mkStage(), vc.firstChild); face(faceMode);
    const b = document.getElementById('tuB'); if (b) b.scrollTop = 0;
    const i = document.getElementById('tuIn'); if (i) i.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  }
  function head(a, b) { return '<div class="tu-h"><button class="tu-vo" data-tu="voice" title="Cô đọc to">' + (voiceOn() ? '🔊' : '🔇') + '</button><button class="lp-x" data-tu="close" aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div><b>' + esc(a) + '</b>' + (b ? '<small>' + esc(b) + '</small>' : '') + '</div></div>'; }
  function send() { const i = document.getElementById('tuIn'); const v = i && i.value.trim(); if (!v) return; teacherTurn(v); }
  function ansLang(c) { return c && c.lang ? c.lang : (c && c.ask === 'speak' ? 'zh' : 'vi'); }
  function mic() { const last = [...T().chat].reverse().find(x => x.r === 't'); if (listening && (uiState === 'zh' || uiState === 'vi')) { try { listening.stop(); } catch (e) { } return; } return listen(ansLang(last)); }
  function micOld() {
    const btn = document.getElementById('tuMic'); if (btn) btn.textContent = '● Đang nghe… bấm lần nữa để dừng';
    const r = Speech.listen({
      onDone: ({ alts }) => { const heard = (alts && alts[0]) || ''; teacherTurn(heard ? '(nói) ' + heard : '(nói nhưng máy không nghe rõ)'); },
      onError: m => { if (btn) btn.textContent = '🎙 Bấm rồi nói'; H.toast && H.toast(m || 'Không dùng được micro'); }
    });
    if (r === null && btn) btn.textContent = '🎙 Bấm rồi nói';
  }
  function onClick(e) {
    if (e.target.closest('#tuSt') && uiState === 'speak') { const last = [...T().chat].reverse().find(x => x.r === 't'); stopAll(); setState(''); if (last) afterSpeak(last); return; }
    const z = e.target.closest('[data-tsay]'); if (z && el.contains(z)) { stopAll(); setState(''); const tk = playTok; playZh(z.getAttribute('data-tsay'), tk, () => { }); return; }
    const c = e.target.closest('[data-tc]'); if (c) { const last = [...T().chat].reverse().find(x => x.r === 't'); teacherTurn(last.choices[+c.getAttribute('data-tc')]); return; }
    const a = e.target.closest('[data-tu]'); if (!a) return; const k = a.getAttribute('data-tu');
    if (k === 'close') return close();
    if (k === 'start') return teacherTurn(null);
    if (k === 'send') return send();
    if (k === 'mic') return mic();
    if (k === 'ask') return listen('vi', 1);
    if (k === 'type') { const r = el.querySelector('.vc-type'); if (r) { r.hidden = !r.hidden; if (!r.hidden) { stopAll(); setState(''); const i = document.getElementById('tuIn'); i && i.focus(); } } return; }
    if (k === 'hist') { const h = document.getElementById('vcHist'); if (h) { h.hidden = !h.hidden; if (!h.hidden) { const hb = h.querySelector('.vc-hb'); hb.scrollTop = hb.scrollHeight; } } return; }
    if (k === 'skip') return teacherTurn('(em thử mấy lần rồi mà máy chưa nghe đúng, cô cho em sang phần tiếp nhé)');
    if (k === 'again') { const last = [...T().chat].reverse().find(x => x.r === 't'); if (last) { T().voice = true; speakTurn(last); } return; }
    if (k === 'voice') { const t = T(); t.voice = !voiceOn(); save(); if (!t.voice) { stopAll(); setState(''); } draw(); return; }
    if (k === 'ok') { const last = [...T().chat].reverse().find(x => x.r === 't'); return teacherTurn(last && last.next ? null : 'Em làm xong rồi ạ.'); }
    if (k === 'retry') { const t = T(); const lu = t.chat.length && t.chat[t.chat.length - 1]; if (lu && lu.err) t.chat.pop(); const u = t.chat.length && t.chat[t.chat.length - 1].r === 'u' ? t.chat.pop().m : null; return teacherTurn(u); }
    if (k === 'nextlesson') { cur(); T().chat = []; T().step = firstStep(cur()); save(); return teacherTurn(null); }
  }
  function open() {
    H = window.HOCX; if (!H) return;
    el = document.getElementById('tut'); el.hidden = false; document.body.style.overflow = 'hidden';
    if (!el.dataset.on) { el.addEventListener('click', onClick); el.dataset.on = 1; }
    callStart = Date.now(); cur(); draw();
    try { if (window.HOC_API) fetch(window.HOC_API + 'tts?v=vi&t=' + encodeURIComponent('Chào em.')); } catch (e) { }
    const t = T(); try { AU = AU || new Audio(); AU.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; AU.play().catch(() => { }); } catch (e) { }
    try { window.Speech && Speech.unlockAC && IOS() && Speech.unlockAC(); } catch (e) { }
    try { if (window.HOC_API) vids().forEach(v => { v.muted = true; v.src = 'co/unlock.mp4'; v.dataset.u = ''; v.play().then(() => { v.pause(); v.muted = false; }).catch(() => { }); }); } catch (e) { }
    if (!t.chat.length) teacherTurn(null); else { const last = [...t.chat].reverse().find(x => x.r === 't'); if (last && !last.err && voiceOn()) setTimeout(() => speakTurn(last), 300); }
  }
  function close() { stopAll(); if (el) { el.hidden = true; el.innerHTML = ''; } document.body.style.overflow = ''; try { window.stopSay && stopSay(); } catch (e) { } card(); }
  function card() {
    H = window.HOCX; const box = document.getElementById('tutCard'); if (!H || !box) return;
    const t = T(), id = cur(), u = id && COURSE.find(x => x.id === id), today = H.today;
    if (id && !t.chat.length && t.step === 0) t.step = firstStep(id);
    const attended = t.days && t.days[today];
    box.innerHTML = u ? '<div class="qhead"><h2>Lớp 1-1 với cô</h2><span class="pill">' + (attended ? '✓ Hôm nay đã học' : 'Hôm nay chưa học') + '</span></div><p class="goal">' + esc(title(u)) + ' · ' + pages(id) + '</p><p class="st">Bước ' + (t.step + 1) + '/' + stepsOf(id).length + ': ' + stepsOf(id)[t.step].t +(t.hw ? '<br>Bài tập về nhà: ' + esc(t.hw) : '') + '</p><button class="btn" id="tutGo">' + (t.chat.length ? 'Vào lớp học tiếp' : 'Vào lớp') + '</button>'
      : '<div class="qhead"><h2>Lớp 1-1 với cô</h2></div><p class="goal">Đã học xong phần phát âm và 15 bài sách 1.</p>';
    const g = document.getElementById('tutGo'); if (g) g.onclick = open;
    try { jobCard(); } catch (e) { }
    if (u && /^n\d+$/.test(id) && window.HOC_API) {
      const done = Object.keys(t.passed || {}).filter(x => /^n\d+$/.test(x));
      box.insertAdjacentHTML('beforeend', '<div class="ls-box"><p class="st">🎧 <b>Nghe thụ động</b>: lúc rảnh, tắt màn hình vẫn nghe được. Cô đọc từ và câu của bài, kèm nghĩa tiếng Việt, chừa chỗ để em nhẩm theo.</p><div class="ls-row"><button class="btn ghost" id="lsOne">🎧 Nghe bài ' + (u.b || '') + '</button>' + (done.length ? '<button class="btn ghost" id="lsAll">🔁 Ôn mọi bài đã học</button>' : '') + '</div></div>');
      document.getElementById('lsOne').onclick = () => listenPlay('u=' + id, title(u));
      const la = document.getElementById('lsAll'); if (la) la.onclick = () => listenPlay('m=all&u=' + done.concat(id).join(','), 'Ôn mọi bài đã học');
    }
  }
  /* 13/12 sếp học để XIN VIỆC: thẻ mục tiêu trên cùng trang Hôm nay. Mỗi bài sách xong mở một câu dùng khi phỏng vấn / đi làm,
     các bậc từ sách 1 → HSK1 → HSK2 → HSK3. Các mục luyện khác gom vào "Thêm bài luyện". */
  const JOB = [
    ['n1', '你好！', 'nǐ hǎo!', 'Chào anh/chị! Câu đầu tiên khi bước vào phòng phỏng vấn.'],
    ['n2', '我很好，谢谢。', 'wǒ hěn hǎo, xièxie.', 'Tôi khỏe, cảm ơn. Đáp lại khi người phỏng vấn hỏi thăm.'],
    ['n3', '明天见！', 'míngtiān jiàn!', 'Mai gặp lại! Chào đồng nghiệp lúc tan ca.'],
    ['n4', '对不起！没关系。', 'duìbuqǐ! méi guānxi.', 'Xin lỗi! / Không sao. Dùng hằng ngày ở chỗ làm.'],
    ['n5', '您好，谢谢您！', 'nín hǎo, xièxie nín!', 'Chào và cảm ơn lịch sự với sếp, khách hàng.'],
    ['n6', '我叫…，我是越南人。', 'wǒ jiào …, wǒ shì Yuènán rén.', 'Tôi tên là…, tôi là người Việt Nam. Mở đầu phần tự giới thiệu.'],
    ['n7', '您喝什么？', 'nín hē shénme?', 'Anh/chị uống gì ạ? Mời khách khi tiếp đối tác.'],
    ['n8', '这个多少钱？', 'zhège duōshao qián?', 'Cái này bao nhiêu tiền? Việc bán hàng, mua hàng.'],
    ['n9', '请您等一下。', 'qǐng nín děng yíxià.', 'Xin anh/chị đợi một chút. Nghe điện thoại, tiếp khách.'],
    ['n10', '我的电话号码是…', 'wǒ de diànhuà hàomǎ shì…', 'Số điện thoại của tôi là… Để lại liên lạc sau phỏng vấn.'],
    ['n11', '很高兴认识您。', 'hěn gāoxìng rènshi nín.', 'Rất vui được gặp anh/chị. Câu chốt khi làm quen.'],
    ['n12', '我在越南学习汉语。', 'wǒ zài Yuènán xuéxí Hànyǔ.', 'Tôi học tiếng Trung ở Việt Nam. Trả lời câu "em học ở đâu".'],
    ['n13', '我不知道，我问一下。', 'wǒ bù zhīdào, wǒ wèn yíxià.', 'Tôi chưa biết, để tôi hỏi lại. Câu cứu nguy khi chưa rõ việc.'],
    ['n14', '您要这个还是那个？', 'nín yào zhège háishi nàge?', 'Anh/chị lấy cái này hay cái kia? Hỏi ý khách.'],
    ['n15', '我想在你们公司工作。', 'wǒ xiǎng zài nǐmen gōngsī gōngzuò.', 'Tôi muốn làm việc ở công ty anh/chị. Câu chốt của buổi phỏng vấn.']
  ];
  function jobCard() {
    const home = document.querySelector('.pg[data-pg=home] .wrap'), tc = document.getElementById('tutCard'); if (!home || !tc) return;
    if (!document.getElementById('homeMore')) {
      const more = document.createElement('div'); more.id = 'homeMore'; more.hidden = true;
      const cta = document.getElementById('cta'), cols = home.querySelector('.cols');
      const L1 = '📋 Thêm bài luyện (thẻ từ, video, ghi âm, nhiệm vụ) ▾';
      const tg = document.createElement('button'); tg.className = 'btn ghost moreTg'; tg.textContent = L1;
      tg.onclick = () => { more.hidden = !more.hidden; tg.textContent = more.hidden ? L1 : 'Thu gọn ▴'; };
      const after = document.createElement('div'); after.id = 'jobWords';
      tc.after(after); after.after(tg); tg.after(more);
      if (cta) more.appendChild(cta); if (cols) more.appendChild(cols);
      [...home.children].filter(x => x !== tc && x !== after && x !== tg && x !== more && x.id !== 'jobCard' && (tc.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_PRECEDING)).forEach(x => more.appendChild(x));
      const jc = document.createElement('div'); jc.id = 'jobCard'; jc.className = 'card job'; home.insertBefore(jc, home.firstChild);
    }
    const S = H.S, t = T(), ok = id => !!((t.passed || {})[id] || (S.course && S.course[id] && S.course[id].stars));
    const n = JOB.filter(j => ok(j[0])).length, pct = Math.round(n / 15 * 100);
    const steps = [['Sách Hán ngữ 1', n + '/15 bài · chào hỏi, tự giới thiệu', n >= 15 ? 2 : 1], ['Thi HSK1', 'chứng chỉ đầu tiên ghi vào CV', n >= 15 ? 1 : 0], ['Sách 2 · HSK2', 'nói chuyện công việc đơn giản', 0], ['HSK3', 'mức tin tuyển dụng tiếng Trung hay yêu cầu', 0]];
    document.getElementById('jobCard').innerHTML = '<div class="qhead"><h2>🎯 Mục tiêu: xin việc dùng tiếng Trung</h2></div>' +
      '<div class="job-bar"><i style="width:' + Math.max(4, pct) + '%"></i></div><p class="st">Bậc 1 đã đi được <b>' + pct + '%</b>. Mỗi bài xong là có thêm một câu dùng được khi phỏng vấn.</p>' +
      '<ol class="job-steps">' + steps.map(x => '<li class="' + (x[2] === 2 ? 'done' : x[2] ? 'now' : '') + '"><b>' + x[0] + '</b><span>' + x[1] + '</span></li>').join('') + '</ol>';
    const nx = JOB.find(j => !ok(j[0])), got = JOB.filter(j => ok(j[0]));
    const row = (j, lock) => '<div class="jw' + (lock ? ' lock' : '') + '">' + (lock ? '<span class="jl">🔒</span>' : '<button class="say" aria-label="Nghe" data-say="' + esc(j[1].replace(/…/g, '')) + '"></button>') + '<div><b class="hzf">' + esc(j[1]) + '</b><i>' + esc(j[2]) + '</i><span>' + esc(lock ? 'Học xong bài ' + j[0].slice(1) + ' để mở câu này' : j[3]) + '</span></div></div>';
    document.getElementById('jobWords').innerHTML = '<div class="card"><div class="qhead"><h2>💼 Câu đi làm của em</h2><span class="pill">' + got.length + '/15</span></div>' +
      (got.length ? got.map(j => row(j)).join('') : '<p class="st">Chưa có câu nào. Học xong bài 1 là mở câu đầu tiên.</p>') + (nx ? row(nx, 1) : '<p class="st">Đủ 15 câu: em đã tự giới thiệu và xin việc được bằng tiếng Trung!</p>') + '</div>';
  }
  /* 13/12 nghe thụ động: một thanh phát nhỏ cố định dưới màn hình, dùng <audio> thật nên khoá màn hình iPhone vẫn phát. */
  async function listenPlay(q, name) {
    let bar = document.getElementById('lsBar');
    if (!bar) { bar = document.createElement('div'); bar.id = 'lsBar'; bar.innerHTML = '<div class="ls-top"><b id="lsName"></b><button id="lsX" aria-label="Tắt">✕</button></div><p id="lsMsg" class="st"></p><audio id="lsAu" controls preload="auto" playsinline></audio>'; document.body.appendChild(bar);
      bar.querySelector('#lsX').onclick = () => { const a = bar.querySelector('#lsAu'); a.pause(); bar.remove(); }; }
    const au = bar.querySelector('#lsAu'), msg = bar.querySelector('#lsMsg'); bar.querySelector('#lsName').textContent = '🎧 ' + name;
    const url = window.HOC_API + 'listen?' + q;
    try { Speech.sessionType && Speech.sessionType('playback'); } catch (e) { }
    // mở khoá phát trong lúc còn "chạm tay" (iPhone)
    try { au.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; au.play().catch(() => { }); } catch (e) { }
    let ready = false;
    for (let i = 0; i < 60; i++) {
      try { const r = await fetch(url + '&prep=1'); if (r.status === 200) { ready = true; break; } } catch (e) { }
      if (!document.body.contains(bar)) return;
      msg.textContent = '⏳ Cô đang thu âm bài nghe (lần đầu mất 2–3 phút, lần sau mở ngay)…';
      await new Promise(r => setTimeout(r, 6000));
    }
    if (!ready) { msg.textContent = '⚠️ Chưa tạo được bài nghe (máy nhà đang tắt?). Thử lại sau nhé.'; return; }
    msg.textContent = 'Bấm ▶ nếu chưa tự phát. Khoá màn hình vẫn nghe được.';
    au.src = url; au.play().then(() => { msg.textContent = 'Đang phát. Khoá màn hình vẫn nghe được.'; }).catch(() => { });
    try { if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title: name, artist: 'Cô Lâm · Học tiếng Trung', album: 'Nghe thụ động' }); } catch (e) { }
  }
  return { open, close, card };
})();
