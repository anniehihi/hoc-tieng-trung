/* Khoá học tích hợp: dữ liệu bài + bộ chạy bài (giống app học: thẻ từ, trắc nghiệm, nghe chọn, xếp câu, luyện nói).
   Từ: "chữ|pinyin|nghĩa". Câu: "từ/từ/từ|pinyin|nghĩa". */
window.COURSE = [
 {id:'p1',kind:'py',t:'Bốn thanh điệu',w:['妈|mā|mẹ (thanh 1: cao, ngang)','麻|má|tê (thanh 2: lên như dấu sắc)','马|mǎ|ngựa (thanh 3: xuống rồi lên)','骂|mà|mắng (thanh 4: rơi mạnh)','八|bā|tám','拔|bá|nhổ','把|bǎ|cầm, nắm','爸|bà|bố']},
 {id:'p2',kind:'py',t:'Thanh mẫu b p m f d t n l',w:['爸|bà|bố (b không bật hơi)','怕|pà|sợ (p bật hơi mạnh)','米|mǐ|gạo','飞|fēi|bay','大|dà|to (d không bật hơi)','他|tā|anh ấy (t bật hơi)','你|nǐ|bạn','来|lái|đến']},
 {id:'p3',kind:'py',t:'Thanh mẫu g k h j q x',w:['哥|gē|anh trai','可|kě|có thể (k bật hơi)','喝|hē|uống','鸡|jī|gà (j gần "ch" nhẹ)','七|qī|bảy (q bật hơi)','西|xī|phía tây (x gần "x" mỏng)','家|jiā|nhà','去|qù|đi (q + ü)']},
 {id:'p4',kind:'py',t:'Âm uốn lưỡi zh ch sh r và z c s',w:['知|zhī|biết (uốn lưỡi)','吃|chī|ăn (uốn lưỡi, bật hơi)','是|shì|là (uốn lưỡi)','日|rì|ngày','字|zì|chữ (đầu lưỡi thẳng)','次|cì|lần (bật hơi)','四|sì|bốn','茶|chá|trà']},
 {id:'p5',kind:'py',t:'Vận mẫu',w:['爱|ài|yêu','北|běi|phía bắc','好|hǎo|tốt','口|kǒu|miệng','安|ān|yên ổn','门|mén|cửa','忙|máng|bận','冷|lěng|lạnh','中|zhōng|giữa','绿|lǜ|xanh lá (ü)']},
 {id:'p6',kind:'py',t:'Biến điệu khi nói',w:['你好|ní hǎo|xin chào (3+3 đọc thành 2+3)','很好|hén hǎo|rất tốt (3+3 → 2+3)','不是|bú shì|không phải (不 trước thanh 4 → bú)','不要|bú yào|không cần','一个|yí gè|một cái (一 trước thanh 4 → yí)','一起|yì qǐ|cùng nhau (一 trước thanh 3 → yì)']},
 {"id":"h1","kind":"hsk","b":1,"bt":"AI小语，你好！","t":"Chào hỏi","w":["你|nǐ|bạn","好|hǎo|tốt, khoẻ","您|nín|ngài (lịch sự)","你们|nǐmen|các bạn","我|wǒ|tôi","我们|wǒmen|chúng tôi","谢谢|xièxie|cảm ơn","不客气|bú kèqi|đừng khách sáo","对不起|duìbuqǐ|xin lỗi","没关系|méi guānxi|không sao","再见|zàijiàn|tạm biệt"],"s":["你/好|nǐ hǎo|Xin chào.","你们/好|nǐmen hǎo|Chào các bạn.","谢谢/你|xièxie nǐ|Cảm ơn bạn.","您/好|nín hǎo|Chào ngài."]},
 {"id":"h2","kind":"hsk","b":2,"bt":"我叫李文","t":"Tên của tôi","w":["请问|qǐngwèn|xin hỏi","你|nǐ|bạn","叫|jiào|tên là, gọi","什么|shénme|cái gì","名字|míngzi|tên","我|wǒ|tôi","不|bù|không","是|shì|là","对不起|duìbuqǐ|xin lỗi","没事|méishì|không sao","很|hěn|rất","高兴|gāoxìng|vui","认识|rènshi|quen biết","也|yě|cũng","姓|xìng|họ (là)"],"s":["我/叫/阮/明|wǒ jiào Ruǎn Míng|Tôi tên là Nguyễn Minh.","你/叫/什么/名字|nǐ jiào shénme míngzi|Bạn tên là gì?","认识/你/很/高兴|rènshi nǐ hěn gāoxìng|Rất vui được quen bạn.","他/姓/王|tā xìng Wáng|Anh ấy họ Vương."],"book":14},
 {"id":"h3","kind":"hsk","b":3,"bt":"我是中国人","t":"Quốc tịch","w":["人|rén|người","的|de|của","中国|Zhōngguó|Trung Quốc","法国|Fǎguó|nước Pháp","中文|Zhōngwén|tiếng Trung","她|tā|cô ấy","这|zhè|này, đây","谁|shéi|ai","女朋友|nǚpéngyou|bạn gái","哪|nǎ|nào","国|guó|nước","喂|wèi|alô","姐姐|jiějie|chị gái","工作|gōngzuò|công việc","还|hái|còn, vẫn","忙|máng|bận","吗|ma|không? (cuối câu hỏi)","对|duì|đúng","太|tài|quá","我们|wǒmen|chúng tôi","想|xiǎng|muốn, nhớ","越南|Yuènán|Việt Nam","学生|xuésheng|học sinh","老师|lǎoshī|thầy cô giáo"],"s":["我/是/越南/人|wǒ shì Yuènán rén|Tôi là người Việt Nam.","你/是/中国/人/吗|nǐ shì Zhōngguó rén ma|Bạn là người Trung Quốc à?","她/是/我/的/朋友|tā shì wǒ de péngyou|Cô ấy là bạn của tôi.","我/不/是/老师|wǒ bú shì lǎoshī|Tôi không phải giáo viên."],"book":21},
 {"id":"h4","kind":"hsk","b":4,"bt":"我有两个孩子","t":"Gia đình và số đếm","w":["有|yǒu|có","多少|duōshao|bao nhiêu","个|gè|cái, người (lượng từ)","哥哥|gēge|anh trai","呢|ne|thì sao? (hỏi lại)","没有|méiyǒu|không có","家|jiā|gia đình","几|jǐ|mấy","口|kǒu|miệng","爸爸|bàba|bố","妈妈|māma|mẹ","妹妹|mèimei|em gái","和|hé|và","儿子|érzi|con trai","孩子|háizi|con, đứa trẻ","女儿|nǚ'ér|con gái","岁|suì|tuổi","他|tā|anh ấy","今年|jīnnián|năm nay","多|duō|bao (nhiêu)","大|dà|lớn (tuổi)","两|liǎng|hai (khi đếm đồ vật)","三|sān|ba"],"s":["我/有/两/个/孩子|wǒ yǒu liǎng gè háizi|Tôi có hai đứa con.","你/有/几/个/孩子|nǐ yǒu jǐ gè háizi|Bạn có mấy đứa con?","我/没有/儿子|wǒ méiyǒu érzi|Tôi không có con trai.","我/妈妈/有/三/个/孩子|wǒ māma yǒu sān gè háizi|Mẹ tôi có ba người con."],"book":21},
 {"id":"h5","kind":"hsk","b":5,"bt":"今天我休息","t":"Ngày tháng và nghỉ ngơi","w":["今天|jīntiān|hôm nay","号|hào|ngày (trong tháng)","月|yuè|tháng","日|rì|ngày","星期|xīngqī|tuần, thứ","星期日|Xīngqīrì|Chủ nhật","星期天|Xīngqītiān|Chủ nhật","休息|xiūxi|nghỉ ngơi","做|zuò|làm, nấu","面条儿|miàntiáor|mì sợi","饺子|jiǎozi|sủi cảo","菜|cài|món ăn","下班|xiàbān|tan làm","新|xīn|mới","电脑|diànnǎo|máy tính","真|zhēn|thật là","好看|hǎokàn|hay, đẹp","喜欢|xǐhuan|thích","它|tā|nó (con vật, đồ vật)","六|liù|sáu","会|huì|biết (làm)","说|shuō|nói","汉语|Hànyǔ|tiếng Trung"],"s":["今天/星期天|jīntiān xīngqītiān|Hôm nay là Chủ nhật.","今天/我/休息|jīntiān wǒ xiūxi|Hôm nay tôi nghỉ.","明天/几/号|míngtiān jǐ hào|Mai là ngày mấy?","你/会/说/汉语/吗|nǐ huì shuō Hànyǔ ma|Bạn biết nói tiếng Trung không?"],"book":19},
 {"id":"h6","kind":"hsk","b":6,"bt":"你的手机号是多少？","t":"Số điện thoại","w":["手机|shǒujī|điện thoại di động","电话|diànhuà|điện thoại; cuộc gọi","号|hào|số","明天|míngtiān|ngày mai","去|qù|đi","哪儿|nǎr|ở đâu","超市|chāoshì|siêu thị","买|mǎi|mua","东西|dōngxi|đồ, đồ vật","些|xiē|một vài, một ít","牛奶|niúnǎi|sữa bò","吃|chī|ăn","晚饭|wǎnfàn|bữa tối","那边|nàbiān|bên kia","包子|bāozi|bánh bao","非常|fēicháng|vô cùng, rất","好吃|hǎochī|ngon","米饭|mǐfàn|cơm","怎么|zěnme|thế nào, làm sao","坐|zuò|đi (xe, tàu)","出租车|chūzūchē|taxi","西安饭店|Xī'ān Fàndiàn|nhà hàng Tây An","零|líng|số không","五|wǔ|năm","二|èr|hai","商店|shāngdiàn|cửa hàng","打电话|dǎ diànhuà|gọi điện thoại"],"s":["你/的/手机号/是/多少|nǐ de shǒujīhào shì duōshao|Số điện thoại của bạn là bao nhiêu?","我/想/去/商店/买/东西|wǒ xiǎng qù shāngdiàn mǎi dōngxi|Tôi muốn đi cửa hàng mua đồ.","你/怎么/去|nǐ zěnme qù|Bạn đi bằng gì?","我/想/打电话|wǒ xiǎng dǎdiànhuà|Tôi muốn gọi điện."],"book":22},
 {"id":"h7","kind":"hsk","b":7,"bt":"我晚上六点半下班","t":"Giờ giấc","w":["现在|xiànzài|bây giờ","点|diǎn|giờ","早上|zǎoshang|buổi sáng sớm","上午|shàngwǔ|buổi sáng","分|fēn|phút","课|kè|tiết học, bài học","下午|xiàwǔ|buổi chiều","见|jiàn|gặp","吧|ba|nhé, nhỉ (cuối câu)","电影院|diànyǐngyuàn|rạp chiếu phim","看|kàn|xem, nhìn","电影|diànyǐng|phim","事|shì|việc","上课|shàngkè|lên lớp","呢|ne|đấy, đang (cuối câu kể)","半|bàn|rưỡi, một nửa","下课|xiàkè|tan học","在|zài|ở (đâu đó)","家|jiā|nhà","里|li|trong","晚上|wǎnshang|buổi tối","医院|yīyuàn|bệnh viện","上班|shàngbān|đi làm","店|diàn|cửa hàng","菜|cài|rau","分钟|fēnzhōng|phút (khoảng thời gian)","后|hòu|sau, sau khi","十|shí|mười","九|jiǔ|chín"],"s":["我/晚上/六/点/半/下班|wǒ wǎnshang liù diǎn bàn xiàbān|Tôi tan làm lúc 6 rưỡi tối.","现在/几/点|xiànzài jǐ diǎn|Bây giờ mấy giờ?","你/几/点/上班|nǐ jǐ diǎn shàngbān|Mấy giờ bạn đi làm?","我/上午/九/点/上班|wǒ shàngwǔ jiǔ diǎn shàngbān|Tôi đi làm lúc 9 giờ sáng."],"book":27},
 {"id":"h8","kind":"hsk","b":8,"bt":"我爸爸也在医院工作","t":"Nơi làm việc","w":["房间|fángjiān|phòng","外|wài|bên ngoài","只|zhī|con (lượng từ cho con vật)","小|xiǎo|nhỏ","猫|māo|con mèo","没|méi|không, chưa","看见|kànjiàn|nhìn thấy","桌子|zhuōzi|cái bàn","下|xià|dưới","漂亮|piàoliang|đẹp","在|zài|ở, tại","学校|xuéxiào|trường học","书店|shūdiàn|hiệu sách","前|qián|phía trước","到|dào|đến","午饭|wǔfàn|bữa trưa","饭|fàn|cơm, bữa ăn","大|dà|to, lớn","病人|bìngrén|bệnh nhân","多|duō|nhiều","医生|yīshēng|bác sĩ","工作|gōngzuò|làm việc","胡医生|Hú yīshēng|bác sĩ Hồ","能|néng|có thể, được","公司|gōngsī|công ty"],"s":["我/爸爸/也/在/医院/工作|wǒ bàba yě zài yīyuàn gōngzuò|Bố tôi cũng làm việc ở bệnh viện.","你/在/哪儿/工作|nǐ zài nǎr gōngzuò|Bạn làm việc ở đâu?","我/能/坐/这儿/吗|wǒ néng zuò zhèr ma|Tôi ngồi đây được không?","我/在/公司/工作|wǒ zài gōngsī gōngzuò|Tôi làm việc ở công ty."],"book":23},
 {"id":"h9","kind":"hsk","b":9,"bt":"我明天上午在学校学习","t":"Học ở trường","w":["前边|qiánbian|phía trước","边|bian|bên, phía","家|jiā|(lượng từ cho cửa hàng, công ty)","那个|nàge|cái kia","外边|wàibian|bên ngoài","椅子|yǐzi|cái ghế","上|shang|trên","本|běn|quyển","书|shū|sách","那|nà|kia, đó","学习|xuéxí|học tập","做|zuò|làm (việc gì)","白天|báitiān|ban ngày","读书|dúshū|đọc sách, đi học","和|hé|cùng với","朋友|péngyou|bạn bè","唱|chàng|hát","歌|gē|bài hát","好听|hǎotīng|hay (nghe hay)","电视|diànshì|ti vi","狗|gǒu|con chó","玩|wán|chơi","教室|jiàoshì|phòng học","第|dì|thứ (số thứ tự)"],"s":["我/明天/上午/在/学校/学习|wǒ míngtiān shàngwǔ zài xuéxiào xuéxí|Sáng mai tôi học ở trường.","桌子/上/有/一/本/书|zhuōzi shang yǒu yì běn shū|Trên bàn có một quyển sách.","教室/里/有/几/个/学生|jiàoshì li yǒu jǐ gè xuésheng|Trong lớp có mấy học sinh?","我/第/一/次/上课|wǒ dì yī cì shàngkè|Lần đầu tôi lên lớp."],"book":22},
 {"id":"h10","kind":"hsk","b":10,"bt":"这儿的苹果真便宜！","t":"Mua sắm và giá cả","w":["杯子|bēizi|cái cốc","售货员|shòuhuòyuán|nhân viên bán hàng","这边|zhèbiān|bên này","钱|qián|tiền","这些|zhèxiē|những cái này","块|kuài|đồng (tệ)","那些|nàxiē|những cái kia","这儿|zhèr|ở đây","水果|shuǐguǒ|hoa quả","少|shǎo|ít","斤|jīn|cân (nửa ký)","苹果|píngguǒ|quả táo","便宜|piányi|rẻ","商店|shāngdiàn|cửa hàng","衣服|yīfu|quần áo","件|jiàn|chiếc (lượng từ cho áo, việc)","元|yuán|đồng tệ (viết)","怎么样|zěnmeyàng|thế nào","贵|guì|đắt","穿|chuān|mặc","女|nǚ|nữ","男|nán|nam","那儿|nàr|ở kia"],"s":["这儿/的/苹果/真/便宜|zhèr de píngguǒ zhēn piányi|Táo ở đây rẻ thật!","苹果/多少/钱/一/斤|píngguǒ duōshao qián yì jīn|Táo bao nhiêu tiền một cân?","五/块/一/斤|wǔ kuài yì jīn|Năm tệ một cân.","这/个/苹果/怎么样|zhè ge píngguǒ zěnmeyàng|Quả táo này thế nào?"],"book":23},
 {"id":"h11","kind":"hsk","b":11,"bt":"我读大学呢","t":"Đang học gì","w":["时候|shíhou|lúc, khi","饭店|fàndiàn|nhà hàng; khách sạn","知道|zhīdào|biết","正在|zhèngzài|đang","找|zhǎo|tìm","开车|kāichē|lái xe","车|chē|xe","在|zài|đang","读|dú|đọc; học (ở trường)","大学|dàxué|đại học","大学生|dàxuéshēng|sinh viên","学|xué|học","医|yī|y, ngành y","弟弟|dìdi|em trai","起床|qǐchuáng|thức dậy, ra khỏi giường","睡觉|shuìjiào|ngủ","睡|shuì|ngủ","那里|nàlǐ|chỗ kia","哪里|nǎlǐ|ở đâu","昨天|zuótiān|hôm qua","问|wèn|hỏi","对|duì|đối với, với","说|shuō|nói","小朋友|xiǎopéngyǒu|bạn nhỏ, trẻ em","同学|tóngxué|bạn học","写|xiě|viết"],"s":["我/读/大学/呢|wǒ dú dàxué ne|Tôi đang học đại học.","你/是/不/是/学生|nǐ shì bu shì xuésheng|Bạn có phải học sinh không?","他/正在/看/电视|tā zhèngzài kàn diànshì|Anh ấy đang xem ti vi.","我/要/学/汉字|wǒ yào xué Hànzì|Tôi muốn học chữ Hán."],"book":24},
 {"id":"h12","kind":"hsk","b":12,"bt":"昨天下雪了","t":"Thời tiết","w":["天气|tiānqì|thời tiết","这里|zhèlǐ|chỗ này, ở đây","天|tiān|trời, thời tiết","了|le|rồi (thay đổi)","雨|yǔ|mưa","有点儿|yǒudiǎnr|hơi, có chút","觉得|juéde|cảm thấy","冷|lěng|lạnh","下|xià|rơi (mưa, tuyết)","雪|xuě|tuyết","来|lái|đến","公司|gōngsī|công ty","生病|shēngbìng|bị ốm","看病|kànbìng|đi khám bệnh","病|bìng|ốm, bệnh","药|yào|thuốc","回|huí|về, quay về","再|zài|rồi mới","喝|hē|uống","热|rè|nóng","水|shuǐ|nước"],"s":["昨天/下/雪/了|zuótiān xià xuě le|Hôm qua tuyết rơi rồi.","今天/太/冷/了|jīntiān tài lěng le|Hôm nay lạnh quá!","明天/天气/怎么样|míngtiān tiānqì zěnmeyàng|Ngày mai thời tiết thế nào?","你/要/多/穿/衣服|nǐ yào duō chuān yīfu|Bạn phải mặc nhiều áo vào."],"book":21},
 {"id":"h13","kind":"hsk","b":13,"bt":"请给我一杯茶","t":"Ăn uống","w":["再|zài|lại, nữa","问题|wèntí|câu hỏi, vấn đề","卖|mài|bán","服务员|fúwùyuán|nhân viên phục vụ","女士|nǚshì|quý bà, chị","请|qǐng|mời, làm ơn","坐|zuò|ngồi","给|gěi|cho, đưa","杯|bēi|cốc, ly","要|yào|muốn, gọi (món)","早饭|zǎofàn|bữa sáng","这个|zhège|cái này","面包|miànbāo|bánh mì","鸡蛋|jīdàn|trứng gà","先生|xiānsheng|ông, anh (lịch sự)","一半|yíbàn|một nửa","茶|chá|trà","咖啡|kāfēi|cà phê","饭馆|fànguǎn|quán ăn","可以|kěyǐ|có thể, được"],"s":["请/给/我/一/杯/茶|qǐng gěi wǒ yì bēi chá|Làm ơn cho tôi một cốc trà.","我/可以/看/一下/吗|wǒ kěyǐ kàn yíxià ma|Tôi xem một chút được không?","你/想/喝/什么|nǐ xiǎng hē shénme|Bạn muốn uống gì?","我/想/吃/中国/菜|wǒ xiǎng chī Zhōngguó cài|Tôi muốn ăn món Trung Quốc."],"book":17},
 {"id":"h14","kind":"hsk","b":14,"bt":"我看了一个电影","t":"Đã làm gì","w":["上|shàng|lên (xe, tàu)","火车|huǒchē|tàu hoả","中午|zhōngwǔ|buổi trưa","开|kāi|(xe) chạy, khởi hành","有些|yǒuxiē|một số","有的|yǒude|có cái, có người","了|le|đã (xong việc)","写|xiě|viết","都|dōu|đều","听见|tīngjiàn|nghe thấy","不要|búyào|không cần","说话|shuōhuà|nói chuyện","听|tīng|nghe","哪些|nǎxiē|những cái nào","字|zì|chữ (đầu lưỡi thẳng)","汉语|Hànyǔ|tiếng Trung","汉字|Hànzì|chữ Hán","明年|míngnián|năm sau","中学|zhōngxué|trung học","小学|xiǎoxué|tiểu học","中学生|zhōngxuéshēng|học sinh trung học","小学生|xiǎoxuéshēng|học sinh tiểu học","上学|shàngxué|đi học","他们|tāmen|họ, bọn họ","她们|tāmen|họ (nữ)","它们|tāmen|chúng nó (vật)","晚|wǎn|muộn"],"s":["我/看/了/一/个/电影|wǒ kàn le yí gè diànyǐng|Tôi đã xem một bộ phim.","我们/都/是/学生|wǒmen dōu shì xuésheng|Chúng tôi đều là học sinh.","我/和/朋友/见/了/面|wǒ hé péngyou jiàn le miàn|Tôi đã gặp bạn.","我们/一起/去/唱歌/吧|wǒmen yìqǐ qù chànggē ba|Chúng mình cùng đi hát nhé!"],"book":27},
 {"id":"h15","kind":"hsk","b":15,"bt":"大兴机场见！","t":"Đi lại","w":["爱|ài|yêu","哪个|nǎge|cái nào","去年|qùnián|năm ngoái","男朋友|nánpéngyou|bạn trai","几|jǐ|vài","年|nián|năm","好玩儿|hǎowánr|vui, thú vị","西安|Xī'ān|Tây An","北京|Běijīng|Bắc Kinh","飞机|fēijī|máy bay","要|yào|cần, mất (thời gian)","小时|xiǎoshí|giờ, tiếng đồng hồ","家人|jiārén|người nhà","时间|shíjiān|thời gian","机场|jīchǎng|sân bay","接|jiē|đón","住|zhù|ở, sống","早|zǎo|sớm","那|nà|vậy thì","大兴机场|Dàxīng Jīchǎng|sân bay Đại Hưng","上海|Shànghǎi|Thượng Hải"],"s":["大兴/机场/见|Dàxīng jīchǎng jiàn|Hẹn gặp ở sân bay Đại Hưng!","我/坐/飞机/去/北京|wǒ zuò fēijī qù Běijīng|Tôi đi máy bay đến Bắc Kinh.","我/想/去/北京/还/想/去/上海|wǒ xiǎng qù Běijīng hái xiǎng qù Shànghǎi|Tôi muốn đi Bắc Kinh, còn muốn đi Thượng Hải.","你/什么/时候/到|nǐ shénme shíhou dào|Khi nào bạn đến?"],"book":20}
];

