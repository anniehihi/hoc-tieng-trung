/* Khoá học tích hợp: dữ liệu bài + bộ chạy bài (giống app học: thẻ từ, trắc nghiệm, nghe chọn, xếp câu, luyện nói).
   Từ: "chữ|pinyin|nghĩa". Câu: "từ/từ/từ|pinyin|nghĩa". */
window.COURSE = [
 {id:'p1',kind:'py',t:'Bốn thanh điệu',w:['妈|mā|mẹ (thanh 1: cao, ngang)','麻|má|tê (thanh 2: lên như dấu sắc)','马|mǎ|ngựa (thanh 3: xuống rồi lên)','骂|mà|mắng (thanh 4: rơi mạnh)','八|bā|tám','拔|bá|nhổ','把|bǎ|cầm, nắm','爸|bà|bố']},
 {id:'p2',kind:'py',t:'Thanh mẫu b p m f d t n l',w:['爸|bà|bố (b không bật hơi)','怕|pà|sợ (p bật hơi mạnh)','米|mǐ|gạo','飞|fēi|bay','大|dà|to (d không bật hơi)','他|tā|anh ấy (t bật hơi)','你|nǐ|bạn','来|lái|đến']},
 {id:'p3',kind:'py',t:'Thanh mẫu g k h j q x',w:['哥|gē|anh trai','可|kě|có thể (k bật hơi)','喝|hē|uống','鸡|jī|gà (j gần "ch" nhẹ)','七|qī|bảy (q bật hơi)','西|xī|phía tây (x gần "x" mỏng)','家|jiā|nhà','去|qù|đi (q + ü)']},
 {id:'p4',kind:'py',t:'Âm uốn lưỡi zh ch sh r và z c s',w:['知|zhī|biết (uốn lưỡi)','吃|chī|ăn (uốn lưỡi, bật hơi)','是|shì|là (uốn lưỡi)','日|rì|ngày','字|zì|chữ (đầu lưỡi thẳng)','次|cì|lần (bật hơi)','四|sì|bốn','茶|chá|trà']},
 {id:'p5',kind:'py',t:'Vận mẫu',w:['爱|ài|yêu','北|běi|phía bắc','好|hǎo|tốt','口|kǒu|miệng','安|ān|yên ổn','门|mén|cửa','忙|máng|bận','冷|lěng|lạnh','中|zhōng|giữa','绿|lǜ|xanh lá (ü)']},
 {id:'p6',kind:'py',t:'Biến điệu khi nói',w:['你好|ní hǎo|xin chào (3+3 đọc thành 2+3)','很好|hén hǎo|rất tốt (3+3 → 2+3)','不是|bú shì|không phải (不 trước thanh 4 → bú)','不要|bú yào|không cần','一个|yí gè|một cái (一 trước thanh 4 → yí)','一起|yì qǐ|cùng nhau (一 trước thanh 3 → yì)']},
 {id:"h1",kind:'hsk',b:1,bt:"你好",t:"Chào hỏi",w:["你|nǐ|bạn","好|hǎo|tốt, khoẻ","您|nín|ngài (lịch sự)","你们|nǐmen|các bạn","对不起|duìbuqǐ|xin lỗi","没关系|méi guānxi|không sao"],s:["你/好|nǐ hǎo|Xin chào.","你们/好|nǐmen hǎo|Chào các bạn.","您/好|nín hǎo|Chào ngài."]},
 {id:"h2",kind:'hsk',b:2,bt:"谢谢你",t:"Cảm ơn và số đếm",w:["谢谢|xièxie|cảm ơn","不|bù|không","不客气|bú kèqi|đừng khách sáo","再见|zàijiàn|tạm biệt","一|yī|một","二|èr|hai","三|sān|ba","四|sì|bốn","五|wǔ|năm","六|liù|sáu","七|qī|bảy","八|bā|tám","九|jiǔ|chín","十|shí|mười"],s:["谢谢/你|xièxie nǐ|Cảm ơn bạn.","谢谢/你们|xièxie nǐmen|Cảm ơn các bạn.","不/客气|bú kèqi|Không có gì."]},
 {id:"h3",kind:'hsk',b:3,bt:"你叫什么名字",t:"Tên và quốc tịch",w:["我|wǒ|tôi","是|shì|là","叫|jiào|tên là, gọi","什么|shénme|cái gì","名字|míngzi|tên","人|rén|người","中国|Zhōngguó|Trung Quốc","越南|Yuènán|Việt Nam","老师|lǎoshī|thầy cô","学生|xuésheng|học sinh","吗|ma|không? (cuối câu hỏi)"],s:["你/叫/什么/名字|nǐ jiào shénme míngzi|Bạn tên là gì?","我/是/越南/人|wǒ shì Yuènán rén|Tôi là người Việt Nam.","你/是/老师/吗|nǐ shì lǎoshī ma|Bạn là giáo viên à?"]},
 {id:"h4",kind:'hsk',b:4,bt:"她是我的汉语老师",t:"Người này là ai",w:["他|tā|anh ấy","她|tā|cô ấy","谁|shéi|ai","的|de|của","汉语|Hànyǔ|tiếng Hán","哪|nǎ|nào","国|guó|nước","呢|ne|còn… thì sao?","同学|tóngxué|bạn học","朋友|péngyou|bạn bè"],s:["她/是/谁|tā shì shéi|Cô ấy là ai?","他/是/我/的/同学|tā shì wǒ de tóngxué|Anh ấy là bạn học của tôi.","你/是/哪/国/人|nǐ shì nǎ guó rén|Bạn là người nước nào?"]},
 {id:"h5",kind:'hsk',b:5,bt:"她女儿今年二十岁",t:"Gia đình và tuổi",w:["家|jiā|nhà, gia đình","有|yǒu|có","口|kǒu|(lượng từ cho người trong nhà)","女儿|nǚ'ér|con gái","几|jǐ|mấy","岁|suì|tuổi","了|le|rồi (trợ từ)","今年|jīnnián|năm nay","多|duō|nhiều; bao (多大: bao nhiêu tuổi)","大|dà|to, lớn"],s:["你/家/有/几/口/人|nǐ jiā yǒu jǐ kǒu rén|Nhà bạn có mấy người?","我/今年/二十五/岁|wǒ jīnnián èrshíwǔ suì|Năm nay tôi 25 tuổi.","你/女儿/多/大/了|nǐ nǚ'ér duō dà le|Con gái bạn bao nhiêu tuổi rồi?"]},
 {id:"h6",kind:'hsk',b:6,bt:"我会说汉语",t:"Biết làm gì",w:["会|huì|biết (làm)","说|shuō|nói","妈妈|māma|mẹ","菜|cài|món ăn, rau","很|hěn|rất","好吃|hǎochī|ngon","做|zuò|làm","写|xiě|viết","汉字|Hànzì|chữ Hán","字|zì|chữ","怎么|zěnme|thế nào, bằng cách nào","读|dú|đọc"],s:["我/会/说/汉语|wǒ huì shuō Hànyǔ|Tôi biết nói tiếng Trung.","中国/菜/很/好吃|Zhōngguó cài hěn hǎochī|Món Trung Quốc rất ngon.","你/的/名字/怎么/写|nǐ de míngzi zěnme xiě|Tên bạn viết thế nào?"]},
 {id:"h7",kind:'hsk',b:7,bt:"今天几号",t:"Ngày tháng",w:["请|qǐng|mời, xin","去|qù|đi","今天|jīntiān|hôm nay","号|hào|ngày (trong tháng)","月|yuè|tháng","星期|xīngqī|tuần, thứ","昨天|zuótiān|hôm qua","明天|míngtiān|ngày mai","学校|xuéxiào|trường học","看|kàn|xem, nhìn","书|shū|sách"],s:["今天/几/号|jīntiān jǐ hào|Hôm nay ngày mấy?","明天/星期/几|míngtiān xīngqī jǐ|Ngày mai thứ mấy?","我/明天/去/学校|wǒ míngtiān qù xuéxiào|Mai tôi đến trường."]},
 {id:"h8",kind:'hsk',b:8,bt:"我想喝茶",t:"Ăn uống và mua đồ",w:["想|xiǎng|muốn, nhớ","喝|hē|uống","茶|chá|trà","吃|chī|ăn","米饭|mǐfàn|cơm","下午|xiàwǔ|buổi chiều","商店|shāngdiàn|cửa hàng","买|mǎi|mua","个|gè|cái, người (lượng từ)","杯子|bēizi|cái cốc","这|zhè|này","那|nà|kia, đó","多少|duōshao|bao nhiêu","钱|qián|tiền","块|kuài|đồng (đơn vị tiền)"],s:["我/想/喝/茶|wǒ xiǎng hē chá|Tôi muốn uống trà.","这个/杯子/多少/钱|zhège bēizi duōshao qián|Cái cốc này bao nhiêu tiền?","我/下午/去/商店|wǒ xiàwǔ qù shāngdiàn|Chiều tôi đi cửa hàng."]},
 {id:"h9",kind:'hsk',b:9,bt:"你儿子在哪儿工作",t:"Nơi làm việc",w:["在|zài|ở","哪儿|nǎr|ở đâu","那儿|nàr|ở đó","工作|gōngzuò|làm việc; công việc","爸爸|bàba|bố","儿子|érzi|con trai","医院|yīyuàn|bệnh viện","医生|yīshēng|bác sĩ","小|xiǎo|nhỏ","猫|māo|mèo","狗|gǒu|chó","椅子|yǐzi|cái ghế","下面|xiàmiàn|bên dưới"],s:["你/在/哪儿/工作|nǐ zài nǎr gōngzuò|Bạn làm việc ở đâu?","我/爸爸/是/医生|wǒ bàba shì yīshēng|Bố tôi là bác sĩ.","小/猫/在/椅子/下面|xiǎo māo zài yǐzi xiàmiàn|Con mèo nhỏ ở dưới ghế."]},
 {id:"h10",kind:'hsk',b:10,bt:"我能坐这儿吗",t:"Đồ vật và vị trí",w:["能|néng|có thể","坐|zuò|ngồi; đi (xe)","这儿|zhèr|ở đây","桌子|zhuōzi|cái bàn","上|shàng|trên","电脑|diànnǎo|máy tính","和|hé|và","本|běn|quyển (lượng từ cho sách)","里|lǐ|bên trong","前面|qiánmiàn|phía trước","后面|hòumiàn|phía sau","没有|méiyǒu|không có"],s:["我/能/坐/这儿/吗|wǒ néng zuò zhèr ma|Tôi ngồi đây được không?","桌子/上/有/一/本/书|zhuōzi shang yǒu yì běn shū|Trên bàn có một quyển sách.","电脑/在/后面|diànnǎo zài hòumiàn|Máy tính ở phía sau."]},
 {id:"h11",kind:'hsk',b:11,bt:"现在几点",t:"Giờ giấc",w:["现在|xiànzài|bây giờ","点|diǎn|giờ","分|fēn|phút (khi nói giờ)","分钟|fēnzhōng|phút (khoảng thời gian)","中午|zhōngwǔ|buổi trưa","吃饭|chīfàn|ăn cơm","时候|shíhou|lúc, khi","回|huí|về","我们|wǒmen|chúng tôi","电影|diànyǐng|phim","住|zhù|sống, ở","北京|Běijīng|Bắc Kinh"],s:["现在/几/点|xiànzài jǐ diǎn|Bây giờ mấy giờ?","我/下午/五/点/回/家|wǒ xiàwǔ wǔ diǎn huí jiā|Tôi về nhà lúc 5 giờ chiều.","你/住/在/哪儿|nǐ zhù zài nǎr|Bạn sống ở đâu?"]},
 {id:"h12",kind:'hsk',b:12,bt:"明天天气怎么样",t:"Thời tiết",w:["天气|tiānqì|thời tiết","怎么样|zěnmeyàng|thế nào","太|tài|quá","热|rè|nóng","冷|lěng|lạnh","下雨|xià yǔ|mưa","来|lái|đến","小姐|xiǎojiě|cô, chị","爱|ài|yêu","些|xiē|một vài","水果|shuǐguǒ|hoa quả","水|shuǐ|nước"],s:["今天/天气/怎么样|jīntiān tiānqì zěnmeyàng|Hôm nay thời tiết thế nào?","明天/会/下雨/吗|míngtiān huì xiàyǔ ma|Mai có mưa không?","今天/太/热/了|jīntiān tài rè le|Hôm nay nóng quá."]},
 {id:"h13",kind:'hsk',b:13,bt:"他在学做中国菜呢",t:"Đang làm gì",w:["喂|wéi|a lô","也|yě|cũng","学习|xuéxí|học","上午|shàngwǔ|buổi sáng","睡觉|shuìjiào|ngủ","电视|diànshì|tivi","喜欢|xǐhuan|thích","打电话|dǎ diànhuà|gọi điện","吧|ba|nhé, đi (đề nghị)"],s:["你/在/做/什么/呢|nǐ zài zuò shénme ne|Bạn đang làm gì thế?","我/喜欢/看/电视|wǒ xǐhuan kàn diànshì|Tôi thích xem tivi.","她/在/打/电话|tā zài dǎ diànhuà|Cô ấy đang gọi điện."]},
 {id:"h14",kind:'hsk',b:14,bt:"她买了不少衣服",t:"Đi mua sắm",w:["东西|dōngxi|đồ vật","一点儿|yìdiǎnr|một chút","苹果|píngguǒ|quả táo","看见|kànjiàn|nhìn thấy","先生|xiānsheng|ông, anh","开|kāi|lái (xe), mở","车|chē|xe","回来|huílai|trở về","衣服|yīfu|quần áo","漂亮|piàoliang|đẹp","少|shǎo|ít","都|dōu|đều"],s:["我/买/了/一些/苹果|wǒ mǎi le yìxiē píngguǒ|Tôi đã mua ít táo.","衣服/很/漂亮|yīfu hěn piàoliang|Quần áo rất đẹp.","你/看见/他/了/吗|nǐ kànjiàn tā le ma|Bạn có thấy anh ấy không?"]},
 {id:"h15",kind:'hsk',b:15,bt:"我是坐飞机来的",t:"Đến bằng gì",w:["认识|rènshi|quen biết","年|nián|năm","大学|dàxué|đại học","饭馆|fànguǎn|quán ăn","出租车|chūzūchē|taxi","一起|yìqǐ|cùng nhau","高兴|gāoxìng|vui","听|tīng|nghe","飞机|fēijī|máy bay"],s:["认识/你/很/高兴|rènshi nǐ hěn gāoxìng|Rất vui được quen bạn.","我/是/坐/飞机/来/的|wǒ shì zuò fēijī lái de|Tôi đến bằng máy bay.","我们/一起/去/饭馆/吧|wǒmen yìqǐ qù fànguǎn ba|Chúng ta cùng đi quán ăn nhé."]}
];

