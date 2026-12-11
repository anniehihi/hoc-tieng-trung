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
 {id:'h7',kind:'hsk',t:'Mua sắm',w:['买|mǎi|mua','钱|qián|tiền','块|kuài|đồng (đơn vị tiền)','多少|duōshao|bao nhiêu','商店|shāngdiàn|cửa hàng','这|zhè|này','那|nà|kia, đó','衣服|yīfu|quần áo','东西|dōngxi|đồ vật','很|hěn|rất','太|tài|quá','漂亮|piàoliang|đẹp'],s:['这个/多少/钱|zhège duōshao qián|Cái này bao nhiêu tiền?','我/去/商店/买/东西|wǒ qù shāngdiàn mǎi dōngxi|Tôi đi cửa hàng mua đồ.','衣服/很/漂亮|yīfu hěn piàoliang|Quần áo rất đẹp.']},
 {id:'h8',kind:'hsk',t:'Giờ giấc',w:['现在|xiànzài|bây giờ','点|diǎn|giờ','分钟|fēnzhōng|phút','时候|shíhou|lúc, khi','上午|shàngwǔ|buổi sáng','中午|zhōngwǔ|buổi trưa','下午|xiàwǔ|buổi chiều','回|huí|về','睡觉|shuìjiào|ngủ','工作|gōngzuò|làm việc'],s:['现在/几/点|xiànzài jǐ diǎn|Bây giờ mấy giờ?','我/下午/五/点/回/家|wǒ xiàwǔ wǔ diǎn huí jiā|Tôi về nhà lúc 5 giờ chiều.','你/什么/时候/睡觉|nǐ shénme shíhou shuìjiào|Bạn ngủ lúc nào?']},
 {id:'h9',kind:'hsk',t:'Nơi chốn',w:['在|zài|ở','哪儿|nǎr|ở đâu','这儿|zhèr|ở đây','那儿|nàr|ở đó','医院|yīyuàn|bệnh viện','医生|yīshēng|bác sĩ','住|zhù|sống, ở','北京|Běijīng|Bắc Kinh','里|lǐ|bên trong','前面|qiánmiàn|phía trước','后面|hòumiàn|phía sau'],s:['你/住/在/哪儿|nǐ zhù zài nǎr|Bạn sống ở đâu?','医生/在/医院/工作|yīshēng zài yīyuàn gōngzuò|Bác sĩ làm việc ở bệnh viện.','学校/在/医院/后面|xuéxiào zài yīyuàn hòumiàn|Trường ở phía sau bệnh viện.']},
 {id:'h10',kind:'hsk',t:'Thời tiết',w:['天气|tiānqì|thời tiết','怎么样|zěnmeyàng|thế nào','冷|lěng|lạnh','热|rè|nóng','下雨|xià yǔ|mưa','会|huì|sẽ; biết (làm)','喜欢|xǐhuan|thích','了|le|rồi (trợ từ)'],s:['今天/天气/怎么样|jīntiān tiānqì zěnmeyàng|Hôm nay thời tiết thế nào?','明天/会/下雨/吗|míngtiān huì xiàyǔ ma|Mai có mưa không?','今天/太/热/了|jīntiān tài rè le|Hôm nay nóng quá.']},
 {id:'h11',kind:'hsk',t:'Đi lại',w:['坐|zuò|ngồi; đi (xe)','出租车|chūzūchē|taxi','飞机|fēijī|máy bay','火车站|huǒchēzhàn|ga tàu','来|lái|đến','怎么|zěnme|thế nào, bằng cách nào','能|néng|có thể','开|kāi|lái (xe), mở'],s:['你/怎么/去/学校|nǐ zěnme qù xuéxiào|Bạn đến trường bằng gì?','我/坐/出租车/去|wǒ zuò chūzūchē qù|Tôi đi taxi.','你/能/来/吗|nǐ néng lái ma|Bạn đến được không?']},
 {id:'h12',kind:'hsk',t:'Học tập và bạn bè',w:['朋友|péngyou|bạn bè','同学|tóngxué|bạn học','老师|lǎoshī|thầy cô','学生|xuésheng|học sinh','学习|xuéxí|học','汉语|Hànyǔ|tiếng Hán','认识|rènshi|quen biết','高兴|gāoxìng|vui','字|zì|chữ','写|xiě|viết','读|dú|đọc','说|shuō|nói'],s:['认识/你/很/高兴|rènshi nǐ hěn gāoxìng|Rất vui được quen bạn.','我/在/学习/汉语|wǒ zài xuéxí Hànyǔ|Tôi đang học tiếng Trung.','你/会/说/汉语/吗|nǐ huì shuō Hànyǔ ma|Bạn biết nói tiếng Trung không?']},
 {id:'h13',kind:'hsk',t:'Sở thích',w:['电影|diànyǐng|phim','电视|diànshì|tivi','电脑|diànnǎo|máy tính','打电话|dǎ diànhuà|gọi điện','听|tīng|nghe','做|zuò|làm','狗|gǒu|chó','猫|māo|mèo','小|xiǎo|nhỏ','大|dà|lớn','多|duō|nhiều','少|shǎo|ít'],s:['我/喜欢/看/电影|wǒ xǐhuan kàn diànyǐng|Tôi thích xem phim.','你/在/做/什么|nǐ zài zuò shénme|Bạn đang làm gì?','她/在/打/电话|tā zài dǎ diànhuà|Cô ấy đang gọi điện.']},
 {id:'h14',kind:'hsk',t:'Đồ vật và sở hữu',w:['桌子|zhuōzi|cái bàn','椅子|yǐzi|cái ghế','上|shàng|trên','下|xià|dưới','书|shū|sách','哪|nǎ|nào','谁|shéi|ai','的|de|của','都|dōu|đều','我们|wǒmen|chúng tôi','先生|xiānsheng|ông, anh','小姐|xiǎojiě|cô, chị'],s:['书/在/桌子/上|shū zài zhuōzi shang|Sách ở trên bàn.','这/是/谁/的/书|zhè shì shéi de shū|Đây là sách của ai?','我们/都/是/学生|wǒmen dōu shì xuésheng|Chúng tôi đều là học sinh.']},
 {id:'h15',kind:'hsk',t:'Giao tiếp hằng ngày',w:['请|qǐng|mời, xin','爱|ài|yêu','看见|kànjiàn|nhìn thấy','喂|wéi|a lô','一点儿|yìdiǎnr|một chút','些|xiē|một vài','没|méi|chưa, không'],s:['请/喝/茶|qǐng hē chá|Mời uống trà.','我/爱/我/的/家|wǒ ài wǒ de jiā|Tôi yêu gia đình tôi.','喂/你/在/哪儿|wéi nǐ zài nǎr|A lô, bạn đang ở đâu?']}
];

/* Âm Hán Việt từng chữ: người Việt nhớ từ nhanh hơn nhiều khi thấy 再见 = tái kiến. */
window.HV = {"妈":"ma","麻":"ma","马":"mã","骂":"mạ","八":"bát","拔":"bạt","把":"bả","爸":"ba","怕":"phạ","米":"mễ","飞":"phi","大":"đại","他":"tha","你":"nhĩ","来":"lai","哥":"ca","可":"khả","喝":"hát","鸡":"kê","七":"thất","西":"tây","家":"gia","去":"khứ","知":"tri","吃":"cật","是":"thị","日":"nhật","字":"tự","次":"thứ","四":"tứ","茶":"trà","爱":"ái","北":"bắc","好":"hảo","口":"khẩu","安":"an","门":"môn","忙":"mang","冷":"lãnh","中":"trung","绿":"lục","很":"ngận","不":"bất","要":"yếu","一":"nhất","个":"cá","起":"khởi","您":"nâm","们":"môn","谢":"tạ","客":"khách","气":"khí","对":"đối","没":"một","关":"quan","系":"hệ","再":"tái","见":"kiến","我":"ngã","叫":"khiếu","什":"thập","么":"ma","名":"danh","人":"nhân","国":"quốc","越":"việt","南":"nam","她":"tha","吗":"ma","呢":"ni","二":"nhị","三":"tam","五":"ngũ","六":"lục","九":"cửu","十":"thập","几":"kỷ","岁":"tuế","有":"hữu","儿":"nhi","子":"tử","女":"nữ","和":"hòa","今":"kim","天":"thiên","明":"minh","昨":"tạc","年":"niên","月":"nguyệt","号":"hiệu","星":"tinh","期":"kỳ","学":"học","校":"hiệu","看":"khán","想":"tưởng","饭":"phạn","菜":"thái","水":"thủy","果":"quả","苹":"bình","杯":"bôi","馆":"quán","买":"mãi","钱":"tiền","块":"khối","多":"đa","少":"thiểu","商":"thương","店":"điếm","这":"giá","那":"na","衣":"y","服":"phục","东":"đông","太":"thái","漂":"phiêu","亮":"lượng","现":"hiện","在":"tại","点":"điểm","分":"phân","钟":"chung","时":"thời","候":"hậu","上":"thượng","午":"ngọ","下":"hạ","回":"hồi","睡":"thụy","觉":"giác","工":"công","作":"tác","哪":"na","医":"y","院":"viện","生":"sinh","住":"trú","京":"kinh","里":"lý","前":"tiền","面":"diện","后":"hậu","怎":"chẩm","样":"dạng","热":"nhiệt","雨":"vũ","会":"hội","喜":"hỉ","欢":"hoan","了":"liễu","坐":"tọa","出":"xuất","租":"tô","车":"xa","机":"cơ","火":"hỏa","站":"trạm","能":"năng","开":"khai","朋":"bằng","友":"hữu","同":"đồng","老":"lão","师":"sư","习":"tập","汉":"hán","语":"ngữ","认":"nhận","识":"thức","高":"cao","兴":"hứng","写":"tả","读":"độc","说":"thuyết","电":"điện","影":"ảnh","视":"thị","脑":"não","打":"đả","话":"thoại","听":"thính","做":"tố","狗":"cẩu","猫":"miêu","小":"tiểu","桌":"trác","椅":"ỷ","书":"thư","谁":"thùy","的":"đích","都":"đô","先":"tiên","姐":"tỷ","请":"thỉnh","喂":"uy","些":"ta"};

