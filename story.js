/* Hành trình Thanh Sơn · kịch bản theo chương (HSK标准教程1 + 6 bài phát âm).
   Dòng thoại:  [người nói, chữ Hán, pinyin, nghĩa Việt, {tuỳ chọn}]
   Lời dẫn:     ['~', 'tiếng Việt']
   Bạn chọn:    ['?', 'gợi ý tiếng Việt', [[chữ Hán, pinyin, nghĩa, đúng?], ...]]
   Giọng đọc thu sẵn: gocollect-tele-bot/tools/hoc_voice.js -> g/v/*.bin (mỗi nhân vật một giọng). */
window.STORY = {
  /* giọng: [voice, tốc độ, cao độ] */
  // 22/12: chỉ dùng giọng nghe rõ thanh (Xiaoxiao, Xiaoyi, Yunxi, Yunxia). KHÔNG dùng Yunyang/Yunjian (khàn, chữ đơn mất thanh), Xiaobei (giọng Đông Bắc)
  voice: {
    d: ['zh-CN-XiaoxiaoNeural', '-20%', '+0Hz'], w: ['zh-CN-XiaoxiaoNeural', '-30%', '+0Hz'], me: ['zh-CN-YunxiNeural', '-15%', '+0Hz'],
    wang: ['zh-CN-YunxiNeural', '-22%', '-8Hz'], liu: ['zh-CN-XiaoxiaoNeural', '-20%', '-10Hz'], pang: ['zh-CN-XiaoyiNeural', '-15%', '-10Hz'],
    zhou: ['zh-CN-YunxiNeural', '-18%', '-4Hz'], li: ['zh-CN-XiaoxiaoNeural', '-20%', '+2Hz'], zhang: ['zh-CN-YunxiNeural', '-14%', '-10Hz'],
    he: ['zh-CN-YunxiNeural', '-18%', '-6Hz'], chen: ['zh-CN-YunxiNeural', '-18%', '-2Hz'], mei: ['zh-CN-XiaoyiNeural', '-15%', '+0Hz'],
    hu: ['zh-CN-YunxiaNeural', '-15%', '+0Hz'], you: ['zh-CN-YunxiNeural', '-12%', '+6Hz'], tel: ['zh-CN-XiaoyiNeural', '-12%', '-5Hz']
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
    },

    /* ---------- HSK1 · chương 4 ---------- */
    {
      id: 'h4', u: 'h4', kind: 'hsk', t: 'Nhà bạn có mấy người?', npc: 'pang', hint: 'Tiệm bánh bao treo đèn lồng đỏ, thím Bàn đang gọi bạn',
      open: [
        ['~', 'Sáng nay tiệm bánh bao treo đèn lồng đỏ. Thím Bàn bận tối mắt: hôm nay là sinh nhật Tiểu Hổ!'],
        ['pang', '你好！我儿子小虎今年八岁！', 'nǐ hǎo! wǒ érzi Xiǎo Hǔ jīnnián bā suì!', 'Chào cháu! Con trai thím, Tiểu Hổ, năm nay tám tuổi!'],
        ['?', 'Hỏi thím có mấy đứa con:', [['您有几个孩子？', 'nín yǒu jǐ gè háizi?', 'thím có mấy đứa con?', 1], ['您多大？', 'nín duō dà?', 'thím bao nhiêu tuổi?', 0], ['你几岁？', 'nǐ jǐ suì?', 'cháu mấy tuổi?', 0]], { note: '几 jǐ hỏi số nhỏ (thường dưới 10) · 多少 duōshao hỏi số lớn hoặc chưa biết.' }],
        ['pang', '我有两个孩子，一个儿子，一个女儿。', 'wǒ yǒu liǎng gè háizi, yí gè érzi, yí gè nǚ\'ér.', 'Thím có hai đứa: một trai, một gái.'],
        ['pang', '我女儿三岁。你有哥哥吗？', 'wǒ nǚ\'ér sān suì. nǐ yǒu gēge ma?', 'Con gái thím ba tuổi. Cháu có anh trai không?'],
        ['?', 'Bạn là con một:', [['没有。我没有哥哥，也没有妹妹。', 'méiyǒu. wǒ méiyǒu gēge, yě méiyǒu mèimei.', 'không ạ. cháu không có anh trai, cũng không có em gái', 1], ['不有。我不有哥哥。', 'bù yǒu. wǒ bù yǒu gēge.', '(sai: không nói 不有)', 0]], { note: '有 yǒu = có · phủ định của 有 luôn là 没有 méiyǒu, không bao giờ nói 不有.' }],
        ['pang', '你家有几口人？', 'nǐ jiā yǒu jǐ kǒu rén?', 'Nhà cháu có mấy người?'],
        ['?', 'Nhà bạn ở Hà Nội có bố, mẹ và bạn:', [['我家有三口人：爸爸、妈妈和我。', 'wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.', 'nhà cháu có ba người: bố, mẹ và cháu', 1], ['我家有三个口。', 'wǒ jiā yǒu sān gè kǒu.', 'nhà cháu có ba cái miệng', 0]], { note: 'Đếm người trong nhà dùng 口 kǒu (miệng): 几口人 jǐ kǒu rén. Nối hai người/vật bằng 和 hé = và.' }],
        ['~', 'Thím Bàn nhờ bạn đi mời khách tới tiệc sinh nhật tối nay, tiện hỏi mỗi nhà có mấy người để thím hấp đủ bánh.'],
        ['pang', '谢谢你！', 'xièxie nǐ!', 'Cảm ơn cháu!']
      ],
      tasks: [
        {
          k: 'hu', hint: 'Chúc mừng sinh nhật Tiểu Hổ', l: [
            ['hu', '我今年八岁！你多大？', 'wǒ jīnnián bā suì! nǐ duō dà?', 'Em năm nay tám tuổi! Anh bao nhiêu tuổi?'],
            ['?', 'Bạn hai mươi lăm tuổi:', [['我二十五岁。', 'wǒ èrshíwǔ suì.', 'anh hai mươi lăm tuổi', 1], ['我二十五个。', 'wǒ èrshíwǔ gè.', 'anh hai mươi lăm cái', 0]], { note: 'Hỏi tuổi trẻ con: 你几岁？ · hỏi tuổi người lớn: 你多大？ Trả lời bằng 岁 suì.' }],
            ['hu', '哈哈，你很大！', 'hāha, nǐ hěn dà!', 'Ha ha, anh già quá!'],
            ['hu', '我有一个妹妹。她三岁。', 'wǒ yǒu yí gè mèimei. tā sān suì.', 'Em có một em gái. Nó ba tuổi.'],
            ['?', 'Hỏi: bố em đâu? → hỏi "Còn bố em thì sao?"', [['你爸爸呢？', 'nǐ bàba ne?', 'còn bố em thì sao?', 1], ['你爸爸吗？', 'nǐ bàba ma?', '(câu cụt, sai)', 0]], { note: '呢 ne đặt sau một người/vật để hỏi lại: 你呢？ = còn bạn thì sao?' }],
            ['hu', '我爸爸很忙。他也很大！', 'wǒ bàba hěn máng. tā yě hěn dà!', 'Bố em bận lắm. Bố cũng già rồi!']]
        },
        {
          k: 'liu', hint: 'Mời bà Lưu, hỏi nhà bà có mấy người', l: [
            ['?', 'Hỏi bà: nhà bà có mấy người?', [['您家有几口人？', 'nín jiā yǒu jǐ kǒu rén?', 'nhà bà có mấy người?', 1], ['您有几岁？', 'nín yǒu jǐ suì?', 'bà có mấy tuổi?', 0]]],
            ['liu', '我有三个孩子：两个儿子，一个女儿。', 'wǒ yǒu sān gè háizi: liǎng gè érzi, yí gè nǚ\'ér.', 'Bà có ba người con: hai trai, một gái.'],
            ['liu', '他们工作很忙。', 'tāmen gōngzuò hěn máng.', 'Chúng nó đi làm bận lắm.'],
            ['?', 'Hỏi: con gái bà bao nhiêu tuổi?', [['您女儿多大？', 'nín nǚ\'ér duō dà?', 'con gái bà bao nhiêu tuổi?', 1], ['您女儿几个？', 'nín nǚ\'ér jǐ gè?', 'con gái bà mấy cái?', 0]]],
            ['liu', '她今年四十岁。', 'tā jīnnián sìshí suì.', 'Năm nay nó bốn mươi tuổi.'],
            ['liu', '你奶奶的女儿……也四十多岁。', 'nǐ nǎinai de nǚ\'ér…… yě sìshí duō suì.', 'Con gái của bà cháu… cũng ngoài bốn mươi rồi.'],
            ['~', 'Bà Lưu vội lấy tay che miệng. "Con gái của bà?" Bạn chưa từng nghe nói bà nội có con gái.']]
        },
        {
          k: 'mei', hint: 'Tiểu Mỹ kể về gia đình', l: [
            ['mei', '我家有四口人：爸爸、妈妈、姐姐和我。', 'wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ.', 'Nhà mình có bốn người: bố, mẹ, chị gái và mình.'],
            ['mei', '你呢？你有姐姐吗？', 'nǐ ne? nǐ yǒu jiějie ma?', 'Còn bạn? Bạn có chị gái không?'],
            ['?', 'Bạn không có chị gái:', [['我没有姐姐。', 'wǒ méiyǒu jiějie.', 'mình không có chị gái', 1], ['我不有姐姐。', 'wǒ bù yǒu jiějie.', '(sai: không nói 不有)', 0]]],
            ['mei', '我姐姐有一个儿子，他两岁！', 'wǒ jiějie yǒu yí gè érzi, tā liǎng suì!', 'Chị mình có một cậu con trai, hai tuổi!'],
            ['?', 'Khen: "Hay quá!"', [['太好了！', 'tài hǎo le!', 'tuyệt quá!', 1], ['没关系。', 'méi guānxi.', 'không sao', 0]], { note: 'Đếm số 2 trước lượng từ dùng 两 liǎng: 两个, 两岁. Đọc số thì dùng 二 èr: 二十五.' }],
            ['mei', '你认识多少人？', 'nǐ rènshi duōshao rén?', 'Bạn quen được bao nhiêu người rồi?'],
            ['?', '', [['我认识很多人！', 'wǒ rènshi hěn duō rén!', 'mình quen nhiều người lắm!', 1], ['我认识多少人。', 'wǒ rènshi duōshao rén.', '(sai: đây là câu hỏi)', 0]]]]
        },
        {
          k: 'wang', hint: 'Mời ông Vương tới tiệc', l: [
            ['wang', '好！好！', 'hǎo! hǎo!', 'Được! Được!'],
            ['?', 'Hỏi ông có con không:', [['您有孩子吗？', 'nín yǒu háizi ma?', 'ông có con không?', 1], ['您是孩子吗？', 'nín shì háizi ma?', 'ông là trẻ con à?', 0]]],
            ['wang', '我有一个儿子。他今年三十岁，工作很忙。', 'wǒ yǒu yí gè érzi. tā jīnnián sānshí suì, gōngzuò hěn máng.', 'Ông có một đứa con trai. Năm nay nó ba mươi, công việc bận lắm.'],
            ['wang', '你奶奶有两个孩子。', 'nǐ nǎinai yǒu liǎng gè háizi.', 'Bà cháu có hai người con.'],
            ['?', 'Bạn chỉ biết bố mình là con một:', [['两个？我爸爸有妹妹吗？', 'liǎng gè? wǒ bàba yǒu mèimei ma?', 'hai người? bố cháu có em gái sao?', 1], ['两个？我爸爸有姐姐吗？', 'liǎng gè? wǒ bàba yǒu jiějie ma?', 'hai người? bố cháu có chị gái sao?', 1]]],
            ['wang', '……对不起，我太忙了。', '…… duìbuqǐ, wǒ tài máng le.', '…Xin lỗi, ông bận quá.'],
            ['~', 'Ông Vương vội vàng đi mất. Bố bạn chưa bao giờ kể mình có anh chị em.']]
        },
        {
          k: 'zhang', hint: 'Mời lão Trương thợ rèn', l: [
            ['zhang', '小虎八岁？好！我去！', 'Xiǎo Hǔ bā suì? hǎo! wǒ qù!', 'Tiểu Hổ tám tuổi à? Được! Tôi đi!'],
            ['?', 'Hỏi nhà bác có mấy người:', [['您家有几口人？', 'nín jiā yǒu jǐ kǒu rén?', 'nhà bác có mấy người?', 1], ['您家有几个口？', 'nín jiā yǒu jǐ gè kǒu?', 'nhà bác có mấy cái miệng?', 0]]],
            ['zhang', '两口人：我和我女儿。', 'liǎng kǒu rén: wǒ hé wǒ nǚ\'ér.', 'Hai người: tôi và con gái.'],
            ['?', 'Hỏi con gái bác mấy tuổi (còn nhỏ):', [['您女儿几岁？', 'nín nǚ\'ér jǐ suì?', 'con gái bác mấy tuổi?', 1], ['您女儿是几？', 'nín nǚ\'ér shì jǐ?', '(sai)', 0]]],
            ['zhang', '她七岁。她和小虎是好朋友！', 'tā qī suì. tā hé Xiǎo Hǔ shì hǎo péngyou!', 'Nó bảy tuổi. Nó với Tiểu Hổ là bạn thân!']]
        }
      ],
      cls: ['li', '晚上来学校！', 'wǎnshang lái xuéxiào', 'Tối nay đến lớp học bài 4 nhé!'],
      test: {
        npc: 'pang', l: [
          ['~', 'Thử thách chương 4: tiệc sinh nhật Tiểu Hổ. Khách khứa hỏi chuyện bạn, không có phụ đề!'],
          ['pang', '你家有几口人？', 'nǐ jiā yǒu jǐ kǒu rén?', ''],
          ['?', '', [['我家有三口人。', 'wǒ jiā yǒu sān kǒu rén.', '', 1], ['我家有三个口。', 'wǒ jiā yǒu sān gè kǒu.', '', 0], ['我三岁。', 'wǒ sān suì.', '', 0]]],
          ['liu', '你有哥哥吗？', 'nǐ yǒu gēge ma?', ''],
          ['?', '', [['没有，我没有哥哥。', 'méiyǒu, wǒ méiyǒu gēge.', '', 1], ['不有，我不有哥哥。', 'bù yǒu, wǒ bù yǒu gēge.', '', 0], ['我是哥哥吗？', 'wǒ shì gēge ma?', '', 0]]],
          ['hu', '我今年几岁？', 'wǒ jīnnián jǐ suì?', '(Tiểu Hổ đố bạn)'],
          ['?', '', [['你今年八岁！', 'nǐ jīnnián bā suì!', '', 1], ['你今年八个！', 'nǐ jīnnián bā gè!', '', 0], ['我今年八岁！', 'wǒ jīnnián bā suì!', '', 0]]],
          ['mei', '她是谁？', 'tā shì shéi?', '(Tiểu Mỹ chỉ bé gái nhỏ đang ôm bánh)'],
          ['?', '', [['她是小虎的妹妹。', 'tā shì Xiǎo Hǔ de mèimei.', '', 1], ['她是小虎的妈妈。', 'tā shì Xiǎo Hǔ de māma.', '', 0], ['她是小虎的哥哥。', 'tā shì Xiǎo Hǔ de gēge.', '', 0]]],
          ['pang', '我有几个孩子？', 'wǒ yǒu jǐ gè háizi?', ''],
          ['?', '', [['您有两个孩子。', 'nín yǒu liǎng gè háizi.', '', 1], ['您有二个孩子。', 'nín yǒu èr gè háizi.', '', 0], ['您有两口孩子。', 'nín yǒu liǎng kǒu háizi.', '', 0]]],
          ['mei', '我家有四口人。你呢？', 'wǒ jiā yǒu sì kǒu rén. nǐ ne?', ''],
          ['?', '', [['我家有三口人：爸爸、妈妈和我。', 'wǒ jiā yǒu sān kǒu rén: bàba, māma hé wǒ.', '', 1], ['我呢？', 'wǒ ne?', '', 0], ['你家有四口人。', 'nǐ jiā yǒu sì kǒu rén.', '', 0]]],
          ['pang', '谢谢你！', 'xièxie nǐ!', ''],
          ['?', '', [['不客气！', 'bú kèqi!', '', 1], ['没有！', 'méiyǒu!', '', 0]]]]
      },
      diary: [['我有两个孩子：一个儿子，一个女儿。', 'wǒ yǒu liǎng gè háizi: yí gè érzi, yí gè nǚ\'ér.', 'Tôi có hai đứa con: một trai, một gái.'], ['儿子五岁，女儿三岁。', 'érzi wǔ suì, nǚ\'ér sān suì.', 'Con trai năm tuổi, con gái ba tuổi.'], ['我很爱他们。', 'wǒ hěn ài tāmen.', 'Tôi rất yêu các con.'], ['……', '……', '(Phần sau trang bị nhoè nước, không đọc được nữa.)']],
      reward: { gold: 120, item: ['s_baicai', 8], unlock: ['hen'] }
    },

    /* ---------- HSK1 · chương 5 ---------- */
    {
      id: 'h5', u: 'h5', kind: 'hsk', t: 'Hôm nay ngày mấy?', npc: 'liu', hint: 'Bà Lưu muốn rủ bạn gói sủi cảo',
      open: [
        ['~', 'Sáng Chủ nhật. Bà Lưu đóng cửa tiệm, tay xách túi bột mì và một cây cải thảo.'],
        ['liu', '今天星期天，我休息！', 'jīntiān Xīngqītiān, wǒ xiūxi!', 'Hôm nay Chủ nhật, bà nghỉ!'],
        ['liu', '你会做饺子吗？', 'nǐ huì zuò jiǎozi ma?', 'Cháu biết làm sủi cảo không?'],
        ['?', 'Bạn chưa biết làm:', [['我不会。您会吗？', 'wǒ bú huì. nín huì ma?', 'cháu không biết. bà biết không?', 1], ['我不喜欢饺子。', 'wǒ bù xǐhuan jiǎozi.', 'cháu không thích sủi cảo', 0]], { note: '会 huì = biết (làm được nhờ học): 我会说汉语 = tôi biết nói tiếng Trung.' }],
        ['liu', '我会！我们一起做！', 'wǒ huì! wǒmen yìqǐ zuò!', 'Bà biết! Mình cùng làm!'],
        ['~', 'Hai bà cháu nhào bột, băm cải. Bà Lưu nặn rất nhanh, cái nào cũng tròn như thỏi bạc.'],
        ['liu', '你奶奶也很喜欢做饺子。', 'nǐ nǎinai yě hěn xǐhuan zuò jiǎozi.', 'Bà cháu cũng rất thích làm sủi cảo.'],
        ['liu', '她会做越南菜，也会做中国菜。', 'tā huì zuò Yuènán cài, yě huì zuò Zhōngguó cài.', 'Bà ấy biết nấu món Việt, cũng biết nấu món Trung.'],
        ['?', 'Khen sủi cảo bà làm đẹp:', [['您的饺子真好看！', 'nín de jiǎozi zhēn hǎokàn!', 'sủi cảo của bà đẹp thật!', 1], ['您的饺子真新！', 'nín de jiǎozi zhēn xīn!', 'sủi cảo của bà mới thật!', 0]], { note: '真 zhēn + tính từ = thật là…: 真好看 = đẹp thật.' }],
        ['liu', '哈哈！今天几号？', 'hāha! jīntiān jǐ hào?', 'Ha ha! Hôm nay ngày mấy nhỉ?'],
        ['?', 'Lịch treo tường ghi: mồng 6 tháng 3', [['今天三月六号。', 'jīntiān sān yuè liù hào.', 'hôm nay mồng 6 tháng 3', 1], ['今天六月三号。', 'jīntiān liù yuè sān hào.', 'hôm nay mồng 3 tháng 6', 0]], { note: 'Ngày tháng tiếng Trung đi từ lớn đến nhỏ: 月 yuè (tháng) trước, 号 hào (ngày) sau. Viết trang trọng dùng 日 rì thay 号.' }],
        ['liu', '三月六号……', 'sān yuè liù hào……', 'Mồng 6 tháng 3…'],
        ['~', 'Bà Lưu bỗng lặng đi. Bà kể: mồng 6 tháng 3 là ngày bà Hoa đến làng, nhiều năm trước.'],
        ['liu', '你会说汉语，你奶奶会很高兴。', 'nǐ huì shuō Hànyǔ, nǐ nǎinai huì hěn gāoxìng.', 'Cháu biết nói tiếng Trung, bà cháu sẽ vui lắm.'],
        ['~', 'Bà Lưu dặn: đi hỏi mọi người hôm nào được nghỉ, để Chủ nhật này cả làng cùng gói sủi cảo.']
      ],
      tasks: [
        {
          k: 'zhang', hint: 'Hỏi lão Trương hôm nào được nghỉ', l: [
            ['?', 'Hỏi bác nghỉ vào thứ mấy:', [['您星期几休息？', 'nín xīngqī jǐ xiūxi?', 'bác nghỉ thứ mấy?', 1], ['您星期几休息吗？', 'nín xīngqī jǐ xiūxi ma?', '(sai: thừa 吗)', 0]], { note: 'Câu đã có từ để hỏi (几, 什么, 谁, 哪…) thì không thêm 吗 ở cuối.' }],
            ['zhang', '我星期天休息。', 'wǒ xīngqītiān xiūxi.', 'Tôi nghỉ Chủ nhật.'],
            ['zhang', '我会做面条儿，不会做饺子。', 'wǒ huì zuò miàntiáor, bú huì zuò jiǎozi.', 'Tôi biết làm mì sợi, không biết làm sủi cảo.'],
            ['?', 'Rủ bác:', [['星期天我们一起做饺子！', 'xīngqītiān wǒmen yìqǐ zuò jiǎozi!', 'Chủ nhật mình cùng làm sủi cảo!', 1], ['我不喜欢面条儿。', 'wǒ bù xǐhuan miàntiáor.', 'tôi không thích mì sợi', 0]]],
            ['zhang', '好！我也做面条儿！', 'hǎo! wǒ yě zuò miàntiáor!', 'Được! Tôi làm thêm mì sợi!']]
        },
        {
          k: 'zhou', hint: 'Thầy Chu làm việc cả tuần', l: [
            ['zhou', '我星期日也工作。', 'wǒ Xīngqīrì yě gōngzuò.', 'Chủ nhật ta cũng làm việc.'],
            ['?', 'Hỏi: thầy không nghỉ sao?', [['您不休息吗？', 'nín bù xiūxi ma?', 'thầy không nghỉ sao?', 1], ['您休息几号吗？', 'nín xiūxi jǐ hào ma?', '(sai)', 0]], { note: '星期日 = 星期天 = Chủ nhật. 星期日 trang trọng hơn, nói chuyện hay dùng 星期天.' }],
            ['zhou', '三月六号我休息。', 'sān yuè liù hào wǒ xiūxi.', 'Mồng 6 tháng 3 ta nghỉ.'],
            ['zhou', '三月六号，你奶奶也休息。', 'sān yuè liù hào, nǐ nǎinai yě xiūxi.', 'Mồng 6 tháng 3, bà cháu cũng nghỉ.'],
            ['~', 'Thầy Chu kể: năm nào cũng vậy, ngày 6/3 bà Hoa đóng cửa, ngồi một mình bên bờ sông cả ngày.']]
        },
        {
          k: 'mei', hint: 'Tiểu Mỹ có máy tính mới', l: [
            ['mei', '这是我的新电脑！', 'zhè shì wǒ de xīn diànnǎo!', 'Đây là máy tính mới của mình!'],
            ['?', 'Khen máy tính:', [['真好看！', 'zhēn hǎokàn!', 'đẹp thật!', 1], ['我不喜欢它。', 'wǒ bù xǐhuan tā.', 'mình không thích nó', 0]]],
            ['mei', '我很喜欢它！我姐姐也有新电脑。', 'wǒ hěn xǐhuan tā! wǒ jiějie yě yǒu xīn diànnǎo.', 'Mình thích nó lắm! Chị mình cũng có máy tính mới.'],
            ['mei', '星期六我姐姐下班，我们说汉语。', 'xīngqīliù wǒ jiějie xiàbān, wǒmen shuō Hànyǔ.', 'Thứ bảy chị mình tan làm, hai chị em nói chuyện bằng tiếng Trung.'],
            ['?', 'Hỏi Mỹ: Chủ nhật có nghỉ không?', [['你星期日休息吗？', 'nǐ Xīngqīrì xiūxi ma?', 'Chủ nhật bạn nghỉ không?', 1], ['你星期日是吗？', 'nǐ Xīngqīrì shì ma?', '(sai)', 0]], { note: '它 tā = nó (con vật, đồ vật). Đọc giống 他 và 她, chỉ khác chữ viết.' }],
            ['mei', '休息！我们一起做饺子！', 'xiūxi! wǒmen yìqǐ zuò jiǎozi!', 'Nghỉ! Mình cùng làm sủi cảo!']]
        },
        {
          k: 'pang', hint: 'Thím Bàn ngày nào cũng làm việc', l: [
            ['pang', '我天天工作，星期天也工作！', 'wǒ tiāntiān gōngzuò, xīngqītiān yě gōngzuò!', 'Ngày nào thím cũng làm, Chủ nhật cũng làm!'],
            ['?', 'Khuyên thím nghỉ:', [['您太忙了！星期天休息！', 'nín tài máng le! xīngqītiān xiūxi!', 'thím bận quá! Chủ nhật nghỉ đi!', 1], ['您不忙。', 'nín bù máng.', 'thím không bận', 0]]],
            ['pang', '好！星期天我休息，我做菜！', 'hǎo! xīngqītiān wǒ xiūxi, wǒ zuò cài!', 'Được! Chủ nhật thím nghỉ, thím nấu món ngon!'],
            ['?', 'Hỏi thím mấy giờ tan làm? (chưa học giờ) → hỏi: hôm nay thím có tan làm không?', [['今天您下班吗？', 'jīntiān nín xiàbān ma?', 'hôm nay thím có tan làm không?', 1], ['今天您是下班？', 'jīntiān nín shì xiàbān?', '(sai)', 0]]],
            ['pang', '哈哈，今天我不下班！', 'hāha, jīntiān wǒ bú xiàbān!', 'Ha ha, hôm nay thím không tan làm đâu!']]
        },
        {
          k: 'li', hint: 'Cô Lý muốn hỏi bạn một chuyện', l: [
            ['li', '你会说汉语吗？', 'nǐ huì shuō Hànyǔ ma?', 'Em biết nói tiếng Trung không?'],
            ['?', 'Bạn trả lời:', [['会！我会说汉语。', 'huì! wǒ huì shuō Hànyǔ.', 'có ạ! em biết nói tiếng Trung', 1], ['我会汉语说。', 'wǒ huì Hànyǔ shuō.', '(sai trật tự)', 0]]],
            ['li', '“汉语”也是“中文”。', '"Hànyǔ" yě shì "Zhōngwén".', '"汉语" cũng là "中文" (tiếng Trung).'],
            ['li', '今天几号？星期几？', 'jīntiān jǐ hào? xīngqī jǐ?', 'Hôm nay ngày mấy? Thứ mấy?'],
            ['?', 'Lịch ghi: Thứ hai, mồng 8 tháng 3', [['今天三月八号，星期一。', 'jīntiān sān yuè bā hào, xīngqīyī.', 'hôm nay thứ hai, mồng 8 tháng 3', 1], ['今天八月三号，星期一。', 'jīntiān bā yuè sān hào, xīngqīyī.', 'hôm nay thứ hai, mồng 3 tháng 8', 0]], { note: 'Thứ trong tuần = 星期 + số: 星期一 thứ hai … 星期六 thứ bảy. Chủ nhật = 星期天/星期日 (không có 星期七).' }],
            ['li', '对！星期天我们一起做饺子！', 'duì! xīngqītiān wǒmen yìqǐ zuò jiǎozi!', 'Đúng! Chủ nhật mình cùng làm sủi cảo nhé!']]
        }
      ],
      cls: ['li', '晚上来学校！', 'wǎnshang lái xuéxiào', 'Tối nay đến lớp học bài 5 nhé!'],
      test: {
        npc: 'liu', l: [
          ['~', 'Thử thách chương 5: Chủ nhật, cả làng gói sủi cảo ở nhà bà Lưu. Không có phụ đề!'],
          ['liu', '今天星期几？', 'jīntiān xīngqī jǐ?', ''],
          ['?', '', [['今天星期天。', 'jīntiān xīngqītiān.', '', 1], ['今天星期七。', 'jīntiān xīngqīqī.', '', 0], ['今天几号。', 'jīntiān jǐ hào.', '', 0]]],
          ['zhang', '你会做饺子吗？', 'nǐ huì zuò jiǎozi ma?', ''],
          ['?', '', [['会，我会做饺子。', 'huì, wǒ huì zuò jiǎozi.', '', 1], ['会，我做会饺子。', 'huì, wǒ zuò huì jiǎozi.', '', 0], ['我是饺子。', 'wǒ shì jiǎozi.', '', 0]]],
          ['mei', '你喜欢饺子吗？', 'nǐ xǐhuan jiǎozi ma?', ''],
          ['?', '', [['喜欢！我很喜欢饺子。', 'xǐhuan! wǒ hěn xǐhuan jiǎozi.', '', 1], ['我喜欢很饺子。', 'wǒ xǐhuan hěn jiǎozi.', '', 0], ['它是饺子。', 'tā shì jiǎozi.', '', 0]]],
          ['pang', '今天几号？', 'jīntiān jǐ hào?', ''],
          ['?', '', [['今天三月六号。', 'jīntiān sān yuè liù hào.', '', 1], ['今天六号三月。', 'jīntiān liù hào sān yuè.', '', 0], ['今天星期号。', 'jīntiān xīngqī hào.', '', 0]]],
          ['li', '你会说汉语吗？', 'nǐ huì shuō Hànyǔ ma?', ''],
          ['?', '', [['会，我会说汉语。', 'huì, wǒ huì shuō Hànyǔ.', '', 1], ['会，我说会汉语。', 'huì, wǒ shuō huì Hànyǔ.', '', 0], ['我汉语会说吗。', 'wǒ Hànyǔ huì shuō ma.', '', 0]]],
          ['liu', '你奶奶的饺子真好看。', 'nǐ nǎinai de jiǎozi zhēn hǎokàn.', ''],
          ['?', '', [['谢谢！您的饺子也真好看！', 'xièxie! nín de jiǎozi yě zhēn hǎokàn!', '', 1], ['没关系！', 'méi guānxi!', '', 0]]],
          ['liu', '你真好！', 'nǐ zhēn hǎo!', '']]
      },
      diary: [['三月六号，星期天。', 'sān yuè liù hào, xīngqītiān.', 'Mồng 6 tháng 3, Chủ nhật.'], ['我和我的儿子说再见。', 'wǒ hé wǒ de érzi shuō zàijiàn.', 'Tôi nói lời tạm biệt với con trai.'], ['我的女儿和我一起来中国。', 'wǒ de nǚ\'ér hé wǒ yìqǐ lái Zhōngguó.', 'Con gái cùng tôi sang Trung Quốc.'], ['儿子，对不起。', 'érzi, duìbuqǐ.', 'Con trai, mẹ xin lỗi con.']],
      reward: { gold: 120, item: ['s_luobo', 10], unlock: ['cook2'] }
    },

    /* ---------- HSK1 · chương 6 ---------- */
    {
      id: 'h6', u: 'h6', kind: 'hsk', t: 'Số điện thoại của bạn là bao nhiêu?', npc: 'you', hint: 'Tiểu Bưu chạy tới, tay vẫy một mẩu giấy',
      open: [
        ['~', 'Tiểu Bưu chạy hộc tốc tới, tay vẫy một mẩu giấy.'],
        ['you', '阮明！她打电话！', 'Ruǎn Míng! tā dǎ diànhuà!', 'Nguyễn Minh! Bà ấy gọi điện!'],
        ['?', 'Hỏi: Ai gọi?', [['谁？谁打电话？', 'shéi? shéi dǎ diànhuà?', 'ai? ai gọi điện?', 1], ['我打电话。', 'wǒ dǎ diànhuà.', 'tôi gọi điện', 0]]],
        ['you', '我不认识她。她认识你奶奶。', 'wǒ bú rènshi tā. tā rènshi nǐ nǎinai.', 'Em không quen bà ấy. Bà ấy quen bà của anh.'],
        ['you', '这是她的手机号。', 'zhè shì tā de shǒujī hào.', 'Đây là số di động của bà ấy.'],
        ['?', 'Hỏi số là bao nhiêu:', [['她的手机号是多少？', 'tā de shǒujī hào shì duōshao?', 'số di động của bà ấy là bao nhiêu?', 1], ['她的手机是几个？', 'tā de shǒujī shì jǐ gè?', 'điện thoại bà ấy là mấy cái?', 0]], { note: 'Hỏi số điện thoại dùng 多少 duōshao. Đọc từng chữ số; số 1 trong số điện thoại đọc là yāo, 0 là 零 líng.' }],
        ['you', '一三五，零二六……', 'yāo sān wǔ, líng èr liù……', '1-3-5, 0-2-6…'],
        ['~', 'Mẩu giấy bị mưa làm nhoè, chỉ còn đọc được sáu số đầu. Mà bạn cũng chưa có điện thoại di động.'],
        ['you', '你没有手机吗？明天去商店买一个！', 'nǐ méiyǒu shǒujī ma? míngtiān qù shāngdiàn mǎi yí gè!', 'Anh không có điện thoại à? Mai lên cửa hàng mua một cái!'],
        ['~', 'Cửa hàng điện thoại ở thị trấn. Hỏi mọi người đường đi và xem có ai nhờ mua gì không.']
      ],
      tasks: [
        {
          k: 'wang', hint: 'Hỏi ông Vương đường lên thị trấn', l: [
            ['?', 'Hỏi ông: đi cửa hàng thế nào?', [['我想去商店。怎么去？', 'wǒ xiǎng qù shāngdiàn. zěnme qù?', 'cháu muốn đi cửa hàng. đi thế nào ạ?', 1], ['商店怎么吃？', 'shāngdiàn zěnme chī?', 'cửa hàng ăn thế nào?', 0]], { note: '怎么 zěnme + động từ = làm thế nào: 怎么去 = đi thế nào, đi bằng gì.' }],
            ['wang', '坐车去。那边！', 'zuò chē qù. nàbiān!', 'Đi xe. Đằng kia kìa! (ông chỉ bến xe phía đông)'],
            ['wang', '你去商店买什么？', 'nǐ qù shāngdiàn mǎi shénme?', 'Cháu đi cửa hàng mua gì?'],
            ['?', 'Bạn muốn mua điện thoại:', [['我想买手机。', 'wǒ xiǎng mǎi shǒujī.', 'cháu muốn mua điện thoại', 1], ['我想吃手机。', 'wǒ xiǎng chī shǒujī.', 'cháu muốn ăn điện thoại', 0]]],
            ['wang', '好，好！你奶奶的电话号……我没有。', 'hǎo, hǎo! nǐ nǎinai de diànhuà hào…… wǒ méiyǒu.', 'Được, được! Số điện thoại của bà cháu… ông không có.']]
        },
        {
          k: 'pang', hint: 'Thím Bàn nhờ mua đồ', l: [
            ['pang', '你明天去超市买东西吗？', 'nǐ míngtiān qù chāoshì mǎi dōngxi ma?', 'Mai cháu đi siêu thị mua đồ à?'],
            ['?', '', [['对，我明天去超市买东西。', 'duì, wǒ míngtiān qù chāoshì mǎi dōngxi.', 'vâng, mai cháu đi siêu thị mua đồ', 1], ['我去哪儿？', 'wǒ qù nǎr?', 'cháu đi đâu?', 0]]],
            ['pang', '我想买一些牛奶。', 'wǒ xiǎng mǎi yìxiē niúnǎi.', 'Thím muốn mua ít sữa bò.'],
            ['pang', '这些包子给你，非常好吃！', 'zhèxiē bāozi gěi nǐ, fēicháng hǎochī!', 'Mấy cái bánh bao này cho cháu, ngon lắm!', { give: ['baozi', 2] }],
            ['?', '', [['谢谢！包子非常好吃！', 'xièxie! bāozi fēicháng hǎochī!', 'cảm ơn thím! bánh bao ngon lắm!', 1], ['不客气！', 'bú kèqi!', 'đừng khách sáo', 0]], { note: '些 xiē = một ít, mấy cái: 一些牛奶 = ít sữa · 这些包子 = mấy cái bánh bao này.' }]]
        },
        {
          k: 'chen', hint: 'Chú Trần hỏi chuyện bữa tối', l: [
            ['chen', '晚饭你想吃什么？', 'wǎnfàn nǐ xiǎng chī shénme?', 'Bữa tối cháu muốn ăn gì?'],
            ['?', '', [['我想吃米饭和菜。', 'wǒ xiǎng chī mǐfàn hé cài.', 'cháu muốn ăn cơm với rau', 1], ['我想吃电话。', 'wǒ xiǎng chī diànhuà.', 'cháu muốn ăn điện thoại', 0]]],
            ['chen', '明天你去哪儿？', 'míngtiān nǐ qù nǎr?', 'Mai cháu đi đâu?'],
            ['?', '', [['我去商店买手机。', 'wǒ qù shāngdiàn mǎi shǒujī.', 'cháu đi cửa hàng mua điện thoại', 1], ['我去哪儿商店。', 'wǒ qù nǎr shāngdiàn.', '(sai)', 0]]],
            ['chen', '你怎么去？坐出租车吗？', 'nǐ zěnme qù? zuò chūzūchē ma?', 'Cháu đi bằng gì? Đi taxi à?'],
            ['?', '', [['坐出租车去。', 'zuò chūzūchē qù.', 'đi taxi ạ', 1], ['坐包子去。', 'zuò bāozi qù.', 'đi bằng bánh bao', 0]], { note: '坐 zuò + xe = đi bằng xe: 坐车, 坐出租车 (taxi).' }]]
        },
        {
          k: 'mei', hint: 'Xin số điện thoại của Tiểu Mỹ', l: [
            ['?', 'Xin số điện thoại của Mỹ:', [['你的手机号是多少？', 'nǐ de shǒujī hào shì duōshao?', 'số di động của bạn là bao nhiêu?', 1], ['你的手机是什么？', 'nǐ de shǒujī shì shénme?', 'điện thoại của bạn là cái gì?', 0]]],
            ['mei', '一五八，零二三四，五六七八。', 'yāo wǔ bā, líng èr sān sì, wǔ liù qī bā.', '158-0234-5678.'],
            ['mei', '明天给我打电话！', 'míngtiān gěi wǒ dǎ diànhuà!', 'Mai gọi cho mình nhé!'],
            ['?', '', [['好！我明天给你打电话。', 'hǎo! wǒ míngtiān gěi nǐ dǎ diànhuà.', 'ừ! mai mình gọi cho bạn', 1], ['好！我明天打电话你。', 'hǎo! wǒ míngtiān dǎ diànhuà nǐ.', '(sai trật tự)', 0]], { note: '给 gěi + người + 打电话 = gọi điện cho ai.' }]]
        },
        {
          k: 'liu', hint: 'Cho bà Lưu xem mẩu giấy', l: [
            ['liu', '这个电话号……', 'zhège diànhuà hào……', 'Số điện thoại này…'],
            ['liu', '西安饭店！这是西安饭店的电话。', 'Xī\'ān Fàndiàn! zhè shì Xī\'ān Fàndiàn de diànhuà.', 'Nhà hàng Tây An! Đây là số của nhà hàng Tây An.'],
            ['?', 'Hỏi: đến đó bằng gì?', [['西安饭店怎么去？', 'Xī\'ān Fàndiàn zěnme qù?', 'đi nhà hàng Tây An thế nào ạ?', 1], ['西安饭店吃什么？', 'Xī\'ān Fàndiàn chī shénme?', 'nhà hàng Tây An ăn gì?', 0]]],
            ['liu', '坐出租车去。你奶奶……也去那儿。', 'zuò chūzūchē qù. nǐ nǎinai…… yě qù nàr.', 'Đi taxi. Bà cháu… cũng hay đến đó.'],
            ['~', 'Bà Lưu không nói thêm nữa. Bạn quyết định: có điện thoại rồi sẽ gọi số này.']]
        }
      ],
      cls: ['li', '晚上来学校！', 'wǎnshang lái xuéxiào', 'Tối nay đến lớp học bài 6 nhé!'],
      test: {
        npc: 'you', l: [
          ['~', 'Thử thách chương 6: lần đầu lên thị trấn, Tiểu Bưu đi cùng. Không có phụ đề!'],
          ['you', '你去哪儿？', 'nǐ qù nǎr?', ''],
          ['?', '', [['我去商店。', 'wǒ qù shāngdiàn.', '', 1], ['我哪儿去。', 'wǒ nǎr qù.', '', 0], ['我去吃。', 'wǒ qù chī.', '', 0]]],
          ['you', '你怎么去？', 'nǐ zěnme qù?', ''],
          ['?', '', [['坐出租车去。', 'zuò chūzūchē qù.', '', 1], ['坐去出租车。', 'zuò qù chūzūchē.', '', 0], ['我怎么去？', 'wǒ zěnme qù?', '', 0]]],
          ['you', '商店！那边！', 'shāngdiàn! nàbiān!', '(Tiểu Bưu chỉ tay)'],
          ['you', '你想买什么？', 'nǐ xiǎng mǎi shénme?', '(Tiểu Bưu đóng vai người bán hàng)'],
          ['?', '', [['我想买手机。', 'wǒ xiǎng mǎi shǒujī.', '', 1], ['我想手机买。', 'wǒ xiǎng shǒujī mǎi.', '', 0], ['我想吃牛奶。', 'wǒ xiǎng chī niúnǎi.', '', 0]]],
          ['you', '你的手机号是多少？', 'nǐ de shǒujī hào shì duōshao?', ''],
          ['?', '', [['一五八，零二三四。', 'yāo wǔ bā, líng èr sān sì.', '', 1], ['我的手机号是几个。', 'wǒ de shǒujī hào shì jǐ gè.', '', 0], ['手机号是我。', 'shǒujī hào shì wǒ.', '', 0]]],
          ['you', '晚饭你想吃什么？', 'wǎnfàn nǐ xiǎng chī shénme?', ''],
          ['?', '', [['我想吃包子和米饭。', 'wǒ xiǎng chī bāozi hé mǐfàn.', '', 1], ['我想吃商店。', 'wǒ xiǎng chī shāngdiàn.', '', 0], ['我想吃出租车。', 'wǒ xiǎng chī chūzūchē.', '', 0]]],
          ['you', '明天给我打电话！', 'míngtiān gěi wǒ dǎ diànhuà!', ''],
          ['?', '', [['好！明天给你打电话。', 'hǎo! míngtiān gěi nǐ dǎ diànhuà.', '', 1], ['好！明天打电话你。', 'hǎo! míngtiān dǎ diànhuà nǐ.', '', 0]]],
          ['you', '非常好！', 'fēicháng hǎo!', '']]
      },
      diary: [['这是我女儿的电话号。', 'zhè shì wǒ nǚ\'ér de diànhuà hào.', 'Đây là số điện thoại của con gái tôi.'], ['一三五，零二六……', 'yāo sān wǔ, líng èr liù……', '(Các số sau bị xé mất.)'], ['她在西安饭店工作。', 'tā zài Xī\'ān Fàndiàn gōngzuò.', 'Con bé làm việc ở nhà hàng Tây An.'], ['我很想我的儿子。', 'wǒ hěn xiǎng wǒ de érzi.', 'Tôi rất nhớ con trai tôi.']],
      reward: { gold: 150, item: ['baozi', 3], unlock: ['bus', 'phone'] }
    },
    /* ---------- Chương 7: giờ giấc ---------- */
    {
      id: 'h7', u: 'h7', kind: 'hsk', t: 'Bây giờ mấy giờ?', npc: 'mei', hint: 'Tiểu Mỹ cầm tờ quảng cáo phim chạy tới',
      open: [
        ['~', 'Sáng sớm, Tiểu Mỹ chạy tới, tay cầm một tờ quảng cáo phim.'],
        ['mei', '阮明！现在几点？', 'Ruǎn Míng! xiànzài jǐ diǎn?', 'Nguyễn Minh! Bây giờ mấy giờ?'],
        ['?', 'Nhìn đồng hồ: 7 giờ sáng', [['现在早上七点。', 'xiànzài zǎoshang qī diǎn.', 'bây giờ 7 giờ sáng', 1], ['现在七号。', 'xiànzài qī hào.', 'hôm nay ngày 7', 0]], { note: '点 diǎn = giờ · 号 hào = ngày. 早上 sáng sớm · 上午 buổi sáng · 下午 buổi chiều · 晚上 buổi tối.' }],
        ['mei', '星期六晚上，我们去电影院看电影吧！', 'xīngqīliù wǎnshang, wǒmen qù diànyǐngyuàn kàn diànyǐng ba!', 'Tối thứ bảy tụi mình đi rạp xem phim nhé!'],
        ['?', 'Hỏi mấy giờ đi:', [['好！几点去？', 'hǎo! jǐ diǎn qù?', 'được! mấy giờ đi?', 1], ['好！几号去？', 'hǎo! jǐ hào qù?', 'được! ngày mấy đi?', 0]]],
        ['mei', '电影院在超市后边。晚上七点半，电影院见！', 'diànyǐngyuàn zài chāoshì hòubian. wǎnshang qī diǎn bàn, diànyǐngyuàn jiàn!', 'Rạp ở sau siêu thị. 7 rưỡi tối, gặp ở rạp nhé!'],
        ['?', '', [['好，七点半见！你呢？你有事吗？', 'hǎo, qī diǎn bàn jiàn! nǐ ne? nǐ yǒu shì ma?', 'ừ, 7 rưỡi gặp! còn bạn? bạn có việc gì không?', 1], ['好，七点见半！', 'hǎo, qī diǎn jiàn bàn!', '(sai trật tự)', 0]], { note: '半 bàn = rưỡi, đứng sau 点: 七点半 = 7 giờ rưỡi. 见 jiàn = gặp: 七点半见 = 7 rưỡi gặp nhé.' }],
        ['mei', '我没事！哈哈，再见！', 'wǒ méi shì! hāha, zàijiàn!', 'Mình không có việc gì! Haha, tạm biệt!'],
        ['~', 'Tiểu Mỹ chạy đi. Bạn chợt nhớ: bà Lưu nói nhà hàng Tây An có số điện thoại, mà giờ bạn đã có 📱.'],
        ['~', 'Hỏi giờ giấc mọi người trong làng, rồi gọi điện cho nhà hàng Tây An.']
      ],
      tasks: [
        {
          k: 'liu', hint: 'Xin bà Lưu số nhà hàng Tây An', l: [
            ['liu', '你有手机？太好了！这是西安饭店的电话号。', 'nǐ yǒu shǒujī? tài hǎo le! zhè shì Xī\'ān Fàndiàn de diànhuà hào.', 'Cháu có điện thoại rồi à? Tốt quá! Đây là số của nhà hàng Tây An.'],
            ['liu', '现在是上午，饭店很忙。下午三点后打电话吧。', 'xiànzài shì shàngwǔ, fàndiàn hěn máng. xiàwǔ sān diǎn hòu dǎ diànhuà ba.', 'Giờ đang buổi sáng, nhà hàng bận lắm. Sau 3 giờ chiều hãy gọi.'],
            ['?', '', [['好，下午三点后打电话。', 'hǎo, xiàwǔ sān diǎn hòu dǎ diànhuà.', 'vâng, sau 3 giờ chiều cháu gọi', 1], ['好，下午三号打电话。', 'hǎo, xiàwǔ sān hào dǎ diànhuà.', 'vâng, chiều ngày 3 cháu gọi', 0]], { note: '后 hòu = sau: 三点后 = sau 3 giờ · 下课后 = sau khi tan học.' }],
            ['liu', '你奶奶常常下午去那儿。', 'nǐ nǎinai chángcháng xiàwǔ qù nàr.', 'Bà cháu hay đến đó vào buổi chiều.']]
        },
        {
          k: 'tel', hint: 'Gọi 📱 nhà hàng Tây An (sau 3 giờ chiều)', at: [900, 1320],
          early: [
            ['tel', '喂，西安饭店。现在很忙！有什么事？', 'wèi, Xī\'ān Fàndiàn. xiànzài hěn máng! yǒu shénme shì?', 'A lô, nhà hàng Tây An. Giờ đang bận lắm! Có việc gì?'],
            ['~', 'Đầu dây đã cúp máy. Bà Lưu dặn gọi sau 3 giờ chiều (下午三点后) mà. Xem giờ ở góc trên bên phải nhé.']],
          l: [
            ['tel', '喂，你好！西安饭店。', 'wèi, nǐ hǎo! Xī\'ān Fàndiàn.', 'A lô, xin chào! Nhà hàng Tây An đây.'],
            ['?', '', [['你好！我想问一个人。', 'nǐ hǎo! wǒ xiǎng wèn yí gè rén.', 'xin chào! tôi muốn hỏi về một người', 1], ['你好！我想吃饭。', 'nǐ hǎo! wǒ xiǎng chī fàn.', 'xin chào! tôi muốn ăn cơm', 0]]],
            ['tel', '什么人？', 'shénme rén?', 'Người nào?'],
            ['?', '', [['她是阿花的女儿。她在这儿工作吗？', 'tā shì Ā Huā de nǚ\'ér. tā zài zhèr gōngzuò ma?', 'cô ấy là con gái bà A Hoa. cô ấy làm ở đây không?', 1], ['她是阿花的儿子。', 'tā shì Ā Huā de érzi.', 'cô ấy là con trai bà A Hoa', 0]]],
            ['tel', '阿花……我认识她！她的女儿不在这儿工作。', 'Ā Huā…… wǒ rènshi tā! tā de nǚ\'ér bú zài zhèr gōngzuò.', 'A Hoa… tôi biết bà ấy! Con gái bà ấy không làm ở đây.'],
            ['tel', '她现在在医院上班。', 'tā xiànzài zài yīyuàn shàngbān.', 'Giờ cô ấy làm ở bệnh viện.'],
            ['?', '', [['哪个医院？', 'nǎge yīyuàn?', 'bệnh viện nào ạ?', 1], ['几个医院？', 'jǐ gè yīyuàn?', 'mấy bệnh viện?', 0]]],
            ['tel', '我不知道。她很忙，晚上九点下班。', 'wǒ bù zhīdào. tā hěn máng, wǎnshang jiǔ diǎn xiàbān.', 'Tôi không biết. Cô ấy bận lắm, 9 giờ tối mới tan làm.'],
            ['tel', '对不起，现在饭店很忙。再见！', 'duìbuqǐ, xiànzài fàndiàn hěn máng. zàijiàn!', 'Xin lỗi, giờ nhà hàng bận lắm. Chào nhé!'],
            ['~', 'Bạn biết thêm một chuyện: con gái của bà giờ làm ở một bệnh viện.']]
        },
        {
          k: 'zhou', hint: 'Hỏi thầy Chu về bệnh viện', l: [
            ['?', 'Hỏi thầy Chu mấy giờ đi làm:', [['您几点上班？', 'nín jǐ diǎn shàngbān?', 'ông mấy giờ đi làm ạ?', 1], ['您几岁上班？', 'nín jǐ suì shàngbān?', 'ông mấy tuổi đi làm?', 0]]],
            ['zhou', '我上午九点上班，下午五点下班。', 'wǒ shàngwǔ jiǔ diǎn shàngbān, xiàwǔ wǔ diǎn xiàbān.', 'Ta đi làm lúc 9 giờ sáng, tan làm lúc 5 giờ chiều.'],
            ['?', '', [['您认识医院的医生吗？', 'nín rènshi yīyuàn de yīshēng ma?', 'ông có quen bác sĩ ở bệnh viện không ạ?', 1], ['您认识医院的电影吗？', 'nín rènshi yīyuàn de diànyǐng ma?', 'ông có quen phim của bệnh viện không?', 0]]],
            ['zhou', '认识！我儿子在医院工作，他是医生。', 'rènshi! wǒ érzi zài yīyuàn gōngzuò, tā shì yīshēng.', 'Quen chứ! Con trai ta làm ở bệnh viện, nó là bác sĩ.'],
            ['zhou', '你明天上午十点来，我给他打电话。', 'nǐ míngtiān shàngwǔ shí diǎn lái, wǒ gěi tā dǎ diànhuà.', 'Mai 10 giờ sáng cháu đến, ta gọi điện cho nó.'],
            ['?', '', [['好！明天上午十点见！', 'hǎo! míngtiān shàngwǔ shí diǎn jiàn!', 'vâng! 10 giờ sáng mai gặp ạ!', 1], ['好！明天上午十号见！', 'hǎo! míngtiān shàngwǔ shí hào jiàn!', 'vâng! sáng mai ngày 10 gặp!', 0]]]]
        },
        {
          k: 'pang', hint: 'Thím Bàn đang hấp bánh, hỏi giờ', l: [
            ['pang', '现在几点？我的包子……', 'xiànzài jǐ diǎn? wǒ de bāozi……', 'Bây giờ mấy giờ rồi? Mẻ bánh bao của thím…'],
            ['?', 'Đồng hồ chỉ 10:20 sáng:', [['现在上午十点二十分。', 'xiànzài shàngwǔ shí diǎn èrshí fēn.', 'bây giờ 10 giờ 20 sáng', 1], ['现在十点二十号。', 'xiànzài shí diǎn èrshí hào.', '(sai: 号 là ngày)', 0]], { note: '分 fēn = phút: 十点二十分 = 10 giờ 20 · 分钟 fēnzhōng = (bao nhiêu) phút: 十分钟 = 10 phút.' }],
            ['pang', '十分钟后，包子好！我的店下午五点半关门。', 'shí fēnzhōng hòu, bāozi hǎo! wǒ de diàn xiàwǔ wǔ diǎn bàn guānmén.', '10 phút nữa bánh chín! Tiệm của thím 5 rưỡi chiều đóng cửa.'],
            ['pang', '你星期六晚上做什么？', 'nǐ xīngqīliù wǎnshang zuò shénme?', 'Tối thứ bảy cháu làm gì?'],
            ['?', '', [['我和小美去看电影。', 'wǒ hé Xiǎo Měi qù kàn diànyǐng.', 'cháu với Tiểu Mỹ đi xem phim', 1], ['我和电影去看小美。', 'wǒ hé diànyǐng qù kàn Xiǎo Měi.', 'cháu với bộ phim đi xem Tiểu Mỹ', 0]]],
            ['pang', '哈哈！看电影？好，好！这个包子给你！', 'hāha! kàn diànyǐng? hǎo, hǎo! zhège bāozi gěi nǐ!', 'Haha! Đi xem phim à? Được, được! Cái bánh bao này cho cháu!', { give: ['baozi', 1] }]]
        },
        {
          k: 'hu', hint: 'Tiểu Hổ vừa tan học', l: [
            ['hu', '我下午四点下课！', 'wǒ xiàwǔ sì diǎn xiàkè!', 'Em tan học lúc 4 giờ chiều!'],
            ['?', '', [['你几点上课？', 'nǐ jǐ diǎn shàngkè?', 'em mấy giờ vào học?', 1], ['你几点下班？', 'nǐ jǐ diǎn xiàbān?', 'em mấy giờ tan làm?', 0]], { note: '上课 shàngkè = vào học · 下课 xiàkè = tan học · 上班 shàngbān = đi làm · 下班 xiàbān = tan làm.' }],
            ['hu', '早上八点上课。我不喜欢上课，我喜欢看电影！', 'zǎoshang bā diǎn shàngkè. wǒ bù xǐhuan shàngkè, wǒ xǐhuan kàn diànyǐng!', '8 giờ sáng vào học. Em không thích đi học, em thích xem phim!'],
            ['hu', '下课后，我在家里看电影。你明天上午做什么呢？', 'xiàkè hòu, wǒ zài jiā li kàn diànyǐng. nǐ míngtiān shàngwǔ zuò shénme ne?', 'Tan học xong em ở nhà xem phim. Sáng mai anh làm gì thế?'],
            ['?', '', [['我在家里做菜。', 'wǒ zài jiā li zuò cài.', 'anh ở nhà nấu ăn', 1], ['我家里在做菜。', 'wǒ jiā li zài zuò cài.', '(sai trật tự)', 0]], { note: '在 + nơi chốn + việc: 在家里做菜 = ở nhà nấu ăn. 里 li = trong: 家里 trong nhà.' }],
            ['hu', '我也想去看电影！', 'wǒ yě xiǎng qù kàn diànyǐng!', 'Em cũng muốn đi xem phim!']]
        }
      ],
      cls: ['li', '晚上七点上课！', 'wǎnshang qī diǎn shàngkè', 'Tối nay đến lớp học bài 7 nhé! (18:00–21:00)'],
      test: {
        npc: 'mei', at: [1080, 1560],
        early: [['mei', '现在几点？电影晚上七点半！', 'xiànzài jǐ diǎn? diànyǐng wǎnshang qī diǎn bàn!', 'Bây giờ mấy giờ? Phim 7 rưỡi tối cơ mà!'], ['~', 'Hẹn xem phim buổi tối. Sau 18:00 hãy gặp Tiểu Mỹ.']],
        l: [
          ['~', 'Thử thách chương 7: tối nay đi xem phim với Tiểu Mỹ. Không có phụ đề!'],
          ['mei', '现在几点？', 'xiànzài jǐ diǎn?', ''],
          ['?', '', [['现在晚上七点。', 'xiànzài wǎnshang qī diǎn.', '', 1], ['现在七点晚上。', 'xiànzài qī diǎn wǎnshang.', '', 0], ['现在七号。', 'xiànzài qī hào.', '', 0]]],
          ['mei', '电影几点？', 'diànyǐng jǐ diǎn?', ''],
          ['?', '', [['七点半。', 'qī diǎn bàn.', '', 1], ['半七点。', 'bàn qī diǎn.', '', 0], ['七分半。', 'qī fēn bàn.', '', 0]]],
          ['mei', '你今天下午做什么？', 'nǐ jīntiān xiàwǔ zuò shénme?', ''],
          ['?', '', [['我在家里做菜。', 'wǒ zài jiā li zuò cài.', '', 1], ['做菜我在家里。', 'zuò cài wǒ zài jiā li.', '', 0], ['我做家里菜在。', 'wǒ zuò jiā li cài zài.', '', 0]]],
          ['mei', '我们坐出租车去电影院吧！二十分钟。', 'wǒmen zuò chūzūchē qù diànyǐngyuàn ba! èrshí fēnzhōng.', ''],
          ['?', '', [['好！坐出租车去。', 'hǎo! zuò chūzūchē qù.', '', 1], ['好！坐电影去。', 'hǎo! zuò diànyǐng qù.', '', 0]]],
          ['~', 'Hai bạn đi taxi lên thị trấn. Bộ phim rất hay.'],
          ['mei', '你喜欢这个电影吗？', 'nǐ xǐhuan zhège diànyǐng ma?', ''],
          ['?', '', [['我很喜欢！', 'wǒ hěn xǐhuan!', '', 1], ['我很电影！', 'wǒ hěn diànyǐng!', '', 0]]],
          ['mei', '下星期六，我们再去看电影吧！', 'xià xīngqīliù, wǒmen zài qù kàn diànyǐng ba!', ''],
          ['?', '', [['好！下星期六见！', 'hǎo! xià xīngqīliù jiàn!', '', 1], ['好！星期见下六！', 'hǎo! xīngqī jiàn xià liù!', '', 0]]],
          ['mei', '晚安！', 'wǎn\'ān!', '']]
      },
      diary: [['下午五点半，我女儿下班。', 'xiàwǔ wǔ diǎn bàn, wǒ nǚ\'ér xiàbān.', '5 rưỡi chiều, con gái tôi tan làm.'], ['她坐出租车来看我。', 'tā zuò chūzūchē lái kàn wǒ.', 'Con bé đi taxi đến thăm tôi.'], ['我们一起吃晚饭。', 'wǒmen yìqǐ chī wǎnfàn.', 'Hai mẹ con cùng ăn tối.'], ['现在她在医院上班，非常忙。', 'xiànzài tā zài yīyuàn shàngbān, fēicháng máng.', 'Giờ con bé làm ở bệnh viện, bận lắm.']],
      reward: { gold: 160, item: ['baozi', 2], unlock: ['watch', 'movie'] }
    },
    /* ---------- Chương 8: nơi làm việc · con mèo đi lạc ---------- */
    {
      id: 'h8', u: 'h8', kind: 'hsk', t: 'Bạn làm việc ở đâu?', npc: 'hu', hint: 'Con mèo trước cửa nhà biến mất! Tiểu Hổ đang tìm bạn',
      open: [
        ['~', 'Sáng nay con mèo vẫn hay nằm trước cửa nhà không thấy đâu. Tiểu Hổ chạy tới.'],
        ['hu', '阮明！你的小猫呢？', 'Ruǎn Míng! nǐ de xiǎo māo ne?', 'Nguyễn Minh! Con mèo của anh đâu?'],
        ['?', '', [['我没看见它！', 'wǒ méi kànjiàn tā!', 'anh không thấy nó!', 1], ['我不看它。', 'wǒ bú kàn tā.', 'anh không xem nó', 0]], { note: '没 méi + động từ = không (đã), chưa: 没看见 = không nhìn thấy. 看见 kànjiàn = nhìn thấy · 看 kàn = nhìn, xem.' }],
        ['hu', '它在房间里吗？在桌子下吗？', 'tā zài fángjiān li ma? zài zhuōzi xià ma?', 'Nó có ở trong phòng không? Dưới gầm bàn?'],
        ['?', '', [['房间里没有。桌子下也没有。', 'fángjiān li méiyǒu. zhuōzi xià yě méiyǒu.', 'trong phòng không có. dưới bàn cũng không', 1], ['房间在猫里。', 'fángjiān zài māo li.', 'căn phòng ở trong con mèo', 0]]],
        ['hu', '这只猫是你奶奶的。它很小，很漂亮。', 'zhè zhī māo shì nǐ nǎinai de. tā hěn xiǎo, hěn piàoliang.', 'Con mèo này là của bà anh. Nó nhỏ, đẹp lắm.'],
        ['hu', '它在外边吗？我们去问大家吧！', 'tā zài wàibian ma? wǒmen qù wèn dàjiā ba!', 'Nó ở bên ngoài à? Mình đi hỏi mọi người đi!'],
        ['~', 'Một con mèo nhỏ lông vàng. Hỏi mọi người xem có ai nhìn thấy nó không. Thầy Chu cũng hẹn bạn 10 giờ sáng.']
      ],
      tasks: [
        {
          k: 'pang', hint: 'Hỏi thím Bàn có thấy mèo không', l: [
            ['?', 'Hỏi thím Bàn:', [['你看见一只小猫吗？', 'nǐ kànjiàn yì zhī xiǎo māo ma?', 'thím có thấy một con mèo nhỏ không?', 1], ['你看见一个小猫吗？', 'nǐ kànjiàn yí gè xiǎo māo ma?', '(sai lượng từ)', 0]], { note: '只 zhī = con (lượng từ cho con vật): 一只猫 · 一只鸡 · 两只狗.' }],
            ['pang', '没看见。我上午在书店。', 'méi kànjiàn. wǒ shàngwǔ zài shūdiàn.', 'Không thấy. Sáng nay thím ở hiệu sách.'],
            ['pang', '现在十二点，你吃午饭吗？', 'xiànzài shí\'èr diǎn, nǐ chī wǔfàn ma?', 'Giờ 12 giờ rồi, cháu ăn trưa không?'],
            ['?', '', [['我不吃。我的小猫没吃饭！', 'wǒ bù chī. wǒ de xiǎo māo méi chī fàn!', 'cháu không ăn. con mèo của cháu chưa ăn gì!', 1], ['我吃小猫。', 'wǒ chī xiǎo māo.', 'cháu ăn con mèo', 0]]],
            ['pang', '这个给小猫！', 'zhège gěi xiǎo māo!', 'Cái này cho con mèo!', { give: ['caoyu', 1] }]]
        },
        {
          k: 'zhou', hint: 'Thầy Chu hẹn 10 giờ sáng', l: [
            ['zhou', '你来了！我儿子是医生，他九点到医院。', 'nǐ lái le! wǒ érzi shì yīshēng, tā jiǔ diǎn dào yīyuàn.', 'Cháu đến rồi! Con trai ta là bác sĩ, 9 giờ nó tới bệnh viện.'],
            ['zhou', '医院很大，病人很多，医生很忙。', 'yīyuàn hěn dà, bìngrén hěn duō, yīshēng hěn máng.', 'Bệnh viện to lắm, bệnh nhân đông, bác sĩ bận lắm.'],
            ['?', '', [['医院里有越南医生吗？', 'yīyuàn li yǒu Yuènán yīshēng ma?', 'trong bệnh viện có bác sĩ người Việt không ạ?', 1], ['医院里有越南电影吗？', 'yīyuàn li yǒu Yuènán diànyǐng ma?', 'trong bệnh viện có phim Việt Nam không?', 0]]],
            ['zhou', '有！她姓胡，大家叫她胡医生。', 'yǒu! tā xìng Hú, dàjiā jiào tā Hú yīshēng.', 'Có! Cô ấy họ Hồ, mọi người gọi là bác sĩ Hồ.'],
            ['zhou', '胡医生会说汉语，也会说越南语。', 'Hú yīshēng huì shuō Hànyǔ, yě huì shuō Yuènán yǔ.', 'Bác sĩ Hồ nói được tiếng Hán, cũng nói được tiếng Việt.'],
            ['?', '', [['胡医生在哪个医院工作？', 'Hú yīshēng zài nǎge yīyuàn gōngzuò?', 'bác sĩ Hồ làm ở bệnh viện nào ạ?', 1], ['胡医生在哪儿吃饭？', 'Hú yīshēng zài nǎr chī fàn?', 'bác sĩ Hồ ăn cơm ở đâu?', 0]], { note: '在 + nơi + 工作 = làm việc ở đâu: 你在哪儿工作？ Bạn làm ở đâu? · 我在医院工作。' }],
            ['zhou', '我不知道。我儿子说，她很少说她的家。', 'wǒ bù zhīdào. wǒ érzi shuō, tā hěn shǎo shuō tā de jiā.', 'Ta không biết. Con ta bảo cô ấy ít khi kể chuyện nhà.']]
        },
        {
          k: 'mei', hint: 'Tiểu Mỹ ngồi ở quảng trường', l: [
            ['?', 'Xin ngồi cạnh Tiểu Mỹ:', [['我能坐这儿吗？', 'wǒ néng zuò zhèr ma?', 'mình ngồi đây được không?', 1], ['我坐能这儿吗？', 'wǒ zuò néng zhèr ma?', '(sai trật tự)', 0]], { note: '能 néng + động từ = có thể, được phép: 我能坐这儿吗？ Tôi ngồi đây được không?' }],
            ['mei', '能！你的猫呢？', 'néng! nǐ de māo ne?', 'Được chứ! Mèo của bạn đâu?'],
            ['?', '', [['我没看见我的猫。', 'wǒ méi kànjiàn wǒ de māo.', 'mình không thấy mèo của mình', 1], ['我不看见我的猫。', 'wǒ bú kànjiàn wǒ de māo.', '(sai: dùng 没 với 看见)', 0]]],
            ['mei', '我姐姐在公司工作，她也有一只猫。', 'wǒ jiějie zài gōngsī gōngzuò, tā yě yǒu yì zhī māo.', 'Chị mình làm ở công ty, chị ấy cũng có một con mèo.'],
            ['?', '', [['你姐姐在哪儿工作？', 'nǐ jiějie zài nǎr gōngzuò?', 'chị bạn làm ở đâu?', 1], ['你姐姐是哪儿工作？', 'nǐ jiějie shì nǎr gōngzuò?', '(sai)', 0]]],
            ['mei', '她在书店前的大公司工作。八点到公司。', 'tā zài shūdiàn qián de dà gōngsī gōngzuò. bā diǎn dào gōngsī.', 'Chị ấy làm ở công ty lớn trước hiệu sách. 8 giờ tới công ty.'],
            ['mei', '你的猫……问小邮吧！', 'nǐ de māo…… wèn Xiǎo Yóu ba!', 'Mèo của bạn à… hỏi Tiểu Bưu thử đi!']]
        },
        {
          k: 'you', hint: 'Hỏi Tiểu Bưu (đi đưa thư khắp làng)', l: [
            ['?', '', [['你看见我的小猫吗？', 'nǐ kànjiàn wǒ de xiǎo māo ma?', 'cậu có thấy con mèo của tôi không?', 1], ['你看我的小猫吗？', 'nǐ kàn wǒ de xiǎo māo ma?', 'cậu xem mèo của tôi không?', 0]]],
            ['you', '看见！一只小猫，很漂亮。', 'kànjiàn! yì zhī xiǎo māo, hěn piàoliang.', 'Thấy chứ! Một con mèo nhỏ, đẹp lắm.'],
            ['you', '它在学校前！在外边的桌子下！', 'tā zài xuéxiào qián! zài wàibian de zhuōzi xià!', 'Nó ở trước cổng trường! Dưới cái bàn ở ngoài ấy!'],
            ['?', '', [['学校前？谢谢你！', 'xuéxiào qián? xièxie nǐ!', 'trước trường à? cảm ơn cậu!', 1], ['学校后？', 'xuéxiào hòu?', 'sau trường à?', 0]], { note: '前 qián = phía trước · 后 hòu = phía sau · 下 xià = dưới · 外 wài = ngoài.' }],
            ['you', '去吧！', 'qù ba!', 'Đi đi!']]
        },
        {
          k: 'cat', hint: '🐱 Mèo ở trước trường học, dưới cái bàn', l: [
            ['~', 'Trước cổng trường có một cái bàn cũ. Dưới gầm bàn, một đôi mắt sáng đang nhìn bạn.'],
            ['?', 'Gọi con mèo:', [['小猫，你在这儿！', 'xiǎo māo, nǐ zài zhèr!', 'mèo ơi, mày ở đây!', 1], ['小猫，你是这儿！', 'xiǎo māo, nǐ shì zhèr!', '(sai)', 0]]],
            ['~', 'Con mèo kêu "喵" rồi nhảy vào lòng bạn. Trên cổ nó có cái vòng nhỏ, khắc một chữ: 胡.'],
            ['?', '', [['胡……胡医生？', 'Hú…… Hú yīshēng?', 'Hồ… bác sĩ Hồ?', 1], ['胡……胡病人？', 'Hú…… Hú bìngrén?', 'Hồ… bệnh nhân Hồ?', 0]]],
            ['~', 'Con mèo này từng là của bác sĩ Hồ? Bạn bế nó về nhà.']]
        }
      ],
      cls: ['li', '晚上来学校！', 'wǎnshang lái xuéxiào', 'Tối nay đến lớp học bài 8 nhé!'],
      test: {
        npc: 'zhou', l: [
          ['~', 'Thử thách chương 8: thầy Chu hỏi chuyện. Không có phụ đề!'],
          ['zhou', '你的猫在哪儿？', 'nǐ de māo zài nǎr?', ''],
          ['?', '', [['它在学校前，桌子下。', 'tā zài xuéxiào qián, zhuōzi xià.', '', 1], ['它是桌子。', 'tā shì zhuōzi.', '', 0], ['它在学校吃饭。', 'tā zài xuéxiào chī fàn.', '', 0]]],
          ['zhou', '你在哪儿工作？', 'nǐ zài nǎr gōngzuò?', ''],
          ['?', '', [['我在家里工作。', 'wǒ zài jiā li gōngzuò.', '', 1], ['我工作在家里。', 'wǒ gōngzuò zài jiā li.', '', 0], ['我在工作家里。', 'wǒ zài gōngzuò jiā li.', '', 0]]],
          ['zhou', '我能看看你的猫吗？', 'wǒ néng kànkan nǐ de māo ma?', ''],
          ['?', '', [['能！它很漂亮。', 'néng! tā hěn piàoliang.', '', 1], ['能！它很病人。', 'néng! tā hěn bìngrén.', '', 0]]],
          ['zhou', '胡医生……你想去医院看她吗？', 'Hú yīshēng…… nǐ xiǎng qù yīyuàn kàn tā ma?', ''],
          ['?', '', [['想！她在哪个医院？', 'xiǎng! tā zài nǎge yīyuàn?', '', 1], ['想！她是哪个医院？', 'xiǎng! tā shì nǎge yīyuàn?', '', 0]]],
          ['zhou', '医院里病人很多。你吃午饭吗？', 'yīyuàn li bìngrén hěn duō. nǐ chī wǔfàn ma?', ''],
          ['?', '', [['吃！我们一起吃午饭吧！', 'chī! wǒmen yìqǐ chī wǔfàn ba!', '', 1], ['吃！我们一起吃医生吧！', 'chī! wǒmen yìqǐ chī yīshēng ba!', '', 0]]],
          ['zhou', '好！', 'hǎo!', '']]
      },
      diary: [['这只小猫是我女儿的。', 'zhè zhī xiǎo māo shì wǒ nǚ\'ér de.', 'Con mèo nhỏ này là của con gái tôi.'], ['我的女儿是医生。', 'wǒ de nǚ\'ér shì yīshēng.', 'Con gái tôi là bác sĩ.'], ['医院里，大家叫她胡医生。', 'yīyuàn li, dàjiā jiào tā Hú yīshēng.', 'Ở bệnh viện, mọi người gọi con bé là bác sĩ Hồ.'], ['她很忙，她的病人很多。', 'tā hěn máng, tā de bìngrén hěn duō.', 'Con bé bận lắm, bệnh nhân rất đông.']],
      reward: { gold: 160, item: ['caoyu', 2], unlock: ['cat'] }
    },
    /* ---------- Chương 9: trường học · cuốn sách của bà ---------- */
    {
      id: 'h9', u: 'h9', kind: 'hsk', t: 'Học ở trường', npc: 'li', hint: 'Cô Lý đứng trước trường, quanh chân là mấy chồng sách cũ',
      open: [
        ['~', 'Sáng nay trường không có tiết. Cô Lý đứng trước cửa, quanh chân là mấy chồng sách cũ.'],
        ['li', '阮明，你好！今天学校没有课。', 'Ruǎn Míng, nǐ hǎo! jīntiān xuéxiào méiyǒu kè.', 'Nguyễn Minh, chào em! Hôm nay trường không có tiết.'],
        ['li', '教室里有很多书，我们一起看看吧。', 'jiàoshì li yǒu hěn duō shū, wǒmen yìqǐ kànkan ba.', 'Trong phòng học có nhiều sách lắm, mình cùng xem nhé.'],
        ['?', '', [['好！教室在哪儿？', 'hǎo! jiàoshì zài nǎr?', 'vâng! phòng học ở đâu ạ?', 1], ['好！教室是什么？', 'hǎo! jiàoshì shì shénme?', 'vâng! phòng học là gì?', 0]]],
        ['li', '在那个房子里。前边那个！', 'zài nàge fángzi li. qiánbian nàge!', 'Trong ngôi nhà kia. Cái phía trước ấy!'],
        ['?', '', [['我第一次白天来学校。', 'wǒ dì yī cì báitiān lái xuéxiào.', 'lần đầu em đến trường vào ban ngày', 1], ['我一第次白天来学校。', 'wǒ yī dì cì báitiān lái xuéxiào.', '(sai trật tự)', 0]], { note: '第 dì + số = thứ…: 第一次 = lần thứ nhất, lần đầu. 白天 báitiān = ban ngày.' }],
        ['li', '你奶奶白天在这儿教孩子们读书。', 'nǐ nǎinai báitiān zài zhèr jiāo háizimen dúshū.', 'Ban ngày bà em dạy bọn trẻ đọc sách ở đây.'],
        ['~', 'Hoá ra bà từng dạy chữ cho trẻ con trong làng, ngay ở lớp học này.'],
        ['li', '她有很多书。你去问问孩子们和朋友们吧！', 'tā yǒu hěn duō shū. nǐ qù wènwen háizimen hé péngyoumen ba!', 'Bà có nhiều sách lắm. Em đi hỏi bọn trẻ và bạn bè xem!'],
        ['~', 'Tìm sách cũ của bà. Hỏi mọi người trong làng.']
      ],
      tasks: [
        {
          k: 'hu', hint: 'Tiểu Hổ giữ một quyển sách của bà', l: [
            ['hu', '你看！这本书是你奶奶的。', 'nǐ kàn! zhè běn shū shì nǐ nǎinai de.', 'Anh xem! Quyển sách này là của bà anh.'],
            ['?', '', [['这本书是什么书？', 'zhè běn shū shì shénme shū?', 'quyển này là sách gì?', 1], ['这个书是什么书？', 'zhège shū shì shénme shū?', '(sai lượng từ)', 0]], { note: '本 běn = quyển (lượng từ cho sách): 一本书 · 这本书.' }],
            ['hu', '汉语书！我白天学习，晚上看电视。', 'Hànyǔ shū! wǒ báitiān xuéxí, wǎnshang kàn diànshì.', 'Sách tiếng Hán! Ban ngày em học, tối xem ti vi.'],
            ['hu', '我家有一只小狗。小狗是我的好朋友，我们天天一起玩！', 'wǒ jiā yǒu yì zhī xiǎo gǒu. xiǎo gǒu shì wǒ de hǎo péngyou, wǒmen tiāntiān yìqǐ wán!', 'Nhà em có một con chó con. Nó là bạn thân của em, ngày nào tụi em cũng chơi với nhau!'],
            ['?', '', [['你喜欢和小狗玩吗？', 'nǐ xǐhuan hé xiǎo gǒu wán ma?', 'em thích chơi với chó con không?', 1], ['你喜欢小狗玩和吗？', 'nǐ xǐhuan xiǎo gǒu wán hé ma?', '(sai trật tự)', 0]], { note: '和 hé + người/vật + làm gì = cùng với: 和小狗玩 = chơi với chó con.' }],
            ['hu', '非常喜欢！这本书给你。', 'fēicháng xǐhuan! zhè běn shū gěi nǐ.', 'Thích lắm! Quyển sách này em trả anh.']]
        },
        {
          k: 'he', hint: 'Bác Hà đang đóng ghế cho lớp học', l: [
            ['he', '我在做椅子。教室里的椅子很老。', 'wǒ zài zuò yǐzi. jiàoshì li de yǐzi hěn lǎo.', 'Bác đang đóng ghế. Ghế trong lớp cũ lắm rồi.'],
            ['?', '', [['你做几把椅子？', 'nǐ zuò jǐ bǎ yǐzi?', 'bác đóng mấy cái ghế?', 1], ['你做几本椅子？', 'nǐ zuò jǐ běn yǐzi?', '(sai lượng từ)', 0]], { note: '把 bǎ = lượng từ cho ghế: 一把椅子. 本 běn dùng cho sách.' }],
            ['he', '十把！你奶奶的书在椅子上。', 'shí bǎ! nǐ nǎinai de shū zài yǐzi shang.', 'Mười cái! Sách của bà cháu để trên ghế đấy.'],
            ['?', '', [['哪个椅子上？', 'nǎge yǐzi shang?', 'trên cái ghế nào ạ?', 1], ['椅子上哪个？', 'yǐzi shang nǎge?', '(sai trật tự)', 0]], { note: '上 shang = trên · 下 xià = dưới: 椅子上 trên ghế · 桌子下 dưới bàn.' }],
            ['he', '教室里，前边那个！', 'jiàoshì li, qiánbian nàge!', 'Trong lớp, cái ở phía trước ấy!']]
        },
        {
          k: 'mei', hint: 'Tiểu Mỹ đang hát ngoài sân', l: [
            ['~', 'Ngoài sân, Tiểu Mỹ đang hát.'],
            ['mei', '你喜欢唱歌吗？', 'nǐ xǐhuan chàng gē ma?', 'Bạn thích hát không?'],
            ['?', '', [['喜欢！你唱歌很好听。', 'xǐhuan! nǐ chàng gē hěn hǎotīng.', 'thích! bạn hát hay lắm', 1], ['喜欢！你唱歌很好吃。', 'xǐhuan! nǐ chàng gē hěn hǎochī.', 'thích! bạn hát ngon lắm', 0]], { note: '好听 hǎotīng = hay (nghe hay) · 好吃 hǎochī = ngon · 好看 hǎokàn = đẹp, hay (xem).' }],
            ['mei', '这个歌是你奶奶教我们的。', 'zhège gē shì nǐ nǎinai jiāo wǒmen de.', 'Bài hát này là bà bạn dạy tụi mình đấy.'],
            ['mei', '她和孩子们在外边唱歌，非常好听。', 'tā hé háizimen zài wàibian chàng gē, fēicháng hǎotīng.', 'Bà với bọn trẻ hát ngoài sân, hay lắm.'],
            ['?', '', [['我也想学习这个歌！', 'wǒ yě xiǎng xuéxí zhège gē!', 'mình cũng muốn học bài hát này!', 1], ['我也想读书这个歌！', 'wǒ yě xiǎng dúshū zhège gē!', '(sai)', 0]]]]
        },
        {
          k: 'wang', hint: 'Ông Vương kể chuyện ngày xưa', l: [
            ['wang', '你在学校做什么？', 'nǐ zài xuéxiào zuò shénme?', 'Cháu ở trường làm gì thế?'],
            ['?', '', [['我和李老师看书。', 'wǒ hé Lǐ lǎoshī kàn shū.', 'cháu với cô Lý xem sách', 1], ['我和李老师看狗。', 'wǒ hé Lǐ lǎoshī kàn gǒu.', 'cháu với cô Lý xem chó', 0]]],
            ['wang', '你奶奶天天读书。我晚上看电视，她晚上读书。', 'nǐ nǎinai tiāntiān dúshū. wǒ wǎnshang kàn diànshì, tā wǎnshang dúshū.', 'Bà cháu ngày nào cũng đọc sách. Tối ông xem ti vi, bà ấy đọc sách.'],
            ['wang', '我的狗很喜欢你奶奶。她常常和它玩。', 'wǒ de gǒu hěn xǐhuan nǐ nǎinai. tā chángcháng hé tā wán.', 'Con chó của ông quý bà cháu lắm. Bà hay chơi với nó.'],
            ['?', '', [['你的狗在哪儿？', 'nǐ de gǒu zài nǎr?', 'chó của ông ở đâu ạ?', 1], ['你的狗是哪儿？', 'nǐ de gǒu shì nǎr?', '(sai)', 0]]],
            ['wang', '在外边。它在那家商店前边。', 'zài wàibian. tā zài nà jiā shāngdiàn qiánbian.', 'Ở ngoài kia. Nó ở trước cửa hàng kia kìa.', { note: '家 jiā còn là lượng từ cho cửa hàng, công ty: 那家商店 = cửa hàng kia.' }]]
        },
        {
          k: 'li', hint: 'Tìm sách của bà trong phòng học (gặp cô Lý)', l: [
            ['~', 'Trong phòng học, trên chiếc ghế phía trước có một quyển sách cũ bọc giấy đỏ.'],
            ['?', 'Nói với cô Lý:', [['椅子上有一本书！', 'yǐzi shang yǒu yì běn shū!', 'trên ghế có một quyển sách!', 1], ['书上有一本椅子！', 'shū shang yǒu yì běn yǐzi!', 'trên sách có một cái ghế!', 0]]],
            ['li', '这本书是你奶奶的。你看，书里有一个电话号！', 'zhè běn shū shì nǐ nǎinai de. nǐ kàn, shū li yǒu yí gè diànhuà hào!', 'Quyển sách này là của bà em. Em xem, trong sách có một số điện thoại!'],
            ['li', '一三五，零二六八，九七三四。', 'yāo sān wǔ, líng èr liù bā, jiǔ qī sān sì.', '135-0268-9734.'],
            ['~', 'Đủ 11 số! Đây chính là những số còn thiếu trên mẩu giấy của Tiểu Bưu.'],
            ['?', '', [['这是胡医生的手机号！', 'zhè shì Hú yīshēng de shǒujī hào!', 'đây là số điện thoại của bác sĩ Hồ!', 1], ['这是胡医生的书！', 'zhè shì Hú yīshēng de shū!', 'đây là sách của bác sĩ Hồ!', 0]]],
            ['li', '晚上给她打电话吧。', 'wǎnshang gěi tā dǎ diànhuà ba.', 'Tối nay gọi cho cô ấy đi.']]
        }
      ],
      cls: ['li', '晚上来教室学习！', 'wǎnshang lái jiàoshì xuéxí', 'Tối nay đến lớp học bài 9 nhé!'],
      test: {
        npc: 'li', l: [
          ['~', 'Thử thách chương 9: cô Lý hỏi bài trong phòng học. Không có phụ đề!'],
          ['li', '教室里有几个学生？', 'jiàoshì li yǒu jǐ gè xuésheng?', ''],
          ['?', '', [['教室里有八个学生。', 'jiàoshì li yǒu bā gè xuésheng.', '', 1], ['教室里有八本学生。', 'jiàoshì li yǒu bā běn xuésheng.', '', 0], ['学生里有八个教室。', 'xuésheng li yǒu bā gè jiàoshì.', '', 0]]],
          ['li', '桌子上有什么？', 'zhuōzi shang yǒu shénme?', ''],
          ['?', '', [['桌子上有一本书。', 'zhuōzi shang yǒu yì běn shū.', '', 1], ['桌子上有一把书。', 'zhuōzi shang yǒu yì bǎ shū.', '', 0], ['一本书有桌子上。', 'yì běn shū yǒu zhuōzi shang.', '', 0]]],
          ['li', '你白天做什么？', 'nǐ báitiān zuò shénme?', ''],
          ['?', '', [['白天我在家里工作。', 'báitiān wǒ zài jiā li gōngzuò.', '', 1], ['我白天家里在工作。', 'wǒ báitiān jiā li zài gōngzuò.', '', 0]]],
          ['li', '你喜欢唱歌吗？', 'nǐ xǐhuan chàng gē ma?', ''],
          ['?', '', [['喜欢，这个歌很好听。', 'xǐhuan, zhège gē hěn hǎotīng.', '', 1], ['喜欢，这个歌很好吃。', 'xǐhuan, zhège gē hěn hǎochī.', '', 0]]],
          ['li', '你明天上午做什么？', 'nǐ míngtiān shàngwǔ zuò shénme?', ''],
          ['?', '', [['我明天上午在学校学习。', 'wǒ míngtiān shàngwǔ zài xuéxiào xuéxí.', '', 1], ['我明天上午学习在学校。', 'wǒ míngtiān shàngwǔ xuéxí zài xuéxiào.', '', 0]]],
          ['li', '这是你第几次白天来教室？', 'zhè shì nǐ dì jǐ cì báitiān lái jiàoshì?', ''],
          ['?', '', [['第一次。', 'dì yī cì.', '', 1], ['一第次。', 'yī dì cì.', '', 0]]],
          ['li', '非常好！', 'fēicháng hǎo!', '']]
      },
      diary: [['白天，我在学校教孩子们读书。', 'báitiān, wǒ zài xuéxiào jiāo háizimen dúshū.', 'Ban ngày tôi dạy bọn trẻ đọc sách ở trường.'], ['孩子们很喜欢唱歌。', 'háizimen hěn xǐhuan chàng gē.', 'Bọn trẻ rất thích hát.'], ['我女儿的手机号，我写在这本书里。', 'wǒ nǚ\'ér de shǒujī hào, wǒ xiě zài zhè běn shū li.', 'Số điện thoại của con gái, tôi ghi vào quyển sách này.'], ['我想我的儿子，也想我的孙子。', 'wǒ xiǎng wǒ de érzi, yě xiǎng wǒ de sūnzi.', 'Tôi nhớ con trai, nhớ cả đứa cháu tôi chưa từng được gặp.']],
      reward: { gold: 180, item: ['s_luobo', 10], unlock: ['shelf', 'aunt'] }
    }
  ]
};