/* Âm Hán Việt từng chữ: người Việt nhớ từ nhanh hơn nhiều khi thấy 再见 = tái kiến. */
window.HV = {"本":"bản","也":"dã","吧":"ba","妈":"ma","麻":"ma","马":"mã","骂":"mạ","八":"bát","拔":"bạt","把":"bả","爸":"ba","怕":"phạ","米":"mễ","飞":"phi","大":"đại","他":"tha","你":"nhĩ","来":"lai","哥":"ca","可":"khả","喝":"hát","鸡":"kê","七":"thất","西":"tây","家":"gia","去":"khứ","知":"tri","吃":"cật","是":"thị","日":"nhật","字":"tự","次":"thứ","四":"tứ","茶":"trà","爱":"ái","北":"bắc","好":"hảo","口":"khẩu","安":"an","门":"môn","忙":"mang","冷":"lãnh","中":"trung","绿":"lục","很":"ngận","不":"bất","要":"yếu","一":"nhất","个":"cá","起":"khởi","您":"nâm","们":"môn","谢":"tạ","客":"khách","气":"khí","对":"đối","没":"một","关":"quan","系":"hệ","再":"tái","见":"kiến","我":"ngã","叫":"khiếu","什":"thập","么":"ma","名":"danh","人":"nhân","国":"quốc","越":"việt","南":"nam","她":"tha","吗":"ma","呢":"ni","二":"nhị","三":"tam","五":"ngũ","六":"lục","九":"cửu","十":"thập","几":"kỷ","岁":"tuế","有":"hữu","儿":"nhi","子":"tử","女":"nữ","和":"hòa","今":"kim","天":"thiên","明":"minh","昨":"tạc","年":"niên","月":"nguyệt","号":"hiệu","星":"tinh","期":"kỳ","学":"học","校":"hiệu","看":"khán","想":"tưởng","饭":"phạn","菜":"thái","水":"thủy","果":"quả","苹":"bình","杯":"bôi","馆":"quán","买":"mãi","钱":"tiền","块":"khối","多":"đa","少":"thiểu","商":"thương","店":"điếm","这":"giá","那":"na","衣":"y","服":"phục","东":"đông","太":"thái","漂":"phiêu","亮":"lượng","现":"hiện","在":"tại","点":"điểm","分":"phân","钟":"chung","时":"thời","候":"hậu","上":"thượng","午":"ngọ","下":"hạ","回":"hồi","睡":"thụy","觉":"giác","工":"công","作":"tác","哪":"na","医":"y","院":"viện","生":"sinh","住":"trú","京":"kinh","里":"lý","前":"tiền","面":"diện","后":"hậu","怎":"chẩm","样":"dạng","热":"nhiệt","雨":"vũ","会":"hội","喜":"hỉ","欢":"hoan","了":"liễu","坐":"tọa","出":"xuất","租":"tô","车":"xa","机":"cơ","火":"hỏa","站":"trạm","能":"năng","开":"khai","朋":"bằng","友":"hữu","同":"đồng","老":"lão","师":"sư","习":"tập","汉":"hán","语":"ngữ","认":"nhận","识":"thức","高":"cao","兴":"hứng","写":"tả","读":"độc","说":"thuyết","电":"điện","影":"ảnh","视":"thị","脑":"não","打":"đả","话":"thoại","听":"thính","做":"tố","狗":"cẩu","猫":"miêu","小":"tiểu","桌":"trác","椅":"ỷ","书":"thư","谁":"thùy","的":"đích","都":"đô","先":"tiên","姐":"tỷ","请":"thỉnh","喂":"uy","些":"ta"};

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
 h1:{"can":"Chào, xin lỗi và đáp lại lời xin lỗi","c":[["你好 = 你 + 好","Nghĩa đen là \"bạn tốt\". Với sếp, khách hoặc người lớn tuổi, nói 您好 nín hǎo cho lịch sự."],["Nhớ biến điệu","你好 viết nǐ hǎo nhưng đọc ní hǎo, vì hai thanh 3 đi liền nhau (bạn đã học ở bài pinyin)."],["Mẹo Hán Việt","没关系 = một quan hệ, tức \"không liên quan gì\", nghĩa là không sao. 对不起 đọc Hán Việt là \"đối bất khởi\"."]]},
 h2:{"can":"Cảm ơn, tạm biệt và đếm từ 1 đến 99","c":[["Văn hoá","Người Trung Quốc ít nói 谢谢 với người thân vì nghe khách sáo. Với đồng nghiệp, người lạ thì cứ dùng thoải mái."],["Số đếm gần Hán Việt","一 nhất, 二 nhị, 三 tam, 四 tứ, 五 ngũ, 六 lục, 七 thất, 八 bát, 九 cửu, 十 thập. Ghép như tiếng Việt: 二十五 = hai mươi lăm."],["不 đổi thanh","不 bù đứng trước thanh 4 thì đọc thành bú: 不客气 bú kèqi, 不是 bú shì."]]},
 h3:{"can":"Hỏi tên và nói mình là người Việt Nam","c":[["Câu hỏi giữ nguyên trật tự","Như tiếng Việt: 你叫什么名字？ = Bạn / tên là / gì? Từ để hỏi đứng đúng chỗ của câu trả lời."],["吗 biến câu thành câu hỏi","你是老师。 Bạn là giáo viên. Thêm 吗: 你是老师吗？ = …phải không?"],["Hán Việt","中国 Trung Quốc, 越南 Việt Nam, 名字 danh tự (tên), 老师 lão sư (thầy cô), 学生 học sinh."]]},
 h4:{"can":"Hỏi ai đó là ai, là người nước nào","c":[["的 = của, ngược tiếng Việt","我的老师 = thầy của tôi: người sở hữu đứng TRƯỚC."],["呢: còn … thì sao?","我是越南人，你呢？ = Tôi là người Việt, còn bạn?"],["他 và 她","Đều đọc tā. 他 có bộ nhân 亻 là anh ấy, 她 có bộ nữ 女 là cô ấy."]]},
 h5:{"can":"Kể nhà mình có mấy người, hỏi tuổi","c":[["口 để đếm người trong nhà","我家有四口人 = nhà tôi có bốn \"miệng\" người. 口 là khẩu, như \"nhân khẩu\"."],["Hỏi tuổi","Trẻ em: 你几岁？ Người lớn: 你今年多大？ Trả lời 我二十五岁, không cần 是."],["Hán Việt","家 gia, 有 hữu (có), 岁 tuế (tuổi), 女儿 nữ nhi (con gái)."]]},
 h6:{"can":"Nói mình biết làm gì, khen món ăn","c":[["会 = biết làm","Dùng cho kỹ năng phải học mới có: 我会说汉语 tôi biết nói tiếng Trung."],["很 + tính từ","菜很好吃 món ăn rất ngon. Không nói 菜是好吃."],["Hán Việt","汉语 Hán ngữ, 汉字 Hán tự, 写 tả (viết), 读 độc (đọc)."]]},
 h7:{"can":"Hỏi hôm nay ngày mấy, thứ mấy","c":[["Thứ = 星期 + số","星期一 thứ Hai … 星期六 thứ Bảy, Chủ Nhật là 星期天. Mẹo: số + 1 = thứ tiếng Việt."],["Ngày tháng đi từ lớn đến nhỏ","2026年12月11号: năm, rồi tháng, rồi ngày, ngược với tiếng Việt."],["Hán Việt","今天 kim thiên (hôm nay), 明天 minh thiên (ngày mai), 学校 học hiệu (trường học)."]]},
 h8:{"can":"Gọi đồ uống và hỏi giá","c":[["想 = muốn","我想喝茶 tôi muốn uống trà. Thay món vào cuối là xong."],["这个多少钱？","Câu quan trọng nhất khi mua sắm. 多少 là đa thiểu, \"nhiều ít\"."],["块 = đồng","二十块 = 20 đồng (tệ). Văn viết dùng 元, nói thường dùng 块."]]},
 h9:{"can":"Hỏi ai đó làm việc ở đâu","c":[["在 + nơi chốn","我在医院工作: nơi chốn đặt TRƯỚC động từ, \"tôi ở bệnh viện làm việc\"."],["哪儿 ở đâu","你在哪儿？ bạn ở đâu? Trả lời bằng cách thay 哪儿 bằng địa điểm."],["Hán Việt","医院 y viện (bệnh viện), 医生 y sinh (bác sĩ), 工作 công tác (làm việc)."]]},
 h10:{"can":"Xin phép ngồi, nói đồ vật ở đâu","c":[["能 = có thể","我能坐这儿吗？ tôi ngồi đây được không? Câu xin phép rất hay dùng ở văn phòng."],["Chỗ + 上 / 里","桌子上 trên bàn, 家里 trong nhà: 上, 里 đứng SAU đồ vật."],["Lượng từ 本","一本书 một quyển sách: 本 (bản) dùng cho sách vở."]]},
 h11:{"can":"Hỏi giờ và kể lịch trong ngày","c":[["Giờ = số + 点","三点 3 giờ, 五点十分 5 giờ 10. 点 điểm, 分 phân (phút)."],["Thời gian đứng trước việc làm","我下午五点回家: tôi / chiều 5 giờ / về nhà."],["Hán Việt","现在 hiện tại (bây giờ), 中午 trung ngọ (trưa), 电影 điện ảnh (phim)."]]},
 h12:{"can":"Nói chuyện thời tiết","c":[["怎么样 thế nào","Hỏi ý kiến về mọi thứ: 天气怎么样？ thời tiết thế nào? 你怎么样？ bạn thế nào?"],["会 = sẽ","明天会下雨 mai sẽ mưa. Bài 6 会 là \"biết\", bài này thêm nghĩa \"sẽ\"."],["太…了 quá","太热了！ nóng quá! Khen hay than đều dùng được."]]},
 h13:{"can":"Nghe điện thoại, nói đang làm gì, rủ đi chơi","c":[["喂 khi nghe máy","喂 wéi = a lô."],["在…呢 = đang","我在学习呢 tôi đang học đây. 呢 cuối câu làm câu mềm, tự nhiên hơn."],["吧 = nhé","我们去看电影吧！ đi xem phim nhé! Dùng khi rủ rê, đề nghị."]]},
 h14:{"can":"Kể mình đã mua gì, đã thấy ai","c":[["了 = đã","我买了苹果 tôi đã mua táo. Phủ định thì dùng 没 và bỏ 了: 我没买."],["都 đều","我们都是学生 chúng tôi đều là học sinh. 都 đứng trước động từ."],["Hán Việt","东西 đông tây (đồ vật), 苹果 bình quả (táo), 先生 tiên sinh (ông, anh)."]]},
 h15:{"can":"Kể mình đến Trung Quốc khi nào, bằng gì","c":[["是…的 nhấn mạnh","我是坐飞机来的: việc đã xảy ra, nhấn vào \"bằng máy bay\"."],["Hán Việt","飞机 phi cơ, 出租车 xuất tô xa, 大学 đại học, 高兴 cao hứng (vui)."],["Xong HSK1!","Hết bài này bạn có khoảng 160 từ, đủ thi HSK1 bản cũ. Chuẩn HSK mới cần khoảng 300 từ."]]}
};

