/* Khoá học tích hợp: dữ liệu bài + bộ chạy bài (giống app học: thẻ từ, trắc nghiệm, nghe chọn, xếp câu, luyện nói).
   Từ: "chữ|pinyin|nghĩa". Câu: "từ/từ/từ|pinyin|nghĩa". */
window.COURSE = [
 {id:'p1',kind:'py',t:'Bốn thanh điệu',w:['妈|mā|mẹ (thanh 1: cao, ngang)','麻|má|tê (thanh 2: lên như dấu sắc)','马|mǎ|ngựa (thanh 3: xuống rồi lên)','骂|mà|mắng (thanh 4: rơi mạnh)','八|bā|tám','拔|bá|nhổ','把|bǎ|cầm, nắm','爸|bà|bố']},
 {id:'p2',kind:'py',t:'Thanh mẫu b p m f d t n l',w:['爸|bà|bố (b không bật hơi)','怕|pà|sợ (p bật hơi mạnh)','米|mǐ|gạo','飞|fēi|bay','大|dà|to (d không bật hơi)','他|tā|anh ấy (t bật hơi)','你|nǐ|bạn','来|lái|đến']},
 {id:'p3',kind:'py',t:'Thanh mẫu g k h j q x',w:['哥|gē|anh trai','可|kě|có thể (k bật hơi)','喝|hē|uống','鸡|jī|gà (j gần "ch" nhẹ)','七|qī|bảy (q bật hơi)','西|xī|phía tây (x gần "x" mỏng)','家|jiā|nhà','去|qù|đi (q + ü)']},
 {id:'p4',kind:'py',t:'Âm uốn lưỡi zh ch sh r và z c s',w:['知|zhī|biết (uốn lưỡi)','吃|chī|ăn (uốn lưỡi, bật hơi)','是|shì|là (uốn lưỡi)','日|rì|ngày','字|zì|chữ (đầu lưỡi thẳng)','次|cì|lần (bật hơi)','四|sì|bốn','茶|chá|trà']},
 {id:'p5',kind:'py',t:'Vận mẫu',w:['爱|ài|yêu','北|běi|phía bắc','好|hǎo|tốt','口|kǒu|miệng','安|ān|yên ổn','门|mén|cửa','忙|máng|bận','冷|lěng|lạnh','中|zhōng|giữa','绿|lǜ|xanh lá (ü)']},
 {id:'p6',kind:'py',t:'Biến điệu khi nói',w:['你好|ní hǎo|xin chào (3+3 đọc thành 2+3)','很好|hén hǎo|rất tốt (3+3 → 2+3)','不是|bú shì|không phải (不 trước thanh 4 → bú)','不要|bú yào|không cần','一个|yí gè|một cái (一 trước thanh 4 → yí)','一起|yì qǐ|cùng nhau (一 trước thanh 3 → yì)']},
 {id:'h1',kind:'hsk',t:'Chào hỏi',w:['你|nǐ|bạn','好|hǎo|tốt, khoẻ','您|nín|ngài (lịch sự)','你们|nǐmen|các bạn','谢谢|xièxie|cảm ơn','不客气|bú kèqi|đừng khách sáo','对不起|duìbuqǐ|xin lỗi','没关系|méi guānxi|không sao','再见|zàijiàn|tạm biệt','不|bù|không'],s:['你们/好|nǐmen hǎo|Chào các bạn.','谢谢/你|xièxie nǐ|Cảm ơn bạn.','您/好|nín hǎo|Chào ngài.']},
 {id:'h2',kind:'hsk',t:'Giới thiệu bản thân',w:['我|wǒ|tôi','是|shì|là','叫|jiào|tên là, gọi','什么|shénme|cái gì','名字|míngzi|tên','人|rén|người','中国|Zhōngguó|Trung Quốc','越南|Yuènán|Việt Nam','他|tā|anh ấy','她|tā|cô ấy','吗|ma|không? (cuối câu hỏi)','呢|ne|còn… thì sao?'],s:['你/叫/什么/名字|nǐ jiào shénme míngzi|Bạn tên là gì?','我/是/越南/人|wǒ shì Yuènán rén|Tôi là người Việt Nam.','他/是/中国/人/吗|tā shì Zhōngguó rén ma|Anh ấy là người Trung Quốc à?']},
 {id:'h3',kind:'hsk',t:'Số đếm và tuổi',w:['一|yī|một','二|èr|hai','三|sān|ba','四|sì|bốn','五|wǔ|năm','六|liù|sáu','七|qī|bảy','八|bā|tám','九|jiǔ|chín','十|shí|mười','几|jǐ|mấy','岁|suì|tuổi'],s:['你/几/岁|nǐ jǐ suì|Bạn mấy tuổi?','我/二十五/岁|wǒ èrshíwǔ suì|Tôi 25 tuổi.','她/八/岁|tā bā suì|Cô bé 8 tuổi.']},
 {id:'h4',kind:'hsk',t:'Gia đình',w:['家|jiā|nhà, gia đình','有|yǒu|có','口|kǒu|(lượng từ cho người trong nhà)','爸爸|bàba|bố','妈妈|māma|mẹ','儿子|érzi|con trai','女儿|nǚ\'ér|con gái','个|gè|cái, người (lượng từ)','没有|méiyǒu|không có','和|hé|và'],s:['你/家/有/几/口/人|nǐ jiā yǒu jǐ kǒu rén|Nhà bạn có mấy người?','我/家/有/四/口/人|wǒ jiā yǒu sì kǒu rén|Nhà tôi có bốn người.','爸爸/和/妈妈|bàba hé māma|Bố và mẹ.']},
 {id:'h5',kind:'hsk',t:'Ngày tháng',w:['今天|jīntiān|hôm nay','明天|míngtiān|ngày mai','昨天|zuótiān|hôm qua','年|nián|năm','月|yuè|tháng','号|hào|ngày (trong tháng)','星期|xīngqī|tuần, thứ','去|qù|đi','学校|xuéxiào|trường học','看|kàn|xem, nhìn'],s:['今天/几/号|jīntiān jǐ hào|Hôm nay ngày mấy?','明天/星期/几|míngtiān xīngqī jǐ|Ngày mai thứ mấy?','我/明天/去/学校|wǒ míngtiān qù xuéxiào|Mai tôi đến trường.']},
 {id:'h6',kind:'hsk',t:'Ăn uống',w:['吃|chī|ăn','喝|hē|uống','想|xiǎng|muốn, nhớ','米饭|mǐfàn|cơm','菜|cài|món ăn, rau','茶|chá|trà','水|shuǐ|nước','水果|shuǐguǒ|hoa quả','苹果|píngguǒ|quả táo','杯子|bēizi|cái cốc','饭馆|fànguǎn|quán ăn'],s:['你/想/吃/什么|nǐ xiǎng chī shénme|Bạn muốn ăn gì?','我/想/喝/茶|wǒ xiǎng hē chá|Tôi muốn uống trà.','我/去/饭馆/吃/米饭|wǒ qù fànguǎn chī mǐfàn|Tôi đến quán ăn cơm.']},
 {id:'h7',kind:'hsk',t:'Mua sắm',w:['买|mǎi|mua','钱|qián|tiền','块|kuài|đồng (đơn vị tiền)','多少|duōshao|bao nhiêu','商店|shāngdiàn|cửa hàng','这|zhè|này','那|nà|kia, đó','衣服|yīfu|quần áo','东西|dōngxi|đồ vật','很|hěn|rất','太|tài|quá','漂亮|piàoliang|đẹp'],s:['这/个/多少/钱|zhège duōshao qián|Cái này bao nhiêu tiền?','我/去/商店/买/东西|wǒ qù shāngdiàn mǎi dōngxi|Tôi đi cửa hàng mua đồ.','衣服/很/漂亮|yīfu hěn piàoliang|Quần áo rất đẹp.']},
 {id:'h8',kind:'hsk',t:'Giờ giấc',w:['现在|xiànzài|bây giờ','点|diǎn|giờ','分钟|fēnzhōng|phút','时候|shíhou|lúc, khi','上午|shàngwǔ|buổi sáng','中午|zhōngwǔ|buổi trưa','下午|xiàwǔ|buổi chiều','回|huí|về','睡觉|shuìjiào|ngủ','工作|gōngzuò|làm việc'],s:['现在/几/点|xiànzài jǐ diǎn|Bây giờ mấy giờ?','我/下午/五/点/回/家|wǒ xiàwǔ wǔ diǎn huí jiā|Tôi về nhà lúc 5 giờ chiều.','你/什么/时候/睡觉|nǐ shénme shíhou shuìjiào|Bạn ngủ lúc nào?']},
 {id:'h9',kind:'hsk',t:'Nơi chốn',w:['在|zài|ở','哪儿|nǎr|ở đâu','这儿|zhèr|ở đây','那儿|nàr|ở đó','医院|yīyuàn|bệnh viện','医生|yīshēng|bác sĩ','住|zhù|sống, ở','北京|Běijīng|Bắc Kinh','里|lǐ|bên trong','前面|qiánmiàn|phía trước','后面|hòumiàn|phía sau'],s:['你/住/在/哪儿|nǐ zhù zài nǎr|Bạn sống ở đâu?','医生/在/医院/工作|yīshēng zài yīyuàn gōngzuò|Bác sĩ làm việc ở bệnh viện.','学校/在/医院/后面|xuéxiào zài yīyuàn hòumiàn|Trường ở phía sau bệnh viện.']},
 {id:'h10',kind:'hsk',t:'Thời tiết',w:['天气|tiānqì|thời tiết','怎么样|zěnmeyàng|thế nào','冷|lěng|lạnh','热|rè|nóng','下雨|xià yǔ|mưa','会|huì|sẽ; biết (làm)','喜欢|xǐhuan|thích','了|le|rồi (trợ từ)'],s:['今天/天气/怎么样|jīntiān tiānqì zěnmeyàng|Hôm nay thời tiết thế nào?','明天/会/下雨/吗|míngtiān huì xià yǔ ma|Mai có mưa không?','今天/太/热/了|jīntiān tài rè le|Hôm nay nóng quá.']},
 {id:'h11',kind:'hsk',t:'Đi lại',w:['坐|zuò|ngồi; đi (xe)','出租车|chūzūchē|taxi','飞机|fēijī|máy bay','火车站|huǒchēzhàn|ga tàu','来|lái|đến','怎么|zěnme|thế nào, bằng cách nào','能|néng|có thể','开|kāi|lái (xe), mở'],s:['你/怎么/去/学校|nǐ zěnme qù xuéxiào|Bạn đến trường bằng gì?','我/坐/出租车/去|wǒ zuò chūzūchē qù|Tôi đi taxi.','你/能/来/吗|nǐ néng lái ma|Bạn đến được không?']},
 {id:'h12',kind:'hsk',t:'Học tập và bạn bè',w:['朋友|péngyou|bạn bè','同学|tóngxué|bạn học','老师|lǎoshī|thầy cô','学生|xuésheng|học sinh','学习|xuéxí|học','汉语|Hànyǔ|tiếng Hán','认识|rènshi|quen biết','高兴|gāoxìng|vui','字|zì|chữ','写|xiě|viết','读|dú|đọc','说|shuō|nói'],s:['认识/你/很/高兴|rènshi nǐ hěn gāoxìng|Rất vui được quen bạn.','我/在/学习/汉语|wǒ zài xuéxí Hànyǔ|Tôi đang học tiếng Trung.','你/会/说/汉语/吗|nǐ huì shuō Hànyǔ ma|Bạn biết nói tiếng Trung không?']},
 {id:'h13',kind:'hsk',t:'Sở thích',w:['电影|diànyǐng|phim','电视|diànshì|tivi','电脑|diànnǎo|máy tính','打电话|dǎ diànhuà|gọi điện','听|tīng|nghe','做|zuò|làm','狗|gǒu|chó','猫|māo|mèo','小|xiǎo|nhỏ','大|dà|lớn','多|duō|nhiều','少|shǎo|ít'],s:['我/喜欢/看/电影|wǒ xǐhuan kàn diànyǐng|Tôi thích xem phim.','你/在/做/什么|nǐ zài zuò shénme|Bạn đang làm gì?','她/在/打电话|tā zài dǎ diànhuà|Cô ấy đang gọi điện.']},
 {id:'h14',kind:'hsk',t:'Đồ vật và sở hữu',w:['桌子|zhuōzi|cái bàn','椅子|yǐzi|cái ghế','上|shàng|trên','下|xià|dưới','书|shū|sách','哪|nǎ|nào','谁|shéi|ai','的|de|của','都|dōu|đều','我们|wǒmen|chúng tôi','先生|xiānsheng|ông, anh','小姐|xiǎojiě|cô, chị'],s:['书/在/桌子/上|shū zài zhuōzi shang|Sách ở trên bàn.','这/是/谁/的/书|zhè shì shéi de shū|Đây là sách của ai?','我们/都/是/学生|wǒmen dōu shì xuésheng|Chúng tôi đều là học sinh.']},
 {id:'h15',kind:'hsk',t:'Giao tiếp hằng ngày',w:['请|qǐng|mời, xin','爱|ài|yêu','看见|kànjiàn|nhìn thấy','喂|wéi|a lô','一点儿|yìdiǎnr|một chút','些|xiē|một vài','没|méi|chưa, không'],s:['请/喝/茶|qǐng hē chá|Mời uống trà.','我/爱/我/的/家|wǒ ài wǒ de jiā|Tôi yêu gia đình tôi.','喂/你/在/哪儿|wéi nǐ zài nǎr|A lô, bạn đang ở đâu?']}
];

