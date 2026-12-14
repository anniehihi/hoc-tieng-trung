/* 14/12 sếp: "muốn nâng cấp thêm tiếng Anh, mục đích giao tiếp tốt", trình độ "nói được câu đơn giản, chưa tới B1" (≈A2).
   Tiếng Trung vẫn là chính; tiếng Anh = 15 phút gọi thoại mỗi ngày với cô Emma (không mặt người, giống lớp gọi thoại tiếng Trung).
   Mỗi ngày một chủ đề đời thật; cô nói câu ngắn, hỏi 1 câu, sửa 1 lỗi chính mỗi lượt, gợi ý 2 câu trả lời mẫu.
   Hết buổi: tóm tắt + 3–5 câu hay → lưu S.eng.phrases, thẻ Mi Band (hoc_band.js) lấy ra ôn. */
window.EnCall = (function () {
  let H = null, el = null, AU = null, busy = false, listening = null, micTok = 0, playTok = 0, tick = null;
  const GOAL = 15 * 60;
  const TOPICS = [
    ['Giới thiệu bản thân', 'introducing yourself: name, hometown, job, family, hobbies'],
    ['Công việc và kinh doanh của sếp', 'your work and your small business: what you do, customers, a normal work day'],
    ['Một ngày của sếp', 'your daily routine: getting up, meals, work, evening, sleep time'],
    ['Phỏng vấn xin việc', 'a simple job interview: strengths, experience, why you want the job, languages you speak'],
    ['Crypto và đầu tư', 'crypto and investing in simple words: how you started, risks, good and bad days'],
    ['Ăn uống, gọi món', 'food and ordering at a restaurant or cafe: favourite food, ordering, paying'],
    ['Sức khoẻ và giảm cân', 'health and exercise: losing weight, sleep, sport, healthy food'],
    ['Kế hoạch tương lai', 'plans for the future: this year, next year, dreams, learning Chinese and English'],
    ['Mua sắm', 'shopping: buying clothes or a phone, asking price, size, colour, discounts'],
    ['Du lịch, hỏi đường', 'travel: a trip you took or want to take, asking for directions, hotels, airports'],
    ['Gọi điện công việc', 'a business phone call: introducing yourself, booking a meeting, asking someone to repeat'],
    ['Cuối tuần của sếp', 'your weekend: what you did, what you will do, friends, places'],
    ['Học ngoại ngữ', 'learning languages: why you learn Chinese and English, what is hard, how you study'],
    ['Phim, game, giải trí', 'movies, games, music, social media you like'],
    ['Nói chuyện xã giao với khách nước ngoài', 'small talk with a foreign customer: weather, Vietnam, food, their trip'],
    ['Quê hương Việt Nam', 'Vietnam and your city: places to visit, food, people, weather'],
    ['Tiền bạc và mua bán online', 'selling online, prices, customers, delivery, a problem with an order'],
    ['Phỏng vấn xin việc (vòng 2)', 'job interview round two: a problem you solved, teamwork, salary, start date']
  ];
  const SEED = [
    ['Nice to meet you.', 'Rất vui được gặp bạn.'], ['Could you say that again, please?', 'Bạn nói lại được không?'],
    ['Could you speak more slowly?', 'Bạn nói chậm hơn được không?'], ['What do you mean?', 'Ý bạn là gì?'],
    ['I run my own small business.', 'Tôi tự kinh doanh nhỏ.'], ['I am learning English and Chinese.', 'Tôi đang học tiếng Anh và tiếng Trung.'],
    ['How do you say this in English?', 'Cái này tiếng Anh nói thế nào?'], ['Let me think for a second.', 'Để tôi nghĩ một chút.'],
    ['I am looking for a new job.', 'Tôi đang tìm một công việc mới.'], ['That sounds great!', 'Nghe hay quá!']
  ];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // 14/12 từ page Prime English (Catty): câu "câu giờ" khi bí, hỏi lại thay vì gật đầu, tả vòng khi quên từ
  const SEED2 = [
    ['Good question! Let me think.', 'Câu hỏi hay! Để tôi nghĩ đã.'], ['Wait, give me a second.', 'Đợi tôi một giây.'], ['How do I say this?', 'Nói cái này thế nào nhỉ?'],
    ['Sorry? Wait, do you mean…?', 'Xin lỗi? Khoan, ý bạn là…?'], ["It's the thing you use to…", 'Là cái thứ mà bạn dùng để… (khi quên từ)'], ["It's like a…, but…", 'Nó giống như…, nhưng mà… (khi quên từ)']
  ];
  const IOS = () => !!(window.Speech && Speech.isIOS);
  function E() {
    const S = H.S; S.eng = S.eng || { lv: 'A2', sess: 0, ti: 0, days: {}, phrases: [], cur: null };
    const e = S.eng; e.days = e.days || {}; e.phrases = e.phrases || [];
    if (!e.seeded) { SEED.forEach(([en, vi]) => e.phrases.push({ en, vi, d: H.today, s: 1 })); e.seeded = 1; }
    if ((e.seeded || 0) < 2) { SEED2.forEach(([en, vi]) => e.phrases.push({ en, vi, d: H.today, s: 1 })); e.seeded = 2; }
    return e;
  }
  const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const todaySec = () => { const e = E(); return (e.days[H.today] || 0) + (e.cur && e.cur.day === H.today ? curSec() : 0); };
  function curSec() { const c = E().cur; return c ? (c.sec || 0) : 0; } // 14/12: chỉ đếm lúc màn gọi đang mở (clock), không dùng t0 nữa

  /* ---------- AI ---------- */
  async function ai(prompt) {
    const B = window.HOC_API; if (!B) throw new Error('offline');
    for (let k = 0; k < 2; k++) {
      try {
        const r = await fetch(B + 'ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prompt, json: true }), signal: AbortSignal.timeout(30000) });
        const t = String((await r.json()).text || '').replace(/```(?:json)?/gi, ''); const a = t.indexOf('{'), b = t.lastIndexOf('}');
        return JSON.parse(t.slice(a, b + 1));
      } catch (e) { if (k) throw e; }
    }
  }
  function ctx(c) {
    return 'ENGLISH CALL: a 15-minute voice call. You are Emma, a warm, patient English speaking coach from the US.\n' +
      'Learner: a Vietnamese adult (call him/her "you"), runs a small business, into crypto, also learning Chinese for a job. Goal: SPEAK English confidently in real conversations. Level: A2 (can say simple sentences, not yet B1).\n' +
      'TODAY\'S TOPIC: ' + c.topic[1] + '.\n' +
      'STYLE RULES: Talk like a real friendly person on a call, not a textbook. Each reply: react naturally to what they said (1 short sentence), then ask exactly ONE simple question. Max 2 sentences, max ~22 words total, common A2 words, no idioms. Ask follow-up questions about THEIR answers so it feels like a real chat; move gently through the topic.\n' +
      'BABY SENTENCES (very important): the learner must NOT translate long Vietnamese sentences in their head. Encourage 2–3 tiny sentences (3–6 words each) instead of one long one, e.g. "I went to a cafe. With my friends. It was nice." Short correct-enough answers are GOOD: never ask for longer or fancier. If they answer short, just react and ask the next question.\n' +
      'STUCK RULES: if they get stuck on ONE word (say it in Vietnamese or stop), teach them to describe it instead ("It\'s the thing you use to...", "It\'s like a..., but...") and praise it when they do. Praise stalling phrases like "Let me think" or "How do I say this?". If they say "Sorry?" or ask you to repeat, say it again more simply and praise them for asking. Judge by "did I understand them?", not perfection.\n' +
      'CORRECTION RULES: "better must be SHORT and simple (A2), split into tiny sentences if long; never upgrade to fancy wording. Ignore capital letters, punctuation and obvious typing typos (i → I, learing). Fix at most ONE important mistake per turn (wrong word, wrong tense that changes meaning, very unnatural or missing words). Ignore tiny slips and accent. If they spoke Vietnamese or mixed languages, give the full English sentence in "fix". If the transcript is garbled/empty, kindly ask them to say it again (no fix).\n' +
      'Conversation so far:\n' + (c.log.filter(x => x.k === 'emma' || x.k === 'me').slice(-16).map(x => (x.k === 'me' ? 'LEARNER: ' : 'EMMA: ') + x.t).join('\n') || '(call just started)');
  }
  const SHAPE = 'Return JSON: {"fix":null or {"said":"their words","better":"a natural correct English sentence they could say","vi":"giải thích rất ngắn bằng tiếng Việt vì sao"},"say":"Emma\'s reply in English","vi":"dịch câu say sang tiếng Việt","idea_vi":"gợi Ý TƯỞNG bằng tiếng Việt cho 2–3 câu ngắn xíu, KHÔNG dịch sẵn câu, KHÔNG đoán sẵn chuyện riêng của người học (vd ĐÚNG: Nói nhà có mấy người, là ai. SAI: Sống với vợ và con)","keys":["2–4 English key words/short chunks they may need, NOT a full sentence"],"hints":[{"en":"short sample answer the learner could say next (max 10 words, A2)","vi":"nghĩa"},{"en":"a different sample answer","vi":"nghĩa"}],"phrase":null or {"en":"one useful reusable chunk from this turn (from fix or say)","vi":"nghĩa"}}';
  async function turn(c, said, note) {
    const p = ctx(c) + '\n\n' + (said == null ? 'Start the call: greet them by saying hi warmly, say today we will talk about the topic (in very simple words), and ask the first easy question. fix must be null.' :
      'The learner just said (speech-to-text, may contain recognition errors): "' + said + '"' + (note ? '\nNOTE: ' + note : '')) + '\n\n' + SHAPE;
    const v = await ai(p); if (!v || !v.say) throw new Error('bad');
    v.hints = (v.hints || []).filter(h => h && h.en).slice(0, 2); v.keys = (v.keys || []).filter(k => typeof k === 'string' && k).slice(0, 4); return v;
  }
  async function summary(c) {
    const p = ctx(c) + '\n\nThe call has ended. Write feedback for the learner. Return JSON: {"praise_vi":"1–2 câu khen cụ thể bằng tiếng Việt","work_vi":"1 điều cần luyện thêm, tiếng Việt, cụ thể","phrases":[{"en":"useful sentence from today they should memorize (prefer corrected sentences)","vi":"nghĩa"}] (3 to 5 items),"next_vi":"1 câu gợi ý cho buổi sau"}';
    return ai(p);
  }

  /* ---------- audio ---------- */
  function say(t, done) {
    const tok = ++playTok; AU = AU || new Audio();
    try { Speech.sessionType && Speech.sessionType('playback'); } catch (e) { }
    const fin = () => { if (tok === playTok && done) { const d = done; done = null; d(); } };
    const local = () => { try { const u = new SpeechSynthesisUtterance(t); u.lang = 'en-US'; u.rate = E().slow ? .75 : .92; u.onend = u.onerror = fin; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { fin(); } };
    AU.onended = () => setTimeout(fin, 150); AU.onerror = () => { if (tok === playTok) local(); };
    AU.src = window.HOC_API + 'tts?v=en' + (E().slow ? '&r=s' : '') + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(String(t).slice(0, 300));
    AU.play().catch(e => { if (tok === playTok && e && e.name !== 'AbortError') local(); });
    setTimeout(() => { if (tok === playTok && AU.paused && !AU.ended && AU.currentTime === 0 && !(window.speechSynthesis && speechSynthesis.speaking)) fin(); }, 14000);
  }
  function sayAll(list, done) { const L = list.filter(Boolean); let i = 0; const nx = () => { if (i >= L.length) return done && done(); say(L[i++], nx); }; nx(); }
  function prefetch(t) { try { fetch(window.HOC_API + 'tts?v=en' + (E().slow ? '&r=s' : '') + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(String(t).slice(0, 300))); } catch (e) { } }
  function stopAll() { playTok++; micTok++; try { AU && AU.pause(); } catch (e) { } try { speechSynthesis.cancel(); } catch (e) { } if (listening) { try { listening.abort ? listening.abort() : listening.stop(); } catch (e) { } listening = null; } setMic(false); }

  /* ---------- mic ---------- */
  function setMic(on, msg) { const b = el && el.querySelector('#enMic'); if (b) b.classList.toggle('on', !!on); const s = el && el.querySelector('#enSt'); if (s && msg != null) s.textContent = msg; }
  function hear(cb) {
    stopAll(); const tok = micTok; setMic(true, '🎙 Emma đang nghe… nói xong dừng 1 giây');
    const fail = m => { if (tok !== micTok) return; listening = null; setMic(false, m); };
    if (IOS() && window.HOC_API && Speech.canRec && Speech.canRec()) {
      listening = Speech.listenRec({ max: 20000, silence: 1600, onLevel: (v, sp) => { if (tok === micTok && sp) setMic(true, '🎙 Đang nghe… (nói xong dừng 1 giây)'); },
        onDone: async ({ blob, spoke }) => {
          if (tok !== micTok) return; listening = null;
          if (!blob || !spoke || blob.size < 1500) return fail('🤔 Chưa nghe thấy. Bấm 🎙 nói to hơn nhé.');
          setMic(false, '👂 Đang nghe lại…');
          try { const j = await fetch(window.HOC_API + 'stt?l=en', { method: 'POST', body: blob, signal: AbortSignal.timeout(25000) }).then(x => x.json()); if (tok !== micTok) return; if (!j.text) return fail('🤔 Chưa nghe rõ, bấm 🎙 nói lại nhé.'); cb(j.text); }
          catch (e) { fail('⚠️ Mạng chậm, bấm 🎙 nói lại nhé.'); }
        }, onError: m => fail('⚠️ ' + m) });
      return;
    }
    if (!window.Speech || !Speech.hasAny()) return fail('Máy này chưa nhận giọng, sếp gõ câu trả lời nhé.');
    let partial = '';
    listening = Speech.listen({ lang: 'en-US', force: true, noRec: true, max: 25000, continuous: true, silence: 1800,
      onPartial: p => { if (tok !== micTok) return; partial = p || partial; if (p) setMic(true, '🎙 ' + p); },
      onDone: ({ alts }) => { if (tok !== micTok) return; listening = null; const h = ((alts && alts[0]) || partial || '').trim(); if (!h) return fail('🤔 Chưa nghe thấy. Bấm 🎙 nói lại nhé.'); cb(h); },
      onError: m => fail('⚠️ ' + (m || 'Chưa bật được micro')) });
    if (!listening) fail('⚠️ Chưa bật được micro, bấm 🎙 thử lại.');
  }

  /* ---------- UI ---------- */
  function bubble(x) {
    if (x.k === 'nar') return '<div class="gm-nar">' + esc(x.t) + '</div>';
    if (x.k === 'me') return '<div class="gm-me"><span class="en-t">' + esc(x.t) + '</span></div>';
    if (x.k === 'fix') return '<div class="gm-tip en-fix"><small>Sếp nói: <s>' + esc(x.said || '') + '</s></small><button data-esay="' + esc(x.better) + '">✅ <b>' + esc(x.better) + '</b> 🔊</button>' + (x.vi ? '<em>' + esc(x.vi) + '</em>' : '') + '</div>';
    if (x.k === 'sum') return '<div class="en-sum"><h3>🏁 Hết buổi · ' + esc(x.min) + ' phút</h3>' + (x.praise_vi ? '<p>👏 ' + esc(x.praise_vi) + '</p>' : '') + (x.work_vi ? '<p>🎯 ' + esc(x.work_vi) + '</p>' : '') +
      ((x.phrases || []).length ? '<b>Câu hay hôm nay (đã thêm vào thẻ Mi Band):</b>' + x.phrases.map(p => '<button data-esay="' + esc(p.en) + '"><b>' + esc(p.en) + '</b><em>' + esc(p.vi) + '</em></button>').join('') : '') + (x.next_vi ? '<p class="st">➡️ ' + esc(x.next_vi) + '</p>' : '') + '</div>';
    return '<div class="gm-npc"><b class="gm-av en-av">E</b><div><small>Emma · cô dạy nói</small><button class="gm-line" data-esay="' + esc(x.t) + '"><span class="en-t">' + esc(x.t) + '</span><em>' + esc(x.vi || '') + '</em></button></div></div>';
  }
  function hud() {
    const e = E(), c = e.cur, s = todaySec(), pct = Math.min(100, Math.round(s / GOAL * 100));
    return '<div class="gm-hud"><button class="gm-x" data-e="close" aria-label="Thoát">✕</button><div class="gm-stat"><b>📞 Emma</b><span>' + esc(c ? c.topic[0] : 'Nói tiếng Anh') + '</span>' + (c ? '<span title="câu tự nghĩ và nói">🗣 ' + (c.own || 0) + '</span>' : '') + '</div>' +
      '<div class="gm-rank"><span id="enClock">⏱ ' + mmss(s) + ' / 15:00</span><i><u id="enBar" style="width:' + pct + '%"></u></i><button class="en-slow' + (e.slow ? ' on' : '') + '" data-e="slow">🐢 ' + (e.slow ? 'Chậm' : 'Thường') + '</button></div></div>';
  }
  function draw() {
    if (!el) return;
    const e = E(), c = e.cur;
    let body = '', ctl = '';
    if (!c) {
      const tp = TOPICS[e.ti % TOPICS.length];
      body = '<div class="gm-lobby"><div class="gm-logo">📞 Emma</div><p>Mỗi ngày <b>15 phút gọi thoại</b> bằng tiếng Anh với cô Emma. Cô nói chậm, câu ngắn, hỏi từng câu một. Sếp cứ nói, <b>sai cô sửa nhẹ</b>, bí thì bấm câu gợi ý hoặc nói tiếng Việt, cô chỉ cách nói tiếng Anh.</p>' +
        '<div class="gm-hook">Chủ đề hôm nay: <b>' + esc(tp[0]) + '</b></div>' + (e.last ? '<div class="gm-prev"><b>Buổi trước:</b> ' + esc(e.last) + '</div>' : '') + '</div>';
      ctl = '<button class="btn gm-go" data-e="start">📞 Gọi Emma</button>';
    } else {
      body = c.log.map(bubble).join('') + (busy ? '<div class="gm-nar gm-dots">…</div>' : '');
      const last = [...c.log].reverse().find(x => x.k === 'emma');
      if (c.end) ctl = '<button class="btn gm-go" data-e="finish">Xong, cúp máy</button>';
      else if (!busy && c.rep) ctl = '<div class="en-rep">🔁 Nói to theo: <b>' + esc(c.rep.t) + '</b>' + (c.rep.typed ? '<small>Câu vừa gõ, đọc to lên mới tính</small>' : '') + '</div>' +
        '<p class="st" id="enSt">Bấm 🎙 rồi đọc to câu trên</p><div class="gm-btns"><button class="vc-rb" data-esay="' + esc(c.rep.t) + '"><b>🔊</b><small>Nghe</small></button><button class="vc-mic" id="enMic" data-e="mic"><b>🎙</b><small>Đọc</small></button><button class="vc-rb" data-e="repskip"><b>⏭</b><small>Bỏ qua</small></button></div>';
      else if (!busy) { const hl = (last && last.hl) || 0;
        ctl = (last && last.idea ? '<div class="en-idea">💭 ' + esc(last.idea) + '</div>' : '') +
        (hl >= 1 && last.keys && last.keys.length ? '<div class="en-keys">' + last.keys.map(k => '<button data-esay="' + esc(k) + '">' + esc(k) + '</button>').join('') + '</div>' : '') +
        (hl >= 2 && last.hints && last.hints.length ? '<div class="gm-hints">' + last.hints.map(h => '<button data-esay="' + esc(h.en) + '"><span class="en-t">' + esc(h.en) + '</span><em>' + esc(h.vi) + '</em></button>').join('') + '</div><p class="en-warn">📋 Câu mẫu chỉ để tham khảo: đổi ít nhất 1 chi tiết cho đúng với sếp rồi mới nói.</p>' : '') +
        (last && hl < 2 && ((last.keys && last.keys.length) || (last.hints && last.hints.length)) ? '<button class="en-more" data-e="hint">' + (hl === 0 && last.keys && last.keys.length ? '💡 Gợi ý vài từ' : '📋 Xem câu mẫu (bí lắm mới bấm)') + '</button>' : '') +
        '<p class="st en-st" id="enSt">🍼 Nói 2–3 câu ngắn thôi, đừng dịch câu dài</p><div class="gm-btns"><button class="vc-mic" id="enMic" data-e="mic"><b>🎙</b><small>Nói</small></button><button class="vc-rb" data-e="again"><b>🔁</b><small>Nghe lại</small></button><button class="vc-rb" data-e="end"><b>📴</b><small>' + (curSec() >= GOAL ? 'Kết thúc' : 'Dừng') + '</small></button></div><button class="en-tlink" data-e="type">⌨️ Đang ở chỗ đông người, không nói được?</button><div class="tu-row gm-type" hidden><input id="enIn" placeholder="Gõ câu của sếp (gõ xong phải đọc to)…" autocomplete="off"><button class="go" data-e="send">Gửi</button></div>'; }
      else ctl = '<p class="st">Emma đang nghĩ…</p>';
    }
    el.innerHTML = '<div class="gm en">' + hud() + '<div class="gm-feed" id="enFeed">' + body + '</div><div class="gm-ctl">' + ctl + '</div></div>';
    const f = el.querySelector('#enFeed'); if (f) f.scrollTop = f.scrollHeight;
  }
  let lastTick = 0, ticks = 0;
  function clock() { const c = E().cur, now = Date.now(); if (c && !c.end && el && !el.hidden && !document.hidden) { if (c.day !== H.today) { c.day = H.today; c.sec = 0; } c.sec = (c.sec || 0) + Math.min(3, lastTick ? (now - lastTick) / 1000 : 1); if (++ticks % 20 === 0) H.save(); } lastTick = now; const s = todaySec(); const a = el && el.querySelector('#enClock'), b = el && el.querySelector('#enBar'); if (a) a.textContent = '⏱ ' + mmss(s) + ' / 15:00'; if (b) b.style.width = Math.min(100, s / GOAL * 100) + '%'; }

  /* ---------- flow ---------- */
  async function start() {
    const e = E(); if (busy) return;
    e.cur = { topic: TOPICS[e.ti % TOPICS.length], log: [], sec: 0, day: H.today }; busy = true; draw();
    try { const v = await turn(e.cur, null); busy = false; emma(v); }
    catch (x) { busy = false; e.cur = null; draw(); toast('Chưa kết nối được máy nhà, thử lại sau nhé.'); }
  }
  function emma(v) {
    const c = E().cur; if (!c) return;
    if (v.fix && v.fix.better) c.log.push({ k: 'fix', said: v.fix.said, better: v.fix.better, vi: v.fix.vi });
    c.log.push({ k: 'emma', t: v.say, vi: v.vi, hints: v.hints, keys: v.keys, idea: v.idea_vi, hl: 0 });
    if (v.phrase && v.phrase.en) addPhrase(v.phrase.en, v.phrase.vi, 0);
    if (v.fix && v.fix.better) addPhrase(v.fix.better, v.fix.vi || '', 0);
    H.save(); draw();
    // 14/12 sếp "toàn nhìn câu mẫu và gõ lại": câu sửa phải NÓI LẠI to 1 lần rồi cô mới hỏi tiếp
    if (v.fix && v.fix.better) { c.rep = { t: v.fix.better, then: v.say, tries: 0 }; draw(); prefetch(v.say); sayAll(['You can say: ' + v.fix.better, 'Say it with me.'], () => { if (E().cur === c && c.rep) mic(); }); return; }
    sayAll([v.say], () => { if (E().cur === c && !busy && !c.end) mic(); });
  }
  function addPhrase(en, vi, star) {
    const e = E(), k = String(en).trim(); if (!k || k.length > 120) return;
    const old = e.phrases.find(p => p.en.toLowerCase() === k.toLowerCase());
    if (old) { if (star) old.s = 1; return; }
    e.phrases.push({ en: k, vi: vi || '', d: H.today, s: star ? 1 : 0 }); if (e.phrases.length > 400) e.phrases = e.phrases.slice(-400);
  }
  function mic() {
    const c = E().cur; if (!c || busy || c.end) return;
    if (listening) { try { listening.stop(); } catch (e) { } return; }
    hear(answer);
  }
  const words = t => String(t || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
  function sim(a, b) { const A = words(a), B = words(b); if (!A.length || !B.length) return 0; const S = new Set(A); return B.filter(w => S.has(w)).length / Math.max(A.length, B.length); }
  function repDone(c, ok) {
    const r = c.rep; c.rep = null; if (ok) { try { H.sfx && H.sfx('ok'); } catch (x) { } }
    if (r.typed) { if (ok) { c.log.push({ k: 'nar', t: '✅ Đã đọc to câu vừa gõ' }); } return send(r.t, ok ? 'typed then read aloud' : 'typed, could not read aloud', 1); }
    c.log.push({ k: 'nar', t: ok ? '✅ Good! Nói lại đúng rồi' : '⏭ Lần sau nói lại câu đúng nhé' }); H.save(); draw();
    sayAll([ok ? 'Great!' : '', r.then], () => { if (E().cur === c && !busy && !c.end) mic(); });
  }
  async function answer(said) {
    const e = E(), c = e.cur; if (!c || busy) return;
    if (c.rep) { const ok = sim(c.rep.t, said) >= 0.6; if (!c.rep.typed) c.log.push({ k: 'me', t: said }); if (ok || ++c.rep.tries >= 2) return repDone(c, ok); H.save(); draw(); setMic(false, 'Chưa khớp lắm, nghe 🔊 rồi đọc lại nhé'); return; }
    const last = [...c.log].reverse().find(x => x.k === 'emma');
    const copied = last && last.hl >= 2 && (last.hints || []).some(h => sim(h.en, said) >= 0.8);
    return send(said, copied ? 'the learner just READ the sample answer word for word. Accept it, but ask them to say it again with a detail that is TRUE about themselves (in their own words).' : '', 0);
  }
  async function send(said, note, typed) {
    const c = E().cur; if (!c) return;
    if (!note && !typed) c.own = (c.own || 0) + 1;
    c.log.push({ k: 'me', t: said }); c.turns = (c.turns || 0) + 1; busy = true; draw();
    let v = null; try { v = await turn(c, said, note); } catch (x) { }
    busy = false;
    if (!v) { draw(); setMic(false, '⚠️ Mạng chậm, sếp nói lại nhé.'); return; }
    emma(v);
  }
  async function end() {
    const e = E(), c = e.cur; if (!c || busy) return; stopAll();
    c.t0 = 0; e.days[H.today] = (e.days[H.today] || 0) + Math.round(c.sec); c.sec = 0;
    if (!c.turns) { e.cur = null; H.save(); draw(); return; }
    c.end = true; busy = true; draw();
    let v = null; try { v = await summary(c); } catch (x) { }
    busy = false;
    const min = Math.max(1, Math.round((e.days[H.today] || 0) / 60));
    (v && v.phrases || []).slice(0, 5).forEach(p => p && p.en && addPhrase(p.en, p.vi, 1));
    c.log.push({ k: 'nar', t: '🗣 Câu tự nghĩ và nói: ' + (c.own || 0) + ' / ' + c.turns + ' lượt' });
    c.log.push(Object.assign({ k: 'sum', min }, v || { praise_vi: 'Buổi hôm nay sếp đã nói ' + c.turns + ' lượt. Tốt lắm!' }));
    e.sess = (e.sess || 0) + 1; e.ti = (e.ti || 0) + 1; e.last = c.topic[0] + ' (' + (c.own || 0) + ' câu tự nói / ' + c.turns + ' lượt)';
    try { H.addXP && H.addXP(5 + Math.min(15, c.turns)); if (todaySec() >= GOAL) H.cheer && H.cheer(); } catch (x) { }
    H.save(); draw();
    if (v && v.praise_vi) { /* đọc to câu hay cuối buổi để nhớ */ sayAll((v.phrases || []).slice(0, 3).map(p => p.en)); }
  }
  // gõ: tiếng Anh thì phải đọc to câu vừa gõ; tiếng Việt thì gửi luôn (cô sẽ chỉ câu tiếng Anh rồi bắt nói lại)
  function typedIn(v) { const c = E().cur; if (!c || busy) return; if (/[ăâđêôơưáàảãạéèẻẽẹíìỉĩịóòỏõọúùủũụýỳỷỹỵ]/i.test(v)) return send(v, 'typed in Vietnamese', 1); c.rep = { t: v, typed: 1, tries: 0 }; draw(); mic(); }
  function finish() { const e = E(); e.cur = null; H.save(); draw(); card(); }
  function toast(m) { try { H.toast(m); } catch (e) { alert(m); } }
  function onClick(ev) {
    const s = ev.target.closest('[data-esay]'); if (s) { stopAll(); say(s.dataset.esay); return; }
    const b = ev.target.closest('[data-e]'); if (!b) return; const k = b.dataset.e;
    if (k === 'close') return close();
    if (k === 'start') return start();
    if (k === 'mic') return mic();
    if (k === 'end') return end();
    if (k === 'finish') return finish();
    if (k === 'slow') { const e = E(); e.slow = !e.slow; H.save(); b.classList.toggle('on', e.slow); b.textContent = '🐢 ' + (e.slow ? 'Chậm' : 'Thường'); return; }
    if (k === 'again') { const c = E().cur, last = c && [...c.log].reverse().find(x => x.k === 'emma'); if (last) { stopAll(); say(last.t, () => mic()); } return; }
    if (k === 'type') { const r = el.querySelector('.gm-type'); if (r) { r.hidden = !r.hidden; const i = r.querySelector('input'); if (!r.hidden) i.focus(); } return; }
    if (k === 'send') { const i = el.querySelector('#enIn'); const v = (i && i.value || '').trim(); if (v) { stopAll(); typedIn(v); } }
    if (k === 'hint') { const c = E().cur, last = c && [...c.log].reverse().find(x => x.k === 'emma'); if (last) { last.hl = (last.hl || 0) + (last.hl === 0 && !(last.keys && last.keys.length) ? 2 : 1); H.save(); draw(); } return; }
    if (k === 'repskip') { const c = E().cur; if (c && c.rep) { stopAll(); repDone(c, false); } return; }
  }
  function open() {
    H = window.HOCX; if (!H) return;
    el = document.getElementById('encall'); if (!el) { el = document.createElement('div'); el.id = 'encall'; el.className = 'game-like'; document.body.appendChild(el); }
    el.hidden = false; document.body.style.overflow = 'hidden';
    if (!el.dataset.on) { el.addEventListener('click', onClick); el.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.id === 'enIn') { const v = ev.target.value.trim(); if (v) { stopAll(); typedIn(v); } } }); el.dataset.on = 1; }
    try { AU = AU || new Audio(); AU.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; AU.play().catch(() => { }); } catch (e) { }
    try { IOS() && Speech.unlockAC && Speech.unlockAC(); } catch (e) { }
    const e = E();
    if (e.cur && !e.cur.end) { if (!e.cur.log.length) e.cur = null; else { e.cur.t0 = 0; const last = [...e.cur.log].reverse().find(x => x.k === 'emma'); draw(); if (last) setTimeout(() => say(last.t, () => mic()), 400); } }
    draw(); clearInterval(tick); tick = setInterval(clock, 1000);
  }
  function close() {
    stopAll(); clearInterval(tick); const e = E();
    if (e.cur) e.cur.t0 = 0; H.save();
    if (el) { el.hidden = true; el.innerHTML = ''; } document.body.style.overflow = ''; card();
  }
  function card() {
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home) return;
    let box = document.getElementById('enCard');
    if (!box) { box = document.createElement('div'); box.id = 'enCard'; box.className = 'card gmc enc'; const g = document.getElementById('gameCard'); home.insertBefore(box, g ? g.nextSibling : home.firstChild); }
    const e = E(), s = todaySec(), done = s >= GOAL, tp = TOPICS[e.ti % TOPICS.length];
    box.innerHTML = '<div class="gmc-top"><div class="gmc-logo">EN</div><div><h2>Nói tiếng Anh với Emma</h2><p class="st">' + (done ? '✓ Hôm nay đã nói ' + Math.round(s / 60) + ' phút' : 'Hôm nay: ' + esc(e.cur && !e.cur.end ? e.cur.topic[0] : tp[0]) + ' · ' + Math.round(s / 60) + '/15 phút') + '</p></div></div>' +
      '<button class="btn gmc-go" id="enGo">' + (e.cur && !e.cur.end ? '📞 Gọi tiếp' : done ? '📞 Gọi thêm (tuỳ thích)' : '📞 Gọi Emma 15 phút') + '</button>';
    document.getElementById('enGo').onclick = open;
  }
  return { open, close, card };
})();

/* 14/12 sếp đồng ý ý tưởng từ bài Dan Koe: ô "Tôi là người…" trên đầu trang. Sếp TỰ viết (em không viết hộ):
   câu nhân dạng, anti-vision (1 năm nữa nếu không đổi), vision (một ngày khi đã giỏi). Thấy mỗi lần mở trang. Lưu S.me. */
window.MeCard = (function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let editing = false;
  function card() {
    const H = window.HOCX, home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home) return;
    let box = document.getElementById('meCard');
    if (!box) { box = document.createElement('div'); box.id = 'meCard'; box.className = 'card mec'; }
    if (home.firstChild !== box) home.insertBefore(box, home.firstChild);
    const m = H.S.me || {}, empty = !(m.who || m.anti || m.vision);
    if (empty && !editing) {
      box.innerHTML = '<h2>🪞 Tôi là người…</h2><p class="st">Viết 3 dòng bằng lời của sếp: mình muốn thành người thế nào, 1 năm nữa sẽ ra sao nếu không đổi, và một ngày khi đã giỏi. Mỗi lần mở trang sẽ thấy.</p><button class="btn" id="meOpen" style="width:100%">✍️ Viết ngay (5 phút)</button>';
      box.querySelector('#meOpen').onclick = () => { editing = true; card(); }; return;
    }
    if (empty || editing) {
      box.innerHTML = '<h2>🪞 Tôi là người…</h2><p class="st">Sếp tự viết bằng lời của mình, viết thật, không cần hay. Mỗi lần mở trang sẽ thấy trước khi học.</p>' +
        '<label>Tôi là người…<textarea id="meWho" rows="2" placeholder="vd: nói tiếng Trung mỗi ngày, đang chuẩn bị đi làm ở công ty Trung Quốc">' + esc(m.who) + '</textarea></label>' +
        '<label class="bad">😨 Nếu tôi không thay đổi, 1 năm nữa…<textarea id="meAnti" rows="4" placeholder="Viết cảnh tệ nhất, càng cụ thể càng tốt: phỏng vấn thì sao, thu nhập thì sao, cảm giác thế nào…">' + esc(m.anti) + '</textarea></label>' +
        '<label class="good">🌅 Một ngày của tôi khi đã nói giỏi…<textarea id="meVis" rows="4" placeholder="Sáng làm gì, đi làm ở đâu, nói chuyện với ai bằng tiếng Trung / tiếng Anh, cảm giác thế nào…">' + esc(m.vision) + '</textarea></label>' +
        '<div class="me-row"><button class="btn" id="meSave">Lưu</button>' + '<button class="btn ghost" id="meCancel">Huỷ</button>' + '</div>';
      box.querySelector('#meSave').onclick = () => {
        const v = id => box.querySelector(id).value.trim();
        H.S.me = { who: v('#meWho'), anti: v('#meAnti'), vision: v('#meVis'), at: Date.now() }; editing = false; H.save(); card();
      };
      const c = box.querySelector('#meCancel'); if (c) c.onclick = () => { editing = false; card(); };
      return;
    }
    box.innerHTML = '<div class="me-who">🪞 Tôi là người ' + esc(m.who || '…') + '</div>' +
      (m.anti ? '<div class="me-anti"><b>😨 Nếu không thay đổi, 1 năm nữa:</b> ' + esc(m.anti) + '</div>' : '') +
      (m.vision ? '<div class="me-vis"><b>🌅 Khi đã giỏi:</b> ' + esc(m.vision) + '</div>' : '') +
      '<button class="me-edit" id="meEdit">✏️ Sửa</button>';
    box.querySelector('#meEdit').onclick = () => { editing = true; card(); };
  }
  return { card };
})();