/* Truyện "Minh sang Thâm Quyến đi làm": mỗi bài HSK1 là một tập. Minh (người Việt), sếp Vương (王经理), Lan Lan (đồng nghiệp). [người nói, chữ Hán, pinyin, nghĩa] */
window.DIALOG = {
 h1:{"t":"Tập 1 · Ngày đầu ở công ty","l":[["Sếp Vương","你们好！","Nǐmen hǎo!","Chào các bạn!"],["Minh","您好！","Nín hǎo!","Chào sếp ạ!"],["Minh","对不起！","Duìbuqǐ!","Xin lỗi! (Minh va vào Lan Lan)"],["Lan Lan","没关系。你好！","Méi guānxi. Nǐ hǎo!","Không sao. Chào bạn!"],["Minh","你好！","Nǐ hǎo!","Chào bạn!"]],"q":"Minh va vào Lan Lan và nói 对不起. Lan Lan đáp thế nào?","a":["没关系: không sao","你们好: chào các bạn","您好: chào ngài"],"n":"Tập sau: Lan Lan chỉ chỗ ngồi cho Minh."},
 h2:{"t":"Tập 2 · Bàn số mấy?","l":[["Lan Lan","你好！三，八，九。","Nǐ hǎo! Sān, bā, jiǔ.","Chào bạn! Ba, tám, chín. (số bàn của Minh)"],["Minh","三八九？谢谢你！","Sān bā jiǔ? Xièxie nǐ!","389 à? Cảm ơn bạn!"],["Lan Lan","不客气。","Bú kèqi.","Không có gì."],["Minh","再见！","Zàijiàn!","Tạm biệt!"],["Lan Lan","再见！","Zàijiàn!","Tạm biệt!"]],"q":"Bàn làm việc của Minh số mấy?","a":["389","983","398"],"n":"Tập sau: sếp giới thiệu Minh với cả phòng."},
 h3:{"t":"Tập 3 · Giới thiệu với cả phòng","l":[["Sếp Vương","你叫什么名字？","Nǐ jiào shénme míngzi?","Cậu tên là gì?"],["Minh","我叫阮明。","Wǒ jiào Ruǎn Míng.","Em tên Nguyễn Minh."],["Sếp Vương","你是中国人吗？","Nǐ shì Zhōngguó rén ma?","Cậu là người Trung Quốc à?"],["Minh","我不是中国人，我是越南人。","Wǒ bú shì Zhōngguó rén, wǒ shì Yuènán rén.","Em không phải người Trung Quốc, em là người Việt Nam."]],"q":"Minh là người nước nào?","a":["Việt Nam","Trung Quốc","Không nói"],"n":"Tập sau: người phụ nữ lạ trong văn phòng là ai?"},
 h4:{"t":"Tập 4 · Cô ấy là ai?","l":[["Minh","她是谁？","Tā shì shéi?","Cô ấy là ai vậy?"],["Lan Lan","她是我的朋友，她是老师。","Tā shì wǒ de péngyou, tā shì lǎoshī.","Bạn mình, cô ấy là giáo viên."],["Minh","她是汉语老师吗？","Tā shì Hànyǔ lǎoshī ma?","Cô ấy dạy tiếng Trung à?"],["Lan Lan","是。你的汉语老师是谁呢？","Shì. Nǐ de Hànyǔ lǎoshī shì shéi ne?","Đúng. Thế thầy tiếng Trung của bạn là ai?"],["Minh","是你！","Shì nǐ!","Là bạn đó!"]],"q":"Ai đang dạy tiếng Trung cho Minh?","a":["Lan Lan","Bạn của Lan Lan","Sếp Vương"],"n":"Tập sau: bữa trưa, Lan Lan hỏi chuyện gia đình."},
 h5:{"t":"Tập 5 · Bữa trưa đầu tiên","l":[["Lan Lan","你家有几口人？","Nǐ jiā yǒu jǐ kǒu rén?","Nhà bạn có mấy người?"],["Minh","我家有四口人。","Wǒ jiā yǒu sì kǒu rén.","Nhà mình có bốn người."],["Lan Lan","你今年多大？","Nǐ jīnnián duō dà?","Năm nay bạn bao nhiêu tuổi?"],["Minh","我今年二十五岁。你呢？","Wǒ jīnnián èrshíwǔ suì. Nǐ ne?","Mình 25. Còn bạn?"],["Lan Lan","我二十二岁了。","Wǒ èrshí'èr suì le.","Mình 22 rồi."]],"q":"Lan Lan bao nhiêu tuổi?","a":["22","25","4"],"n":"Tập sau: Minh nói được tiếng Trung, nhưng viết thì…"},
 h6:{"t":"Tập 6 · Biết nói, chưa biết viết","l":[["Lan Lan","你会说汉语吗？","Nǐ huì shuō Hànyǔ ma?","Bạn biết nói tiếng Trung không?"],["Minh","会。","Huì.","Biết chứ."],["Lan Lan","你会写汉字吗？","Nǐ huì xiě Hànzì ma?","Bạn biết viết chữ Hán không?"],["Minh","不会。\"明\"字怎么写？","Bú huì. \"Míng\" zì zěnme xiě?","Không. Chữ \"Minh\" viết thế nào?"],["Lan Lan","我会写。你会做中国菜吗？","Wǒ huì xiě. Nǐ huì zuò Zhōngguó cài ma?","Mình viết được. Bạn biết nấu món Trung không?"],["Minh","不会。我妈妈会做越南菜，很好吃！","Bú huì. Wǒ māma huì zuò Yuènán cài, hěn hǎochī!","Không. Mẹ mình biết nấu món Việt, ngon lắm!"]],"q":"Minh chưa biết làm việc gì?","a":["Viết chữ Hán","Nói tiếng Trung","Đọc số"],"n":"Tập sau: sếp hỏi lịch cuối tuần."},
 h7:{"t":"Tập 7 · Lịch cuối tuần","l":[["Sếp Vương","今天几号？","Jīntiān jǐ hào?","Hôm nay ngày mấy?"],["Minh","今天十二月十二号，星期五。","Jīntiān shí'èr yuè shí'èr hào, xīngqīwǔ.","Hôm nay ngày 12 tháng 12, thứ Sáu."],["Sếp Vương","明天你去学校吗？","Míngtiān nǐ qù xuéxiào ma?","Mai cậu có đi học không?"],["Minh","去，我去学校看书。","Qù, wǒ qù xuéxiào kàn shū.","Có, em lên trường đọc sách."]],"q":"Ngày mai Minh đi đâu?","a":["Lên trường đọc sách","Đến công ty","Về nhà"],"n":"Tập sau: giờ nghỉ chiều, Minh đi mua đồ."},
 h8:{"t":"Tập 8 · Giờ nghỉ chiều","l":[["Lan Lan","你想喝什么？","Nǐ xiǎng hē shénme?","Bạn muốn uống gì?"],["Minh","我想喝茶。","Wǒ xiǎng hē chá.","Mình muốn uống trà."],["Minh","这个杯子多少钱？","Zhège bēizi duōshao qián?","Cái cốc này bao nhiêu tiền? (ở cửa hàng)"],["Người bán","二十块。那个十块。","Èrshí kuài. Nàge shí kuài.","20 đồng. Cái kia 10 đồng."],["Minh","我买那个。","Wǒ mǎi nàge.","Tôi mua cái kia."]],"q":"Minh mua cái cốc giá bao nhiêu?","a":["10 đồng","20 đồng","12 đồng"],"n":"Tập sau: sếp hỏi về bố của Minh."},
 h9:{"t":"Tập 9 · Bố làm nghề gì?","l":[["Sếp Vương","你爸爸在哪儿工作？","Nǐ bàba zài nǎr gōngzuò?","Bố cậu làm việc ở đâu?"],["Minh","我爸爸是医生，在医院工作。","Wǒ bàba shì yīshēng, zài yīyuàn gōngzuò.","Bố em là bác sĩ, làm ở bệnh viện."],["Sếp Vương","我儿子是医生！","Wǒ érzi shì yīshēng!","Con trai tôi là bác sĩ đấy!"],["Lan Lan","王经理，你的小狗在哪儿？","Wáng jīnglǐ, nǐ de xiǎo gǒu zài nǎr?","Sếp Vương ơi, chú chó nhỏ của sếp đâu rồi?"],["Sếp Vương","在那儿，在椅子下面。","Zài nàr, zài yǐzi xiàmiàn.","Ở kia kìa, dưới cái ghế."]],"q":"Bố Minh làm việc ở đâu?","a":["Bệnh viện","Trường học","Cửa hàng"],"n":"Tập sau: buổi họp đầu tiên."},
 h10:{"t":"Tập 10 · Buổi họp đầu tiên","l":[["Minh","我能坐这儿吗？","Wǒ néng zuò zhèr ma?","Em ngồi đây được không ạ?"],["Lan Lan","能，请坐。","Néng, qǐng zuò.","Được, mời ngồi."],["Minh","桌子上没有电脑。","Zhuōzi shang méiyǒu diànnǎo.","Trên bàn không có máy tính."],["Lan Lan","电脑在后面的桌子上。","Diànnǎo zài hòumiàn de zhuōzi shang.","Máy tính ở trên cái bàn phía sau."]],"q":"Máy tính ở đâu?","a":["Trên bàn phía sau","Trên bàn của Minh","Dưới ghế"],"n":"Tập sau: giờ ăn trưa."},
 h11:{"t":"Tập 11 · Mấy giờ rồi?","l":[["Minh","现在几点？","Xiànzài jǐ diǎn?","Bây giờ mấy giờ?"],["Lan Lan","十二点。我们去吃饭。","Shí'èr diǎn. Wǒmen qù chīfàn.","12 giờ. Chúng mình đi ăn thôi."],["Minh","你什么时候回家？","Nǐ shénme shíhou huí jiā?","Bạn về nhà lúc nào?"],["Lan Lan","下午六点。你住在哪儿？","Xiàwǔ liù diǎn. Nǐ zhù zài nǎr?","6 giờ chiều. Bạn sống ở đâu?"],["Minh","我住在学校后面。","Wǒ zhù zài xuéxiào hòumiàn.","Mình sống sau trường học."]],"q":"Mấy giờ Lan Lan về nhà?","a":["6 giờ chiều","12 giờ trưa","6 giờ sáng"],"n":"Tập sau: trời đổi gió."},
 h12:{"t":"Tập 12 · Trời đổi gió","l":[["Minh","明天天气怎么样？","Míngtiān tiānqì zěnmeyàng?","Mai thời tiết thế nào?"],["Lan Lan","明天会下雨，很冷。","Míngtiān huì xià yǔ, hěn lěng.","Mai sẽ mưa, lạnh lắm."],["Minh","今天太热了！","Jīntiān tài rè le!","Hôm nay nóng quá!"],["Lan Lan","来，喝些水，吃些水果。","Lái, hē xiē shuǐ, chī xiē shuǐguǒ.","Nào, uống ít nước, ăn ít hoa quả đi."]],"q":"Ngày mai trời thế nào?","a":["Mưa và lạnh","Nóng","Nắng đẹp"],"n":"Tập sau: cuộc gọi buổi tối."},
 h13:{"t":"Tập 13 · Cuộc gọi buổi tối","l":[["Lan Lan","喂，你在做什么呢？","Wéi, nǐ zài zuò shénme ne?","A lô, bạn đang làm gì thế?"],["Minh","我在学习汉语呢。","Wǒ zài xuéxí Hànyǔ ne.","Mình đang học tiếng Trung."],["Lan Lan","我也在学习。你喜欢看电影吗？","Wǒ yě zài xuéxí. Nǐ xǐhuan kàn diànyǐng ma?","Mình cũng đang học. Bạn thích xem phim không?"],["Minh","喜欢！","Xǐhuan!","Thích chứ!"],["Lan Lan","明天上午我们去看电影吧！","Míngtiān shàngwǔ wǒmen qù kàn diànyǐng ba!","Sáng mai mình đi xem phim nhé!"]],"q":"Lan Lan rủ Minh làm gì sáng mai?","a":["Xem phim","Học tiếng Trung","Gọi điện"],"n":"Tập sau: đi mua sắm cuối tuần."},
 h14:{"t":"Tập 14 · Đi mua sắm cuối tuần","l":[["Lan Lan","你买了什么？","Nǐ mǎi le shénme?","Bạn mua gì rồi?"],["Minh","我买了一些苹果和衣服。","Wǒ mǎi le yìxiē píngguǒ hé yīfu.","Mình mua ít táo và quần áo."],["Lan Lan","衣服很漂亮！你看见王经理了吗？","Yīfu hěn piàoliang! Nǐ kànjiàn Wáng jīnglǐ le ma?","Quần áo đẹp quá! Bạn có thấy sếp Vương không?"],["Minh","看见了，他开车回来了。","Kànjiàn le, tā kāi chē huílai le.","Thấy rồi, sếp lái xe về rồi."]],"q":"Minh đã mua gì?","a":["Táo và quần áo","Cốc và trà","Sách"],"n":"Tập cuối: bữa tối với khách hàng."},
 h15:{"t":"Tập 15 · Bữa tối với khách hàng","l":[["Sếp Vương","小明，这是李先生。","Xiǎo Míng, zhè shì Lǐ xiānsheng.","Minh, đây là ông Lý."],["Ông Lý","认识你很高兴！你是什么时候来中国的？","Rènshi nǐ hěn gāoxìng! Nǐ shì shénme shíhou lái Zhōngguó de?","Rất vui được gặp cậu! Cậu sang Trung Quốc khi nào?"],["Minh","我是今年来的，是坐飞机来的。","Wǒ shì jīnnián lái de, shì zuò fēijī lái de.","Em sang năm nay, đi máy bay ạ."],["Sếp Vương","我们一起去饭馆吃饭吧！","Wǒmen yìqǐ qù fànguǎn chīfàn ba!","Chúng ta cùng đi nhà hàng ăn tối nhé!"]],"q":"Minh sang Trung Quốc bằng gì?","a":["Máy bay","Tàu hỏa","Taxi"],"n":"Hết phần HSK1. Phần sau: Minh có được tăng lương không?"}
};