window.LessonPlayer = (function(){
 const esc=v=>String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 const pw=s=>{const [hz,py,vi]=String(s).split('|');return{hz,py,vi}};
 const ps=s=>{const [t,py,vi]=String(s).split('|');const tok=t.split('/');return{tok,hz:tok.join(''),py,vi}};
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const strip=s=>String(s||'').replace(/[\s，。？！、,.?!；;：:“”"'·-]/g,'');
 const lcs=(a,b)=>{const m=a.length,n=b.length,d=Array(n+1).fill(0);for(let i=1;i<=m;i++){let p=0;for(let j=1;j<=n;j++){const t=d[j];d[j]=a[i-1]===b[j-1]?p+1:Math.max(d[j],d[j-1]);p=t}}return d[n]};
 let el,ctx,unit,steps,pos,firstTry,graded,correct,wrongIds,ans,cur,combo=0,best=0;
 const GOOD=['Đúng rồi!','Giỏi lắm!','Chuẩn!','Tuyệt vời!','Quá đỉnh!'],BAD=['Chưa đúng','Gần đúng rồi','Thử lại nhé'];
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const fx=k=>{try{ctx.sfx&&ctx.sfx(k)}catch(e){}};
 function distract(pool,w,field,n){return shuf(pool.filter(x=>x[field]!==w[field])).slice(0,n)}
 function build(u,pool){
  const W=u.w.map(pw),Sn=(u.s||[]).map(ps),st=[];
  const isPy=u.kind==='py';
  for(let i=0;i<W.length;i+=4){
   const ch=W.slice(i,i+4);ch.forEach(w=>st.push({ty:'learn',w}));
   const q=[];
   ch.forEach((w,j)=>{
    if(isPy){q.push({ty:'py',w});if(ctx.tts)q.push({ty:'hearpy',w})}
    else{q.push({ty:'mean',w});q.push(ctx.tts&&j%2===0?{ty:'listen',w}:{ty:'rev',w})}
   });
   st.push(...shuf(q));
  }
  Sn.forEach(s=>st.push({ty:'arrange',s}));
  const sp=Sn.length?Sn.slice(0,2):shuf(W).slice(0,2).map(w=>({tok:[w.hz],hz:w.hz,py:w.py,vi:w.vi}));
  sp.forEach(s=>st.push({ty:'speak',s}));
  st.forEach((s,i)=>s.id=i);
  unit.pool=pool&&pool.length>=4?pool:W;
  return st;
 }
 function open(u,c){
  ctx=c;unit=Object.assign({},u);steps=build(u,(c.pool||[]).map(pw));pos=0;graded=0;correct=0;combo=0;best=0;wrongIds=new Set();firstTry={};
  el=document.getElementById('lp');el.hidden=false;document.body.style.overflow='hidden';show();
 }
 function close(){if(el){el.hidden=true;el.innerHTML=''}document.body.style.overflow='';if(window.Speech)Speech.stop()}
 const SPK=()=>window.Speech&&Speech.hasAny();
 function bar(){const p=Math.round(pos/steps.length*100);return '<div class="lp-top"><button class="lp-x" data-lp="quit" aria-label="Thoát bài"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="lp-bar" title="'+esc(unit.t)+'"><i style="width:'+Math.max(4,p)+'%"></i></div><span class="lp-combo">'+(combo>=3?combo+' liên tiếp':'')+'</span></div>'}
 function sayBtn(t,l){return ctx.tts?'<button class="say" data-say="'+esc(t)+'">'+(l||'Nghe')+'</button>':''}
 function show(){
  if(pos>=steps.length)return finish();
  cur=steps[pos];ans=null;let b='';const w=cur.w,s=cur.s,pool=unit.pool;
  if(cur.ty==='learn'){
   b='<p class="lp-k">Từ mới</p><div class="lp-card"><div class="lp-hz">'+esc(w.hz)+'</div><div class="py">'+esc(w.py)+'</div><div>'+esc(w.vi)+'</div>'+sayBtn(w.hz,'Nghe phát âm')+'</div><p class="st">Nghe rồi đọc to 3 lần trước khi bấm tiếp.</p>';
   el.innerHTML=bar()+'<div class="lp-body">'+b+'</div><div class="lp-foot"><button class="btn" data-lp="next">Tiếp tục</button></div>';
   if(ctx.tts)ctx.say(w.hz);return;
  }
  if(cur.ty==='mean'||cur.ty==='rev'||cur.ty==='listen'||cur.ty==='py'||cur.ty==='hearpy'){
   const field=cur.ty==='mean'?'vi':(cur.ty==='py'||cur.ty==='hearpy')?'py':'hz';
   const opts=shuf([w].concat(distract(pool,w,field,3)));cur.opts=opts;cur.field=field;
   const ask=cur.ty==='mean'?'<p class="lp-k">Chữ này nghĩa là gì?</p><div class="lp-hz">'+esc(w.hz)+'</div>'+sayBtn(w.hz)
    :cur.ty==='rev'?'<p class="lp-k">Chọn chữ Hán đúng</p><div class="lp-q">'+esc(w.vi)+'</div>'
    :cur.ty==='listen'?'<p class="lp-k">Nghe và chọn chữ đúng</p>'+sayBtn(w.hz,'Nghe lại')
    :cur.ty==='py'?'<p class="lp-k">Chọn cách đọc đúng</p><div class="lp-hz">'+esc(w.hz)+'</div>'+sayBtn(w.hz)
    :'<p class="lp-k">Nghe và chọn pinyin đúng</p>'+sayBtn(w.hz,'Nghe lại');
   b=ask+'<div class="lp-opts">'+opts.map((o,i)=>'<button class="lp-o'+(field==='hz'?' hzo':'')+'" data-o="'+i+'">'+esc(o[field])+'</button>').join('')+'</div>';
   el.innerHTML=bar()+'<div class="lp-body">'+b+'</div><div class="lp-foot" id="lpf"></div>';
   if(cur.ty==='listen'||cur.ty==='hearpy')ctx.say(w.hz);return;
  }
  if(cur.ty==='arrange'){
   cur.pick=[];cur.done=false;cur.bank=shuf(s.tok.map((t,i)=>({t,i})));
   el.innerHTML=bar()+'<div class="lp-body"><p class="lp-k">Xếp thành câu tiếng Trung</p><div class="lp-q">'+esc(s.vi)+'</div><div class="lp-line" id="lpl"></div><div class="lp-bank" id="lpb"></div></div><div class="lp-foot" id="lpf"><button class="btn" data-lp="check">Kiểm tra</button></div>';
   drawArr();return;
  }
  if(cur.ty==='speak'){
   cur.heard='';cur.judged=false;
   el.innerHTML=bar()+'<div class="lp-body"><p class="lp-k">Đọc to câu này</p><div class="lp-hz sm">'+esc(s.hz)+'</div><div class="py">'+esc(s.py)+'</div><div class="st">'+esc(s.vi)+'</div>'+sayBtn(s.hz,'Nghe mẫu')+
    (SPK()?'<div style="margin-top:14px"><button class="btn" data-lp="mic" id="lpm">Bấm rồi đọc</button></div><div id="lph"></div>':'<p class="st">Không có micro trên trình duyệt này: đọc to 3 lần rồi tự chấm.</p>')+
    '</div><div class="lp-foot" id="lpf">'+(SPK()?'<button class="btn ghost" data-lp="self1">Bỏ qua mic, tự chấm</button>':'<button class="btn ghost" data-lp="self0">Chưa đọc được</button><button class="btn" data-lp="self1">Đọc được rồi</button>')+'</div>';
   if(ctx.tts)ctx.say(s.hz);return;
  }
 }
 function drawArr(){
  document.getElementById('lpl').innerHTML=cur.pick.map((p,k)=>'<button class="lp-t" data-pk="'+k+'">'+esc(p.t)+'</button>').join('')||'<span class="st">Bấm các ô bên dưới theo đúng thứ tự</span>';
  document.getElementById('lpb').innerHTML=cur.bank.map((p,k)=>'<button class="lp-t" data-bk="'+k+'"'+(cur.pick.includes(p)?' disabled':'')+'>'+esc(p.t)+'</button>').join('');
 }
 function judge(ok,msg){
  if(!(cur.id in firstTry)){firstTry[cur.id]=ok;graded++;if(ok)correct++}
  if(!ok&&!wrongIds.has(cur.id)){wrongIds.add(cur.id);steps.push(Object.assign({},cur,{id:cur.id,again:true}))}
  if(ok){combo++;best=Math.max(best,combo)}else combo=0;
  fx(ok?'ok':'no');
  const cb=el.querySelector('.lp-combo');if(cb)cb.textContent=combo>=3?combo+' liên tiếp':'';
  const f=document.getElementById('lpf');
  f.className='lp-foot '+(ok?'good':'bad');
  f.innerHTML='<div class="lp-msg"><b>'+(ok?(combo>=3?combo+' câu đúng liên tiếp!':pick(GOOD)):pick(BAD))+'</b>'+(msg?'<span>'+msg+'</span>':'')+'</div><button class="btn'+(ok?' jade':'')+'" data-lp="next">Tiếp tục</button>';
 }
 function finish(){
  const acc=graded?Math.round(correct/graded*100):100;const stars=acc>=90?3:acc>=70?2:1;
  const words=unit.w.map(pw);
  const xp=ctx.xp?ctx.xp(stars):0;
  el.innerHTML='<div class="lp-body lp-end">'+(ctx.bao?ctx.bao('happy'):'')+'<div class="lp-stars">'+'★'.repeat(stars)+'<span class="off">'+'★'.repeat(3-stars)+'</span></div><h2>'+(stars===3?'Hoàn hảo!':stars===2?'Làm tốt lắm!':'Xong bài rồi!')+'</h2><p>'+esc(unit.t)+'. '+(stars===3?'Bao tự hào về bạn.':stars===2?'Mai ôn lại vài từ sai là chắc.':'Học lại bài này một lần nữa để lấy thêm sao nhé.')+'</p><div class="lp-sum"><div><b>+'+xp+' XP</b>kinh nghiệm</div><div><b>'+acc+'%</b>đúng ngay lần đầu · chuỗi dài nhất '+best+'</div></div><div class="words">'+words.map(w=>'<div><b>'+esc(w.hz)+'</b><i>'+esc(w.py)+'</i><span>'+esc(w.vi)+'</span></div>').join('')+'</div></div><div class="lp-foot"><button class="btn gold wide" data-lp="done">Nhận '+xp+' XP</button></div>';
  fx('done');try{ctx.cheer&&ctx.cheer()}catch(e){}
  ctx._res={id:unit.id,acc,stars,words};
 }
 document.addEventListener('click',e=>{
  if(!el||el.hidden)return;
  const o=e.target.closest('[data-o]');
  if(o&&cur&&cur.opts&&ans==null){ans=+o.dataset.o;const ok=cur.opts[ans]===cur.w;
   el.querySelectorAll('[data-o]').forEach((b,i)=>{b.disabled=true;if(cur.opts[i]===cur.w)b.classList.add('ok');else if(i===ans)b.classList.add('no')});
   judge(ok,esc(cur.w.hz)+' · '+esc(cur.w.py)+' · '+esc(cur.w.vi));if(ctx.tts)ctx.say(cur.w.hz);return}
  const bk=e.target.closest('[data-bk]');if(bk&&cur.ty==='arrange'){const p=cur.bank[+bk.dataset.bk];if(!cur.pick.includes(p)){cur.pick.push(p);drawArr()}return}
  const pk=e.target.closest('[data-pk]');if(pk&&cur.ty==='arrange'&&!cur.done){cur.pick.splice(+pk.dataset.pk,1);drawArr();return}
  const a=e.target.closest('[data-lp]');if(!a)return;const act=a.dataset.lp;
  if(act==='quit'){close();return}
  if(act==='next'){pos++;show();return}
  if(act==='done'){const r=ctx._res;close();ctx.onDone&&ctx.onDone(r);return}
  if(act==='check'&&cur.ty==='arrange'){
   if(cur.pick.length<cur.bank.length){return}
   cur.done=true;const got=cur.pick.map(p=>p.t).join('');const ok=got===cur.s.hz;
   judge(ok,esc(cur.s.hz)+' · '+esc(cur.s.py));if(ctx.tts)ctx.say(cur.s.hz);return}
  if(act==='self1'||act==='self0'){if(window.Speech)Speech.stop();if(cur.judged)return;cur.judged=true;judge(act==='self1','Tự chấm. Nhớ nghe lại mẫu và so giọng mình.');return}
  if(act==='mic'&&SPK()){
   const s=cur.s,m=document.getElementById('lpm'),box=document.getElementById('lph');
   Speech.attempt(s.hz,box,m,(r,fin)=>{if(!r||r.none||cur.judged)return;cur.judged=true;
    judge(fin>=70,'Điểm '+fin+'/100'+(fin>=70?'':'. Xem chữ tô đỏ/vàng ở trên, nghe mẫu rồi bấm Đọc lại để luyện.'))});
  }
 });
 return{open,close};
})();

window.AUDIO_KEYS=new Set("1379bg7 1ggv2oq 1semtxn 117pryd 1u4ogkq mnjmir 13uuzj1 h2uekn 4m78ts 1wdvptu p02u81 9ii1ty n4tjah 1rn5ayn 1qbnqow qq299c ti9c7y 169dsi0 9qmhgs 1rqche 1x58tla 1dqyn0p 1gtbyhm qs3880 1r48fm btshni qsy6ow 1mcmbiu a5jtgs q67h2y dy487d ekxzbw 53ais6 1ww2so8 seaxg2 12xe4ys u02biv plod90 1dhcaye b7cu2g xzdf0u 1nuxeg6 1cei1ku b0wset 12lu0bf 1by3n8v 1qfe5dk 1c6en4n t3kdd5 19xr2it pu8j5a 19czaw4 1t9yyv6 f982qj 2bpjvc 1tilfi4 116u6pr i22l3y 5qa2t8 um7qzu 1l4pmt1 1amvi1p 1h3mm7h o3v6lb 1p5lfwe 1y017g4 52zgra 1s6klwl 14mw3k4 8oehow dlkip7 1hqqsf 12482qz 3fnyn8 14c4war 1sgquew 1o1cojs 1ih9kng s46wjj 10p69e4 1r0w3j8 15ijhzw 13ho3l0 3i278k s1wxkd biext9 1e6yv0a w1cvbb d5a1x9 w9x5of 123lyp7 1mir7yz 13qsjab 1e1dp3f 1aoxkkc 1g8nfs 51aeu2 1uy3d7n 3s1sxj vq65rq 7id25f 12aasa0 4120y2 1cp28qh 1ckqygq 1djty0n wx0hz6 1twzvwd ohmwyj dr3lgj 1m8vot 1wa5x6g aitetm 1lddgpm 1ihoz85 1euykea 1782qrz 1w315nz 1dpcbdo 1mcv5xy pte1p0 a8ibca pav6s4 19tqq36 ecl7rh 1o9sa98 1374w8n d4cvul 1nhymsx 88ql86 1c0rkh7 1y8kvzf 1m12dj9 1gb9aus 1cm49zm lbpre8 1kchl73 j40nk 19sxyjq pc8o01 19g8v3z 1igjat0 18yjkxe tgtq9g zrnius ckqy3b 1ykmuli 1faiwtt 1bztown 1prg2aw 1tj0jkv 1k5g18e 8653ym k0pgyz 1q4iivi 1icpthl 1j99b6j 132nvk1 xoi91x jxfyy8 1bxf6x0 t06ol4 jho8w6 8pe77x 142xtq3 10gagl5 1lnmojs fumk2m 1lr32xt 1n6tz0v 1fqix0w 15jwg2p p6qc93 c5tzff x38duw 1gp5i7 2gzzd7 10qbr4 otlgfe 10rqfwz 1fcj1x3 19zbpvw odon3m 1kdo4xn 146cd63 1bws9in 1o1pe7d 17dl1p0 yqqisa v4vorn sacic3 4z22nw 1qbdq0 1ysa44z vwmwma 8b57f7 1d53588 bgqbpn 1pywmrx mwjuja cwy5ka 2ukyda 8oj8r1 5mgzb0 7ord1x 1mkvdlp 1d1t5pz n61bfl 1xjt35c 49mrq5 3zn616 1r38b6h uvwanx vu5qk zxsbpv x2906g 1mhuk1c aukqig oppffu ofd8vb bsgkxq bx4zxr vevagm sh8b81 11jkjph 19lsiaf 17xzqbe 19nromk 1y9k879 1u2v3ek 1d7egqe 109lm8p".split(" "));