/* Màn giảng ngắn đầu mỗi bài: làm được gì sau bài, rồi 3 ý chính có so sánh với tiếng Việt. tones:1 = vẽ 4 đường thanh. */
window.INTRO = {
 p1:{can:'Nghe và đọc được 4 thanh: mā má mǎ mà',c:[
  ['Cùng âm, khác thanh là khác nghĩa','mā là mẹ, má là tê, mǎ là ngựa, mà là mắng. Tin vui: người Việt đã quen 6 thanh, nên 4 thanh tiếng Trung học rất nhanh.'],
  ['So với tiếng Việt','Thanh 1 (ā): ngang nhưng CAO hơn thanh không dấu. Thanh 2 (á): đi lên như dấu sắc. Thanh 3 (ǎ): xuống thấp rồi lên, gần dấu hỏi. Thanh 4 (à): rơi mạnh từ cao xuống, như khi quát "Đi!".',1],
  ['Bẫy hay gặp','Thanh 4 không giống dấu huyền: dấu huyền thấp và đều, còn thanh 4 bắt đầu rất cao rồi rơi dứt khoát. Trong bài này bạn chủ yếu NGHE và chọn thanh.']]},
 p2:{can:'Phân biệt âm bật hơi p, t với b, d',c:[
  ['Bật hơi là gì?','Để tờ giấy trước miệng: đọc pà thì giấy bay (bật hơi), đọc bà thì giấy gần như đứng yên.'],
  ['Bẫy cho người Việt','b tiếng Trung không rung như "b" tiếng Việt, nghe gần "p" nhẹ. d nghe gần "t" tiếng Việt, còn t tiếng Trung bật hơi mạnh như "th".'],
  ['f, l, n','f như "ph", l và n như tiếng Việt. Đừng lẫn n và l: nǐ (bạn) khác lǐ (trong).']]},
 p3:{can:'Đọc đúng g k h và ba âm j q x',c:[
  ['g k h','g gần "c" tiếng Việt, k bật hơi như "kh" nhưng không cọ xát, h phát ra sâu trong họng, gần "kh".'],
  ['j q x: ba âm "dẹt"','Đầu lưỡi tì sau răng cửa dưới, mặt lưỡi áp vòm: j gần "ch" nhẹ, q như j nhưng bật hơi, x gần "x" nhưng dẹt môi như đang cười.'],
  ['Chữ u sau j q x','Thật ra là ü: qù đọc tròn môi kiểu "chuy", không phải "cu".']]},
 p4:{can:'Phân biệt zh ch sh với z c s',c:[
  ['Uốn lưỡi','zh ch sh r: cong đầu lưỡi lên chạm vòm phía sau lợi. Người miền Nam có lợi thế: zh gần "tr", sh gần "s" miền Nam.'],
  ['Lưỡi thẳng','z c s: đầu lưỡi thẳng chạm sau răng cửa. z như "ch" rất nhẹ có tiếng xì, c như z nhưng bật hơi "ts", s như "x" tiếng Việt.'],
  ['Chữ i đặc biệt','Sau zh ch sh r z c s, chữ i đọc gần "ư": shì ≈ "sư", sì ≈ "xư".']]},
 p5:{can:'Đọc các vần ai ei ao ou, an ang, ü',c:[
  ['Nhiều vần giống tiếng Việt','ai, ao, an gần như tiếng Việt. ei đọc "ây", ou đọc "âu", e đọc "ơ" hơi kéo về sau.'],
  ['-n và -ng','an dừng ở đầu lưỡi, ang mở ở cuống lưỡi. eng đọc gần "âng", ong đọc gần "ung".'],
  ['ü','Đọc "i" rồi giữ nguyên lưỡi, chu tròn môi: lǜ (xanh lá).']]},
 p6:{can:'Đọc 你好, 不是, 一个 đúng như người bản xứ',c:[
  ['Hai thanh 3 liền nhau','Thanh 3 đứng trước thanh 3 thì đọc thành thanh 2: 你好 viết nǐ hǎo nhưng đọc ní hǎo.'],
  ['不 bù','Đứng trước thanh 4 thì 不 thành thanh 2: 不是 bú shì, 不要 bú yào.'],
  ['一 yī','Trước thanh 4 đọc yí (一个 yí gè), trước thanh 1, 2, 3 đọc yì (一起 yì qǐ). Khi đếm số thì vẫn là yī.']]},
 h1:{can:'Chào, cảm ơn, xin lỗi và tạm biệt',c:[
  ['Mẹo Hán Việt','Nhiều từ đọc gần âm Hán Việt: 再见 = tái kiến (gặp lại), 没关系 = một quan hệ, tức "không liên quan gì", nghĩa là không sao.'],
  ['你好 = 你 + 好','Nghĩa đen là "bạn tốt". Với người lớn tuổi hoặc khách, nói 您好 nín hǎo cho lịch sự.'],
  ['Văn hoá','Người Trung Quốc ít nói 谢谢 với người thân vì nghe khách sáo. Với người lạ thì cứ dùng thoải mái.']]},
 h2:{can:'Hỏi tên và nói mình là người Việt Nam',c:[
  ['Câu hỏi giữ nguyên trật tự','Như tiếng Việt: 你叫什么名字？ = Bạn / tên là / gì? Từ để hỏi đứng đúng chỗ của câu trả lời.'],
  ['吗 biến câu thành câu hỏi','他是中国人。 Anh ấy là người Trung Quốc. Thêm 吗: 他是中国人吗？ = …phải không?'],
  ['Hán Việt','中国 Trung Quốc, 越南 Việt Nam, 名字 danh tự (tên), 人 nhân: 越南人 = người Việt Nam.']]},
 h3:{can:'Đếm từ 1 đến 99 và nói tuổi',c:[
  ['Số đếm gần Hán Việt','一 nhất, 二 nhị, 三 tam, 四 tứ, 五 ngũ, 六 lục, 七 thất, 八 bát, 九 cửu, 十 thập.'],
  ['Số lớn ghép như tiếng Việt','十一 = 11, 二十 = 20, 二十五 = 25, đúng kiểu "hai mươi lăm".'],
  ['Hỏi tuổi','你几岁？ dùng với trẻ em hoặc bạn bè. 岁 là tuế, như "tuổi tác".']]},
 h4:{can:'Kể nhà mình có mấy người',c:[
  ['口 để đếm người trong nhà','我家有四口人 = nhà tôi có bốn "miệng" người. 口 là khẩu, như "nhân khẩu".'],
  ['没有 = không có','有 là hữu (có). Phủ định của 有 luôn là 没有, không nói 不有.'],
  ['个 lượng từ chung','Đếm người, đồ vật cần lượng từ: 一个人 một người, giống "một cái", "một con".']]},
 h5:{can:'Hỏi hôm nay ngày mấy, thứ mấy',c:[
  ['Thứ = 星期 + số','星期一 thứ Hai … 星期六 thứ Bảy, Chủ Nhật là 星期天. Mẹo: số + 1 = thứ tiếng Việt.'],
  ['Ngày tháng đi từ lớn đến nhỏ','2026年12月11号: năm, rồi tháng, rồi ngày, ngược với tiếng Việt.'],
  ['Hán Việt','今天 kim thiên (hôm nay), 明天 minh thiên (ngày mai), 学校 học hiệu (trường học).']]},
 h6:{can:'Nói mình muốn ăn, uống gì',c:[
  ['想 = muốn','我想吃… tôi muốn ăn…, 我想喝… tôi muốn uống…. Thay món vào cuối là xong.'],
  ['Hán Việt quen thuộc','茶 trà, 菜 thái (món ăn), 水果 thủy quả (hoa quả), 饭馆 phạn quán (quán cơm).'],
  ['Ở quán','Chỉ vào món và nói 我想吃这个 (tôi muốn ăn món này).']]},
 h7:{can:'Hỏi giá và mua đồ',c:[
  ['这个多少钱？','Câu quan trọng nhất khi mua sắm: cái này bao nhiêu tiền? 多少 là đa thiểu, "nhiều ít".'],
  ['块 = đồng','三十块 = 30 đồng (tệ). Văn viết dùng 元, nói thường dùng 块.'],
  ['很 và 太','很漂亮 rất đẹp. 太…了 là "quá…": 太漂亮了！ đẹp quá!']]},
 h8:{can:'Hỏi giờ và kể lịch trong ngày',c:[
  ['Giờ = số + 点','三点 3 giờ, 五点十分 5 giờ 10. 点 điểm, 分 phân (phút).'],
  ['Thời gian đứng trước việc làm','我下午五点回家: tôi / chiều 5 giờ / về nhà. Tiếng Việt thì "về nhà lúc 5 giờ".'],
  ['Buổi trong ngày','上午 thượng ngọ (sáng), 中午 trung ngọ (trưa), 下午 hạ ngọ (chiều).']]},
 h9:{can:'Hỏi ai đó sống và làm việc ở đâu',c:[
  ['在 + nơi chốn','在 là tại (ở). 我在医院工作: nơi chốn đặt TRƯỚC động từ, "tôi ở bệnh viện làm việc".'],
  ['哪儿 ở đâu','你住在哪儿？ bạn sống ở đâu? Trả lời bằng cách thay 哪儿 bằng địa điểm.'],
  ['Hán Việt','医院 y viện (bệnh viện), 医生 y sinh (bác sĩ), 北京 Bắc Kinh.']]},
 h10:{can:'Nói chuyện thời tiết',c:[
  ['怎么样 thế nào','Hỏi ý kiến về mọi thứ: 天气怎么样？ thời tiết thế nào? 你怎么样？ bạn thế nào?'],
  ['会 = sẽ, biết','明天会下雨 mai sẽ mưa. 我会说汉语 tôi biết nói tiếng Trung.'],
  ['了 cảm thán','太热了！ nóng quá rồi! 了 cuối câu nhấn sự thay đổi hoặc cảm xúc.']]},
 h11:{can:'Nói đi đâu bằng phương tiện gì',c:[
  ['坐 = ngồi, đi xe','坐出租车 đi taxi, 坐飞机 đi máy bay. Phương tiện đứng trước nơi đến: 我坐出租车去学校.'],
  ['怎么 bằng cách nào','你怎么去？ bạn đi bằng gì?'],
  ['Hán Việt','火车 hỏa xa (tàu hỏa), 飞机 phi cơ (máy bay), 出租车 xuất tô xa (xe cho thuê).']]},
 h12:{can:'Làm quen và nói mình đang học tiếng Trung',c:[
  ['在 + động từ = đang','我在学习汉语 tôi đang học tiếng Trung.'],
  ['Hán Việt cực dễ','学习 học tập, 老师 lão sư (thầy cô), 学生 học sinh, 汉语 Hán ngữ, 高兴 cao hứng (vui).'],
  ['Câu làm quen','认识你很高兴 = quen bạn rất vui. Nói khi gặp người mới.']]},
 h13:{can:'Nói mình thích gì, đang làm gì',c:[
  ['喜欢 + việc','我喜欢看电影 tôi thích xem phim. 喜欢 là hỉ hoan, như "hân hoan".'],
  ['电 = điện','电影 điện ảnh (phim), 电视 điện thị (tivi), 电脑 điện não (máy tính, "bộ não điện").'],
  ['Đang làm gì?','你在做什么？ bạn đang làm gì? Câu hỏi hằng ngày khi gọi điện.']]},
 h14:{can:'Nói đồ của ai, nằm ở đâu',c:[
  ['的 = của','我的书 sách của tôi: người sở hữu đứng trước, ngược tiếng Việt. Người thân thì bỏ 的: 我妈妈.'],
  ['Chỗ + 上 / 下','书在桌子上 sách ở trên bàn: 上 trên, 下 dưới đứng sau đồ vật.'],
  ['都 đều','我们都是学生 chúng tôi đều là học sinh. 都 đứng trước động từ.']]},
 h15:{can:'Nghe điện thoại và mời ai đó',c:[
  ['喂 khi nghe máy','喂 = a lô, thường đọc thanh 2 (wéi) khi nghe điện thoại.'],
  ['请 mời','请喝茶 mời uống trà, 请坐 mời ngồi. 请 là thỉnh, như "thỉnh cầu".'],
  ['Sắp xong HSK1!','Hết bài này bạn có khoảng 150 từ, đủ cho giao tiếp cơ bản và thi HSK1.']]}
};