/* Ngữ pháp mỗi bài, bám theo điểm ngữ pháp của giáo trình HSK1. t tên, f công thức (ô cách nhau bằng " + "), e giải thích, x ví dụ [hz,py,vi],
   q bài tập [câu có ___ hoặc '' (chọn câu đúng), pinyin cả câu, nghĩa, [đáp án đúng, sai, sai] dạng 'hz|py']. */
window.GRAM = {
 h1:[{"t":"们: chỉ số nhiều cho người","f":"你 + 们","e":"Thêm 们 sau đại từ để chỉ nhiều người, giống \"chúng\", \"các\" trong tiếng Việt.","x":[["你们好！","nǐmen hǎo","Chào các bạn!"],["您好！","nín hǎo","Chào ngài!"]],"q":["___好！","nǐmen hǎo","Chào các bạn!",["你们|nǐmen","您|nín","你|nǐ"]]},{"t":"您: \"bạn\" lịch sự","f":"您 + 好","e":"您 là cách nói lịch sự của 你, dùng với sếp, khách, người lớn tuổi. Không dùng 您们.","x":[["您好！","nín hǎo","Chào ngài!"],["对不起！","duìbuqǐ","Xin lỗi!"]],"q":["___好！","nín hǎo","Chào sếp ạ! (lịch sự)",["您|nín","你们|nǐmen","你|nǐ"]]}],
 h2:[{"t":"不: không","f":"不 + từ","e":"不 đứng trước từ cần phủ định. Trước thanh 4 thì đọc thành bú.","x":[["不好","bù hǎo","không tốt"],["不客气","bú kèqi","đừng khách sáo"]],"q":["___客气。","bú kèqi","Đừng khách sáo.",["不|bù","谢谢|xièxie","好|hǎo"]]},{"t":"Ghép số từ 11 đến 99","f":"十 + số · số + 十 + số","e":"Giống hệt tiếng Việt: 十一 = mười một, 二十 = hai mươi, 二十五 = hai mươi lăm.","x":[["十五","shíwǔ","15"],["三十八","sānshíbā","38"]],"q":["","èrshíwǔ","Số 25",["二十五|èrshíwǔ","五十二|wǔshí'èr","二五十|èr wǔ shí"]]}],
 h3:[{"t":"Câu chữ 是: A là B","f":"A + 是 + B","e":"是 nối hai danh từ, như \"là\". Phủ định: 不是.","x":[["我是越南人。","wǒ shì Yuènán rén","Tôi là người Việt Nam."],["我不是老师。","wǒ bú shì lǎoshī","Tôi không phải giáo viên."]],"q":["我___越南人。","wǒ shì Yuènán rén","Tôi là người Việt Nam.",["是|shì","叫|jiào","吗|ma"]]},{"t":"Câu hỏi với 吗","f":"Câu kể + 吗？","e":"Muốn hỏi \"có phải không\", chỉ cần thêm 吗 vào cuối câu, trật tự giữ nguyên.","x":[["你是中国人吗？","nǐ shì Zhōngguó rén ma","Bạn là người Trung Quốc à?"],["你是学生吗？","nǐ shì xuésheng ma","Bạn là học sinh à?"]],"q":["你是老师___？","nǐ shì lǎoshī ma","Bạn là giáo viên à?",["吗|ma","什么|shénme","是|shì"]]}],
 h4:[{"t":"的: của","f":"Người sở hữu + 的 + người/vật","e":"Ngược tiếng Việt: \"tôi 的 thầy\" = thầy của tôi. Với người thân thì thường bỏ 的: 我妈妈.","x":[["我的老师","wǒ de lǎoshī","thầy của tôi"],["他是我的同学。","tā shì wǒ de tóngxué","Anh ấy là bạn học của tôi."]],"q":["她是我___朋友。","tā shì wǒ de péngyou","Cô ấy là bạn của tôi.",["的|de","是|shì","呢|ne"]]},{"t":"呢: còn … thì sao?","f":"Câu kể, + 你 + 呢？","e":"Nói về mình xong, hỏi lại người kia cùng câu đó chỉ cần \"你呢？\".","x":[["我是越南人，你呢？","wǒ shì Yuènán rén, nǐ ne","Tôi là người Việt, còn bạn?"],["我叫阮明，你呢？","wǒ jiào Ruǎn Míng, nǐ ne","Tôi tên Nguyễn Minh, còn bạn?"]],"q":["我是学生，你___？","wǒ shì xuésheng, nǐ ne","Tôi là học sinh, còn bạn?",["呢|ne","吗|ma","的|de"]]}],
 h5:[{"t":"Nói tuổi không cần 是","f":"Người + số + 岁","e":"Tiếng Trung nói thẳng \"tôi 25 tuổi\", không chen 是 hay 个.","x":[["我二十五岁。","wǒ èrshíwǔ suì","Tôi 25 tuổi."],["她女儿八岁。","tā nǚ'ér bā suì","Con gái cô ấy 8 tuổi."]],"q":["","wǒ èrshí suì","Tôi 20 tuổi.",["我二十岁。|wǒ èrshí suì","我是二十。|wǒ shì èrshí","我二十个岁。|wǒ èrshí gè suì"]]},{"t":"几岁 và 多大","f":"Trẻ em: 几岁？ · Người lớn: 多大？","e":"几 hỏi số nhỏ (dưới 10), nên hỏi tuổi trẻ em dùng 几岁. Hỏi người lớn dùng 多大.","x":[["你女儿几岁？","nǐ nǚ'ér jǐ suì","Con gái bạn mấy tuổi?"],["你今年多大？","nǐ jīnnián duō dà","Năm nay bạn bao nhiêu tuổi?"]],"q":["你今年___大？","nǐ jīnnián duō dà","Năm nay bạn bao nhiêu tuổi?",["多|duō","几|jǐ","什么|shénme"]]}],
 h6:[{"t":"会: biết làm (kỹ năng)","f":"Ai + 会 + kỹ năng","e":"会 là biết làm một việc nhờ học: biết nói, biết viết, biết nấu. Không biết: 不会.","x":[["我会说汉语。","wǒ huì shuō Hànyǔ","Tôi biết nói tiếng Trung."],["你会写汉字吗？","nǐ huì xiě Hànzì ma","Bạn biết viết chữ Hán không?"]],"q":["你___说汉语吗？","nǐ huì shuō Hànyǔ ma","Bạn biết nói tiếng Trung không?",["会|huì","是|shì","有|yǒu"]]},{"t":"Tính từ không đi với 是","f":"Ai/cái gì + 很 + tính từ","e":"Muốn nói \"món này ngon\" thì dùng 很 (rất), không dùng 是. Sai hay gặp: 菜是好吃.","x":[["中国菜很好吃。","Zhōngguó cài hěn hǎochī","Món Trung Quốc rất ngon."],["我很好。","wǒ hěn hǎo","Tôi khoẻ."]],"q":["","Zhōngguó cài hěn hǎochī","Món Trung Quốc rất ngon.",["中国菜很好吃。|Zhōngguó cài hěn hǎochī","中国菜是好吃。|Zhōngguó cài shì hǎochī","中国菜好吃很。|Zhōngguó cài hǎochī hěn"]]}],
 h7:[{"t":"Ngày tháng: từ lớn đến nhỏ","f":"年 + 月 + 号 + 星期","e":"Ngược với tiếng Việt: năm trước, rồi tháng, rồi ngày, cuối cùng là thứ.","x":[["十二月十一号","shí'èr yuè shíyī hào","ngày 11 tháng 12"],["今天十二号，星期五。","jīntiān shí'èr hào, xīngqīwǔ","Hôm nay ngày 12, thứ Sáu."]],"q":["","jīntiān shí'èr yuè shíwǔ hào","Hôm nay ngày 15 tháng 12.",["今天十二月十五号。|jīntiān shí'èr yuè shíwǔ hào","今天十五号十二月。|jīntiān shíwǔ hào shí'èr yuè","今天号十五月十二。|jīntiān hào shíwǔ yuè shí'èr"]]},{"t":"Thời gian đứng trước động từ","f":"Ai + khi nào + làm gì","e":"Tiếng Việt hay để thời gian ở cuối (\"tôi đi mai\"), tiếng Trung đặt trước động từ.","x":[["我明天去学校。","wǒ míngtiān qù xuéxiào","Mai tôi đến trường."],["我昨天看书。","wǒ zuótiān kàn shū","Hôm qua tôi đọc sách."]],"q":["","wǒ míngtiān qù xuéxiào","Mai tôi đến trường.",["我明天去学校。|wǒ míngtiān qù xuéxiào","我去学校明天。|wǒ qù xuéxiào míngtiān","去学校我明天。|qù xuéxiào wǒ míngtiān"]]}],
 h8:[{"t":"想 + động từ: muốn làm gì","f":"Ai + 想 + làm gì","e":"想 đứng trước động từ. Không muốn: 不想.","x":[["我想吃米饭。","wǒ xiǎng chī mǐfàn","Tôi muốn ăn cơm."],["我不想喝茶。","wǒ bù xiǎng hē chá","Tôi không muốn uống trà."]],"q":["我___喝茶。","wǒ xiǎng hē chá","Tôi muốn uống trà.",["想|xiǎng","是|shì","有|yǒu"]]},{"t":"这 / 那 + 个: cái này, cái kia","f":"这 / 那 + 个 + (danh từ)","e":"这 là gần (này), 那 là xa (kia). Có thể bỏ danh từ: 这个 = cái này.","x":[["这个多少钱？","zhège duōshao qián","Cái này bao nhiêu tiền?"],["我买那个杯子。","wǒ mǎi nàge bēizi","Tôi mua cái cốc kia."]],"q":["___个多少钱？","zhège duōshao qián","Cái này bao nhiêu tiền?",["这|zhè","那|nà","哪|nǎ"]]}],
 h9:[{"t":"在 + nơi chốn + động từ","f":"Ai + 在 + ở đâu + làm gì","e":"Nơi chốn đứng TRƯỚC động từ: \"tôi ở bệnh viện làm việc\".","x":[["我在医院工作。","wǒ zài yīyuàn gōngzuò","Tôi làm việc ở bệnh viện."],["你在哪儿工作？","nǐ zài nǎr gōngzuò","Bạn làm việc ở đâu?"]],"q":["","yīshēng zài yīyuàn gōngzuò","Bác sĩ làm việc ở bệnh viện.",["医生在医院工作。|yīshēng zài yīyuàn gōngzuò","医生工作在医院。|yīshēng gōngzuò zài yīyuàn","医生医院在工作。|yīshēng yīyuàn zài gōngzuò"]]},{"t":"在 một mình: ở đâu","f":"Ai/cái gì + 在 + nơi chốn","e":"在 cũng là động từ \"ở\": 猫在哪儿？ con mèo ở đâu? 在椅子下面 ở dưới ghế.","x":[["小猫在哪儿？","xiǎo māo zài nǎr","Con mèo nhỏ ở đâu?"],["在椅子下面。","zài yǐzi xiàmiàn","Ở dưới ghế."]],"q":["小狗___哪儿？","xiǎo gǒu zài nǎr","Con chó nhỏ ở đâu?",["在|zài","是|shì","有|yǒu"]]}],
 h10:[{"t":"能: có thể","f":"Ai + 能 + động từ","e":"能 là có điều kiện, được phép làm. Không được: 不能.","x":[["我能坐这儿吗？","wǒ néng zuò zhèr ma","Tôi ngồi đây được không?"],["你能来吗？","nǐ néng lái ma","Bạn đến được không?"]],"q":["我___坐这儿吗？","wǒ néng zuò zhèr ma","Tôi ngồi đây được không?",["能|néng","是|shì","在|zài"]]},{"t":"Chỗ nào có gì: 有 / 没有","f":"Chỗ + 上 / 里 + 有 + đồ vật","e":"Bắt đầu bằng nơi chốn rồi mới đến 有. Phủ định là 没有, không bao giờ nói 不有.","x":[["桌子上有一本书。","zhuōzi shang yǒu yì běn shū","Trên bàn có một quyển sách."],["家里没有电脑。","jiā li méiyǒu diànnǎo","Trong nhà không có máy tính."]],"q":["桌子上___有电脑。","zhuōzi shang méiyǒu diànnǎo","Trên bàn không có máy tính.",["没|méi","不|bù","是|shì"]]}],
 h11:[{"t":"Nói giờ: 点 và 分","f":"Số + 点 + số + 分","e":"点 là giờ, 分 là phút. Giờ đứng trước phút, giống tiếng Việt.","x":[["三点","sān diǎn","3 giờ"],["八点五十分","bā diǎn wǔshí fēn","8 giờ 50 phút"]],"q":["","jiǔ diǎn shí fēn","9 giờ 10 phút",["九点十分|jiǔ diǎn shí fēn","十分九点|shí fēn jiǔ diǎn","九分十点|jiǔ fēn shí diǎn"]]},{"t":"什么时候: khi nào","f":"Ai + 什么时候 + làm gì？","e":"什么时候 đứng đúng chỗ của thời gian trong câu trả lời, tức là TRƯỚC động từ.","x":[["你什么时候回家？","nǐ shénme shíhou huí jiā","Bạn về nhà khi nào?"],["我下午五点回家。","wǒ xiàwǔ wǔ diǎn huí jiā","Tôi về nhà lúc 5 giờ chiều."]],"q":["","wǒ xiàwǔ liù diǎn huí jiā","Tôi về nhà lúc 6 giờ chiều.",["我下午六点回家。|wǒ xiàwǔ liù diǎn huí jiā","我回家下午六点。|wǒ huí jiā xiàwǔ liù diǎn","我下午回家六点。|wǒ xiàwǔ huí jiā liù diǎn"]]}],
 h12:[{"t":"会: sẽ (dự đoán)","f":"Ai/cái gì + 会 + động từ","e":"Ngoài nghĩa \"biết\" ở bài 6, 会 đứng trước động từ còn nói chuyện có khả năng xảy ra: mai sẽ mưa.","x":[["明天会下雨。","míngtiān huì xià yǔ","Mai sẽ mưa."],["他会来吗？","tā huì lái ma","Anh ấy sẽ đến chứ?"]],"q":["明天___下雨吗？","míngtiān huì xià yǔ ma","Mai có mưa không?",["会|huì","是|shì","在|zài"]]},{"t":"太…了: quá…","f":"太 + tính từ + 了","e":"Khen hay than đều dùng được: 太好了 tốt quá, 太热了 nóng quá. Nhớ có 了 ở cuối.","x":[["太热了！","tài rè le","Nóng quá!"],["太好了！","tài hǎo le","Tốt quá!"]],"q":["今天太冷___！","jīntiān tài lěng le","Hôm nay lạnh quá!",["了|le","吗|ma","呢|ne"]]}],
 h13:[{"t":"在…呢: đang làm","f":"Ai + 在 + động từ + (呢)","e":"Đặt 在 ngay trước động từ để nói việc đang diễn ra. Thêm 呢 cuối câu cho tự nhiên.","x":[["我在学习汉语呢。","wǒ zài xuéxí Hànyǔ ne","Tôi đang học tiếng Trung."],["她在打电话。","tā zài dǎ diànhuà","Cô ấy đang gọi điện."]],"q":["我___学习汉语呢。","wǒ zài xuéxí Hànyǔ ne","Tôi đang học tiếng Trung.",["在|zài","是|shì","有|yǒu"]]},{"t":"喜欢 + việc / thứ","f":"Ai + 喜欢 + làm gì / cái gì","e":"喜欢 đi được với cả động từ và danh từ: thích xem phim, thích mèo.","x":[["我喜欢看电影。","wǒ xǐhuan kàn diànyǐng","Tôi thích xem phim."],["她喜欢猫。","tā xǐhuan māo","Cô ấy thích mèo."]],"q":["我___看电视。","wǒ xǐhuan kàn diànshì","Tôi thích xem tivi.",["喜欢|xǐhuan","是|shì","很|hěn"]]}],
 h14:[{"t":"了: đã làm xong","f":"Động từ + 了 + (đồ vật)","e":"了 sau động từ cho biết việc đã xảy ra: 我买了苹果 tôi đã mua táo. Phủ định dùng 没 và bỏ 了: 我没买.","x":[["我买了一些苹果。","wǒ mǎi le yìxiē píngguǒ","Tôi đã mua ít táo."],["我看见他了。","wǒ kànjiàn tā le","Tôi thấy anh ấy rồi."]],"q":["我买___一些衣服。","wǒ mǎi le yìxiē yīfu","Tôi đã mua ít quần áo.",["了|le","吗|ma","的|de"]]},{"t":"都: đều","f":"Nhiều người/vật + 都 + động từ","e":"都 đứng TRƯỚC động từ, sau chủ ngữ số nhiều.","x":[["我们都是学生。","wǒmen dōu shì xuésheng","Chúng tôi đều là học sinh."],["衣服都很漂亮。","yīfu dōu hěn piàoliang","Quần áo đều rất đẹp."]],"q":["","wǒmen dōu shì Yuènán rén","Chúng tôi đều là người Việt Nam.",["我们都是越南人。|wǒmen dōu shì Yuènán rén","我们是都越南人。|wǒmen shì dōu Yuènán rén","都我们是越南人。|dōu wǒmen shì Yuènán rén"]]}],
 h15:[{"t":"是…的: nhấn mạnh khi nào, bằng gì","f":"Ai + 是 + khi nào / bằng gì + động từ + 的","e":"Dùng cho việc đã xảy ra, khi muốn nhấn vào thời gian hoặc cách thức: tôi đến BẰNG MÁY BAY.","x":[["我是坐飞机来的。","wǒ shì zuò fēijī lái de","Tôi đến bằng máy bay."],["你是什么时候来的？","nǐ shì shénme shíhou lái de","Bạn đến lúc nào?"]],"q":["我___坐出租车来的。","wǒ shì zuò chūzūchē lái de","Tôi đến bằng taxi.",["是|shì","在|zài","有|yǒu"]]},{"t":"吧: rủ rê, đề nghị","f":"Lời đề nghị + 吧","e":"Thêm 吧 cuối câu thành \"nhé\", \"đi\": rủ ai đó cùng làm.","x":[["我们一起去吧！","wǒmen yìqǐ qù ba","Chúng ta cùng đi nhé!"],["我们去饭馆吃饭吧。","wǒmen qù fànguǎn chīfàn ba","Mình đi quán ăn cơm nhé."]],"q":["我们一起去看电影___。","wǒmen yìqǐ qù kàn diànyǐng ba","Chúng ta cùng đi xem phim nhé.",["吧|ba","吗|ma","了|le"]]}]
};

