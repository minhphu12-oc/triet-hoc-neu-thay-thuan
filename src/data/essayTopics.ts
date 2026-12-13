import { EssayTopic } from '../types/study';

export const ESSAY_TOPICS: EssayTopic[] = [
  {
    id: 'essay-01',
    order: 1,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    lessonId: 'lesson-01',
    title: 'Vấn đề cơ bản của Triết học và sự phân chia các trường phái lớn',
    examFrequency: 'Trọng tâm',
    prompt:
      'Phân tích nội dung vấn đề cơ bản của triết học. Từ đó làm rõ cơ sở phân chia chủ nghĩa duy vật, chủ nghĩa duy tâm, khả tri luận, bất khả tri luận và rút ra ý nghĩa đối với việc xác lập thế giới quan khoa học của sinh viên hiện nay.',
    keyConcepts: [
      {
        term: 'Triết học',
        definition:
          'Hệ thống quan điểm lý luận chung nhất về thế giới và vị trí, khả năng của con người trong thế giới đó; là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy.',
      },
      {
        term: 'Vấn đề cơ bản của triết học (theo Ph.Ăngghen)',
        definition:
          'Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại (hay giữa ý thức và vật chất).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vì sao mối quan hệ giữa vật chất và ý thức là vấn đề cơ bản của mọi triết học?',
        points: [
          'Mọi hiện tượng trong vũ trụ suy cho cùng đều thuộc về hai lĩnh vực lớn nhất là vật chất (hiện thực khách quan) hoặc ý thức (đời sống tinh thần).',
          'Việc giải quyết mối quan hệ này là điểm xuất phát, là tiêu chuẩn khách quan để xác định lập trường thế giới quan của mọi triết gia và trường phái triết học.',
        ],
      },
      {
        heading: '2. Mặt thứ nhất (Bản thể luận): Giữa vật chất và ý thức cái nào có trước, cái nào quyết định cái nào?',
        points: [
          'Chủ nghĩa duy vật (nhất nguyên duy vật): Khẳng định vật chất có trước, sinh ra và quyết định ý thức. Trải qua 3 hình thức lịch sử: CNDV chất phác cổ đại, CNDV siêu hình TK XVII–XVIII và CNDV biện chứng do C.Mác, Ph.Ăngghen sáng lập, V.I. Lênin phát triển (hình thức cao nhất).',
          'Chủ nghĩa duy tâm (nhất nguyên duy tâm): Khẳng định ý thức, tinh thần là cái có trước và sản sinh ra giới tự nhiên. Gồm CNDT chủ quan (thừa nhận tính thứ nhất của cảm giác, ý thức cá nhân như Berkeley, Hume) và CNDT khách quan (thừa nhận thực thể tinh thần siêu nhiên tồn tại trước con người như Ý niệm của Plato, Ý niệm tuyệt đối của Hegel).',
          'Nhị nguyên luận (Descartes): Cho rằng vật chất và ý thức cùng tồn tại song song độc lập, không cái nào sinh ra cái nào, nhưng cuối cùng vẫn trượt vào chủ nghĩa duy tâm.',
        ],
      },
      {
        heading: '3. Mặt thứ hai (Nhận thức luận): Con người có khả năng nhận thức được thế giới hay không?',
        points: [
          'Khả tri luận (Thuyết có thể biết): Khẳng định về nguyên tắc con người hoàn toàn có thể nhận thức được bản chất, quy luật của sự vật hiện tượng.',
          'Bất khả tri luận (Thuyết không thể biết - Hume, Kant): Phủ nhận khả năng nhận thức bản chất khách quan ("vật tự nó"), cho rằng con người chỉ biết được hiện tượng bề ngoài.',
          'Hoài nghi luận: Nâng sự hoài nghi lên thành nguyên tắc đối với mọi tri thức đã đạt được.',
        ],
      },
    ],
    methodology: [
      'Kiên định lập trường thế giới quan duy vật biện chứng: giải thích mọi hiện tượng tự nhiên và xã hội từ chính những điều kiện vật chất khách quan, không cầu viện lực lượng siêu nhiên thần bí.',
      'Tin tưởng vào sức mạnh của nhận thức khoa học (khả tri luận), không ngừng học tập khám phá quy luật, chống thái độ bi quan bất khả tri hoặc mê tín dị đoan.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Trong hoạch định đường lối phát triển đất nước, Đảng và Nhà nước xuất phát từ điều kiện kinh tế - vật chất thực tế của Việt Nam (trình độ lực lượng sản xuất, nguồn lực tài chính, địa kinh tế) chứ không áp đặt mô hình duy ý chí.',
        'Đấu tranh bài trừ các hủ tục mê tín dị đoan, tâm lý ỷ lại vào "số mệnh", xây dựng lối sống văn minh dựa trên khoa học - công nghệ.',
      ],
      neuStudent: [
        'Sinh viên NEU khi phân tích biến động thị trường tài chính, chứng khoán hay khởi nghiệp phải dựa trên dữ liệu kinh tế vĩ mô, báo cáo tài chính và quy luật cung - cầu thay vì tâm lý đám đông hay may rủi.',
        'Rèn luyện tư duy phản biện khoa học trước các luồng tin giả, thuyết âm mưu trên mạng xã hội.',
      ],
    },
    scoringTips:
      'Phải khẳng định rõ "chỉ có MỘT vấn đề cơ bản gồm HAI mặt" (tránh viết "có hai vấn đề cơ bản" là mất điểm bản chất ngay từ mở bài).',
  },
  {
    id: 'essay-02',
    order: 2,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    lessonId: 'lesson-02',
    title: 'Bước ngoặt cách mạng của Triết học Mác và vai trò trong kỷ nguyên 4.0',
    examFrequency: 'Trọng tâm',
    prompt:
      'Làm rõ thực chất và ý nghĩa cuộc cách mạng trong triết học do C.Mác và Ph.Ăngghen thực hiện. Liên hệ vai trò thế giới quan, phương pháp luận của Triết học Mác - Lênin đối với sinh viên kinh tế trong bối cảnh Cách mạng công nghiệp lần thứ tư.',
    keyConcepts: [
      {
        term: 'Triết học Mác - Lênin',
        definition:
          'Hệ thống quan điểm duy vật biện chứng về cả tự nhiên, xã hội và tư duy — thế giới quan và phương pháp luận khoa học, cách mạng của giai cấp công nhân, nhân dân lao động và các lực lượng xã hội tiến bộ trong nhận thức và cải tạo thế giới.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Khắc phục sự tách rời giữa Chủ nghĩa duy vật và Phép biện chứng',
        points: [
          'Trước Mác, chủ nghĩa duy vật thường bị cầm tù trong phương pháp siêu hình (CNDV TK XVII-XVIII), còn phép biện chứng lại bị giam trong cái vỏ duy tâm thần bí (Hegel).',
          'C.Mác và Ph.Ăngghen đã cải tạo phê phán cả hai, xây dựng nên Chủ nghĩa duy vật biện chứng và Phép biện chứng duy vật thống nhất hữu cơ với nhau.',
        ],
      },
      {
        heading: '2. Sáng tạo ra Chủ nghĩa duy vật lịch sử — Phát kiến vĩ đại nhất',
        points: [
          'Các nhà duy vật trước Mác đều mắc hạn chế "duy vật nửa vời" (duy vật về tự nhiên nhưng duy tâm về xã hội).',
          'Mác và Ăngghen đã mở rộng chủ nghĩa duy vật biện chứng vào nghiên cứu lịch sử xã hội, chỉ ra sản xuất vật chất và phương thức sản xuất là cơ sở quyết định sự vận động của xã hội loài người.',
        ],
      },
      {
        heading: '3. Thống nhất Lý luận với Thực tiễn, Tính khoa học với Tính cách mạng & Đổi mới mối quan hệ với Khoa học cụ thể',
        points: [
          'Biến triết học từ công cụ chiêm nghiệm giải thích thế giới thành vũ khí tinh thần của giai cấp vô sản để CẢI TẠO thế giới (Luận cương 11 về Feuerbach).',
          'Chấm dứt tham vọng biến triết học thành "khoa học của mọi khoa học", xác lập quan hệ hợp tác biện chứng giữa triết học với khoa học tự nhiên và khoa học xã hội.',
        ],
      },
    ],
    methodology: [
      'Luôn gắn bó chặt chẽ giữa học tập lý luận với rèn luyện thực tiễn; quán triệt sự thống nhất giữa thế giới quan duy vật và phương pháp tư duy biện chứng.',
      'Chống cả hai khuynh hướng sai lầm: bệnh giáo điều (áp dụng rập khuôn câu chữ) và chủ nghĩa xét lại, phủ nhận giá trị khoa học của chủ nghĩa Mác - Lênin.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Đảng Cộng sản Việt Nam lấy chủ nghĩa Mác - Lênin, tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, vận dụng sáng tạo vào công cuộc Đổi mới từ 1986, đưa Việt Nam từ nước nghèo trở thành nền kinh tế năng động hội nhập sâu rộng.',
      ],
      neuStudent: [
        'Trong bối cảnh CMCN 4.0, Big Data và AI biến đổi từng ngày, kiến thức công cụ có thể nhanh lỗi thời nhưng phương pháp tư duy biện chứng (nhìn toàn diện, thấy xu hướng phát triển, phân tích mâu thuẫn cốt lõi) giúp sinh viên NEU thích ứng linh hoạt với mọi biến động nghề nghiệp.',
      ],
    },
    scoringTips:
      'Nhớ trích dẫn câu nói nổi tiếng của C.Mác trong Luận cương về Feuerbach (1845): "Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới."',
  },
  {
    id: 'essay-03',
    order: 3,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    lessonId: 'lesson-03',
    title: 'Định nghĩa Vật chất của V.I. Lênin và Ý nghĩa Phương pháp luận',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày hoàn cảnh ra đời, phân tích nội dung định nghĩa vật chất của V.I. Lênin và rút ra ý nghĩa phương pháp luận của định nghĩa đó đối với nhận thức khoa học và hoạt động thực tiễn.',
    keyConcepts: [
      {
        term: 'Định nghĩa vật chất của V.I. Lênin (1908)',
        definition:
          '"Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác."',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Hoàn cảnh ra đời & Phương pháp định nghĩa đặc biệt',
        points: [
          'Cuối TK XIX đầu XX, hàng loạt phát minh vật lý vi mô (tia X, phóng xạ, điện tử, khối lượng điện tử thay đổi theo vận tốc) bác bỏ quan niệm siêu hình coi nguyên tử và khối lượng là giới hạn tột cùng bất biến. Chủ nghĩa duy tâm lợi dụng hô hào "vật chất tiêu tan".',
          'Phương pháp định nghĩa đặc biệt: Vì vật chất là phạm trù rộng nhất không thể quy về khái niệm lớn hơn, Lênin định nghĩa bằng cách ĐEM ĐỐI LẬP vật chất với ý thức trên phương diện nhận thức luận.',
        ],
      },
      {
        heading: '2. Ba nội dung cốt lõi của định nghĩa',
        points: [
          'Thứ nhất, phân biệt "vật chất" với tư cách là PHẠM TRÙ TRIẾT HỌC (khái quát toàn bộ thế giới vật chất vô cùng, vô tận, không sinh không diệt) với các "vật thể" cụ thể hữu hạn do khoa học chuyên ngành nghiên cứu.',
          'Thứ hai, chỉ ra thuộc tính cơ bản nhất, phổ biến nhất của mọi dạng vật chất là TÍNH THỰC TẠI KHÁCH QUAN — tồn tại hiện thực bên ngoài ý thức và không lệ thuộc vào cảm giác con người (tiêu chuẩn duy nhất để phân biệt vật chất với ý thức!).',
          'Thứ ba, khẳng định vật chất khi tác động vào giác quan thì gây nên cảm giác; ý thức con người chỉ là sự "chép lại, chụp lại, phản ánh" thực tại khách quan → con người hoàn toàn có thể nhận thức được thế giới vật chất.',
        ],
      },
    ],
    methodology: [
      'Giải quyết triệt để và thống nhất cả hai mặt vấn đề cơ bản của triết học trên lập trường duy vật biện chứng.',
      'Khắc phục triệt để cuộc khủng hoảng vật lý học và hạn chế siêu hình của CNDV trước Mác; bác bỏ CNDT và thuyết bất khả tri.',
      'Cổ vũ các ngành khoa học tự nhiên tiếp tục đi sâu khám phá các cấu trúc vật chất mới (hạt cơ bản, trường lượng tử, vật chất tối...) mà không sợ "mất vật chất".',
      'Mở đường xây dựng CNDV lịch sử khi cho phép nhận diện các quan hệ vật chất xã hội (như tồn tại xã hội, quan hệ sản xuất) cũng mang tính thực tại khách quan.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Trong kinh tế số, những dạng tài sản không cầm nắm trực tiếp được như phổ tần số vô tuyến, dòng vốn điện tử, dữ liệu số, quan hệ cung - cầu thị trường vẫn tồn tại khách quan ngoài ý muốn cá nhân; chính sách quản lý vĩ mô phải tôn trọng tính khách quan của chúng.',
      ],
      neuStudent: [
        'Trong nghiên cứu kinh tế và kiểm toán, sinh viên NEU phải tôn trọng số liệu thực tế khách quan ("con số biết nói"), tuyệt đối không làm đẹp báo cáo hay suy diễn chủ quan bóp méo thực trạng doanh nghiệp.',
      ],
    },
    scoringTips:
      'Bắt buộc trích nguyên văn chính xác 100% câu định nghĩa của V.I. Lênin trong ngoặc kép và gạch chân 3 cụm từ khóa: "phạm trù triết học", "thực tại khách quan", "chép lại, chụp lại, phản ánh".',
  },
  {
    id: 'essay-04',
    order: 4,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    lessonId: 'lesson-04',
    title: 'Nguồn gốc, Bản chất của Ý thức & Vấn đề Trí tuệ Nhân tạo (AI) hiện nay',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích quan điểm của chủ nghĩa duy vật biện chứng về nguồn gốc và bản chất của ý thức. Từ đó hãy lý giải: Vì sao Trí tuệ nhân tạo (AI) hiện nay phát triển vượt bậc nhưng không thể đồng nhất và không thể thay thế hoàn toàn ý thức con người?',
    keyConcepts: [
      {
        term: 'Ý thức',
        definition:
          'Là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, năng động, sáng tạo hiện thực khách quan của bộ óc con người trên cơ sở thực tiễn lịch sử - xã hội.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Hai nguồn gốc thống nhất của Ý thức',
        points: [
          'Nguồn gốc tự nhiên (điều kiện cần): Gồm bộ óc con người sống có cấu trúc tinh vi (~14-15 tỷ tế bào thần kinh) và thế giới khách quan tác động lên bộ óc thông qua thuộc tính phản ánh (phát triển từ phản ánh vật lý - hóa học → sinh học → tâm lý động vật → ý thức).',
          'Nguồn gốc xã hội (điều kiện đủ, quyết định trực tiếp nhất): Gồm LAO ĐỘNG (hoạt động cải tạo tự nhiên buộc thế giới bộc lộ quy luật và hoàn thiện bộ óc, giác quan) và NGÔN NGỮ ("cái vỏ vật chất của tư duy", công cụ khái quát hóa và truyền tải tri thức xã hội).',
        ],
      },
      {
        heading: '2. Ba khía cạnh trong Bản chất của Ý thức',
        points: [
          'Ý thức là "hình ảnh chủ quan của thế giới khách quan": Nội dung do khách quan quy định nhưng hình thức mang đậm dấu ấn tâm lý, tri thức, nhu cầu của chủ thể.',
          'Ý thức là sự phản ánh tích cực, năng động, sáng tạo qua 3 bước: Trao đổi xử lý thông tin có chọn lọc → Mô hình hóa đối tượng trong tư duy (sáng tạo dự báo tương lai) → Hiện thực hóa tư tưởng qua hoạt động thực tiễn.',
          'Ý thức mang bản chất lịch sử - xã hội sâu sắc: gắn liền với các quan hệ xã hội và điều kiện lịch sử cụ thể.',
        ],
      },
      {
        heading: '3. Luận giải triết học về Trí tuệ Nhân tạo (AI) vs Ý thức con người',
        points: [
          'AI thực chất là một hệ thống kỹ thuật vật lý - thuật toán do con người sáng tạo và lập trình để mô phỏng một số thao tác xử lý thông tin logic của tư duy (có thể tính toán nhanh hơn, nhớ dữ liệu lớn hơn con người ở từng tác vụ hẹp).',
          'Tuy nhiên AI KHÔNG CÓ Ý THỨC theo nghĩa triết học vì: (1) AI không phải cơ thể sinh học có bộ óc người; (2) AI không trải qua quá trình lao động xã hội và không mang bản chất "tổng hòa các quan hệ xã hội"; (3) AI không có tự ý thức đích thực, không có rung cảm đạo đức, tình yêu thương, lương tâm và trách nhiệm xã hội; mọi mục đích hoạt động của AI suy cho cùng đều do con người đặt ra.',
        ],
      },
    ],
    methodology: [
      'Khắc phục cả quan điểm duy tâm (thần thánh hóa ý thức) lẫn duy vật tầm thường (đồng nhất ý thức với vật chất hoặc đánh đồng máy móc với bộ óc con người).',
      'Phát huy năng lực tư duy sáng tạo, bồi dưỡng tri thức khoa học và phẩm chất nhân văn của con người.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam đẩy mạnh Chiến lược quốc gia về nghiên cứu, phát triển và ứng dụng AI để tăng năng suất lao động, nhưng luôn đặt con người ở vị trí trung tâm làm chủ công nghệ và xây dựng khung đạo đức, pháp lý quản trị AI.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động sử dụng ChatGPT, Copilot, công cụ phân tích dữ liệu AI như "trợ lý tăng tốc" nhưng tuyệt đối không phụ thuộc ỷ lại làm thui chột tư duy độc lập; tập trung rèn luyện những năng lực AI không thể thay thế: tư duy phản biện, trí tuệ cảm xúc (EQ), đạo đức nghề nghiệp và sáng tạo chiến lược.',
      ],
    },
    scoringTips:
      'Câu hỏi liên hệ AI là đề tủ cực kỳ ưa thích của các giảng viên NEU những kỳ gần đây! Nhớ chốt rõ luận điểm: "AI là công cụ vật chất mô phỏng thao tác tư duy, không có nguồn gốc và bản chất lịch sử - xã hội của ý thức".',
  },
  {
    id: 'essay-05',
    order: 5,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    lessonId: 'lesson-04',
    title: 'Mối quan hệ biện chứng giữa Vật chất và Ý thức & Nguyên tắc Khách quan',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích mối quan hệ biện chứng giữa vật chất và ý thức theo triết học Mác - Lênin. Từ đó rút ra ý nghĩa phương pháp luận và vận dụng vào công cuộc đổi mới kinh tế ở Việt Nam cũng như quá trình học tập của sinh viên.',
    keyConcepts: [
      {
        term: 'Vật chất',
        definition: 'Thực tại khách quan tồn tại bên ngoài, độc lập và không lệ thuộc vào ý thức con người.',
      },
      {
        term: 'Ý thức',
        definition: 'Hình ảnh chủ quan của thế giới khách quan, sự phản ánh năng động, sáng tạo hiện thực khách quan vào bộ óc người.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vai trò quyết định của Vật chất đối với Ý thức (4 khía cạnh)',
        points: [
          'Vật chất quyết định NGUỒN GỐC của ý thức: bộ óc người là dạng vật chất có tổ chức cao; lao động và ngôn ngữ cũng bắt nguồn từ hoạt động vật chất.',
          'Vật chất quyết định NỘI DUNG của ý thức: thế giới khách quan như thế nào thì ý thức phản ánh về cơ bản như thế ấy.',
          'Vật chất quyết định BẢN CHẤT của ý thức: chính thực tiễn vật chất cải tạo thế giới là cơ sở cho tính năng động, sáng tạo của ý thức.',
          'Vật chất quyết định SỰ VẬN ĐỘNG, BIẾN ĐỔI của ý thức: khi điều kiện vật chất, đời sống kinh tế thay đổi thì sớm hay muộn tư duy, quan niệm của con người cũng biến đổi theo.',
        ],
      },
      {
        heading: '2. Tính độc lập tương đối và sự tác động trở lại của Ý thức đối với Vật chất',
        points: [
          'Ý thức một khi ra đời có đời sống riêng, quy luật vận động riêng, có thể biến đổi chậm hơn hoặc dự báo vượt trước hiện thực.',
          'Ý thức tác động trở lại vật chất BẮT BUỘC phải thông qua hoạt động thực tiễn vật chất của con người ("Vũ khí của sự phê phán không thể thay thế sự phê phán của vũ khí, lực lượng vật chất chỉ có thể bị đánh đổ bằng lực lượng vật chất").',
          'Sự tác động diễn ra theo 2 chiều hướng: Nếu phản ánh đúng quy luật khách quan → định hướng đúng, nhân lên sức mạnh vật chất thúc đẩy xã hội phát triển; nếu phản ánh sai lệch, duy ý chí → dẫn tới hành động sai lầm, kìm hãm và gây tổn thất cho thực tiễn.',
        ],
      },
    ],
    methodology: [
      'Quán triệt nguyên tắc: Tôn trọng tính khách quan KẾT HỢP chặt chẽ với phát huy tính năng động chủ quan.',
      'Tôn trọng khách quan: Mọi nhận thức và hành động phải xuất phát từ thực tế khách quan, hành động theo quy luật khách quan; kiên quyết chống bệnh chủ quan duy ý chí.',
      'Phát huy tính năng động chủ quan: Coi trọng vai trò của tri thức khoa học, giáo dục tư tưởng, rèn luyện ý chí nghị lực; chống thái độ thụ động, ỷ lại, bảo thủ trì trệ.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Trước năm 1986, do mắc bệnh chủ quan duy ý chí (muốn xóa bỏ ngay kinh tế tư nhân, áp đặt cơ chế kế hoạch hóa tập trung bao cấp bất chấp trình độ LLSX còn thấp kém) nên nền kinh tế rơi vào khủng hoảng.',
        'Từ Đại hội VI (1986), Đảng ta thực hiện đường lối Đổi mới: nhìn thẳng vào sự thật, tôn trọng quy luật khách quan của kinh tế thị trường, phát triển nền kinh tế nhiều thành phần đồng thời nâng cao năng lực quản trị nhà nước và chất lượng nguồn nhân lực.',
      ],
      neuStudent: [
        'Xuất phát từ khách quan: Đánh giá trung thực năng lực hiện tại, nền tảng tiếng Anh, điều kiện tài chính gia đình và nhu cầu thực tế của thị trường lao động để đặt mục tiêu GPA, chứng chỉ nghề nghiệp (CFA, ACCA, IELTS) sát thực.',
        'Phát huy nhân tố chủ quan: Không đổ lỗi cho hoàn cảnh xuất phát điểm thấp; chủ động lập kế hoạch kỷ luật, tận dụng học liệu số và rèn luyện kỹ năng thực chiến để bứt phá.',
      ],
    },
    scoringTips:
      'Khi phân tích vai trò quyết định của vật chất phải nêu đủ đúng 4 ý (Nguồn gốc - Nội dung - Bản chất - Sự biến đổi) và khi nói ý thức tác động trở lại phải nhấn mạnh cụm từ "thông qua hoạt động thực tiễn của con người".',
  },
  {
    id: 'essay-06',
    order: 6,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    lessonId: 'lesson-05',
    title: 'Nguyên lý về Mối liên hệ phổ biến, Quan điểm Toàn diện & Lịch sử - cụ thể',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày nội dung nguyên lý về mối liên hệ phổ biến của phép biện chứng duy vật. Rút ra các nguyên tắc phương pháp luận (quan điểm toàn diện và quan điểm lịch sử - cụ thể) và vận dụng vào việc phát triển kinh tế bền vững ở Việt Nam hiện nay.',
    keyConcepts: [
      {
        term: 'Mối liên hệ',
        definition:
          'Phạm trù triết học chỉ các mối ràng buộc tương hỗ, quy định và ảnh hưởng lẫn nhau giữa các yếu tố, bộ phận trong một đối tượng hoặc giữa các đối tượng với nhau.',
      },
      {
        term: 'Mối liên hệ phổ biến',
        definition:
          'Chỉ tính phổ biến của các mối liên hệ, đồng thời chỉ những mối liên hệ tồn tại ở mọi sự vật, hiện tượng trong cả tự nhiên, xã hội và tư duy (như liên hệ cái riêng - cái chung, nhân - quả, lượng - chất...).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Cơ sở và Ba tính chất của Mối liên hệ phổ biến',
        points: [
          'Cơ sở khách quan của mối liên hệ phổ biến là TÍNH THỐNG NHẤT VẬT CHẤT của thế giới.',
          'Tính khách quan: Mối liên hệ là cái vốn có của bản thân sự vật, tồn tại độc lập không phụ thuộc ý muốn con người; con người chỉ có thể nhận thức và vận dụng chứ không tự bịa đặt ra được.',
          'Tính phổ biến: Không có bất kỳ sự vật, hiện tượng nào tồn tại cô lập tuyệt đối; mọi không gian và mọi giai đoạn phát triển đều chứa đựng vô vàn mối liên hệ.',
          'Tính đa dạng, phong phú: Trong những điều kiện khác nhau, mối liên hệ biểu hiện khác nhau (bên trong - bên ngoài, cơ bản - không cơ bản, chủ yếu - thứ yếu, trực tiếp - gián tiếp) và có thể chuyển hóa vị trí cho nhau.',
        ],
      },
    ],
    methodology: [
      'Quan điểm toàn diện: Khi nhận thức và giải quyết vấn đề phải xem xét tất cả các mặt, các mối liên hệ trung gian gián tiếp; đồng thời PHẢI phân loại đánh giá đúng vị trí từng mối liên hệ để rút ra mặt bản chất, khâu trọng tâm chủ yếu. Kiên quyết chống bệnh phiến diện một chiều, chủ nghĩa chiết trung (cào bằng dàn trải) và thuật ngụy biện (đánh tráo thứ yếu thành chủ yếu).',
      'Quan điểm lịch sử - cụ thể: Phải đặt sự vật trong đúng không gian, thời gian và điều kiện hoàn cảnh lịch sử cụ thể đã sinh ra và chi phối nó ("chân lý luôn là cụ thể").',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Phát triển bền vững ở Việt Nam quán triệt quan điểm toàn diện: gắn kết chặt chẽ giữa tăng trưởng kinh tế (trọng tâm) với tiến bộ, công bằng xã hội và bảo vệ môi trường sinh thái — tuyệt đối không đánh đổi môi trường lấy tăng trưởng kinh tế đơn thuần.',
        'Trong hội nhập quốc tế: kết hợp hài hòa giữa nội lực dân tộc (quyết định) với ngoại lực FDI, công nghệ quốc tế (quan trọng); điều hành chính sách tiền tệ - tài khóa linh hoạt theo từng bối cảnh cụ thể (giai đoạn phục hồi sau dịch khác giai đoạn kiểm soát lạm phát).',
      ],
      neuStudent: [
        'Sinh viên NEU phát triển toàn diện có trọng tâm: kết hợp kiến thức chuyên môn kinh tế, ngoại ngữ, công nghệ số và kỹ năng giao tiếp, sức khỏe; biết xác định đúng ưu tiên trọng tâm trong từng năm học (năm 1-2 xây nền tảng & ngoại ngữ, năm 3-4 đi sâu chuyên ngành & thực tập doanh nghiệp).',
      ],
    },
    scoringTips:
      'Thầy Thuân rất hay hỏi phân biệt "Toàn diện biện chứng" với "Chủ nghĩa chiết trung" và "Thuật ngụy biện" — đưa 2 khái niệm này vào phần phương pháp luận sẽ ghi điểm tuyệt đối!',
  },
  {
    id: 'essay-07',
    order: 7,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    lessonId: 'lesson-05',
    title: 'Nguyên lý về Sự phát triển và Quan điểm Phát triển',
    examFrequency: 'Trọng tâm',
    prompt:
      'Phân tích nội dung nguyên lý về sự phát triển trong phép biện chứng duy vật. Từ đó rút ra quan điểm phát triển và liên hệ với quá trình học tập, rèn luyện bản thân và khởi nghiệp của sinh viên hiện nay.',
    keyConcepts: [
      {
        term: 'Phát triển',
        definition:
          'Phạm trù triết học dùng để chỉ quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Phân biệt Phát triển với Vận động nói chung & Quan điểm siêu hình',
        points: [
          'Vận động là mọi biến đổi nói chung (đi lên, thụt lùi, tuần hoàn), còn phát triển chỉ khái quát xu hướng vận động ĐI LÊN, cái mới tiến bộ ra đời thay thế cái cũ.',
          'Quan điểm siêu hình phủ nhận sự phát triển về chất hoặc chỉ coi phát triển là sự tăng giảm đơn thuần về lượng theo vòng khép kín. Quan điểm biện chứng khẳng định phát triển là sự thống nhất giữa thay đổi về lượng dẫn tới nhảy vọt về chất theo đường xoáy ốc.',
        ],
      },
      {
        heading: '2. Bốn tính chất cơ bản của Sự phát triển',
        points: [
          'Tính khách quan: Nguồn gốc của sự phát triển nằm ở việc giải quyết mâu thuẫn bên trong bản thân sự vật, không phụ thuộc ý muốn chủ quan hay lực lượng siêu nhiên.',
          'Tính phổ biến: Diễn ra ở mọi lĩnh vực tự nhiên (tiến hóa giới sinh vật), xã hội (thay thế các hình thái KT-XH cao hơn) và tư duy (nhận thức ngày càng sâu sắc).',
          'Tính kế thừa: Cái mới ra đời từ lòng cái cũ, lọc bỏ mặt tiêu cực lỗi thời và giữ lại, cải tạo những hạt nhân tích cực của cái cũ.',
          'Tính đa dạng, phong phú: Mỗi lĩnh vực, mỗi sự vật trong điều kiện khác nhau có hình thức, tốc độ phát triển quanh co phức tạp khác nhau.',
        ],
      },
    ],
    methodology: [
      'Khi xem xét sự vật phải đặt nó trong khuynh hướng vận động biến đổi đi lên, không chỉ thấy hiện tại mà phải dự báo xu hướng tương lai.',
      'Phát triển không phải con đường thẳng tắp mà quanh co, phức tạp, có thể có bước lùi tạm thời → phải bình tĩnh, kiên trì, lạc quan khoa học trước khó khăn.',
      'Chủ động phát hiện, trân trọng và tạo điều kiện cho cái mới tiến bộ thắng lợi; kiên quyết khắc phục tư tưởng bảo thủ, trì trệ, định kiến cố chấp.',
      'Biết kế thừa có chọn lọc những giá trị truyền thống tốt đẹp, tránh phủ định sạch trơn.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Quá trình chuyển đổi xanh, kinh tế tuần hoàn và chuyển đổi số tại Việt Nam ban đầu gặp nhiều rào cản chi phí và hạ tầng, nhưng là xu thế phát triển tất yếu nên Nhà nước kiên trì ban hành cơ chế khuyến khích, hỗ trợ doanh nghiệp đổi mới công nghệ.',
      ],
      neuStudent: [
        'Trong học tập và khởi nghiệp, sinh viên NEU không nản lòng trước một vài lần thất bại ở cuộc thi học thuật, phỏng vấn thực tập hay dự án startup đầu tay — xem đó là khúc quanh tất yếu của đường xoáy ốc để rút kinh nghiệm nâng cấp năng lực.',
        'Đánh giá bạn bè và bản thân theo tinh thần cầu thị mở, xóa bỏ định kiến "mình dốt Toán / kém tiếng Anh bẩm sinh" (tư duy cố định siêu hình) để chuyển sang tư duy phát triển (Growth Mindset).',
      ],
    },
    scoringTips:
      'Đừng quên nêu đủ 4 tính chất của sự phát triển (Khách quan - Phổ biến - Kế thừa - Đa dạng), trong đó TÍNH KẾ THỪA là điểm nhấn phân biệt rõ nhất với 3 tính chất của mối liên hệ phổ biến.',
  },
  {
    id: 'essay-08',
    order: 8,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-06',
    title: 'Biện chứng giữa Cái riêng, Cái chung và Cái đơn nhất',
    examFrequency: 'Trọng tâm',
    prompt:
      'Phân tích mối quan hệ biện chứng giữa cái riêng, cái chung và cái đơn nhất. Rút ra ý nghĩa phương pháp luận và vận dụng vào việc tiếp thu kinh nghiệm quản trị quốc tế vào điều kiện đặc thù của doanh nghiệp Việt Nam.',
    keyConcepts: [
      {
        term: 'Cái riêng',
        definition: 'Phạm trù triết học dùng để chỉ một sự vật, một hiện tượng, một quá trình nhất định.',
      },
      {
        term: 'Cái chung',
        definition:
          'Phạm trù triết học dùng để chỉ những mặt, những thuộc tính không những có ở một sự vật, hiện tượng nào đó, mà còn lặp lại trong nhiều sự vật, hiện tượng (nhiều cái riêng) khác nữa.',
      },
      {
        term: 'Cái đơn nhất',
        definition:
          'Phạm trù triết học dùng để chỉ các mặt, các đặc điểm chỉ vốn có ở một sự vật, hiện tượng (một cái riêng) nào đó mà không lặp lại ở sự vật, hiện tượng nào khác.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Mối quan hệ biện chứng giữa Cái riêng, Cái chung và Cái đơn nhất',
        points: [
          'Cả cái riêng, cái chung và cái đơn nhất đều tồn tại khách quan. Cái chung CHỈ tồn tại trong cái riêng, thông qua cái riêng mà biểu hiện sự tồn tại của mình (không có cái chung thuần túy trơ trọi bên ngoài cái riêng).',
          'Cái riêng chỉ tồn tại trong mối liên hệ đưa tới cái chung (không có cái riêng nào tách biệt tuyệt đối với các cái riêng khác).',
          'Cái riêng là cái TOÀN BỘ nên phong phú, đa dạng hơn cái chung (Cái riêng = Cái chung + Cái đơn nhất). Ngược lại, cái chung là cái BỘ PHẬN nhưng sâu sắc, bản chất hơn cái riêng vì phản ánh tính quy luật ổn định.',
          'Trong những điều kiện nhất định, CÁI ĐƠN NHẤT và CÁI CHUNG có thể chuyển hóa lẫn nhau: cái đơn nhất biến thành cái chung gắn với sự ra đời và lan tỏa của cái mới tiến bộ; cái chung biến thành cái đơn nhất gắn với quá trình cái cũ lỗi thời dần bị đào thải.',
        ],
      },
    ],
    methodology: [
      'Muốn phát hiện ra cái chung (quy luật, nguyên lý) phải xuất phát từ việc khảo sát, tổng kết nhiều cái riêng cụ thể, không được suy diễn chủ quan.',
      'Khi vận dụng cái chung vào từng trường hợp cụ thể phải CÁ BIỆT HÓA cho phù hợp với cái đơn nhất của từng cái riêng; tránh bệnh giáo điều rập khuôn (tuyệt đối hóa cái chung) hoặc bệnh cục bộ địa phương, kinh nghiệm hẹp hòi (tuyệt đối hóa cái riêng).',
      'Chủ động tạo điều kiện nhân rộng những sáng kiến, mô hình thí điểm mới tích cực (biến cái đơn nhất tốt thành cái chung) và thu hẹp dần cái cũ lạc hậu (biến cái chung lỗi thời thành cái đơn nhất rồi xóa bỏ).',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Doanh nghiệp Việt Nam khi học hỏi các mô hình quản trị hiện đại thế giới như Lean, Agile, OKRs, ESG (Cái chung của quản trị hiện đại) không thể sao chép máy móc nguyên bản từ Mỹ hay Nhật Bản, mà phải điều chỉnh linh hoạt theo quy mô vốn, văn hóa doanh nghiệp và hành vi tiêu dùng đặc thù tại Việt Nam (Cái đơn nhất trong từng doanh nghiệp - Cái riêng).',
        'Nhà nước thường áp dụng cơ chế Sandbox (thử nghiệm có kiểm soát đối với Fintech, cơ chế đặc thù tại TP.HCM, Đà Nẵng...) — tức là thử nghiệm ở Cái đơn nhất, nếu thành công mới tổng kết nhân rộng thành chính sách phổ biến (Cái chung).',
      ],
      neuStudent: [
        'Học hỏi phương pháp ôn thi đạt A+ của các anh chị khóa trước (như Pomodoro, Active Recall - Cái chung) nhưng phải tinh chỉnh phù hợp với nhịp sinh học, thế mạnh tư duy cá nhân của chính mình (Cái đơn nhất).',
      ],
    },
    scoringTips:
      'Cẩn thận tuyệt đối: Chỉ có "Cái đơn nhất và Cái chung chuyển hóa cho nhau", tuyệt đối KHÔNG viết "Cái riêng và Cái chung chuyển hóa cho nhau"!',
  },
  {
    id: 'essay-09',
    order: 9,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-06',
    title: 'Cặp phạm trù Nguyên nhân – Kết quả và Khả năng – Hiện thực',
    examFrequency: 'Vận dụng cao',
    prompt:
      'Phân tích mối quan hệ biện chứng giữa Nguyên nhân và Kết quả, Khả năng và Hiện thực. Rút ra ý nghĩa phương pháp luận trong phân tích kinh tế và nắm bắt cơ hội nghề nghiệp thời chuyển đổi số của sinh viên NEU.',
    keyConcepts: [
      {
        term: 'Nguyên nhân & Kết quả',
        definition:
          'Nguyên nhân là sự tác động lẫn nhau giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây ra những biến đổi nhất định. Kết quả là những biến đổi xuất hiện do sự tác động đó.',
      },
      {
        term: 'Khả năng & Hiện thực',
        definition:
          'Hiện thực là những gì hiện có, đang tồn tại thực sự. Khả năng là cái hiện chưa có, chưa tới nhưng sẽ có, sẽ tới khi có các điều kiện tương ứng.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Mối quan hệ biện chứng giữa Nguyên nhân và Kết quả',
        points: [
          'Mối liên hệ nhân quả có tính khách quan, phổ biến và tất yếu. Nguyên nhân sinh ra kết quả nên luôn có trước kết quả (cần phân biệt nguyên nhân với nguyên cớ và điều kiện).',
          'Tính phức tạp của nhân quả: Một nguyên nhân có thể sinh ra nhiều kết quả (cùng chiều hoặc ngược chiều) và một kết quả có thể do nhiều nguyên nhân hợp thành (nguyên nhân bên trong/bên ngoài, chủ yếu/thứ yếu).',
          'Kết quả sau khi ra đời tác động ngược lại nguyên nhân và nguyên nhân - kết quả chuyển hóa vị trí cho nhau trong chuỗi vô tận.',
        ],
      },
      {
        heading: '2. Mối quan hệ biện chứng giữa Khả năng và Hiện thực',
        points: [
          'Khả năng và hiện thực thống nhất, chuyển hóa không ngừng: hiện thực hôm nay chứa đựng nhiều khả năng cho ngày mai (khả năng gần/xa, tất nhiên/ngẫu nhiên, tốt/xấu).',
          'Trong giới tự nhiên, khả năng chuyển thành hiện thực chủ yếu tự phát; còn trong đời sống XÃ HỘI, sự chuyển hóa này đòi hỏi bắt buộc phải có hoạt động thực tiễn tự giác, tích cực của CON NGƯỜI (nhân tố chủ quan).',
        ],
      },
    ],
    methodology: [
      'Muốn nhận thức và loại bỏ một hiện tượng tiêu cực phải tìm đúng nguyên nhân bên trong, chủ yếu đã sinh ra nó; đồng thời tận dụng kết quả tốt để quay lại thúc đẩy nguyên nhân tích cực.',
      'Trong hoạch định kế hoạch phải dựa chắc trên HIỆN THỰC chứ không ảo tưởng dựa trên khả năng; đồng thời phải dự báo toàn diện các khả năng để chủ động chuẩn bị điều kiện biến khả năng tốt thành hiện thực và ngăn chặn khả năng xấu.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Khi phân tích lạm phát hay suy giảm xuất khẩu, nhà quản lý kinh tế phải bóc tách đúng nguyên nhân bên trong (năng suất, chi phí logistics) và nguyên nhân bên ngoài (đứt gãy chuỗi cung ứng toàn cầu) để có liều thuốc chính sách trúng đích.',
        'Việt Nam có KHẢ NĂNG lớn trở thành trung tâm bán dẫn và kinh tế số khu vực, nhưng muốn biến thành HIỆN THỰC phải chủ động tạo điều kiện ngay từ bây giờ: đào tạo 50.000 kỹ sư bán dẫn, hoàn thiện thể chế và hạ tầng năng lượng sạch.',
      ],
      neuStudent: [
        'Tấm bằng NEU danh giá mới tạo ra KHẢ NĂNG có việc làm thu nhập cao; muốn biến thành HIỆN THỰC, sinh viên phải chủ động tích lũy điều kiện cần và đủ: kỹ năng phân tích dữ liệu, ngoại ngữ lưu loát và trải nghiệm thực tập thực tế (nguyên nhân trực tiếp tạo ra kết quả trúng tuyển).',
      ],
    },
    scoringTips:
      'Nhớ nhấn mạnh sự khác biệt giữa Nguyên nhân (sinh ra kết quả) với Điều kiện (chất xúc tác) và Nguyên cớ (cái cớ giả tạo che giấu nguyên nhân thật).',
  },
  {
    id: 'essay-10',
    order: 10,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-07',
    title: 'Quy luật Lượng – Chất và Bài học Chống Tả khuynh, Hữu khuynh',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích nội dung quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến những sự thay đổi về chất và ngược lại. Rút ra ý nghĩa phương pháp luận và liên hệ việc khắc phục bệnh "tả khuynh", "hữu khuynh" trong học tập đại học của sinh viên.',
    keyConcepts: [
      {
        term: 'Chất',
        definition:
          'Khái niệm dùng để chỉ tính quy định khách quan vốn có của sự vật, hiện tượng; là sự thống nhất hữu cơ của các thuộc tính, yếu tố tạo nên sự vật làm cho sự vật là nó mà không phải sự vật khác.',
      },
      {
        term: 'Lượng',
        definition:
          'Khái niệm dùng để chỉ tính quy định vốn có của sự vật về mặt quy mô, số lượng các yếu tố, trình độ, tốc độ và nhịp điệu vận động phát triển.',
      },
      {
        term: 'Độ • Điểm nút • Bước nhảy',
        definition:
          'Độ là khoảng giới hạn mà sự thay đổi về lượng chưa làm thay đổi căn bản về chất. Điểm nút là điểm giới hạn mà tại đó sự tích lũy về lượng đạt mức phá vỡ Độ. Bước nhảy là giai đoạn chuyển hóa căn bản về chất của sự vật.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vị trí của quy luật & Quá trình từ thay đổi về Lượng dẫn đến thay đổi về Chất',
        points: [
          'Quy luật Lượng - Chất chỉ ra CÁCH THỨC (phương thức) chung nhất của mọi quá trình vận động và phát triển.',
          'Sự vật nào cũng là sự thống nhất giữa mặt chất (tương đối ổn định) và mặt lượng (thường xuyên biến đổi). Sự biến đổi bắt đầu từ tích lũy dần dần về lượng trong khuôn khổ của Độ.',
          'Khi lượng tích lũy chạm Điểm nút, mâu thuẫn giữa lượng mới và chất cũ đòi hỏi thực hiện Bước nhảy (có nhiều hình thức: toàn bộ/cục bộ, tức thời/dần dần) làm sự vật cũ mất đi, sự vật với chất mới ra đời.',
        ],
      },
      {
        heading: '2. Chiều ngược lại: Chất mới ra đời tác động trở lại Lượng mới',
        points: [
          'Khi chất mới hình thành, nó quy định một Độ mới và tạo điều kiện cho sự biến đổi của lượng mới với quy mô rộng lớn hơn, trình độ cao hơn và nhịp điệu nhanh mạnh hơn trước.',
        ],
      },
    ],
    methodology: [
      'Trong nhận thức và thực tiễn phải biết từng bước TÍCH LŨY VỀ LƯỢNG để làm biến đổi về chất; không được nôn nóng đốt cháy giai đoạn.',
      'Khắc phục triệt để hai căn bệnh đối lập: (1) Bệnh TẢ KHUYNH (chủ quan, nóng vội, muốn thực hiện bước nhảy khi chưa tích lũy đủ lượng); (2) Bệnh HỮU KHUYNH (bảo thủ, trì trệ, rụt rè không dám thực hiện bước nhảy khi lượng đã tích lũy đủ đến điểm nút).',
      'Vận dụng linh hoạt các hình thức bước nhảy phù hợp với tính chất của từng sự vật và điều kiện lịch sử - cụ thể.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Công cuộc CNH, HĐH và phát triển doanh nghiệp Việt Nam đòi hỏi quá trình tích lũy bền bỉ về vốn, công nghệ, quản trị và nhân lực (Lượng) để nâng cấp vị thế từ gia công giá rẻ sang làm chủ chuỗi giá trị công nghệ cao (Bước nhảy về Chất).',
      ],
      neuStudent: [
        'Chống bệnh Tả khuynh trong học tập: Khắc phục thói quen cả kỳ lười biếng rồi thức trắng 1-2 đêm học tủ trước ngày thi hoặc mong làm giàu cấp tốc qua đầu cơ rủi ro khi chưa có kiến thức tài chính.',
        'Chống bệnh Hữu khuynh: Khi đã tích lũy đủ kiến thức chuyên môn, tiếng Anh và kỹ năng (đến Điểm nút), sinh viên NEU phải mạnh dạn nộp hồ sơ Big4, tập đoàn đa quốc gia hoặc dự thi nghiên cứu khoa học (thực hiện Bước nhảy) thay vì tự ti chần chừ bỏ lỡ cơ hội.',
      ],
    },
    scoringTips:
      'Đừng quên viết chiều ngược lại ("Chất mới tác động trở lại Lượng mới về quy mô, trình độ, nhịp điệu") — rất nhiều bài thi bị trừ mất 0.5–1 điểm vì chỉ phân tích chiều từ Lượng sang Chất!',
  },
  {
    id: 'essay-11',
    order: 11,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-07',
    title: 'Quy luật Thống nhất và Đấu tranh của các Mặt đối lập (Hạt nhân PBCDV)',
    examFrequency: 'Rất hay thi',
    prompt:
      'Vì sao V.I. Lênin khẳng định quy luật thống nhất và đấu tranh của các mặt đối lập là "hạt nhân" của phép biện chứng duy vật? Phân tích nội dung quy luật và rút ra bài học trong quản lý kinh tế và phát triển bản thân.',
    keyConcepts: [
      {
        term: 'Mặt đối lập & Mâu thuẫn biện chứng',
        definition:
          'Mặt đối lập là những mặt, thuộc tính, khuynh hướng vận động trái ngược nhau nhưng đồng thời là điều kiện, tiền đề tồn tại của nhau. Mâu thuẫn biện chứng là sự liên hệ thống nhất, đấu tranh và chuyển hóa giữa các mặt đối lập.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vì sao quy luật Mâu thuẫn là "Hạt nhân" của phép biện chứng duy vật?',
        points: [
          'Vì quy luật này chỉ ra NGUỒN GỐC và ĐỘNG LỰC bên trong của mọi sự tự thân vận động, phát triển; đồng thời là chìa khóa giải thích bản chất của các quy luật và cặp phạm trù khác (như bước nhảy Lượng - Chất hay sự tự phủ định).',
        ],
      },
      {
        heading: '2. Thống nhất và Đấu tranh của các mặt đối lập',
        points: [
          'Sự thống nhất của các mặt đối lập: Các mặt đối lập nương tựa, làm tiền đề cho nhau tồn tại, có sự đồng nhất và tác động ngang nhau tạm thời. Sự thống nhất có tính TƯƠNG ĐỐI, tạm thời.',
          'Sự đấu tranh của các mặt đối lập: Sự tác động qua lại theo hướng bài trừ, phủ định lẫn nhau từ khác biệt → đối lập → xung đột gay gắt → chuyển hóa giải quyết mâu thuẫn làm sự vật cũ mất đi, sự vật mới ra đời. Sự đấu tranh có tính TUYỆT ĐỐI.',
          'Phân loại mâu thuẫn: Bên trong - Bên ngoài; Cơ bản - Không cơ bản; Chủ yếu - Thứ yếu; Đối kháng - Không đối kháng.',
        ],
      },
    ],
    methodology: [
      'Thừa nhận tính khách quan của mâu thuẫn; muốn tìm nguồn gốc phát triển phải tìm mâu thuẫn ngay bên trong bản thân sự vật chứ không đổ tại ngoại cảnh.',
      'Phân tích cụ thể từng loại mâu thuẫn (xác định đúng mâu thuẫn cơ bản, mâu thuẫn chủ yếu) để có phương pháp giải quyết phù hợp.',
      'Phải giải quyết mâu thuẫn bằng con đường ĐẤU TRANH giữa các mặt đối lập theo quy luật khách quan; kiên quyết chống thái độ né tránh, che giấu hoặc điều hòa mâu thuẫn vô nguyên tắc.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Trong nền kinh tế thị trường định hướng XHCN luôn tồn tại các mặt đối lập thống nhất và cạnh tranh nhau: Cung và Cầu, Cạnh tranh và Hợp tác, Tăng trưởng kinh tế và Công bằng xã hội. Cạnh tranh lành mạnh (đấu tranh giữa các doanh nghiệp) chính là động lực buộc doanh nghiệp đổi mới công nghệ, hạ giá thành, nâng cao chất lượng phục vụ người tiêu dùng.',
      ],
      neuStudent: [
        'Quá trình trưởng thành của sinh viên chính là quá trình liên tục phát hiện và giải quyết mâu thuẫn nội tại giữa "yêu cầu ngày càng cao của thị trường lao động toàn cầu" với "trình độ tri thức, kỹ năng còn hạn chế của bản thân" thông qua học tập tự giác mỗi ngày (không né tránh khuyết điểm của mình).',
      ],
    },
    scoringTips:
      'Phải phân biệt rõ "Mâu thuẫn biện chứng" (khách quan, nguồn gốc phát triển) với "Mâu thuẫn logic hình thức" (tiền hậu bất nhất trong tư duy sai lầm cần loại bỏ).',
  },
  {
    id: 'essay-12',
    order: 12,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-08',
    title: 'Vai trò của Thực tiễn đối với Nhận thức & Nguyên tắc Thống nhất Lý luận – Thực tiễn',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích phạm trù Thực tiễn và vai trò của thực tiễn đối với nhận thức. Từ đó rút ra nguyên tắc thống nhất giữa lý luận và thực tiễn và liên hệ việc khắc phục bệnh giáo điều, bệnh kinh nghiệm trong học tập ngành kinh tế.',
    keyConcepts: [
      {
        term: 'Thực tiễn',
        definition:
          'Toàn bộ những hoạt động vật chất - cảm tính, có tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội phục vụ nhân loại tiến bộ.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Đặc trưng & Ba hình thức cơ bản của Thực tiễn',
        points: [
          'Ba đặc trưng: (1) Là hoạt động vật chất - cảm tính (khác hoạt động tư duy tinh thần); (2) Mang tính lịch sử - xã hội; (3) Là hoạt động có mục đích tự giác cải tạo thế giới.',
          'Ba hình thức cơ bản: (1) Hoạt động sản xuất vật chất (hình thức nguyên thủy, cơ bản và QUYẾT ĐỊNH NHẤT); (2) Hoạt động chính trị - xã hội (hình thức CAO NHẤT nhằm biến đổi các quan hệ xã hội); (3) Hoạt động thực nghiệm khoa học (hình thức đặc biệt ngày càng quan trọng trong kỷ nguyên KHCN).',
        ],
      },
      {
        heading: '2. Bốn vai trò của Thực tiễn đối với Nhận thức',
        points: [
          'Thực tiễn là CƠ SỞ của nhận thức: Thông qua tác động cải tạo thế giới, con người buộc sự vật bộc lộ thuộc tính, quy luật để giác quan tiếp nhận, đồng thời thực tiễn chế tạo công cụ nối dài giác quan (kính hiển vi, viễn vọng, máy tính).',
          'Thực tiễn là ĐỘNG LỰC của nhận thức: Thực tiễn liên tục đặt ra những nhu cầu, bài toán cấp bách buộc các ngành khoa học phải ra đời và giải đáp.',
          'Thực tiễn là MỤC ĐÍCH của nhận thức: Nhận thức không phải để tự chiêm ngưỡng mà để quay về chỉ đạo hoạt động thực tiễn cải tạo đời sống con người.',
          'Thực tiễn là TIÊU CHUẨN DUY NHẤT để kiểm tra chân lý: Chỉ có đem tri thức áp dụng vào thực tiễn mới kiểm chứng được nó đúng hay sai. Tiêu chuẩn thực tiễn vừa có tính tuyệt đối vừa có tính tương đối.',
        ],
      },
    ],
    methodology: [
      'Quán triệt nguyên tắc THỐNG NHẤT GIỮA LÝ LUẬN VÀ THỰC TIỄN: Nhận thức phải xuất phát từ thực tiễn, dựa trên cơ sở thực tiễn, coi trọng công tác tổng kết thực tiễn để bổ sung phát triển lý luận.',
      'Khắc phục hai căn bệnh: Bệnh GIÁO ĐIỀU (tách rời lý luận khỏi thực tiễn, áp dụng sách vở máy móc) và Bệnh KINH NGHIỆM (tuyệt đối hóa kinh nghiệm vụn vặt, coi nhẹ lý luận khoa học).',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Mô hình "Khoán 10" trong nông nghiệp hay đường lối Kinh tế thị trường định hướng XHCN ở Việt Nam đều được Đảng đúc kết từ chính thực tiễn sáng tạo sôi động của nhân dân và doanh nghiệp, sau đó khái quát thành lý luận soi đường cho pháp luật kinh tế.',
      ],
      neuStudent: [
        'Sinh viên NEU thực hiện phương châm "Học đi đôi với hành": kết hợp học mô hình kinh tế lượng, nguyên lý marketing trên giảng đường với phân tích Case Study doanh nghiệp thật, tham gia CLB chuyên môn, giải cuộc thi Business Case và đi thực tập sớm để kiểm chứng lý thuyết.',
      ],
    },
    scoringTips:
      'Bốn từ khóa vàng phải viết thành 4 luận điểm tách bạch rõ ràng: Thực tiễn là CƠ SỞ – ĐỘNG LỰC – MỤC ĐÍCH – TIÊU CHUẨN CHÂN LÝ của nhận thức.',
  },
  {
    id: 'essay-13',
    order: 13,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-09',
    title: 'Quy luật QHSX phù hợp với trình độ phát triển của LLSX & Kinh tế thị trường định hướng XHCN',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích nội dung quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất. Từ đó luận giải vì sao Việt Nam chủ trương phát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa nhiều thành phần và đẩy mạnh công nghiệp hóa, hiện đại hóa?',
    keyConcepts: [
      {
        term: 'Lực lượng sản xuất (LLSX)',
        definition:
          'Sự kết hợp giữa Người lao động (nhân tố hàng đầu, quyết định nhất) với Tư liệu sản xuất (trong đó Công cụ lao động là yếu tố động nhất, cách mạng nhất; ngày nay Khoa học trở thành LLSX trực tiếp).',
      },
      {
        term: 'Quan hệ sản xuất (QHSX)',
        definition:
          'Tổng hợp các quan hệ kinh tế - vật chất giữa người với người trong quá trình sản xuất, gồm 3 mặt: Quan hệ sở hữu đối với TLSX (quyết định), Quan hệ tổ chức quản lý và Quan hệ phân phối sản phẩm.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vai trò quyết định của Lực lượng sản xuất đối với Quan hệ sản xuất',
        points: [
          'LLSX là nội dung vật chất - kỹ thuật luôn vận động biến đổi; QHSX là hình thức xã hội tương đối ổn định hơn.',
          'Trình độ của LLSX như thế nào thì quyết định tính chất và hình thức của QHSX tương ứng như thế ấy. Khi LLSX phát triển lên trình độ mới mâu thuẫn gay gắt với QHSX cũ lỗi thời, tất yếu đòi hỏi xóa bỏ QHSX cũ, thiết lập QHSX mới tiến bộ hơn.',
        ],
      },
      {
        heading: '2. Sự tác động trở lại của Quan hệ sản xuất đối với Lực lượng sản xuất',
        points: [
          'Nếu QHSX PHÙ HỢP với trình độ phát triển của LLSX (tạo sự kết hợp tối ưu giữa người lao động với TLSX, phân phối công bằng tạo động lực) thì sẽ thúc đẩy LLSX phát triển mạnh mẽ.',
          'Nếu QHSX KHÔNG PHÙ HỢP — dù là quá lạc hậu lỗi thời HAY do chủ quan duy ý chí đẩy "vượt trước" một cách giả tạo so với trình độ thực tế của LLSX — thì đều kìm hãm, thậm chí phá hoại LLSX.',
        ],
      },
    ],
    methodology: [
      'Muốn phát triển kinh tế trước hết phải tập trung đầu tư phát triển Lực lượng sản xuất (con người, giáo dục đào tạo, khoa học - công nghệ và công cụ hiện đại).',
      'Cải tạo và hoàn thiện QHSX phải căn cứ khách quan vào trình độ thực tế của LLSX, tuyệt đối chống chủ quan duy ý chí áp đặt QHSX một cách nóng vội.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Về phát triển LLSX: Đảng xác định đẩy mạnh CNH, HĐH gắn với kinh tế tri thức, chuyển đổi số và đột phá đào tạo nguồn nhân lực chất lượng cao, coi khoa học - công nghệ và đổi mới sáng tạo là quốc sách hàng đầu.',
        'Về hoàn thiện QHSX: Vì LLSX ở Việt Nam hiện đang tồn tại ở NHIỀU TRÌNH ĐỘ KHÁC NHAU (từ thủ công, cơ khí đến tự động hóa công nghệ cao), nên tất yếu khách quan phải thiết lập QHSX đa dạng với nhiều hình thức sở hữu, nhiều thành phần kinh tế (kinh tế nhà nước giữ vai trò chủ đạo, kinh tế tư nhân là một động lực quan trọng của nền kinh tế) và nhiều hình thức phân phối.',
      ],
      neuStudent: [
        'Sinh viên NEU chính là nguồn "Người lao động chất lượng cao" tương lai của LLSX quốc gia — cần trang bị năng lực làm chủ công nghệ số, ngoại ngữ và quản trị hiện đại để trực tiếp nâng cao năng suất lao động Việt Nam.',
      ],
    },
    scoringTips:
      'Luận điểm ăn điểm tuyệt đối khi giải thích kinh tế nhiều thành phần ở Việt Nam: "Do trình độ LLSX của nước ta còn không đồng đều, đa tầng nấc → nên QHSX bắt buộc phải đa dạng hóa hình thức sở hữu và thành phần kinh tế mới là PHÙ HỢP quy luật!"',
  },
  {
    id: 'essay-14',
    order: 14,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-10',
    title: 'Biện chứng giữa Cơ sở Hạ tầng và Kiến trúc Thượng tầng & Đổi mới Kinh tế – Chính trị',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng. Vận dụng quy luật này để lý giải chủ trương của Đảng ta: "Kết hợp chặt chẽ ngay từ đầu đổi mới kinh tế với đổi mới chính trị, lấy đổi mới kinh tế làm trọng tâm, đồng thời từng bước đổi mới chính trị".',
    keyConcepts: [
      {
        term: 'Cơ sở hạ tầng (CSHT)',
        definition:
          'Toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó (gồm QHSX thống trị, QHSX tàn dư và QHSX mầm mống).',
      },
      {
        term: 'Kiến trúc thượng tầng (KTTT)',
        definition:
          'Toàn bộ những quan điểm, tư tưởng xã hội (chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, triết học...) với những thiết chế xã hội tương ứng (nhà nước, đảng phái, giáo hội, đoàn thể...) được hình thành trên một CSHT nhất định.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vai trò quyết định của Cơ sở hạ tầng đối với Kiến trúc thượng tầng',
        points: [
          'CSHT sinh ra KTTT: Quan hệ kinh tế như thế nào thì tất yếu sản sinh ra hệ thống chính trị, pháp luật và tư tưởng tương ứng như thế ấy; giai cấp nào thống trị về kinh tế thì cũng thống trị về chính trị.',
          'Khi CSHT biến đổi căn bản thì sớm hay muộn KTTT cũng phải biến đổi theo để thích ứng.',
        ],
      },
      {
        heading: '2. Tính độc lập tương đối và sự tác động trở lại của Kiến trúc thượng tầng đối với Cơ sở hạ tầng',
        points: [
          'Chức năng xã hội của KTTT là củng cố, bảo vệ và phát triển CSHT đã sinh ra nó. Trong KTTT, NHÀ NƯỚC là thiết chế có quyền lực mạnh nhất, tác động trực tiếp và to lớn nhất tới kinh tế.',
          'Sự tác động diễn ra theo 2 chiều: Nếu KTTT (đường lối chính trị, luật pháp, cơ chế quản lý) phù hợp với các quy luật kinh tế khách quan → thúc đẩy kinh tế phát triển; nếu lỗi thời, quan liêu, trái quy luật kinh tế → kìm hãm và gây rối loạn kinh tế.',
        ],
      },
    ],
    methodology: [
      'Giải quyết đúng đắn mối quan hệ biện chứng giữa Kinh tế và Chính trị: không tuyệt đối hóa kinh tế một cách tự phát (coi nhẹ vai trò quản lý của Nhà nước), cũng không tuyệt đối hóa chính trị một cách duy ý chí bất chấp quy luật kinh tế.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Vì sao lấy ĐỔI MỚI KINH TẾ LÀM TRỌNG TÂM? Vì kinh tế (CSHT) giữ vai trò quyết định, giải phóng sức sản xuất và nâng cao đời sống vật chất của nhân dân là nền tảng tiên quyết để ổn định và phát triển chế độ.',
        'Vì sao phải ĐỔI MỚI CHÍNH TRỊ TỪNG BƯỚC THẬN TRỌNG, VỮNG CHẮC? Vì KTTT tác động cực mạnh tới toàn xã hội; nếu nóng vội gây mất ổn định chính trị thì bản thân nền kinh tế cũng sụp đổ (bài học xương máu từ cải tổ ở Liên Xô). Việt Nam tập trung xây dựng Nhà nước pháp quyền XHCN kiến tạo, tinh gọn bộ máy, cải cách thể chế pháp luật kinh tế minh bạch để mở đường cho CSHT phát triển.',
      ],
      neuStudent: [
        'Sinh viên các ngành Kinh tế, Luật, Quản lý công tại NEU hiểu rõ sự gắn kết không thể tách rời giữa thị trường kinh tế và khung khổ pháp luật nhà nước: doanh nghiệp chỉ phát triển bền vững khi thượng tôn pháp luật và nắm vững chính sách vĩ mô.',
      ],
    },
    scoringTips:
      'Mở bài nhớ ghi rõ một câu đinh để chứng tỏ không dính bẫy: "Cơ sở hạ tầng trong triết học Mác - Lênin là cơ cấu kinh tế gồm các quan hệ sản xuất, hoàn toàn khác với kết cấu hạ tầng kỹ thuật giao thông điện nước."',
  },
  {
    id: 'essay-15',
    order: 15,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-10',
    title: 'Học thuyết Hình thái Kinh tế – Xã hội & Con đường Bỏ qua Chế độ TBCN ở Việt Nam',
    examFrequency: 'Rất hay thi',
    prompt:
      'Tại sao C.Mác khẳng định: "Sự phát triển của những hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên"? Vận dụng học thuyết này để luận chứng tính tất yếu và thực chất con đường quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa ở Việt Nam.',
    keyConcepts: [
      {
        term: 'Hình thái kinh tế - xã hội',
        definition:
          'Phạm trù cơ bản của chủ nghĩa duy vật lịch sử dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với một kiểu QHSX đặc trưng cho xã hội đó, phù hợp với một trình độ nhất định của LLSX và một KTTT tương ứng được xây dựng trên QHSX ấy.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Cấu trúc 3 yếu tố & Vì sao sự phát triển các Hình thái KT-XH là một quá trình lịch sử - tự nhiên?',
        points: [
          'Mỗi hình thái KT-XH gồm 3 yếu tố cơ bản phổ biến: LLSX (nền tảng vật chất - kỹ thuật), QHSX (cơ sở hạ tầng kinh tế) và KTTT (đời sống chính trị - tinh thần).',
          'Sự vận động thay thế các hình thái KT-XH từ thấp đến cao diễn ra theo các quy luật khách quan nội tại (quy luật LLSX - QHSX, quy luật CSHT - KTTT, đấu tranh giai cấp) giống như một quá trình tự nhiên, không phụ thuộc ý muốn chủ quan của cá nhân nào.',
          'Tiến trình lịch sử - tự nhiên bao hàm sự thống nhất giữa tính phổ biến và tính đặc thù: xét trên phạm vi toàn nhân loại là sự phát triển tuần tự qua 5 hình thái KT-XH, nhưng ở từng quốc gia cụ thể, do tác động của điều kiện lịch sử và giao lưu thời đại, có thể phát triển BỎ QUA một hoặc vài hình thái KT-XH đã lỗi thời để tiến lên hình thái cao hơn.',
        ],
      },
      {
        heading: '2. Cơ sở lý luận & Thực chất con đường Quá độ bỏ qua chế độ TBCN ở Việt Nam',
        points: [
          'Tính tất yếu khách quan: Phù hợp với xu thế thời đại quá độ từ CNTB lên CNXH trên phạm vi thế giới, phù hợp với truyền thống lịch sử và nguyện vọng giải phóng triệt để của nhân dân Việt Nam dưới sự lãnh đạo của Đảng Cộng sản.',
          'Thực chất của "bỏ qua chế độ TBCN" (theo Văn kiện Đại hội IX của Đảng): (1) Bỏ qua việc xác lập vị trí thống trị của QHSX và KTTT tư bản chủ nghĩa; (2) NHƯNG tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chế độ TBCN, đặc biệt về khoa học và công nghệ, quản lý kinh tế thị trường hiện đại để phát triển nhanh LLSX, xây dựng nền kinh tế hiện đại.',
        ],
      },
    ],
    methodology: [
      'Khi phân tích mọi hiện tượng xã hội phải xuất phát từ phương thức sản xuất vật chất và hệ thống các quy luật khách quan của hình thái KT-XH.',
      'Kết hợp nhuần nhuyễn tính quy luật phổ biến của nhân loại với điều kiện lịch sử đặc thù của dân tộc; tránh giáo điều máy móc hoặc phủ nhận sạch trơn thành tựu văn minh nhân loại.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam chủ động thu hút FDI chất lượng cao, hội nhập sâu các hiệp định thương mại tự do thế hệ mới (CPTPP, EVFTA), học hỏi mô hình quản trị hiện đại và công nghệ tiên tiến từ các nước phát triển trong khi vẫn giữ vững định hướng XHCN, an sinh xã hội và vai trò lãnh đạo của Đảng.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động tiếp thu tinh hoa tri thức kinh tế học, tài chính, quản trị quốc tế bằng ngoại ngữ, đồng thời nắm vững đặc thù thể chế và thực tiễn kinh tế Việt Nam để phụng sự phát triển đất nước.',
      ],
    },
    scoringTips:
      'Hai ý sống còn khi chấm câu này: (1) Quá trình lịch sử - tự nhiên bao gồm cả "phát triển tuần tự" lẫn "phát triển bỏ qua có điều kiện"; (2) Bỏ qua TBCN là bỏ qua sự thống trị của QHSX & KTTT TBCN nhưng PHẢI kế thừa thành tựu KHCN!',
  },
  {
    id: 'essay-16',
    order: 16,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-12',
    title: 'Tính độc lập tương đối của Ý thức Xã hội & Phát huy Nhân tố Con người Việt Nam',
    examFrequency: 'Trọng tâm',
    prompt:
      'Phân tích tính độc lập tương đối của ý thức xã hội đối với tồn tại xã hội và quan điểm triết học Mác - Lênin về bản chất con người. Liên hệ vấn đề xây dựng văn hóa và phát huy nguồn lực con người Việt Nam trong giai đoạn hiện nay.',
    keyConcepts: [
      {
        term: 'Tồn tại xã hội & Ý thức xã hội',
        definition:
          'Tồn tại xã hội là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội (PTSX vật chất quyết định nhất, tự nhiên - địa lý, dân số). Ý thức xã hội là mặt tinh thần của đời sống xã hội nảy sinh từ tồn tại xã hội và phản ánh tồn tại xã hội.',
      },
      {
        term: 'Bản chất con người (C.Mác)',
        definition:
          '"Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội." Con người là một thực thể thống nhất giữa mặt sinh học và mặt xã hội.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Năm biểu hiện Tính độc lập tương đối của Ý thức xã hội',
        points: [
          '(1) Ý thức xã hội THƯỜNG lạc hậu hơn tồn tại xã hội (do TTXH biến đổi nhanh, do sức ỳ tập quán thói quen và do lực lượng bảo thủ níu giữ).',
          '(2) Ý thức xã hội CÓ THỂ vượt trước tồn tại xã hội (đối với các tư tưởng khoa học, tiên tiến phản ánh đúng quy luật khách quan).',
          '(3) Ý thức xã hội có TÍNH KẾ THỪA trong sự phát triển lịch sử.',
          '(4) Sự tác động qua lại lẫn nhau giữa các hình thái ý thức xã hội (chính trị, pháp quyền, đạo đức, khoa học, nghệ thuật, tôn giáo, triết học).',
          '(5) Ý thức xã hội TÁC ĐỘNG TRỞ LẠI tồn tại xã hội (biểu hiện quan trọng nhất: tư tưởng tiến bộ thúc đẩy, tư tưởng lạc hậu cản trở sự phát triển xã hội).',
        ],
      },
      {
        heading: '2. Quan điểm duy vật lịch sử về Con người & Quần chúng nhân dân',
        points: [
          'Con người là thực thể sinh học - xã hội; bản chất con người hình thành và biến đổi thông qua hoạt động thực tiễn và tổng hòa các quan hệ xã hội lịch sử cụ thể.',
          'Con người vừa là sản phẩm của lịch sử vừa là chủ thể sáng tạo ra lịch sử; quần chúng nhân dân là lực lượng quyết định mọi cuộc biến đổi xã hội.',
        ],
      },
    ],
    methodology: [
      'Muốn cải tạo ý thức xã hội cũ và xây dựng con người mới trước hết phải cải tạo tồn tại xã hội, nâng cao đời sống vật chất và lành mạnh hóa các quan hệ xã hội.',
      'Đồng thời phải chủ động kế thừa tinh hoa văn hóa dân tộc - nhân loại, phổ biến tư tưởng khoa học tiên tiến và kiên trì đấu tranh xóa bỏ các tập tục lạc hậu.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Đảng ta xác định: Văn hóa là nền tảng tinh thần của xã hội, vừa là mục tiêu vừa là động lực nội sinh phát triển bền vững; Con người vừa là trung tâm, chủ thể, nguồn lực chủ yếu và là mục tiêu của sự phát triển.',
        'Xây dựng hệ giá trị văn hóa và chuẩn mực con người Việt Nam thời kỳ mới gắn với cải cách giáo dục, trọng dụng nhân tài, nâng cao phúc lợi xã hội và khơi dậy khát vọng phát triển đất nước phồn vinh, hạnh phúc.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động hoàn thiện nhân cách toàn diện: tiếp thu văn hóa kinh doanh văn minh, liêm chính học thuật, tinh thần hội nhập quốc tế gắn với giữ gìn bản sắc văn hóa dân tộc; tích cực mở rộng các mối quan hệ xã hội lành mạnh để bồi đắp bản thân.',
      ],
    },
    scoringTips:
      'Nhớ liệt kê đủ đúng tên 5 biểu hiện tính độc lập tương đối của Ý thức xã hội và trích nguyên văn câu Luận cương 6 về Feuerbach của C.Mác về bản chất con người!',
  },
  {
    id: 'essay-17',
    order: 17,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    lessonId: 'lesson-01',
    title: 'Các hình thức lịch sử của Chủ nghĩa Duy vật — Vì sao CNDV Biện chứng là hình thức cao nhất?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Chủ nghĩa duy vật trong lịch sử triết học đã phát triển qua những hình thức cơ bản nào? Hình thức nào là hình thức phát triển cao nhất? Phân tích lý do vì sao.',
    keyConcepts: [
      {
        term: 'Chủ nghĩa duy vật',
        definition:
          'Trường phái triết học giải quyết mặt thứ nhất vấn đề cơ bản của triết học theo hướng khẳng định vật chất có trước, sản sinh và quyết định ý thức.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Ba hình thức lịch sử cơ bản của Chủ nghĩa duy vật',
        points: [
          'Chủ nghĩa duy vật chất phác (thời cổ đại): Xuất phát từ chính bản thân giới tự nhiên để giải thích thế giới (nước, lửa, không khí, ngũ hành, nguyên tử...), đúng về căn bản nhưng còn ngây thơ, trực quan, cảm tính và thiếu cơ sở khoa học thực nghiệm.',
          'Chủ nghĩa duy vật siêu hình (thế kỷ XVII – XVIII): Chịu ảnh hưởng mạnh của cơ học cổ điển Newton; đóng góp lớn trong chống tôn giáo thần học nhưng nhìn thế giới như một cỗ máy cơ giới cô lập, tĩnh tại, đồng nhất vật chất với khối lượng và mắc hạn chế "duy vật nửa vời" (duy vật về tự nhiên nhưng duy tâm khi giải thích xã hội).',
          'Chủ nghĩa duy vật biện chứng (từ giữa thế kỷ XIX): Do C.Mác và Ph.Ăngghen sáng lập, V.I. Lênin bảo vệ và phát triển trên nền tảng thành tựu khoa học hiện đại và thực tiễn cách mạng vô sản.',
        ],
      },
      {
        heading: '2. Vì sao Chủ nghĩa duy vật biện chứng là hình thức phát triển cao nhất?',
        points: [
          'Thứ nhất, khắc phục triệt để hạn chế trực quan ngây thơ của CNDV cổ đại và hạn chế máy móc, cô lập của CNDV siêu hình bằng việc thống nhất hữu cơ giữa chủ nghĩa duy vật với phép biện chứng.',
          'Thứ hai, khắc phục hạn chế "duy vật nửa vời" khi sáng tạo ra Chủ nghĩa duy vật lịch sử — giải thích triệt để cả tự nhiên lẫn xã hội trên lập trường duy vật.',
          'Thứ ba, gắn chặt lý luận khoa học với hoạt động thực tiễn cách mạng: không chỉ giải thích thế giới mà còn là công cụ cải tạo thế giới.',
        ],
      },
    ],
    methodology: [
      'Xây dựng thế giới quan duy vật biện chứng gắn liền với thành tựu khoa học hiện đại; chống cả chủ nghĩa duy tâm lẫn lối tư duy siêu hình máy móc, bảo thủ.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Vận dụng tư duy duy vật biện chứng giúp Việt Nam hoạch định chính sách kinh tế năng động, tôn trọng quy luật khách quan nhưng luôn điều chỉnh linh hoạt theo biến động chuỗi cung ứng toàn cầu.',
      ],
      neuStudent: [
        'Sinh viên NEU tránh lối học thuộc lòng máy móc kiểu siêu hình; luôn gắn kiến thức kinh tế với biến đổi thực tế của thị trường và công nghệ.',
      ],
    },
    scoringTips:
      'Câu tủ mở đầu trong đề cương ôn tập của TS. Nguyễn Văn Thuân! Phải nêu đủ tên 3 hình thức và chốt đúng 3 luận điểm giải thích vì sao CNDV biện chứng cao nhất.',
  },
  {
    id: 'essay-18',
    order: 18,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-07',
    title: 'Có phải mọi mâu thuẫn đều là động lực phát triển? & Thay đổi lượng có dẫn ngay đến đổi chất?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích hai câu hỏi cốt lõi thường gặp trong đề thi thầy Nguyễn Văn Thuân: (1) Có phải mọi mâu thuẫn đều là nguồn gốc, động lực của sự phát triển không? Vì sao? (2) Sự thay đổi về lượng có dẫn ngay lập tức đến sự thay đổi về chất không? Vì sao?',
    keyConcepts: [
      {
        term: 'Mâu thuẫn biện chứng vs Mâu thuẫn logic hình thức',
        definition:
          'Mâu thuẫn biện chứng là sự thống nhất và đấu tranh khách quan giữa các mặt đối lập vốn có bên trong sự vật. Mâu thuẫn logic hình thức là sự tiền hậu bất nhất, tự mâu thuẫn sai lầm trong suy luận tư duy chủ quan.',
      },
      {
        term: 'Độ & Điểm nút',
        definition:
          'Độ là khoảng giới hạn mà ở đó lượng thay đổi chưa làm thay đổi căn bản về chất; chỉ khi tích lũy lượng vượt qua Điểm nút và thực hiện Bước nhảy thì chất mới thay đổi.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Có phải MỌI mâu thuẫn đều là nguồn gốc, động lực của sự phát triển không?',
        points: [
          'Khẳng định: KHÔNG! Chỉ có MÂU THUẪN BIỆN CHỨNG (tồn tại khách quan trong sự vật và được giải quyết đúng quy luật thông qua đấu tranh giữa các mặt đối lập) mới là nguồn gốc, động lực của sự vận động và phát triển.',
          'Ngược lại, mâu thuẫn logic hình thức (suy nghĩ rối loạn, nói trước đá sau) hoặc những mâu thuẫn xung đột vụn vặt mang tính phá hoại, không được giải quyết đúng cách không những không thúc đẩy mà còn kìm hãm, kéo lùi sự phát triển.',
        ],
      },
      {
        heading: '2. Sự thay đổi về lượng có dẫn NGAY đến sự thay đổi về chất không?',
        points: [
          'Khẳng định: KHÔNG! Bởi vì sự vật luôn tồn tại trong một khoảng giới hạn gọi là ĐỘ — chừng nào sự tăng/giảm về lượng vẫn nằm trong giới hạn Độ thì sự vật vẫn giữ nguyên chất cũ của nó.',
          'Chỉ khi sự tích lũy về lượng đạt tới ĐIỂM NÚT và thực hiện thành công BƯỚC NHẢY thì sự thay đổi căn bản về chất mới diễn ra (VD: Nước tăng nhiệt độ từ 1°C đến 99°C vẫn ở trạng thái lỏng — chưa đổi chất; chỉ khi chạm điểm nút 100°C ở áp suất chuẩn mới chuyển sang thể khí).',
        ],
      },
    ],
    methodology: [
      'Trong tư duy phải loại bỏ mâu thuẫn logic hình thức, đồng thời nhạy bén phát hiện và giải quyết đúng mâu thuẫn biện chứng bên trong sự vật.',
      'Trong học tập và công việc phải kiên trì tích lũy đủ về lượng, tránh nóng vội đốt cháy giai đoạn (tả khuynh) hoặc chần chừ không dám bước nhảy khi đã tới điểm nút (hữu khuynh).',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Cạnh tranh lành mạnh giữa các doanh nghiệp trên thị trường (mâu thuẫn biện chứng được điều tiết bằng pháp luật) thúc đẩy đổi mới công nghệ; còn tranh chấp nội bộ tiêu cực hay chính sách chồng chéo mâu thuẫn nhau lại làm trì trệ sản xuất.',
      ],
      neuStudent: [
        'Học ngoại ngữ hay ôn thi Triết học không thể chỉ học 1-2 buổi đã giỏi ngay (chưa vượt Độ); phải kiên trì tích lũy từ vựng, làm đề đều đặn đến Điểm nút mới bứt phá đạt điểm A+.',
      ],
    },
    scoringTips:
      'Đây là 2 câu hỏi xoáy kinh điển trong tài liệu ôn tập thầy Thuân (trang 4–6): mở đầu mỗi ý BẮT BUỘC khẳng định dứt khoát "KHÔNG" rồi mới giải thích lý do triết học!',
  },
  {
    id: 'essay-19',
    order: 19,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-08',
    title: 'Hai giai đoạn của Quá trình Nhận thức (Cảm tính & Lý tính) và Mối quan hệ biện chứng',
    examFrequency: 'Trọng tâm',
    prompt:
      'Trình bày hai giai đoạn cơ bản của quá trình nhận thức theo lý luận nhận thức duy vật biện chứng (Nhận thức cảm tính và Nhận thức lý tính). Phân tích mối quan hệ biện chứng giữa chúng và ý nghĩa khắc phục chủ nghĩa duy cảm, chủ nghĩa duy lý.',
    keyConcepts: [
      {
        term: 'Nhận thức cảm tính (Trực quan sinh động)',
        definition:
          'Giai đoạn đầu tiên của nhận thức, phản ánh trực tiếp các thuộc tính bề ngoài của sự vật thông qua giác quan với 3 hình thức: Cảm giác → Tri giác → Biểu tượng.',
      },
      {
        term: 'Nhận thức lý tính (Tư duy trừu tượng)',
        definition:
          'Giai đoạn nhận thức gián tiếp, khái quát bản chất và quy luật bên trong của sự vật thông qua 3 hình thức: Khái niệm → Phán đoán → Suy lý.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Đặc điểm và ưu - nhược điểm của từng giai đoạn',
        points: [
          'Nhận thức cảm tính: Phong phú, sinh động, gắn trực tiếp với thực tiễn qua giác quan; nhưng hạn chế là chỉ dừng ở vẻ bề ngoài, chưa phân biệt được bản chất với hiện tượng hay giả tượng.',
          'Nhận thức lý tính: Sâu sắc, vạch ra được bản chất, mối liên hệ tất yếu bên trong sự vật; nhưng hạn chế là có nguy cơ xa rời hiện thực nếu không được kiểm nghiệm lại bằng thực tiễn.',
        ],
      },
      {
        heading: '2. Mối quan hệ biện chứng giữa Cảm tính, Lý tính và Thực tiễn',
        points: [
          'Nhận thức cảm tính là cơ sở, nguồn cung cấp tài liệu trực tiếp không thể thiếu cho nhận thức lý tính; không có cảm tính thì tư duy trừu tượng trở nên trống rỗng.',
          'Nhận thức lý tính định hướng, soi sáng và nâng tầm nhận thức cảm tính, giúp quan sát tinh tường và chính xác hơn.',
          'Cả hai giai đoạn đều bắt nguồn từ Thực tiễn và cuối cùng phải quay trở về Thực tiễn để kiểm nghiệm chân lý, mở ra chu trình nhận thức mới cao hơn.',
        ],
      },
    ],
    methodology: [
      'Phải kết hợp hài hòa giữa khảo sát thực tế cảm tính với phân tích khái quát lý luận; kiên quyết chống Chủ nghĩa duy cảm (tuyệt đối hóa cảm giác, coi nhẹ lý luận) và Chủ nghĩa duy lý (tuyệt đối hóa suy diễn trừu tượng xa rời thực tế).',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Hoạch định chính sách kinh tế vĩ mô phải kết hợp cả khảo sát thực địa đời sống người dân, doanh nghiệp (tài liệu cảm tính) lẫn phân tích mô hình kinh tế lượng, quy luật vĩ mô (nhận thức lý tính) rồi kiểm chứng qua hiệu quả thực thi.',
      ],
      neuStudent: [
        'Khi làm nghiên cứu khoa học sinh viên (NCKH) tại NEU, cần vừa thu thập bộ dữ liệu khảo sát sơ cấp trung thực vừa áp dụng đúng khung lý thuyết và mô hình định lượng để rút ra kết luận khoa học.',
      ],
    },
    scoringTips:
      'Nhớ trình bày đúng thứ tự 3 hình thức của mỗi giai đoạn: Cảm giác → Tri giác → Biểu tượng (Cảm tính) và Khái niệm → Phán đoán → Suy lý (Lý tính); không bao giờ xếp nhầm Biểu tượng sang Lý tính!',
  },
  {
    id: 'essay-20',
    order: 20,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-08',
    title: 'Chân lý là gì? Bốn tính chất của Chân lý & Sự chuyển hóa giữa Chân lý và Sai lầm',
    examFrequency: 'Rất hay thi',
    prompt:
      'Chân lý là gì? Phân tích các tính chất cơ bản của chân lý theo triết học Mác - Lênin. Từ đó lý giải câu hỏi: Chân lý và sai lầm có thể chuyển hóa cho nhau được không? Vì sao?',
    keyConcepts: [
      {
        term: 'Chân lý',
        definition:
          'Là tri thức phù hợp với hiện thực khách quan mà nó phản ánh và đã được thực tiễn kiểm nghiệm chứng minh là đúng.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Bốn tính chất cơ bản của Chân lý',
        points: [
          'Tính khách quan: Nội dung của chân lý phản ánh hiện thực khách quan, không phụ thuộc vào ý muốn chủ quan hay lợi ích cá nhân của con người.',
          'Tính tương đối và Tính tuyệt đối: Chân lý tương đối là tri thức phản ánh đúng nhưng chưa hoàn toàn đầy đủ trong giới hạn lịch sử nhất định; Chân lý tuyệt đối là tri thức phản ánh đầy đủ, toàn diện hiện thực (là tổng số vô hạn các chân lý tương đối).',
          'Tính cụ thể: Mọi chân lý đều gắn với những điều kiện không gian, thời gian và mối liên hệ xác định ("Không có chân lý trừu tượng, chân lý luôn luôn là cụ thể").',
        ],
      },
      {
        heading: '2. Chân lý và Sai lầm có thể chuyển hóa cho nhau không? Vì sao?',
        points: [
          'Khẳng định: CÓ! Trong những điều kiện nhất định, chân lý và sai lầm có thể chuyển hóa cho nhau — điều này bắt nguồn trực tiếp từ TÍNH CỤ THỂ và TÍNH TƯƠNG ĐỐI của chân lý.',
          'Chân lý chuyển hóa thành sai lầm: Khi đem một chân lý đúng trong điều kiện, phạm vi giới hạn này áp dụng máy móc vượt ra ngoài giới hạn, không gian và thời gian của nó (VD: Cơ học cổ điển Newton là chân lý trong thế giới vĩ mô tốc độ chậm, nhưng trở thành sai lầm nếu áp dụng cho hạt vi mô chuyển động cận tốc độ ánh sáng; hay cơ chế bao cấp thời chiến là hợp lý khi có chiến tranh nhưng trở thành sai lầm kìm hãm trong thời bình).',
          'Sai lầm chuyển hóa thành chân lý (theo nghĩa nhận thức vượt qua sai lầm): Qua thực tiễn kiểm nghiệm, con người phát hiện ra sai lầm, phân tích nguyên nhân để khắc phục, điều chỉnh và tiếp cận gần hơn tới chân lý khách quan ("Thất bại là mẹ thành công").',
        ],
      },
    ],
    methodology: [
      'Tôn trọng sự thật khách quan, khiêm tốn học hỏi bổ sung tri thức mới; luôn vận dụng chân lý gắn liền với quan điểm lịch sử - cụ thể, tránh bệnh giáo điều tuyệt đối hóa chân lý cũ.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Cơ chế kế hoạch hóa tập trung bao cấp từng phát huy tác dụng huy động tối đa nguồn lực phục vụ kháng chiến, nhưng khi đất nước hòa bình thống nhất lại bộc lộ sự bất cập; Đại hội VI (1986) đã kịp thời chuyển sang kinh tế thị trường định hướng XHCN.',
      ],
      neuStudent: [
        'Một chiến lược marketing hay mô hình đầu tư từng rất thành công ở giai đoạn trước có thể trở nên lạc hậu khi hành vi người tiêu dùng Gen Z thay đổi; sinh viên kinh tế cần liên tục cập nhật dữ liệu và thích ứng linh hoạt.',
      ],
    },
    scoringTips:
      'Câu cực kỳ đặc trưng ở trang 12 tài liệu thầy Thuân! Nhớ chốt rõ căn cứ cốt lõi của sự chuyển hóa chân lý ↔ sai lầm chính là TÍNH CỤ THỂ của chân lý!',
  },
  {
    id: 'essay-21',
    order: 21,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-09',
    title: 'Kết cấu Lực lượng Sản xuất & Vì sao Việt Nam xác định CNH, HĐH là nhiệm vụ hàng đầu?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Lực lượng sản xuất là gì? Trong các bộ phận của lực lượng sản xuất, bộ phận nào giữ vai trò quan trọng nhất và bộ phận nào cách mạng nhất? Từ đó lý giải vì sao ở Việt Nam phải xác định Công nghiệp hóa, Hiện đại hóa là nhiệm vụ trung tâm hàng đầu trong thời kỳ quá độ?',
    keyConcepts: [
      {
        term: 'Lực lượng sản xuất (LLSX)',
        definition:
          'Sự kết hợp giữa Người lao động với Tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu của con người.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Phân biệt rõ hai bộ phận then chốt trong Lực lượng sản xuất',
        points: [
          'Bộ phận QUAN TRỌNG NHẤT / QUYẾT ĐỊNH NHẤT: NGƯỜI LAO ĐỘNG — vì chính con người là chủ thể sáng tạo ra công cụ lao động, trực tiếp vận hành máy móc công nghệ và tích lũy tri thức, kỹ năng sáng tạo giá trị.',
          'Bộ phận ĐỘNG NHẤT, CÁCH MẠNG NHẤT, KHOA HỌC NHẤT: CÔNG CỤ LAO ĐỘNG — vì nhu cầu nâng cao năng suất buộc con người liên tục cải tiến công cụ trước tiên; sự đổi mới công cụ kéo theo biến đổi kỹ năng lao động, phân công lao động và làm đổi mới cả phương thức sản xuất. Ngày nay KHOA HỌC đã trở thành LLSX trực tiếp.',
        ],
      },
      {
        heading: '2. Vì sao ở Việt Nam phải xác định Công nghiệp hóa, Hiện đại hóa là nhiệm vụ trung tâm hàng đầu?',
        points: [
          'Xuất phát từ quy luật QHSX phù hợp với trình độ phát triển của LLSX: muốn xây dựng thành công CNXH phải có cơ sở vật chất - kỹ thuật hiện đại, nền đại công nghiệp có năng suất lao động xã hội vượt trội.',
          'Việt Nam quá độ lên CNXH từ một nước nông nghiệp lạc hậu, bỏ qua chế độ TBCN nên chưa trải qua giai đoạn phát triển đại công nghiệp cơ khí - hiện đại; trình độ công cụ lao động và nhân lực ban đầu còn thấp.',
          'Đẩy mạnh CNH, HĐH gắn với kinh tế tri thức và chuyển đổi số chính là con đường tất yếu để nâng cấp đồng bộ cả Công cụ lao động hiện đại lẫn chất lượng Người lao động, tránh nguy cơ tụt hậu xa hơn về kinh tế và bảo vệ vững chắc độc lập chủ quyền.',
        ],
      },
    ],
    methodology: [
      'Phải đầu tư song song hai mũi nhọn: phát triển giáo dục - đào tạo nâng cao chất lượng con người (nhân tố quyết định nhất) và đổi mới khoa học - công nghệ, thiết bị hiện đại (yếu tố cách mạng nhất).',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam tập trung phát triển hạ tầng số, công nghiệp bán dẫn, năng lượng tái tạo, nông nghiệp công nghệ cao và đẩy mạnh đào tạo nhân lực STEM chất lượng cao để bứt phá khỏi bẫy thu nhập trung bình.',
      ],
      neuStudent: [
        'Sinh viên NEU rèn luyện năng lực số, phân tích dữ liệu, ngoại ngữ và quản trị hiện đại để trở thành lực lượng lao động trình độ cao trực tiếp đóng góp vào tiến trình CNH, HĐH đất nước.',
      ],
    },
    scoringTips:
      'Gồm trọn bộ 3 câu tủ trang 14–18 của thầy Thuân! Luôn phân biệt rạch ròi: "Quan trọng nhất / Quyết định nhất = Người lao động" vs "Cách mạng nhất / Động nhất = Công cụ lao động".',
  },
  {
    id: 'essay-22',
    order: 22,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-12',
    title: 'Con người là gì? Phân tích Bản chất Con người theo Triết học Mác - Lênin',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày quan điểm của triết học Mác - Lênin về khái niệm Con người (thực thể sinh học - xã hội) và phân tích luận điểm kinh điển của C.Mác: "Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội". Rút ra ý nghĩa thực tiễn đối với sinh viên NEU.',
    keyConcepts: [
      {
        term: 'Con người',
        definition:
          'Là một thực thể sinh học - xã hội thống nhất; vừa là sản phẩm của tự nhiên và lịch sử, vừa là chủ thể tích cực sáng tạo ra lịch sử thông qua hoạt động lao động sản xuất.',
      },
      {
        term: 'Bản chất con người (Luận cương 6 về Feuerbach)',
        definition:
          '"Bản chất con người không phải là một cái trừu tượng cố hữu của cá nhân riêng biệt. Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội."',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Con người là thực thể thống nhất giữa mặt Sinh học và mặt Xã hội',
        points: [
          'Mặt sinh học là cơ sở, tiền đề tự nhiên tất yếu (cơ thể sống, bộ óc, nhu cầu ăn mặc ở, bản năng duy trì nòi giống).',
          'Mặt xã hội là phương diện ĐẶC TRƯNG BẢN CHẤT phân biệt con người với súc vật — hình thành bắt đầu từ khi con người biết lao động sản xuất ra tư liệu sinh hoạt, giao tiếp bằng ngôn ngữ và sống trong các quan hệ xã hội.',
        ],
      },
      {
        heading: '2. Phân tích sâu luận điểm "Bản chất con người là tổng hòa những quan hệ xã hội"',
        points: [
          'Không có con người trừu tượng phi lịch sử: bản chất con người chỉ hình thành và bộc lộ trong những điều kiện lịch sử, chế độ kinh tế - xã hội cụ thể.',
          'Từ "tổng hòa" biểu thị sự kết hợp hữu cơ, đan xen, tác động qua lại giữa mọi quan hệ xã hội (kinh tế, giai cấp, dân tộc, gia đình, bạn bè, văn hóa... trong đó quan hệ kinh tế - sản xuất giữ vai trò quyết định), chứ không phải phép cộng cơ học đơn giản.',
          'Bản chất con người KHÔNG bất biến mà luôn vận động, phát triển cùng sự biến đổi của các quan hệ xã hội và nỗ lực tự hoàn thiện của chính chủ thể.',
        ],
      },
    ],
    methodology: [
      'Muốn hiểu đúng và giải phóng, phát triển con người toàn diện phải gắn liền với việc cải tạo, xây dựng môi trường kinh tế - xã hội lành mạnh, công bằng và văn minh.',
      'Chống quan điểm sinh vật hóa con người (quy mọi hành vi về gen/bản năng) lẫn quan điểm duy tâm trừu tượng tách con người khỏi hoàn cảnh xã hội.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Đảng và Nhà nước đặt con người ở vị trí trung tâm, chủ thể và mục tiêu của chiến lược phát triển; chăm lo đồng bộ cả thể chất (y tế, an sinh) lẫn trí tuệ, đạo đức và cơ hội phát triển công bằng.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động lựa chọn môi trường giao tiếp, câu lạc bộ học thuật, cộng đồng doanh nghiệp tích cực để mở rộng và nâng tầm các quan hệ xã hội của bản thân, đồng thời sống có trách nhiệm với gia đình và cộng đồng.',
      ],
    },
    scoringTips:
      'Câu kết thúc bộ đề cương 27 trang của thầy Thuân (trang 25–27). Nhớ nhấn mạnh hai chữ "TỔNG HÒA" (khác hoàn toàn "tổng cộng") và phân tích đủ cả 2 mặt sinh học – xã hội!',
  },
];