/* Truyện "Minh sang Thâm Quyến đi làm": mỗi bài HSK1 là một tập. Minh (người Việt), sếp Vương (王经理), Lan Lan (đồng nghiệp). [người nói, chữ Hán, pinyin, nghĩa] */
window.DIALOG = {
 h1:{t:'Tập 1 · Ngày đầu ở công ty',l:[['Sếp Vương','你们好！','Nǐmen hǎo!','Chào các bạn!'],['Minh','您好！','Nín hǎo!','Chào sếp ạ!'],['Minh','对不起！','Duìbuqǐ!','Xin lỗi! (Minh va vào Lan Lan)'],['Lan Lan','没关系。','Méi guānxi.','Không sao.'],['Minh','谢谢你！','Xièxie nǐ!','Cảm ơn bạn!'],['Lan Lan','不客气。','Bú kèqi.','Không có gì.']],q:'Minh va vào Lan Lan và nói 对不起. Lan Lan đáp thế nào?',a:['没关系: không sao','不客气: không có gì','再见: tạm biệt'],n:'Tập sau: sếp giới thiệu Minh với cả phòng.'},
 h2:{t:'Tập 2 · Giới thiệu với cả phòng',l:[['Sếp Vương','你叫什么名字？','Nǐ jiào shénme míngzi?','Cậu tên là gì?'],['Minh','我叫阮明。我是越南人。','Wǒ jiào Ruǎn Míng. Wǒ shì Yuènán rén.','Em tên Nguyễn Minh. Em là người Việt Nam.'],['Sếp Vương','她叫兰兰，她是中国人。','Tā jiào Lánlan, tā shì Zhōngguó rén.','Cô ấy là Lan Lan, người Trung Quốc.'],['Lan Lan','你好，小明！','Nǐ hǎo, Xiǎo Míng!','Chào Tiểu Minh!']],q:'Lan Lan là người nước nào?',a:['Trung Quốc','Việt Nam','Không nói'],n:'Tập sau: điền hồ sơ nhân viên.'},
 h3:{t:'Tập 3 · Điền hồ sơ',l:[['Lan Lan','你几岁？','Nǐ jǐ suì?','Bạn bao nhiêu tuổi?'],['Minh','我二十五岁。你呢？','Wǒ èrshíwǔ suì. Nǐ ne?','Mình 25. Còn bạn?'],['Lan Lan','我二十二岁。','Wǒ èrshí\'èr suì.','Mình 22.'],['Sếp Vương','小明，你是十号。','Xiǎo Míng, nǐ shì shí hào.','Minh, cậu là nhân viên số 10.']],q:'Minh là nhân viên số mấy?',a:['Số 10','Số 25','Số 22'],n:'Tập sau: bữa trưa đầu tiên.'},
 h4:{t:'Tập 4 · Bữa trưa đầu tiên',l:[['Lan Lan','你家有几口人？','Nǐ jiā yǒu jǐ kǒu rén?','Nhà bạn có mấy người?'],['Minh','四口人：爸爸、妈妈、哥哥和我。','Sì kǒu rén: bàba, māma, gēge hé wǒ.','Bốn người: bố, mẹ, anh trai và mình.'],['Lan Lan','他们在越南吗？','Tāmen zài Yuènán ma?','Họ ở Việt Nam à?'],['Minh','在。我很想他们。','Zài. Wǒ hěn xiǎng tāmen.','Ừ. Mình nhớ họ lắm.']],q:'Gia đình Minh đang ở đâu?',a:['Việt Nam','Thâm Quyến','Bắc Kinh'],n:'Tập sau: sếp giao lịch làm việc.'},
 h5:{t:'Tập 5 · Lịch làm việc',l:[['Sếp Vương','今天几号？','Jīntiān jǐ hào?','Hôm nay ngày mấy?'],['Minh','今天十二号，星期五。','Jīntiān shí\'èr hào, xīngqīwǔ.','Hôm nay ngày 12, thứ Sáu.'],['Sếp Vương','十五号星期一，你去北京。','Shíwǔ hào xīngqīyī, nǐ qù Běijīng.','Thứ Hai ngày 15, cậu đi Bắc Kinh.'],['Minh','好！','Hǎo!','Vâng!']],q:'Ngày nào Minh đi Bắc Kinh?',a:['Thứ Hai, ngày 15','Thứ Sáu, ngày 12','Chủ Nhật']},
 h6:{t:'Tập 6 · Căng tin công ty',l:[['Lan Lan','你想吃什么？','Nǐ xiǎng chī shénme?','Bạn muốn ăn gì?'],['Minh','我想吃米饭。','Wǒ xiǎng chī mǐfàn.','Mình muốn ăn cơm.'],['Lan Lan','喝茶吗？','Hē chá ma?','Uống trà không?'],['Minh','不，我想喝水。','Bù, wǒ xiǎng hē shuǐ.','Không, mình muốn uống nước.']],q:'Minh muốn uống gì?',a:['Nước','Trà','Không uống gì'],n:'Tập sau: Minh đi mua áo để đi làm.'},
 h7:{t:'Tập 7 · Mua áo đi làm',l:[['Minh','这个多少钱？','Zhège duōshao qián?','Cái này bao nhiêu tiền?'],['Người bán','三百块。','Sānbǎi kuài.','300 đồng.'],['Minh','太多了！','Tài duō le!','Đắt quá!'],['Người bán','那个一百块，也很漂亮。','Nàge yìbǎi kuài, yě hěn piàoliang.','Cái kia 100 đồng, cũng đẹp lắm.'],['Minh','好，我买那个。','Hǎo, wǒ mǎi nàge.','Được, tôi mua cái kia.']],q:'Minh mua cái áo giá bao nhiêu?',a:['100 đồng','300 đồng','30 đồng'],n:'Tập sau: suýt đi làm muộn!'},
 h8:{t:'Tập 8 · Suýt đi muộn',l:[['Lan Lan','现在几点？','Xiànzài jǐ diǎn?','Bây giờ mấy giờ?'],['Minh','八点五十！','Bā diǎn wǔshí!','8 giờ 50!'],['Lan Lan','九点上班，快！','Jiǔ diǎn shàngbān, kuài!','9 giờ vào làm, nhanh lên!'],['Minh','我们几点下班？','Wǒmen jǐ diǎn xiàbān?','Mấy giờ mình tan làm?'],['Lan Lan','下午六点。','Xiàwǔ liù diǎn.','6 giờ chiều.']],q:'Mấy giờ tan làm?',a:['6 giờ chiều','9 giờ sáng','8 giờ 50'],n:'Tập sau: sếp hỏi chuyện chỗ ở.'},
 h9:{t:'Tập 9 · Sống ở đâu?',l:[['Sếp Vương','你住在哪儿？','Nǐ zhù zài nǎr?','Cậu sống ở đâu?'],['Minh','我住在公司后面。','Wǒ zhù zài gōngsī hòumiàn.','Em sống ở phía sau công ty.'],['Sếp Vương','你以前在哪儿工作？','Nǐ yǐqián zài nǎr gōngzuò?','Trước đây cậu làm ở đâu?'],['Minh','我在越南的商店工作。','Wǒ zài Yuènán de shāngdiàn gōngzuò.','Em làm ở một cửa hàng ở Việt Nam.']],q:'Minh sống ở đâu?',a:['Sau công ty','Trong cửa hàng','Ở Bắc Kinh'],n:'Tập sau: trời đổ mưa.'},
 h10:{t:'Tập 10 · Trời đổ mưa',l:[['Minh','今天天气怎么样？','Jīntiān tiānqì zěnmeyàng?','Hôm nay thời tiết thế nào?'],['Lan Lan','下雨了，很冷。','Xià yǔ le, hěn lěng.','Mưa rồi, lạnh lắm.'],['Minh','明天会热吗？','Míngtiān huì rè ma?','Mai có nóng không?'],['Lan Lan','会，深圳很热！','Huì, Shēnzhèn hěn rè!','Có, Thâm Quyến nóng lắm!']],q:'Hôm nay trời thế nào?',a:['Mưa và lạnh','Nóng','Nắng đẹp'],n:'Tập sau: chuyến công tác Bắc Kinh.'},
 h11:{t:'Tập 11 · Đi công tác',l:[['Minh','我怎么去北京？坐飞机吗？','Wǒ zěnme qù Běijīng? Zuò fēijī ma?','Em đi Bắc Kinh bằng gì ạ? Máy bay ạ?'],['Sếp Vương','不，坐火车。','Bù, zuò huǒchē.','Không, đi tàu hỏa.'],['Minh','火车站在哪儿？','Huǒchēzhàn zài nǎr?','Ga tàu ở đâu ạ?'],['Sếp Vương','你坐出租车去。','Nǐ zuò chūzūchē qù.','Cậu đi taxi tới đó.']],q:'Minh đi Bắc Kinh bằng gì?',a:['Tàu hỏa','Máy bay','Taxi'],n:'Tập sau: gặp khách hàng ở Bắc Kinh.'},
 h12:{t:'Tập 12 · Gặp khách hàng',l:[['Khách hàng','认识你很高兴。','Rènshi nǐ hěn gāoxìng.','Rất vui được gặp anh.'],['Minh','认识您我也很高兴。','Rènshi nín wǒ yě hěn gāoxìng.','Tôi cũng rất vui được gặp ông.'],['Khách hàng','你的汉语很好！','Nǐ de Hànyǔ hěn hǎo!','Tiếng Trung của anh tốt quá!'],['Minh','谢谢，我在学习汉语。','Xièxie, wǒ zài xuéxí Hànyǔ.','Cảm ơn, tôi đang học tiếng Trung.']],q:'Khách hàng khen Minh điều gì?',a:['Tiếng Trung tốt','Áo đẹp','Đến đúng giờ'],n:'Tập sau: tan làm, Lan Lan rủ đi chơi.'},
 h13:{t:'Tập 13 · Tan làm',l:[['Lan Lan','喂，你在做什么？','Wéi, nǐ zài zuò shénme?','A lô, bạn đang làm gì đó?'],['Minh','我在看电视。','Wǒ zài kàn diànshì.','Mình đang xem tivi.'],['Lan Lan','你喜欢看电影吗？我们去看电影吧！','Nǐ xǐhuan kàn diànyǐng ma? Wǒmen qù kàn diànyǐng ba!','Bạn thích xem phim không? Đi xem phim đi!'],['Minh','好啊！','Hǎo a!','Được đó!']],q:'Lan Lan rủ Minh đi đâu?',a:['Xem phim','Ăn cơm','Đi Bắc Kinh'],n:'Tập sau: chiếc cốc của ai?'},
 h14:{t:'Tập 14 · Chiếc cốc của ai?',l:[['Minh','这是谁的杯子？','Zhè shì shéi de bēizi?','Đây là cốc của ai?'],['Lan Lan','是王经理的。','Shì Wáng jīnglǐ de.','Của sếp Vương đó.'],['Minh','我的书呢？','Wǒ de shū ne?','Còn sách của mình đâu?'],['Lan Lan','在桌子上。','Zài zhuōzi shang.','Ở trên bàn ấy.']],q:'Cái cốc là của ai?',a:['Sếp Vương','Minh','Lan Lan'],n:'Tập cuối: cuộc gọi bất ngờ từ sếp.'},
 h15:{t:'Tập 15 · Cuộc gọi từ sếp',l:[['Sếp Vương','喂，小明，你在哪儿？','Wéi, Xiǎo Míng, nǐ zài nǎr?','A lô, Minh, cậu đang ở đâu?'],['Minh','我在家。','Wǒ zài jiā.','Em đang ở nhà.'],['Sếp Vương','你工作很好。明天请来我家喝茶。','Nǐ gōngzuò hěn hǎo. Míngtiān qǐng lái wǒ jiā hē chá.','Cậu làm việc rất tốt. Mai mời cậu qua nhà tôi uống trà.'],['Minh','谢谢您！明天见！','Xièxie nín! Míngtiān jiàn!','Cảm ơn sếp! Mai gặp ạ!']],q:'Sếp Vương mời Minh làm gì?',a:['Qua nhà uống trà','Đi xem phim','Đi Bắc Kinh'],n:'Hết phần HSK1. Phần sau: Minh có được tăng lương không?'}
};

