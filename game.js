/* 13/12 "Game đi làm": sếp học tiếng Trung để xin việc, cách học bài–từ–kiểm tra không tạo hứng.
   Người chơi là 小越, nhân viên mới người Việt ở 华龙公司. Mỗi ngày game = một ca làm 3 tình huống, nhân vật nói bằng giọng riêng,
   người chơi trả lời bằng mic, AI chấm → lương, uy tín, thăng chức. Chỉ dùng từ các bài sách đã học. Một ca mới mỗi ngày thật,
   học xong buổi với cô thì được thêm một ca. */
window.Game = (function () {
  let H = null, el = null, AU = null, busy = false, listening = null, micTok = 0, playTok = 0;
  const CH = {
    wang: { n: '王经理', vi: 'Trưởng phòng Vương', a: '王', c: '#3b5b92', vo: 'b' },
    li: { n: '小李', vi: 'Đồng nghiệp Tiểu Lý', a: '李', c: '#c2507a', vo: 'g' },
    chen: { n: '陈先生', vi: 'Khách hàng ông Trần', a: '陈', c: '#2f8f6b', vo: 'm' },
    zhang: { n: '张姐', vi: 'Chị Trương lễ tân', a: '张', c: '#b8742a', vo: '' }
  };
  const RANKS = [[0, '实习生', 'Thực tập sinh'], [40, '职员', 'Nhân viên chính thức'], [110, '组长', 'Tổ trưởng'], [220, '主管', 'Trưởng nhóm'], [380, '经理', 'Quản lý']];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IOS = () => !!(window.Speech && Speech.isIOS);
  function G() { const S = H.S; S.game = S.game || { day: 0, salary: 0, rep: 0, story: [], days: {}, cur: null }; S.game.days = S.game.days || {}; return S.game; }
  function rank(rep) { let r = RANKS[0], nx = null; for (const x of RANKS) if (rep >= x[0]) r = x; else { nx = x; break; } return { r, nx }; }
  function units() { return (window.COURSE || []).filter(u => u.kind === 'hn'); }
  function known() {
    const U = units(), t = H.S.tutor || {}, cur = t.lesson || 'n1';
    let k = U.findIndex(u => u.id === cur); if (k < 0) k = 0;
    const done = U.filter(u => (t.passed || {})[u.id] || (H.S.course && H.S.course[u.id] && H.S.course[u.id].stars)).map(u => U.indexOf(u));
    k = Math.max(k, ...done, 0);
    return U.slice(0, k + 1);
  }
  function shiftsLeft() {
    const g = G(), today = H.today, used = g.days[today] || 0, bonus = (H.S.tutor && H.S.tutor.days && H.S.tutor.days[today]) ? 1 : 0;
    return Math.max(0, 1 + bonus - used);
  }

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
  function ctx() {
    const g = G(), U = known(), rk = rank(g.rep).r;
    const words = [].concat(...U.map(u => u.w.map(x => x.split('|').slice(0, 2).join(' ')))).join(', ');
    return 'GAME ĐI LÀM: trò chơi nhập vai giúp người Việt mới học tiếng Trung luyện nói để đi làm.\n' +
      'Người chơi: 小越 (Xiǎo Yuè), nhân viên mới người Việt ở công ty thương mại 华龙公司 tại Hà Nội, chức vụ hiện tại ' + rk[1] + ' (' + rk[2] + ').\n' +
      'Nhân vật: wang = 王经理 trưởng phòng, nghiêm nhưng tốt bụng; li = 小李 đồng nghiệp nữ vui tính, hay rủ ăn trưa; chen = 陈先生 khách hàng Trung Quốc khó tính; zhang = 张姐 lễ tân thân thiện.\n' +
      'TỪ NGƯỜI CHƠI ĐÃ HỌC: ' + words + '\nQUY TẮC NGÔN NGỮ: câu nhân vật nói tự nhiên, ngắn (tối đa 12 chữ), ƯU TIÊN từ đã học, được dùng thêm từ HSK1 rất đơn giản (người chơi luôn thấy pinyin + nghĩa). Câu người chơi cần nói chỉ dùng từ đã học, đại từ 我/你/您/是, hoặc từ vừa xuất hiện trong câu nhân vật.' + '\n' +
      'Truyện các ngày trước: ' + ((g.story || []).slice(-5).join(' | ') || '(chưa có, đây là ngày đầu đi làm)');
  }
  async function newScene() {
    const g = G();
    const p = ctx() + '\n\nViết NGÀY ' + (g.day + 1) + ' (một ca làm). Tình huống đời thường nơi công sở, có chút kịch tính hoặc hài hước, nối tiếp truyện cũ. ' +
      'Trả về JSON: {"title_vi":"tên tập ngắn hấp dẫn","place_vi":"địa điểm","intro_vi":"2 câu kể chuyện tiếng Việt mở đầu","beats":[{"who":"wang|li|chen|zhang","zh":"câu nhân vật nói","py":"pinyin có dấu","vi":"nghĩa","goal_vi":"người chơi cần đáp lại thế nào (tiếng Việt, ngắn)","hints":[{"zh":"câu mẫu người chơi có thể nói","py":"...","vi":"..."},{"zh":"...","py":"...","vi":"..."}]}],"hook_vi":"1 câu bỏ ngỏ khiến người chơi muốn biết ngày mai"}. ' +
      'Đúng 3 beats, các nhân vật khác nhau nếu hợp lý, mỗi beat một việc khác nhau (chào, trả lời câu hỏi, xử lý việc nhỏ). Mỗi beat có 2 câu mẫu KHÁC NHAU, ngắn (2–6 chữ). intro_vi kể sinh động như mở đầu phim.';
    const v = await ai(p);
    if (!v || !Array.isArray(v.beats) || !v.beats.length) throw new Error('bad');
    v.beats = v.beats.slice(0, 3).map(b => Object.assign(b, { who: CH[b.who] ? b.who : 'wang', hints: (b.hints || []).slice(0, 2) }));
    return v;
  }
  async function judge(beat, said) {
    const p = ctx() + '\n\nTÌNH HUỐNG: ' + CH[beat.who].n + ' nói: ' + beat.zh + ' (' + beat.vi + '). Người chơi cần: ' + beat.goal_vi + '.\n' +
      'Người chơi nói (máy nhận giọng, có thể nhận nhầm chữ đồng âm, hãy xét theo âm): "' + said + '"\n' +
      'Chấm rộng lượng như người thật nghe hiểu. Trả JSON: {"score":2 nếu hiểu được và hợp tình huống, 1 nếu hiểu được một phần hoặc chưa đủ ý, 0 nếu không hiểu hoặc lạc đề,' +
      '"npc_zh":"nhân vật đáp lại đúng tính cách (ngắn, chỉ từ đã học)","npc_py":"...","npc_vi":"...","tip_vi":"1 câu góp ý tiếng Việt nhẹ nhàng nếu score<2, có thể gợi câu đúng kèm pinyin; rỗng nếu tốt"}';
    const v = await ai(p); v.score = Math.max(0, Math.min(2, +v.score || 0)); return v;
  }

  /* ---------- audio ---------- */
  function play(zh, vo, done) {
    const tok = ++playTok; AU = AU || new Audio();
    try { Speech.sessionType && Speech.sessionType('playback'); } catch (e) { }
    const fin = () => { if (tok === playTok && done) { const d = done; done = null; d(); } };
    AU.onended = () => setTimeout(fin, 150); AU.onerror = fin;
    AU.src = window.HOC_API + 'tts?r=n' + (vo ? '&vo=' + vo : '') + (IOS() ? '&pad=1' : '') + '&t=' + encodeURIComponent(zh);
    AU.play().catch(e => { if (e && e.name !== 'AbortError') fin(); });
    setTimeout(() => { if (AU.paused && !AU.ended && AU.currentTime === 0) fin(); }, 12000);
  }
  function stopAll() { playTok++; micTok++; try { AU && AU.pause(); } catch (e) { } if (listening) { try { listening.abort ? listening.abort() : listening.stop(); } catch (e) { } listening = null; } }

  /* ---------- mic ---------- */
  function hear(target, cb) {
    stopAll(); const tok = micTok; setMic(true, '🎙 Đang nghe… nói xong dừng 1 giây');
    const fail = m => { if (tok !== micTok) return; listening = null; setMic(false, m); };
    if (IOS() && window.HOC_API && Speech.canRec && Speech.canRec()) {
      listening = Speech.listenRec({ max: 15000, silence: 1300, onLevel: (v, sp) => { if (tok === micTok && sp) setMic(true, '🎙 Đang nghe em… (nói xong dừng 1 giây)'); },
        onDone: async ({ blob, spoke }) => {
          if (tok !== micTok) return; listening = null;
          if (!blob || !spoke || blob.size < 1500) return fail('🤔 Chưa nghe thấy. Bấm 🎙 nói to hơn nhé.');
          setMic(false, '👂 Đang nghe lại…');
          try { const j = await fetch(window.HOC_API + 'stt?t=' + encodeURIComponent(target || ''), { method: 'POST', body: blob, signal: AbortSignal.timeout(25000) }).then(x => x.json()); if (tok !== micTok) return; if (!j.text) return fail('🤔 Chưa nghe ra tiếng Trung, nói lại nhé.'); cb(j.text); }
          catch (e) { fail('⚠️ Mạng chậm, bấm 🎙 nói lại nhé.'); }
        }, onError: m => fail('⚠️ ' + m) });
      return;
    }
    if (!window.Speech || !Speech.hasAny()) return fail('Máy này chưa nhận giọng, em gõ câu trả lời nhé.');
    let partial = '';
    listening = Speech.listen({ lang: 'zh-CN', force: true, noRec: true, max: 20000, continuous: true, silence: 2000,
      onPartial: p => { if (tok !== micTok) return; partial = p || partial; if (p) setMic(true, '🎙 ' + p); },
      onDone: ({ alts }) => { if (tok !== micTok) return; listening = null; const h = ((alts && alts[0]) || partial || '').trim(); if (!h) return fail('🤔 Chưa nghe thấy. Bấm 🎙 nói lại nhé.'); cb(h.replace(/[0-9]/g, d => '零一二三四五六七八九'[d])); },
      onError: m => fail('⚠️ ' + (m || 'Chưa bật được micro')) });
    if (!listening) fail('⚠️ Chưa bật được micro, bấm 🎙 thử lại.');
  }
  function setMic(on, msg) { const b = el && el.querySelector('#gmMic'); if (b) b.classList.toggle('on', on); const s = el && el.querySelector('#gmSt'); if (s && msg != null) s.textContent = msg; }

  /* ---------- flow ---------- */
  function hud() {
    const g = G(), { r, nx } = rank(g.rep), pct = nx ? Math.round((g.rep - r[0]) / (nx[0] - r[0]) * 100) : 100;
    return '<div class="gm-hud"><button class="gm-x" data-g="close" aria-label="Thoát">✕</button><div class="gm-stat"><b>📅 Ngày ' + Math.max(1, g.day + (g.cur ? 1 : 0)) + '</b><span>💰 ¥' + (g.salary + (g.cur && !g.cur.end ? g.cur.earn || 0 : 0)) + '</span><span>⭐ ' + (g.rep + (g.cur && !g.cur.end ? g.cur.repGain || 0 : 0)) + '</span></div>' +
      '<div class="gm-rank"><span class="hzf">' + r[1] + '</span> ' + r[2] + (nx ? '<i><u style="width:' + pct + '%"></u></i><small>còn ' + (nx[0] - g.rep) + '⭐ lên ' + nx[2] + '</small>' : '') + '</div></div>';
  }
  function bubble(x) {
    if (x.k === 'nar') return '<div class="gm-nar">' + esc(x.t) + '</div>';
    if (x.k === 'me') return '<div class="gm-me"><span>' + esc(x.t) + '</span>' + (x.s != null ? '<em class="sc' + x.s + '">' + ['😕 chưa ổn', '🙂 tạm được', '🌟 xuất sắc'][x.s] + (x.gain ? ' · ' + x.gain : '') + '</em>' : '') + '</div>';
    if (x.k === 'tip') return '<div class="gm-tip">💡 ' + esc(x.t) + '</div>';
    const c = CH[x.who] || CH.wang;
    return '<div class="gm-npc"><b class="gm-av" style="background:' + c.c + '">' + c.a + '</b><div><small>' + c.n + ' · ' + c.vi + '</small><button class="gm-line" data-gsay="' + esc(x.zh) + '" data-vo="' + c.vo + '"><span class="hzf">' + esc(x.zh) + '</span><i>' + esc(x.py) + '</i><em>' + esc(x.vi) + '</em></button></div></div>';
  }
  function draw() {
    if (!el) return;
    const g = G(), c = g.cur;
    let body = '', ctl = '';
    if (!c) {
      const left = shiftsLeft(), { r } = rank(g.rep);
      body = '<div class="gm-lobby"><div class="gm-logo hzf">华龙公司</div><p>Em là <b>小越</b>, nhân viên mới người Việt. Mỗi ngày một ca làm: sếp giao việc, đồng nghiệp bắt chuyện, khách gọi tới. <b>Nói tiếng Trung</b> để xử lý, làm tốt thì <b>tăng lương, thăng chức</b>.</p>' +
        (g.story.length ? '<div class="gm-prev"><b>Lần trước:</b> ' + esc(g.story[g.story.length - 1].replace(/^(Ngày \d+:\s*)+/, '')) + '</div>' : '') +
        (g.hook ? '<div class="gm-hook">🔔 ' + esc(g.hook) + '</div>' : '') + '</div>';
      ctl = left ? '<button class="btn gm-go" data-g="start">' + (g.day ? '▶ Vào ca ngày ' + (g.day + 1) : '▶ Ngày đầu đi làm') + '</button>' :
        '<p class="gm-wait">Hết ca hôm nay. ' + ((H.S.tutor && H.S.tutor.days && H.S.tutor.days[H.today]) ? 'Mai quay lại làm tiếp nhé!' : 'Học xong buổi với cô hôm nay để được <b>làm thêm 1 ca</b>.') + '</p>';
    } else {
      body = c.log.map(bubble).join('') + (busy ? '<div class="gm-nar gm-dots">…</div>' : '');
      const b = c.scene && c.scene.beats[c.i];
      if (c.end) ctl = '<div class="gm-end"><h3>🏁 Hết ca ngày ' + c.d + '</h3><p>Hôm nay: <b>+¥' + c.earn + '</b> · <b>+' + c.repGain + '⭐</b></p>' + (c.promo ? '<p class="gm-promo">🎉 THĂNG CHỨC: ' + esc(c.promo) + '!</p>' : '') + '<p class="gm-hook">🔔 ' + esc(c.scene.hook_vi || '') + '</p><button class="btn gm-go" data-g="finish">Tan ca</button></div>';
      else if (b && !busy) ctl = '<div class="gm-goal">🎯 ' + esc(b.goal_vi || 'Đáp lại') + '</div>' + (c.hint !== c.i ? '<button class="en-more" data-g="hint">💡 Bí quá? Xem câu mẫu</button>' : '<div class="gm-hints">' + (b.hints || []).map(h => '<button data-gsay="' + esc(h.zh) + '" data-vo=""><span class="hzf">' + esc(h.zh) + '</span><i>' + esc(h.py) + '</i><em>' + esc(h.vi) + '</em></button>').join('') + '</div>') +
        '<p class="st" id="gmSt">Tự nghĩ rồi bấm 🎙 nói (tự nói được thưởng gấp 2,5 lần nhìn mẫu)</p><div class="gm-btns"><button class="vc-mic" id="gmMic" data-g="mic"><b>🎙</b><small>Nói</small></button><button class="vc-rb" data-g="skip"><b>⏭</b><small>Bỏ qua</small></button></div><button class="en-tlink" data-g="type">⌨️ Không nói được lúc này?</button><div class="tu-row gm-type" hidden><input id="gmIn" placeholder="Gõ chữ Hán hoặc pinyin…" autocomplete="off"><button class="go" data-g="send">Gửi</button></div>';
      else if (busy) ctl = '<p class="st">…</p>';
    }
    el.innerHTML = '<div class="gm">' + hud() + '<div class="gm-feed" id="gmFeed">' + body + '</div><div class="gm-ctl">' + ctl + '</div></div>';
    const f = el.querySelector('#gmFeed'); if (f) f.scrollTop = f.scrollHeight;
  }
  let pre = null;
  function prefetch() { const g = G(); if (pre || g.cur || (g.next && g.next.d === g.day + 1)) return; pre = newScene().then(sc => { const gg = G(); if (gg.day === g.day) { gg.next = { d: g.day + 1, sc }; H.save(); } }).catch(() => { }).finally(() => { pre = null; }); }
  async function start() {
    const g = G(); if (busy || !shiftsLeft()) return;
    busy = true; g.cur = { d: g.day + 1, scene: null, i: 0, log: [{ k: 'nar', t: 'Đang vào ca…' }], earn: 0, repGain: 0 }; draw();
    try {
      let sc = g.next && g.next.d === g.day + 1 ? g.next.sc : null; g.next = null;
      if (!sc && pre) { await pre; sc = g.next && g.next.d === g.day + 1 ? g.next.sc : null; g.next = null; }
      if (!sc) sc = await newScene();
      g.days[H.today] = (g.days[H.today] || 0) + 1;
      g.cur.scene = sc; g.cur.log = [{ k: 'nar', t: '📍 ' + (sc.place_vi || '') + ' — ' + (sc.title_vi || '') }, { k: 'nar', t: sc.intro_vi || '' }];
      busy = false; H.save(); beat();
    } catch (e) { busy = false; g.cur = null; draw(); toast('Chưa kết nối được máy nhà, thử lại sau nhé.'); }
  }
  function beat() {
    const g = G(), c = g.cur, b = c.scene.beats[c.i];
    c.log.push({ k: 'npc', who: b.who, zh: b.zh, py: b.py, vi: b.vi }); c.tries = 0; H.save(); draw();
    play(b.zh, CH[b.who].vo, () => { if (G().cur === c && !busy && !c.end) mic(); });
  }
  function mic() {
    const c = G().cur; if (!c || busy || c.end) return;
    if (listening) { try { listening.stop(); } catch (e) { } return; }
    const b = c.scene.beats[c.i]; hear((b.hints && b.hints[0] && b.hints[0].zh) || '', answer);
  }
  async function answer(said) {
    const g = G(), c = g.cur; if (!c || busy) return;
    const b = c.scene.beats[c.i]; const me = { k: 'me', t: said }; c.log.push(me); busy = true; draw();
    let v = null; try { v = await judge(b, said); } catch (e) { }
    busy = false;
    if (!v) { c.log.pop(); draw(); setMic(false, '⚠️ Mạng chậm, em nói lại nhé.'); return; }
    me.s = v.score; c.tries = (c.tries || 0) + 1;
    if (v.score) { const pk = c.hint === c.i, money = Math.round((v.score === 2 ? 40 + c.d * 5 : 15) * (pk ? 0.4 : 1)), rp = pk ? 1 : v.score === 2 ? 6 : 2; c.earn += money; c.repGain += rp; me.gain = '+¥' + money + ' +' + rp + '⭐' + (pk ? ' (nhìn mẫu)' : ''); try { H.sfx && H.sfx(v.score === 2 ? 'ok' : 'tap'); } catch (e) { } }
    if (v.npc_zh) c.log.push({ k: 'npc', who: b.who, zh: v.npc_zh, py: v.npc_py, vi: v.npc_vi });
    if (v.tip_vi) c.log.push({ k: 'tip', t: v.tip_vi });
    const next = v.score > 0 || c.tries >= 2;
    H.save(); draw();
    const go = () => { if (G().cur !== c) return; if (!next) { setMic(false, 'Thử nói lại lần nữa nhé (bấm 🎙)'); return mic(); } advance(); };
    if (v.npc_zh) play(v.npc_zh, CH[b.who].vo, go); else setTimeout(go, 600);
  }
  function advance() {
    const g = G(), c = g.cur; c.i++;
    if (c.i < c.scene.beats.length) return beat();
    const before = rank(g.rep).r; g.salary += c.earn; g.rep += c.repGain; const after = rank(g.rep).r;
    if (after !== before) c.promo = after[1] + ' · ' + after[2];
    c.end = true; try { H.addXP && H.addXP(10 + c.repGain); H.cheer && H.cheer(); } catch (e) { }
    H.save(); draw();
  }
  function finish() {
    const g = G(), c = g.cur; if (!c) return;
    g.day = c.d; g.hook = c.scene.hook_vi || ''; g.story = (g.story || []).concat('Ngày ' + c.d + ': ' + String(c.scene.title_vi || '').replace(/^(Ngày \d+:\s*)+/, '') + ' (' + (c.repGain >= 12 ? 'làm tốt' : 'còn vấp') + ')').slice(-20);
    g.cur = null; H.save(); draw(); card(); prefetch();
  }
  function skip() { const c = G().cur; if (!c || busy) return; stopAll(); c.log.push({ k: 'me', t: '(bỏ qua)', s: 0 }); advance(); }
  function toast(m) { try { H.toast(m); } catch (e) { alert(m); } }
  function onClick(e) {
    const s = e.target.closest('[data-gsay]'); if (s) { stopAll(); play(s.dataset.gsay, s.dataset.vo || ''); return; }
    const b = e.target.closest('[data-g]'); if (!b) return; const k = b.dataset.g;
    if (k === 'close') return close();
    if (k === 'start') return start();
    if (k === 'mic') return mic();
    if (k === 'skip') return skip();
    if (k === 'hint') { const c = G().cur; if (c) { c.hint = c.i; H.save(); draw(); } return; }
    if (k === 'finish') return finish();
    if (k === 'type') { const r = el.querySelector('.gm-type'); if (r) { r.hidden = !r.hidden; const i = r.querySelector('input'); if (!r.hidden) i.focus(); } return; }
    if (k === 'send') { const i = el.querySelector('#gmIn'); const v = (i && i.value || '').trim(); if (v) { stopAll(); answer(v); } }
  }
  function open() {
    H = window.HOCX; if (!H) return;
    el = document.getElementById('game'); if (!el) { el = document.createElement('div'); el.id = 'game'; document.body.appendChild(el); }
    el.hidden = false; document.body.style.overflow = 'hidden';
    if (!el.dataset.on) { el.addEventListener('click', onClick); el.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'gmIn') { const v = e.target.value.trim(); if (v) { stopAll(); answer(v); } } }); el.dataset.on = 1; }
    try { AU = AU || new Audio(); AU.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; AU.play().catch(() => { }); } catch (e) { }
    try { IOS() && Speech.unlockAC && Speech.unlockAC(); } catch (e) { }
    const g = G(); if (g.cur && !g.cur.scene && !busy) g.cur = null; draw(); if (!g.cur) prefetch();
    if (g.cur && g.cur.scene && !g.cur.end) { const b = g.cur.scene.beats[g.cur.i]; setTimeout(() => play(b.zh, CH[b.who].vo, () => mic()), 400); }
  }
  function close() { stopAll(); if (el) { el.hidden = true; el.innerHTML = ''; } document.body.style.overflow = ''; card(); }
  function card() {
    H = window.HOCX; const home = document.querySelector('.pg[data-pg=home] .wrap'); if (!H || !home) return;
    let box = document.getElementById('gameCard'); if (!box) { box = document.createElement('div'); box.id = 'gameCard'; box.className = 'card gmc'; home.insertBefore(box, home.firstChild); }
    const g = G(), { r } = rank(g.rep), left = shiftsLeft();
    box.innerHTML = '<div class="gmc-top"><div class="gmc-logo hzf">华龙</div><div><h2>Đi làm ở 华龙公司</h2><p class="st">' + (g.day ? 'Ngày ' + g.day + ' · <span class="hzf">' + r[1] + '</span> ' + r[2] + ' · 💰 ¥' + g.salary : 'Game nhập vai: nói tiếng Trung để đi làm, kiếm lương, thăng chức') + '</p></div></div>' +
      (g.hook ? '<p class="gmc-hook">🔔 ' + esc(g.hook) + '</p>' : '') +
      '<button class="btn gmc-go" id="gmGo">' + (g.cur && !g.cur.end ? '▶ Làm tiếp ca đang dở' : left ? (g.day ? '▶ Vào ca ngày ' + (g.day + 1) : '▶ Bắt đầu ngày đầu đi làm') : '✓ Xong ca hôm nay') + '</button>' +
      (!left && !(g.cur && !g.cur.end) ? '<p class="st">' + ((H.S.tutor && H.S.tutor.days && H.S.tutor.days[H.today]) ? 'Mai mở ca mới.' : 'Học xong buổi với cô hôm nay để được làm thêm 1 ca.') + '</p>' : '');
    document.getElementById('gmGo').onclick = open;
  }
  return { open, close, card };
})();