/* Âm Hán Việt từng chữ: người Việt nhớ từ nhanh hơn nhiều khi thấy 再见 = tái kiến. */
window.HV = {"问":"vấn","事":"sự","法":"pháp","文":"văn","妹":"muội","条":"điều","饺":"giáo","新":"tân","它":"tha","超":"siêu","市":"thị","牛":"ngưu","奶":"nãi","边":"biên","包":"bao","非":"phi","常":"thường","早":"tảo","房":"phòng","外":"ngoại","只":"chích","病":"bệnh","胡":"hồ","白":"bạch","售":"thụ","货":"hoá","员":"viên","件":"kiện","元":"nguyên","男":"nam","道":"đạo","找":"trảo","弟":"đệ","床":"sàng","得":"đắc","药":"dược","题":"đề","卖":"mại","务":"vụ","士":"sĩ","蛋":"đản","接":"tiếp","姓":"tính","两":"lưỡng","孩":"hài","休":"hưu","息":"tức","手":"thủ","零":"linh","半":"bán","晚":"vãn","班":"ban","公":"công","司":"ti","课":"khoá","教":"giáo","室":"thất","第":"đệ","真":"chân","便":"tiện","宜":"nghi","贵":"quý","斤":"cân","正":"chính","雪":"tuyết","穿":"xuyên","给":"cấp","咖":"ca","啡":"phi","以":"dĩ","唱":"xướng","歌":"ca","玩":"ngoạn","场":"trường","到":"đáo","还":"hoàn","间":"gian","海":"hải","本":"bản","也":"dã","吧":"ba","妈":"ma","麻":"ma","马":"mã","骂":"mạ","八":"bát","拔":"bạt","把":"bả","爸":"ba","怕":"phạ","米":"mễ","飞":"phi","大":"đại","他":"tha","你":"nhĩ","来":"lai","哥":"ca","可":"khả","喝":"hát","鸡":"kê","七":"thất","西":"tây","家":"gia","去":"khứ","知":"tri","吃":"cật","是":"thị","日":"nhật","字":"tự","次":"thứ","四":"tứ","茶":"trà","爱":"ái","北":"bắc","好":"hảo","口":"khẩu","安":"an","门":"môn","忙":"mang","冷":"lãnh","中":"trung","绿":"lục","很":"ngận","不":"bất","要":"yếu","一":"nhất","个":"cá","起":"khởi","您":"nâm","们":"môn","谢":"tạ","客":"khách","气":"khí","对":"đối","没":"một","关":"quan","系":"hệ","再":"tái","见":"kiến","我":"ngã","叫":"khiếu","什":"thập","么":"ma","名":"danh","人":"nhân","国":"quốc","越":"việt","南":"nam","她":"tha","吗":"ma","呢":"ni","二":"nhị","三":"tam","五":"ngũ","六":"lục","九":"cửu","十":"thập","几":"kỷ","岁":"tuế","有":"hữu","儿":"nhi","子":"tử","女":"nữ","和":"hòa","今":"kim","天":"thiên","明":"minh","昨":"tạc","年":"niên","月":"nguyệt","号":"hiệu","星":"tinh","期":"kỳ","学":"học","校":"hiệu","看":"khán","想":"tưởng","饭":"phạn","菜":"thái","水":"thủy","果":"quả","苹":"bình","杯":"bôi","馆":"quán","买":"mãi","钱":"tiền","块":"khối","多":"đa","少":"thiểu","商":"thương","店":"điếm","这":"giá","那":"na","衣":"y","服":"phục","东":"đông","太":"thái","漂":"phiêu","亮":"lượng","现":"hiện","在":"tại","点":"điểm","分":"phân","钟":"chung","时":"thời","候":"hậu","上":"thượng","午":"ngọ","下":"hạ","回":"hồi","睡":"thụy","觉":"giác","工":"công","作":"tác","哪":"na","医":"y","院":"viện","生":"sinh","住":"trú","京":"kinh","里":"lý","前":"tiền","面":"diện","后":"hậu","怎":"chẩm","样":"dạng","热":"nhiệt","雨":"vũ","会":"hội","喜":"hỉ","欢":"hoan","了":"liễu","坐":"tọa","出":"xuất","租":"tô","车":"xa","机":"cơ","火":"hỏa","站":"trạm","能":"năng","开":"khai","朋":"bằng","友":"hữu","同":"đồng","老":"lão","师":"sư","习":"tập","汉":"hán","语":"ngữ","认":"nhận","识":"thức","高":"cao","兴":"hứng","写":"tả","读":"độc","说":"thuyết","电":"điện","影":"ảnh","视":"thị","脑":"não","打":"đả","话":"thoại","听":"thính","做":"tố","狗":"cẩu","猫":"miêu","小":"tiểu","桌":"trác","椅":"ỷ","书":"thư","谁":"thùy","的":"đích","都":"đô","先":"tiên","姐":"tỷ","请":"thỉnh","喂":"uy","些":"ta"};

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
 h1:{"can":"Chào hỏi, cảm ơn, xin lỗi và tạm biệt","c":[["你好 = 你 + 好","Nghĩa đen là \"bạn tốt\". Với sếp, khách hoặc người lớn tuổi, nói 您好 nín hǎo cho lịch sự."],["Nhớ biến điệu","你好 viết nǐ hǎo nhưng đọc ní hǎo, vì hai thanh 3 đi liền nhau (bạn đã học ở bài pinyin)."],["Mẹo Hán Việt","谢谢 = \"tạ tạ\", 再见 = \"tái kiến\" (gặp lại), 对不起 = \"đối bất khởi\", 没关系 = \"một quan hệ\" (không liên quan gì, tức không sao)."]]},
 h2:{"can":"Hỏi tên, nói tên mình, nói \"rất vui được quen bạn\"","c":[["叫 và 姓","叫 + họ tên đầy đủ: 我叫阮明. 姓 chỉ nói họ: 我姓阮."],["Trật tự câu giống tiếng Việt","Ai + làm gì + cái gì. Câu hỏi không đảo: 你叫什么名字? = bạn tên là gì?"],["他 hay 她?","Đọc giống hệt nhau (tā). 他 có bộ nhân 亻 là anh ấy, 她 có bộ nữ 女 là cô ấy."]]},
 h3:{"can":"Nói mình là người nước nào, hỏi \"có phải không\"","c":[["是 = là","Chỉ dùng 是 để nối hai danh từ. Phủ định là 不是, đọc bú shì vì 不 đứng trước thanh 4."],["吗 biến câu kể thành câu hỏi","你是中国人。→ 你是中国人吗? Chỉ thêm 吗, không đổi gì khác."],["的 = của, nhưng đảo ngược","我的朋友 = bạn của tôi. Người sở hữu luôn đứng trước."]]},
 h4:{"can":"Kể nhà mình có ai, có mấy con, đếm từ 1 đến 10","c":[["Lượng từ 个","Số không đứng ngay trước danh từ, phải có 个 ở giữa: 一个孩子, 三个人."],["两 hay 二?","Đọc số đếm (1, 2, 3) thì dùng 二. Nói \"hai cái gì đó\" thì dùng 两: 两个孩子."],["没有, không phải 不有","Phủ định của 有 luôn là 没有. Người mới học hay mắc lỗi này nhất."]]},
 h5:{"can":"Nói hôm nay thứ mấy, ngày mấy, mình nghỉ hay đi làm","c":[["Thứ = 星期 + số","Thứ Hai là 星期一, thứ Bảy là 星期六, Chủ nhật là 星期天. Số lệch 1 so với tiếng Việt."],["Không cần 是","今天星期天 = hôm nay Chủ nhật. Ngày, thứ, tuổi đứng làm vị ngữ luôn."],["会 = biết (do học mà có)","我会说汉语 = tôi biết nói tiếng Trung. Đây là câu bạn sẽ nói được sau 15 bài!"]]},
 h6:{"can":"Đọc số điện thoại, nói muốn đi đâu làm gì","c":[["Số 1 trong số điện thoại đọc yāo","Đọc số điện thoại, số phòng thì số 1 đọc là yāo để khỏi nhầm với 七 qī. Số 0 là 零 líng."],["想 = muốn","想 + động từ: 我想去商店. 想 còn có nghĩa là nhớ: 我想妈妈 = tôi nhớ mẹ."],["Việc nào trước nói trước","去商店买东西 = đi cửa hàng mua đồ. Giống tiếng Việt \"đi chợ mua rau\"."]]},
 h7:{"can":"Hỏi giờ, nói giờ đi làm và tan làm","c":[["Giờ = số + 点","6:30 = 六点半, 9:10 = 九点十分. 2 giờ nói 两点, không nói 二点."],["Từ lớn đến nhỏ, đặt trước động từ","晚上六点 = 6 giờ tối: buổi trước, giờ sau. Cả cụm đứng trước động từ: 我六点下班."],["上 và 下","上班 là đi làm, 下班 là tan làm. Cặp 上/下 còn gặp lại ở 上午/下午 và 上课."]]},
 h8:{"can":"Nói mình làm việc ở đâu, xin phép ngồi","c":[["在 + nơi chốn + động từ","我在公司工作 = tôi làm việc ở công ty. Nơi chốn đứng trước động từ, ngược với tiếng Việt."],["也 đứng sau chủ ngữ","我也是医生. Không nói 也我是医生."],["这儿 / 那儿 / 哪儿","Đây / kia / đâu. Âm \"-r\" cuộn lưỡi là giọng miền Bắc Trung Quốc."]]},
 h9:{"can":"Kể khi nào học ở đâu, tả trên bàn có gì","c":[["Khi nào → ở đâu → làm gì","我明天上午在学校学习. Thứ tự này gần như không bao giờ đổi."],["Ở đâu có gì","桌子上有一本书: nơi chốn đứng đầu câu, thêm 上 (trên), 里 (trong), 下 (dưới)."],["Lượng từ 本","Dùng cho sách vở: 一本书. Mỗi loại đồ vật có lượng từ riêng, 个 là lượng từ dùng chung."]]},
 h10:{"can":"Hỏi giá, khen rẻ chê đắt khi đi chợ","c":[["Không dùng 是 trước tính từ","苹果很便宜. Không nói 苹果是便宜."],["Tiền và cân ở Trung Quốc","块 kuài là đồng tệ trong văn nói. 一斤 = nửa ký (500 g), chợ Trung Quốc tính giá theo 斤."],["这 và 那","这 = này (gần), 那 = kia (xa). 这个 / 那个 = cái này / cái kia."]]},
 h11:{"can":"Nói mình đang làm gì, hỏi \"có phải… không\"","c":[["Hỏi kiểu 是不是","你是不是学生? Ghép \"có\" với \"không\" là thành câu hỏi, không thêm 吗."],["正在 = đang","他正在看电视. Có thể rút gọn thành 在, hoặc chỉ thêm 呢 ở cuối: 我读大学呢."],["要","要 + động từ = muốn làm. 要 + đồ vật = muốn có: 我要这个."]]},
 h12:{"can":"Nói chuyện thời tiết, than \"quá\"","c":[["了 = rồi","下雨了 = mưa rồi. 了 cuối câu báo có tình hình mới."],["太…了 = quá","太冷了 = lạnh quá. Thiếu 了 thì nghe cụt."],["Mưa, tuyết không cần chủ ngữ","下雨, 下雪 nghĩa là trời \"rơi xuống\" mưa, tuyết. Nói thẳng 下雨了."]]},
 h13:{"can":"Gọi đồ uống, gọi món, xin phép lịch sự","c":[["请 = mời, làm ơn","Đặt đầu câu cho lịch sự: 请坐 mời ngồi, 请给我… làm ơn cho tôi…"],["Người nhận trước, đồ vật sau","给我一杯茶: người nhận đứng ngay sau 给."],["一下 làm câu mềm hơn","看一下 = xem qua một chút. Nhờ ai làm gì, thêm 一下 nghe lịch sự hơn."]]},
 h14:{"can":"Kể hôm qua đã làm gì, rủ bạn đi chơi","c":[["了 sau động từ","看了一个电影 = đã xem một bộ phim. Phủ định dùng 没 và bỏ 了: 我没看."],["Từ ly hợp","见面, 睡觉, 唱歌 tách ra được: 见了面, 唱了歌. Nói 和朋友见面, không nói 见面朋友."],["都 = đều","都 đứng sau chủ ngữ, trước động từ: 我们都喜欢."]]},
 h15:{"can":"Nói đi đâu bằng gì, hẹn gặp ở sân bay","c":[["坐 + phương tiện","坐飞机 máy bay, 坐火车 tàu hoả, 坐出租车 taxi. Tự lái xe thì nói 开车."],["…见! = hẹn gặp ở…","大兴机场见 = hẹn gặp ở sân bay Đại Hưng (sân bay mới của Bắc Kinh). 明天见 = mai gặp."],["还 = còn, thêm nữa","我想去北京，还想去上海. Kể thêm việc thứ hai, 还 đặt trước động từ."]]}
};