/* Ngữ pháp mỗi bài, bám theo điểm ngữ pháp của giáo trình HSK1. t tên, f công thức (ô cách nhau bằng " + "), e giải thích, x ví dụ [hz,py,vi],
   q bài tập [câu có ___ hoặc '' (chọn câu đúng), pinyin cả câu, nghĩa, [đáp án đúng, sai, sai] dạng 'hz|py']. */
window.GRAM = {
 h1:[{t:'们: chỉ số nhiều cho người',f:'我 / 你 / 他 + 们',e:'Thêm 们 sau đại từ để chỉ nhiều người, giống "chúng", "các" trong tiếng Việt.',x:[['我们','wǒmen','chúng tôi'],['你们好！','nǐmen hǎo','Chào các bạn!']],q:['___好！','nǐmen hǎo','Chào các bạn!',['你们|nǐmen','我们|wǒmen','他们|tāmen']]},
  {t:'不: không',f:'不 + từ',e:'不 đứng trước từ cần phủ định. Trước thanh 4 thì đọc thành bú.',x:[['不好','bù hǎo','không tốt'],['不客气','bú kèqi','đừng khách sáo']],q:['___客气。','bú kèqi','Đừng khách sáo.',['不|bù','是|shì','好|hǎo']]}],
 h2:[{t:'Câu chữ 是: A là B',f:'A + 是 + B',e:'是 nối hai danh từ, như "là". Phủ định: 不是.',x:[['我是越南人。','wǒ shì Yuènán rén','Tôi là người Việt Nam.'],['他不是老师。','tā bú shì lǎoshī','Anh ấy không phải thầy giáo.']],q:['我___越南人。','wǒ shì Yuènán rén','Tôi là người Việt Nam.',['是|shì','叫|jiào','吗|ma']]},
  {t:'Câu hỏi với 吗',f:'Câu kể + 吗？',e:'Muốn hỏi "có phải không", chỉ cần thêm 吗 vào cuối câu, trật tự giữ nguyên.',x:[['你是中国人吗？','nǐ shì Zhōngguó rén ma','Bạn là người Trung Quốc à?'],['她叫兰兰吗？','tā jiào Lánlan ma','Cô ấy tên Lan Lan à?']],q:['他是老师___？','tā shì lǎoshī ma','Anh ấy là thầy giáo à?',['吗|ma','什么|shénme','是|shì']]}],
 h3:[{t:'Nói tuổi không cần 是',f:'Người + số + 岁',e:'Tiếng Trung nói thẳng "tôi 25 tuổi", không chen 是 hay 个.',x:[['我二十五岁。','wǒ èrshíwǔ suì','Tôi 25 tuổi.'],['她八岁。','tā bā suì','Cô bé 8 tuổi.']],q:['','wǒ èrshí suì','Tôi 20 tuổi.',['我二十岁。|wǒ èrshí suì','我是二十。|wǒ shì èrshí','我二十个岁。|wǒ èrshí gè suì']]},
  {t:'几: hỏi số nhỏ',f:'几 + đơn vị',e:'几 hỏi số lượng dưới 10 hoặc ngày, tuổi: 几岁, 几号, 几口人.',x:[['你几岁？','nǐ jǐ suì','Bạn mấy tuổi?'],['今天几号？','jīntiān jǐ hào','Hôm nay ngày mấy?']],q:['你___岁？','nǐ jǐ suì','Bạn mấy tuổi?',['几|jǐ','什么|shénme','吗|ma']]}],
 h4:[{t:'有 và 没有',f:'Ai + 有 / 没有 + cái gì',e:'有 là có. Phủ định của 有 luôn là 没有, không bao giờ nói 不有.',x:[['我有哥哥。','wǒ yǒu gēge','Tôi có anh trai.'],['我没有女儿。','wǒ méiyǒu nǚ\'ér','Tôi không có con gái.']],q:['我___有儿子。','wǒ méiyǒu érzi','Tôi không có con trai.',['没|méi','不|bù','是|shì']]},
  {t:'Lượng từ: số + lượng từ + danh từ',f:'Số + 个 / 口 + danh từ',e:'Giữa số và danh từ phải có lượng từ, như "một CÁI bàn". 个 dùng chung, 口 chỉ dùng khi đếm người trong nhà.',x:[['一个人','yí gè rén','một người'],['四口人','sì kǒu rén','bốn người (trong nhà)']],q:['我有三___朋友。','wǒ yǒu sān gè péngyou','Tôi có ba người bạn.',['个|gè','口|kǒu','岁|suì']]}],
 h5:[{t:'Ngày tháng: từ lớn đến nhỏ',f:'年 + 月 + 号 + 星期',e:'Ngược với tiếng Việt: năm trước, rồi tháng, rồi ngày, cuối cùng là thứ.',x:[['十二月十一号','shí\'èr yuè shíyī hào','ngày 11 tháng 12'],['今天十二号，星期五。','jīntiān shí\'èr hào, xīngqīwǔ','Hôm nay ngày 12, thứ Sáu.']],q:['','jīntiān shí\'èr yuè shíwǔ hào','Hôm nay ngày 15 tháng 12.',['今天十二月十五号。|jīntiān shí\'èr yuè shíwǔ hào','今天十五号十二月。|jīntiān shíwǔ hào shí\'èr yuè','今天号十五月十二。|jīntiān hào shíwǔ yuè shí\'èr']]},
  {t:'Thời gian đứng trước động từ',f:'Ai + khi nào + làm gì',e:'Tiếng Việt hay để thời gian ở cuối ("tôi đi mai"), tiếng Trung đặt trước động từ.',x:[['我明天去学校。','wǒ míngtiān qù xuéxiào','Mai tôi đến trường.'],['他今天去北京。','tā jīntiān qù Běijīng','Hôm nay anh ấy đi Bắc Kinh.']],q:['','wǒ míngtiān qù Běijīng','Mai tôi đi Bắc Kinh.',['我明天去北京。|wǒ míngtiān qù Běijīng','我去北京明天。|wǒ qù Běijīng míngtiān','去北京我明天。|qù Běijīng wǒ míngtiān']]}],
 h6:[{t:'想 + động từ: muốn làm gì',f:'Ai + 想 + làm gì',e:'想 đứng trước động từ. Không muốn: 不想.',x:[['我想吃米饭。','wǒ xiǎng chī mǐfàn','Tôi muốn ăn cơm.'],['我不想喝茶。','wǒ bù xiǎng hē chá','Tôi không muốn uống trà.']],q:['我___喝水。','wǒ xiǎng hē shuǐ','Tôi muốn uống nước.',['想|xiǎng','是|shì','有|yǒu']]},
  {t:'Từ để hỏi đứng đúng chỗ câu trả lời',f:'你想吃 + 什么？',e:'Không đảo trật tự như tiếng Anh. Câu trả lời chỉ cần thay 什么 bằng món ăn.',x:[['你想吃什么？','nǐ xiǎng chī shénme','Bạn muốn ăn gì?'],['我想吃苹果。','wǒ xiǎng chī píngguǒ','Tôi muốn ăn táo.']],q:['','nǐ xiǎng hē shénme','Bạn muốn uống gì?',['你想喝什么？|nǐ xiǎng hē shénme','什么你想喝？|shénme nǐ xiǎng hē','你什么想喝？|nǐ shénme xiǎng hē']]}],
 h7:[{t:'Tính từ không đi với 是',f:'Ai/cái gì + 很 + tính từ',e:'Muốn nói "áo đẹp" thì dùng 很 (rất), không dùng 是. Sai hay gặp: 衣服是漂亮.',x:[['衣服很漂亮。','yīfu hěn piàoliang','Quần áo rất đẹp.'],['我很好。','wǒ hěn hǎo','Tôi khoẻ.']],q:['','yīfu hěn piàoliang','Quần áo rất đẹp.',['衣服很漂亮。|yīfu hěn piàoliang','衣服是漂亮。|yīfu shì piàoliang','衣服漂亮很。|yīfu piàoliang hěn']]},
  {t:'这 / 那 + 个: cái này, cái kia',f:'这 / 那 + 个 + (danh từ)',e:'这 là gần (này), 那 là xa (kia). Có thể bỏ danh từ: 这个 = cái này.',x:[['这个多少钱？','zhège duōshao qián','Cái này bao nhiêu tiền?'],['那个很漂亮。','nàge hěn piàoliang','Cái kia rất đẹp.']],q:['___个多少钱？','zhège duōshao qián','Cái này bao nhiêu tiền?',['这|zhè','那|nà','哪|nǎ']]}],
 h8:[{t:'Nói giờ: 点 và 分',f:'Số + 点 + số + 分',e:'点 là giờ, 分 là phút. Giờ đứng trước phút, giống tiếng Việt.',x:[['三点','sān diǎn','3 giờ'],['八点五十分','bā diǎn wǔshí fēn','8 giờ 50 phút']],q:['','jiǔ diǎn shí fēn','9 giờ 10 phút',['九点十分|jiǔ diǎn shí fēn','十分九点|shí fēn jiǔ diǎn','九分十点|jiǔ fēn shí diǎn']]},
  {t:'Giờ giấc cũng đứng trước động từ',f:'Ai + lúc nào + làm gì',e:'Giống bài ngày tháng: 我下午五点回家, nghĩa đen là "tôi chiều 5 giờ về nhà".',x:[['我下午五点回家。','wǒ xiàwǔ wǔ diǎn huí jiā','Tôi về nhà lúc 5 giờ chiều.'],['你几点睡觉？','nǐ jǐ diǎn shuìjiào','Mấy giờ bạn ngủ?']],q:['','wǒ xiàwǔ liù diǎn huí jiā','Tôi về nhà lúc 6 giờ chiều.',['我下午六点回家。|wǒ xiàwǔ liù diǎn huí jiā','我回家下午六点。|wǒ huí jiā xiàwǔ liù diǎn','我下午回家六点。|wǒ xiàwǔ huí jiā liù diǎn']]}],
 h9:[{t:'在 + nơi chốn + động từ',f:'Ai + 在 + ở đâu + làm gì',e:'Nơi chốn đứng TRƯỚC động từ: "tôi ở bệnh viện làm việc".',x:[['我在医院工作。','wǒ zài yīyuàn gōngzuò','Tôi làm việc ở bệnh viện.'],['他在学校学习。','tā zài xuéxiào xuéxí','Anh ấy học ở trường.']],q:['','yīshēng zài yīyuàn gōngzuò','Bác sĩ làm việc ở bệnh viện.',['医生在医院工作。|yīshēng zài yīyuàn gōngzuò','医生工作在医院。|yīshēng gōngzuò zài yīyuàn','医生医院在工作。|yīshēng yīyuàn zài gōngzuò']]},
  {t:'在 một mình: đang ở đâu',f:'Ai + 在 + nơi chốn',e:'在 cũng là động từ "ở". Hỏi: 你在哪儿？ Trả lời: 我在家.',x:[['你在哪儿？','nǐ zài nǎr','Bạn đang ở đâu?'],['我在家。','wǒ zài jiā','Tôi ở nhà.']],q:['你___哪儿？','nǐ zài nǎr','Bạn ở đâu?',['在|zài','是|shì','有|yǒu']]}],
 h10:[{t:'会: sẽ (dự đoán)',f:'Ai/cái gì + 会 + động từ',e:'会 đứng trước động từ để nói chuyện có khả năng xảy ra: mai sẽ mưa.',x:[['明天会下雨。','míngtiān huì xià yǔ','Mai sẽ mưa.'],['他会来吗？','tā huì lái ma','Anh ấy sẽ đến chứ?']],q:['明天___下雨吗？','míngtiān huì xià yǔ ma','Mai có mưa không?',['会|huì','是|shì','在|zài']]},
  {t:'太…了: quá…',f:'太 + tính từ + 了',e:'Khen hay than đều dùng được: 太好了 tốt quá, 太热了 nóng quá. Nhớ có 了 ở cuối.',x:[['太热了！','tài rè le','Nóng quá!'],['太好了！','tài hǎo le','Tốt quá!']],q:['今天太冷___！','jīntiān tài lěng le','Hôm nay lạnh quá!',['了|le','吗|ma','呢|ne']]}],
 h11:[{t:'坐 + phương tiện + 去 + nơi đến',f:'Ai + 坐 + xe gì + 去 + đâu',e:'Phương tiện đứng trước nơi đến: "tôi ngồi taxi đi trường".',x:[['我坐出租车去学校。','wǒ zuò chūzūchē qù xuéxiào','Tôi đi taxi đến trường.'],['他坐飞机去北京。','tā zuò fēijī qù Běijīng','Anh ấy bay đi Bắc Kinh.']],q:['','wǒ zuò huǒchē qù Běijīng','Tôi đi tàu hoả đến Bắc Kinh.',['我坐火车去北京。|wǒ zuò huǒchē qù Běijīng','我坐去北京火车。|wǒ zuò qù Běijīng huǒchē','我火车坐去北京。|wǒ huǒchē zuò qù Běijīng']]},
  {t:'能: có thể',f:'Ai + 能 + động từ',e:'能 là có điều kiện để làm. Không thể: 不能.',x:[['你能来吗？','nǐ néng lái ma','Bạn đến được không?'],['我今天不能去。','wǒ jīntiān bù néng qù','Hôm nay tôi không đi được.']],q:['你___来吗？','nǐ néng lái ma','Bạn đến được không?',['能|néng','是|shì','在|zài']]}],
 h12:[{t:'在 + động từ: đang làm',f:'Ai + 在 + động từ',e:'Đặt 在 ngay trước động từ để nói việc đang diễn ra.',x:[['我在学习汉语。','wǒ zài xuéxí Hànyǔ','Tôi đang học tiếng Trung.'],['她在打电话。','tā zài dǎ diànhuà','Cô ấy đang gọi điện.']],q:['我___学习汉语。','wǒ zài xuéxí Hànyǔ','Tôi đang học tiếng Trung.',['在|zài','是|shì','有|yǒu']]},
  {t:'会: biết làm (kỹ năng)',f:'Ai + 会 + kỹ năng',e:'会 còn có nghĩa là biết làm một việc nhờ học: biết nói, biết viết, biết lái xe.',x:[['我会说汉语。','wǒ huì shuō Hànyǔ','Tôi biết nói tiếng Trung.'],['你会写汉字吗？','nǐ huì xiě Hànzì ma','Bạn biết viết chữ Hán không?']],q:['你___说汉语吗？','nǐ huì shuō Hànyǔ ma','Bạn biết nói tiếng Trung không?',['会|huì','是|shì','有|yǒu']]}],
 h13:[{t:'喜欢 + việc / thứ',f:'Ai + 喜欢 + làm gì / cái gì',e:'喜欢 đi được với cả động từ và danh từ: thích xem phim, thích mèo.',x:[['我喜欢看电影。','wǒ xǐhuan kàn diànyǐng','Tôi thích xem phim.'],['她喜欢猫。','tā xǐhuan māo','Cô ấy thích mèo.']],q:['我___看电视。','wǒ xǐhuan kàn diànshì','Tôi thích xem tivi.',['喜欢|xǐhuan','是|shì','很|hěn']]},
  {t:'Hỏi đang làm gì',f:'你在 + 做 + 什么？',e:'Ghép 在 (đang) với 什么 (gì), từ để hỏi vẫn nằm ở cuối, đúng chỗ câu trả lời.',x:[['你在做什么？','nǐ zài zuò shénme','Bạn đang làm gì?'],['我在看电视。','wǒ zài kàn diànshì','Tôi đang xem tivi.']],q:['','nǐ zài zuò shénme','Bạn đang làm gì?',['你在做什么？|nǐ zài zuò shénme','你什么在做？|nǐ shénme zài zuò','什么你在做？|shénme nǐ zài zuò']]}],
 h14:[{t:'的: của',f:'Người sở hữu + 的 + đồ vật',e:'Ngược tiếng Việt: "tôi 的 sách" = sách của tôi. Với người thân thì bỏ 的: 我妈妈.',x:[['我的书','wǒ de shū','sách của tôi'],['这是谁的杯子？','zhè shì shéi de bēizi','Đây là cốc của ai?']],q:['这是我___书。','zhè shì wǒ de shū','Đây là sách của tôi.',['的|de','是|shì','在|zài']]},
  {t:'Vị trí: 在 + đồ vật + 上 / 下',f:'Cái gì + 在 + đồ vật + 上 / 下',e:'上 (trên), 下 (dưới) đứng SAU đồ vật: "ở bàn trên" = ở trên bàn.',x:[['书在桌子上。','shū zài zhuōzi shang','Sách ở trên bàn.'],['猫在椅子下。','māo zài yǐzi xià','Mèo ở dưới ghế.']],q:['','māo zài yǐzi xià','Con mèo ở dưới ghế.',['猫在椅子下。|māo zài yǐzi xià','猫在下椅子。|māo zài xià yǐzi','在椅子下猫。|zài yǐzi xià māo']]}],
 h15:[{t:'请: mời, xin hãy',f:'请 + động từ',e:'Đặt 请 trước động từ cho lịch sự: 请坐 mời ngồi, 请喝茶 mời uống trà.',x:[['请坐。','qǐng zuò','Mời ngồi.'],['请喝茶。','qǐng hē chá','Mời uống trà.']],q:['___喝茶。','qǐng hē chá','Mời uống trà.',['请|qǐng','是|shì','会|huì']]},
  {t:'不 và 没: hai chữ "không"',f:'不 + ý muốn, thói quen · 没 + việc đã không xảy ra',e:'不: không muốn, không làm (nói chung, tương lai). 没: đã không làm, chưa làm. 有 thì luôn đi với 没.',x:[['我不喝茶。','wǒ bù hē chá','Tôi không uống trà (thói quen).'],['我昨天没去学校。','wǒ zuótiān méi qù xuéxiào','Hôm qua tôi không đi học.']],q:['我昨天___去学校。','wǒ zuótiān méi qù xuéxiào','Hôm qua tôi không đi học.',['没|méi','不|bù','是|shì']]}]
};

