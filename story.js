/* Hành trình Thanh Sơn · kịch bản theo chương (HSK标准教程1 + 6 bài phát âm).
   Dòng thoại:  [người nói, chữ Hán, pinyin, nghĩa Việt, {tuỳ chọn}]
   Lời dẫn:     ['~', 'tiếng Việt']
   Bạn chọn:    ['?', 'gợi ý tiếng Việt', [[chữ Hán, pinyin, nghĩa, đúng?], ...]]
   Giọng đọc thu sẵn: gocollect-tele-bot/tools/hoc_voice.js -> g/v/*.bin (mỗi nhân vật một giọng). */
window.STORY = {
  /* giọng: [voice, tốc độ, cao độ] */
  voice: {
    d: ['zh-CN-YunyangNeural', '-10%', '+0Hz'], w: ['zh-CN-XiaoxiaoNeural', '-20%', '+0Hz'], me: ['zh-CN-YunxiNeural', '-8%', '+0Hz'],
    wang: ['zh-CN-YunyangNeural', '-15%', '-14Hz'], liu: ['zh-CN-XiaoxiaoNeural', '-15%', '-16Hz'], pang: ['zh-CN-liaoning-XiaobeiNeural', '-8%', '+0Hz'],
    zhou: ['zh-CN-YunjianNeural', '-15%', '-12Hz'], li: ['zh-CN-XiaoxiaoNeural', '-10%', '+2Hz'], zhang: ['zh-CN-YunjianNeural', '-8%', '-4Hz'],
    he: ['zh-CN-YunxiNeural', '-12%', '-12Hz'], chen: ['zh-CN-YunyangNeural', '-10%', '-4Hz'], mei: ['zh-CN-XiaoyiNeural', '-8%', '+0Hz'],
    hu: ['zh-CN-YunxiaNeural', '-5%', '+0Hz'], you: ['zh-CN-YunxiNeural', '-5%', '+8Hz']
  },
  ch: [
    /* ---------- Tuần "tai làng": 6 bài phát âm ---------- */
    {
      id: 'p1', u: 'p1', kind: 'py', t: 'Bốn thanh điệu', npc: 'wang', hint: 'Ông Vương muốn dạy bạn bốn thanh điệu',
      open: [
        ['~', 'Ông Vương dắt con ngựa già ra sân. Ông muốn dạy bạn bốn thanh điệu, "xương sống" của tiếng Trung.'],
        ['wang', '妈。', 'mā', 'Thanh 1: cao và ngang · 妈 = mẹ'],
        ['wang', '麻。', 'má', 'Thanh 2: đi lên, giống dấu sắc · 麻 = tê'],
        ['wang', '马。', 'mǎ', 'Thanh 3: xuống thấp rồi lên · 马 = con ngựa'],
        ['wang', '骂。', 'mà', 'Thanh 4: rơi mạnh xuống · 骂 = mắng'],
        ['wang', '妈，麻，马，骂。', 'mā, má, mǎ, mà', 'Cùng là "ma", khác thanh là khác nghĩa!'],
        ['wang', '八，拔，把，爸。', 'bā, bá, bǎ, bà', 'Tám, nhổ, cầm, bố.'],
        ['~', 'Giờ ông đọc, bạn chọn đúng chữ. Sai thanh là gọi "mẹ" thành "ngựa" đấy!']
      ],
      done: [['wang', '好！好！', 'hǎo! hǎo!', 'Giỏi! Giỏi!']], reward: { gold: 30 }
    },
    {
      id: 'p2', u: 'p2', kind: 'py', t: 'Âm đầu b p m f d t n l', npc: 'hu', hint: 'Tiểu Hổ muốn đố bạn',
      open: [
        ['~', 'Tiểu Hổ chạy tới, tay cầm một nắm gạo. Cậu bé đố bạn phân biệt âm "bật hơi".'],
        ['hu', '爸，怕。', 'bà, pà', 'b không bật hơi · p bật hơi mạnh (đặt tờ giấy trước miệng: đọc p thì giấy bay)'],
        ['hu', '大，他。', 'dà, tā', 'd không bật hơi · t bật hơi'],
        ['hu', '米！', 'mǐ', 'Gạo!'],
        ['hu', '飞！', 'fēi', 'Bay! (f đọc như "ph")'],
        ['hu', '你，来！', 'nǐ, lái', 'Anh, lại đây!']
      ],
      done: [['hu', '你好！', 'nǐ hǎo', 'Anh giỏi đấy!']], reward: { gold: 30 }
    },
    {
      id: 'p3', u: 'p3', kind: 'py', t: 'Âm đầu g k h j q x', npc: 'liu', hint: 'Đàn gà của bà Lưu xổng chuồng!',
      open: [
        ['~', 'Đàn gà của bà Lưu xổng chuồng! Bà vừa đuổi gà vừa dạy bạn nhóm âm g k h j q x.'],
        ['liu', '鸡！鸡！', 'jī! jī!', 'Gà! Gà! (j gần như "ch" nhẹ, đầu lưỡi chạm răng dưới)'],
        ['liu', '七！', 'qī', 'Bảy! (q như "ch" nhưng bật hơi) Bảy con gà!'],
        ['liu', '哥，可，喝。', 'gē, kě, hē', 'g như "c" · k bật hơi · h như "h" hơi khàn'],
        ['liu', '西，家，去。', 'xī, jiā, qù', 'x như "x" mỏng · 去 qù: q + ü'],
        ['~', 'Mẹo: j, q, x đi với ü thì bỏ hai chấm. "qu, ju, xu" vẫn đọc là ü.']
      ],
      done: [['liu', '谢谢你！', 'xièxie nǐ', 'Cảm ơn cháu!']], reward: { gold: 30, item: ['s_luobo', 6] }
    },
    {
      id: 'p4', u: 'p4', kind: 'py', t: 'Âm uốn lưỡi zh ch sh r · z c s', npc: 'chen', hint: 'Chú Trần mời uống trà',
      open: [
        ['~', 'Chú Trần rót trà bên quán. Chữ trên biển quán toàn âm "uốn lưỡi".'],
        ['chen', '茶。', 'chá', 'Trà. (ch: uốn lưỡi và bật hơi)'],
        ['chen', '吃，是，知，日。', 'chī, shì, zhī, rì', 'Ăn, là, biết, ngày · zh ch sh r đều cong đầu lưỡi lên'],
        ['chen', '字，次，四。', 'zì, cì, sì', 'Chữ, lần, bốn · z c s: lưỡi thẳng, chạm sau răng'],
        ['chen', '四，是。', 'sì, shì', 'Bốn và là: chỉ khác nhau ở chỗ uốn lưỡi!']
      ],
      done: [['chen', '喝茶！', 'hē chá', 'Uống trà đi!']], reward: { gold: 30, item: ['baozi', 1] }
    },
    {
      id: 'p5', u: 'p5', kind: 'py', t: 'Vần (vận mẫu)', npc: 'zhou', hint: 'Thầy Chu dạy phần vần',
      open: [
        ['~', 'Gió bấc thổi. Thầy thuốc Chu xoa tay, dạy bạn phần vần.'],
        ['zhou', '冷！', 'lěng', 'Lạnh! (eng gần như "âng")'],
        ['zhou', '门，安。', 'mén, ān', 'Cửa, yên · en ngắn, an mở rộng miệng'],
        ['zhou', '忙，中。', 'máng, zhōng', 'Bận, giữa · ang và ong có âm mũi "ng"'],
        ['zhou', '爱，北，好，口。', 'ài, běi, hǎo, kǒu', 'Yêu, bắc, tốt, miệng · ai, ei, ao, ou'],
        ['zhou', '绿！', 'lǜ', 'Xanh lá · ü: tròn môi như "u" nhưng lưỡi đặt như "i"']
      ],
      done: [['zhou', '很好！', 'hěn hǎo', 'Rất tốt!']], reward: { gold: 30 }
    },
    {
      id: 'p6', u: 'p6', kind: 'py', t: 'Biến điệu khi nói', npc: 'mei', hint: 'Tiểu Mỹ muốn dẫn bạn ra quảng trường',
      open: [
        ['~', 'Tiểu Mỹ dẫn bạn ra quảng trường. Khi nói liền nhiều chữ, thanh điệu "biến" đi một chút!'],
        ['mei', '你好！', 'nǐ hǎo', 'Viết nǐ hǎo nhưng đọc ní hǎo: hai thanh 3 liền nhau thì chữ đầu thành thanh 2'],
        ['mei', '很好！', 'hěn hǎo', 'Đọc là hén hǎo'],
        ['mei', '不是。', 'bú shì', '不 bù đứng trước thanh 4 thì đọc bú'],
        ['mei', '一个，一起！', 'yí gè, yì qǐ', '一 trước thanh 4 đọc yí · trước thanh 1, 2, 3 đọc yì'],
        ['?', 'Tiểu Mỹ chào bạn. Bạn đáp:', [['你好！', 'nǐ hǎo', 'xin chào', 1], ['不是。', 'bú shì', 'không phải', 0]]],
        ['mei', '我们一起去！', 'wǒmen yìqǐ qù', 'Chúng mình cùng đi nào!']
      ],
      done: [['mei', '你很好！', 'nǐ hěn hǎo', 'Bạn giỏi lắm!']], reward: { gold: 30 }
    },

    /* ---------- HSK1 · chương 1 ---------- */
    {
      id: 'h1', u: 'h1', kind: 'hsk', t: 'Chào hỏi', npc: 'liu', hint: 'Bà Lưu đang đẩy xe hàng qua đường',
      open: [
        ['~', 'Bạn đi vội, va phải xe hàng của bà Lưu. Củ cải lăn khắp đường!'],
        ['?', 'Nói xin lỗi bà:', [['对不起！', 'duìbuqǐ', 'xin lỗi', 1], ['谢谢！', 'xièxie', 'cảm ơn', 0], ['再见！', 'zàijiàn', 'tạm biệt', 0]]],
        ['liu', '没关系，没关系。', 'méi guānxi, méi guānxi', 'Không sao, không sao.'],
        ['liu', '你好！', 'nǐ hǎo', 'Chào cháu!'],
        ['?', 'Bà lớn tuổi, chào thật lễ phép:', [['您好！', 'nín hǎo', 'chào bà (lễ phép)', 1], ['你们好！', 'nǐmen hǎo', 'chào các bạn', 0]], { note: '您 nín là "ngài", dùng với người lớn tuổi, thầy cô, khách.' }],
        ['~', 'Bạn nhặt củ cải giúp bà, xếp lại lên xe.'],
        ['liu', '谢谢你！', 'xièxie nǐ', 'Cảm ơn cháu!'],
        ['?', 'Đáp lại lời cảm ơn:', [['不客气！', 'bú kèqi', 'đừng khách sáo', 1], ['没关系！', 'méi guānxi', 'không sao', 0], ['对不起！', 'duìbuqǐ', 'xin lỗi', 0]]],
        ['liu', '再见！', 'zàijiàn', 'Tạm biệt!'],
        ['~', 'Bà Lưu dặn: đi chào cả làng một vòng đi, ai cũng muốn gặp cháu của A Hoa.']
      ],
      tasks: [
        {
          k: 'wang', hint: 'Chào ông Vương thật lễ phép', l: [
            ['wang', '你好！', 'nǐ hǎo', 'Chào cháu!'],
            ['?', 'Ông là người lớn tuổi:', [['您好！', 'nín hǎo', 'chào ông (lễ phép)', 1], ['你们好！', 'nǐmen hǎo', 'chào các bạn', 0], ['再见！', 'zàijiàn', 'tạm biệt', 0]]],
            ['wang', '好，好！', 'hǎo, hǎo', 'Tốt, tốt!']]
        },
        {
          k: 'mei', hint: 'Chào hai bạn nhỏ Tiểu Mỹ và Tiểu Hổ', l: [
            ['mei', '你好！', 'nǐ hǎo', 'Chào bạn!'],
            ['hu', '你好！你好！', 'nǐ hǎo! nǐ hǎo!', 'Chào anh! Chào anh!'],
            ['?', 'Có hai người, chào cả hai:', [['你们好！', 'nǐmen hǎo', 'chào các bạn', 1], ['您好！', 'nín hǎo', 'chào ngài', 0]], { note: '你们 nǐmen = các bạn · 我们 wǒmen = chúng tôi' }],
            ['hu', '我们好！我们好！', 'wǒmen hǎo! wǒmen hǎo!', 'Bọn em khoẻ! Bọn em khoẻ! (Tiểu Hổ nói đùa)'],
            ['mei', '再见！', 'zàijiàn', 'Tạm biệt nhé!']]
        },
        {
          k: 'pang', hint: 'Ghé thím Bàn bán bánh bao', l: [
            ['pang', '你好！给你！', 'nǐ hǎo! gěi nǐ', 'Chào cháu! Cho cháu này! (thím đưa cái bánh bao nóng)', { give: ['baozi', 1] }],
            ['?', 'Nhận quà thì nói:', [['谢谢！', 'xièxie', 'cảm ơn', 1], ['没关系。', 'méi guānxi', 'không sao', 0], ['对不起。', 'duìbuqǐ', 'xin lỗi', 0]]],
            ['pang', '不客气！', 'bú kèqi', 'Đừng khách sáo!']]
        },
        {
          k: 'zhang', hint: 'Lão Trương thợ rèn đi ngang qua', l: [
            ['~', 'Lão Trương vác búa đi ngang, va vào vai bạn.'],
            ['zhang', '对不起！', 'duìbuqǐ', 'Xin lỗi!'],
            ['?', 'Bạn đáp:', [['没关系。', 'méi guānxi', 'không sao', 1], ['不客气。', 'bú kèqi', 'đừng khách sáo', 0], ['谢谢。', 'xièxie', 'cảm ơn', 0]]],
            ['zhang', '谢谢你！', 'xièxie nǐ', 'Cảm ơn cậu!'],
            ['?', 'Lão cảm ơn bạn:', [['不客气！', 'bú kèqi', 'không có gì', 1], ['对不起！', 'duìbuqǐ', 'xin lỗi', 0]]]]
        },
        {
          k: 'chen', hint: 'Chào chú Trần ở quán trà', l: [
            ['chen', '你好！', 'nǐ hǎo', 'Chào cháu!'],
            ['?', 'Chào lại chú:', [['您好！', 'nín hǎo', 'chào chú (lễ phép)', 1], ['再见！', 'zàijiàn', 'tạm biệt', 0]]],
            ['~', 'Chú Trần dọn quán. Trời sắp tối.'],
            ['chen', '再见！', 'zàijiàn', 'Tạm biệt!'],
            ['?', 'Chào tạm biệt chú:', [['再见！', 'zàijiàn', 'tạm biệt', 1], ['你好！', 'nǐ hǎo', 'xin chào', 0]]]]
        }
      ],
      cls: ['li', '你好！晚上来学校！', 'nǐ hǎo! wǎnshang lái xuéxiào', 'Chào em! Tối nay đến trường học nhé! (18:00–21:00)'],
      test: {
        npc: 'wang', l: [
          ['~', 'Thử thách chương 1: ông Vương dẫn bạn đi một vòng làng. Không có phụ đề, tự hiểu nhé!'],
          ['liu', '你好！', 'nǐ hǎo', 'Chào cháu!'],
          ['?', 'Bà Lưu chào bạn:', [['您好！', 'nín hǎo', '', 1], ['再见！', 'zàijiàn', '', 0], ['对不起！', 'duìbuqǐ', '', 0]]],
          ['~', 'Quả bóng của Tiểu Hổ bay trúng đầu bạn.'],
          ['hu', '对不起！对不起！', 'duìbuqǐ! duìbuqǐ!', 'Xin lỗi! Xin lỗi!'],
          ['?', 'Đáp Tiểu Hổ:', [['没关系！', 'méi guānxi', '', 1], ['不客气！', 'bú kèqi', '', 0], ['谢谢！', 'xièxie', '', 0]]],
          ['wang', '给你。', 'gěi nǐ', 'Cho cháu. (ông đưa bạn quả táo)'],
          ['?', 'Ông Vương đưa bạn quả táo:', [['谢谢您！', 'xièxie nín', '', 1], ['没关系！', 'méi guānxi', '', 0], ['您好！', 'nín hǎo', '', 0]]],
          ['wang', '不客气！', 'bú kèqi', 'Đừng khách sáo!'],
          ['?', 'Tiểu Mỹ và Tiểu Hổ cùng chạy tới:', [['你们好！', 'nǐmen hǎo', '', 1], ['我们好！', 'wǒmen hǎo', '', 0], ['您好！', 'nín hǎo', '', 0]]],
          ['mei', '你好！', 'nǐ hǎo', 'Chào anh!'],
          ['?', 'Trời tối, bạn chia tay ông Vương:', [['再见！', 'zàijiàn', '', 1], ['你好！', 'nǐ hǎo', '', 0], ['谢谢！', 'xièxie', '', 0]]],
          ['wang', '再见！', 'zàijiàn', 'Tạm biệt!']]
      },
      diary: [['我来了。', 'wǒ lái le.', 'Tôi đến rồi.'], ['王大哥说：「你好！」', 'Wáng dàgē shuō: "nǐ hǎo!"', 'Anh Vương nói: "Chào cô!"'], ['我说：「您好！谢谢！」', 'wǒ shuō: "nín hǎo! xièxie!"', 'Tôi nói: "Chào anh! Cảm ơn!"'], ['我不会说中文。', 'wǒ bú huì shuō Zhōngwén.', 'Tôi không biết nói tiếng Trung.']],
      reward: { gold: 100, item: ['s_baicai', 10] }
    },

    /* ---------- HSK1 · chương 2 ---------- */
    {
      id: 'h2', u: 'h2', kind: 'hsk', t: 'Bạn tên là gì?', npc: 'wang', hint: 'Ông Vương gọi cả làng ra quảng trường',
      open: [
        ['~', 'Ông Vương đánh trống gọi cả làng ra quảng trường để chào người mới.'],
        ['wang', '大家好！', 'dàjiā hǎo', 'Chào cả làng! (大家 dàjiā = mọi người)'],
        ['mei', '请问，你叫什么名字？', 'qǐngwèn, nǐ jiào shénme míngzi?', 'Xin hỏi, bạn tên là gì?'],
        ['?', 'Giới thiệu tên bạn (Nguyễn Minh = 阮明 Ruǎn Míng):', [['我叫阮明。', 'wǒ jiào Ruǎn Míng', 'tôi tên là Nguyễn Minh', 1], ['你叫什么？', 'nǐ jiào shénme', 'bạn tên gì?', 0], ['我姓什么？', 'wǒ xìng shénme', 'tôi họ gì?', 0]], { note: 'Tên Việt đọc theo âm Hán: Nguyễn = 阮 Ruǎn, Minh = 明 Míng.' }],
        ['mei', '我叫小美。认识你很高兴！', 'wǒ jiào Xiǎo Měi. rènshi nǐ hěn gāoxìng!', 'Mình tên Tiểu Mỹ. Rất vui được quen bạn!'],
        ['?', 'Đáp: "Mình cũng rất vui"', [['我也很高兴！', 'wǒ yě hěn gāoxìng', 'mình cũng rất vui', 1], ['我不高兴。', 'wǒ bù gāoxìng', 'mình không vui', 0]]],
        ['wang', '他叫阮明！', 'tā jiào Ruǎn Míng!', 'Cậu ấy tên là Nguyễn Minh!'],
        ['~', 'Cả làng vỗ tay. Ông Vương đưa bạn một cuốn sổ nhỏ: "Đi hỏi họ của mọi người rồi ghi vào đây nhé."']
      ],
      tasks: [
        {
          k: 'liu', hint: 'Hỏi họ của bà Lưu', l: [
            ['?', 'Hỏi họ của bà, thật lễ phép:', [['请问，您姓什么？', 'qǐngwèn, nín xìng shénme?', 'xin hỏi, bà họ gì?', 1], ['你叫什么？', 'nǐ jiào shénme', 'mày tên gì?', 0]], { note: '请问 qǐngwèn = "xin hỏi", mở đầu câu hỏi cho lịch sự.' }],
            ['liu', '我姓刘。', 'wǒ xìng Liú', 'Bà họ Lưu.'],
            ['liu', '认识你很高兴！', 'rènshi nǐ hěn gāoxìng!', 'Quen cháu bà vui lắm!']]
        },
        {
          k: 'zhou', hint: 'Hỏi họ của thầy thuốc', l: [
            ['?', 'Hỏi họ của thầy:', [['请问，您姓什么？', 'qǐngwèn, nín xìng shénme?', 'xin hỏi, thầy họ gì?', 1], ['您叫我什么？', 'nín jiào wǒ shénme', 'thầy gọi tôi là gì?', 0]]],
            ['zhou', '我姓周。你也姓周吗？', 'wǒ xìng Zhōu. nǐ yě xìng Zhōu ma?', 'Ta họ Chu. Cháu cũng họ Chu à?'],
            ['?', 'Bạn không họ Chu:', [['不，我不姓周，我姓阮。', 'bù, wǒ bú xìng Zhōu, wǒ xìng Ruǎn', 'không, cháu không họ Chu, cháu họ Nguyễn', 1], ['对，我也姓周。', 'duì, wǒ yě xìng Zhōu', 'vâng, cháu cũng họ Chu', 0]]]]
        },
        {
          k: 'zhang', hint: 'Lão Trương quên tên bạn', l: [
            ['zhang', '对不起，你叫什么名字？', 'duìbuqǐ, nǐ jiào shénme míngzi?', 'Xin lỗi, cậu tên là gì nhỉ?'],
            ['?', 'Không sao, nhắc lại tên:', [['没事！我叫阮明。', 'méishì! wǒ jiào Ruǎn Míng', 'không sao! tôi tên Nguyễn Minh', 1], ['不客气！', 'bú kèqi', 'đừng khách sáo', 0]], { note: '没事 méishì = 没关系: không sao đâu.' }],
            ['zhang', '我姓张。', 'wǒ xìng Zhāng', 'Tôi họ Trương.']]
        },
        {
          k: 'he', hint: 'Làm quen với bác thợ mộc', l: [
            ['he', '你好！你是阮明吗？', 'nǐ hǎo! nǐ shì Ruǎn Míng ma?', 'Chào cậu! Cậu là Nguyễn Minh à?'],
            ['?', 'Đúng là bạn:', [['是，我是阮明。请问，您姓什么？', 'shì, wǒ shì Ruǎn Míng. qǐngwèn, nín xìng shénme?', 'vâng, tôi là Nguyễn Minh. xin hỏi, bác họ gì?', 1], ['不，我不是。', 'bù, wǒ bú shì', 'không, không phải tôi', 0]]],
            ['he', '我姓何。认识你很高兴！', 'wǒ xìng Hé. rènshi nǐ hěn gāoxìng!', 'Tôi họ Hà. Rất vui được quen cậu!']]
        },
        {
          k: 'chen', hint: 'Hỏi chú Trần', l: [
            ['chen', '你好！我姓陈。', 'nǐ hǎo! wǒ xìng Chén', 'Chào cháu! Chú họ Trần.'],
            ['chen', '你认识小美吗？', 'nǐ rènshi Xiǎo Měi ma?', 'Cháu quen Tiểu Mỹ chưa?'],
            ['?', 'Bạn đã quen Tiểu Mỹ:', [['认识！她很好。', 'rènshi! tā hěn hǎo', 'quen ạ! cô ấy rất tốt', 1], ['我不叫小美。', 'wǒ bú jiào Xiǎo Měi', 'cháu không tên Tiểu Mỹ', 0]]],
            ['chen', '很好！', 'hěn hǎo', 'Tốt lắm!']]
        }
      ],
      cls: ['li', '晚上来学校！', 'wǎnshang lái xuéxiào', 'Tối nay đến lớp học bài 2 nhé!'],
      test: {
        npc: 'mei', l: [
          ['~', 'Thử thách chương 2: Tiểu Mỹ đóng vai người lạ hỏi chuyện bạn. Không có phụ đề!'],
          ['mei', '你好！请问，你叫什么名字？', 'nǐ hǎo! qǐngwèn, nǐ jiào shénme míngzi?', ''],
          ['?', '', [['我叫阮明。', 'wǒ jiào Ruǎn Míng', '', 1], ['我是什么名字。', 'wǒ shì shénme míngzi', '', 0], ['你叫阮明。', 'nǐ jiào Ruǎn Míng', '', 0]]],
          ['mei', '你姓什么？', 'nǐ xìng shénme?', ''],
          ['?', '', [['我姓阮。', 'wǒ xìng Ruǎn', '', 1], ['你姓阮。', 'nǐ xìng Ruǎn', '', 0], ['我叫什么。', 'wǒ jiào shénme', '', 0]]],
          ['mei', '认识你很高兴！', 'rènshi nǐ hěn gāoxìng!', ''],
          ['?', '', [['认识你我也很高兴！', 'rènshi nǐ wǒ yě hěn gāoxìng', '', 1], ['对不起！', 'duìbuqǐ', '', 0], ['再见！', 'zàijiàn', '', 0]]],
          ['mei', '他姓什么？', 'tā xìng shénme?', '(Tiểu Mỹ chỉ ông Vương)'],
          ['?', '', [['他姓王。', 'tā xìng Wáng', '', 1], ['我姓王。', 'wǒ xìng Wáng', '', 0], ['他是王。', 'tā shì Wáng', '', 0]]],
          ['mei', '你是王大爷吗？', 'nǐ shì Wáng dàye ma?', '(Tiểu Mỹ trêu bạn)'],
          ['?', '', [['不是，我是阮明！', 'bú shì, wǒ shì Ruǎn Míng', '', 1], ['是，我是王大爷。', 'shì, wǒ shì Wáng dàye', '', 0]]],
          ['mei', '哈哈，对不起！', 'hāha, duìbuqǐ!', ''],
          ['?', '', [['没事！', 'méishì', '', 1], ['不客气！', 'bú kèqi', '', 0]]]]
      },
      diary: [['我姓阮，我叫阮花。', 'wǒ xìng Ruǎn, wǒ jiào Ruǎn Huā.', 'Tôi họ Nguyễn, tên là Nguyễn Hoa.'], ['他们叫我阿花。', 'tāmen jiào wǒ Ā Huā.', 'Mọi người gọi tôi là A Hoa.'], ['认识他们，我很高兴。', 'rènshi tāmen, wǒ hěn gāoxìng.', 'Quen được họ, tôi rất vui.']],
      reward: { gold: 100, item: ['s_tudou', 8] }
    },

    /* ---------- HSK1 · chương 3 ---------- */
    {
      id: 'h3', u: 'h3', kind: 'hsk', t: 'Bạn là người nước nào?', npc: 'li', hint: 'Cô Lý muốn hỏi chuyện bạn',
      open: [
        ['li', '你好！我是李老师。', 'nǐ hǎo! wǒ shì Lǐ lǎoshī.', 'Chào em! Cô là cô Lý.'],
        ['li', '你是哪国人？', 'nǐ shì nǎ guó rén?', 'Em là người nước nào?'],
        ['?', 'Bạn là người Việt Nam:', [['我是越南人。', 'wǒ shì Yuènán rén', 'tôi là người Việt Nam', 1], ['我是中国人。', 'wǒ shì Zhōngguó rén', 'tôi là người Trung Quốc', 0], ['我是法国人。', 'wǒ shì Fǎguó rén', 'tôi là người Pháp', 0]]],
        ['li', '越南人！你是学生吗？', 'Yuènán rén! nǐ shì xuésheng ma?', 'Người Việt Nam! Em là học sinh à?'],
        ['?', 'Bạn đến làng để học:', [['对，我是学生。', 'duì, wǒ shì xuésheng', 'vâng, em là học sinh', 1], ['我是老师。', 'wǒ shì lǎoshī', 'em là giáo viên', 0]], { note: '吗 ma đặt cuối câu biến câu kể thành câu hỏi có/không.' }],
        ['hu', '我是法国人！', 'wǒ shì Fǎguó rén!', 'Em là người Pháp! (Tiểu Hổ chen vào)'],
        ['li', '小虎，你不是法国人，你是中国人！', 'Xiǎo Hǔ, nǐ bú shì Fǎguó rén, nǐ shì Zhōngguó rén!', 'Tiểu Hổ, em không phải người Pháp, em là người Trung Quốc!'],
        ['~', 'Cả đám cười ồ. Cô Lý kể: ngày xưa chính bà Hoa đã dạy cô đọc những chữ đầu tiên.'],
        ['li', '阿花是我的老师。', 'Ā Huā shì wǒ de lǎoshī.', 'Bà A Hoa là cô giáo của cô.'],
        ['li', '我们学中文！', 'wǒmen xué Zhōngwén!', 'Chúng ta học tiếng Trung nào!']
      ],
      tasks: [
        {
          k: 'mei', hint: 'Tiểu Mỹ có tấm ảnh muốn khoe', l: [
            ['mei', '这是谁？', 'zhè shì shéi?', 'Đây là ai? (Mỹ đưa bạn tấm ảnh)'],
            ['?', 'Cô gái trong ảnh rất giống Mỹ:', [['她是你姐姐吗？', 'tā shì nǐ jiějie ma?', 'cô ấy là chị gái bạn à?', 1], ['她是你女朋友吗？', 'tā shì nǐ nǚpéngyou ma?', 'cô ấy là bạn gái bạn à?', 0]]],
            ['mei', '对！她是我姐姐。她在法国工作。', 'duì! tā shì wǒ jiějie. tā zài Fǎguó gōngzuò.', 'Đúng! Đó là chị mình. Chị ấy làm việc ở Pháp.'],
            ['mei', '我很想她。', 'wǒ hěn xiǎng tā.', 'Mình nhớ chị lắm.']]
        },
        {
          k: 'hu', hint: 'Tiểu Hổ lại trêu bạn', l: [
            ['hu', '她是谁？她是你女朋友吗？', 'tā shì shéi? tā shì nǐ nǚpéngyou ma?', 'Chị ấy là ai? Bạn gái anh à? (Hổ chỉ Tiểu Mỹ)'],
            ['?', 'Mỹ là bạn của bạn thôi:', [['不是！她是我的朋友。', 'bú shì! tā shì wǒ de péngyou', 'không phải! cô ấy là bạn tôi', 1], ['对，她是我女朋友。', 'duì, tā shì wǒ nǚpéngyou', 'đúng, bạn gái anh đấy', 0]]],
            ['hu', '哈哈！', 'hāha!', 'Ha ha!']]
        },
        {
          k: 'zhou', hint: 'Thầy Chu hỏi thăm công việc', l: [
            ['zhou', '你好！你工作忙吗？', 'nǐ hǎo! nǐ gōngzuò máng ma?', 'Chào cháu! Công việc có bận không?'],
            ['?', 'Làm ruộng cũng hơi bận:', [['还好，不太忙。', 'hái hǎo, bú tài máng', 'cũng được, không bận lắm', 1], ['我是中国人。', 'wǒ shì Zhōngguó rén', 'tôi là người Trung Quốc', 0]], { note: '不太 bú tài = không… lắm · 太…了 = quá…' }],
            ['zhou', '我太忙了！', 'wǒ tài máng le!', 'Ta bận quá đi mất!']]
        },
        {
          k: 'wang', hint: 'Ông Vương ngồi một mình bên hiên', l: [
            ['wang', '你想越南吗？', 'nǐ xiǎng Yuènán ma?', 'Cháu có nhớ Việt Nam không?'],
            ['?', 'Bạn trả lời thật lòng:', [['想。我很想越南。', 'xiǎng. wǒ hěn xiǎng Yuènán.', 'có. cháu rất nhớ Việt Nam', 1], ['还好，不太想。', 'hái hǎo, bú tài xiǎng', 'cũng ổn, không nhớ lắm', 1]]],
            ['wang', '你的中文很好！', 'nǐ de Zhōngwén hěn hǎo!', 'Tiếng Trung của cháu giỏi rồi đấy!'],
            ['wang', '你奶奶也很想越南。', 'nǐ nǎinai yě hěn xiǎng Yuènán.', 'Bà cháu cũng rất nhớ Việt Nam.'],
            ['~', 'Ông Vương im lặng nhìn về phía núi. Có điều gì đó ông chưa kể.']]
        },
        {
          k: 'you', hint: 'Tiểu Bưu đang gọi điện thoại', l: [
            ['you', '喂？喂？你好！', 'wèi? wèi? nǐ hǎo!', 'A lô? A lô? Xin chào!'],
            ['you', '对，对。他是越南人，他叫阮明。', 'duì, duì. tā shì Yuènán rén, tā jiào Ruǎn Míng.', 'Đúng, đúng. Anh ấy là người Việt Nam, tên là Nguyễn Minh.'],
            ['~', 'Tiểu Bưu cúp máy: có người ở thị trấn hỏi thăm về bạn!'],
            ['?', 'Hỏi: "Là ai vậy?"', [['是谁？', 'shì shéi?', 'là ai?', 1], ['是哪国？', 'shì nǎ guó?', 'là nước nào?', 0]]],
            ['you', '我不认识她。', 'wǒ bú rènshi tā.', 'Em không quen bà ấy.']]
        }
      ],
      cls: ['li', '晚上来学校！', 'wǎnshang lái xuéxiào', 'Tối nay đến lớp học bài 3 nhé!'],
      test: {
        npc: 'li', l: [
          ['~', 'Thử thách chương 3: cô Lý giới thiệu bạn với khách từ thị trấn. Không có phụ đề!'],
          ['li', '你是哪国人？', 'nǐ shì nǎ guó rén?', ''],
          ['?', '', [['我是越南人。', 'wǒ shì Yuènán rén', '', 1], ['我是哪国人？', 'wǒ shì nǎ guó rén', '', 0], ['我是老师。', 'wǒ shì lǎoshī', '', 0]]],
          ['li', '你是老师吗？', 'nǐ shì lǎoshī ma?', ''],
          ['?', '', [['不是，我是学生。', 'bú shì, wǒ shì xuésheng', '', 1], ['对，我是学生。', 'duì, wǒ shì xuésheng', '', 0], ['我不是越南人。', 'wǒ bú shì Yuènán rén', '', 0]]],
          ['li', '这是谁？', 'zhè shì shéi?', '(cô Lý chỉ Tiểu Mỹ)'],
          ['?', '', [['她是小美，她是我的朋友。', 'tā shì Xiǎo Měi, tā shì wǒ de péngyou', '', 1], ['我是小美。', 'wǒ shì Xiǎo Měi', '', 0], ['她是我姐姐。', 'tā shì wǒ jiějie', '', 0]]],
          ['li', '你忙吗？', 'nǐ máng ma?', ''],
          ['?', '', [['不太忙。', 'bú tài máng', '', 1], ['我很想。', 'wǒ hěn xiǎng', '', 0], ['对，我是中国人。', 'duì, wǒ shì Zhōngguó rén', '', 0]]],
          ['li', '你是中国人吗？', 'nǐ shì Zhōngguó rén ma?', ''],
          ['?', '', [['不是，我是越南人。', 'bú shì, wǒ shì Yuènán rén', '', 1], ['对，我是越南人。', 'duì, wǒ shì Yuènán rén', '', 0], ['是，我是法国人。', 'shì, wǒ shì Fǎguó rén', '', 0]]],
          ['li', '太好了！', 'tài hǎo le!', 'Tuyệt quá!']]
      },
      diary: [['我是越南人，我是老师。', 'wǒ shì Yuènán rén, wǒ shì lǎoshī.', 'Tôi là người Việt Nam, tôi là giáo viên.'], ['我的学生是中国人。', 'wǒ de xuésheng shì Zhōngguó rén.', 'Học trò của tôi là người Trung Quốc.'], ['我很想越南，也很想我的姐姐。', 'wǒ hěn xiǎng Yuènán, yě hěn xiǎng wǒ de jiějie.', 'Tôi rất nhớ Việt Nam, cũng rất nhớ chị gái tôi.']],
      reward: { gold: 120, item: ['s_caomei', 6] }
    }
  ]
};