/* Truyện "Minh sang Thâm Quyến đi làm": mỗi bài HSK1 là một tập. Minh (người Việt), sếp Vương (王经理), Lan Lan (đồng nghiệp). [người nói, chữ Hán, pinyin, nghĩa] */
window.DIALOG = {
 h1:{"t":"Tập 1 · Ngày đầu ở công ty","l":[["Sếp Vương","你们好！","Nǐmen hǎo!","Chào các bạn!"],["Minh","您好！","Nín hǎo!","Chào sếp ạ!"],["Minh","对不起！","Duìbuqǐ!","Xin lỗi! (Minh va vào Lan Lan)"],["Lan Lan","没关系。你好！","Méi guānxi. Nǐ hǎo!","Không sao. Chào bạn!"],["Minh","你好！谢谢你！","Nǐ hǎo! Xièxie nǐ!","Chào bạn! Cảm ơn bạn!"],["Lan Lan","不客气。","Bú kèqi.","Không có gì."]],"q":"Minh va vào Lan Lan và nói 对不起. Lan Lan đáp thế nào?","a":["没关系: không sao","再见: tạm biệt","你们好: chào các bạn"],"n":"Tập sau: Minh hỏi tên cô gái."},
 h2:{"t":"Tập 2 · Cô ấy tên gì?","l":[["Minh","你叫什么名字？","Nǐ jiào shénme míngzi?","Bạn tên là gì?"],["Lan Lan","我叫兰兰。","Wǒ jiào Lánlan.","Mình tên là Lan Lan."],["Minh","我叫阮明。认识你很高兴！","Wǒ jiào Ruǎn Míng. Rènshi nǐ hěn gāoxìng!","Mình là Nguyễn Minh. Rất vui được quen bạn!"],["Lan Lan","认识你很高兴！","Rènshi nǐ hěn gāoxìng!","Rất vui được quen bạn!"],["Minh","他叫什么名字？","Tā jiào shénme míngzi?","Ông ấy tên là gì?"],["Lan Lan","他姓王。","Tā xìng Wáng.","Ông ấy họ Vương."]],"q":"Sếp của Minh họ gì?","a":["王 Wáng: họ Vương","兰 Lán: họ Lan","阮 Ruǎn: họ Nguyễn"],"n":"Tập sau: Minh giới thiệu mình với cả phòng."},
 h3:{"t":"Tập 3 · Giới thiệu với cả phòng","l":[["Sếp Vương","他是阮明。","Tā shì Ruǎn Míng.","Đây là Nguyễn Minh."],["Lan Lan","你是中国人吗？","Nǐ shì Zhōngguó rén ma?","Bạn là người Trung Quốc à?"],["Minh","不是，我是越南人。","Bú shì, wǒ shì Yuènán rén.","Không, mình là người Việt Nam."],["Lan Lan","你是学生吗？","Nǐ shì xuésheng ma?","Bạn là sinh viên à?"],["Minh","不是，我不是学生。","Bú shì, wǒ bú shì xuésheng.","Không, mình không phải sinh viên."],["Sếp Vương","兰兰是你的朋友。","Lánlan shì nǐ de péngyou.","Lan Lan sẽ là bạn của cậu."]],"q":"Minh là người nước nào?","a":["越南人: người Việt Nam","中国人: người Trung Quốc","老师: là giáo viên"],"n":"Tập sau: tấm ảnh trên bàn sếp."},
 h4:{"t":"Tập 4 · Tấm ảnh trên bàn sếp","l":[["Minh","她是谁？","Tā shì shéi?","Cô bé này là ai ạ?"],["Sếp Vương","她是我的女儿。","Tā shì wǒ de nǚ'ér.","Là con gái tôi."],["Minh","您有几个孩子？","Nín yǒu jǐ gè háizi?","Sếp có mấy con ạ?"],["Sếp Vương","我有两个孩子，一个儿子，一个女儿。","Wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ'ér.","Tôi có hai con, một trai một gái."],["Sếp Vương","你有孩子吗？","Nǐ yǒu háizi ma?","Cậu có con chưa?"],["Minh","没有，我没有孩子。","Méiyǒu, wǒ méiyǒu háizi.","Chưa ạ, em chưa có con."]],"q":"Sếp Vương có mấy người con?","a":["两个: hai con","一个: một con","三个: ba con"],"n":"Tập sau: cuối tuần đầu tiên."},
 h5:{"t":"Tập 5 · Cuối tuần đầu tiên","l":[["Lan Lan","今天星期六，你休息吗？","Jīntiān xīngqīliù, nǐ xiūxi ma?","Hôm nay thứ Bảy, bạn có nghỉ không?"],["Minh","我今天休息。明天几号？","Wǒ jīntiān xiūxi. Míngtiān jǐ hào?","Hôm nay mình nghỉ. Mai là ngày mấy?"],["Lan Lan","明天八号，星期天。","Míngtiān bā hào, xīngqītiān.","Mai mùng 8, Chủ nhật."],["Lan Lan","你很会说汉语！","Nǐ hěn huì shuō Hànyǔ!","Bạn nói tiếng Trung giỏi ghê!"],["Minh","谢谢！我妈妈会说汉语。","Xièxie! Wǒ māma huì shuō Hànyǔ.","Cảm ơn! Mẹ mình biết nói tiếng Trung."]],"q":"Ngày mai là thứ mấy?","a":["星期天: Chủ nhật","星期六: thứ Bảy","星期一: thứ Hai"],"n":"Tập sau: Lan Lan xin số điện thoại."},
 h6:{"t":"Tập 6 · Xin số điện thoại","l":[["Lan Lan","你的手机号是多少？","Nǐ de shǒujī hào shì duōshao?","Số điện thoại của bạn là bao nhiêu?"],["Minh","一三八，零七六五，四三二一。","Yāo sān bā, líng qī liù wǔ, sì sān èr yāo.","138 0765 4321."],["Lan Lan","谢谢！明天我想去商店买东西。","Xièxie! Míngtiān wǒ xiǎng qù shāngdiàn mǎi dōngxi.","Cảm ơn! Mai mình muốn đi cửa hàng mua đồ."],["Minh","我想去！怎么去？","Wǒ xiǎng qù! Zěnme qù?","Mình muốn đi! Đi bằng gì?"],["Lan Lan","明天我打你手机。","Míngtiān wǒ dǎ nǐ shǒujī.","Mai mình gọi vào máy bạn."]],"q":"Ngày mai Lan Lan muốn đi đâu?","a":["商店: cửa hàng","中国: Trung Quốc","家: về nhà"],"n":"Tập sau: mấy giờ tan làm?"},
 h7:{"t":"Tập 7 · Mấy giờ tan làm?","l":[["Minh","现在几点？","Xiànzài jǐ diǎn?","Bây giờ mấy giờ rồi?"],["Lan Lan","现在五点四十分。","Xiànzài wǔ diǎn sìshí fēn.","Bây giờ 5 giờ 40."],["Minh","你几点下班？","Nǐ jǐ diǎn xiàbān?","Mấy giờ bạn tan làm?"],["Lan Lan","我晚上六点半下班。你呢？","Wǒ wǎnshang liù diǎn bàn xiàbān. Nǐ ne?","Mình tan làm lúc 6 rưỡi. Còn bạn?"],["Minh","我六点下班。","Wǒ liù diǎn xiàbān.","Mình 6 giờ."],["Lan Lan","六点半去商店吧！","Liù diǎn bàn qù shāngdiàn ba!","6 rưỡi mình đi cửa hàng nhé!"]],"q":"Mấy giờ Lan Lan tan làm?","a":["六点半: 6 giờ 30","六点: 6 giờ","五点四十: 5 giờ 40"],"n":"Tập sau: bố Lan Lan làm nghề gì?"},
 h8:{"t":"Tập 8 · Bố làm nghề gì?","l":[["Minh","你爸爸在哪儿工作？","Nǐ bàba zài nǎr gōngzuò?","Bố bạn làm việc ở đâu?"],["Lan Lan","他在医院工作，他是医生。","Tā zài yīyuàn gōngzuò, tā shì yīshēng.","Bố làm ở bệnh viện, bố là bác sĩ."],["Lan Lan","我妈妈也在医院工作。","Wǒ māma yě zài yīyuàn gōngzuò.","Mẹ mình cũng làm ở bệnh viện."],["Minh","我爸爸也是医生！","Wǒ bàba yě shì yīshēng!","Bố mình cũng là bác sĩ!"],["Sếp Vương","我能坐这儿吗？","Wǒ néng zuò zhèr ma?","Tôi ngồi đây được không?"],["Minh","能！您坐。","Néng! Nín zuò.","Được ạ! Sếp ngồi đi."]],"q":"Mẹ Lan Lan làm việc ở đâu?","a":["医院: bệnh viện","公司: công ty","商店: cửa hàng"],"n":"Tập sau: lớp học sáng Chủ nhật."},
 h9:{"t":"Tập 9 · Lớp học sáng Chủ nhật","l":[["Sếp Vương","明天上午你做什么？","Míngtiān shàngwǔ nǐ zuò shénme?","Sáng mai cậu làm gì?"],["Minh","我明天上午在学校学习汉语。","Wǒ míngtiān shàngwǔ zài xuéxiào xuéxí Hànyǔ.","Sáng mai em học tiếng Trung ở trường."],["Sếp Vương","你们教室里有几个学生？","Nǐmen jiàoshì li yǒu jǐ gè xuésheng?","Lớp em có mấy học viên?"],["Minh","有十个学生。明天是我第一次上课。","Yǒu shí gè xuésheng. Míngtiān shì wǒ dì yī cì shàngkè.","Có mười người. Mai là buổi học đầu tiên của em."],["Sếp Vương","桌子上有一本汉语书，是你的！","Zhuōzi shang yǒu yì běn Hànyǔ shū, shì nǐ de!","Trên bàn có một quyển sách tiếng Trung, của cậu đấy!"],["Minh","谢谢您！","Xièxie nín!","Em cảm ơn sếp!"]],"q":"Sáng mai Minh học ở đâu?","a":["学校: ở trường","公司: ở công ty","家: ở nhà"],"n":"Tập sau: đi chợ mua táo."},
 h10:{"t":"Tập 10 · Táo ở đây rẻ thật!","l":[["Minh","苹果多少钱一斤？","Píngguǒ duōshao qián yì jīn?","Táo bao nhiêu tiền một cân?"],["Người bán","五块一斤。","Wǔ kuài yì jīn.","Năm tệ một cân."],["Lan Lan","这儿的苹果真便宜！","Zhèr de píngguǒ zhēn piányi!","Táo ở đây rẻ thật!"],["Minh","那个大的怎么样？","Nàge dà de zěnmeyàng?","Quả to kia thì sao?"],["Người bán","大的八块，不贵！","Dà de bā kuài, bú guì!","Quả to 8 tệ, không đắt đâu!"],["Minh","我买两斤。","Wǒ mǎi liǎng jīn.","Tôi mua hai cân."]],"q":"Táo nhỏ bao nhiêu tiền một cân?","a":["五块: 5 tệ","八块: 8 tệ","两块: 2 tệ"],"n":"Tập sau: Minh gặp em trai Lan Lan."},
 h11:{"t":"Tập 11 · Em trai Lan Lan","l":[["Minh","他是不是你的同学？","Tā shì bu shì nǐ de tóngxué?","Cậu ấy có phải bạn học của bạn không?"],["Lan Lan","不是，他是我妈妈的儿子！","Bú shì, tā shì wǒ māma de érzi!","Không, là con trai mẹ mình (em trai mình đó)!"],["Minh","你工作吗？","Nǐ gōngzuò ma?","Em đi làm chưa?"],["Em trai","不工作，我读大学呢。","Bù gōngzuò, wǒ dú dàxué ne.","Chưa ạ, em đang học đại học."],["Lan Lan","他喜欢看电视，不喜欢学习！","Tā xǐhuan kàn diànshì, bù xǐhuan xuéxí!","Nó thích xem ti vi, không thích học!"],["Minh","我正在学写汉字。","Wǒ zhèngzài xué xiě Hànzì.","Anh thì đang học viết chữ Hán."]],"q":"Em trai Lan Lan đang làm gì?","a":["读大学: học đại học","在医院工作: làm ở bệnh viện","在公司上班: đi làm ở công ty"],"n":"Tập sau: ở quê Lan Lan tuyết rơi."},
 h12:{"t":"Tập 12 · Ở quê tuyết rơi","l":[["Lan Lan","我妈妈说，昨天我家下雪了！","Wǒ māma shuō, zuótiān wǒ jiā xià xuě le!","Mẹ mình bảo hôm qua quê mình tuyết rơi!"],["Minh","太好了！那儿冷吗？","Tài hǎo le! Nàr lěng ma?","Hay quá! Ở đó lạnh không?"],["Lan Lan","太冷了！这儿不冷，下雨了。","Tài lěng le! Zhèr bù lěng, xià yǔ le.","Lạnh lắm! Ở đây thì không lạnh, mưa rồi."],["Lan Lan","你去我家，要多穿衣服！","Nǐ qù wǒ jiā, yào duō chuān yīfu!","Bạn về quê mình thì phải mặc nhiều áo vào!"],["Minh","好！我想看下雪！","Hǎo! Wǒ xiǎng kàn xià xuě!","Được! Mình muốn ngắm tuyết!"]],"q":"Hôm qua ở quê Lan Lan thế nào?","a":["下雪了: tuyết rơi","下雨了: trời mưa","很热: rất nóng"],"n":"Tập sau: mời khách đi ăn."},
 h13:{"t":"Tập 13 · Mời khách đi ăn","l":[["Sếp Vương","请坐！你们想喝什么？","Qǐng zuò! Nǐmen xiǎng hē shénme?","Mời ngồi! Mọi người muốn uống gì?"],["Khách","请给我一杯茶。","Qǐng gěi wǒ yì bēi chá.","Cho tôi một cốc trà."],["Minh","我要一杯咖啡。","Wǒ yào yì bēi kāfēi.","Em lấy một cốc cà phê."],["Khách","这个饭馆的菜怎么样？","Zhège fànguǎn de cài zěnmeyàng?","Món ở quán này thế nào?"],["Sếp Vương","很好吃！你看一下。","Hěn hǎochī! Nǐ kàn yíxià.","Ngon lắm! Anh xem thực đơn đi."],["Minh","我可以看一下吗？","Wǒ kěyǐ kàn yíxià ma?","Em xem một chút được không ạ?"]],"q":"Khách gọi đồ uống gì?","a":["一杯茶: một cốc trà","一杯咖啡: một cốc cà phê","一杯水: một cốc nước"],"n":"Tập sau: cuối tuần đi xem phim."},
 h14:{"t":"Tập 14 · Cuối tuần xem phim","l":[["Lan Lan","昨天你做什么了？","Zuótiān nǐ zuò shénme le?","Hôm qua bạn làm gì?"],["Minh","我看了一个电影，很好看！","Wǒ kàn le yí gè diànyǐng, hěn hǎokàn!","Mình xem một bộ phim, hay lắm!"],["Lan Lan","你和朋友一起去了吗？","Nǐ hé péngyou yìqǐ qù le ma?","Bạn đi với bạn bè à?"],["Minh","对，我和同学见了面，我们都很喜欢。","Duì, wǒ hé tóngxué jiàn le miàn, wǒmen dōu hěn xǐhuan.","Ừ, mình gặp mấy bạn học, tụi mình đều rất thích."],["Lan Lan","下次我们一起去吧！","Xià cì wǒmen yìqǐ qù ba!","Lần sau tụi mình đi cùng nhé!"],["Minh","好！什么时候？","Hǎo! Shénme shíhou?","Được! Khi nào?"],["Lan Lan","星期六晚上！","Xīngqīliù wǎnshang!","Tối thứ Bảy!"]],"q":"Hôm qua Minh làm gì?","a":["看了一个电影: xem một bộ phim","去商店了: đi cửa hàng","在家睡觉: ngủ ở nhà"],"n":"Tập sau: Minh đi công tác Bắc Kinh."},
 h15:{"t":"Tập 15 · Hẹn ở sân bay Đại Hưng","l":[["Sếp Vương","下星期你去北京工作。","Xià xīngqī nǐ qù Běijīng gōngzuò.","Tuần sau cậu đi Bắc Kinh công tác."],["Minh","好！我怎么去？坐火车吗？","Hǎo! Wǒ zěnme qù? Zuò huǒchē ma?","Vâng! Em đi bằng gì ạ? Tàu hoả ạ?"],["Sếp Vương","坐飞机去，到北京大兴机场。","Zuò fēijī qù, dào Běijīng Dàxīng jīchǎng.","Đi máy bay, đến sân bay Đại Hưng Bắc Kinh."],["Sếp Vương","我们去北京，还去上海。","Wǒmen qù Běijīng, hái qù Shànghǎi.","Mình đi Bắc Kinh, rồi còn đi Thượng Hải."],["Minh","我到了机场，坐出租车吗？","Wǒ dào le jīchǎng, zuò chūzūchē ma?","Em đến sân bay rồi đi taxi ạ?"],["Sếp Vương","我开车去机场。大兴机场见！","Wǒ kāi chē qù jīchǎng. Dàxīng jīchǎng jiàn!","Tôi lái xe ra đón. Hẹn gặp ở sân bay Đại Hưng!"]],"q":"Minh đi Bắc Kinh bằng gì?","a":["坐飞机: máy bay","坐火车: tàu hoả","坐出租车: taxi"],"n":"Hết 15 bài sách. Làm Kiểm tra 3 rồi thi thử 40 câu để biết mình đã sẵn sàng thi HSK1 chưa."}
};

