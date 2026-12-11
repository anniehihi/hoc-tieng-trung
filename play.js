/* Giải đấu tuần + tab "Xem & Hát" (clip, phim, bài hát có phụ đề bấm được).
   Chạy sau script chính, nối vào trang qua window.HOCX (S, save, addXP, hud, say, sfx, ...). */
(function(){
const X=window.HOCX;if(!X)return;
const {save,addXP,hud,say,sayThen,sfx,cheer,toast,esc,addDays,key,goTab,markItem,learnedPool,bao}=X,today=X.today;
const css=`
.tabs{grid-template-columns:repeat(5,minmax(0,1fr))}
body[data-tab=watch] .pg[data-pg=watch]{display:block}
.lg h3{margin:0}.lg .lgh{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.lg .shield{width:46px;height:52px;flex:none}
.lg .lgh small{display:block;color:var(--soft);font-size:13px}
.lg .lgmsg{background:var(--tint);border-radius:14px;padding:10px 12px;font-size:15px;margin:0 0 10px}
.lg .lgmsg b{color:var(--red)}
.lgrows{display:flex;flex-direction:column;gap:4px}
.lgr{display:grid;grid-template-columns:28px 34px minmax(0,1fr) auto;gap:8px;align-items:center;padding:6px 8px;border-radius:12px;font-size:15px}
.lgr .rk{font:800 16px "Baloo 2",sans-serif;color:var(--soft);text-align:center}
.lgr .av{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#fff;font:800 15px "Be Vietnam Pro","Noto Serif SC",sans-serif}
.lgr .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lgr .px{font:800 15px "Baloo 2",sans-serif}
.lgr.up{background:color-mix(in srgb,var(--jade) 10%,transparent)}
.lgr.dn{background:color-mix(in srgb,var(--red) 8%,transparent)}
.lgr.me{background:color-mix(in srgb,var(--gold) 30%,var(--card));outline:2px solid var(--gold)}
.lgcut{font-size:12px;color:var(--soft);text-align:center;padding:2px 0;border-top:1px dashed var(--line);margin-top:2px}
.lgmore{margin-top:8px}
.wfil{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 16px}
.wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px}
.wc{background:var(--card);border:2px solid var(--line);border-radius:20px;overflow:hidden;cursor:pointer;text-align:left;padding:0;color:var(--ink);box-shadow:0 4px 0 var(--line);font:inherit}
.wc .th{position:relative;aspect-ratio:16/9;background:#000 center/cover}
.wc .th span{position:absolute;left:8px;top:8px;background:var(--red);color:#fff;font:800 12px "Baloo 2",sans-serif;border-radius:99px;padding:2px 10px}
.wc .th span.song{background:#7c4dce}.wc .th span.phim{background:#111}
.wc .th em{position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.75);color:#fff;font-style:normal;font-size:12px;border-radius:6px;padding:1px 6px}
.wc .bd{padding:10px 14px 12px}.wc b{display:block;font-size:16px;line-height:1.3}
.wc small{color:var(--soft);font-size:13px}
.wc .pb{height:6px;border-radius:99px;background:var(--line);margin-top:8px;overflow:hidden}.wc .pb i{display:block;height:100%;background:var(--jade)}
#wp{position:fixed;inset:0;z-index:60;background:var(--bg);overflow:auto;display:flex;flex-direction:column}
#wp[hidden]{display:none}
.wtop{display:flex;align-items:center;gap:10px;padding:10px max(3vw,12px);position:sticky;top:0;background:var(--bg);z-index:3;border-bottom:2px solid var(--line)}
.wtop b{flex:1;font:800 17px/1.2 "Baloo 2",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wbody{width:100%;max-width:900px;margin:0 auto;padding:0 0 30px}
.wvid{position:relative;aspect-ratio:16/9;background:#000}.wvid iframe,.wvid>div{position:absolute;inset:0;width:100%;height:100%;border:0}
.wline{padding:14px 16px 6px;text-align:center;min-height:150px}
.wline .zh{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 4px}
.wd{background:none;border:0;border-radius:10px;padding:2px 4px;cursor:pointer;color:var(--ink);font:700 clamp(26px,6vw,36px)/1.25 "Noto Serif SC",serif;display:inline-flex;flex-direction:column;align-items:center}
.wd:hover,.wd:focus-visible{background:var(--tint)}
.wd i{font:600 13px "Be Vietnam Pro",sans-serif;color:var(--red);font-style:normal}
.wp-nopy .wd i{visibility:hidden}
.wline .vi{font-size:17px;margin:8px 0 0;color:var(--soft);transition:filter .2s}
.wp-hidevi .wline .vi{filter:blur(7px);cursor:pointer}
.wctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:6px 12px}
.wctl .go{min-height:44px}
.wbig{display:flex;gap:10px;justify-content:center;padding:4px 12px 10px}
.wbig button{width:58px;height:58px;border-radius:18px;border:2px solid var(--line);background:var(--card);color:var(--ink);cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 0 var(--line)}
.wbig button.main{background:var(--red);border-color:var(--red);color:#fff;box-shadow:0 4px 0 var(--redd);width:70px}
.wbig svg{width:26px;height:26px}
.wsh{padding:4px 16px}
.wlist{margin:10px 12px 0;border:2px solid var(--line);border-radius:18px;max-height:46vh;overflow:auto}
.wl{display:block;width:100%;text-align:left;background:none;border:0;border-bottom:1px solid var(--line);padding:8px 12px;cursor:pointer;color:var(--ink);font:inherit}
.wl .h{font:600 18px "Noto Serif SC",serif;display:block}.wl small{color:var(--soft)}
.wl.on{background:color-mix(in srgb,var(--gold) 22%,var(--card))}
.wl.seen .h::after{content:" ✓";color:var(--jade);font-size:13px}
#wsheet{position:fixed;left:0;right:0;bottom:0;z-index:65;background:var(--card);border-top:2px solid var(--line);border-radius:24px 24px 0 0;padding:18px 20px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 30px rgba(0,0,0,.18);max-width:640px;margin:0 auto}
#wsheet[hidden]{display:none}
#wsheet .hz{font:700 54px/1.1 "Noto Serif SC",serif}
#wsheet .py{font-size:20px;color:var(--red);font-weight:700}
#wsheet .m{font-size:19px;margin:4px 0}
#wsheet .hv{display:inline-block;padding:3px 12px;border-radius:99px;background:color-mix(in srgb,var(--jade) 14%,var(--card));color:var(--jaded);font-size:14px}
#wsheet .row{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
.wn{display:flex;gap:12px;align-items:center}.wn img{width:120px;border-radius:12px;aspect-ratio:16/9;object-fit:cover}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- small helpers ---------- */
const H=s=>{let x=2166136261;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)>>>0}return x};
const rng=seed=>{let a=H(seed);return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const dnum=k=>{const [y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)/864e5};
const monday=k=>{const [y,m,d]=k.split('-').map(Number);const t=new Date(y,m-1,d);t.setDate(t.getDate()-((t.getDay()+6)%7));return key(t)};
const weekXP=wk=>{let s=0;for(let i=0;i<7;i++)s+=+(X.S.xp[addDays(wk,i)]||0);return s};
const ICO={prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>',
 rep:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>',
 mic:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-3.1A7 7 0 0 0 19 11z"/></svg>'};

/* ================= LEAGUE ================= */
const TIERS=[{n:'Đồng',c:'#c27a3a',b:110},{n:'Bạc',c:'#8f9aa6',b:200},{n:'Vàng',c:'#e5a400',b:320},{n:'Ngọc',c:'#12a067',b:460},{n:'Kim cương',c:'#4f8df7',b:640}];
const NAMES=['Lan Lan','Tuấn Anh','Mỹ Linh','Hùng Quảng Châu','小王','Thảo Vy','Đức Huy','Ngọc Hân','老李','Quang Khải','Bích Phương','Minh Trí','阿梅','Thu Trang','Khánh Thâm Quyến','Phương Nam','Gia Bảo','Hải Yến','小陈','Trọng Nghĩa','Vân Anh','Long Nghệ An'];
const COLORS=['#e0322b','#7c4dce','#12a067','#e5a400','#4f8df7','#d9480f','#0b7285','#c2255c'];
const avgPast=wk=>{const a=weekXP(addDays(wk,-7)),b=weekXP(addDays(wk,-14));return Math.max(a,b)};
function standings(wk,tier,full){
 const r=rng('lg'+wk+':'+tier),T=TIERS[tier];
 const base=Math.round(T.b*.6+Math.max(T.b,avgPast(wk))*.4);
 const names=NAMES.slice().sort(()=>r()-.5).slice(0,15);
 const realH=new Date().getHours(),dayIdx=dnum(today)-dnum(wk);
 const hourFrac=realH<5?1:Math.min(1,Math.max(0,(realH-7+new Date().getMinutes()/60)/16));
 const bots=names.map((n,i)=>{
  const f=.2+1.7*Math.pow(r(),1.3);const target=base*f;
  const days=[0,1,2,3,4,5,6].map(()=>r()<.17?0:.3+r());const sum=days.reduce((a,b)=>a+b,0)||1;
  let got=0;for(let d=0;d<7;d++){if(full||d<dayIdx)got+=days[d];else if(d===dayIdx)got+=days[d]*hourFrac}
  return{n,x:Math.round(target*got/sum/5)*5,c:COLORS[i%COLORS.length]}});
 const me={n:'Bạn',x:weekXP(wk),me:1,c:'var(--red)'};
 return bots.concat(me).sort((a,b)=>b.x-a.x||(a.me?-1:b.me?1:0));
}
function lgInit(){
 const wk=monday(today);
 if(!X.S.lg)X.S.lg={wk,tier:0};
 if(X.S.lg.wk<wk){
  const L=standings(X.S.lg.wk,X.S.lg.tier,true);const rank=L.findIndex(x=>x.me)+1;const mine=weekXP(X.S.lg.wk);
  let move=0;if(rank<=3&&mine>0&&X.S.lg.tier<TIERS.length-1)move=1;else if((rank>=14||mine===0)&&X.S.lg.tier>0)move=-1;
  X.S.lg={wk,tier:X.S.lg.tier+move,last:{wk:X.S.lg.wk,rank,move,tier:X.S.lg.tier}};save();
  setTimeout(()=>{if(move>0){cheer();toast('Lên giải '+TIERS[X.S.lg.tier].n+'!')}else if(move<0)toast('Rớt xuống giải '+TIERS[X.S.lg.tier].n+', tuần này lấy lại nhé')},1200);
 }
}
let lastRank=null,showAll=false;
function shield(c){return '<svg class="shield" viewBox="0 0 46 52"><path d="M23 2l19 7v15c0 13-8 22-19 26C12 46 4 37 4 24V9z" fill="'+c+'"/><path d="M23 8l13 5v11c0 9-5 16-13 19-8-3-13-10-13-19V13z" fill="#ffffff33"/><path d="M23 15l2.6 5.6 6 .7-4.5 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4.1 6-.7z" fill="#fff"/></svg>'}
function renderLeague(){
 const el=document.getElementById('league');if(!el)return;
 lgInit();
 const wk=X.S.lg.wk,tier=X.S.lg.tier,T=TIERS[tier],L=standings(wk,tier,false);
 const rank=L.findIndex(x=>x.me)+1,me=L[rank-1];
 if(lastRank&&rank<lastRank){const passed=L.slice(rank,lastRank).filter(x=>!x.me).map(x=>x.n);if(passed.length){toast('Vượt qua '+passed[0]+(passed.length>1?' và '+(passed.length-1)+' người':'')+'! Hạng '+rank);sfx('done')}}
 lastRank=rank;
 const daysLeft=6-(dnum(today)-dnum(wk));
 const above=rank>1?L[rank-2]:null;
 let msg=above?'Còn <b>'+(above.x-me.x+5)+' XP</b> để vượt <b>'+esc(above.n)+'</b> lên hạng '+(rank-1)+'.':'Bạn đang <b>dẫn đầu</b> giải! Giữ vững tới Chủ Nhật.';
 if(rank>3&&tier<TIERS.length-1)msg+=' Vào top 3 để lên giải '+TIERS[tier+1].n+'.';
 else if(rank<=3&&tier<TIERS.length-1)msg+=' Đang trong vùng lên giải '+TIERS[tier+1].n+'.';
 if(rank>=14&&tier>0)msg+=' Cẩn thận: 3 người cuối sẽ rớt giải.';
 const row=(x,i)=>'<div class="lgr'+(x.me?' me':'')+(i<3&&tier<TIERS.length-1?' up':'')+(i>=13&&tier>0?' dn':'')+'"><span class="rk">'+(i+1)+'</span><span class="av" style="background:'+x.c+'">'+esc([...x.n][0])+'</span><span class="nm">'+esc(x.n)+'</span><span class="px">'+x.x+' XP</span></div>';
 let rows;
 if(showAll)rows=L.map(row).join('');
 else{const lo=Math.max(0,Math.min(rank-3,L.length-5));rows=L.slice(lo,lo+5).map((x,k)=>row(x,lo+k)).join('')}
 el.innerHTML='<div class="lgh">'+shield(T.c)+'<div><h3>Giải '+T.n+' · hạng '+rank+'/16</h3><small>'+(daysLeft>0?'Còn '+daysLeft+' ngày':'Hôm nay là ngày cuối')+' · XP tính từ thứ Hai</small></div></div>'+
  '<p class="lgmsg">'+msg+'</p><div class="lgrows">'+rows+'</div>'+
  '<button class="go lgmore" data-lgall>'+(showAll?'Thu gọn':'Xem cả bảng')+'</button>'+
  (X.S.lg.last&&X.S.lg.last.wk===addDays(wk,-7)?'<p class="st" style="margin:8px 0 0">Tuần trước: hạng '+X.S.lg.last.rank+(X.S.lg.last.move>0?', lên giải':X.S.lg.last.move<0?', rớt giải':'')+'.</p>':'')+
  '<p class="st" style="margin:6px 0 0;font-size:12px">Đối thủ là người chơi ảo, đua theo nhịp của người học thật ở cùng giải.</p>';
}
document.addEventListener('click',e=>{if(e.target.closest('[data-lgall]')){showAll=!showAll;renderLeague()}});

/* ================= WATCH ================= */
X.S.media=X.S.media||{};
let MEDIA=[],CUR=null,YTP=null,ytReady=null,poll=null,idx=-1,pausedAt=-1,loopIdx=-1,shadowing=false;
const KIND={song:'Bài hát',clip:'Clip',phim:'Phim'};
let fil='all';
const fmt=s=>Math.floor(s/60)+':'+String(Math.round(s%60)).padStart(2,'0');
const STOP=new Set('的 了 是 我 你 他 她 在 不 也 就 都 很 吗 呢 吧 啊 着 过 和 这 那 有 一 个 我们 你们 他们 说 会 要 去 来 到 对 就是 还 又 把 让 给 被 跟 呀 嗯 哦 哈'.split(' '));
function mediaMeta(id){return MEDIA.find(m=>m.id===id)}
function progress(m){const p=X.S.media[m.id];return p?Math.min(1,((p.s||0)+1)/m.n):0}
window.pickWatch=()=>{if(!MEDIA.length)return null;const nd=MEDIA.filter(m=>!(X.S.media[m.id]&&X.S.media[m.id].d));return (nd.sort((a,b)=>a.level-b.level||(b.added>a.added?1:-1))[0])||MEDIA[0]};
function renderWatch(){
 const g=document.getElementById('wgrid');if(!g)return;
 const L=MEDIA.filter(m=>fil==='all'||m.kind===fil);
 document.querySelectorAll('[data-wf]').forEach(b=>b.classList.toggle('on',b.dataset.wf===fil));
 g.innerHTML=L.length?L.map(m=>{const p=progress(m);return '<button class="wc" data-wopen="'+esc(m.id)+'"><div class="th" style="background-image:url(https://i.ytimg.com/vi/'+esc(m.id)+'/mqdefault.jpg)"><span class="'+esc(m.kind)+'">'+(KIND[m.kind]||m.kind)+'</span><em>'+fmt(m.dur)+'</em></div><div class="bd"><b>'+esc(m.title)+'</b><small>'+m.n+' câu · độ khó '+'●'.repeat(m.level)+'○'.repeat(Math.max(0,4-m.level))+(X.S.media[m.id]&&X.S.media[m.id].d?' · đã xem hết':'')+'</small><div class="pb"><i style="width:'+Math.round(p*100)+'%"></i></div></div></button>'}).join(''):'<p class="st">Chưa có clip nào ở mục này.</p>';
 const nb=document.getElementById('watchNext');if(nb){const w=pickWatch();nb.innerHTML=w?'<h3 style="margin:0 0 8px">Xem & Hát hôm nay</h3><div class="wn"><img alt="" src="https://i.ytimg.com/vi/'+esc(w.id)+'/mqdefault.jpg"><div><b>'+esc(w.title)+'</b><p class="st" style="margin:2px 0 8px">'+(KIND[w.kind]||'')+' · '+fmt(w.dur)+' · bấm chữ để xem nghĩa</p><button class="btn gold" data-wopen="'+esc(w.id)+'" style="min-height:42px;padding:9px 16px;font-size:16px">Xem ngay</button></div></div>':''}
}
function addHV(item){window.HV=window.HV||{};for(const l of item.lines)for(const w of l.w){const ch=[...w[0]],sy=String(w[3]||'').trim().split(/\s+/);if(sy.length===ch.length)ch.forEach((c,i)=>{if(!HV[c]&&sy[i])HV[c]=sy[i].toLowerCase()})}}
function loadYT(){if(ytReady)return ytReady;ytReady=new Promise(res=>{window.onYouTubeIframeAPIReady=()=>res();const s=document.createElement('script');s.src='https://www.youtube.com/iframe_api';document.head.appendChild(s)});return ytReady}
async function openMedia(id){
 const m=mediaMeta(id);if(!m)return;
 let item;try{item=await fetch('media/'+id+'.json').then(r=>r.json())}catch(e){toast('Không tải được phụ đề');return}
 addHV(item);CUR=item;idx=-1;pausedAt=-1;loopIdx=-1;
 const P=X.S.media[id]=X.S.media[id]||{s:-1};
 const wp=document.getElementById('wp');wp.hidden=false;document.body.style.overflow='hidden';
 const each=P.pe!=null?P.pe:item.kind!=='song';
 wp.className=(X.S.nopy?'wp-nopy ':'')+(X.S.hidevi?'wp-hidevi':'');
 wp.innerHTML='<div class="wtop"><button class="lp-x" data-wclose aria-label="Đóng"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b>'+esc(item.title)+'</b></div>'+
  '<div class="wbody"><div class="wvid"><div id="ytp"></div></div>'+
  '<div class="wline" id="wline"><p class="st">Bấm ▶ để xem. Bấm vào chữ bất kỳ để xem nghĩa.</p></div>'+
  '<div class="wbig"><button data-wc="prev" aria-label="Câu trước">'+ICO.prev+'</button><button data-wc="rep" aria-label="Nghe lại câu này">'+ICO.rep+'</button><button class="main" data-wc="pp" id="wpp" aria-label="Phát hoặc dừng">'+ICO.play+'</button><button data-wc="next" aria-label="Câu sau">'+ICO.next+'</button><button data-wc="mic" aria-label="Nhại câu này">'+ICO.mic+'</button></div>'+
  '<div class="wctl"><button class="go'+(each?' on':'')+'" data-wc="each">Dừng sau mỗi câu</button><button class="go'+(X.S.wslow?' on':'')+'" data-wc="slow">Chậm 0.75×</button><button class="go'+(X.S.nopy?'':' on')+'" data-wc="py">Pinyin</button><button class="go'+(X.S.hidevi?' on':'')+'" data-wc="vi">Ẩn nghĩa</button><button class="go" data-wc="learn">Học từ trong clip</button></div>'+
  '<div class="wsh" id="wsh"></div><div class="wlist" id="wlist">'+item.lines.map((l,i)=>'<button class="wl'+(i<=P.s?' seen':'')+'" data-wl="'+i+'"><span class="h">'+esc(l.zh)+'</span><small>'+esc(l.vi)+'</small></button>').join('')+'</div></div>';
 CUR.each=each;
 await loadYT();
 YTP=new YT.Player('ytp',{videoId:id,playerVars:{playsinline:1,rel:0,modestbranding:1,cc_load_policy:0,iv_load_policy:3,start:Math.max(0,Math.floor(P.s>0&&P.s<item.lines.length-1?item.lines[P.s].t0-1:0))},
  events:{onReady:()=>{try{YTP.setPlaybackRate(X.S.wslow?.75:1)}catch(e){}},onStateChange:e=>{const pp=document.getElementById('wpp');if(pp)pp.innerHTML=e.data===1?ICO.pause:ICO.play}}});
 clearInterval(poll);poll=setInterval(tick,150);
}
function lineAt(t){const L=CUR.lines;let k=-1;for(let i=0;i<L.length;i++){if(L[i].t0<=t+.05)k=i;else break}return k}
function showLine(i){
 const l=CUR.lines[i],box=document.getElementById('wline');if(!box||!l)return;
 box.innerHTML='<div class="zh">'+l.w.map((w,k)=>'<button class="wd" data-ww="'+k+'"><i>'+esc(w[1])+'</i>'+esc(w[0])+'</button>').join('')+'</div><p class="vi" data-wvi>'+esc(l.vi)+'</p>';
 document.querySelectorAll('#wlist .wl').forEach((b,k)=>b.classList.toggle('on',k===i));
 const b=document.querySelector('#wlist .wl[data-wl="'+i+'"]'),list=document.getElementById('wlist');
 if(b&&list)list.scrollTop=b.offsetTop-list.clientHeight/2+b.clientHeight/2;
 document.getElementById('wsh').innerHTML='';
}
function tick(){
 if(!YTP||!YTP.getCurrentTime||!CUR)return;
 let t;try{t=YTP.getCurrentTime()}catch(e){return}
 const playing=YTP.getPlayerState&&YTP.getPlayerState()===1;
 const i=lineAt(t);
 if(i!==idx){idx=i;if(i>=0)showLine(i)}
 if(i<0)return;
 const l=CUR.lines[i];
 if(playing&&loopIdx===i&&t>=l.t1+.08){YTP.pauseVideo();loopIdx=-1;return}
 if(playing&&CUR.each&&pausedAt!==i&&t>=l.t1+.08){pausedAt=i;YTP.pauseVideo()}
 if(playing)seen(i);
}
function seen(i){
 const P=X.S.media[CUR.id];if(i<=P.s)return;
 const before=P.s;P.s=i;
 document.querySelectorAll('#wlist .wl').forEach((b,k)=>{if(k<=i)b.classList.add('seen')});
 const chunk=CUR.kind==='song'?10:15;
 if(i===CUR.lines.length-1&&!P.d){P.d=1;toast(CUR.kind==='song'?'Nghe hết bài':'Xem hết clip');markWatch(CUR.id)}
 else save();
 if(i+1>=CUR.lines.length/2)markWatch(CUR.id);
}
function markWatch(id){try{markItem(it=>it.W===id);save();X.rerender()}catch(e){}}
function seekLine(i,play){const l=CUR&&CUR.lines[i];if(!l||!YTP)return;pausedAt=-1;YTP.seekTo(Math.max(0,l.t0-.15),true);idx=-2;if(play!==false)YTP.playVideo()}
function closeWatch(){clearInterval(poll);poll=null;try{YTP&&YTP.destroy()}catch(e){}YTP=null;CUR=null;const wp=document.getElementById('wp');wp.hidden=true;wp.innerHTML='';document.getElementById('wsheet').hidden=true;document.body.style.overflow='';if(window.Speech)Speech.stop();renderWatch()}
const HV0=Object.assign({},window.HV||{});
const hvOf=w=>{const c=[...w[0]];return c.every(x=>HV0[x])?c.map(x=>HV0[x]).join(' '):w[3]};
function wordSheet(w){
 const sh=document.getElementById('wsheet');const have=!!X.S.vocab[w[0]];w=[w[0],w[1],w[2],hvOf(w)];
 sh.innerHTML='<div class="hz">'+esc(w[0])+'</div><div class="py">'+esc(w[1])+'</div><div class="m">'+esc(w[2])+'</div>'+(w[3]?'<span class="hv">Hán Việt: '+esc(w[3])+'</span>':'')+
  '<div class="row"><button class="say" data-say="'+esc(w[0])+'">Nghe</button>'+(have?'<span class="st">Đã có trong thẻ ôn</span>':'<button class="btn jade" data-wadd>Thêm vào ôn tập</button>')+'<button class="btn ghost" data-wsx>Đóng</button></div>';
 sh.hidden=false;sh._w=w;say(w[0]);
}
function learnFromClip(){
 const cnt={};const seenTo=Math.max(X.S.media[CUR.id].s,Math.min(CUR.lines.length-1,40));
 CUR.lines.slice(0,seenTo+1).forEach(l=>l.w.forEach(w=>{if(!/^[㐀-鿿]+$/.test(w[0])||STOP.has(w[0])||!w[2])return;const k=w[0];cnt[k]=cnt[k]||{w,n:0};cnt[k].n+=1+(k.length>1?.6:0)}));
 const top=Object.values(cnt).sort((a,b)=>b.n-a.n).slice(0,8).map(x=>x.w);
 if(top.length<4){toast('Xem thêm vài câu rồi học từ nhé');return}
 const sents=CUR.lines.filter(l=>l.w.length>=2&&l.w.length<=6&&l.w.every(w=>/^[㐀-鿿]+$/.test(w[0]))).slice(0,2).map(l=>l.w.map(w=>w[0]).join('/')+'|'+l.w.map(w=>w[1]).join(' ')+'|'+l.vi);
 const u={id:'m_'+CUR.id,kind:'hsk',t:'Từ trong "'+CUR.title+'"',w:top.map(w=>w[0]+'|'+w[1]+'|'+w[2]),s:sents};
 try{YTP&&YTP.pauseVideo()}catch(e){}
 const ctx={tts:true,say,sayThen,sfx,cheer,bao,xp:s=>10+s*5,pool:top.map(w=>w[0]+'|'+w[1]+'|'+w[2]).concat(learnedPool()),onDone:res=>{
  for(const w of res.words)if(!X.S.vocab[w.hz])X.S.vocab[w.hz]={py:w.py,vi:w.vi,b:0,n:addDays(today,1)};
  save();addXP(10+res.stars*5,'từ trong clip')}};
 LessonPlayer.open(u,ctx);
}
document.addEventListener('click',e=>{
 const o=e.target.closest('[data-wopen]');if(o){sfx('tap');openMedia(o.dataset.wopen);return}
 const f=e.target.closest('[data-wf]');if(f){fil=f.dataset.wf;renderWatch();return}
 if(e.target.closest('[data-wclose]')){closeWatch();return}
 const wl=e.target.closest('[data-wl]');if(wl){seekLine(+wl.dataset.wl);return}
 const ww=e.target.closest('[data-ww]');if(ww&&CUR&&idx>=0){try{YTP.pauseVideo()}catch(e){}wordSheet(CUR.lines[idx].w[+ww.dataset.ww]);return}
 if(e.target.closest('[data-wvi]')&&X.S.hidevi){e.target.closest('[data-wvi]').style.filter='none';return}
 if(e.target.closest('[data-wsx]')){document.getElementById('wsheet').hidden=true;return}
 if(e.target.closest('[data-wadd]')){const w=document.getElementById('wsheet')._w;if(w&&!X.S.vocab[w[0]]){X.S.vocab[w[0]]={py:w[1],vi:w[2],b:0,n:addDays(today,1)};save();hud();sfx('ok');toast('Đã thêm '+w[0]+' · +2 XP')}document.getElementById('wsheet').hidden=true;return}
 const c=e.target.closest('[data-wc]');if(!c||!CUR)return;const a=c.dataset.wc;const i=Math.max(0,idx);
 if(a==='pp'){const s=YTP.getPlayerState();if(s===1)YTP.pauseVideo();else YTP.playVideo()}
 else if(a==='prev')seekLine(Math.max(0,i-1));
 else if(a==='next')seekLine(Math.min(CUR.lines.length-1,i+1));
 else if(a==='rep'){loopIdx=i;seekLine(i)}
 else if(a==='each'){CUR.each=!CUR.each;X.S.media[CUR.id].pe=CUR.each;save();c.classList.toggle('on',CUR.each)}
 else if(a==='slow'){X.S.wslow=!X.S.wslow;save();c.classList.toggle('on',X.S.wslow);try{YTP.setPlaybackRate(X.S.wslow?.75:1)}catch(e){}}
 else if(a==='py'){X.S.nopy=!X.S.nopy;save();c.classList.toggle('on',!X.S.nopy);document.getElementById('wp').classList.toggle('wp-nopy',X.S.nopy)}
 else if(a==='vi'){X.S.hidevi=!X.S.hidevi;save();c.classList.toggle('on',X.S.hidevi);document.getElementById('wp').classList.toggle('wp-hidevi',X.S.hidevi)}
 else if(a==='learn')learnFromClip();
 else if(a==='mic'){
  if(!window.Speech||!Speech.hasAny()){toast('Trình duyệt này không có micro');return}
  if(idx<0){toast('Phát tới một câu rồi bấm nhại');return}
  try{YTP.pauseVideo()}catch(e){}
  const l=CUR.lines[idx],box=document.getElementById('wsh');
  box.innerHTML='<p class="st" style="text-align:center;margin:0 0 6px">Nhại câu: <b class="hzf">'+esc(l.zh)+'</b></p><div style="text-align:center"><button class="btn" id="wmic">Bấm rồi đọc</button></div><div id="wmh"></div>';
  const P=X.S.media[CUR.id];P.sh=P.sh||{};const li=idx;
  Speech.attempt(l.zh.replace(/[，。！？、,.!?\s]/g,''),document.getElementById('wmh'),document.getElementById('wmic'),(r,fin)=>{if(!r||r.none)return;if(fin>=70&&!P.sh[li]){P.sh[li]=1;addXP(3,'nhại câu')}else save()});
 }
});
async function loadMedia(){
 try{MEDIA=await fetch('media/index.json',{cache:'no-store'}).then(r=>r.json())}catch(e){MEDIA=[]}
 MEDIA.sort((a,b)=>a.level-b.level||(a.added<b.added?1:-1));
 renderWatch();try{X.rerender()}catch(e){}
}

/* ---------- mount ---------- */
const nav=document.getElementById('tabs');
const wb=document.createElement('button');wb.dataset.go='watch';wb.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M10 9.2v5.6l5-2.8z" fill="currentColor"/></svg>Xem & Hát';
nav.insertBefore(wb,nav.querySelector('[data-go=review]'));
const sec=document.createElement('section');sec.className='pg';sec.dataset.pg='watch';
sec.innerHTML='<div class="wrap"><div class="phead"><h2>Xem & Hát</h2></div><p class="st" style="margin:0">Clip, phim và bài hát tiếng Trung có phụ đề bấm được: chạm chữ để xem pinyin, nghĩa, Hán Việt. Bật "Dừng sau mỗi câu" để học từng câu, bấm micro để nhại theo nhân vật. Xem để tai quen tiếng, không tính XP. Nhại đúng một câu được +3 XP.</p><div class="wfil"><button class="go on" data-wf="all">Tất cả</button><button class="go" data-wf="song">Bài hát</button><button class="go" data-wf="clip">Clip</button><button class="go" data-wf="phim">Phim</button></div><div class="wgrid" id="wgrid"><p class="st">Đang tải…</p></div></div>';
document.querySelector('main').insertBefore(sec,document.querySelector('.pg[data-pg=review]'));
const stack=document.querySelector('.pg[data-pg=home] .stackc');
const lgc=document.createElement('div');lgc.className='card lg';lgc.id='league';stack.insertBefore(lgc,stack.firstChild);
const wn=document.createElement('div');wn.className='card';wn.id='watchNext';stack.insertBefore(wn,lgc.nextSibling);
const wp=document.createElement('div');wp.id='wp';wp.hidden=true;document.body.appendChild(wp);
const ws=document.createElement('div');ws.id='wsheet';ws.hidden=true;document.body.appendChild(ws);
/* ---------- ngày thi: đếm ngược + số bài cần mỗi tuần ---------- */
function renderExam(){
 const el=document.getElementById('examCard');if(!el)return;const S=X.S;
 const U=(window.COURSE||[]).filter(u=>u.b),C=window.CHECKS||[];
 const left=U.filter(u=>!(S.course[u.id]&&S.course[u.id].stars)).length+C.filter(c=>!(S.tests&&S.tests[c.id]&&S.tests[c.id].length)).length;
 const mon=(()=>{const x=new Date(today+'T12:00:00');return addDays(today,-((x.getDay()+6)%7))})();
 const wkDone=U.filter(u=>S.course[u.id]&&S.course[u.id].at>=mon).length+C.reduce((a,c)=>a+((S.tests&&S.tests[c.id])||[]).filter(t=>t.d>=mon).length,0);
 if(!S.exam||!S.exam.date||el.dataset.edit){
  const min=addDays(today,14);
  el.innerHTML='<h3 style="margin:0 0 6px">Đặt ngày thi HSK1</h3><p class="st" style="margin:0 0 10px">Người đỗ nhanh thường có một ngày thi thật để nhắm tới. Chọn ngày bạn định thi (đăng ký ở điểm thi HSK gần nhất), trang sẽ tính mỗi tuần cần xong mấy bài.</p><div class="exr"><input type="date" id="exDate" min="'+min+'" value="'+esc((S.exam&&S.exam.date)||addDays(today,84))+'"><button class="btn" data-exsave="1">Lưu ngày thi</button></div>';return}
 const days=Math.round((new Date(S.exam.date+'T12:00:00')-new Date(today+'T12:00:00'))/864e5);
 const weeks=Math.max(1,Math.ceil(days/7)),per=Math.ceil(left/weeks);
 const d=S.exam.date.split('-').reverse().join('/');
 const ok=wkDone>=per;
 el.innerHTML='<div class="exh"><div class="exn"><b>'+Math.max(0,days)+'</b><span>ngày</span></div><div><h3 style="margin:0">Thi HSK1 · '+esc(d)+'</h3><p class="st" style="margin:2px 0 0">'+(days<0?'Ngày thi đã qua. Đặt ngày thi tiếp theo nhé.':left?'Còn '+left+' bài học và bài kiểm tra. Cần <b>'+per+' bài mỗi tuần</b>.':'Đã học xong HSK1! Làm lại thi thử cho chắc.')+'</p></div></div>'+
  (left&&days>=0?'<div class="exbar"><i style="width:'+Math.min(100,Math.round(wkDone/Math.max(1,per)*100))+'%"></i></div><p class="st" style="margin:6px 0 0">Tuần này đã xong '+wkDone+' bài, mục tiêu '+per+(ok?' · đúng tiến độ':' · còn thiếu '+(per-wkDone))+'</p>':'')+
  '<button class="go" data-exedit="1" style="margin-top:8px">Đổi ngày thi</button>';
}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-exsave]')){const v=(document.getElementById('exDate')||{}).value;if(!/^\d{4}-\d{2}-\d{2}$/.test(v||''))return;X.S.exam={date:v,level:'HSK1',at:Date.now()};const el=document.getElementById('examCard');if(el)delete el.dataset.edit;save();renderExam();toast('Đã đặt ngày thi');return}
 if(e.target.closest('[data-exedit]')){const el=document.getElementById('examCard');el.dataset.edit='1';renderExam()}
});
const exc=document.createElement('div');exc.className='card';exc.id='examCard';exc.style.marginTop='18px';
{const ce=document.getElementById('cta');if(ce)ce.parentNode.insertBefore(exc,ce.nextSibling);else stack.insertBefore(exc,stack.firstChild)}
const exCss=document.createElement('style');exCss.textContent='.exr{display:flex;gap:10px;flex-wrap:wrap}.exr input{flex:1;min-width:150px;font:600 17px "Be Vietnam Pro",sans-serif;padding:10px 12px;border-radius:12px;border:2px solid var(--line);background:var(--card);color:var(--ink)}.exh{display:flex;gap:14px;align-items:center}.exn{min-width:72px;height:72px;border-radius:18px;background:var(--red);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 4px 0 var(--redd)}.exn b{font:800 30px/1 "Baloo 2",sans-serif}.exn span{font:700 12px "Be Vietnam Pro",sans-serif}.exbar{height:12px;border-radius:99px;background:var(--line);margin-top:12px;overflow:hidden}.exbar i{display:block;height:100%;background:var(--jade);border-radius:99px}';document.head.appendChild(exCss);
window.renderLeague=()=>{renderLeague();renderExam()};
renderLeague();renderExam();loadMedia();
try{if(localStorage.getItem('hoc_tab')==='watch')goTab('watch')}catch(e){}
})();