/* Tập viết: [chữ, pinyin, nghĩa, mẹo nhớ theo bộ thủ, quy tắc viết]. Nét vẽ từ hw/chars.json, thư viện hw/hanzi-writer.min.js. */
window.WRITE = {
 p1:[['八','bā','tám','Hai nét tách sang hai bên, như số 8 được chia đôi.','Trái trước phải sau: nét phẩy trước, nét mác sau.']],
 p2:[['大','dà','to, lớn','Một người 人 dang rộng hai tay 一: to lớn.','Ngang trước, rồi phẩy, mác cuối cùng.']],
 p3:[['七','qī','bảy','Một nét ngang bị một nét móc cắt qua.','Ngang trước, nét móc sau.']],
 p4:[['四','sì','bốn','Một khung vuông có hai nét bên trong.','Ngoài trước trong sau, nét đáy đóng khung viết cuối cùng.']],
 p5:[['门','mén','cửa','Hình cánh cửa nhìn từ phía trước.','Chấm trước, sổ trái, rồi nét gập móc bên phải.']],
 p6:[['不','bù','không','Nét ngang là mặt đất, mầm cây bên dưới chưa mọc lên được: không.','Ngang trước, rồi phẩy, sổ, chấm.']],
 h1:[["你","nǐ","bạn","亻 (bộ nhân đứng: người) + 尔: người đứng trước mặt mình là \"bạn\".","Trái trước phải sau: viết 亻 trước."],["好","hǎo","tốt","女 (nữ: con gái) + 子 (tử: con trai): có đủ trai gái là điều tốt.","Trái trước phải sau: 女 trước, 子 sau."]],
 h2:[["三","sān","ba","Ba nét ngang, nét dưới cùng dài nhất.","Trên trước dưới sau."],["十","shí","mười","Một ngang, một sổ, giống dấu cộng.","Ngang trước sổ sau."]],
 h3:[["人","rén","người","Hình một người đang bước, hai chân dang ra.","Phẩy trước, mác sau."],["中","zhōng","giữa","Một nét sổ xuyên qua chính giữa cái khung 口.","Viết khung 口 trước, nét sổ xuyên qua viết sau cùng."]],
 h4:[["她","tā","cô ấy","女 (con gái) + 也: \"cô ấy\" có bộ nữ, còn \"anh ấy\" 他 có bộ nhân 亻.","Trái trước phải sau: 女 trước."],["国","guó","nước","囗 (biên giới bao quanh) + 玉 (ngọc): đất nước là nơi giữ báu vật trong biên giới.","Ngoài trước trong sau, nét đáy đóng khung viết cuối cùng."]],
 h5:[["口","kǒu","miệng","Hình cái miệng đang mở. Là bộ khẩu, gặp trong 吃, 喝, 吗.","Sổ trái, rồi ngang gập, nét đáy đóng lại sau cùng."],["家","jiā","nhà","宀 (mái nhà) + 豕 (con lợn): thời xưa nhà nào cũng nuôi lợn dưới mái.","Trên trước dưới sau: mái 宀 trước."]],
 h6:[["字","zì","chữ","宀 (mái nhà) + 子 (đứa trẻ): trẻ học chữ trong nhà.","Trên trước dưới sau: mái 宀 trước."],["汉","hàn","Hán","氵 (bộ thủy: ba chấm nước) + 又: tên sông Hán, sau thành tên người Hán, chữ Hán.","Trái trước phải sau: 氵 trước."]],
 h7:[["月","yuè","tháng, mặt trăng","Hình vầng trăng khuyết.","Phẩy trước, rồi nét gập móc, hai nét ngang bên trong sau."],["天","tiān","trời, ngày","Nét 一 trên đầu người 大: thứ ở trên cao là trời.","Hai ngang trước, rồi phẩy, mác."]],
 h8:[["吃","chī","ăn","口 (miệng) + 乞: việc gì dùng miệng thì có bộ 口.","Trái trước phải sau: 口 trước."],["钱","qián","tiền","钅 (bộ kim: kim loại): tiền xưa đúc bằng kim loại.","Trái trước phải sau: 钅 trước."]],
 h9:[["小","xiǎo","nhỏ","Nét sổ móc ở giữa, hai chấm nhỏ hai bên: nhỏ.","Giữa trước, hai bên sau."],["下","xià","dưới","Nét đứng chỉ xuống phía dưới mặt đất.","Ngang trước, sổ sau, chấm cuối."]],
 h10:[["上","shàng","trên","Nét đứng chỉ lên phía trên mặt đất.","Sổ trước, ngang ngắn, ngang dài cuối cùng."],["书","shū","sách","Hình cuốn sách được buộc dây lại.","Hai nét gập trước, sổ, chấm cuối cùng."]],
 h11:[["北","běi","phía bắc","Hai người quay lưng vào nhau. Nhà xưa quay lưng về hướng bắc.","Trái trước phải sau."],["住","zhù","ở, sống","亻 (người) + 主 (chủ): người làm chủ một chỗ là sống ở đó.","Trái trước phải sau."]],
 h12:[["雨","yǔ","mưa","Những giọt mưa rơi bên dưới bầu trời.","Ngang trên cùng trước, rồi khung, các chấm bên trong viết sau."],["冷","lěng","lạnh","冫 (bộ băng: hai giọt nước đá) + 令: có băng là lạnh.","Trái trước phải sau: 冫 trước."]],
 h13:[["电","diàn","điện","Hình tia chớp đánh xuyên qua đám mây.","Khung trước, nét sổ móc xuyên qua viết cuối cùng."],["看","kàn","xem, nhìn","Bàn tay 手 đặt trên con mắt 目: che nắng để nhìn xa.","Trên trước dưới sau."]],
 h14:[["车","chē","xe","Hình chiếc xe nhìn từ trên xuống: trục ở giữa, bánh hai bên.","Ngang trước, nét sổ dài viết cuối cùng."],["少","shǎo","ít","小 (nhỏ) thêm một nét phẩy cắt bớt đi: ít.","Viết 小 trước, nét phẩy dài cuối cùng."]],
 h15:[["坐","zuò","ngồi","Hai người 人人 ngồi trên mặt đất 土.","Hai chữ 人 trước, 土 sau."],["学","xué","học","Đứa trẻ 子 ngồi dưới mái nhà để học.","Trên trước dưới sau."]]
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
   page('<div class="lp-intro">'+(ctx.bao?ctx.bao(''):'')+(unit.b?'<div class="lp-book"><span>Giáo trình chuẩn HSK 1 · Bài '+unit.b+'</span><b class="hzf">'+esc(unit.bt)+'</b><p>Đọc và nghe bài khoá trong sách trước, rồi học ở đây để luyện. Từ nào sách có mà trang chưa dạy thì chép vào Anki.</p></div>':'')+'<p class="lp-can"><span>Sau bài này bạn sẽ</span>'+esc(I.can)+'</p>'+I.c.map(c=>'<div class="lp-tip"><b>'+esc(c[0])+'</b><p>'+esc(c[1])+'</p>'+(c[2]?'<div class="lp-tones">'+[1,2,3,4].map(t=>'<span>'+toneSvg(t,64)+'<i>'+['mā','má','mǎ','mà'][t-1]+'</i></span>').join('')+'</div>':'')+'</div>').join('')+'</div>',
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

window.AUDIO_KEYS=new Set("1379bg7 1ggv2oq 1semtxn 117pryd 1u4ogkq mnjmir 13uuzj1 h2uekn 4m78ts 1wdvptu p02u81 9ii1ty n4tjah 1rn5ayn 1qbnqow qq299c ti9c7y 169dsi0 9qmhgs 1rqche 1x58tla 1dqyn0p 1gtbyhm qs3880 1r48fm btshni qsy6ow 1mcmbiu a5jtgs q67h2y dy487d ekxzbw 53ais6 1ww2so8 seaxg2 12xe4ys u02biv plod90 1dhcaye b7cu2g xzdf0u 1nuxeg6 1cei1ku b0wset 12lu0bf 1by3n8v 1qfe5dk 1c6en4n t3kdd5 19czaw4 1t9yyv6 1tilfi4 i22l3y 19xr2it 2bpjvc pu8j5a f982qj 1hqqsf 12482qz 3fnyn8 14c4war 1sgquew 1o1cojs 1ih9kng 116u6pr 14pozft 5qa2t8 um7qzu 1l4pmt1 1amvi1p 1h3mm7h o3v6lb 1p5lfwe 19zbpvw odon3m 52zgra 14mw3k4 8oehow 1nw2ms2 1y017g4 vu5qk zxsbpv 146cd63 uvwanx xdx548 1s6klwl 1fcj1x3 10rqfwz 1nf2b0g 1unvdv9 t4cqnd 3i278k w1cvbb s46wjj 10p69e4 10gagl5 1penkcr 8oj8r1 1mir7yz rfyni2 vx4xfg 8pe77x v4vorn biext9 ohmwyj 1374w8n 11l065t 1pywmrx 17dl1p0 g6dn49 c5tzff yqqisa 1un66tg 2zefjv ikiax6 vevagm 1aoxkkc vq65rq 3s1sxj 7id25f 51aeu2 1g8nfs 12aasa0 4120y2 1r38b6h 1cp28qh 1ckqygq 1djty0n wx0hz6 1twzvwd 19sxyjq a8ibca 1w315nz d5a1x9 aitetm pav6s4 19tqq36 pte1p0 1dpcbdo 1mcv5xy 1euykea 14sy4xz 1y2vv0z ckqy3b 1ykmuli 1bztown 1igjat0 s1wxkd 1e6yv0a 1prg2aw 1tj0jkv 2ukyda cwy5ka mwjuja 1xjt35c 1ko2kmw 1txj2nj 7i1jf d5ntnd x38duw 1n6tz0v 1faiwtt n61bfl 49mrq5 8b57f7 123lyp7 bjqocr k0pgyz 1q4iivi 1icpthl w9x5of 1sohzqm qgcwxa rio25 1m12dj9 1gb9aus xiozd 1cm49zm j40nk 1lyfy19 lbpre8 pc8o01 1mhuk1c 1ysa44z 1k5g18e 8653ym 18yjkxe tgtq9g 1j99b6j jxfyy8 1bxf6x0 d4cvul t06ol4 jho8w6 oppffu 17xzqbe 1m8vot dr3lgj 1lnmojs fumk2m 1lr32xt 11jkjph 1olbvxq 1kdo4xn 1kchl73 19g8v3z vwmwma 142xtq3 1d53588 9it3uu p73alp rukqf4 1d1t5pz 1o9sa98 19lsiaf 1wa5x6g sh8b81 aukqig 1gp5i7 1qrdjfd 1awa0vg ecl7rh 1nhymsx 5mgzb0 x2906g uq5n32 1y8kvzf 9xzgl4 1bws9in 1uy3d7n 16qjs9s 1lddgpm 1fqix0w 1o1pe7d bgqbpn 15jwg2p sacic3 1ix8l6m 1qbc1t6 wcs1af 1ma9zt9 hvd5z3 6mqglu 1c8en9 lynzvw d8jtcy 11ccadg thbini 1asyirl d6rabx 19catuy vb8w4r y924r1 1gs6vln 1k8iadw 1j6yq5s 669udd 2i1jd8 8l6q9f b196uv lxhwar 1t2koxo 1xhnv51 vubx5p tkqhlc ybsknh 1s37dl 1e69my7 1ugprgy 141723x 11gzdsy i1nmko 667pa4 m06mv4 7150zs 12lyvik ody8rx 1w89iqw ixaekr nplrpp glrv43 1lgntfl b5tcf7 kjdyvn m5odkp apx1dz 1ht7xp3 1v5n3jn 10el1lb 199onyj 196wr6g 1p0ilc1 6gtiog kasfs0 1a8muf8 1g0x4c4 16rd2nc 1akb8km 92bn4e onjl33 7ssb96 84wt58 ehuste 1kv6srk px14nn 1wrh06e 11ip9gi yi3tap 1ne6mkf v95l6w unxgjg 1d76h1a lqg7di 1dqrm2d 13ad9vh 165l60n 573ygp d2uk0l 1axylmw 1vcxesf uikcpm 9e1yqd ss994q 1ycylhk 77hhrg yojeh7 9cns6q alzdmj 1li8mhv 18a588y 6elx96 bn461n 15r9hkf egpys4 1exc07k 6fmqjn 1cdtbkb 1h1c5e8 dx7uci hoxdao e7ureh 1of7ixn 1ttb4ez 1ff2g13 k2rpkf 1i6r3r8 gx3sx3 76c4rr zpl4nw 1svtxmo s9c26a 1bpw7w5 li9359 deayte 1ucb5ar 17hium1 o3uki1 16guvni zggeb3 wjvkhh 1j4add3 1i74y92 v87v9w 1gijgvy 1clwg5z 13nlp93 1qqejzq 7gm0yj 1o1hjzo 15cuvy5 yjgian 166uz2q 1cti537 19pcj14 p3tudc yl1xsq ld5ghy 1nsw200 d5rzgi 1xp6qtw 5h4t99 xuub7w 958zfp xpkw8l hf1y5m z9jlof 1qzoawl j6r9i4 35i7z1 1u6f8iz dguqk2 jayu18 17ifhly 1wee1yt 11nm3mh 17mpxb1 1fysgm sfy0im 93xyrf jaaw5n 1787xlh 1ur6la0 14rts0a bga9ek 1krbsdg cae2ro 3zn616 u08yc7 dgk3bk 1r2fkbd 109lm8p".split(" "));

/* Kiểm tra theo dạng đề HSK1 (nghe + đọc, có pinyin như đề thật). Cứ 5 bài sách một bài, cuối cùng thi thử 40 câu. */
window.CHECKS=[
 {id:'k1',t:'Kiểm tra 1 · Bài 1–5',u:['h1','h2','h3','h4','h5'],n:20,after:'h5'},
 {id:'k2',t:'Kiểm tra 2 · Bài 6–10',u:['h6','h7','h8','h9','h10'],n:20,after:'h10'},
 {id:'k3',t:'Kiểm tra 3 · Bài 11–15',u:['h11','h12','h13','h14','h15'],n:20,after:'h15'},
 {id:'k4',t:'Thi thử HSK1 · 40 câu',u:['h1','h2','h3','h4','h5','h6','h7','h8','h9','h10','h11','h12','h13','h14','h15'],n:40,after:'k3'}];
window.EMO={'你好':'👋','谢谢':'🙏','对不起':'🙇','一':'1','二':'2','三':'3','四':'4','五':'5','六':'6','七':'7','八':'8','九':'9','十':'10',
 '老师':'👨‍🏫','学生':'🎒','中国':'🇨🇳','越南':'🇻🇳','人':'🧍','家':'🏠','女儿':'👧','口':'👄','妈妈':'👩','菜':'🥬','写':'✍️','说':'🗣️','书':'📕','学校':'🏫','月':'🌙','看':'👀',
 '茶':'🍵','米饭':'🍚','杯子':'🥛','钱':'💰','商店':'🏪','吃':'🍽️','喝':'🥤','爸爸':'👨','儿子':'👦','医院':'🏥','医生':'🩺','猫':'🐱','狗':'🐶','椅子':'🪑','电脑':'💻','坐':'🧘',
 '电影':'🎬','吃饭':'🍜','热':'🥵','冷':'🥶','下雨':'🌧️','水果':'🍇','水':'💧','爱':'❤️','睡觉':'😴','电视':'📺','打电话':'📞','学习':'📚','苹果':'🍎','衣服':'👕','车':'🚗','东西':'📦',
 '飞机':'✈️','出租车':'🚕','饭馆':'🍲','大学':'🎓','听':'👂','高兴':'😄'};
window.QA={
 h1:[['对不起！','duìbuqǐ','没关系。','méi guānxi']],
 h2:[['谢谢你！','xièxie nǐ','不客气。','bú kèqi'],['再见！','zàijiàn','再见！','zàijiàn']],
 h3:[['你叫什么名字？','nǐ jiào shénme míngzi','我叫阮明。','wǒ jiào Ruǎn Míng'],['你是老师吗？','nǐ shì lǎoshī ma','不是，我是学生。','bú shì, wǒ shì xuésheng']],
 h4:[['她是谁？','tā shì shéi','她是我的同学。','tā shì wǒ de tóngxué'],['你是哪国人？','nǐ shì nǎ guó rén','我是越南人。','wǒ shì Yuènán rén']],
 h5:[['你家有几口人？','nǐ jiā yǒu jǐ kǒu rén','我家有五口人。','wǒ jiā yǒu wǔ kǒu rén'],['你女儿几岁了？','nǐ nǚ\'ér jǐ suì le','她八岁了。','tā bā suì le']],
 h6:[['你会说汉语吗？','nǐ huì shuō Hànyǔ ma','我会说汉语。','wǒ huì shuō Hànyǔ'],['你妈妈会做中国菜吗？','nǐ māma huì zuò Zhōngguó cài ma','会，很好吃。','huì, hěn hǎochī']],
 h7:[['今天几号？','jīntiān jǐ hào','今天九月一号。','jīntiān jiǔ yuè yī hào'],['明天星期几？','míngtiān xīngqī jǐ','明天星期三。','míngtiān xīngqīsān']],
 h8:[['你想喝什么？','nǐ xiǎng hē shénme','我想喝茶。','wǒ xiǎng hē chá'],['这个杯子多少钱？','zhège bēizi duōshao qián','十八块。','shíbā kuài']],
 h9:[['你在哪儿工作？','nǐ zài nǎr gōngzuò','我在医院工作。','wǒ zài yīyuàn gōngzuò'],['小猫在哪儿？','xiǎo māo zài nǎr','在椅子下面。','zài yǐzi xiàmiàn']],
 h10:[['我能坐这儿吗？','wǒ néng zuò zhèr ma','能，请坐。','néng, qǐng zuò'],['桌子上有什么？','zhuōzi shang yǒu shénme','有一本书和一个杯子。','yǒu yì běn shū hé yí gè bēizi']],
 h11:[['现在几点？','xiànzài jǐ diǎn','现在十点十分。','xiànzài shí diǎn shí fēn'],['你住在哪儿？','nǐ zhù zài nǎr','我住在北京。','wǒ zhù zài Běijīng']],
 h12:[['今天天气怎么样？','jīntiān tiānqì zěnmeyàng','太热了！','tài rè le'],['你爱吃水果吗？','nǐ ài chī shuǐguǒ ma','爱吃。','ài chī']],
 h13:[['喂，你在做什么呢？','wéi, nǐ zài zuò shénme ne','我在看电视呢。','wǒ zài kàn diànshì ne'],['你喜欢看电影吗？','nǐ xǐhuan kàn diànyǐng ma','喜欢。','xǐhuan']],
 h14:[['你买了什么？','nǐ mǎi le shénme','我买了一些苹果。','wǒ mǎi le yìxiē píngguǒ'],['你看见王先生了吗？','nǐ kànjiàn Wáng xiānsheng le ma','看见了。','kànjiàn le']],
 h15:[['你是怎么来的？','nǐ shì zěnme lái de','我是坐出租车来的。','wǒ shì zuò chūzūchē lái de'],['你是什么时候来北京的？','nǐ shì shénme shíhou lái Běijīng de','我是今年来的。','wǒ shì jīnnián lái de']]};

window.TestPlayer=(function(){
 const esc=v=>String(v==null?'':v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
 const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
 const pw=s=>{const [hz,py,vi]=String(s).split('|');return{hz,py,mean:String(vi||'').replace(/\s*\(.*\)\s*$/,'')}};
 let el,ctx,T,qs,pos,ans,locked;
 const PART={lp:'Nghe, chọn hình đúng',lq:'Nghe câu hỏi, chọn câu trả lời',lm:'Nghe câu, chọn nghĩa đúng',rp:'Đọc, chọn hình đúng',rq:'Đọc câu hỏi, chọn câu trả lời',rf:'Chọn từ điền vào chỗ trống'};
 function build(t){
  const U=t.u.map(id=>COURSE.find(u=>u.id===id)).filter(Boolean);
  const W=U.flatMap(u=>u.w.map(pw)),pic=shuf(W.filter(w=>EMO[w.hz]));
  const QAs=shuf(t.u.flatMap(id=>(QA[id]||[]).concat(((DIALOG[id]||{}).l||[]).map((x,i,a)=>/？$/.test(x[1])&&a[i+1]&&a[i+1][0]!==x[0]?[x[1],x[2],a[i+1][1],a[i+1][2]]:null).filter(Boolean))));
  const SN=shuf(U.flatMap(u=>(u.s||[]).map(x=>{const [tk,py,vi]=x.split('|');return{tok:tk.split('/'),hz:tk.split('/').join(''),py,vi}})));
  const GB=shuf(t.u.flatMap(id=>(GRAM[id]||[]).map(g=>g.q).filter(q=>q[0].includes('___'))));
  const k=t.n/20,want={lp:4*k,lq:3*k,lm:3*k,rp:3*k,rq:3*k,rf:4*k},out={lp:[],lq:[],lm:[],rp:[],rq:[],rf:[]};
  const picOpt=w=>shuf([w].concat(shuf(pic.filter(x=>EMO[x.hz]!==EMO[w.hz])).slice(0,2))).map(x=>({h:'<span class="emo">'+EMO[x.hz]+'</span>',ok:x===w}));
  const qaOpt=q=>shuf([q].concat(shuf(QAs.filter(x=>x[2]!==q[2])).slice(0,2))).map(x=>({h:'<span class="hzf">'+esc(x[2])+'</span><i class="opy">'+esc(x[3])+'</i>',ok:x===q,a:x[2]}));
  let pi=0;const nextPic=()=>pic[pi++%Math.max(1,pic.length)];
  for(let i=0;i<want.lp&&pic.length>=3;i++){const w=nextPic();out.lp.push({ty:'lp',say:w.hz,o:picOpt(w),key:w.hz+' '+w.py+' · '+w.mean,w})}
  for(let i=0;i<want.rp&&pic.length>=3;i++){const w=nextPic();out.rp.push({ty:'rp',hz:w.hz,py:w.py,o:picOpt(w),key:w.hz+' '+w.py+' · '+w.mean,w})}
  QAs.forEach((q,i)=>{if(QAs.length<3)return;(i%2?out.rq:out.lq).push(i%2?{ty:'rq',hz:q[0],py:q[1],o:qaOpt(q),key:q[0]+' → '+q[2]}:{ty:'lq',say:q[0],o:qaOpt(q),key:q[0]+' → '+q[2]})});
  SN.forEach(s=>{if(SN.length<3)return;out.lm.push({ty:'lm',say:s.hz,o:shuf([s].concat(shuf(SN.filter(x=>x.vi!==s.vi)).slice(0,2))).map(x=>({h:esc(x.vi),ok:x===s})),key:s.hz+' · '+s.vi})});
  GB.forEach(q=>{const op=q[3].map(x=>x.split('|'));out.rf.push({ty:'rf',hz:q[0],vi:q[2],o:shuf(op.map((x,j)=>({h:'<span class="hzf">'+esc(x[0])+'</span><i class="opy">'+esc(x[1])+'</i>',ok:j===0}))),key:q[0].replace('___',op[0][0])+' · '+q[2]})});
  SN.forEach(s=>{if(s.tok.length<3)return;const j=1+Math.floor(Math.random()*(s.tok.length-1)),ans=s.tok[j];const others=shuf(W.filter(w=>w.hz!==ans&&w.hz.length===ans.length)).slice(0,2);if(others.length<2)return;
   out.rf.push({ty:'rf',hz:s.tok.map((x,i)=>i===j?'___':x).join(''),vi:s.vi,o:shuf([{h:'<span class="hzf">'+esc(ans)+'</span>',ok:true}].concat(others.map(w=>({h:'<span class="hzf">'+esc(w.hz)+'</span><i class="opy">'+esc(w.py)+'</i>',ok:false})))),key:s.hz+' · '+s.vi})});
  const L=[],R=[];
  for(const ty of ['lp','lq','lm'])L.push(...shuf(out[ty]).slice(0,want[ty]));
  for(const ty of ['rp','rq','rf'])R.push(...shuf(out[ty]).slice(0,want[ty]));
  const fill=(arr,types,n)=>{for(const ty of types)for(const q of shuf(out[ty]))if(arr.length<n&&!arr.includes(q))arr.push(q)};
  fill(L,['lq','lm','lp'],t.n/2);fill(R,['rf','rq','rp'],t.n/2);
  L.forEach(q=>q.sec='l');R.forEach(q=>q.sec='r');
  return L.concat(R);
 }
 function bar(){const p=Math.round(pos/qs.length*100);return '<div class="lp-top"><button class="lp-x" data-tp="quit" aria-label="Thoát"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="lp-bar"><i style="width:'+Math.max(4,p)+'%"></i></div><span class="lp-combo">'+(pos+1)+'/'+qs.length+'</span></div>'}
 const play=t=>'<button class="lp-play" data-tsay="'+esc(t)+'" aria-label="Nghe lại"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg></button>';
 function show(){
  if(pos>=qs.length)return finish();
  const q=qs[pos];ans=null;locked=false;q.plays=0;
  const sec=q.sec==='l'?'Phần nghe':'Phần đọc',n=qs.filter(x=>x.sec===q.sec),k=n.indexOf(q)+1;
  let body='<p class="tp-sec">'+sec+' · câu '+k+'/'+n.length+'</p><p class="lp-k">'+PART[q.ty]+'</p>';
  if(q.say)body+=play(q.say)+'<p class="st">Nghe tối đa 2 lần, như đề thật.</p>';
  if(q.ty==='rp')body+='<div class="lp-hz">'+esc(q.hz)+'</div><div class="py">'+esc(q.py)+'</div>';
  if(q.ty==='rq')body+='<div class="lp-hz sm">'+esc(q.hz)+'</div><div class="py">'+esc(q.py)+'</div>';
  if(q.ty==='rf')body+='<div class="lp-hz sm gq">'+esc(q.hz).replace('___','<u>?</u>')+'</div><div class="lp-q">'+esc(q.vi)+'</div>';
  const pic=q.ty==='lp'||q.ty==='rp',txt=q.ty==='lm';
  body+='<div class="lp-opts'+(pic?' tp-pic':'')+'">'+q.o.map((o,i)=>'<button class="lp-o'+(pic||txt?'':' hzo sent')+'" data-to="'+i+'">'+o.h+'</button>').join('')+'</div>';
  el.innerHTML=bar()+'<div class="lp-body">'+body+'</div>';
  if(q.say)sayQ(q);
 }
 function sayQ(q){if(q.plays>=2)return;q.plays++;ctx.say(q.say);const b=el.querySelector('[data-tsay]');if(b&&q.plays>=2)b.disabled=true}
 function finish(){
  const sc=s=>{const a=qs.filter(q=>q.sec===s);return a.length?Math.round(a.filter(q=>q.right).length/a.length*100):0};
  const l=sc('l'),r=sc('r'),tot=Math.round((l+r)/2),pass=tot>=60;
  const res={id:T.id,d:ctx.today||'',l,r,tot,pass,wrong:qs.filter(q=>!q.right).map(q=>q.key),words:qs.filter(q=>!q.right&&q.w).map(q=>q.w)};
  const hist=(ctx.tests&&ctx.tests())||{};const all=JSON.parse(JSON.stringify(hist));(all[T.id]=all[T.id]||[]).push({d:res.d,l,r,tot});
  el.innerHTML='<div class="lp-body lp-end">'+(ctx.bao?ctx.bao(pass?'happy':''):'')+'<h2>'+esc(T.t)+'</h2><div class="tp-score'+(pass?' ok':'')+'"><b>'+tot+'</b><span>/100 · '+(pass?'ĐẠT':'chưa đạt (cần 60)')+'</span></div>'+
   '<div class="lp-sum"><div><b>'+l+'</b>điểm nghe</div><div><b>'+r+'</b>điểm đọc</div></div>'+chart(all)+
   (res.wrong.length?'<div class="tp-wrong"><b>Câu làm sai ('+res.wrong.length+')</b>'+res.wrong.map(x=>'<p class="hzf">'+esc(x)+'</p>').join('')+'</div>':'<p>Không sai câu nào!</p>')+
   '<p class="st">'+(pass?'Thi thật HSK1 cũng cần 120/200 điểm, tức 60%. Bạn đang đúng hướng.':'Xem lại các câu sai, học lại bài có nhiều câu sai, vài ngày sau làm lại.')+'</p></div><div class="lp-foot"><button class="btn gold wide" data-tp="done">Xong</button></div>';
  ctx._res=res;try{ctx.sfx&&ctx.sfx('done');pass&&ctx.cheer&&ctx.cheer()}catch(e){}
 }
 function chart(all){
  const pts=[];for(const c of CHECKS)for(const a of all[c.id]||[])pts.push({c:c.id,d:a.d,v:a.tot});
  pts.sort((a,b)=>String(a.d).localeCompare(String(b.d)));if(!pts.length)return '';
  const W=300,H=130,px=i=>pts.length<2?W/2:20+i*(W-40)/(pts.length-1),py=v=>H-20-v*(H-40)/100;
  const line=pts.map((p,i)=>(i?'L':'M')+px(i).toFixed(1)+' '+py(p.v).toFixed(1)).join('');
  return '<div class="tp-chart"><b>Điểm qua các lần kiểm tra</b><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Điểm các lần kiểm tra">'+
   '<line x1="10" x2="'+(W-10)+'" y1="'+py(60)+'" y2="'+py(60)+'" stroke="var(--jade)" stroke-dasharray="4 4" stroke-width="1.5"/><text x="'+(W-12)+'" y="'+(py(60)-4)+'" text-anchor="end" font-size="11" fill="var(--jaded)">đạt 60</text>'+
   (pts.length>1?'<path d="'+line+'" fill="none" stroke="var(--red)" stroke-width="2.5"/>':'')+
   pts.map((p,i)=>'<circle cx="'+px(i)+'" cy="'+py(p.v)+'" r="4.5" fill="var(--red)"/><text x="'+px(i)+'" y="'+(py(p.v)-9)+'" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">'+p.v+'</text><text x="'+px(i)+'" y="'+(H-4)+'" text-anchor="middle" font-size="10" fill="var(--soft)">'+p.c.toUpperCase()+'</text>').join('')+'</svg></div>';
 }
 function open(t,c){ctx=c;T=t;qs=build(t);pos=0;el=document.getElementById('lp');el.hidden=false;document.body.style.overflow='hidden';show()}
 function close(){if(el){el.hidden=true;el.innerHTML=''}document.body.style.overflow=''}
 document.addEventListener('click',e=>{
  if(!el||el.hidden||!qs)return;
  const s=e.target.closest('[data-tsay]');if(s){sayQ(qs[pos]);return}
  const o=e.target.closest('[data-to]');
  if(o&&!locked){locked=true;const q=qs[pos];const i=+o.dataset.to;q.right=!!q.o[i].ok;o.classList.add('sel');ctx.sfx&&ctx.sfx('tap');setTimeout(()=>{pos++;show()},380);return}
  const a=e.target.closest('[data-tp]');if(!a)return;
  if(a.dataset.tp==='quit'){qs=null;close();return}
  if(a.dataset.tp==='done'){const r=ctx._res;qs=null;close();ctx.onDone&&ctx.onDone(r)}
 });
 return{open,close,chart,build};
})();