/* Ngữ pháp mỗi bài, bám theo điểm ngữ pháp của giáo trình HSK1. t tên, f công thức (ô cách nhau bằng " + "), e giải thích, x ví dụ [hz,py,vi],
   q bài tập [câu có ___ hoặc '' (chọn câu đúng), pinyin cả câu, nghĩa, [đáp án đúng, sai, sai] dạng 'hz|py']. */
window.GRAM = {
 h1:[{"t":"们: chỉ số nhiều cho người","f":"你 + 们","e":"Thêm 们 sau đại từ để chỉ nhiều người, giống \"chúng\", \"các\" trong tiếng Việt: 我们, 你们.","x":[["你们好！","nǐmen hǎo","Chào các bạn!"],["我们好。","wǒmen hǎo","Chúng tôi khoẻ."]],"q":["___好！","nǐmen hǎo","Chào các bạn!",["你们|nǐmen","您|nín","我|wǒ"]]},{"t":"您: \"bạn\" lịch sự","f":"您 + 好","e":"您 là cách nói lịch sự của 你, dùng với sếp, khách, người lớn tuổi. Không nói 您们.","x":[["您好！","nín hǎo","Chào ngài!"],["谢谢您！","xièxie nín","Cảm ơn ngài!"]],"q":["___好！","nín hǎo","Chào sếp ạ! (lịch sự)",["您|nín","你们|nǐmen","我们|wǒmen"]]}],
 h2:[{"t":"Trật tự câu: Ai + làm gì + cái gì","f":"Chủ ngữ + động từ + tân ngữ","e":"Giống tiếng Việt: 我叫阮明 = tôi tên Minh. Câu hỏi không đảo: hỏi chỗ nào thì đặt 什么 vào đúng chỗ đó.","x":[["我叫阮明。","wǒ jiào Ruǎn Míng","Tôi tên là Nguyễn Minh."],["你叫什么名字？","nǐ jiào shénme míngzi","Bạn tên là gì?"]],"q":["","nǐ jiào shénme míngzi","Bạn tên là gì?",["你叫什么名字？|nǐ jiào shénme míngzi","什么名字你叫？|shénme míngzi nǐ jiào","你什么叫名字？|nǐ shénme jiào míngzi"]]},{"t":"很 + tính từ","f":"Ai + 很 + tính từ","e":"Câu tả tâm trạng, tính chất cần 很 trước tính từ, không dùng 是. 很 ở đây đọc nhẹ, không nhất thiết là \"rất\".","x":[["我很高兴。","wǒ hěn gāoxìng","Tôi vui."],["认识你很高兴！","rènshi nǐ hěn gāoxìng","Rất vui được quen bạn!"]],"q":["我___高兴。","wǒ hěn gāoxìng","Tôi rất vui.",["很|hěn","叫|jiào","谁|shéi"]]}],
 h3:[{"t":"Câu chữ 是: A là B","f":"A + 是 + B","e":"是 nối hai danh từ. Phủ định thêm 不 trước 是: 不是 (đọc bú shì).","x":[["我是越南人。","wǒ shì Yuènán rén","Tôi là người Việt Nam."],["我不是老师。","wǒ bú shì lǎoshī","Tôi không phải giáo viên."]],"q":["我___越南人。","wǒ shì Yuènán rén","Tôi là người Việt Nam.",["是|shì","很|hěn","叫|jiào"]]},{"t":"吗: câu hỏi có/không","f":"Câu kể + 吗","e":"Thêm 吗 vào cuối câu kể là thành câu hỏi. Không cần đổi trật tự từ.","x":[["你是中国人吗？","nǐ shì Zhōngguó rén ma","Bạn là người Trung Quốc à?"],["他是老师吗？","tā shì lǎoshī ma","Anh ấy là giáo viên à?"]],"q":["你是学生___？","nǐ shì xuésheng ma","Bạn là học sinh à?",["吗|ma","的|de","们|men"]]},{"t":"的: của","f":"Người sở hữu + 的 + người/vật","e":"Ngược với tiếng Việt: người sở hữu đứng TRƯỚC. 我的朋友 = bạn của tôi.","x":[["她是我的朋友。","tā shì wǒ de péngyou","Cô ấy là bạn của tôi."],["他是我的老师。","tā shì wǒ de lǎoshī","Anh ấy là thầy của tôi."]],"q":["","tā shì wǒ de péngyou","Cô ấy là bạn của tôi.",["她是我的朋友。|tā shì wǒ de péngyou","她是朋友的我。|tā shì péngyou de wǒ","她的是我朋友。|tā de shì wǒ péngyou"]]}],
 h4:[{"t":"有 và 没有","f":"Ai + 有/没有 + cái gì","e":"有 là có. Phủ định của 有 luôn là 没有, không bao giờ nói 不有.","x":[["我有两个孩子。","wǒ yǒu liǎng gè háizi","Tôi có hai đứa con."],["我没有儿子。","wǒ méiyǒu érzi","Tôi không có con trai."]],"q":["我___儿子。","wǒ méiyǒu érzi","Tôi không có con trai.",["没有|méiyǒu","不有|bù yǒu","不是|bú shì"]]},{"t":"Số + lượng từ + danh từ","f":"Số + 个 + danh từ","e":"Giữa số và danh từ phải có lượng từ, hay gặp nhất là 个. Nói \"hai cái\" thì dùng 两, không dùng 二: 两个孩子.","x":[["一个女儿","yí gè nǚ'ér","một đứa con gái"],["两个孩子","liǎng gè háizi","hai đứa con"]],"q":["我有___个孩子。","wǒ yǒu liǎng gè háizi","Tôi có hai đứa con.",["两|liǎng","二|èr","几|jǐ"]]},{"t":"几: hỏi số lượng nhỏ","f":"几 + lượng từ + danh từ","e":"几 hỏi số dưới 10, đứng đúng chỗ của con số trong câu trả lời.","x":[["你有几个孩子？","nǐ yǒu jǐ gè háizi","Bạn có mấy đứa con?"],["我有三个孩子。","wǒ yǒu sān gè háizi","Tôi có ba đứa con."]],"q":["你有___个孩子？","nǐ yǒu jǐ gè háizi","Bạn có mấy đứa con?",["几|jǐ","什么|shénme","谁|shéi"]]}],
 h5:[{"t":"Ngày, thứ, tuổi: không cần 是","f":"Thời gian + ngày/thứ","e":"Nói ngày, thứ, tuổi thì danh từ làm vị ngữ luôn, bỏ 是: 今天星期天, 我二十岁. Phủ định mới cần 不是.","x":[["今天星期天。","jīntiān xīngqītiān","Hôm nay Chủ nhật."],["明天八号。","míngtiān bā hào","Mai là mùng 8."]],"q":["","jīntiān xīngqītiān","Hôm nay Chủ nhật.",["今天星期天。|jīntiān xīngqītiān","今天很星期天。|jīntiān hěn xīngqītiān","星期天今天。|xīngqītiān jīntiān"]]},{"t":"Thời gian đứng trước động từ","f":"Thời gian + Ai + làm gì","e":"Từ chỉ thời gian đứng đầu câu hoặc ngay sau chủ ngữ, không để cuối câu như tiếng Việt. 今天我休息 hay 我今天休息 đều đúng.","x":[["今天我休息。","jīntiān wǒ xiūxi","Hôm nay tôi nghỉ."],["我明天休息。","wǒ míngtiān xiūxi","Mai tôi nghỉ."]],"q":["","wǒ jīntiān xiūxi","Hôm nay tôi nghỉ.",["我今天休息。|wǒ jīntiān xiūxi","我休息今天。|wǒ xiūxi jīntiān","休息我今天。|xiūxi wǒ jīntiān"]]},{"t":"会: biết làm (do học mà có)","f":"Ai + 会 + động từ","e":"会 chỉ kỹ năng phải học mới biết: nói tiếng Trung, nấu ăn. Phủ định: 不会.","x":[["我会说汉语。","wǒ huì shuō Hànyǔ","Tôi biết nói tiếng Trung."],["妈妈不会说汉语。","māma bú huì shuō Hànyǔ","Mẹ không biết nói tiếng Trung."]],"q":["我___说汉语。","wǒ huì shuō Hànyǔ","Tôi biết nói tiếng Trung.",["会|huì","有|yǒu","是|shì"]]}],
 h6:[{"t":"想 + động từ: muốn làm gì","f":"Ai + 想 + làm gì","e":"想 đứng trước động từ để nói mong muốn. Phủ định: 不想.","x":[["我想去商店。","wǒ xiǎng qù shāngdiàn","Tôi muốn đi cửa hàng."],["我不想买。","wǒ bù xiǎng mǎi","Tôi không muốn mua."]],"q":["我___买东西。","wǒ xiǎng mǎi dōngxi","Tôi muốn mua đồ.",["想|xiǎng","是|shì","有|yǒu"]]},{"t":"Câu liên động: đi đâu để làm gì","f":"Ai + 去 + nơi + làm gì","e":"Hai động từ xếp theo thứ tự việc xảy ra: đi trước, làm sau. 去商店买东西 = đi cửa hàng mua đồ.","x":[["我去商店买东西。","wǒ qù shāngdiàn mǎi dōngxi","Tôi đi cửa hàng mua đồ."],["我想去中国买东西。","wǒ xiǎng qù Zhōngguó mǎi dōngxi","Tôi muốn sang Trung Quốc mua đồ."]],"q":["","wǒ qù shāngdiàn mǎi dōngxi","Tôi đi cửa hàng mua đồ.",["我去商店买东西。|wǒ qù shāngdiàn mǎi dōngxi","我买东西去商店。|wǒ mǎi dōngxi qù shāngdiàn","我商店去买东西。|wǒ shāngdiàn qù mǎi dōngxi"]]},{"t":"怎么 + động từ: làm thế nào","f":"怎么 + động từ","e":"Hỏi cách làm: 怎么去 = đi bằng cách nào, 怎么说 = nói thế nào.","x":[["你怎么去？","nǐ zěnme qù","Bạn đi bằng gì?"],["汉语怎么说？","Hànyǔ zěnme shuō","Tiếng Trung nói thế nào?"]],"q":["汉语___说？","Hànyǔ zěnme shuō","Tiếng Trung nói thế nào?",["怎么|zěnme","什么|shénme","多少|duōshao"]]}],
 h7:[{"t":"Nói giờ: 点, 分, 半","f":"Số + 点 + số + 分","e":"点 là giờ, 分 là phút, 半 là rưỡi. 6:30 = 六点半 hoặc 六点三十分.","x":[["现在六点半。","xiànzài liù diǎn bàn","Bây giờ 6 rưỡi."],["现在九点十分。","xiànzài jiǔ diǎn shí fēn","Bây giờ 9 giờ 10."]],"q":["现在六点___。","xiànzài liù diǎn bàn","Bây giờ 6 rưỡi.",["半|bàn","号|hào","月|yuè"]]},{"t":"Giờ đứng trước động từ","f":"Ai + giờ + làm gì","e":"Tiếng Việt nói \"tan làm lúc 6 giờ\", tiếng Trung đặt giờ lên trước: 我六点下班. Buổi trước, giờ sau: 晚上六点.","x":[["我晚上六点半下班。","wǒ wǎnshang liù diǎn bàn xiàbān","Tôi tan làm lúc 6 rưỡi tối."],["你几点上班？","nǐ jǐ diǎn shàngbān","Mấy giờ bạn đi làm?"]],"q":["","wǒ jiǔ diǎn shàngbān","Tôi đi làm lúc 9 giờ.",["我九点上班。|wǒ jiǔ diǎn shàngbān","我上班九点。|wǒ shàngbān jiǔ diǎn","九点上班我。|jiǔ diǎn shàngbān wǒ"]]},{"t":"呢 và 吧","f":"…，你 + 呢？","e":"呢 hỏi lại \"còn bạn thì sao?\". 吧 ở cuối câu là rủ rê, đề nghị: 去商店吧! = đi cửa hàng nhé!","x":[["我六点下班，你呢？","wǒ liù diǎn xiàbān, nǐ ne","Tôi 6 giờ tan làm, còn bạn?"],["我们去商店吧！","wǒmen qù shāngdiàn ba","Mình đi cửa hàng nhé!"]],"q":["我很好，你___？","wǒ hěn hǎo, nǐ ne","Tôi khoẻ, còn bạn?",["呢|ne","吧|ba","的|de"]]}],
 h8:[{"t":"在 + nơi chốn + động từ","f":"Ai + 在 + ở đâu + làm gì","e":"Nơi chốn đứng TRƯỚC động từ, ngược với tiếng Việt \"làm việc ở bệnh viện\".","x":[["我在公司工作。","wǒ zài gōngsī gōngzuò","Tôi làm việc ở công ty."],["你在哪儿工作？","nǐ zài nǎr gōngzuò","Bạn làm việc ở đâu?"]],"q":["我爸爸___医院工作。","wǒ bàba zài yīyuàn gōngzuò","Bố tôi làm việc ở bệnh viện.",["在|zài","是|shì","有|yǒu"]]},{"t":"也: cũng","f":"Ai + 也 + động từ","e":"也 luôn đứng sau chủ ngữ, trước động từ. Không đặt 也 ở đầu câu.","x":[["我爸爸也在医院工作。","wǒ bàba yě zài yīyuàn gōngzuò","Bố tôi cũng làm ở bệnh viện."],["我也是医生。","wǒ yě shì yīshēng","Tôi cũng là bác sĩ."]],"q":["","wǒ yě shì yīshēng","Tôi cũng là bác sĩ.",["我也是医生。|wǒ yě shì yīshēng","也我是医生。|yě wǒ shì yīshēng","我是也医生。|wǒ shì yě yīshēng"]]},{"t":"能: có thể, được","f":"Ai + 能 + động từ","e":"能 để xin phép hoặc nói có điều kiện làm được. Xin phép lịch sự: 我能…吗?","x":[["我能坐这儿吗？","wǒ néng zuò zhèr ma","Tôi ngồi đây được không?"],["明天我不能去。","míngtiān wǒ bù néng qù","Mai tôi không đi được."]],"q":["我___坐这儿吗？","wǒ néng zuò zhèr ma","Tôi ngồi đây được không?",["能|néng","在|zài","是|shì"]]}],
 h9:[{"t":"Khi nào → ở đâu → làm gì","f":"Ai + thời gian + 在 + nơi + làm gì","e":"Thứ tự cố định: thời gian trước, nơi chốn sau, động từ cuối. Ngược với tiếng Việt \"tôi học ở trường sáng mai\".","x":[["我明天上午在学校学习。","wǒ míngtiān shàngwǔ zài xuéxiào xuéxí","Sáng mai tôi học ở trường."],["我晚上在家休息。","wǒ wǎnshang zài jiā xiūxi","Buổi tối tôi nghỉ ở nhà."]],"q":["","wǒ míngtiān zài xuéxiào xuéxí","Mai tôi học ở trường.",["我明天在学校学习。|wǒ míngtiān zài xuéxiào xuéxí","我在学校学习明天。|wǒ zài xuéxiào xuéxí míngtiān","我在学校明天学习。|wǒ zài xuéxiào míngtiān xuéxí"]]},{"t":"Câu tồn tại: ở đâu có gì","f":"Nơi chốn + 有 + người/vật","e":"Nói chỗ nào có gì thì nơi chốn đứng đầu: 桌子上有一本书. Nơi chốn thường kèm 上 (trên), 里 (trong), 下 (dưới).","x":[["桌子上有一本书。","zhuōzi shang yǒu yì běn shū","Trên bàn có một quyển sách."],["教室里有十个学生。","jiàoshì li yǒu shí gè xuésheng","Trong lớp có mười học sinh."]],"q":["桌子上___一本书。","zhuōzi shang yǒu yì běn shū","Trên bàn có một quyển sách.",["有|yǒu","是|shì","在|zài"]]},{"t":"第: số thứ tự","f":"第 + số + lượng từ","e":"第一 = thứ nhất, 第二 = thứ hai. 第一次 = lần đầu tiên.","x":[["我第一次上课。","wǒ dì yī cì shàngkè","Lần đầu tôi lên lớp."],["今天是第一天。","jīntiān shì dì yī tiān","Hôm nay là ngày đầu tiên."]],"q":["我___一次上课。","wǒ dì yī cì shàngkè","Lần đầu tôi lên lớp.",["第|dì","个|gè","本|běn"]]}],
 h10:[{"t":"Tính từ làm vị ngữ: không dùng 是","f":"Cái gì + 很/真/太 + tính từ","e":"Tả tính chất thì tính từ đứng làm vị ngữ luôn, không chen 是. Sai: 苹果是便宜. Đúng: 苹果很便宜.","x":[["这儿的苹果真便宜！","zhèr de píngguǒ zhēn piányi","Táo ở đây rẻ thật!"],["那个不贵。","nàge bú guì","Cái kia không đắt."]],"q":["","píngguǒ hěn piányi","Táo rẻ lắm.",["苹果很便宜。|píngguǒ hěn piányi","苹果是便宜。|píngguǒ shì piányi","苹果便宜很。|píngguǒ piányi hěn"]]},{"t":"Hỏi và nói giá","f":"Cái gì + 多少钱 + 一 + lượng từ","e":"Hỏi giá: 多少钱? Trả lời: số + 块. Nói chuyện dùng 块, giấy tờ viết 元.","x":[["苹果多少钱一斤？","píngguǒ duōshao qián yì jīn","Táo bao nhiêu tiền một cân?"],["五块一斤。","wǔ kuài yì jīn","Năm tệ một cân."]],"q":["苹果多少___一斤？","píngguǒ duōshao qián yì jīn","Táo bao nhiêu tiền một cân?",["钱|qián","块|kuài","个|gè"]]},{"t":"怎么样: thế nào?","f":"Cái gì + 怎么样？","e":"Hỏi ý kiến, nhận xét: 这个怎么样? = cái này thế nào?","x":[["这个苹果怎么样？","zhège píngguǒ zěnmeyàng","Quả táo này thế nào?"],["很好！","hěn hǎo","Rất ngon!"]],"q":["这个___？","zhège zěnmeyàng","Cái này thế nào?",["怎么样|zěnmeyàng","怎么|zěnme","多少|duōshao"]]}],
 h11:[{"t":"Hỏi kiểu 是不是, 去不去","f":"Động từ + 不 + động từ","e":"Ghép khẳng định với phủ định để hỏi, giống \"có… không\". Đã hỏi kiểu này thì không thêm 吗.","x":[["你是不是学生？","nǐ shì bu shì xuésheng","Bạn có phải học sinh không?"],["你去不去？","nǐ qù bu qù","Bạn có đi không?"]],"q":["","nǐ shì bu shì xuésheng","Bạn có phải học sinh không?",["你是不是学生？|nǐ shì bu shì xuésheng","你是不是学生吗？|nǐ shì bu shì xuésheng ma","你不是是学生？|nǐ bú shì shì xuésheng"]]},{"t":"正在 / 在…呢: đang làm","f":"Ai + 正在 + động từ + (呢)","e":"Nói việc đang diễn ra. Dùng 正在, 在, hoặc chỉ thêm 呢 ở cuối câu: 我读大学呢.","x":[["他正在看电视。","tā zhèngzài kàn diànshì","Anh ấy đang xem ti vi."],["我读大学呢。","wǒ dú dàxué ne","Tôi đang học đại học."]],"q":["他___看电视。","tā zhèngzài kàn diànshì","Anh ấy đang xem ti vi.",["正在|zhèngzài","怎么|zěnme","多少|duōshao"]]},{"t":"要: muốn, cần","f":"Ai + 要 + động từ","e":"要 + động từ = muốn/định làm. 要 + đồ vật = muốn có, khi gọi món: 我要一杯茶.","x":[["我要学汉字。","wǒ yào xué Hànzì","Tôi muốn học chữ Hán."],["你要什么？","nǐ yào shénme","Bạn cần gì?"]],"q":["我___学汉字。","wǒ yào xué Hànzì","Tôi muốn học chữ Hán.",["要|yào","的|de","吗|ma"]]}],
 h12:[{"t":"了: có tình hình mới","f":"Sự việc + 了","e":"了 ở cuối câu báo tình hình mới: 下雪了 = tuyết rơi rồi (trước đó chưa có). Gần giống \"rồi\" trong tiếng Việt.","x":[["昨天下雪了。","zuótiān xià xuě le","Hôm qua tuyết rơi rồi."],["下雨了！","xià yǔ le","Mưa rồi!"]],"q":["昨天下雪___。","zuótiān xià xuě le","Hôm qua tuyết rơi rồi.",["了|le","吗|ma","呢|ne"]]},{"t":"太…了: quá","f":"太 + tính từ + 了","e":"Khen hoặc than mạnh. Nhớ có 了 ở cuối: 太冷了! 太好了!","x":[["太冷了！","tài lěng le","Lạnh quá!"],["太好了！","tài hǎo le","Tốt quá!"]],"q":["今天太热___！","jīntiān tài rè le","Hôm nay nóng quá!",["了|le","的|de","很|hěn"]]},{"t":"Câu không chủ ngữ: mưa, tuyết","f":"下雨/下雪 + 了","e":"Nói mưa, tuyết không cần chủ ngữ: 下雨了. Không nói 天下雨了.","x":[["下雨了。","xià yǔ le","Mưa rồi."],["明天下雪吗？","míngtiān xià xuě ma","Mai có tuyết không?"]],"q":["","xià yǔ le","Mưa rồi.",["下雨了。|xià yǔ le","雨了下。|yǔ le xià","了下雨。|le xià yǔ"]]}],
 h13:[{"t":"给 + người + vật","f":"给 + ai + cái gì","e":"Người nhận đứng trước, đồ vật đứng sau: 给我一杯茶. Muốn lịch sự thì thêm 请 ở đầu.","x":[["请给我一杯茶。","qǐng gěi wǒ yì bēi chá","Làm ơn cho tôi một cốc trà."],["给你！","gěi nǐ","Của bạn đây!"]],"q":["","qǐng gěi wǒ yì bēi shuǐ","Làm ơn cho tôi một cốc nước.",["请给我一杯水。|qǐng gěi wǒ yì bēi shuǐ","请给一杯水我。|qǐng gěi yì bēi shuǐ wǒ","请我给一杯水。|qǐng wǒ gěi yì bēi shuǐ"]]},{"t":"Động từ + 一下: làm một chút","f":"Động từ + 一下","e":"Làm nhẹ nhàng, nhanh: 看一下 = xem qua. Nói vậy nghe mềm và lịch sự hơn.","x":[["你看一下。","nǐ kàn yíxià","Bạn xem qua đi."],["我想休息一下。","wǒ xiǎng xiūxi yíxià","Tôi muốn nghỉ một chút."]],"q":["你看___。","nǐ kàn yíxià","Bạn xem qua đi.",["一下|yíxià","一个|yí gè","一杯|yì bēi"]]},{"t":"可以: được (cho phép)","f":"Ai + 可以 + động từ + 吗？","e":"Xin phép: 我可以…吗? Đồng ý: 可以. Không cho: 不可以.","x":[["我可以看一下吗？","wǒ kěyǐ kàn yíxià ma","Tôi xem một chút được không?"],["可以。","kěyǐ","Được."]],"q":["我___喝咖啡吗？","wǒ kěyǐ hē kāfēi ma","Tôi uống cà phê được không?",["可以|kěyǐ","一下|yíxià","给|gěi"]]}],
 h14:[{"t":"了 sau động từ: đã làm xong","f":"Động từ + 了 + số + lượng từ + vật","e":"了 ngay sau động từ báo việc đã xong. Phủ định dùng 没 và bỏ 了: 我没看.","x":[["我看了一个电影。","wǒ kàn le yí gè diànyǐng","Tôi đã xem một bộ phim."],["我买了两斤苹果。","wǒ mǎi le liǎng jīn píngguǒ","Tôi đã mua hai cân táo."]],"q":["我看___一个电影。","wǒ kàn le yí gè diànyǐng","Tôi đã xem một bộ phim.",["了|le","吗|ma","呢|ne"]]},{"t":"Từ ly hợp: 见面, 睡觉, 唱歌","f":"见 + 了 + 面","e":"Các từ này là động từ ghép với tân ngữ, nên 了 chen vào giữa: 见了面, 唱了歌. Không nói 见面朋友 mà nói 和朋友见面.","x":[["我和朋友见了面。","wǒ hé péngyou jiàn le miàn","Tôi đã gặp bạn."],["我们唱了歌。","wǒmen chàng le gē","Chúng tôi đã hát."]],"q":["","wǒ hé péngyou jiànmiàn","Tôi gặp bạn.",["我和朋友见面。|wǒ hé péngyou jiànmiàn","我见面朋友。|wǒ jiànmiàn péngyou","我见面和朋友。|wǒ jiànmiàn hé péngyou"]]},{"t":"都: đều","f":"Mọi người + 都 + động từ","e":"都 đứng sau chủ ngữ số nhiều, trước động từ: 我们都是学生.","x":[["我们都是学生。","wǒmen dōu shì xuésheng","Chúng tôi đều là học sinh."],["他们都喜欢看电影。","tāmen dōu xǐhuan kàn diànyǐng","Họ đều thích xem phim."]],"q":["我们___喜欢。","wǒmen dōu xǐhuan","Chúng tôi đều thích.",["都|dōu","的|de","了|le"]]}],
 h15:[{"t":"Đi bằng phương tiện gì","f":"坐/开 + xe + 去 + nơi","e":"坐 = đi (xe, máy bay). 开车 = tự lái xe. Phương tiện đứng trước 去.","x":[["我坐飞机去北京。","wǒ zuò fēijī qù Běijīng","Tôi đi máy bay đến Bắc Kinh."],["他开车去机场。","tā kāi chē qù jīchǎng","Anh ấy lái xe ra sân bay."]],"q":["","wǒ zuò fēijī qù Běijīng","Tôi đi máy bay đến Bắc Kinh.",["我坐飞机去北京。|wǒ zuò fēijī qù Běijīng","我飞机坐去北京。|wǒ fēijī zuò qù Běijīng","我去坐北京飞机。|wǒ qù zuò Běijīng fēijī"]]},{"t":"还 / 也: kể thêm ý thứ hai","f":"A…，还/也 + B","e":"我想去北京，还想去上海 = muốn đi Bắc Kinh, còn muốn đi Thượng Hải. 还 và 也 đứng trước động từ.","x":[["我想去北京，还想去上海。","wǒ xiǎng qù Běijīng, hái xiǎng qù Shànghǎi","Tôi muốn đi Bắc Kinh, còn muốn đi Thượng Hải."],["他会说汉语，也会写汉字。","tā huì shuō Hànyǔ, yě huì xiě Hànzì","Anh ấy biết nói tiếng Trung, cũng biết viết chữ Hán."]],"q":["我想去北京，___想去上海。","wǒ xiǎng qù Běijīng, hái xiǎng qù Shànghǎi","Tôi muốn đi Bắc Kinh, còn muốn đi Thượng Hải.",["还|hái","的|de","很|hěn"]]}]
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
 h2:[["叫","jiào","gọi, tên là","口 (miệng) + 丩: dùng miệng để gọi tên.","Trái trước phải sau: 口 trước."],["名","míng","tên","夕 (buổi tối) + 口 (miệng): trời tối không thấy mặt nhau, phải gọi tên.","Trên trước dưới sau."]],
 h3:[["人","rén","người","Hình một người đang bước, hai chân dang ra.","Phẩy trước, mác sau."],["中","zhōng","giữa","Một nét sổ cắm xuyên chính giữa khung 口.","Viết khung 口 trước, nét sổ giữa viết cuối cùng."],["国","guó","nước","囗 (vòng bao) + 玉 (ngọc): đất nước là bức tường bao quanh báu vật.","Bao ngoài trước, bên trong sau, nét đóng đáy viết cuối."]],
 h4:[["有","yǒu","có","Bàn tay ナ cầm miếng thịt 月: trong tay có đồ.","Ngang trước, phẩy sau, rồi viết 月."],["子","zǐ","con","Hình em bé quấn tã, hai tay dang ra.","Trên trước dưới sau, nét ngang viết cuối."],["家","jiā","nhà","宀 (mái nhà) + 豕 (con lợn): nhà xưa nuôi lợn dưới mái là có của.","Trên trước dưới sau: viết mái 宀 trước."]],
 h5:[["天","tiān","trời, ngày","Người 大 dang tay, trên đầu là một nét trời 一.","Ngang trên trước, rồi viết 大."],["月","yuè","tháng, mặt trăng","Hình vầng trăng khuyết.","Ngoài trước trong sau."],["休","xiū","nghỉ","亻 (người) + 木 (cây): người dựa gốc cây để nghỉ.","Trái trước phải sau."]],
 h6:[["手","shǒu","tay","Hình bàn tay xoè năm ngón.","Phẩy trên cùng trước, nét sổ móc viết cuối."],["去","qù","đi","土 (đất) + 厶: rời khỏi mảnh đất của mình là đi.","Trên trước dưới sau."],["买","mǎi","mua","Mẹo phân biệt: 买 (mua) không có 十 trên đầu, 卖 (bán) có thêm 十.","Trên trước dưới sau."]],
 h7:[["点","diǎn","giờ, điểm","占 ở trên, bốn chấm 灬 ở dưới.","Trên trước dưới sau, bốn chấm viết từ trái sang phải."],["半","bàn","một nửa","Một nét sổ chẻ đôi các nét ngang: chia làm hai nửa.","Hai chấm trên trước, nét sổ giữa viết cuối cùng."],["上","shàng","trên","Nét đứng chỉ lên phía trên mặt đất.","Sổ trước, ngang ngắn, ngang dài cuối."]],
 h8:[["在","zài","ở","Mầm cây 才 mọc trên đất 土: cây ở đâu thì ở yên đó.","Ngang trước, phẩy sau, rồi viết 土."],["工","gōng","công việc","Hình cái thước thợ: chữ của nghề thợ.","Ngang trên, sổ, ngang dưới."],["医","yī","y, chữa bệnh","匚 (cái hộp) đựng 矢 (mũi tên): hộp đựng dụng cụ chữa vết thương.","Ngang trên trước, viết 矢, nét gãy bao viết cuối."]],
 h9:[["学","xué","học","Đứa trẻ 子 ngồi dưới mái nhà, trên đầu ba nét như ánh sáng kiến thức.","Ba nét trên trước, rồi mái 冖, rồi 子."],["书","shū","sách","Hình cuốn sách mở có gáy ở giữa.","Gãy trước, sổ sau, chấm cuối cùng."],["本","běn","quyển; gốc","木 (cây) thêm một nét ở gốc: gốc cây.","Viết 木 trước, nét ngang ngắn ở gốc viết cuối."]],
 h10:[["大","dà","to","Người dang rộng hai tay hai chân: to lớn.","Ngang, phẩy, mác."],["小","xiǎo","nhỏ","Nét sổ móc ở giữa, hai chấm nhỏ hai bên.","Giữa trước, hai bên sau."],["钱","qián","tiền","钅 (kim loại) + 戋: tiền xưa đúc bằng kim loại.","Trái trước phải sau."]],
 h11:[["字","zì","chữ","宀 (mái nhà) + 子 (đứa trẻ): trẻ học chữ trong nhà.","Trên trước dưới sau."],["看","kàn","xem","手 (tay) đặt trên 目 (mắt): đưa tay lên che mắt để nhìn xa.","Trên trước dưới sau."]],
 h12:[["雨","yǔ","mưa","Những giọt mưa rơi bên dưới bầu trời.","Ngang trên trước, khung, rồi bốn chấm."],["冷","lěng","lạnh","冫 (băng, hai chấm) + 令: có băng là lạnh.","Hai chấm bên trái trước."],["太","tài","quá","大 thêm một chấm: to thêm nữa là \"quá\".","Viết 大 trước, chấm viết cuối."]],
 h13:[["茶","chá","trà","艹 (cỏ) trên, 人 giữa, 木 dưới: người đứng giữa cây cỏ hái lá trà.","Trên trước dưới sau."],["水","shuǐ","nước","Hình dòng nước chảy ở giữa, tia nước hai bên.","Sổ móc giữa trước, bên trái rồi bên phải."],["吃","chī","ăn","口 (miệng) + 乞: việc gì dùng miệng thì có bộ khẩu.","Trái trước phải sau."]],
 h14:[["电","diàn","điện","Hình tia chớp đánh xuyên qua đám mây.","Khung trước, nét móc xuyên viết cuối."],["见","jiàn","gặp, thấy","Con mắt đặt trên đôi chân: đi đến mà nhìn thấy.","Khung trước, phẩy, nét móc cuối."],["回","huí","về","Hai vòng 口 lồng nhau: đi một vòng rồi quay về.","Khung ngoài trước, 口 trong, đóng đáy cuối."]],
 h15:[["车","chē","xe","Hình chiếc xe nhìn từ trên xuống: trục và bánh xe.","Ngang trước, nét gãy, ngang, sổ cuối."],["坐","zuò","ngồi","Hai người 人人 ngồi trên mặt đất 土.","Hai chữ 人 trước, rồi 土."],["飞","fēi","bay","Hình cánh chim đang vỗ.","Nét gãy móc trước, hai chấm sau."]]
};

