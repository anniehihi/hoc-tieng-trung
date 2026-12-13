/* Speech: Chinese speech recognition (Chrome zh-CN first, Claude dictation as fallback),
   per-character pronunciation scoring with pinyin, own-voice recording and tone-contour comparison. */
window.Speech = (function () {
  const PY = {};
  (window.PY_DATA || '').split(';').forEach(p => { if (p) PY[p[0]] = p.slice(1).split(','); });
  const CTX = window.PY_CTX || {};
  const esc = v => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const isHz = c => /[㐀-鿿]/.test(c);
  const base = p => p.replace(/\d$/, ''), tone = p => +(p.slice(-1)) || 5;

  /* ---------- pinyin helpers ---------- */
  const MARK = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };
  function mark(p) {
    if (!p || !/\d$/.test(p)) return p || '';
    let s = p.slice(0, -1).replace(/v/g, 'ü'), t = tone(p);
    if (t === 5) return s;
    const v = s.replace(/ü/g, 'v');
    let i = v.search(/[ae]/); if (i < 0) i = v.indexOf('ou'); if (i < 0) { for (let k = v.length - 1; k >= 0; k--) if ('aeiouv'.includes(v[k])) { i = k; break; } }
    if (i < 0) return s;
    const ch = v[i];
    return s.slice(0, i) + MARK[ch][t - 1] + s.slice(i + 1);
  }
  const TONE_VI = ['', 'thanh 1 (ngang, cao)', 'thanh 2 (đi lên)', 'thanh 3 (xuống rồi lên)', 'thanh 4 (rơi mạnh)', 'thanh nhẹ'];
  const INI = /^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/;
  const NEAR = [['zh', 'z'], ['ch', 'c'], ['sh', 's'], ['n', 'l'], ['f', 'h'], ['j', 'zh'], ['q', 'ch'], ['x', 'sh'], ['b', 'p'], ['d', 't'], ['g', 'k'], ['r', 'l']];
  const near = (a, b) => {
    const A = INI.exec(a), B = INI.exec(b); if (!A || !B) return false;
    if (A[2] === B[2]) return NEAR.some(([x, y]) => (A[1] === x && B[1] === y) || (A[1] === y && B[1] === x));
    if (A[1] === B[1]) return [['in', 'ing'], ['en', 'eng'], ['an', 'ang'], ['un', 'ong'], ['u', 'ü'], ['e', 'o']].some(([x, y]) => (A[2] === x && B[2] === y) || (A[2] === y && B[2] === x));
    return false;
  };
  const INI_VI = { zh: 'zh (uốn lưỡi)', z: 'z', ch: 'ch (uốn lưỡi, bật hơi)', c: 'c (bật hơi)', sh: 'sh (uốn lưỡi)', s: 's', n: 'n', l: 'l', p: 'p (bật hơi)', b: 'b', t: 't (bật hơi)', d: 'd', k: 'k (bật hơi)', g: 'g', q: 'q (bật hơi)', j: 'j', x: 'x', f: 'f', h: 'h', r: 'r' };

  /* ---------- numbers in recognised text -> hanzi ---------- */
  const D = '零一二三四五六七八九';
  function num(n) {
    n = +n; if (!isFinite(n) || n > 9999) return String(n);
    if (n < 10) return D[n];
    if (n < 20) return '十' + (n % 10 ? D[n % 10] : '');
    if (n < 100) return D[Math.floor(n / 10)] + '十' + (n % 10 ? D[n % 10] : '');
    if (n < 1000) { const r = n % 100; return D[Math.floor(n / 100)] + '百' + (r ? (r < 10 ? '零' : '') + (r < 20 && r >= 10 ? '一' + num(r) : num(r)) : ''); }
    const r = n % 1000; return D[Math.floor(n / 1000)] + '千' + (r ? (r < 100 ? '零' : '') + num(r) : '');
  }
  const clean = s => String(s || '').replace(/\d+/g, m => num(m)).split('').filter(isHz);

  /* ---------- expected syllables ---------- */
  function expected(text) {
    const chars = String(text).split('').filter(isHz);
    const ctx = (CTX[text] || CTX[chars.join('')] || '').split(' ').filter(x => /^[a-zü]+\d$/.test(x));
    return chars.map((c, i) => ({ c, py: ctx.length === chars.length ? ctx[i] : (PY[c] || ['?5'])[0] }));
  }

  /* ---------- compare one character ---------- */
  function cmp(e, h) {
    if (e.c === h) return { st: 'ok' };
    const rs = PY[h] || [];
    if (!rs.length) return { st: 'bad' };
    if (rs.includes(e.py)) return { st: 'ok', homo: 1, hpy: e.py };
    const sameBase = rs.filter(r => base(r) === base(e.py));
    if (sameBase.length) {
      if (tone(e.py) === 5) return { st: 'ok', homo: 1, hpy: sameBase[0] };
      return { st: 'tone', hpy: sameBase[0] };
    }
    const nr = rs.find(r => near(base(r), base(e.py)));
    if (nr) return { st: 'near', hpy: nr };
    return { st: 'bad', hpy: rs[0] };
  }
  const COST = { ok: 0, tone: 0.4, near: 0.6, bad: 1 }, VAL = { ok: 1, tone: 0.5, near: 0.5, bad: 0, miss: 0 };

  function scoreOne(E, H) {
    const n = E.length, m = H.length, d = [], bt = [];
    for (let i = 0; i <= n; i++) { d.push(new Array(m + 1).fill(0)); bt.push(new Array(m + 1).fill(0)); }
    for (let i = 1; i <= n; i++) { d[i][0] = i; bt[i][0] = 1; }
    for (let j = 1; j <= m; j++) { d[0][j] = j * 0.5; bt[0][j] = 2; }
    const memo = {};
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
      const r = memo[i + ',' + j] = cmp(E[i - 1], H[j - 1]);
      const a = d[i - 1][j - 1] + COST[r.st], b = d[i - 1][j] + 1, c = d[i][j - 1] + 0.5;
      if (a <= b && a <= c) { d[i][j] = a; bt[i][j] = 0; } else if (b <= c) { d[i][j] = b; bt[i][j] = 1; } else { d[i][j] = c; bt[i][j] = 2; }
    }
    const items = new Array(n); let extra = 0, i = n, j = m;
    while (i > 0 || j > 0) {
      const t = bt[i][j];
      if (i > 0 && j > 0 && t === 0) { const r = memo[i + ',' + j]; items[i - 1] = Object.assign({ c: E[i - 1].c, py: E[i - 1].py, h: H[j - 1] }, r); i--; j--; }
      else if (i > 0 && (j === 0 || t === 1)) { items[i - 1] = { c: E[i - 1].c, py: E[i - 1].py, st: 'miss' }; i--; }
      else { extra++; j--; }
    }
    const sum = items.reduce((s, x) => s + VAL[x.st], 0);
    const pct = Math.max(0, Math.round(sum / Math.max(1, n) * 100 - Math.max(0, extra - 1) * 5));
    return { pct, items, extra };
  }

  function score(text, alts) {
    const E = expected(text);
    let best = null;
    (alts || []).forEach(a => {
      const H = clean(a); if (!H.length) return;
      const r = scoreOne(E, H); r.heard = String(a);
      if (!best || r.pct > best.pct) best = r;
    });
    if (!best) return { pct: 0, items: E.map(e => ({ c: e.c, py: e.py, st: 'miss' })), heard: (alts || [])[0] || '', none: 1, latin: (alts || []).some(a => /[a-zà-ỹ]/i.test(a)) };
    return best;
  }

  function render(r) {
    const cls = { ok: 'sp-ok', tone: 'sp-tone', near: 'sp-near', bad: 'sp-bad', miss: 'sp-miss' };
    let h = '<div class="sp-res"><div class="sp-pct"><b>' + r.pct + '</b><span>điểm phát âm</span></div><div class="sp-row">' +
      r.items.map(x => '<span class="sp-c ' + cls[x.st] + '"><b>' + esc(x.c) + '</b><i>' + esc(mark(x.py)) + '</i></span>').join('') + '</div>';
    const tips = [];
    r.items.forEach(x => {
      if (x.st === 'tone') tips.push(esc(x.c) + ' ' + esc(mark(x.py)) + ': cần ' + TONE_VI[tone(x.py)] + '; máy nghe thành ' + esc(mark(x.hpy)) + ', tức ' + TONE_VI[tone(x.hpy)]);
      else if (x.st === 'near') {
        const A = INI.exec(base(x.py)), B = INI.exec(base(x.hpy));
        tips.push(esc(x.c) + ' ' + esc(mark(x.py)) + ': máy nghe thành ' + esc(mark(x.hpy)) + (A[1] !== B[1] ? '. Chú ý âm đầu ' + esc(INI_VI[A[1]] || A[1] || 'không có phụ âm') + ', đừng đọc thành ' + esc(INI_VI[B[1]] || B[1] || 'không phụ âm') : '. Chú ý vần ' + esc(A[2]) + ', đừng đọc thành ' + esc(B[2])));
      }
      else if (x.st === 'bad') tips.push(esc(x.c) + ' ' + esc(mark(x.py)) + ': máy nghe thành ' + esc(x.h) + (x.hpy ? ' ' + esc(mark(x.hpy)) : '') + ', đọc lại chậm và rõ hơn');
      else if (x.st === 'miss') tips.push(esc(x.c) + ' ' + esc(mark(x.py)) + ': máy không nghe thấy chữ này');
    });
    h += '<p class="st sp-heard">Máy nghe được: ' + esc(r.heard || '(không có)') + '</p>';
    if (r.latin) h += '<p class="st">Máy đang nghe theo tiếng Việt/Anh nên không chấm được. Hãy mở trang bằng Chrome và cho phép micro để nhận giọng tiếng Trung, hoặc tự chấm.</p>';
    if (tips.length) h += '<ul class="sp-tips">' + tips.slice(0, 6).map(t => '<li>' + t + '</li>').join('') + '</ul>';
    else if (!r.none) h += '<p class="st">Tất cả các chữ đều rõ. Giờ so đường ngữ điệu bên dưới để chỉnh thanh cho chuẩn hơn.</p>';
    return h + '</div>';
  }

  /* ---------- recognition ---------- */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  let dict = null, nativeBad = false, active = null, dsink = null;
  try { nativeBad = localStorage.getItem('sr_native_bad') === '1'; } catch (e) {}
  const canNative = () => !!SR && !nativeBad;

  function recorder() {
    const r = { blob: null, done: null, stop() {} };
    if (!navigator.mediaDevices || !window.MediaRecorder) return r;
    let mr = null, chunks = [], stream = null, wanted = true;
    r.done = new Promise(res => {
      navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(s => {
        stream = s; if (!wanted) { s.getTracks().forEach(t => t.stop()); res(null); return; }
        mr = new MediaRecorder(s); mr.ondataavailable = e => e.data.size && chunks.push(e.data);
        mr.onstop = () => { s.getTracks().forEach(t => t.stop()); r.blob = chunks.length ? new Blob(chunks, { type: mr.mimeType }) : null; res(r.blob); };
        mr.start();
      }).catch(() => res(null));
    });
    r.stop = () => { wanted = false; try { if (mr && mr.state !== 'inactive') mr.stop(); else if (stream) stream.getTracks().forEach(t => t.stop()); } catch (e) {} };
    return r;
  }

  /* listen({onPartial, onDone({alts, blob, via}), onError(msg)}). Call straight from a click. */
  function listen(o) {
    if (active) { if (!o.force) { active.stop(); return null; } try { active.abort ? active.abort() : active.stop(); } catch (e) {} active = null; dsink = null; }
    const rec = o.noRec ? { blob: null, done: null, stop() {} } : recorder();
    let finished = false, timer = null; const self = {};
    const finish = (alts, via) => {
      if (finished) return; finished = true; clearTimeout(timer); if (active === self) active = null;
      rec.stop();
      const p = rec.done ? Promise.race([rec.done, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve(null);
      p.then(() => o.onDone && o.onDone({ alts, blob: rec.blob, via }));
    };
    if (canNative()) {
      const r = new SR(); r.lang = o.lang || 'zh-CN'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = !!o.continuous; let sil = null; const bump = () => { if (!o.continuous) return; clearTimeout(sil); sil = setTimeout(() => { try { r.stop(); } catch (e) {} }, o.silence || 2000); };
      const finals = [];
      let errored = false;
      r.onresult = e => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const res = e.results[i];
          if (res.isFinal) finals[i] = Array.from(res).map(a => a.transcript); else interim += res[0].transcript;
        }
        o.onPartial && o.onPartial(finals.map(f => f && f[0]).join('') + interim);
        bump();
      };
      r.onerror = e => {
        errored = true;
        if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'network' || e.error === 'audio-capture') {
          if (dict) { nativeBad = true; try { localStorage.setItem('sr_native_bad', '1'); } catch (x) {} }
          finished = true; active = null; rec.stop(); clearTimeout(timer);
          o.onError && o.onError(dict ? 'Trình duyệt chặn nhận giọng tiếng Trung, đã chuyển sang mic của Claude. Bấm đọc lại.' : window.HOC_STANDALONE ? 'Micro đang bị chặn. Bấm biểu tượng ổ khoá (hoặc ⓘ) cạnh địa chỉ trang → Micrô → Cho phép, rồi tải lại trang.' : 'Trong Claude, trang này không được dùng micro. Để luyện đọc có chấm điểm, mở bản web: anniehihi.github.io/hoc-tieng-trung (link đầy đủ trên Telegram). Ở đây bạn bấm tự chấm.');
          return;
        }
        if (e.error === 'no-speech') { finish([], 'native'); }
      };
      r.onend = () => {
        clearTimeout(sil);
        if (finished) return;
        const fs = finals.filter(Boolean);
        const alts = [];
        for (let k = 0; k < 5; k++) { const s = fs.map(f => f[k] || f[0]).join(''); if (s && !alts.includes(s)) alts.push(s); }
        finish(alts, 'native');
      };
      try { r.start(); } catch (e) { o.onError && o.onError('Chưa bật được nhận giọng.'); rec.stop(); return null; }
      timer = setTimeout(() => { try { r.stop(); } catch (e) {} }, o.max || 15000);
      active = Object.assign(self, { stop() { try { r.stop(); } catch (e) {} }, abort() { finished = true; clearTimeout(timer); rec.stop(); if (active === self) active = null; try { r.abort(); } catch (e) {} }, via: 'native' });
      return active;
    }
    if (dict) {
      let text = '', started = false;
      dsink = {
        partial: t => o.onPartial && o.onPartial(text + t),
        final: t => { text += t; o.onPartial && o.onPartial(text); },
        state: st => { if (st === 'listening') started = true; else if (started) { dsink = null; finish(text ? [text] : [], 'dictation'); } }
      };
      dict.start().catch(e => { dsink = null; finished = true; active = null; rec.stop(); o.onError && o.onError(e && e.code === 'not_granted' ? 'Chưa được phép dùng micro.' : 'Mic chưa bật được, thử lại.'); });
      timer = setTimeout(() => { try { dict.stop(); } catch (e) {} }, 15000);
      active = Object.assign(self, { stop() { try { dict.stop(); } catch (e) {} }, abort() { finished = true; clearTimeout(timer); dsink = null; if (active === self) active = null; try { dict.stop(); } catch (e) {} }, via: 'dictation' });
      return active;
    }
    o.onError && o.onError('Trình duyệt này không nhận giọng nói. Dùng Chrome hoặc tự chấm.');
    return null;
  }

  /* 13/12 iPhone: bộ nhận giọng của Safari hay tự tắt giữa chừng và không bật được khi không bấm tay. Ở đây tự ghi âm
     (MediaRecorder) và tự phát hiện lúc người nói dừng (đo độ to), rồi trang gửi bản ghi về máy nhà cho AI nghe. */
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let AC = null;
  function unlockAC() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) { } return AC; }
  function sessionType(t) { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) { } }
  const canRec = () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  function listenRec(o) {
    if (active) { try { active.abort ? active.abort() : active.stop(); } catch (e) { } active = null; }
    const self = {}; let dead = false, mr = null, stream = null, chunks = [], iv = null, src = null, spoke = false;
    const clean = () => { clearInterval(iv); try { src && src.disconnect(); } catch (e) { } if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; sessionType('playback'); if (active === self) active = null; };
    sessionType('play-and-record');
    navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(s => {
      if (dead) { s.getTracks().forEach(t => t.stop()); sessionType('playback'); return; }
      stream = s;
      try { mr = new MediaRecorder(s); } catch (e) { clean(); return o.onError && o.onError('Máy chưa ghi âm được.'); }
      mr.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
      mr.onstop = () => { const type = mr.mimeType || 'audio/mp4'; clean(); if (dead) return; dead = true; o.onDone && o.onDone({ blob: chunks.length ? new Blob(chunks, { type }) : null, spoke }); };
      mr.start(200);
      let an = null, buf = null; const ac = unlockAC();
      try { src = ac.createMediaStreamSource(s); an = ac.createAnalyser(); an.fftSize = 1024; buf = new Float32Array(an.fftSize); src.connect(an); } catch (e) { an = null; }
      const t0 = Date.now(); let floor = 0, nf = 0, last = 0, zeros = 0;
      const max = o.max || 15000, sil = o.silence || 1500;
      iv = setInterval(() => {
        const now = Date.now(), el = now - t0;
        let rms = 0;
        if (an) { an.getFloatTimeDomainData(buf); let e = 0; for (let i = 0; i < buf.length; i++) e += buf[i] * buf[i]; rms = Math.sqrt(e / buf.length); }
        if (rms === 0) zeros++; else zeros = 0;
        if (el < 300) { floor += rms; nf++; }
        else {
          const thr = Math.max(0.015, (floor / Math.max(1, nf)) * 3);
          if (rms > thr) { if (!spoke) spoke = true; last = now; }
          o.onLevel && o.onLevel(Math.min(1, rms / (thr * 4)), spoke);
          // không đo được độ to (AudioContext bị khoá): coi như có nói, dừng sau 6 s
          if (zeros > 20) { spoke = true; if (el > 6000) self.stop(); }
          else if (spoke && now - last > sil) self.stop();
          else if (!spoke && el > 8000) self.stop();
        }
        if (el > max) self.stop();
      }, 60);
    }).catch(() => { dead = true; sessionType('playback'); if (active === self) active = null; o.onError && o.onError('Micro đang bị chặn. Vào Cài đặt → Safari → Micrô → Cho phép, rồi tải lại trang.'); });
    active = Object.assign(self, { via: 'rec', stop() { try { if (mr && mr.state !== 'inactive') mr.stop(); else if (!mr) { dead = true; clean(); } } catch (e) { } }, abort() { dead = true; try { if (mr && mr.state !== 'inactive') mr.stop(); } catch (e) { } clean(); } });
    return active;
  }

  /* ---------- tone contour ---------- */
  async function decode(buf) { const ac = new OfflineAudioContext(1, 1, 16000); return await ac.decodeAudioData(buf); }
  function pitch(ab) {
    const x = ab.getChannelData(0), sr = ab.sampleRate, N = Math.round(sr * 0.04), H = Math.round(sr * 0.01);
    const lo = Math.floor(sr / 420), hi = Math.ceil(sr / 70), en = [];
    let maxE = 0;
    for (let s = 0; s + N + hi < x.length; s += H) { let e = 0; for (let i = 0; i < N; i++) e += x[s + i] * x[s + i]; en.push(e); if (e > maxE) maxE = e; }
    const f = []; let k = 0;
    for (let s = 0; s + N + hi < x.length; s += H, k++) {
      if (en[k] < maxE * 0.04) { f.push(null); continue; }
      let best = 0, bl = 0;
      for (let l = lo; l <= hi; l++) {
        let c = 0, e1 = 0;
        for (let i = 0; i < N; i++) { const b = x[s + i + l]; c += x[s + i] * b; e1 += b * b; }
        const r = c / Math.sqrt(en[k] * e1 + 1e-12);
        if (r > best) { best = r; bl = l; }
      }
      f.push(best > 0.55 ? sr / bl : null);
    }
    return f;
  }
  function contour(f) {
    const v = f.filter(Boolean); if (v.length < 5) return null;
    const med = v.slice().sort((a, b) => a - b)[v.length >> 1];
    let st = f.map(x => x ? 12 * Math.log2(x / med) : null).map(x => x != null && Math.abs(x) > 9 ? null : x);
    let a = st.findIndex(x => x != null), b = st.length - 1; while (b > a && st[b] == null) b--;
    st = st.slice(a, b + 1);
    for (let i = 0; i < st.length; i++) if (st[i] == null) { let j = i; while (j < st.length && st[j] == null) j++; const l = st[i - 1], r = j < st.length ? st[j] : l; for (let k = i; k < j; k++) st[k] = l + (r - l) * (k - i + 1) / (j - i + 1); i = j; }
    const sm = st.map((x, i) => { const w = st.slice(Math.max(0, i - 2), i + 3).sort((p, q) => p - q); return w[w.length >> 1]; });
    const M = 60, out = [];
    for (let i = 0; i < M; i++) out.push(sm[Math.min(sm.length - 1, Math.round(i * (sm.length - 1) / (M - 1)))]);
    const mean = out.reduce((s, x) => s + x, 0) / M;
    return out.map(x => x - mean);
  }
  function dtw(a, b) {
    const n = a.length, m = b.length, W = 12, d = [];
    for (let i = 0; i <= n; i++) d.push(new Array(m + 1).fill(Infinity));
    d[0][0] = 0;
    for (let i = 1; i <= n; i++) for (let j = Math.max(1, i - W); j <= Math.min(m, i + W); j++)
      d[i][j] = Math.abs(a[i - 1] - b[j - 1]) + Math.min(d[i - 1][j - 1], d[i - 1][j], d[i][j - 1]);
    return d[n][m] / (n + m) * 2;
  }
  function draw(cv, A, B) {
    const g = cv.getContext('2d'), w = cv.width, h = cv.height, cs = getComputedStyle(document.documentElement);
    g.clearRect(0, 0, w, h);
    g.strokeStyle = cs.getPropertyValue('--rule') || '#ddd'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke();
    const line = (C, col, wd) => { if (!C) return; g.strokeStyle = col; g.lineWidth = wd; g.beginPath(); C.forEach((y, i) => { const X = 8 + i * (w - 16) / (C.length - 1), Y = h / 2 - Math.max(-7, Math.min(7, y)) * (h / 16); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); };
    line(A, '#1e7a5a', 4); line(B, '#c2272d', 2.5);
  }
  /* Server judge (home PC): single syllables heard by Gemini as pinyin+tone; pitch lines measured with WORLD. */
  async function serverJudge(text, blob) {
    if (!window.HOC_API || !blob) return null;
    try {
      const mu = modelUrl(text) || '';
      const r = await fetch(window.HOC_API + 'judge?t=' + encodeURIComponent(text) + '&m=' + encodeURIComponent(/^audio\//.test(mu) ? mu : ''), { method: 'POST', headers: { 'content-type': blob.type || 'application/octet-stream' }, body: blob, signal: AbortSignal.timeout(40000) });
      if (!r.ok) return null;
      const j = await r.json(); return j && j.ok ? j : null;
    } catch (e) { return null; }
  }
  /* Rebuild the score of a one-character item from the pinyin the server heard. */
  /* listens: one or more pinyin arrays (independent hearings). The most favourable hearing wins, so a mistake
     is reported only when every hearing disagrees with the target. */
  function scoreHeard(text, listens) {
    const E = expected(text); if (E.length !== 1 || !listens || !listens.length) return null;
    if (typeof listens[0] === 'string') listens = [listens];
    const e = E[0], RANK = { ok: 3, tone: 2, near: 1, bad: 0 };
    let best = null;
    listens.forEach(py => {
      if (!py || !py.length) return;
      const h = py.length === 1 ? py[0] : (py.find(p => base(p) === base(e.py)) || py[0]);
      let it;
      if (h === e.py || (tone(e.py) === 5 && base(h) === base(e.py))) it = { st: 'ok' };
      else if (base(h) === base(e.py)) it = { st: 'tone', hpy: h };
      else if (near(base(h), base(e.py))) it = { st: 'near', hpy: h };
      else it = { st: 'bad', hpy: h, h: '' };
      it.heardTxt = mark(h);
      if (!best || RANK[it.st] > RANK[best.st]) best = it;
    });
    if (!best) return null;
    const item = Object.assign({ c: e.c, py: e.py, h: best.h != null ? best.h : e.c }, best);
    return { pct: Math.round(VAL[item.st] * 100), items: [item], extra: 0, heard: best.heardTxt, ai: 1 };
  }
  function simScore(M, U) { return Math.max(0, Math.min(100, Math.round(100 - dtw(M, U) * 30))); }

  async function toneCompare(modelUrl, blob, cv) {
    try {
      const jobs = [blob ? blob.arrayBuffer().then(decode) : null, modelUrl ? fetch(modelUrl).then(r => r.ok ? r.arrayBuffer() : null).then(b => b && decode(b)) : null];
      const [u, m] = await Promise.all(jobs.map(p => p ? p.catch(() => null) : null));
      const U = u && contour(pitch(u)), M = m && contour(pitch(m));
      if (cv) draw(cv, M, U);
      if (!U || !M) return null;
      return Math.max(0, Math.min(100, Math.round(100 - dtw(M, U) * 30)));
    } catch (e) { return null; }
  }

  const hsh = t => { let x = 0x811c9dc5; for (let i = 0; i < t.length; i++) { x ^= t.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; } return x.toString(36); };
  const modelUrl = t => { t = String(t).trim(); const k = hsh(t); return window.AUDIO_KEYS && AUDIO_KEYS.has(k) ? 'audio/' + k + '.mp3' : window.HOC_API && isHz(t[0] || '') || window.HOC_API && /[㐀-鿿]/.test(t) ? window.HOC_API + 'tts?r=n&t=' + encodeURIComponent(t) : null; };

  /* One full attempt UI: fills `box`, returns via cb(pct, finalPct). */
  function attempt(text, box, btn, cb) {
    if (active) { active.stop(); return; }
    const idle = btn.textContent;
    btn.textContent = 'Dừng'; btn.classList.add('on');
    box.innerHTML = '<p class="st">Đang nghe… đọc to, rõ từng chữ.</p>';
    try { if (window.stopSay) stopSay(); } catch (e) {}
    const st = box.firstChild;
    const h = listen({
      onPartial: t => { st.textContent = 'Đang nghe: ' + t; },
      onError: msg => { btn.textContent = idle; btn.classList.remove('on'); box.innerHTML = '<p class="st">' + esc(msg) + '</p>'; cb && cb(null); },
      onDone: async ({ alts, blob }) => {
        btn.textContent = 'Đọc lại'; btn.classList.remove('on');
        let r = score(text, alts), sj = null;
        if (blob && window.HOC_API) {
          box.innerHTML = '<p class="st">Đang chấm…</p>';
          sj = await serverJudge(text, blob);
          const g = sj && scoreHeard(text, sj.heards || (sj.heard ? [sj.heard] : null));
          // Chrome heard exactly this character: trust the exact match over Gemini (tested 11/12: Gemini wrongly
          // rejects ~1 in 5 correct single syllables from male voices, catches 28/30 wrong tones)
          const exact = r.items && r.items.length === 1 && r.items[0].st === 'ok' && !r.items[0].homo;
          if (g && !exact) r = g;
        }
        box.innerHTML = render(r) + '<div class="sp-tn"><p class="st"><b>Ngữ điệu</b>: <span class="sp-leg sp-lm">giọng mẫu</span> <span class="sp-leg sp-lu">giọng bạn</span> <span class="sp-tp"></span></p><canvas width="600" height="150"></canvas><div class="sp-btns">' +
          (modelUrl(text) ? '<button class="say" data-say="' + esc(text) + '">Nghe mẫu</button>' : '') + (blob ? '<button class="say sp-me">Nghe giọng mình</button>' : '') + '</div></div>';
        if (blob) { const u = URL.createObjectURL(blob); box.querySelector('.sp-me').onclick = () => { try { if (window.stopSay) stopSay(); } catch (e) {} new Audio(u).play().catch(() => {}); }; }
        let fin = r.pct;
        const cv = box.querySelector('canvas'), tp = box.querySelector('.sp-tp');
        if (sj && sj.cu && sj.cm) {
          draw(cv, sj.cm, sj.cu);
          const t = simScore(sj.cm, sj.cu);
          tp.textContent = 'giống mẫu ' + t + '%';
          if (!r.ai) fin = Math.round(r.pct * 0.75 + t * 0.25);
        } else if (blob && !r.none) {
          tp.textContent = 'đang phân tích…';
          const t = await toneCompare(modelUrl(text), blob, cv);
          if (t == null) tp.textContent = modelUrl(text) ? '(không đọc được đường cao độ, thử nói to hơn)' : '';
          else { tp.textContent = 'giống mẫu ' + t + '%'; fin = Math.round(r.pct * 0.75 + t * 0.25); }
        } else box.querySelector('.sp-tn').hidden = true;
        cb && cb(r, fin);
      }
    });
    if (!h) { btn.textContent = idle; btn.classList.remove('on'); }
  }

  const css = document.createElement('style');
  css.textContent = '.sp-res{margin-top:12px;text-align:left}.sp-pct{display:flex;align-items:baseline;gap:8px;justify-content:center}.sp-pct b{font:700 40px "Be Vietnam Pro",sans-serif}.sp-pct span{color:var(--soft)}' +
    '.sp-row{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}.sp-c{display:flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 6px 4px;border-radius:10px;border:2px solid transparent}' +
    '.sp-c b{font:600 28px "Noto Serif SC",serif}.sp-c i{font-style:normal;font-size:14px;color:var(--soft)}.sp-ok{border-color:var(--jade);background:color-mix(in srgb,var(--jade) 12%,transparent)}' +
    '.sp-tone{border-color:#c98a14}.sp-c.sp-tone{background:color-mix(in srgb,#c98a14 14%,transparent)}.sp-near{border-color:#c98a14;border-style:dashed}.sp-bad,.sp-miss{border-color:var(--red);background:var(--redbg)}' +
    '.sp-tips{margin:8px 0;padding-left:20px;font-size:15px;line-height:1.5}.sp-heard{word-break:break-all}div.sp-tn{margin-top:10px}div.sp-tn canvas{width:100%;height:auto;max-height:150px;border:1px solid var(--rule);border-radius:10px;background:var(--paper)}' +
    '.sp-leg::before{content:"";display:inline-block;width:14px;height:4px;margin:0 4px 3px 6px;vertical-align:middle;border-radius:2px}.sp-lm::before{background:#1e7a5a}.sp-lu::before{background:#c2272d}.sp-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}';
  document.head.appendChild(css);

  function setDict(d) {
    dict = d;
    d.onPartial(({ text }) => dsink && dsink.partial(text || ''));
    d.onFinal(({ text }) => dsink && dsink.final(text || ''));
    d.onState(({ state }) => dsink && dsink.state(state));
  }
  return { isIOS, canRec, listenRec, unlockAC, sessionType, setDict, stop() { if (active) active.stop(); }, abort() { if (active) { if (active.abort) active.abort(); else active.stop(); } }, hasAny: () => !!SR || !!dict, listen, score, render, attempt, toneCompare, expected, mark, modelUrl, serverJudge, scoreHeard, busy: () => !!active };
})();
