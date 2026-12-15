/* Segment: RODIČE (vietnamsky). Samostatná stránka pro vietnamské rodiče dětí 15–17 (a mladých 18–26),
 * NENÍ to překlad studentské stránky: vlastní obsah, tón (anh chị), kvíz a pořadí sekcí.
 * Načítá ji vi/index.html, sdílené assets přes ../assets/.
 * Texty převzaté z v13 (content.js, explorer-content.js, faq.js, captions-data.js) a nové věty s českým
 * překladem: vi/PREKLAD-CZ.md. Glosář: buổi đào tạo (nikdy hội thảo/workshop), mentor (người hướng dẫn),
 * giấy chứng nhận. Fakta a zákazy: shared-brain/projects/czech-viet-institute/DECISIONS.md.
 */
window.CVI_SEGMENT = {
  id: 'rodice-vi',
  langs: ['vi'],
  defaultLang: 'vi',
  assetBase: '../assets/',

  /* ===== JEDINÉ MÍSTO PRO POČET VOLNÝCH MÍST =====
   * null = jen „Đợt đầu: 30 chỗ“ (První várka: 30 míst). Číslo = „…, còn X chỗ“. Počet určuje tým. Nikdy „z 300“. */
  spotsTotal: 30,
  spotsLeft: null,

  /* Náhled pro tým (poznámky „sem fotky / výpovědi“, formulář nic neodesílá). Před nasazením false. */
  preview: true,

  /* Místo přepínače jazyka odkaz na studentskou stránku (jiná cílovka, ne překlad). */
  otherAudience: { href: '../index.html', label: 'Pro studenty (CZ/EN)', lang: 'cs' },

  /* Rodič systém nezná: nejdřív úvod, pak PROČ (systém v Česku), teprve potom kvíz. */
  sections: ['hero', 'duvody', 'kviz', 'cesta', 'dukaz', 'prihlaska', 'otazky'],

  quiz: [
    { id: 'agegroup', options: ['do18', 'od18'] },
    { id: 'topic', options: ['skola', 'prace', 'podnikani', 'nevim'] },
    { id: 'when', options: ['hned', 'brzy', 'pozdeji'] }
  ],
  topicKey: 'topic',
  forKey: 'agegroup',
  /* Věk dítěte ve formuláři podle odpovědi v kvízu */
  ageRange: [15, 26],
  ageByAnswer: { q: 'agegroup', map: { do18: [15, 17], od18: [18, 26] } },
  /* Certifikát je pro dítě, jméno rodiče z formuláře do ukázky nepsat */
  certFromForm: false,

  topicImage: { skola: 'skola', prace: 'prace', podnikani: 'podnikani', nevim: 'kariera' },

  text: {
    vi: {
      htmlTitle: 'Khởi đầu sự nghiệp cho con, miễn phí | Czech Viet Institute',
      metaDesc: 'Chương trình miễn phí cho các bạn trẻ 15–26 tuổi tại Séc: mentor riêng, buổi đào tạo thực hành và giấy chứng nhận. Thông tin cho phụ huynh bằng tiếng Việt.',
      skip: 'Chuyển đến câu hỏi nhanh',
      euAlt: 'Đồng tài trợ bởi Liên minh châu Âu',
      cviAlt: 'Czech Viet Institute',

      heroKicker: 'Dành cho phụ huynh · chương trình miễn phí',
      heroTitle: 'Giúp con chọn đúng hướng tại Séc.',
      heroTitleAccent: 'Có mentor đồng hành.',
      heroLead: 'Học tiếp, đi làm hay kinh doanh? Mentor (người hướng dẫn) riêng và các buổi đào tạo thực hành giúp con đi từng bước rõ ràng. Anh chị có thể hỏi bằng tiếng Việt.',
      heroCta: 'Xem kế hoạch cho con trong 1 phút',
      heroCtaNote: '3 câu hỏi ngắn. Hoàn toàn miễn phí.',
      benefits: [
        ['Miễn phí', 'EU đồng tài trợ'],
        ['Mentor riêng', 'đồng hành cùng con từng bước'],
        ['Tư vấn và đào tạo', 'tư vấn, khóa học, học kèm'],
        ['Giấy chứng nhận', 'khi hoàn thành khóa đào tạo'],
        ['Gặp trực tiếp tại Praha', 'ví dụ tại SAPA'],
        ['Có tiếng Việt', 'anh chị dễ hỏi, dễ hiểu']
      ],
      stickyCta: 'Xem trong 1 phút',
      stickyDone: 'Hoàn tất đăng ký',

      /* Sekce PROČ: [nadpis, situace, jak pomůžeme] */
      rTag: 'Vì sao phụ huynh cần',
      rTitle: 'Ở Séc, nhiều điều khác với Việt Nam',
      rLead: 'Trường học, giấy tờ và việc làm ở Séc có nhiều quy định riêng, phần lớn bằng tiếng Séc. Khi chưa quen hệ thống, rất khó biết bắt đầu từ đâu.',
      reasonHelp: 'Chúng tôi giúp:',
      reasons: [
        ['Chọn trường', 'Trường nghề, trung học hay đại học: chọn thế nào cho phù hợp với con?', 'mentor cùng con tìm hiểu các lựa chọn trường và ngành học.'],
        ['Hồ sơ và thi tuyển', 'Hạn nộp, mẫu đơn và kỳ thi tuyển sinh đều bằng tiếng Séc.', 'hỗ trợ hồ sơ và chuẩn bị thi tuyển sinh.'],
        ['Tiếng Séc', 'Con nói chuyện được, nhưng học chuyên môn bằng tiếng Séc vẫn khó.', 'hỗ trợ tiếng Séc cần thiết cho việc học.'],
        ['Công nhận bằng cấp', 'Con đã học ở Việt Nam: bằng cấp có được công nhận ở Séc không?', 'tìm hiểu thủ tục công nhận bằng cấp học ở nước ngoài.'],
        ['Việc làm và hợp đồng', 'Con muốn đi làm nhưng chưa hiểu rõ hợp đồng và quyền của mình.', 'hỗ trợ tìm việc, hiểu hợp đồng và quyền lao động.'],
        ['Ý tưởng kinh doanh', 'Con có ý tưởng kinh doanh nhưng chưa biết bắt đầu từ đâu.', 'trước hết làm rõ ý tưởng và kế hoạch cùng mentor. Thành lập doanh nghiệp là bước sau.']
      ],
      rNote: 'Anh chị có thể đi cùng con đến buổi tư vấn. Với con dưới 18 tuổi, nhóm sẽ trao đổi với anh chị về điều kiện tham gia.',

      quizTag: 'Trong 1 phút',
      quizTitle: 'Kế hoạch nào phù hợp với con?',
      quizStep: 'Câu {n}/{m}',
      back: 'Quay lại',
      questions: {
        agegroup: 'Con anh chị bao nhiêu tuổi?',
        topic: 'Con đang cần hỗ trợ về điều gì?',
        when: 'Anh chị muốn con bắt đầu khi nào?'
      },
      options: {
        do18: ['15–17 tuổi', 'con chưa đủ 18 tuổi'],
        od18: ['18–26 tuổi', 'con đã đủ 18 tuổi'],
        skola: ['Học tập', 'chọn trường trung học, đại học, thi tuyển'],
        prace: ['Việc làm', 'tìm việc, hợp đồng, quyền lao động'],
        podnikani: ['Kinh doanh', 'ý tưởng, kế hoạch, bước đầu'],
        nevim: ['Con chưa biết đi đâu', 'cần tìm hướng đi phù hợp'],
        hned: ['Càng sớm càng tốt', 'muốn bắt đầu ngay'],
        brzy: ['Trong vài tuần tới', 'khi gia đình sắp xếp xong'],
        pozdeji: ['Đang tìm hiểu', 'muốn biết thêm thông tin']
      },

      resTitle: 'Kế hoạch cho con',
      resFree: 'Miễn phí',
      resFor: { do18: 'Con 15–17 tuổi', od18: 'Con 18–26 tuổi' },
      resWhen: { hned: 'Bắt đầu: càng sớm càng tốt', brzy: 'Bắt đầu: trong vài tuần tới', pozdeji: 'Bắt đầu: khi gia đình sẵn sàng' },
      resExtra: {
        do18: 'Anh chị có thể cùng con đến buổi tư vấn. Với con dưới 18 tuổi, nhóm sẽ xác nhận điều kiện tham gia cùng anh chị.',
        od18: 'Anh chị có thể cùng con đến buổi tư vấn đầu tiên.'
      },
      resMentor: 'Mentor riêng cho con',
      mentorLine: {
        skola: 'Cùng con tìm hiểu trường, ngành học và chuẩn bị cho bước tiếp theo.',
        prace: 'Giúp con định hướng tìm việc, hiểu hợp đồng và quyền lao động.',
        podnikani: 'Giúp con làm rõ ý tưởng và kế hoạch. Thành lập doanh nghiệp là bước sau.',
        nevim: 'Trao đổi với con về kinh nghiệm, sở thích và thế mạnh. Cùng nhau tìm hướng đi.'
      },
      resWorkshops: 'Buổi đào tạo thực hành',
      workshops: {
        skola: ['Hồ sơ và thi tuyển sinh', 'Tiếng Séc để học tập'],
        prace: ['Tìm việc làm', 'Hợp đồng và quyền lao động'],
        podnikani: ['Ý tưởng và kế hoạch kinh doanh', 'Cơ bản về thuế và kế toán'],
        nevim: ['Thế mạnh và kế hoạch nghề nghiệp', 'CV và luyện phỏng vấn']
      },
      workshopNote: 'Mentor sẽ gợi ý chủ đề và lịch cụ thể theo nhu cầu của con.',
      resCert: 'Giấy chứng nhận',
      resCertLine: 'khi con hoàn thành khóa học',
      resNext: 'Bước cuối: anh chị để lại số điện thoại, nhóm sẽ liên hệ.',
      restart: 'Làm lại',

      fName: 'Họ tên phụ huynh',
      fPhone: 'Điện thoại hoặc Zalo',
      fPhoneHint: 'Chúng tôi liên hệ qua kênh anh chị thấy tiện.',
      fAge: 'Tuổi của con',
      fAgePick: 'Chọn',
      fTopic: 'Con cần hỗ trợ về',
      fEmail: 'E-mail (không bắt buộc)',
      fEmailHint: 'Nên điền nếu anh chị muốn nhận tin tức qua e-mail.',
      fNews: 'Tôi muốn nhận tin tức và lời mời tham gia sự kiện của Viện qua e-mail hoặc Zalo. Tôi có thể hủy đăng ký bất cứ lúc nào.',
      fInfo: 'Khi gửi biểu mẫu, anh chị đăng ký quan tâm đến dự án Khởi đầu sự nghiệp và tương lai của tôi và cung cấp thông tin cho Česko-vietnamský vzdělávací institut, z. s. (Czech Viet Institute). Chúng tôi chỉ dùng thông tin này để liên hệ với anh chị. Việc tham gia dự án phụ thuộc vào việc đáp ứng các điều kiện của nhóm đối tượng.',
      fPrivacy: 'Chính sách bảo vệ dữ liệu cá nhân',
      fSubmit: 'Đăng ký miễn phí cho con',
      fNote: 'Đăng ký chưa có nghĩa là con đã được tham gia. Nhóm sẽ kiểm tra điều kiện cùng anh chị.',
      fPrefill: 'Từ câu trả lời:',
      fChange: 'Thay đổi',
      errName: 'Anh chị vui lòng nhập họ tên.',
      errPhone: 'Vui lòng nhập số điện thoại hoặc Zalo (ít nhất 9 chữ số).',
      errAge: 'Vui lòng chọn tuổi của con.',
      errTopic: 'Vui lòng chọn con cần hỗ trợ về điều gì.',
      errEmail: 'Vui lòng kiểm tra lại địa chỉ e-mail.',
      okTitle: 'Cảm ơn anh chị! Chúng tôi đã nhận được thông tin.',
      okText: 'Nhóm của Viện sẽ liên hệ qua số {phone}, kiểm tra điều kiện tham gia và hẹn buổi tư vấn đầu tiên với mentor.',
      okMore: 'Xem câu hỏi thường gặp',
      previewNote: 'Náhled pro tým: formulář zatím nic neodesílá.',

      jTag: 'Chương trình diễn ra thế nào',
      jTitle: '5 bước từ đăng ký đến bước tiếp theo',
      steps: [
        ['Đăng ký', 'Anh chị hoặc con điền đơn ngắn. Chỉ mất một phút.'],
        ['Kiểm tra điều kiện', 'Nhóm kiểm tra tuổi, tình trạng cư trú và các điều kiện khác. Nếu chưa rõ, anh chị cứ hỏi.'],
        ['Tư vấn với mentor', 'Con trao đổi về hoàn cảnh, sở thích và mục tiêu. Anh chị có thể đi cùng. Con chưa cần biết chính xác hướng đi.'],
        ['Hỗ trợ', 'Tùy nhu cầu của con: tư vấn cá nhân hoặc nhóm, khóa học, học kèm hoặc mentoring.'],
        ['Đánh giá tiến bộ', 'Cùng nhìn lại con đã tiến bộ thế nào. Khi hoàn thành các khóa đào tạo, con có thể nhận giấy chứng nhận.']
      ],
      chatTitle: 'Mentor Khởi đầu sự nghiệp',
      chatLabel: 'Ví dụ phụ huynh trao đổi với mentor',
      chatNote: 'Ví dụ minh họa, không phải cuộc trò chuyện thật.',
      chat: [
        ['me', 'Xin chào, con tôi năm nay 16 tuổi, chưa biết nên chọn trường nào.'],
        ['mentor', 'Dạ, chào anh chị. Ở buổi tư vấn, em sẽ cùng con tìm hiểu sở thích và các lựa chọn trường.'],
        ['me', 'Tôi nói tiếng Séc chưa tốt, có trao đổi bằng tiếng Việt được không?'],
        ['mentor', 'Dạ được ạ. Anh chị có thể đi cùng con. Em sẽ báo lịch hẹn tư vấn qua Zalo.']
      ],
      certTag: 'Khi hoàn thành',
      certHeading: 'Giấy chứng nhận cho con',
      certTitle: 'Giấy chứng nhận hoàn thành',
      certName: 'Tên của con',
      certLine: 'đã hoàn thành các khóa học của chương trình',
      certProgram: 'Khởi đầu sự nghiệp và tương lai của tôi',
      certSample: 'Mẫu minh họa. Hình thức cuối cùng do Viện quyết định.',

      pTag: 'Thông tin dự án',
      pTitle: 'Chương trình rõ ràng, minh bạch',
      facts: [
        ['Dự án OP AMIF', 'Khởi đầu sự nghiệp và tương lai của tôi được đồng tài trợ bởi Liên minh châu Âu và ngân sách nhà nước Cộng hòa Séc.'],
        ['1/10/2026 đến 30/9/2028', 'Thời gian thực hiện dự án.'],
        ['Praha', 'Chủ yếu gặp trực tiếp tại Praha, ví dụ tại SAPA. Một số hoạt động có thể trực tuyến, triển khai dần theo nhu cầu.'],
        ['Từ 15 đến hết 26 tuổi', 'Từ 15 đến hết 26 tuổi. Công dân nước thứ ba (ngoài EU), kể cả người không quốc tịch hoặc quốc tịch chưa xác định, cư trú hợp pháp tại Séc với giấy phép cư trú trên 90 ngày, đang trong thủ tục xin giấy phép này, hoặc được cấp bảo hộ tạm thời hay bảo hộ quốc tế. Nhóm sẽ kiểm tra điều kiện.']
      ],
      gallery: [['Học tập', 'chọn trường, hồ sơ, thi tuyển, học kèm, tiếng Séc'], ['Việc làm', 'tìm việc, hợp đồng, công nhận bằng cấp, đào tạo lại'], ['Sự nghiệp', 'điểm mạnh, kế hoạch nghề nghiệp, CV, phỏng vấn'], ['Kinh doanh', 'tư vấn ý tưởng, thủ tục pháp lý và hành chính']],
      galleryLabel: 'Chương trình hỗ trợ con về',

      aTag: 'Đăng ký',
      aTitle: 'Đăng ký cho con. Chỉ mất một phút.',
      aLead: 'Anh chị để lại số điện thoại. Nhóm sẽ liên hệ, kiểm tra điều kiện và hẹn buổi tư vấn đầu tiên.',
      spots: 'Đợt đầu: {total} chỗ',
      spotsLeft: 'Đợt đầu {total} chỗ, còn {left} chỗ',

      faqTag: 'Câu hỏi thường gặp',
      faqTitle: 'Phụ huynh thường hỏi',
      faqContact: 'Chưa thấy câu trả lời? Anh chị viết cho chúng tôi:',
      faqMore: 'Xem thêm câu hỏi ({n})',

      footFunding: 'Đồng tài trợ bởi Liên minh châu Âu',
      footText: 'Dự án Khởi đầu sự nghiệp và tương lai của tôi được đồng tài trợ bởi Liên minh châu Âu trong khuôn khổ OP AMIF và ngân sách nhà nước Cộng hòa Séc.',
      footProject: 'Thông tin dự án'
    }
  },

  /* FAQ pro rodiče. Základ z v13 faq.js a explorer-content.js (ověřená tvrzení), upraveno pro rodiče. */
  faq: {
    vi: [
      ['Chương trình có mất phí không?', 'Các hoạt động của chương trình đều miễn phí. Chương trình được Liên minh châu Âu đồng tài trợ.'],
      ['Chương trình dành cho ai?', 'Dành cho các bạn trẻ từ 15 đến hết 26 tuổi, là công dân nước thứ ba (ngoài EU), kể cả người không quốc tịch hoặc quốc tịch chưa xác định.'],
      ['Điều kiện cư trú là gì?', 'Cư trú hợp pháp tại Séc với giấy phép cư trú trên 90 ngày, đang trong thủ tục xin giấy phép này, hoặc được cấp bảo hộ tạm thời hay quốc tế. Chỉ ở Séc trên 90 ngày là chưa đủ, cần có giấy phép cư trú. Nhóm sẽ kiểm tra điều kiện khi đăng ký.'],
      ['Tôi có thể đi cùng con đến buổi tư vấn không?', 'Có, phụ huynh có thể tham dự buổi tư vấn. Với con dưới 18 tuổi, nhóm sẽ xác nhận có cần phụ huynh tham dự hay không.'],
      ['Tôi không giỏi tiếng Séc, có trao đổi bằng tiếng Việt được không?', 'Được. Anh chị có thể trao đổi với nhóm bằng tiếng Việt. Ngôn ngữ của từng hoạt động, nhóm sẽ thông báo cụ thể.'],
      ['Chương trình có đảm bảo con đỗ trường hoặc có việc làm không?', 'Không ai có thể đảm bảo điều đó. Chương trình giúp con chuẩn bị tốt hơn: hiểu rõ các lựa chọn, làm hồ sơ đúng, luyện kỹ năng thực tế và có kế hoạch rõ ràng.'],
      ['Chương trình có hỗ trợ con chọn trường không?', 'Có. Mentor cùng con trao đổi về sở thích, lựa chọn trường và ngành học, chuẩn bị cho bước tiếp theo.'],
      ['Hồ sơ, thi tuyển và tiếng Séc thì sao?', 'Hỗ trợ hồ sơ, chuẩn bị thi tuyển sinh, học kèm và tiếng Séc cần thiết cho việc học.'],
      ['Con đã học ở Việt Nam, bằng cấp có được công nhận không?', 'Có. Chúng tôi hỗ trợ cá nhân về công nhận văn bằng (nostrifikace), công nhận trình độ học ở nước ngoài và các khả năng đào tạo lại nghề. Trường hợp cụ thể, anh chị trao đổi với nhóm.'],
      ['Con muốn đi làm thì được hỗ trợ gì?', 'Hỗ trợ tìm việc và tìm hiểu hợp đồng, điều kiện làm việc và quyền lao động.'],
      ['Con muốn kinh doanh thì sao?', 'Con chưa cần có doanh nghiệp. Trước hết làm rõ ý tưởng và kế hoạch, học kiến thức cơ bản về kinh doanh, thuế và kế toán, cùng mentor và người làm kinh doanh thực tế. Thành lập doanh nghiệp là bước sau, khi con đã chắc chắn.'],
      ['Nếu con chưa biết mình muốn gì?', 'Mentor trao đổi với con về kinh nghiệm, sở thích và các lựa chọn. Đây không phải bài kiểm tra tính cách tự động.'],
      ['Hoạt động diễn ra ở đâu?', 'Hoạt động chủ yếu diễn ra trực tiếp tại Praha, ví dụ tại SAPA. Một số hoạt động có thể trực tuyến, triển khai dần theo nhu cầu học viên. Nhóm xác nhận địa điểm và giờ cụ thể.'],
      ['Làm sao biết lịch buổi đào tạo?', 'Các buổi đào tạo tổ chức theo nhu cầu. Mentor gợi ý hoạt động và thông báo lịch. Nếu bỏ lỡ, có thể trao đổi về thời gian khác. Không có một lịch cố định cho tất cả mọi người.'],
      ['Con có nhận giấy chứng nhận không?', 'Giấy chứng nhận dành cho học viên hoàn thành các khóa đào tạo của chương trình. Nếu con chỉ sử dụng tư vấn cá nhân, giấy chứng nhận không tự động được cấp. Nhóm sẽ xác nhận điều kiện.'],
      ['Sau khi đăng ký thì sao?', 'Nhóm sẽ liên hệ anh chị, kiểm tra điều kiện và hẹn buổi tư vấn đầu tiên với mentor.']
    ]
  }
};