/* tra pinyin cho chữ Hán bất kỳ trong khoá: từ nguyên khối trước, rồi ghép từng chữ */
window.pyOf=(function(){
 let W=null,C=null;
 const strip=t=>String(t||'').replace(/[，。！？、：；“”‘’（）,.!?:;"'()…\-]/g,' ').trim();
 const V='aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜAEIOUĀÁǍÀĒÉĚÈŌÓǑÒ';const RX=new RegExp('(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsywBPMFDTNLGKHJQXRZCSYW])?['+V+']+(?:ng(?!['+V+'])|n(?!['+V+'])|r(?!['+V+']))?','g');
 const syl=py=>strip(py).split(/\s+/).filter(Boolean).flatMap(w=>{const m=w.match(RX);return m&&m.join('').length===w.replace(/[^a-zA-Zü\u00C0-\u024F]/g,'').length?m:[w]});
 function init(){
  W={};C={};
  const add=(hz,py)=>{hz=strip(hz).replace(/\s+/g,'');const sy=syl(py);if(!hz||!sy.length)return;if(!W[hz])W[hz]=sy.join(' ');if([...hz].length===sy.length)[...hz].forEach((c,i)=>{if(!C[c])C[c]=sy[i].toLowerCase()})};
  (window.COURSE||[]).forEach(u=>(u.w||[]).forEach(x=>{const p=x.split('|');if([...p[0]].length===1)add(p[0],p[1])}));
  (window.COURSE||[]).forEach(u=>{(u.w||[]).forEach(x=>{const p=x.split('|');add(p[0],p[1])});(u.s||[]).forEach(x=>{const p=x.split('|'),tk=p[0].split('/'),sy=strip(p[1]).split(/\s+/);if(tk.length===sy.length)tk.forEach((t,i)=>add(t,sy[i]));add(tk.join(''),p[1])})});
  Object.values(window.DIALOG||{}).forEach(d=>(d.l||[]).forEach(x=>{strip(x[1]).split(/\s+/).length;add(x[1],x[2])}));
 }
 return function(hz){
  if(!W)init();hz=String(hz||'');const k=hz.replace(/[\s，。！？、]/g,'');if(W[k])return W[k];
  const out=[];let miss=false;
  for(const seg of hz.match(/[\u4e00-\u9fff]+|[^\u4e00-\u9fff]+/g)||[]){
   if(!/[\u4e00-\u9fff]/.test(seg))continue;
   if(W[seg]){out.push(W[seg]);continue}
   const cs=[...seg];cs.forEach((c,i)=>{let y=C[c];if(!y){miss=true;return}if(c==='一'&&i<cs.length-1&&!/[第十期]/.test(cs[i-1]||'')){const nx=C[cs[i+1]]||'';y=/[àèìòùǜ]/.test(nx)||nx==='ge'?'yí':'yì'}out.push(y)})
  }
  return miss&&!out.length?'':out.join(' ');
 };
})();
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
   page('<div class="lp-intro">'+(ctx.bao?ctx.bao(''):'')+(unit.b?'<div class="lp-book"><span>'+(unit.kind==='hn'?'Giáo trình Hán ngữ quyển 1':'Giáo trình chuẩn HSK 1 (bản 3.0)')+' · Bài '+unit.b+'</span><b class="hzf">'+esc(unit.bt)+'</b><p>Đọc và nghe bài khoá trong sách trước, rồi học ở đây để luyện. Từ nào sách có mà trang chưa dạy thì chép vào Anki.</p></div>':'')+'<p class="lp-can"><span>Sau bài này bạn sẽ</span>'+esc(I.can)+'</p>'+I.c.map(c=>'<div class="lp-tip"><b>'+esc(c[0])+'</b><p>'+esc(c[1])+'</p>'+(c[2]?'<div class="lp-tones">'+[1,2,3,4].map(t=>'<span>'+toneSvg(t,64)+'<i>'+['mā','má','mǎ','mà'][t-1]+'</i></span>').join('')+'</div>':'')+'</div>').join('')+'</div>',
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
   const D=cur.d;const o=shuf(D.a.map((t,k)=>{const m=String(t).match(/^([^:]+):\s*(.*)$/),hz=m?m[1].trim():t,vi=m?m[2]:'';const has=/[a-zà-ỹ]/i.test(hz),py=has?'':pyOf(hz);
    return {html:'<span class="hzf">'+esc(hz)+'</span>'+(py?'<i class="opy">'+esc(py)+'</i>':'')+(vi?'<small class="ovi">'+esc(vi)+'</small>':''),ok:k===0}}));
   page('<p class="lp-k">'+esc(D.q)+'</p><div class="lp-chat dq">'+D.l.map(x=>'<button class="lp-say" data-say="'+esc(x[1])+'"><small>'+esc(x[0])+'</small><span class="hzf">'+esc(x[1])+'</span><i>'+esc(x[2])+'</i></button>').join('')+'</div>'+opts(o,' hzo dqo'));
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
   .then(()=>fetch('hw/chars.json?v=1213')).then(r=>{if(!r.ok)throw new Error('data');return r.json()});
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

window.AUDIO_KEYS=new Set("1379bg7 1ggv2oq 1semtxn 117pryd 1u4ogkq mnjmir 13uuzj1 h2uekn 4m78ts 1wdvptu p02u81 9ii1ty n4tjah 1rn5ayn 1qbnqow qq299c ti9c7y 169dsi0 9qmhgs 1rqche 1x58tla 1dqyn0p 1gtbyhm qs3880 1r48fm btshni qsy6ow 1mcmbiu a5jtgs q67h2y dy487d ekxzbw 53ais6 1ww2so8 seaxg2 12xe4ys u02biv plod90 1dhcaye b7cu2g xzdf0u 1nuxeg6 1cei1ku b0wset 12lu0bf 1by3n8v 1qfe5dk 1c6en4n t3kdd5 19czaw4 1t9yyv6 1tilfi4 i22l3y 19xr2it 2bpjvc pu8j5a f982qj 1hqqsf 12482qz 3fnyn8 14c4war 1sgquew 1o1cojs 1ih9kng 116u6pr 14pozft 5qa2t8 um7qzu 1l4pmt1 1amvi1p 1h3mm7h o3v6lb 1p5lfwe 19zbpvw odon3m 52zgra 14mw3k4 8oehow 1nw2ms2 1y017g4 vu5qk zxsbpv 146cd63 uvwanx xdx548 1s6klwl 1fcj1x3 10rqfwz 1nf2b0g 1unvdv9 t4cqnd 3i278k w1cvbb s46wjj 10p69e4 10gagl5 1penkcr 8oj8r1 1mir7yz rfyni2 vx4xfg 8pe77x v4vorn biext9 ohmwyj 1374w8n 11l065t 1pywmrx 17dl1p0 g6dn49 c5tzff yqqisa 1un66tg 2zefjv ikiax6 vevagm 1aoxkkc vq65rq 3s1sxj 7id25f 51aeu2 1g8nfs 12aasa0 4120y2 1r38b6h 1cp28qh 1ckqygq 1djty0n wx0hz6 1twzvwd 19sxyjq a8ibca 1w315nz d5a1x9 aitetm pav6s4 19tqq36 pte1p0 1dpcbdo 1mcv5xy 1euykea 14sy4xz 1y2vv0z ckqy3b 1ykmuli 1bztown 1igjat0 s1wxkd 1e6yv0a 1prg2aw 1tj0jkv 2ukyda cwy5ka mwjuja 1xjt35c 1ko2kmw 1txj2nj 7i1jf d5ntnd x38duw 1n6tz0v 1faiwtt n61bfl 49mrq5 8b57f7 123lyp7 bjqocr k0pgyz 1q4iivi 1icpthl w9x5of 1sohzqm qgcwxa rio25 1m12dj9 1gb9aus xiozd 1cm49zm j40nk 1lyfy19 lbpre8 pc8o01 1mhuk1c 1ysa44z 1k5g18e 8653ym 18yjkxe tgtq9g 1j99b6j jxfyy8 1bxf6x0 d4cvul t06ol4 jho8w6 oppffu 17xzqbe 1m8vot dr3lgj 1lnmojs fumk2m 1lr32xt 11jkjph 1olbvxq 1kdo4xn 1kchl73 19g8v3z vwmwma 142xtq3 1d53588 9it3uu p73alp rukqf4 1d1t5pz 1o9sa98 19lsiaf 1wa5x6g sh8b81 aukqig 1gp5i7 1qrdjfd 1awa0vg ecl7rh 1nhymsx 5mgzb0 x2906g uq5n32 1y8kvzf 9xzgl4 1bws9in 1uy3d7n 16qjs9s 1lddgpm 1fqix0w 1o1pe7d bgqbpn 15jwg2p sacic3 1ix8l6m 1qbc1t6 wcs1af 1ma9zt9 hvd5z3 6mqglu 1c8en9 lynzvw d8jtcy 11ccadg thbini 1asyirl d6rabx 19catuy vb8w4r y924r1 1gs6vln 1k8iadw 1j6yq5s 669udd 2i1jd8 8l6q9f b196uv lxhwar 1t2koxo 1xhnv51 vubx5p tkqhlc ybsknh 1s37dl 1e69my7 1ugprgy 141723x 11gzdsy i1nmko 667pa4 m06mv4 7150zs 12lyvik ody8rx 1w89iqw ixaekr nplrpp glrv43 1lgntfl b5tcf7 kjdyvn m5odkp apx1dz 1ht7xp3 1v5n3jn 10el1lb 199onyj 196wr6g 1p0ilc1 6gtiog kasfs0 1a8muf8 1g0x4c4 16rd2nc 1akb8km 92bn4e onjl33 7ssb96 84wt58 ehuste 1kv6srk px14nn 1wrh06e 11ip9gi yi3tap 1ne6mkf v95l6w unxgjg 1d76h1a lqg7di 1dqrm2d 13ad9vh 165l60n 573ygp d2uk0l 1axylmw 1vcxesf uikcpm 9e1yqd ss994q 1ycylhk 77hhrg yojeh7 9cns6q alzdmj 1li8mhv 18a588y 6elx96 bn461n 15r9hkf egpys4 1exc07k 6fmqjn 1cdtbkb 1h1c5e8 dx7uci hoxdao e7ureh 1of7ixn 1ttb4ez 1ff2g13 k2rpkf 1i6r3r8 gx3sx3 76c4rr zpl4nw 1svtxmo s9c26a 1bpw7w5 li9359 deayte 1ucb5ar 17hium1 o3uki1 16guvni zggeb3 wjvkhh 1j4add3 1i74y92 v87v9w 1gijgvy 1clwg5z 13nlp93 1qqejzq 7gm0yj 1o1hjzo 15cuvy5 yjgian 166uz2q 1cti537 19pcj14 p3tudc yl1xsq ld5ghy 1nsw200 d5rzgi 1xp6qtw 5h4t99 xuub7w 958zfp xpkw8l hf1y5m z9jlof 1qzoawl j6r9i4 35i7z1 1u6f8iz dguqk2 jayu18 17ifhly 1wee1yt 11nm3mh 17mpxb1 1fysgm sfy0im 93xyrf jaaw5n 1787xlh 1ur6la0 14rts0a bga9ek 1krbsdg cae2ro 3zn616 u08yc7 dgk3bk 1r2fkbd 109lm8p nxv6aq 1icb36l n1tn33 10sbbht jphs62 c4xo7p 99fm7n 144cbng 10onmqg aaq43p v3lw3x 1wlhr95 1rn0z6x 1a3v5j2 1nq4cpt tbuufb cnt7y5 1qbdq0 1yx08wg i1t8rp vo6ki1 76pqqb 39k9dy l5cx32 6wkpn4 1lj57a5 mb34xx s9mys0 ki1ko5 q6cufw 17inf6l yrnfih jgs58p qwzron glyk75 p02dqx xb2d1s biig97 1fvc4ti t1dhru wcy4hb 7cx99q 1w5kl3q d3agnk 18u8cs3 1d85mno 1kputj4 119nt2o 502utu y8fmku 10ejpqk 1glrgdi i1kv27 1hg4kpg 1cskb6j ixp1i8 1xi7e8e bqn3lj 108cft7 5y7l6s 1ba11j9 pnpc7o 1t3jrmm 1cur2e0 ry5zj5 12sgrcs dgtmm5 uek761 1n9miff 17b3te4 zb6sux 1wnd2zu 1b8lypc 1og1141 1xxjo9h 1evhw68 3endbt bx4zxr 1s89x9l ujtvsw z60yk5 4ijhic 1j0wwaj esytnz in95cc pkush3 1f90xvr 1q2ozoe 1yddd29 vjyxqm osxeqq exlm0i 1wdub22 my37fx 1vchzny mg52mu wv228f 1rcwd5z 1ycfi84 1xr9ujc 1hek8yp niiizq 19mbvho 5sfypy bpabo3 sj3095 1yulnn3 1gxbuln 169euwe 1kybzeb 12wz7e8 1orpopj mobzvo 1okowp tlglg 1spufnl 1tl6xsx nduvm r1k35h 14zquox 1quuqk 26fh3f 1cqfo0m yo8jxb 2iwlyv 1qfw7gr b55pfl 1inhzna qrsr4j 1ubztls 1ogms6k 123xqzm 1t387nx rtuqd2 hozmb3 1vizytn af53s1 eqtze2 w4xfgh bgr8r5 ruosw4 juinu2 8i345v 1n6yv6c 1yg6tlk 3v75dm 1nslvjm 5ci7jy 11hndh8 1unbara auw9f1 kdmhx7 1kspl0l vdq9yw 1nmscbm 1iher9n 1ptimjs jhm7ex vzkqyu ngsg1q pvzzpr khrc9p 1jcdr83 1lel4nt 6qvpzi 1gu43im 1obvemz 10gyd3q np2njj 5negpq 1yz0x5 3x072c 1xzpg6m ids2ql 4g2chd 1xhzq4y 1jfhepa nqjxb5 hbhfq1 1vdk9zs 1tf5bof 1ims195 n5pp1p 36km8e 3aixqh pwe9pi 1p0t8jc 1p9ta2z 1ck3955 pxq8xf 1bal478 1dlcue3 1q30yg6 18xrvay t6lyg6 c2kveb 19nhlxh 1h2jxva t6tm7k 2xvjt 1wu57ia 172ndkv 144skoa 1r2uvfk 1cjjc6k murvu8 717ida 8im12v 1isv7iv 1w0csq liui5w aeizoj 1udisqf 85psrx 1u5m2p6 ztzgbk 1j5gcit 5lidwi 6wsobw uof7iz fmbkon 1469hgv 1s5ygwj 1mn0s97 1sr6qau 17t0hfj 1iuq33b 1pc0i33 h90gt 10y9bi 1e7vr4p 1bgrtm8 13ssli9 1hcbfar 5u1c1d 1guhyap oi8yh9 1swltm3 1dd4z3l n33m3o lf1x6u 1fwr3ve 5vd4wt dd9e9n 1s04isb 5e33b7 uah1zf ttpqrh f4ks3q a5ll4u 1gbu17u 1mx4typ vj06yg 1kesu9 1k04l0g pbfhya 1lpvzr3 13x58sj edtnow 9ftejo 1h6sqxf v7pfe4 worsi7 52m9vb 1up840f otole8 1kmzwlq zixxdx 1wt8io3 18yir6o 2b3ftk 1n6l4lr 5nikl8 1lc5y8a qpictc hat1ay 144ofpk 1way7qd 17xz83b mj2ca5 1nlbx9c 944hsd yhkhv8 a1cx9b 1vptalz rcd29e 1qcfe6h h8dhj 1ee0enj 119gisy teuwl3 1wk2vdy a5xbfo bka540 c2aoc1 17dg46o 18pfe0r 1p6v70d jdhj2i xwrppd 1bpln7n 13i637u og6noc 14l54ba 3528wh 1l4zwum 5co0fd uw7cot 19nromk 4b3m2 1jla714 1po9nqm 1s4glfc jd97f2 tmoazi 1yg1gz 1fxt1dg 1f2vc14 1tlwasw 1gpp1cj 78bl4k eijqqk 1jxo1bf qrfo3w 1bvhvd0 slpexa fztd93 7zvmzh 2isvmz w0gthl 1j14ctu 1wc3laa e0japi 1gvk8cd 9nl6q1 1xto2g1 xczoml 13k95b7 sqdcdw 1remrsc q6mltm u0fwv7 tg344x nbsk8c rxpjpk 14tuuvc 1n9bls9 uk85q5 1ae10q9 tvr21p hwbitc 1sq1aji 11tsztk g187m3 1mn3m21 1v62049 8pqcln 8t59jf 1kjvvru c3kdr4 tdiqn9 1ktfvf3 17fh8dp yx9dr4 5tsvjy 19efxzu 192xuhe dy1tof 1ukwwze 1i4nq6g 19ymzy7 w08qgl 1uvkspt j6ynz3 hw0kp4 k2eovu 1q1qclp 5ekvw5 1mzgpyi 12tts2s 1a0cec 15gcz45 e8ttp4 1vo7wll 18km0ps u4tf0k 8uxjlm".split(" "));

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
 '飞机':'✈️','出租车':'🚕','饭馆':'🍲','大学':'🎓','听':'👂','高兴':'😄',"手机":"📱","咖啡":"☕","机场":"🛫","火车":"🚆","下雪":"🌨️","孩子":"🧒","唱歌":"🎤","公司":"🏢","休息":"🛋️","朋友":"🤝","开车":"🚙","桌子":"🗄️","妈妈":"👩","学生":"🎒"};
window.QA={
 h1:[["对不起！","duìbuqǐ","没关系。","méi guānxi"],["谢谢你！","xièxie nǐ","不客气。","bú kèqi"]],
 h2:[["你叫什么名字？","nǐ jiào shénme míngzi","我叫阮明。","wǒ jiào Ruǎn Míng"],["他姓什么？","tā xìng shénme","他姓王。","tā xìng Wáng"]],
 h3:[["你是哪国人？","nǐ shì nǎ guó rén","我是越南人。","wǒ shì Yuènán rén"],["你是老师吗？","nǐ shì lǎoshī ma","不是，我是学生。","bú shì, wǒ shì xuésheng"]],
 h4:[["你有几个孩子？","nǐ yǒu jǐ gè háizi","我有两个孩子。","wǒ yǒu liǎng gè háizi"],["你有儿子吗？","nǐ yǒu érzi ma","没有，我有一个女儿。","méiyǒu, wǒ yǒu yí gè nǚ'ér"]],
 h5:[["今天星期几？","jīntiān xīngqī jǐ","今天星期六。","jīntiān xīngqīliù"],["明天几号？","míngtiān jǐ hào","明天九号。","míngtiān jiǔ hào"]],
 h6:[["你的手机号是多少？","nǐ de shǒujī hào shì duōshao","一三九，零八七六，五四三二。","yāo sān jiǔ, líng bā qī liù, wǔ sì sān èr"],["你想买什么？","nǐ xiǎng mǎi shénme","我想买手机。","wǒ xiǎng mǎi shǒujī"]],
 h7:[["现在几点？","xiànzài jǐ diǎn","现在八点半。","xiànzài bā diǎn bàn"],["你几点下班？","nǐ jǐ diǎn xiàbān","我晚上六点下班。","wǒ wǎnshang liù diǎn xiàbān"]],
 h8:[["你在哪儿工作？","nǐ zài nǎr gōngzuò","我在医院工作。","wǒ zài yīyuàn gōngzuò"],["我能坐这儿吗？","wǒ néng zuò zhèr ma","能，您坐。","néng, nín zuò"]],
 h9:[["你明天上午做什么？","nǐ míngtiān shàngwǔ zuò shénme","我在学校学习。","wǒ zài xuéxiào xuéxí"],["桌子上有什么？","zhuōzi shang yǒu shénme","有一本书。","yǒu yì běn shū"]],
 h10:[["苹果多少钱一斤？","píngguǒ duōshao qián yì jīn","五块一斤。","wǔ kuài yì jīn"],["这个怎么样？","zhège zěnmeyàng","真便宜！","zhēn piányi"]],
 h11:[["你是不是学生？","nǐ shì bu shì xuésheng","是，我读大学呢。","shì, wǒ dú dàxué ne"],["他在做什么？","tā zài zuò shénme","他正在看电视。","tā zhèngzài kàn diànshì"]],
 h12:[["昨天天气怎么样？","zuótiān tiānqì zěnmeyàng","昨天下雪了。","zuótiān xià xuě le"],["今天冷吗？","jīntiān lěng ma","太冷了！","tài lěng le"]],
 h13:[["你想喝什么？","nǐ xiǎng hē shénme","请给我一杯茶。","qǐng gěi wǒ yì bēi chá"],["我可以看一下吗？","wǒ kěyǐ kàn yíxià ma","可以。","kěyǐ"]],
 h14:[["昨天你做什么了？","zuótiān nǐ zuò shénme le","我看了一个电影。","wǒ kàn le yí gè diànyǐng"],["你几点睡觉？","nǐ jǐ diǎn shuìjiào","我十一点睡觉。","wǒ shíyī diǎn shuìjiào"]],
 h15:[["你怎么去北京？","nǐ zěnme qù Běijīng","我坐飞机去。","wǒ zuò fēijī qù"],["我们在哪儿见？","wǒmen zài nǎr jiàn","大兴机场见！","Dàxīng jīchǎng jiàn"]]};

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
  GB.forEach(q=>{const op=q[3].map(x=>x.split('|'));const ap=String(op[0][1]||'').trim(),qp=String(q[1]||'');const bp=ap&&qp.toLowerCase().includes(ap.toLowerCase())?qp.replace(new RegExp(ap.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'___'):'';
   out.rf.push({ty:'rf',hz:q[0],py:bp,vi:q[2],o:shuf(op.map((x,j)=>({h:'<span class="hzf">'+esc(x[0])+'</span><i class="opy">'+esc(x[1])+'</i>',ok:j===0}))),key:q[0].replace('___',op[0][0])+' · '+q[2]})});
  SN.forEach(s=>{if(s.tok.length<3)return;const j=1+Math.floor(Math.random()*(s.tok.length-1)),ans=s.tok[j];const others=shuf(W.filter(w=>w.hz!==ans&&w.hz.length===ans.length)).slice(0,2);if(others.length<2)return;
   const sy=String(s.py||'').replace(/[.,!?。，！？]/g,'').trim().split(/\s+/),ok1=sy.length===s.tok.length,apy=ok1?sy[j]:pyOf(ans);
   out.rf.push({ty:'rf',hz:s.tok.map((x,i)=>i===j?'___':x).join(''),py:ok1?sy.map((x,i)=>i===j?'___':x).join(' '):'',vi:s.vi,o:shuf([{h:'<span class="hzf">'+esc(ans)+'</span><i class="opy">'+esc(apy)+'</i>',ok:true}].concat(others.map(w=>({h:'<span class="hzf">'+esc(w.hz)+'</span><i class="opy">'+esc(w.py)+'</i>',ok:false})))),key:s.hz+' · '+s.vi})});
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
  if(q.ty==='rf')body+='<div class="lp-hz sm gq">'+esc(q.hz).replace('___','<u>?</u>')+'</div>'+(q.py?'<div class="py">'+esc(q.py).replace('___','<u>?</u>')+'</div>':'')+'<div class="lp-q">'+esc(q.vi)+'</div>';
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