/* Tập viết: [chữ, pinyin, nghĩa, mẹo nhớ theo bộ thủ, quy tắc viết]. Nét vẽ từ hw/chars.json, thư viện hw/hanzi-writer.min.js. */
window.WRITE = {
 p1:[['八','bā','tám','Hai nét tách sang hai bên, như số 8 được chia đôi.','Trái trước phải sau: nét phẩy trước, nét mác sau.']],
 p2:[['大','dà','to, lớn','Một người 人 dang rộng hai tay 一: to lớn.','Ngang trước, rồi phẩy, mác cuối cùng.']],
 p3:[['七','qī','bảy','Một nét ngang bị một nét móc cắt qua.','Ngang trước, nét móc sau.']],
 p4:[['四','sì','bốn','Một khung vuông có hai nét bên trong.','Ngoài trước trong sau, nét đáy đóng khung viết cuối cùng.']],
 p5:[['门','mén','cửa','Hình cánh cửa nhìn từ phía trước.','Chấm trước, sổ trái, rồi nét gập móc bên phải.']],
 p6:[['不','bù','không','Nét ngang là mặt đất, mầm cây bên dưới chưa mọc lên được: không.','Ngang trước, rồi phẩy, sổ, chấm.']],
 h1:[['你','nǐ','bạn','亻 (bộ nhân đứng: người) + 尔: người đứng trước mặt mình là "bạn".','Trái trước phải sau: viết 亻 trước.'],['好','hǎo','tốt','女 (nữ: con gái) + 子 (tử: con trai): có đủ trai gái là điều tốt.','Trái trước phải sau: 女 trước, 子 sau.']],
 h2:[['人','rén','người','Hình một người đang bước, hai chân dang ra.','Phẩy trước, mác sau.'],['中','zhōng','giữa','Một nét sổ xuyên qua chính giữa cái khung 口.','Viết khung 口 trước, nét sổ xuyên qua viết sau cùng.']],
 h3:[['三','sān','ba','Ba nét ngang, nét dưới cùng dài nhất.','Trên trước dưới sau.'],['十','shí','mười','Một ngang, một sổ, giống dấu cộng.','Ngang trước sổ sau.']],
 h4:[['口','kǒu','miệng','Hình cái miệng đang mở. Là bộ khẩu, gặp trong 吃, 喝, 吗.','Sổ trái, rồi ngang gập, nét đáy đóng lại sau cùng.'],['家','jiā','nhà','宀 (mái nhà) + 豕 (con lợn): thời xưa nhà nào cũng nuôi lợn dưới mái.','Trên trước dưới sau: mái 宀 trước.']],
 h5:[['月','yuè','tháng, mặt trăng','Hình vầng trăng khuyết.','Phẩy trước, rồi nét gập móc, hai nét ngang bên trong sau.'],['天','tiān','trời, ngày','Nét 一 trên đầu người 大: thứ ở trên cao là trời.','Hai ngang trước, rồi phẩy, mác.']],
 h6:[['吃','chī','ăn','口 (miệng) + 乞: việc gì dùng miệng thì có bộ 口.','Trái trước phải sau: 口 trước.'],['水','shuǐ','nước','Dòng nước ở giữa, bọt nước bắn ra hai bên.','Giữa trước, hai bên sau.']],
 h7:[['钱','qián','tiền','钅 (bộ kim: kim loại): tiền xưa đúc bằng kim loại.','Trái trước phải sau: 钅 trước.'],['太','tài','quá','大 (to) thêm một chấm: to hơn cả to là "quá".','Viết 大 trước, chấm cuối cùng.']],
 h8:[['上','shàng','trên','Nét đứng chỉ lên phía trên mặt đất.','Sổ trước, ngang ngắn, ngang dài cuối cùng.'],['下','xià','dưới','Nét đứng chỉ xuống phía dưới mặt đất.','Ngang trước, sổ sau, chấm cuối.']],
 h9:[['住','zhù','ở, sống','亻 (người) + 主 (chủ): người làm chủ một chỗ là sống ở đó.','Trái trước phải sau.'],['北','běi','phía bắc','Hai người quay lưng vào nhau. Nhà xưa quay lưng về hướng bắc.','Trái trước phải sau.']],
 h10:[['雨','yǔ','mưa','Những giọt mưa rơi bên dưới bầu trời.','Ngang trên cùng trước, rồi khung, các chấm bên trong viết sau.'],['冷','lěng','lạnh','冫 (bộ băng: hai giọt nước đá) + 令: có băng là lạnh.','Trái trước phải sau: 冫 trước.']],
 h11:[['车','chē','xe','Hình chiếc xe nhìn từ trên xuống: trục ở giữa, bánh hai bên.','Ngang trước, nét sổ dài viết cuối cùng.'],['坐','zuò','ngồi','Hai người 人人 ngồi trên mặt đất 土.','Hai chữ 人 trước, 土 sau.']],
 h12:[['学','xué','học','Đứa trẻ 子 ngồi dưới mái nhà để học.','Trên trước dưới sau.'],['字','zì','chữ','宀 (mái nhà) + 子 (đứa trẻ): trẻ học chữ trong nhà.','Trên trước dưới sau: mái 宀 trước.']],
 h13:[['电','diàn','điện','Hình tia chớp đánh xuyên qua đám mây.','Khung trước, nét sổ móc xuyên qua viết cuối cùng.'],['看','kàn','xem, nhìn','Bàn tay 手 đặt trên con mắt 目: che nắng để nhìn xa.','Trên trước dưới sau.']],
 h14:[['木','mù','cây, gỗ','Hình cái cây có thân, cành, rễ. 椅 (ghế) có bộ 木 vì làm bằng gỗ.','Ngang, sổ, rồi phẩy, chấm.'],['书','shū','sách','Hình cuốn sách được buộc dây lại.','Hai nét gập trước, sổ, chấm cuối cùng.']],
 h15:[['请','qǐng','mời','讠 (bộ ngôn: lời nói) + 青: lời nói lịch sự là lời mời.','Trái trước phải sau: 讠 trước.'],['爱','ài','yêu','爫 (bàn tay) + 冖 (che) + 友 (bạn): đưa tay che chở bạn là yêu.','Trên trước dưới sau.']]
};

window.LessonPlayer = (function(){
 const esc=v=>String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
 const pw=s=>{const [hz,py,vi]=String(s).split('|');const m=String(vi||'').match(/^(.*?)\s*\((.*)\)\s*$/);return{hz,py,vi,mean:m?m[1]:vi,note:m?m[2]:''}};
 const ps=s=>{const [t,py,vi]=String(s).split('|');const tok=t.split('/');return{tok,hz:tok.join(''),py,vi}};
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const hv=hz=>{const r=[...String(hz)].map(c=>(window.HV||{})[c]);return r.every(Boolean)?r.join(' '):''};
 /* tone helpers on marked pinyin */
 const TM={a:'āáǎà',e:'ēéěè',i:'īíǐì',o:'ōóǒò',u:'ūúǔù',ü:'ǖǘǚǜ'};
 const findMark=syl=>{for(const [b,s] of Object.entries(TM)){const k=[...syl].findIndex(ch=>s.includes(ch));if(k>=0)return{k,b,t:s.indexOf(syl[k])+1}}return null};
 const setTone=(syl,t)=>{const m=findMark(syl);if(!m)return syl;const a=[...syl];a[m.k]=TM[m.b][t-1];return a.join('')};
 const toneOf=syl=>{const m=findMark(syl);return m?m.t:0};
 const TPATH={1:'M6 8H42',2:'M6 26L42 6',3:'M6 16Q18 34 30 28T42 8',4:'M6 6L42 30'};
 const toneSvg=(t,w)=>'<svg viewBox="0 0 48 36" width="'+(w||48)+'" aria-hidden="true"><path d="M2 4H46M2 32H46" stroke="var(--line)" stroke-width="1.5"/><path d="'+TPATH[t]+'" stroke="var(--red)" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
 const TONE_VI=['','thanh 1 · ngang cao','thanh 2 · đi lên','thanh 3 · xuống rồi lên','thanh 4 · rơi mạnh'];
 let el,ctx,unit,steps,pos,firstTry,graded,correct,wrongIds,ans,cur,combo=0,best=0;
 const GOOD=['Đúng rồi!','Giỏi lắm!','Chuẩn!','Tuyệt vời!','Quá đỉnh!'],BAD=['Chưa đúng','Gần đúng rồi','Sai một chút'];
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const fx=k=>{try{ctx.sfx&&ctx.sfx(k)}catch(e){}};
 function distract(pool,w,field,n){const seen=new Set([w[field]]);return shuf(pool).filter(x=>!seen.has(x[field])&&seen.add(x[field])).slice(0,n)}
 function build(u,pool){
  const W=u.w.map(pw),Sn=(u.s||[]).map(ps),st=[];
  const isPy=u.kind==='py';
  if(window.INTRO&&INTRO[u.id])st.push({ty:'intro'});
  for(let i=0;i<W.length;i+=4){
   const ch=W.slice(i,i+4);ch.forEach(w=>st.push({ty:'learn',w}));
   const q=[];
   ch.forEach((w,j)=>{
    if(isPy){const syl=w.py.split(' ');q.push(syl.length===1&&toneOf(w.py)?{ty:'tone',w}:{ty:'hearpy',w});if(j%2===0)q.push({ty:'py',w})}
    else q.push({ty:['mean','listen','rev'][(i/4+j)%3],w});
   });
   if(!isPy&&ch.length>=3)st.push({ty:'match',ws:ch});
   st.push(...shuf(q));
  }
  ((window.WRITE||{})[u.id]||[]).forEach(c=>st.push({ty:'write',c}));
  ((window.GRAM||{})[u.id]||[]).forEach(g=>{st.push({ty:'gram',g});st.push({ty:'gq',g})});
  Sn.forEach(s=>st.push({ty:'arrange',s}));
  const D=window.DIALOG&&DIALOG[u.id];
  if(D){st.push({ty:'dialog',d:D});st.push({ty:'dq',d:D})}
  const sp=Sn.length?Sn.slice(0,2):shuf(W).slice(0,2).map(w=>({tok:[w.hz],hz:w.hz,py:w.py,vi:w.mean}));
  sp.forEach(s=>st.push({ty:'speak',s}));
  st.forEach((s,i)=>s.id=i);
  // pinyin lessons quiz inside the lesson itself, so the choices differ only by tone or by one sound
  unit.pool=isPy?W:(pool&&pool.length>=4?pool:W);
  return st;
 }
 function open(u,c){
  ctx=c;unit=Object.assign({},u);pos=0;graded=0;correct=0;combo=0;best=0;wrongIds=new Set();firstTry={};steps=build(u,(c.pool||[]).map(pw));
  el=document.getElementById('lp');el.hidden=false;document.body.style.overflow='hidden';show();
 }
 function close(){if(el){el.hidden=true;el.innerHTML=''}document.body.style.overflow='';if(window.Speech)Speech.stop();try{window.stopSay&&stopSay()}catch(e){}}
 const SPK=()=>window.Speech&&Speech.hasAny();
 function bar(){const p=Math.round(pos/steps.length*100);return '<div class="lp-top"><button class="lp-x" data-lp="quit" aria-label="Thoát bài"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="lp-bar" title="'+esc(unit.t)+'"><i style="width:'+Math.max(4,p)+'%"></i></div><span class="lp-combo">'+(combo>=3?combo+' liên tiếp':'')+'</span></div>'}
 function sayBtn(t,l){return ctx.tts?'<button class="say" data-say="'+esc(t)+'">'+(l||'Nghe')+'</button>':''}
 const big=t=>'<button class="lp-play" data-say="'+esc(t)+'" aria-label="Nghe lại"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>';
 const page=(b,foot)=>{el.innerHTML=bar()+'<div class="lp-body">'+b+'</div><div class="lp-foot" id="lpf">'+(foot||'')+'</div>'};
 function opts(list,cls){cur.opts=list;return '<div class="lp-opts">'+list.map((o,i)=>'<button class="lp-o'+(cls||'')+'" data-o="'+i+'">'+o.html+'</button>').join('')+'</div>'}
 function show(){
  if(pos>=steps.length)return finish();
  cur=steps[pos];ans=null;const w=cur.w,s=cur.s,pool=unit.pool;
  if(cur.ty==='intro'){
   const I=INTRO[unit.id];
   page('<div class="lp-intro">'+(ctx.bao?ctx.bao(''):'')+'<p class="lp-can"><span>Sau bài này bạn sẽ</span>'+esc(I.can)+'</p>'+I.c.map(c=>'<div class="lp-tip"><b>'+esc(c[0])+'</b><p>'+esc(c[1])+'</p>'+(c[2]?'<div class="lp-tones">'+[1,2,3,4].map(t=>'<span>'+toneSvg(t,64)+'<i>'+['mā','má','mǎ','mà'][t-1]+'</i></span>').join('')+'</div>':'')+'</div>').join('')+'</div>',
    '<button class="btn" data-lp="next">Bắt đầu học</button>');return;
  }
  if(cur.ty==='learn'){
   const isPy=unit.kind==='py',t=toneOf(w.py),h=hv(w.hz);
   const card=isPy
    ?'<div class="lp-card"><div class="lp-pyb">'+esc(w.py)+'</div>'+(w.py.split(' ').length===1&&t?'<div class="lp-tn">'+toneSvg(t,84)+'<span>'+TONE_VI[t]+'</span></div>':'')+'<div class="lp-small"><span class="hzf">'+esc(w.hz)+'</span> '+esc(w.mean)+'</div>'+(w.note&&!/^thanh \d/.test(w.note)?'<p class="lp-note">'+esc(w.note)+'</p>':'')+sayBtn(w.hz,'Nghe lại')+'</div>'
    :'<div class="lp-card"><div class="lp-hz">'+esc(w.hz)+'</div><div class="py">'+esc(w.py)+'</div><div class="lp-mean">'+esc(w.mean)+'</div>'+(h?'<div class="lp-hv">Hán Việt: <b>'+esc(h)+'</b></div>':'')+(w.note?'<p class="lp-note">'+esc(w.note)+'</p>':'')+sayBtn(w.hz,'Nghe lại')+'</div>';
   page('<p class="lp-k">'+(isPy?'Âm mới':'Từ mới')+'</p>'+card+'<p class="st">Nghe rồi đọc to theo 2–3 lần.</p>','<button class="btn" data-lp="next">Tiếp tục</button>');
   if(ctx.tts)ctx.say(w.hz);return;
  }
  if(cur.ty==='tone'){
   const t=toneOf(w.py);
   const o=shuf([1,2,3,4].map(k=>({html:toneSvg(k,56)+'<span>'+esc(setTone(w.py,k))+'</span>',ok:k===t})));
   page('<p class="lp-k">Nghe và chọn thanh đúng</p>'+big(w.hz)+opts(o,' tno'));cur.fb=esc(w.py)+' · '+TONE_VI[t]+' · '+esc(w.hz)+' '+esc(w.mean);
   ctx.say(w.hz);return;
  }
  if(cur.ty==='mean'||cur.ty==='rev'||cur.ty==='listen'||cur.ty==='py'||cur.ty==='hearpy'){
   const field=cur.ty==='mean'?'mean':(cur.ty==='py'||cur.ty==='hearpy')?'py':'hz';
   let o;
   const syl=w.py.split(' ');
   if(unit.kind==='py'&&field==='py'&&syl.length===2&&toneOf(syl[0])){
    // sandhi words: same syllables, only the first tone changes (ní hǎo vs nǐ hǎo)
    o=shuf([1,2,3,4].map(k=>{const v=setTone(syl[0],k)+' '+syl[1];return{html:esc(v),ok:v===w.py}}));
   }else o=shuf([w].concat(distract(pool,w,field,3))).map(x=>({html:esc(x[field])+(field==='hz'?'<i class="opy">'+esc(x.py)+'</i>':''),ok:x===w}));
   const ask=cur.ty==='mean'?'<p class="lp-k">Từ này nghĩa là gì?</p><div class="lp-hz">'+esc(w.hz)+'</div><div class="py">'+esc(w.py)+'</div>'+sayBtn(w.hz)
    :cur.ty==='rev'?'<p class="lp-k">Chọn chữ Hán đúng</p><div class="lp-q">'+esc(w.mean)+'</div>'
    :cur.ty==='listen'?'<p class="lp-k">Nghe và chọn từ đúng</p>'+big(w.hz)
    :cur.ty==='py'?'<p class="lp-k">Chữ này đọc thế nào?</p><div class="lp-hz">'+esc(w.hz)+'</div>'+sayBtn(w.hz)
    :'<p class="lp-k">Nghe và chọn pinyin đúng</p>'+big(w.hz);
   page(ask+opts(o,field==='hz'?' hzo':''));
   const h=hv(w.hz);cur.fb=esc(w.hz)+' · '+esc(w.py)+' · '+esc(w.mean)+(h&&unit.kind!=='py'?' · Hán Việt: '+esc(h):'');
   if(cur.ty==='listen'||cur.ty==='hearpy')ctx.say(w.hz);return;
  }
  if(cur.ty==='match'){
   cur.L=shuf(cur.ws.map((x,i)=>({i,t:x.hz,p:x.py})));cur.R=shuf(cur.ws.map((x,i)=>({i,t:x.mean})));cur.sel=null;cur.got=new Set();cur.miss=0;
   page('<p class="lp-k">Ghép cặp chữ với nghĩa</p><div class="lp-match"><div>'+cur.L.map((x,k)=>'<button class="lp-m hzf" data-ml="'+k+'">'+esc(x.t)+'<i>'+esc(x.p)+'</i></button>').join('')+'</div><div>'+cur.R.map((x,k)=>'<button class="lp-m" data-mr="'+k+'">'+esc(x.t)+'</button>').join('')+'</div></div>');
   return;
  }
  if(cur.ty==='arrange'){
   const ps=String(s.py||'').replace(/[.,!?。，！？]/g,'').trim().split(/\s+/);const okp=ps.length===s.tok.length;
   cur.pick=[];cur.done=false;cur.bank=shuf(s.tok.map((t,i)=>({t,i,p:okp?ps[i].toLowerCase():''})));
   page('<p class="lp-k">Xếp thành câu tiếng Trung</p><div class="lp-q">'+esc(s.vi)+'</div>'+sayBtn(s.hz,'Nghe câu')+'<div class="lp-line" id="lpl"></div><div class="lp-bank" id="lpb"></div>','<button class="btn" data-lp="check">Kiểm tra</button>');
   drawArr();return;
  }
  if(cur.ty==='dialog'){
   const D=cur.d,first=D.l[0][0];
   page('<p class="lp-k">'+esc(D.t||'Hội thoại')+'</p><p class="st" style="text-align:left;margin:-6px 0 12px">Truyện Minh sang Thâm Quyến đi làm. Nghe cả đoạn, bấm từng câu để nghe lại, đoán nghĩa trước khi bật nghĩa.</p><div class="lp-chat" id="lpc">'+
    D.l.map((x,k)=>'<button class="lp-say'+(x[0]===first?'':' r')+'" data-say="'+esc(x[1])+'"><small>'+esc(x[0])+'</small><span class="hzf">'+esc(x[1])+'</span><i>'+esc(x[2])+'</i><em>'+esc(x[3])+'</em></button>').join('')+'</div>'+
    '<div class="lp-dbtn"><button class="go" data-lp="all">Nghe cả đoạn</button><button class="go" data-lp="vi">Hiện nghĩa</button></div>','<button class="btn" data-lp="next">Trả lời câu hỏi</button>');
   playAll();return;
  }
  if(cur.ty==='dq'){
   const D=cur.d;const o=shuf(D.a.map((t,k)=>({html:esc(t),ok:k===0})));
   page('<p class="lp-k">'+esc(D.q)+'</p><div class="lp-chat mini">'+D.l.map(x=>'<span class="hzf">'+esc(x[0])+': '+esc(x[1])+'</span>').join('')+'</div>'+opts(o));
   cur.fb=esc(D.a[0])+(D.n?'<br><i>'+esc(D.n)+'</i>':'');return;
  }
  if(cur.ty==='gram'){
   const g=cur.g,chips=g.f.split(' + ').map(p=>'<span'+(/[一-鿿]/.test(p)?' class="z hzf"':'')+'>'+esc(p)+'</span>').join('<b>+</b>');
   page('<p class="lp-k">Ngữ pháp</p><div class="lp-gram"><h3>'+esc(g.t)+'</h3><div class="lp-f">'+chips+'</div><p>'+esc(g.e)+'</p><div class="lp-chat">'+
    g.x.map(x=>'<button class="lp-say" data-say="'+esc(x[0])+'"><span class="hzf">'+esc(x[0])+'</span><i>'+esc(x[1])+'</i><em>'+esc(x[2])+'</em></button>').join('')+'</div></div>',
    '<button class="btn" data-lp="next">Làm thử</button>');
   if(ctx.tts)ctx.say(g.x[0][0]);return;
  }
  if(cur.ty==='gq'){
   const g=cur.g,q=g.q,op=q[3].map(x=>x.split('|')),blank=q[0].includes('___');
   const full=blank?q[0].replace('___',op[0][0]):op[0][0];cur.sayAfter=full;
   const o=shuf(op.map((x,k)=>({html:'<span class="hzf">'+esc(x[0])+'</span><i class="opy">'+esc(x[1])+'</i>',ok:k===0})));
   page('<p class="lp-k">'+(blank?'Điền vào chỗ trống':'Chọn câu đúng ngữ pháp')+'</p><div class="lp-f mini">'+esc(g.f)+'</div>'+
    (blank?'<div class="lp-hz sm gq">'+esc(q[0]).replace('___','<u>?</u>')+'</div>':'')+'<div class="lp-q">'+esc(q[2])+'</div>'+opts(o,' hzo'+(blank?'':' sent')));
   cur.fb=esc(full)+' · '+esc(q[1])+' · '+esc(q[2]);return;
  }
  if(cur.ty==='write'){
   const [c,py,mean,tip,rule]=cur.c,h=hv(c);
   page('<p class="lp-k">Tập viết chữ</p><div class="lp-wr"><div class="lp-wbox" id="lpw"></div><p class="st" id="lpws">Đang tải nét chữ…</p>'+
    '<div class="lp-winfo"><b class="hzf">'+esc(c)+'</b><span class="py">'+esc(py)+'</span><span>'+esc(mean)+'</span>'+(h?'<span class="lp-hv">Hán Việt: <b>'+esc(h)+'</b></span>':'')+'</div>'+
    '<div class="lp-tip"><b>Mẹo nhớ</b><p>'+esc(tip)+'</p><p class="lp-rule">Quy tắc viết: '+esc(rule)+'</p></div></div>',
    '<button class="btn ghost half" data-lp="next">Bỏ qua</button><button class="btn half" data-lp="wanim">Xem lại nét</button>');
   startWrite(cur);if(ctx.tts)ctx.say(c);return;
  }
  if(cur.ty==='speak'){
   cur.heard='';cur.judged=false;
   page('<p class="lp-k">Đọc to câu này</p><div class="lp-hz sm">'+esc(s.hz)+'</div><div class="py">'+esc(s.py)+'</div><div class="st">'+esc(s.vi)+'</div>'+sayBtn(s.hz,'Nghe mẫu')+
    (SPK()?'<div style="margin-top:14px"><button class="btn" data-lp="mic" id="lpm">Bấm rồi đọc</button></div><div id="lph"></div>':'<p class="st">Không có micro trên trình duyệt này: đọc to 3 lần rồi tự chấm.</p>'),
    SPK()?'<button class="btn ghost" data-lp="self1">Bỏ qua mic, tự chấm</button>':'<button class="btn ghost" data-lp="self0">Chưa đọc được</button><button class="btn" data-lp="self1">Đọc được rồi</button>');
   if(ctx.tts)ctx.say(s.hz);return;
  }
 }
 /* tập viết: tải thư viện + nét chữ một lần, xem mẫu từng nét rồi tự vẽ theo */
 let HWP=null;
 function hwReady(){
  if(HWP)return HWP;
  const p=new Promise((res,rej)=>{if(window.HanziWriter)return res();const s=document.createElement('script');s.src='hw/hanzi-writer.min.js';s.onload=res;s.onerror=rej;document.head.appendChild(s)})
   .then(()=>fetch('hw/chars.json')).then(r=>{if(!r.ok)throw new Error('data');return r.json()});
  HWP=p;p.catch(()=>{HWP=null});return p;
 }
 const wst=t=>{const e=document.getElementById('lpws');if(e)e.textContent=t};
 function startWrite(my){
  hwReady().then(d=>{
   if(cur!==my)return;const box=document.getElementById('lpw');if(!box)return;box.innerHTML='';
   const size=Math.min(250,box.clientWidth||250),c=my.c[0];
   my.wr=HanziWriter.create(box,c,{width:size,height:size,padding:14,charDataLoader:(ch,ok,err)=>d[ch]?ok(d[ch]):err(new Error(ch)),
    showCharacter:false,showOutline:true,strokeColor:'#2b2b2b',radicalColor:'#d0392b',outlineColor:'#e8dfd4',drawingColor:'#1f6f5c',drawingWidth:20,highlightColor:'#e3a51c',
    strokeAnimationSpeed:1.1,delayBetweenStrokes:280});
   my.n=(d[c]&&d[c].strokes||[]).length;
   wAnim(my);
  }).catch(()=>{
   if(cur!==my)return;const box=document.getElementById('lpw');if(box)box.innerHTML='<span class="hzf">'+esc(my.c[0])+'</span>';
   wst('Không tải được nét chữ. Viết chữ này ra giấy 3 lần theo mẫu rồi tự chấm.');
   const f=document.getElementById('lpf');if(f)f.innerHTML='<button class="btn ghost" data-lp="self0">Chưa viết được</button><button class="btn" data-lp="self1">Viết được rồi</button>';
  });
 }
 function wAnim(my){
  if(!my.wr)return;try{my.wr.cancelQuiz()}catch(e){}
  wst('Xem thứ tự '+(my.n?my.n+' ':'')+'nét. Nét đỏ là bộ thủ.');
  my.wr.showCharacter();my.wr.animateCharacter({onComplete:()=>{if(cur!==my||my.judged)return;my.wr.hideCharacter();wQuiz(my)}});
 }
 function wQuiz(my){
  wst('Đến lượt bạn: vẽ từng nét theo đúng thứ tự. Sai 2 lần sẽ có gợi ý.');
  my.wr.quiz({showHintAfterMisses:2,highlightOnComplete:true,
   onComplete:s=>{if(cur!==my||my.judged)return;my.judged=true;const m=s.totalMistakes||0;
    wst(m?'Xong! Sai '+m+' lần.':'Xong! Không sai nét nào.');
    judge(m<=3,esc(my.c[0])+' · '+esc(my.c[1])+' · '+(my.n?my.n+' nét · ':'')+(m<=3?'Viết thêm 2 lần ra giấy để nhớ lâu.':'Xem lại thứ tự nét ở lần ôn sau.'));
    if(ctx.tts)ctx.say(my.c[0])}});
 }
 let seqTok=0;
 function playAll(){const D=cur.d,my=++seqTok;let k=0;const btns=()=>el.querySelectorAll('.lp-say');
  const next=()=>{if(my!==seqTok||!cur||cur.ty!=='dialog'||k>=D.l.length){btns().forEach(b=>b.classList.remove('on'));return}
   btns().forEach((b,i)=>b.classList.toggle('on',i===k));const t=D.l[k][1];k++;
   if(ctx.sayThen)ctx.sayThen(t,()=>setTimeout(next,350));else{ctx.say(t);setTimeout(next,2200)}};
  next()}
 function drawArr(){
  document.getElementById('lpl').innerHTML=cur.pick.map((p,k)=>'<button class="lp-t" data-pk="'+k+'">'+(p.p?'<i>'+esc(p.p)+'</i>':'')+esc(p.t)+'</button>').join('')||'<span class="st">Bấm các ô bên dưới theo đúng thứ tự</span>';
  document.getElementById('lpb').innerHTML=cur.bank.map((p,k)=>'<button class="lp-t" data-bk="'+k+'"'+(cur.pick.includes(p)?' disabled':'')+'>'+(p.p?'<i>'+esc(p.p)+'</i>':'')+esc(p.t)+'</button>').join('');
 }
 function judge(ok,msg){
  if(!(cur.id in firstTry)){firstTry[cur.id]=ok;graded++;if(ok)correct++}
  if(!ok&&!wrongIds.has(cur.id)&&cur.ty!=='dq'&&cur.ty!=='match'&&cur.ty!=='write'){wrongIds.add(cur.id);steps.push(Object.assign({},cur,{id:cur.id,again:true}))}
  if(ok){combo++;best=Math.max(best,combo)}else combo=0;
  fx(ok?'ok':'no');
  const cb=el.querySelector('.lp-combo');if(cb)cb.textContent=combo>=3?combo+' liên tiếp':'';
  const f=document.getElementById('lpf');
  f.className='lp-foot '+(ok?'good':'bad');
  f.innerHTML='<div class="lp-msg"><b>'+(ok?(combo>=3?combo+' câu đúng liên tiếp!':pick(GOOD)):pick(BAD))+'</b>'+(msg?'<span>'+msg+'</span>':'')+'</div><button class="btn'+(ok?' jade':'')+'" data-lp="next">Tiếp tục</button>';
 }
 function finish(){
  const acc=graded?Math.round(correct/graded*100):100;const stars=acc>=90?3:acc>=70?2:1;
  const words=unit.w.map(pw).map(w=>({hz:w.hz,py:w.py,vi:w.vi}));
  const xp=ctx.xp?ctx.xp(stars):0;
  el.innerHTML='<div class="lp-body lp-end">'+(ctx.bao?ctx.bao('happy'):'')+'<div class="lp-stars">'+'★'.repeat(stars)+'<span class="off">'+'★'.repeat(3-stars)+'</span></div><h2>'+(stars===3?'Hoàn hảo!':stars===2?'Làm tốt lắm!':'Xong bài rồi!')+'</h2><p>'+esc(unit.t)+'. '+(stars===3?'Bao tự hào về bạn.':stars===2?'Mai ôn lại vài từ sai là chắc.':'Học lại bài này một lần nữa để lấy thêm sao nhé.')+'</p>'+
   (window.INTRO&&INTRO[unit.id]?'<p class="lp-can"><span>Giờ bạn đã có thể</span>'+esc(INTRO[unit.id].can)+'</p>':'')+
   '<div class="lp-sum"><div><b>+'+xp+' XP</b>kinh nghiệm</div><div><b>'+acc+'%</b>đúng ngay lần đầu · chuỗi dài nhất '+best+'</div></div><div class="words">'+words.map(w=>'<div><b>'+esc(w.hz)+'</b><i>'+esc(w.py)+'</i><span>'+esc(w.vi)+'</span></div>').join('')+'</div></div><div class="lp-foot"><button class="btn gold wide" data-lp="done">Nhận '+xp+' XP</button></div>';
  ctx._res={id:unit.id,acc,stars,words};
  fx('done');try{ctx.cheer&&ctx.cheer()}catch(e){}
 }
 document.addEventListener('click',e=>{
  if(!el||el.hidden)return;
  const o=e.target.closest('[data-o]');
  if(o&&cur&&cur.opts&&ans==null){ans=+o.dataset.o;const ok=!!cur.opts[ans].ok;
   el.querySelectorAll('[data-o]').forEach((b,i)=>{b.disabled=true;if(cur.opts[i].ok)b.classList.add('ok');else if(i===ans)b.classList.add('no')});
   judge(ok,cur.fb||'');if(ctx.tts&&(cur.sayAfter||cur.w))ctx.say(cur.sayAfter||cur.w.hz);return}
  const ml=e.target.closest('[data-ml]'),mr=e.target.closest('[data-mr]');
  if((ml||mr)&&cur.ty==='match'){
   const side=ml?'L':'R',k=+(ml||mr).dataset[ml?'ml':'mr'],b=ml||mr;
   if(b.disabled)return;
   if(ml&&ctx.tts)ctx.say(cur.L[k].t);
   if(!cur.sel||cur.sel.side===side){el.querySelectorAll('.lp-m.sel').forEach(x=>x.classList.remove('sel'));b.classList.add('sel');cur.sel={side,k,b};return}
   const a=cur.sel;cur.sel=null;const li=side==='L'?k:a.k,ri=side==='R'?k:a.k;
   if(cur.L[li].i===cur.R[ri].i){[a.b,b].forEach(x=>{x.classList.remove('sel');x.classList.add('ok');x.disabled=true});cur.got.add(cur.L[li].i);fx('tap');
    if(cur.got.size===cur.ws.length)judge(cur.miss===0,cur.miss?'Sai '+cur.miss+' lần, các từ này sẽ quay lại ở phần ôn.':'Ghép đúng hết ngay lần đầu.')}
   else{cur.miss++;fx('no');[a.b,b].forEach(x=>{x.classList.remove('sel');x.classList.add('bad');setTimeout(()=>x.classList.remove('bad'),450)})}
   return}
  const bk=e.target.closest('[data-bk]');if(bk&&cur.ty==='arrange'){const p=cur.bank[+bk.dataset.bk];if(!cur.pick.includes(p)){cur.pick.push(p);drawArr()}return}
  const pk=e.target.closest('[data-pk]');if(pk&&cur.ty==='arrange'&&!cur.done){cur.pick.splice(+pk.dataset.pk,1);drawArr();return}
  const a=e.target.closest('[data-lp]');if(!a)return;const act=a.dataset.lp;
  if(act==='quit'){close();return}
  if(act==='next'){seqTok++;pos++;show();return}
  if(act==='all'){playAll();return}
  if(act==='wanim'&&cur.ty==='write'){wAnim(cur);return}
  if(act==='vi'){const c=document.getElementById('lpc');if(c){c.classList.toggle('vi');a.textContent=c.classList.contains('vi')?'Ẩn nghĩa':'Hiện nghĩa'}return}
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
