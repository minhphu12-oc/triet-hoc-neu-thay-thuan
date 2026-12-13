import {
  ChapterMeta,
  NotebookLesson,
  ConceptTrap,
  MethodologyDisease,
} from '../types/study';

export const CHAPTER_METAS: ChapterMeta[] = [
  {
    id: 'chuong-1',
    shortTitle: 'CHƯƠNG 1',
    fullTitle: 'Khái luận về Triết học và Triết học Mác - Lênin',
    examWeight: '~15–18% đề thi NEU',
    description:
      'Thế giới quan, vấn đề cơ bản của triết học (1 vấn đề - 2 mặt), sự đối lập CNDV - CNDT, phương pháp siêu hình vs biện chứng, điều kiện ra đời và bước ngoặt cách mạng của Triết học Mác - Lênin.',
  },
  {
    id: 'chuong-2a',
    shortTitle: 'CHƯƠNG 2 (PHẦN A)',
    fullTitle: 'Vật chất, Ý thức và Hai Nguyên lý Phép Biện chứng Duy vật',
    examWeight: '~25% đề thi NEU',
    description:
      'Định nghĩa vật chất của V.I. Lênin, vận động - đứng im, không gian - thời gian; nguồn gốc, bản chất, kết cấu của ý thức (và AI); quan hệ vật chất - ý thức; hai nguyên lý phổ biến & phát triển.',
  },
  {
    id: 'chuong-2b',
    shortTitle: 'CHƯƠNG 2 (PHẦN B)',
    fullTitle: 'Sáu Cặp Phạm trù, Ba Quy luật Cơ bản & Lý luận Nhận thức',
    examWeight: '~27–30% đề thi NEU',
    description:
      'Trọng tâm phân hóa điểm cao: 6 cặp phạm trù, 3 quy luật cơ bản (Lượng - Chất, Mâu thuẫn, Phủ định của phủ định), Thực tiễn và con đường biện chứng của sự nhận thức chân lý.',
  },
  {
    id: 'chuong-3',
    shortTitle: 'CHƯƠNG 3',
    fullTitle: 'Chủ nghĩa Duy vật Lịch sử & Triết học về Con người',
    examWeight: '~30% đề thi NEU',
    description:
      'Sản xuất vật chất, quy luật LLSX - QHSX, biện chứng CSHT - KTTT, Hình thái KT-XH, giai cấp - dân tộc - nhà nước - cách mạng xã hội, 5 tính độc lập tương đối của YTXH và bản chất con người.',
  },
];

export const NOTEBOOK_LESSONS: NotebookLesson[] = [
  {
    id: 'lesson-01',
    order: 1,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    title: 'Triết học, Thế giới quan & Vấn đề cơ bản của Triết học',
    subtitle:
      'Nền tảng nhập môn: Nguồn gốc triết học, 3 hình thức thế giới quan, 2 mặt vấn đề cơ bản và sự phân chia các trường phái lớn.',
    readingMinutes: 8,
    diagramType: 'worldview-tree',
    goldenKeywords: [
      {
        term: 'Ra đời của Triết học',
        cue: 'Khoảng TK VIII – VI TCN tại cả Phương Đông (Ấn Độ, Trung Hoa) và Phương Tây (Hy Lạp cổ đại).',
      },
      {
        term: 'Nguồn gốc nhận thức',
        cue: 'Tư duy trừu tượng phát triển đến trình độ khái quát hóa các tri thức riêng lẻ thành hệ thống chung nhất.',
      },
      {
        term: 'Nguồn gốc xã hội',
        cue: 'LLSX phát triển → Phân công lao động trí óc tách khỏi chân tay + Xã hội phân chia giai cấp đối kháng.',
      },
      {
        term: 'Hạt nhân lý luận của TGQ',
        cue: 'Triết học (không đồng nhất toàn bộ thế giới quan với triết học!).',
      },
      {
        term: 'Vấn đề cơ bản của Triết học',
        cue: 'CHỈ CÓ 1 VẤN ĐỀ (Quan hệ giữa Tư duy và Tồn tại / Ý thức và Vật chất) nhưng gồm 2 MẶT.',
      },
      {
        term: 'CNDT chủ quan vs khách quan',
        cue: 'Chủ quan = cảm giác/cái tôi (Berkeley, Hume) • Khách quan = Ý niệm/Tinh thần tuyệt đối ngoài con người (Plato, Hegel).',
      },
    ],
    sections: [
      {
        heading: '1. Khái niệm, Nguồn gốc & Thế giới quan',
        summary:
          'Triết học không xuất hiện ngay từ khi có loài người mà chỉ ra đời khi hội đủ cả nguồn gốc nhận thức lẫn nguồn gốc xã hội.',
        bullets: [
          {
            label: 'Từ nguyên Đông – Tây',
            detail:
              'Ở Trung Quốc "Triết" (哲) là truy tìm bản chất, trí tuệ sâu sắc; ở Ấn Độ "Darshana" là chiêm ngưỡng con đường dẫn tới lẽ phải; ở Hy Lạp "Philosophia" là yêu mến sự thông thái.',
            highlight: 'Tri thức lý luận chung nhất',
          },
          {
            label: '3 hình thức Thế giới quan trong lịch sử',
            detail:
              '(1) Thế giới quan huyền thoại (thần thoại nguyên thủy); (2) Thế giới quan tôn giáo (dựa trên niềm tin siêu nhiên); (3) Thế giới quan triết học (dựa trên hệ thống khái niệm, phạm trù lý luận). Triết học là HẠT NHÂN LÝ LUẬN của thế giới quan.',
            highlight: 'Huyền thoại → Tôn giáo → Triết học',
          },
          {
            label: 'Thay đổi đối tượng nghiên cứu',
            detail:
              'Cổ đại: "Khoa học của mọi khoa học" (tự nhiên chưa tách ngành). Trung cổ Tây Âu: Kinh viện, nô lệ của thần học. Cận đại TK XVII-XVIII: Gắn với cơ học cổ điển. Triết học Mác: Quy luật vận động, phát triển CHUNG NHẤT của tự nhiên, xã hội và tư duy.',
            highlight: 'Chấm dứt "khoa học của mọi khoa học"',
          },
        ],
        teacherExample:
          'Thầy Thuân lưu ý: Gặp câu Đúng/Sai "Triết học ra đời cùng sự xuất hiện của xã hội loài người" → Chọn SAI ngay! Thời công xã nguyên thủy chưa có phân công lao động trí óc – chân tay và chưa có giai cấp nên chưa có triết học.',
        methodologyNote:
          'Luôn phân biệt rõ: Thế giới quan gồm cả tri thức, niềm tin, lý tưởng, tình cảm (tri thức chỉ là cơ sở trực tiếp; khi tri thức biến thành niềm tin mới chỉ đạo hành động).',
      },
      {
        heading: '2. Vấn đề cơ bản của Triết học & Các trường phái',
        summary:
          'Ph.Ăngghen khẳng định: Vấn đề cơ bản lớn của mọi triết học, đặc biệt là triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại.',
        bullets: [
          {
            label: '3 hình thức của Chủ nghĩa Duy vật',
            detail:
              '(1) CNDV chất phác cổ đại: lấy vật thể trực quan quy về bản nguyên (nước, lửa, nguyên tử...), đúng về căn bản nhưng ngây thơ trực quan; (2) CNDV siêu hình TK XVII-XVIII: chịu ảnh hưởng cơ học Newton, nhìn thế giới như cỗ máy tĩnh tại, "duy vật về tự nhiên nhưng duy tâm về lịch sử"; (3) CNDV biện chứng (Mác - Ăngghen - Lênin): hình thức phát triển cao nhất, triệt để cả tự nhiên lẫn xã hội.',
            highlight: 'Chất phác → Siêu hình → Biện chứng',
          },
          {
            label: 'Nguồn gốc của Chủ nghĩa Duy tâm',
            detail:
              'Nguồn gốc nhận thức: Tuyệt đối hóa, thổi phồng một mặt của quá trình nhận thức (cảm giác hoặc khái niệm trừu tượng) tách rời vật chất. Nguồn gốc xã hội: Sự tách rời lao động trí óc với chân tay và được giai cấp thống trị bóc lột ủng hộ.',
            highlight: 'Phiến diện nhận thức + Lợi ích giai cấp thống trị',
          },
          {
            label: 'Phương pháp Siêu hình vs Phép Biện chứng',
            detail:
              'Siêu hình: xem xét sự vật cô lập, tĩnh tại, chỉ thấy cây mà không thấy rừng. Biện chứng: xem xét sự vật trong mối liên hệ ràng buộc, vận động và phát triển qua mâu thuẫn nội tại. 3 hình thức PBC: Tự phát cổ đại → Duy tâm cổ điển Đức (khởi đầu Kant, đỉnh cao Hegel) → Duy vật Mác - Lênin.',
            highlight: 'Cô lập tĩnh tại vs Liên hệ phát triển',
          },
        ],
        teacherExample:
          'Khi Nguyễn Du viết "Người buồn cảnh có vui đâu bao giờ" hay Berkeley nói "Tồn tại tức là được cảm giác" → đó là Chủ nghĩa duy tâm CHỦ QUAN. Còn Hegel nói thế giới là sự tha hóa của "Ý niệm tuyệt đối", hoặc quan niệm "Sống chết có mệnh, phú quý tại trời" → đó là Chủ nghĩa duy tâm KHÁCH QUAN.',
      },
    ],
    recallCards: [
      {
        prompt: 'Triết học có mấy vấn đề cơ bản?',
        keyword: 'Chỉ có 1 vấn đề cơ bản (gồm 2 mặt)',
        answer:
          'Mối quan hệ giữa vật chất và ý thức (tư duy và tồn tại). Mặt 1 là Bản thể luận, Mặt 2 là Nhận thức luận.',
      },
      {
        prompt: 'Hạn chế lớn nhất của Chủ nghĩa duy vật trước Mác khi xem xét xã hội là gì?',
        keyword: 'Duy vật nửa vời (duy tâm về lịch sử)',
        answer:
          'Họ giải thích tự nhiên theo lập trường duy vật nhưng khi giải thích lịch sử - xã hội lại lấy ý thức, tinh thần, vĩ nhân làm yếu tố quyết định.',
      },
      {
        prompt: 'Đỉnh cao của phép biện chứng trước Mác thuộc về trường phái nào?',
        keyword: 'Phép biện chứng duy tâm cổ điển Đức (Hegel)',
        answer:
          'Hegel xây dựng phép biện chứng như một hệ thống lý luận hoàn chỉnh nhưng đặt trên nền tảng duy tâm khách quan ("hạt nhân hợp lý" nằm trong vỏ thần bí).',
      },
      {
        prompt: 'Triết học đóng vai trò gì trong cấu trúc của Thế giới quan?',
        keyword: 'Hạt nhân lý luận của thế giới quan',
        answer:
          'Triết học diễn đạt thế giới quan bằng hệ thống khái niệm, quy luật lý luận nên chi phối và định hướng các yếu tố khác của thế giới quan.',
      },
    ],
  },
  {
    id: 'lesson-02',
    order: 2,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    title: 'Sự ra đời, Bước ngoặt cách mạng & Vai trò của Triết học Mác - Lênin',
    subtitle:
      'Điều kiện ra đời những năm 1840, sự phân biệt nguồn gốc lý luận trực tiếp, bước ngoặt cách mạng và vai trò của V.I. Lênin.',
    readingMinutes: 7,
    goldenKeywords: [
      {
        term: 'Thời điểm ra đời',
        cue: 'Những năm 40 của thế kỷ XIX (1840s) ở Tây Âu khi CNTB phát triển mạnh và giai cấp vô sản bước lên vũ đài chính trị.',
      },
      {
        term: '3 Nguồn gốc lý luận của CN Mác',
        cue: 'Triết học cổ điển Đức + Kinh tế chính trị cổ điển Anh (Smith, Ricardo) + CNXH không tưởng Pháp (Saint-Simon, Fourier) & Anh (Owen).',
      },
      {
        term: 'Nguồn gốc lý luận TRỰC TIẾP của Triết học Mác',
        cue: 'RIÊNG Triết học cổ điển Đức: kế thừa hạt nhân phép biện chứng của Hegel & chủ nghĩa duy vật vô thần của Feuerbach!',
      },
      {
        term: '3 Tiền đề Khoa học tự nhiên',
        cue: 'Định luật bảo toàn và chuyển hóa năng lượng + Học thuyết tế bào + Học thuyết tiến hóa của Darwin.',
      },
      {
        term: 'Phát kiến vĩ đại nhất về triết học của Mác',
        cue: 'Sáng tạo ra CHỦ NGHĨA DUY VẬT LỊCH SỬ & thống nhất hữu cơ CNDV với Phép biện chứng.',
      },
    ],
    sections: [
      {
        heading: '1. Điều kiện Khách quan & Nhân tố Chủ quan',
        summary:
          'Sự ra đời của Triết học Mác là một tất yếu lịch sử, đáp ứng nhu cầu lý luận của phong trào công nhân và sự phát triển của khoa học thế kỷ XIX.',
        bullets: [
          {
            label: 'Điều kiện Kinh tế - Xã hội (1840s)',
            detail:
              'Phương thức sản xuất TBCN phát triển mạnh gắn với đại công nghiệp; mâu thuẫn giữa LLSX xã hội hóa với QHSX tư nhân TBCN gay gắt, biểu hiện thành đấu tranh của giai cấp vô sản (3 phong trào tiêu biểu: Công nhân dệt Lyon Pháp, Hiến chương Anh, Công nhân dệt Silesia Đức). Thực tiễn cách mạng của giai cấp vô sản là CƠ SỞ CHỦ YẾU NHẤT.',
            highlight: 'Cơ sở chủ yếu nhất = Thực tiễn CM vô sản',
          },
          {
            label: 'Nguồn gốc lý luận & Tiền đề KHTN',
            detail:
              'Mác - Ăngghen KHÔNG lắp ghép cơ học mà cải tạo phê phán: tước bỏ vỏ duy tâm thần bí của Hegel để cứu lấy phép biện chứng; khắc phục tính siêu hình trực quan của Feuerbach để phát triển CNDV. Ba phát minh KHTN chứng minh tính thống nhất vật chất, liên hệ và phát triển biện chứng của tự nhiên.',
            highlight: 'Kế thừa có phê phán, không lắp ghép cơ học',
          },
          {
            label: '3 Giai đoạn hình thành của Mác - Ăngghen',
            detail:
              '(1) 1841–1844: Chuyển biến từ duy tâm và dân chủ cách mạng sang duy vật và cộng sản chủ nghĩa; (2) 1844–1848: Đề xuất những nguyên lý cơ bản (đánh dấu bằng Tuyên ngôn của Đảng Cộng sản 2/1848); (3) 1848–1895: Bổ sung và phát triển toàn diện (Bộ Tư bản, Chống Đuy-rinh...).',
            highlight: 'Chuyển biến lập trường 1841–1844',
          },
        ],
        methodologyNote:
          'Cẩn thận bẫy câu chữ NEU: Hỏi "3 nguồn gốc lý luận của CHỦ NGHĨA Mác" thì chọn đủ Đức + Anh + Pháp; nhưng hỏi "Nguồn gốc lý luận TRỰC TIẾP của TRIẾT HỌC Mác" thì chỉ chọn Triết học cổ điển Đức (Hegel & Feuerbach)!',
      },
      {
        heading: '2. Bước ngoặt Cách mạng & Vai trò của V.I. Lênin',
        summary:
          'Triết học Mác tạo nên bước ngoặt vĩ đại trong lịch sử tư tưởng nhân loại, biến triết học từ công cụ giải thích thế giới thành vũ khí cải tạo thế giới.',
        bullets: [
          {
            label: 'Nội dung bước ngoặt cách mạng',
            detail:
              '(1) Thống nhất hữu cơ thế giới quan duy vật và phép biện chứng; (2) Sáng tạo ra Chủ nghĩa duy vật lịch sử — mở rộng CNDV sang lĩnh vực xã hội; (3) Thống nhất lý luận với thực tiễn ("Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới" - Luận cương 11 về Feuerbach); (4) Thống nhất tính đảng cộng sản và tính khoa học khách quan.',
            highlight: 'Sáng tạo CNDV lịch sử + Cải tạo thế giới',
          },
          {
            label: 'Giai đoạn V.I. Lênin phát triển',
            detail:
              'Trong bối cảnh CNTB chuyển sang giai đoạn đế quốc chủ nghĩa và cuộc khủng hoảng vật lý học cuối TK XIX đầu XX, V.I. Lênin đã bảo vệ CNDV biện chứng (định nghĩa vật chất năm 1908), phát triển lý luận nhận thức, phép biện chứng và lý luận cách mạng XHCN, mở ra thời kỳ mới của Triết học Mác - Lênin.',
            highlight: 'Bảo vệ & phát triển trong thời đại ĐQCN',
          },
        ],
        teacherExample:
          'Thầy Thuân nhấn mạnh: Sự sụp đổ của Liên Xô và Đông Âu cuối TK XX chỉ là sự sụp đổ của một MÔ HÌNH CNXH hiện thực giáo điều, duy ý chí, chứ KHÔNG phải sự sụp đổ của bản chất khoa học và cách mạng của Chủ nghĩa Mác - Lênin.',
      },
    ],
    recallCards: [
      {
        prompt: 'Nguồn gốc lý luận trực tiếp của Triết học Mác là gì?',
        keyword: 'Triết học cổ điển Đức (Hegel và Feuerbach)',
        answer:
          'Kế thừa hạt nhân hợp lý trong phép biện chứng của Hegel và chủ nghĩa duy vật của Feuerbach trên cơ sở cải tạo phê phán.',
      },
      {
        prompt: 'Luận điểm "Vấn đề là cải tạo thế giới" của C.Mác nằm trong tác phẩm nào?',
        keyword: 'Luận cương về Phoi-ơ-bắc (Luận cương số 11, năm 1845)',
        answer:
          'Khẳng định vai trò cải tạo thực tiễn cách mạng của triết học Mác, khắc phục tính thụ động chiêm nghiệm của triết học cũ.',
      },
      {
        prompt: 'Hai chức năng cơ bản nhất của Triết học Mác - Lênin là gì?',
        keyword: 'Chức năng thế giới quan và chức năng phương pháp luận',
        answer:
          'Trang bị thế giới quan duy vật biện chứng và phương pháp luận biện chứng duy vật chung nhất cho nhận thức và thực tiễn.',
      },
      {
        prompt: 'Ba phát minh khoa học tự nhiên làm tiền đề cho sự ra đời Triết học Mác?',
        keyword: 'Bảo toàn năng lượng + Học thuyết tế bào + Thuyết tiến hóa Darwin',
        answer:
          'Bác bỏ tư duy siêu hình và thần học, chứng minh thế giới tự nhiên thống nhất vật chất, liên hệ và biến đổi không ngừng.',
      },
    ],
  },
  {
    id: 'lesson-03',
    order: 3,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    title: 'Vật chất & Phương thức, Hình thức Tồn tại của Vật chất',
    subtitle:
      'Định nghĩa vật chất kinh điển của V.I. Lênin, 5 hình thức vận động, đứng im tương đối, không gian - thời gian và tính thống nhất vật chất của thế giới.',
    readingMinutes: 9,
    goldenKeywords: [
      {
        term: 'Phương pháp định nghĩa vật chất của Lênin',
        cue: 'Phương pháp ĐẶC BIỆT: Không quy về phạm trù rộng hơn mà đem ĐỐI LẬP vật chất với ý thức trên phương diện nhận thức luận.',
      },
      {
        term: 'Thuộc tính cơ bản, phổ biến nhất của Vật chất',
        cue: 'TÍNH THỰC TẠI KHÁCH QUAN (tồn tại bên ngoài, độc lập và không lệ thuộc vào cảm giác/ý thức con người).',
      },
      {
        term: 'Phương thức tồn tại của vật chất',
        cue: 'VẬN ĐỘNG (tuyệt đối, vĩnh viễn, tự thân vận động do mâu thuẫn bên trong). Đứng im chỉ là tương đối, tạm thời.',
      },
      {
        term: 'Hình thức tồn tại của vật chất',
        cue: 'KHÔNG GIAN (quảng tính 3 chiều) và THỜI GIAN (trường tính 1 chiều không thuận nghịch).',
      },
      {
        term: '5 Hình thức vận động (Ph.Ăngghen)',
        cue: 'Cơ học → Vật lý → Hóa học → Sinh học → Xã hội (Xã hội là cao nhất; cao bao hàm thấp nhưng KHÔNG quy giản về thấp).',
      },
    ],
    sections: [
      {
        heading: '1. Định nghĩa Vật chất của V.I. Lênin (1908)',
        summary:
          'Cuối TK XIX đầu XX, phát hiện tia X (1895), phóng xạ (1896), điện tử (1897) và khối lượng điện tử biến đổi theo vận tốc làm khủng hoảng CNDV siêu hình vì họ đồng nhất vật chất với nguyên tử/khối lượng.',
        bullets: [
          {
            label: 'Nguyên văn & 3 nội dung cốt lõi của Định nghĩa',
            detail:
              '"Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác." → (1) Phân biệt vật chất (phạm trù triết học vô hạn, không sinh không diệt) với vật thể hữu hạn; (2) Thuộc tính chung nhất là THỰC TẠI KHÁCH QUAN; (3) Con người NHẬN THỨC ĐƯỢC vật chất qua cảm giác.',
            highlight: 'Thực tại khách quan ≠ Vật thể cụ thể',
          },
          {
            label: '4 Ý nghĩa Phương pháp luận to lớn',
            detail:
              '(1) Giải quyết triệt để cả 2 mặt vấn đề cơ bản của triết học trên lập trường DVBC; (2) Bác bỏ CNDT và thuyết bất khả tri; (3) Khắc phục triệt để hạn chế đồng nhất vật chất với vật thể của CNDV cũ; (4) Mở đường cho KHTN đi sâu khám phá thế giới vi mô và là cơ sở để xây dựng CNDV lịch sử (coi tồn tại xã hội là vật chất xã hội).',
            highlight: 'Giải quyết cả 2 mặt vấn đề cơ bản',
          },
        ],
        teacherExample:
          'Thầy Thuân giảng: Cái bàn, hạt electron, sóng điện từ, trường hấp dẫn, hay thậm chí Quan hệ sản xuất ngoài xã hội đều là các DẠNG TỒN TẠI của vật chất vì chúng đều tồn tại khách quan ngoài ý muốn của ta. Cái bàn cháy thành tro là VẬT THỂ biến đổi dạng, chứ VẬT CHẤT không hề tiêu tan!',
      },
      {
        heading: '2. Vận động – Đứng im, Không gian – Thời gian & Thống nhất Vật chất',
        summary:
          'Không có vật chất không vận động và không có vận động nào tồn tại bên ngoài vật chất, không gian và thời gian.',
        bullets: [
          {
            label: 'Vận động là tuyệt đối, Đứng im là tương đối',
            detail:
              'Vận động là mọi sự biến đổi nói chung, là thuộc tính cố hữu và PHƯƠNG THỨC TỒN TẠI của vật chất. Đứng im là trạng thái ổn định về chất của sự vật, chỉ xảy ra: (1) Trong MỘT mối quan hệ xác định (chứ không phải mọi quan hệ); (2) Đối với MỘT hình thức vận động xác định tại một thời điểm (là vận động trong thăng bằng).',
            highlight: 'Đứng im = 1 quan hệ + 1 hình thức vận động',
          },
          {
            label: 'Không gian, Thời gian & Tính thống nhất của thế giới',
            detail:
              'Không gian và thời gian gắn bó hữu cơ với vật chất đang vận động, mang tính khách quan, vĩnh cửu, vô tận. Thế giới thống nhất ở TÍNH VẬT CHẤT của nó: chỉ có một thế giới duy nhất là thế giới vật chất; mọi bộ phận đều liên hệ chuyển hóa lẫn nhau và tồn tại vĩnh viễn.',
            highlight: 'Thế giới thống nhất ở tính vật chất',
          },
        ],
        methodologyNote:
          'Bẫy cực hay gặp: Hỏi "PHƯƠNG THỨC tồn tại của vật chất" → chọn VẬN ĐỘNG. Hỏi "HÌNH THỨC tồn tại của vật chất" → chọn KHÔNG GIAN & THỜI GIAN. Tuyệt đối không đánh tráo 2 từ Phương thức và Hình thức!',
      },
    ],
    recallCards: [
      {
        prompt: 'Thuộc tính cơ bản nhất để phân biệt vật chất với ý thức trong định nghĩa của Lênin là gì?',
        keyword: 'Thực tại khách quan',
        answer:
          'Tức là cái tồn tại hiện thực bên ngoài ý thức và không lệ thuộc vào cảm giác của con người.',
      },
      {
        prompt: 'Vì sao V.I. Lênin không định nghĩa vật chất theo cách thông thường (quy về khái niệm rộng hơn)?',
        keyword: 'Vì phạm trù Vật chất đã là phạm trù rộng lớn nhất',
        answer:
          'Không có phạm trù nào rộng hơn phạm trù vật chất, nên chỉ có thể định nghĩa bằng cách đem đối lập nó với phạm trù ý thức.',
      },
      {
        prompt: 'Quy giản mọi hoạt động xã hội của con người về quy luật sinh học "cá lớn nuốt cá bé" mắc sai lầm gì?',
        keyword: 'Sai lầm siêu hình quy giản hình thức vận động cao về thấp (Thuyết Darwin xã hội)',
        answer:
          'Mỗi kết cấu vật chất đặc trưng bởi một hình thức vận động cao nhất của nó; hình thức cao bao hàm hình thức thấp nhưng có chất mới không thể quy giản về thấp.',
      },
      {
        prompt: 'Đứng im có phải là sự vắng mặt hoàn toàn của mọi sự vận động không?',
        keyword: 'Không — Đứng im chỉ là một trạng thái đặc biệt của vận động',
        answer:
          'Đó là vận động trong thăng bằng, ổn định tương đối khi sự vật chưa thay đổi căn bản về chất.',
      },
    ],
  },
  {
    id: 'lesson-04',
    order: 4,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    title: 'Ý thức, Trí tuệ nhân tạo (AI) & Mối quan hệ Vật chất – Ý thức',
    subtitle:
      'Nguồn gốc tự nhiên - xã hội, bản chất sáng tạo, kết cấu ý thức, ranh giới AI và nguyên tắc khách quan - năng động chủ quan.',
    readingMinutes: 10,
    diagramType: 'matter-consciousness',
    goldenKeywords: [
      {
        term: 'Nguồn gốc Tự nhiên (Điều kiện cần)',
        cue: 'Bộ óc con người đang hoạt động bình thường + Thế giới khách quan tác động lên bộ óc (thông qua thuộc tính phản ánh).',
      },
      {
        term: 'Nguồn gốc Xã hội (Điều kiện đủ / Quyết định trực tiếp)',
        cue: 'LAO ĐỘNG (quyết định nhất) và NGÔN NGỮ ("cái vỏ vật chất của tư duy", hệ thống tín hiệu thứ hai).',
      },
      {
        term: 'Bản chất của Ý thức',
        cue: 'Hình ảnh chủ quan của thế giới khách quan + Phản ánh tích cực, năng động, sáng tạo + Mang bản chất lịch sử - xã hội.',
      },
      {
        term: 'Phương thức tồn tại của Ý thức',
        cue: 'TRI THỨC (nhân tố cơ bản, cốt lõi nhất trong kết cấu chiều ngang Tri thức – Tình cảm – Niềm tin – Ý chí).',
      },
      {
        term: 'Nguyên tắc Phương pháp luận cốt tử',
        cue: 'Tôn trọng tính khách quan KẾT HỢP phát huy tính năng động chủ quan (chống chủ quan duy ý chí & chống thụ động ỷ lại).',
      },
    ],
    sections: [
      {
        heading: '1. Nguồn gốc, Bản chất & Kết cấu của Ý thức (và AI)',
        summary:
          'Phản ánh là thuộc tính phổ biến của MỌI dạng vật chất, nhưng Ý thức chỉ là hình thức phản ánh cao nhất riêng có ở bộ óc con người xã hội.',
        bullets: [
          {
            label: '4 Trình độ phản ánh từ thấp đến cao',
            detail:
              '(1) Phản ánh vật lý, hóa học (giới vô cơ: thụ động, không chọn lọc); (2) Phản ánh sinh học (tính kích thích ở thực vật → cảm ứng → tâm lý động vật bậc cao); (3) Phản ánh ý thức (chỉ có ở con người nhờ Lao động và Ngôn ngữ).',
            highlight: 'Vật lý-Hóa học → Sinh học → Tâm lý → Ý thức',
          },
          {
            label: 'Kết cấu chiều ngang, chiều dọc & Ranh giới với AI',
            detail:
              'Chiều ngang: Tri thức (cốt lõi), Tình cảm, Niềm tin, Ý chí. Chiều dọc (lát cắt tâm lý): Tự ý thức, Tiềm thức, Vô thức. Trí tuệ nhân tạo (AI) là quá trình vật lý - toán học mô phỏng thao tác tư duy do con người lập trình, KHÔNG có bản chất xã hội, không tự ý thức, không tình cảm nhân văn nên không bao giờ đồng nhất hay thay thế hoàn toàn ý thức con người.',
            highlight: 'AI không có bản chất lịch sử - xã hội',
          },
        ],
        teacherExample:
          'Thầy Thuân thường lấy ví dụ "đứa trẻ lạc trong bầy sói": Đứa trẻ vẫn có bộ óc người và thế giới tự nhiên tác động (đủ nguồn gốc tự nhiên), nhưng tách khỏi lao động và giao tiếp ngôn ngữ loài người (thiếu nguồn gốc xã hội) nên KHÔNG hình thành được ý thức con người!',
      },
      {
        heading: '2. Quan hệ Biện chứng Vật chất – Ý thức & Phương pháp luận',
        summary:
          'Vật chất giữ vai trò quyết định, còn ý thức có tính độc lập tương đối và tác động trở lại vật chất thông qua hoạt động thực tiễn.',
        bullets: [
          {
            label: '4 khía cạnh Vật chất quyết định Ý thức',
            detail:
              'Vật chất quyết định: (1) Nguồn gốc ra đời của ý thức; (2) Nội dung phản ánh của ý thức; (3) Bản chất năng động sáng tạo của ý thức; (4) Sự vận động, biến đổi và phát triển của ý thức ("Có thực mới vực được đạo", "Phú quý sinh lễ nghĩa").',
            highlight: 'Quyết định Nguồn gốc • Nội dung • Bản chất • Biến đổi',
          },
          {
            label: 'Sự tác động trở lại của Ý thức qua Thực tiễn',
            detail:
              'Tự bản thân ý thức không trực tiếp thay đổi được hiện thực mà bắt buộc phải thông qua HOẠT ĐỘNG THỰC TIỄN vật chất của con người. Nếu phản ánh đúng quy luật khách quan → chỉ đạo thúc đẩy phát triển; nếu phản ánh sai lệch, duy ý chí → kìm hãm, phá hoại thực tiễn.',
            highlight: 'Bắt buộc thông qua hoạt động thực tiễn',
          },
        ],
        methodologyNote:
          'Trong hoạt động kinh tế và học tập: Mọi chủ trương, kế hoạch phải xuất phát từ thực tế khách quan, tôn trọng quy luật khách quan; đồng thời phải coi trọng tri thức khoa học, khơi dậy ý chí sáng tạo, chống bệnh chủ quan duy ý chí (bất chấp điều kiện vật chất) và bệnh bảo thủ, thụ động chờ thời.',
      },
    ],
    recallCards: [
      {
        prompt: 'Nhận định "Ý thức là thuộc tính của mọi dạng vật chất" Đúng hay Sai?',
        keyword: 'SAI — Phản ánh mới là thuộc tính của mọi dạng vật chất',
        answer:
          'Ý thức chỉ là thuộc tính của một dạng vật chất sống có tổ chức cao nhất là bộ óc con người.',
      },
      {
        prompt: 'Yếu tố nào được C.Mác gọi là "cái vỏ vật chất của tư duy"?',
        keyword: 'Ngôn ngữ (tiếng nói và chữ viết)',
        answer:
          'Ngôn ngữ là hệ thống tín hiệu vật chất mang nội dung ý thức, giúp khái quát hóa tư duy và truyền đạt kinh nghiệm lịch sử.',
      },
      {
        prompt: 'Trong kết cấu của ý thức, yếu tố nào là phương thức tồn tại của ý thức?',
        keyword: 'Tri thức',
        answer:
          'Ý thức mà không bao hàm tri thức thì chỉ là sự trừu tượng trống rỗng; nhiệt tình cộng với ngu dốt thành phá hoại.',
      },
      {
        prompt: 'Bệnh "chủ quan duy ý chí" vi phạm nguyên tắc phương pháp luận nào?',
        keyword: 'Vi phạm nguyên tắc tôn trọng tính khách quan (tuyệt đối hóa vai trò ý thức)',
        answer:
          'Lấy ý muốn, tình cảm chủ quan thay cho điều kiện vật chất và quy luật khách quan.',
      },
    ],
  },
  {
    id: 'lesson-05',
    order: 5,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    title: 'Hai Nguyên lý Cơ bản của Phép Biện chứng Duy vật',
    subtitle:
      'Nguyên lý về mối liên hệ phổ biến và Nguyên lý về sự phát triển — cơ sở lý luận của Quan điểm Toàn diện, Lịch sử - cụ thể và Quan điểm Phát triển.',
    readingMinutes: 8,
    diagramType: 'dialectics-architecture',
    goldenKeywords: [
      {
        term: 'Biện chứng khách quan vs Biện chứng chủ quan',
        cue: 'Khách quan = biện chứng của bản thân thế giới vật chất • Chủ quan = sự phản ánh biện chứng khách quan vào tư duy.',
      },
      {
        term: 'Cơ sở của Mối liên hệ phổ biến',
        cue: 'Tính THỐNG NHẤT VẬT CHẤT của thế giới (khác với CNDT cho rằng do Thượng đế hoặc Ý niệm tuyệt đối sinh ra).',
      },
      {
        term: '3 Tính chất của Mối liên hệ phổ biến',
        cue: 'Tính khách quan • Tính phổ biến • Tính đa dạng, phong phú (KHÔNG có tính kế thừa!).',
      },
      {
        term: '4 Tính chất của Sự phát triển',
        cue: 'Tính khách quan • Tính phổ biến • TÍNH KẾ THỪA • Tính đa dạng, phong phú.',
      },
      {
        term: 'Chiết trung vs Ngụy biện',
        cue: 'Chiết trung = bình quân chủ nghĩa, cào bằng các mối liên hệ • Ngụy biện = cố tình đánh tráo mối liên hệ thứ yếu thành chủ yếu.',
      },
    ],
    sections: [
      {
        heading: '1. Nguyên lý về Mối liên hệ phổ biến → Quan điểm Toàn diện & Lịch sử - cụ thể',
        summary:
          'Mối liên hệ là phạm trù chỉ sự quy định, sự tác động qua lại và sự chuyển hóa lẫn nhau giữa các yếu tố trong một sự vật hoặc giữa các sự vật, hiện tượng.',
        bullets: [
          {
            label: 'Tính khách quan, phổ biến và đa dạng',
            detail:
              'Mối liên hệ vốn có của sự vật (khách quan), tồn tại ở mọi lĩnh vực tự nhiên - xã hội - tư duy (phổ biến), và phân hóa thành liên hệ bên trong/bên ngoài, chủ yếu/thứ yếu, bản chất/không bản chất, trực tiếp/gián tiếp tùy không gian, thời gian (đa dạng).',
            highlight: 'Khách quan • Phổ biến • Đa dạng',
          },
          {
            label: 'Quan điểm Toàn diện & Quan điểm Lịch sử - cụ thể',
            detail:
              'Toàn diện: xem xét tất cả các mặt, các mối liên hệ của sự vật nhưng PHẢI biết rút ra mặt bản chất, mối liên hệ trọng tâm (khác hẳn cào bằng dàn trải!). Lịch sử - cụ thể: đặt sự vật vào đúng không gian, thời gian, bối cảnh cụ thể đã sinh ra và quy định nó.',
            highlight: 'Toàn diện có trọng tâm ≠ Chiết trung cào bằng',
          },
        ],
        teacherExample:
          'Ví dụ thầy Thuân: Sinh viên NEU học đại học muốn toàn diện thì phải vừa học chuyên ngành, ngoại ngữ, kỹ năng mềm, thể chất... nhưng trong tuần thi cuối kỳ thì HỌC ÔN THI phải là khâu trọng tâm chủ yếu; ai chia đều mỗi thứ 1 tiếng bất kể lúc nào là mắc bệnh CHIẾT TRUNG!',
      },
      {
        heading: '2. Nguyên lý về Sự phát triển → Quan điểm Phát triển',
        summary:
          'Phát triển là một phạm trù triết học chỉ quá trình vận động tiến lên từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn.',
        bullets: [
          {
            label: 'Phân biệt Vận động và Phát triển',
            detail:
              'Vận động rộng hơn, bao gồm mọi biến đổi (đi lên, đi xuống, tuần hoàn). Phát triển CHỈ là khuynh hướng vận động đi lên, cái mới tiến bộ ra đời thay thế cái cũ lỗi thời. Nguồn gốc của sự phát triển nằm ở việc giải quyết MÂU THUẪN BÊN TRONG bản thân sự vật.',
            highlight: 'Mọi phát triển là vận động, nhưng không phải mọi vận động đều là phát triển',
          },
          {
            label: 'Quan điểm Phát triển trong nhận thức và thực tiễn',
            detail:
              'Xem xét sự vật trong xu hướng biến đổi đi lên; phát hiện và ủng hộ cái mới hợp quy luật (dù ban đầu cái mới còn non yếu); nhận thức tính quanh co, phức tạp (thậm chí có bước thụt lùi tạm thời) để kiên trì không bi quan dao động; khắc phục tư tưởng bảo thủ, trì trệ, định kiến.',
            highlight: 'Ủng hộ cái mới • Chống bảo thủ định kiến',
          },
        ],
        methodologyNote:
          'Mẹo nhớ cực nhanh khi làm trắc nghiệm: Mối liên hệ phổ biến có 3 tính chất; Sự phát triển có 4 tính chất (thêm đúng 1 tính chất là TÍNH KẾ THỪA)!',
      },
    ],
    recallCards: [
      {
        prompt: 'Cơ sở quy định sự tồn tại của các mối liên hệ phổ biến giữa các sự vật là gì?',
        keyword: 'Tính thống nhất vật chất của thế giới',
        answer:
          'Vì mọi sự vật đều là những dạng tồn tại khác nhau của một thế giới vật chất duy nhất nên chúng liên hệ, chuyển hóa lẫn nhau.',
      },
      {
        prompt: 'Cố tình đánh tráo mối liên hệ thứ yếu, ngẫu nhiên thành mối liên hệ cơ bản, bản chất để lừa người nghe là lỗi gì?',
        keyword: 'Thuật ngụy biện',
        answer:
          'Ngụy biện khác với chiết trung (chiết trung là lắp ghép vô nguyên tắc, cào bằng các mặt không phân biệt chính phụ).',
      },
      {
        prompt: 'Tính chất nào có ở Nguyên lý về sự phát triển nhưng không nêu trong 3 tính chất của Mối liên hệ phổ biến?',
        keyword: 'Tính kế thừa',
        answer:
          'Cái mới ra đời từ cái cũ trên cơ sở giữ lại, cải biến những hạt nhân tích cực của cái cũ và lọc bỏ yếu tố lỗi thời.',
      },
      {
        prompt: 'Quan điểm "Định kiến, nhìn người hôm nay y hệt lỗi lầm của họ 5 năm trước" vi phạm nguyên tắc nào?',
        keyword: 'Vi phạm Quan điểm phát triển (và Quan điểm lịch sử - cụ thể)',
        answer:
          'Nhìn sự vật tĩnh tại, bất biến, không thấy quá trình tự đổi mới và vận động đi lên của con người.',
      },
    ],
  },
  {
    id: 'lesson-06',
    order: 6,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    title: 'Sáu Cặp Phạm trù Cơ bản của Phép Biện chứng Duy vật',
    subtitle:
      'Bản đồ tư duy trọn vẹn 6 cặp phạm trù: Cái riêng - Cái chung, Nguyên nhân - Kết quả, Tất nhiên - Ngẫu nhiên, Nội dung - Hình thức, Bản chất - Hiện tượng, Khả năng - Hiện thực.',
    readingMinutes: 12,
    diagramType: 'six-categories',
    goldenKeywords: [
      {
        term: 'Cái riêng vs Cái chung vs Cái đơn nhất',
        cue: 'Cái riêng = TOÀN BỘ (phong phú hơn) • Cái chung = BỘ PHẬN lặp lại (sâu sắc hơn) • Cái đơn nhất ↔ Cái chung chuyển hóa cho nhau!',
      },
      {
        term: 'Nguyên nhân vs Nguyên cớ vs Điều kiện',
        cue: 'Nguyên nhân trực tiếp SINH RA kết quả • Điều kiện xúc tác • Nguyên cớ chỉ là cái cớ bề ngoài không sinh ra kết quả.',
      },
      {
        term: 'Tất nhiên vs Ngẫu nhiên',
        cue: 'Tất nhiên do nguyên nhân BÊN TRONG quyết định, vạch đường đi qua vô số ngẫu nhiên; ngẫu nhiên là hình thức biểu hiện & bổ sung cho tất nhiên.',
      },
      {
        term: 'Nội dung vs Hình thức',
        cue: 'Nội dung (các yếu tố, quá trình tạo nên sự vật) QUYẾT ĐỊNH hình thức (phương thức tồn tại, kết cấu bên trong là chủ yếu).',
      },
      {
        term: 'Bản chất vs Hiện tượng (và Giả tượng)',
        cue: 'Bản chất ổn định bên trong; Hiện tượng biểu hiện ra ngoài (Giả tượng VẪN phản ánh bản chất nhưng dưới dạng xuyên tạc!).',
      },
      {
        term: 'Khả năng vs Hiện thực',
        cue: 'Hiện thực = đã đang tồn tại • Khả năng = hiện chưa có nhưng SẼ tới khi hội đủ điều kiện.',
      },
    ],
    sections: [
      {
        heading: '1. Nhóm 3 cặp đầu: Cái riêng – Cái chung • Nguyên nhân – Kết quả • Tất nhiên – Ngẫu nhiên',
        summary:
          'Ba cặp phạm trù đầu giải thích cấu trúc tồn tại phổ biến, mối liên hệ sản sinh và tính quy luật tất yếu của sự vật.',
        bullets: [
          {
            label: 'Cái riêng – Cái chung – Cái đơn nhất',
            detail:
              'Công thức vàng của thầy Thuân: CÁI RIÊNG = CÁI CHUNG + CÁI ĐƠN NHẤT. Cái chung chỉ tồn tại TRONG cái riêng, thông qua cái riêng; cái riêng chỉ tồn tại trong mối liên hệ đưa tới cái chung. Cái đơn nhất chuyển thành cái chung là cái mới ra đời phát triển; cái chung biến thành cái đơn nhất là cái cũ suy tàn. PPL: Muốn tìm cái chung phải xuất phát từ nhiều cái riêng; vận dụng cái chung phải cá biệt hóa vào từng cái riêng.',
            highlight: 'Cái riêng = Cái chung + Cái đơn nhất',
          },
          {
            label: 'Nguyên nhân – Kết quả',
            detail:
              'Nguyên nhân là sự TÁC ĐỘNG LẪN NHAU giữa các mặt tạo ra biến đổi. Nguyên nhân luôn có trước kết quả về thời gian, nhưng không phải mọi cái có trước đều là nguyên nhân (VD: ngày và đêm kế tiếp nhau không phải nhân quả!). Một nguyên nhân sinh nhiều kết quả và ngược lại; kết quả tác động ngược lại nguyên nhân.',
            highlight: 'Không đồng nhất kế tiếp thời gian với nhân quả',
          },
          {
            label: 'Tất nhiên – Ngẫu nhiên',
            detail:
              'Cả tất nhiên và ngẫu nhiên ĐỀU TỒN TẠI KHÁCH QUAN và đều có nguyên nhân của nó (ngẫu nhiên không phải là "vô nhân quả" mà do nguyên nhân bên ngoài, ngẫu hợp tạo nên!). Trong hoạt động kinh doanh: lập chiến lược dựa vào cái tất nhiên, nhưng luôn có quỹ dự phòng rủi ro cho cái ngẫu nhiên.',
            highlight: 'Ngẫu nhiên vẫn có nguyên nhân khách quan',
          },
        ],
        teacherExample:
          'Ví dụ sáng kiến kinh doanh: Ban đầu mô hình giao hàng siêu tốc chỉ có ở 1 startup (Cái đơn nhất), nhờ hiệu quả vượt trội nên toàn ngành học theo trở thành chuẩn mực thị trường (chuyển hóa từ Cái đơn nhất thành Cái chung).',
      },
      {
        heading: '2. Nhóm 3 cặp sau: Nội dung – Hình thức • Bản chất – Hiện tượng • Khả năng – Hiện thực',
        summary:
          'Ba cặp phạm trù sau giúp đi sâu vào kết cấu tổ chức, chiều sâu bản chất và triển vọng biến đổi tương lai của sự vật.',
        bullets: [
          {
            label: 'Nội dung – Hình thức',
            detail:
              'Hình thức trong triết học không chỉ là dáng vẻ bề ngoài mà chủ yếu là CẤU TRÚC, PHƯƠNG THỨC LIÊN KẾT BÊN TRONG của các yếu tố nội dung. Nội dung biến đổi nhanh, hình thức tương đối bền vững hơn nên dễ lạc hậu; khi mâu thuẫn gay gắt phải đổi mới hình thức để giải phóng nội dung ("Bình mới rượu mới", chống bệnh hình thức chủ nghĩa).',
            highlight: 'Hình thức triết học chủ yếu là cấu trúc bên trong',
          },
          {
            label: 'Bản chất – Hiện tượng',
            detail:
              'Bản chất bộc lộ qua hiện tượng; hiện tượng nào cũng biểu hiện bản chất ở mức độ nhất định (kể cả GIẢ TƯỢNG như chiếc đũa thẳng cắm vào cốc nước trông như gãy, hay mặt trời mọc đằng Đông lặn đằng Tây). PPL: Nhận thức không dừng ở hiện tượng bề ngoài mà phải phân tích nhiều hiện tượng để vạch ra bản chất ("Tốt gỗ hơn tốt nước sơn").',
            highlight: 'Giả tượng vẫn là một dạng hiện tượng phản ánh bản chất',
          },
          {
            label: 'Khả năng – Hiện thực',
            detail:
              'Trong tự nhiên, khả năng biến thành hiện thực chủ yếu tự phát qua quy luật khách quan; còn trong XÃ HỘI, bắt buộc phải có thêm hoạt động thực tiễn tự giác của CON NGƯỜI (nhân tố chủ quan). PPL: Căn cứ vào hiện thực chứ không dựa vào khả năng để ra quyết định viển vông, nhưng phải nhận diện đúng khả năng gần/xa để chớp thời cơ.',
            highlight: 'Trong xã hội cần nhân tố chủ quan để biến khả năng thành hiện thực',
          },
        ],
      },
    ],
    recallCards: [
      {
        prompt: 'Giữa Cái riêng và Cái chung, cái nào phong phú hơn, cái nào sâu sắc hơn?',
        keyword: 'Cái riêng phong phú hơn • Cái chung sâu sắc hơn',
        answer:
          'Vì cái riêng ngoài cái chung còn chứa cái đơn nhất nên phong phú hơn; còn cái chung phản ánh thuộc tính bản chất, quy luật lặp lại nên sâu sắc hơn.',
      },
      {
        prompt: 'Cái gì có thể chuyển hóa thành Cái chung trong quá trình phát triển?',
        keyword: 'Cái đơn nhất (KHÔNG phải Cái riêng chuyển thành Cái chung!)',
        answer:
          'Cái riêng và cái chung không chuyển hóa cho nhau; chỉ có cái đơn nhất và cái chung chuyển hóa lẫn nhau trong điều kiện nhất định.',
      },
      {
        prompt: 'Hiện tượng "giả tượng" có phản ánh bản chất của sự vật không?',
        keyword: 'CÓ — phản ánh bản chất dưới hình thức xuyên tạc, ngược chiều',
        answer:
          'Không có hiện tượng nào tách rời hoàn toàn bản chất; giả tượng cũng do chính bản chất kết hợp điều kiện môi trường đặc biệt sinh ra.',
      },
      {
        prompt: 'Trong nhận thức và hành động thực tiễn, ta phải dựa vào cái Tất nhiên hay cái Ngẫu nhiên?',
        keyword: 'Dựa vào cái Tất nhiên, nhưng không bỏ qua cái Ngẫu nhiên',
        answer:
          'Phải vạch ra cái tất nhiên thông qua nghiên cứu nhiều cái ngẫu nhiên, đồng thời luôn có phương án dự phòng cho sự cố ngẫu nhiên.',
      },
    ],
  },
  {
    id: 'lesson-07',
    order: 7,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    title: 'Ba Quy luật Cơ bản của Phép Biện chứng Duy vật',
    subtitle:
      'Trái tim của Chương 2: Quy luật Lượng - Chất (Cách thức), Quy luật Mâu thuẫn (Nguồn gốc, Động lực - Hạt nhân), và Quy luật Phủ định của phủ định (Khuynh hướng).',
    readingMinutes: 11,
    diagramType: 'three-laws',
    goldenKeywords: [
      {
        term: 'Quy luật Lượng – Chất',
        cue: 'Chỉ ra CÁCH THỨC (phương thức) vận động phát triển: Tích lũy Lượng trong Độ → Điểm nút → Bước nhảy → Chất mới.',
      },
      {
        term: 'Quy luật Mâu thuẫn (HẠT NHÂN của PBCDV)',
        cue: 'Chỉ ra NGUỒN GỐC và ĐỘNG LỰC của sự phát triển: Thống nhất tương đối • Đấu tranh tuyệt đối.',
      },
      {
        term: 'Quy luật Phủ định của phủ định',
        cue: 'Chỉ ra KHUYNH HƯỚNG phát triển tiến lên theo đường "XOÁY ỐC" (tính khách quan, phổ biến, kế thừa chọn lọc, ít nhất 2 lần phủ định).',
      },
      {
        term: 'Bệnh Tả khuynh vs Hữu khuynh',
        cue: 'Tả khuynh = nóng vội đốt cháy giai đoạn khi CHƯA đủ lượng • Hữu khuynh = bảo thủ rụt rè không dám bước nhảy khi ĐÃ đủ lượng.',
      },
    ],
    sections: [
      {
        heading: '1. Quy luật Lượng – Chất (Cách thức phát triển)',
        summary:
          'Mọi sự thay đổi về chất đều bắt đầu từ sự tích lũy dần dần về lượng vượt qua giới hạn Độ tại Điểm nút để thực hiện Bước nhảy.',
        bullets: [
          {
            label: 'Chất, Lượng, Độ, Điểm nút, Bước nhảy',
            detail:
              'Chất là tính quy định khách quan vốn có làm sự vật là nó (1 sự vật có NHIỀU chất tùy theo các mối quan hệ cụ thể). Lượng là quy mô, trình độ, nhịp điệu. ĐỘ là khoảng giới hạn mà lượng đổi nhưng chất CHƯA đổi căn bản. ĐIỂM NÚT là giới hạn tột cùng mà tại đó lượng đủ làm đổi chất. BƯỚC NHẢY là giai đoạn chuyển hóa căn bản về chất (toàn bộ/cục bộ, tức thời/dần dần).',
            highlight: 'Trong giới hạn Độ: Lượng đổi, Chất chưa đổi',
          },
          {
            label: 'Chiều ngược lại: Chất mới tác động lại Lượng mới',
            detail:
              'Khi chất mới ra đời, nó không đứng yên mà quy định một LƯỢNG MỚI tương ứng, làm thay đổi quy mô, kết cấu, trình độ và nhịp điệu vận động nhanh hơn của lượng mới.',
            highlight: 'Chất mới thay đổi quy mô & nhịp điệu của lượng',
          },
        ],
        teacherExample:
          'Ví dụ sinh viên NEU: Suốt 4 năm tích lũy đủ 130 tín chỉ + chuẩn đầu ra tiếng Anh là tích lũy LƯỢNG trong giới hạn ĐỘ (vẫn là chất "sinh viên"). Kỳ xét tốt nghiệp đạt đủ chuẩn là ĐIỂM NÚT; lễ nhận bằng cử nhân bước vào thị trường lao động là BƯỚC NHẢY sang chất mới ("cử nhân kinh tế")!',
      },
      {
        heading: '2. Quy luật Mâu thuẫn (Nguồn gốc, Động lực) & Phủ định của phủ định (Khuynh hướng)',
        summary:
          'V.I. Lênin gọi quy luật thống nhất và đấu tranh của các mặt đối lập là "HẠT NHÂN của phép biện chứng", còn quy luật phủ định của phủ định vạch rõ đường xoáy ốc đi lên.',
        bullets: [
          {
            label: 'Mâu thuẫn biện chứng & Phân loại mâu thuẫn',
            detail:
              'Mâu thuẫn biện chứng là sự liên hệ thống nhất và đấu tranh giữa 2 mặt đối lập vừa nương tựa nhau vừa bài trừ nhau trong cùng một sự vật (khác hẳn mâu thuẫn tư duy sai lầm của logic hình thức!). Thống nhất là TƯƠNG ĐỐI, tạm thời (gắn với đứng im); Đấu tranh là TUYỆT ĐỐI (gắn với vận động). Phân loại: Bên trong (quyết định trực tiếp) / Bên ngoài; Cơ bản (suốt quá trình) / Không cơ bản; Chủ yếu (nổi lên hàng đầu ở 1 giai đoạn) / Thứ yếu; Đối kháng / Không đối kháng. Giải quyết mâu thuẫn bằng ĐẤU TRANH chứ không điều hòa!',
            highlight: 'Thống nhất tương đối • Đấu tranh tuyệt đối',
          },
          {
            label: 'Phủ định biện chứng & Đường xoáy ốc',
            detail:
              'Phủ định biện chứng là sự TỰ PHỦ ĐỊNH (tính khách quan) và KẾ THỪA CÓ CHỌN LỌC (lọc bỏ cái lỗi thời, giữ lại và cải biến hạt nhân tích cực). Qua ít nhất 2 lần phủ định biện chứng, sự vật dường như quay lại điểm xuất phát ban đầu nhưng trên cơ sở CAO HƠN hẳn ("đường xoáy ốc": Hạt thóc → Cây lúa [PĐ lần 1] → Bông lúa nhiều hạt thóc mới tốt hơn [PĐ lần 2]).',
            highlight: 'Tự phủ định + Kế thừa chọn lọc + Đường xoáy ốc',
          },
        ],
        methodologyNote:
          'Nhớ kỹ 3 cặp bệnh gắn với 3 quy luật: (1) Lượng - Chất → chống Tả khuynh & Hữu khuynh; (2) Mâu thuẫn → chống Điều hòa mâu thuẫn hoặc đấu tranh cực đoan bất chấp điều kiện; (3) Phủ định của phủ định → chống Phủ định sạch trơn (hư vô chủ nghĩa) & Kế thừa nguyên xi bảo thủ.',
      },
    ],
    recallCards: [
      {
        prompt: 'Quy luật nào được V.I. Lênin xác định là "hạt nhân" của phép biện chứng duy vật?',
        keyword: 'Quy luật thống nhất và đấu tranh của các mặt đối lập (Quy luật mâu thuẫn)',
        answer:
          'Vì quy luật này vạch rõ nguồn gốc và động lực bên trong của mọi sự tự thân vận động, phát triển.',
      },
      {
        prompt: 'Khoảng giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi căn bản về chất của sự vật gọi là gì?',
        keyword: 'Độ',
        answer:
          'Chỉ khi sự tích lũy về lượng đạt tới Điểm nút và thực hiện Bước nhảy thì chất mới thay đổi căn bản.',
      },
      {
        prompt: 'Một chu kỳ phát triển hoàn chỉnh của Quy luật phủ định của phủ định cần ít nhất mấy lần phủ định biện chứng?',
        keyword: 'Ít nhất 2 lần phủ định biện chứng (với 3 giai đoạn)',
        answer:
          'Khẳng định ban đầu → Phủ định lần 1 (chuyển thành mặt đối lập) → Phủ định lần 2 (dường như lặp lại cái ban đầu nhưng ở trình độ cao hơn).',
      },
      {
        prompt: 'Loại mâu thuẫn nào nổi lên hàng đầu và chi phối các mâu thuẫn khác ở một giai đoạn phát triển nhất định?',
        keyword: 'Mâu thuẫn chủ yếu (phân biệt với Mâu thuẫn cơ bản xuyên suốt từ đầu đến cuối!)',
        answer:
          'Mâu thuẫn cơ bản tồn tại suốt quá trình tồn tại của sự vật; còn mâu thuẫn chủ yếu là biểu hiện cụ thể nổi bật nhất trong từng giai đoạn.',
      },
    ],
  },
  {
    id: 'lesson-08',
    order: 8,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    title: 'Lý luận Nhận thức Duy vật Biện chứng: Thực tiễn, Nhận thức & Chân lý',
    subtitle:
      'Ba hình thức và bốn vai trò của Thực tiễn, con đường biện chứng từ Trực quan sinh động đến Tư duy trừu tượng và bốn tính chất của Chân lý.',
    readingMinutes: 10,
    diagramType: 'cognition-cycle',
    goldenKeywords: [
      {
        term: 'Thực tiễn',
        cue: 'Hoạt động VẬT CHẤT - CẢM TÍNH, có tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội (nghiên cứu thuần túy trong đầu KHÔNG phải thực tiễn!).',
      },
      {
        term: '3 Hình thức cơ bản của Thực tiễn',
        cue: 'Sản xuất vật chất (CƠ BẢN, QUAN TRỌNG NHẤT) • Hoạt động chính trị - xã hội (CAO NHẤT) • Thực nghiệm khoa học.',
      },
      {
        term: '4 Vai trò của Thực tiễn đối với Nhận thức',
        cue: 'CƠ SỞ • ĐỘNG LỰC • MỤC ĐÍCH của nhận thức • TIÊU CHUẨN DUY NHẤT kiểm tra chân lý (vừa tuyệt đối vừa tương đối).',
      },
      {
        term: 'Nhận thức Cảm tính vs Nhận thức Lý tính',
        cue: 'Cảm tính (Trực quan sinh động): Cảm giác → Tri giác → Biểu tượng • Lý tính (Tư duy trừu tượng): Khái niệm → Phán đoán → Suy lý.',
      },
      {
        term: '4 Tính chất của Chân lý',
        cue: 'Tính khách quan • Tính tương đối • Tính tuyệt đối • Tính cụ thể ("Không có chân lý trừu tượng, chân lý luôn là cụ thể").',
      },
    ],
    sections: [
      {
        heading: '1. Thực tiễn & Nguyên tắc Thống nhất giữa Lý luận và Thực tiễn',
        summary:
          'Đưa phạm trù Thực tiễn vào lý luận nhận thức là bước ngoặt cách mạng vĩ đại của C.Mác so với toàn bộ chủ nghĩa duy vật trực quan trước đó.',
        bullets: [
          {
            label: 'Bản chất & 3 hình thức của Thực tiễn',
            detail:
              'Thực tiễn là hoạt động vật chất cảm tính có mục đích. Trong 3 hình thức: Sản xuất vật chất là hình thức nguyên thủy và quyết định nhất; Chính trị - xã hội là hình thức cao nhất cải tạo các quan hệ xã hội; Thực nghiệm khoa học ngày càng đóng vai trò đột phá trong CMCN 4.0.',
            highlight: 'SXVC quyết định nhất • CT-XH cao nhất',
          },
          {
            label: 'Tiêu chuẩn Thực tiễn vừa Tuyệt đối vừa Tương đối',
            detail:
              'Tuyệt đối: Thực tiễn là tiêu chuẩn khách quan DUY NHẤT để bác bỏ sai lầm và chứng minh chân lý (không thể lấy lý luận tự chứng minh cho lý luận). Tương đối: Thực tiễn ở mỗi giai đoạn lịch sử luôn có giới hạn và không ngừng biến đổi nên không cho phép biến tri thức đã kiểm nghiệm thành tín điều cứng nhắc.',
            highlight: 'Tiêu chuẩn chân lý vừa tuyệt đối vừa tương đối',
          },
        ],
        teacherExample:
          'Thầy Thuân nhắc: "Học đi đôi với hành". Học lý thuyết kinh tế vĩ mô mà không gắn với dữ liệu thị trường thực tế là mắc BỆNH GIÁO ĐIỀU; ngược lại chỉ buôn bán theo thói quen mánh lới mà coi thường lý luận quản trị, tài chính là mắc BỆNH KINH NGHIỆM CHỦ NGHĨA!',
      },
      {
        heading: '2. Con đường Biện chứng của Nhận thức & Chân lý',
        summary:
          'V.I. Lênin đúc kết: "Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn — đó là con đường biện chứng của sự nhận thức chân lý."',
        bullets: [
          {
            label: 'Giai đoạn 1: Nhận thức Cảm tính (Trực quan sinh động)',
            detail:
              'Phản ánh trực tiếp bề ngoài khi sự vật đang tác động vào giác quan: (1) Cảm giác: phản ánh từng thuộc tính riêng lẻ; (2) Tri giác: hình ảnh trọn vẹn bề ngoài tổng hợp từ nhiều cảm giác; (3) Biểu tượng: hình ảnh sự vật được tái hiện trong trí nhớ khi sự vật không còn trước mắt (khâu trung gian cao nhất của cảm tính chuyển lên lý tính).',
            highlight: 'Cảm giác → Tri giác → Biểu tượng',
          },
          {
            label: 'Giai đoạn 2: Nhận thức Lý tính (Tư duy trừu tượng) & Chân lý',
            detail:
              'Phản ánh gián tiếp, trừu tượng, khái quát bản chất và quy luật bên trong: (1) Khái niệm: phản ánh thuộc tính chung, bản chất; (2) Phán đoán: liên kết các khái niệm để khẳng định/phủ định; (3) Suy lý (suy luận): rút ra tri thức mới từ các phán đoán tiền đề. Nhận thức lý tính phải quay về Thực tiễn kiểm nghiệm để xác lập Chân lý (khách quan, tương đối, tuyệt đối, cụ thể).',
            highlight: 'Khái niệm → Phán đoán → Suy lý → Thực tiễn',
          },
        ],
        methodologyNote:
          'Tuyệt đối hóa nhận thức cảm tính sẽ rơi vào CHỦ NGHĨA DUY CẢM; tuyệt đối hóa nhận thức lý tính tách rời cảm tính sẽ rơi vào CHỦ NGHĨA DUY LÝ.',
      },
    ],
    recallCards: [
      {
        prompt: 'Hình thức nào là khâu cao nhất của nhận thức cảm tính, làm cầu nối chuyển lên nhận thức lý tính?',
        keyword: 'Biểu tượng (chớ nhầm với Khái niệm thuộc nhận thức lý tính!)',
        answer:
          'Biểu tượng tái hiện hình ảnh sự vật trong trí óc khi sự vật không còn tác động trực tiếp vào giác quan.',
      },
      {
        prompt: 'Hình thức nào là cơ bản và quan trọng nhất trong 3 hình thức của hoạt động thực tiễn?',
        keyword: 'Hoạt động sản xuất vật chất',
        answer:
          'Vì không có sản xuất vật chất thì con người không thể tồn tại và không thể có hoạt động chính trị - xã hội hay thực nghiệm khoa học.',
      },
      {
        prompt: 'Chân lý tuyệt đối là gì theo chủ nghĩa duy vật biện chứng?',
        keyword: 'Tổng số vô hạn của các chân lý tương đối trong quá trình phát triển',
        answer:
          'Mỗi chân lý tương đối đều chứa đựng những hạt nhân của chân lý tuyệt đối và tiến dần tới chân lý tuyệt đối.',
      },
      {
        prompt: 'Coi thường lý luận khoa học, chỉ dựa vào vốn kinh nghiệm cá nhân vụn vặt là biểu hiện của bệnh gì?',
        keyword: 'Bệnh kinh nghiệm chủ nghĩa',
        answer:
          'Vi phạm nguyên tắc thống nhất giữa lý luận và thực tiễn (ngược chiều với bệnh giáo điều).',
      },
    ],
  },
  {
    id: 'lesson-09',
    order: 9,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    title: 'Sản xuất Vật chất & Quy luật Quan hệ Sản xuất Phù hợp Trình độ Lực lượng Sản xuất',
    subtitle:
      'Điểm xuất phát của Chủ nghĩa duy vật lịch sử: Cấu trúc Phương thức sản xuất, LLSX, QHSX và quy luật cơ bản nhất của mọi sự vận động xã hội.',
    readingMinutes: 10,
    goldenKeywords: [
      {
        term: 'Cơ sở của sự tồn tại và phát triển xã hội',
        cue: 'SẢN XUẤT VẬT CHẤT (trong 3 loại hình sản xuất: SX vật chất, SX tinh thần, SX ra bản thân con người).',
      },
      {
        term: 'Phương thức sản xuất (PTSX)',
        cue: 'Sự thống nhất biện chứng giữa LỰC LƯỢNG SẢN XUẤT (quan hệ người - tự nhiên) và QUAN HỆ SẢN XUẤT (quan hệ người - người).',
      },
      {
        term: 'Trong LLSX: Yếu tố QUYẾT ĐỊNH NHẤT vs ĐỘNG NHẤT',
        cue: 'QUYẾT ĐỊNH NHẤT / HÀNG ĐẦU = NGƯỜI LAO ĐỘNG • ĐỘNG NHẤT, CÁCH MẠNG NHẤT = CÔNG CỤ LAO ĐỘNG!',
      },
      {
        term: 'Trong QHSX (3 mặt): Mặt QUYẾT ĐỊNH BẢN CHẤT',
        cue: 'QUAN HỆ SỞ HỮU VỀ TƯ LIỆU SẢN XUẤT (quyết định quan hệ tổ chức quản lý và quan hệ phân phối sản phẩm).',
      },
      {
        term: 'Chiều thuận & ngược của Quy luật LLSX – QHSX',
        cue: 'LLSX quyết định QHSX • QHSX tác động trở lại: phù hợp thì thúc đẩy; lạc hậu HOẶC "vượt trước" giả tạo duy ý chí đều KÌM HÃM LLSX!',
      },
    ],
    sections: [
      {
        heading: '1. Sản xuất Vật chất, Phương thức Sản xuất & Cấu trúc LLSX – QHSX',
        summary:
          'Muốn giải thích lịch sử xã hội không được xuất phát từ ý thức con người mà phải xuất phát từ nền sản xuất vật chất hiện thực.',
        bullets: [
          {
            label: 'Cấu trúc Lực lượng sản xuất (Mặt tự nhiên - kỹ thuật của PTSX)',
            detail:
              'Gồm 2 yếu tố: (1) NGƯỜI LAO ĐỘNG (trí lực, thể lực, kỹ năng, kinh nghiệm — là nhân tố hàng đầu, giữ vai trò QUYẾT ĐỊNH NHẤT); (2) TƯ LIỆU SẢN XUẤT gồm Đối tượng lao động (có sẵn trong tự nhiên / đã qua chế biến) và Tư liệu lao động (Công cụ lao động + Phương tiện lao động). Trong đó CÔNG CỤ LAO ĐỘNG là yếu tố ĐỘNG NHẤT, CÁCH MẠNG NHẤT, là thước đo trình độ chinh phục tự nhiên. Ngày nay, KHOA HỌC trở thành LLSX trực tiếp.',
            highlight: 'Người lao động = Quyết định • Công cụ lao động = Động nhất',
          },
          {
            label: 'Cấu trúc Quan hệ sản xuất (Mặt xã hội - kinh tế của PTSX)',
            detail:
              'Gồm 3 mặt thống nhất hữu cơ: (1) Quan hệ sở hữu đối với tư liệu sản xuất (giữ vai trò quyết định bản chất và tính chất của QHSX: ai nắm TLSX người đó nắm quyền chi phối); (2) Quan hệ trong tổ chức và quản lý sản xuất; (3) Quan hệ trong phân phối sản phẩm lao động (kích thích trực tiếp lợi ích người lao động).',
            highlight: '3 mặt QHSX: Sở hữu • Tổ chức quản lý • Phân phối',
          },
        ],
        teacherExample:
          'Câu C.Mác cực hay ra trắc nghiệm ở NEU: "Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì, mà là ở chỗ chúng sản xuất BẰNG CÁI GÌ, với những TƯ LIỆU LAO ĐỘNG (công cụ lao động) nào" (Cối xay gió đưa lại xã hội lãnh chúa phong kiến; cối xay chạy bằng hơi nước đưa lại xã hội nhà tư bản công nghiệp!).',
      },
      {
        heading: '2. Biện chứng giữa LLSX và QHSX & Vận dụng ở Việt Nam',
        summary:
          'Đây là quy luật cơ bản nhất của sự vận động và phát triển lịch sử xã hội loài người qua các thời đại.',
        bullets: [
          {
            label: 'LLSX quyết định QHSX',
            detail:
              'Trình độ của LLSX (trình độ công cụ, người lao động, tổ chức phân công lao động, ứng dụng khoa học) như thế nào thì đòi hỏi QHSX phải như thế ấy. Khi LLSX phát triển đến mức QHSX cũ trở thành "xiềng xích" trói buộc nó, tất yếu nổ ra cách mạng xóa bỏ QHSX cũ, thiết lập QHSX mới phù hợp.',
            highlight: 'LLSX là nội dung • QHSX là hình thức xã hội',
          },
          {
            label: 'Sự tác động trở lại của QHSX & Bài học Đổi mới ở Việt Nam',
            detail:
              'QHSX tác động trở lại LLSX theo 2 hướng: Phù hợp → tạo địa bàn và động lực thúc đẩy LLSX phát triển; Không phù hợp (do quá lạc hậu lỗi thời HOẶC do chủ quan duy ý chí đẩy QHSX "vượt trước" giả tạo khi LLSX còn thấp kém) → đều kìm hãm, phá hoại LLSX. Ở Việt Nam: LLSX còn ở nhiều trình độ khác nhau nên Đảng chủ trương phát triển nền kinh tế thị trường định hướng XHCN NHIỀU HÌNH THỨC SỞ HỮU, NHIỀU THÀNH PHẦN KINH TẾ gắn với đẩy mạnh CNH, HĐH.',
            highlight: 'Kinh tế nhiều thành phần phù hợp đa trình độ LLSX',
          },
        ],
      },
    ],
    recallCards: [
      {
        prompt: 'Trong Lực lượng sản xuất, nhân tố nào giữ vai trò quyết định nhất?',
        keyword: 'Người lao động (cẩn thận bẫy chọn nhầm Công cụ lao động!)',
        answer:
          'Người lao động sáng tạo và sử dụng công cụ nên giữ vai trò quyết định nhất; còn công cụ lao động là yếu tố động nhất, cách mạng nhất.',
      },
      {
        prompt: 'Trong 3 mặt của Quan hệ sản xuất, mặt nào giữ vai trò quyết định bản chất của hai mặt còn lại?',
        keyword: 'Quan hệ sở hữu đối với tư liệu sản xuất',
        answer:
          'Ai nắm quyền sở hữu tư liệu sản xuất chủ yếu thì người đó nắm quyền tổ chức quản lý và quyết định phương thức phân phối sản phẩm.',
      },
      {
        prompt: 'Nếu chủ quan ép thiết lập một Quan hệ sản xuất tiên tiến vượt xa trình độ thấp kém của LLSX thì điều gì xảy ra?',
        keyword: 'Kìm hãm sự phát triển của LLSX (vi phạm quy luật khách quan)',
        answer:
          'Đó chính là bài học thực tiễn trước Đổi mới 1986 khi nóng vội xóa bỏ các thành phần kinh tế phi XHCN khi LLSX còn thủ công phân tán.',
      },
      {
        prompt: 'Ngày nay yếu tố nào đã trở thành "lực lượng sản xuất trực tiếp"?',
        keyword: 'Khoa học (Khoa học - công nghệ và tri thức khoa học)',
        answer:
          'Khoa học thẩm thấu trực tiếp vào người lao động, công cụ thông minh, vật liệu mới và quy trình quản trị sản xuất.',
      },
    ],
  },
  {
    id: 'lesson-10',
    order: 10,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    title: 'Cơ sở Hạ tầng – Kiến trúc Thượng tầng & Hình thái Kinh tế – Xã hội',
    subtitle:
      'Biện chứng giữa Kinh tế (CSHT) và Chính trị (KTTT), học thuyết Hình thái KT-XH và con đường bỏ qua chế độ TBCN ở Việt Nam.',
    readingMinutes: 10,
    diagramType: 'socio-economic-formation',
    goldenKeywords: [
      {
        term: 'Cơ sở hạ tầng (CSHT) trong Triết học ≠ Điện đường trường trạm!',
        cue: 'CSHT = Toàn bộ những QUAN HỆ SẢN XUẤT hợp thành cơ cấu kinh tế của xã hội (QHSX thống trị [quyết định] + QHSX tàn dư + QHSX mầm mống).',
      },
      {
        term: 'Kiến trúc thượng tầng (KTTT)',
        cue: 'Các quan điểm tư tưởng (chính trị, pháp quyền, đạo đức, tôn giáo...) + Các thiết chế tương ứng (NHÀ NƯỚC có quyền lực mạnh nhất!).',
      },
      {
        term: 'Thực chất quan hệ CSHT – KTTT',
        cue: 'Mối quan hệ biện chứng giữa KINH TẾ và CHÍNH TRỊ (Kinh tế quyết định chính trị; Chính trị là biểu hiện tập trung của kinh tế).',
      },
      {
        term: '3 Yếu tố cấu thành Hình thái Kinh tế - Xã hội',
        cue: 'Lực lượng sản xuất + Quan hệ sản xuất (Cơ sở hạ tầng) + Kiến trúc thượng tầng.',
      },
      {
        term: 'Tiến trình Lịch sử - Tự nhiên',
        cue: 'Vận động tuân theo quy luật khách quan: vừa bao hàm phát triển TUẦN TỰ, vừa bao hàm sự BỎ QUA một/vài hình thái KT-XH trong điều kiện cụ thể.',
      },
    ],
    sections: [
      {
        heading: '1. Biện chứng giữa Cơ sở Hạ tầng và Kiến trúc Thượng tầng',
        summary:
          'Cơ sở hạ tầng nào thì sinh ra kiến trúc thượng tầng ấy; đồng thời kiến trúc thượng tầng (đặc biệt là Nhà nước và pháp luật) tác động mạnh mẽ trở lại cơ sở hạ tầng.',
        bullets: [
          {
            label: 'Cấu trúc CSHT và KTTT',
            detail:
              'CSHT gồm 3 loại QHSX: thống trị (đặc trưng cho bản chất CSHT), tàn dư của xã hội cũ và mầm mống của xã hội tương lai. KTTT gồm hệ tư tưởng xã hội và hệ thống thiết chế xã hội tương ứng. Trong XH có giai cấp, bộ phận có quyền lực mạnh nhất trong KTTT là NHÀ NƯỚC; hai hình thái liên hệ trực tiếp nhất với CSHT là CHÍNH TRỊ và PHÁP QUYỀN.',
            highlight: 'Nhà nước = Thiết chế quyền lực mạnh nhất của KTTT',
          },
          {
            label: 'Quan hệ biện chứng & Đường lối Đổi mới ở Việt Nam',
            detail:
              'CSHT quyết định nguồn gốc, cơ cấu, tính chất và sự biến đổi của KTTT. KTTT bảo vệ, duy trì và củng cố CSHT đã sinh ra nó: nếu KTTT tác động cùng chiều quy luật kinh tế thì thúc đẩy phát triển, nếu ngược chiều thì kìm hãm kinh tế. Vì vậy ở Việt Nam: Đảng chủ trương LẤY ĐỔI MỚI KINH TẾ LÀM TRỌNG TÂM, đồng thời từng bước đổi mới chính trị thận trọng, vững chắc.',
            highlight: 'Đổi mới kinh tế là trọng tâm • Chính trị từng bước vững chắc',
          },
        ],
        teacherExample:
          'Bẫy số 1 Chương 3 thầy Thuân luôn cảnh báo: Đề hỏi "Hệ thống đường cao tốc Bắc - Nam, sân bay Long Thành, mạng 5G thuộc phạm trù nào?" → Đó là KẾT CẤU HẠ TẦNG KỸ THUẬT (tư liệu lao động thuộc Lực lượng sản xuất), TUYỆT ĐỐI KHÔNG PHẢI Cơ sở hạ tầng trong triết học Mác - Lênin!',
      },
      {
        heading: '2. Học thuyết Hình thái Kinh tế - Xã hội & Sự vận dụng ở Việt Nam',
        summary:
          'V.I. Lênin khẳng định: Nhờ học thuyết Hình thái KT-XH của C.Mác, lần đầu tiên xã hội học được nâng lên thành một khoa học thực sự.',
        bullets: [
          {
            label: 'Vì sao là một "Quá trình lịch sử - tự nhiên"?',
            detail:
              'Sự vận động thay thế nhau của 5 hình thái KT-XH (Cộng sản nguyên thủy → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Cộng sản chủ nghĩa) không do ý muốn chủ quan hay thần linh sắp đặt mà tuân theo các quy luật khách quan nội tại (LLSX-QHSX, CSHT-KTTT). Tính lịch sử - tự nhiên vừa diễn ra tuần tự ở toàn nhân loại, vừa cho phép một quốc gia cụ thể BỎ QUA một hình thái đã lỗi thời khi có điều kiện khách quan & chủ quan.',
            highlight: 'Tuần tự ở nhân loại • Có thể bỏ qua ở từng quốc gia',
          },
          {
            label: 'Thực chất "Bỏ qua chế độ TBCN" ở Việt Nam (Đại hội IX)',
            detail:
              '(1) Bỏ qua việc xác lập vị trí thống trị của QHSX và KTTT tư bản chủ nghĩa; NHƯNG (2) Tiếp thu, kế thừa những thành tựu mà nhân loại đã đạt được dưới chế độ TBCN, đặc biệt về khoa học - công nghệ và quản lý hiện đại để phát triển nhanh LLSX, xây dựng nền kinh tế hiện đại.',
            highlight: 'Bỏ qua sự thống trị QHSX & KTTT TBCN, kế thừa thành tựu KHCN',
          },
        ],
      },
    ],
    recallCards: [
      {
        prompt: 'Điện, đường, trường, trạm, cầu cống thuộc phạm trù nào trong triết học Mác - Lênin?',
        keyword: 'Tư liệu lao động (Phương tiện lao động) trong Lực lượng sản xuất',
        answer:
          'Không phải Cơ sở hạ tầng! Cơ sở hạ tầng trong triết học Mác - Lênin chỉ bao gồm các Quan hệ sản xuất.',
      },
      {
        prompt: 'Bộ phận nào có quyền lực mạnh nhất và tác động trực tiếp, to lớn nhất trong Kiến trúc thượng tầng của xã hội có giai cấp?',
        keyword: 'Nhà nước',
        answer:
          'Nhà nước là công cụ quyền lực chính trị đặc biệt của giai cấp thống trị về kinh tế.',
      },
      {
        prompt: 'Ba yếu tố cơ bản hợp thành một Hình thái kinh tế - xã hội là gì?',
        keyword: 'Lực lượng sản xuất + Quan hệ sản xuất (CSHT) + Kiến trúc thượng tầng',
        answer:
          'Trong đó LLSX là nền tảng vật chất - kỹ thuật, QHSX là quan hệ kinh tế cơ bản và KTTT là đời sống chính trị - tinh thần.',
      },
      {
        prompt: 'Quá độ lên CNXH bỏ qua chế độ TBCN ở Việt Nam là bỏ qua cái gì?',
        keyword: 'Bỏ qua việc xác lập vị trí thống trị của QHSX và KTTT tư bản chủ nghĩa',
        answer:
          'Đồng thời phải tiếp thu, kế thừa thành tựu khoa học, công nghệ và kinh nghiệm quản lý hiện đại nhân loại đạt được dưới CNTB.',
      },
    ],
  },
  {
    id: 'lesson-11',
    order: 11,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    title: 'Giai cấp, Dân tộc, Nhà nước & Cách mạng Xã hội',
    subtitle:
      'Nguồn gốc sâu xa vs nguồn gốc trực tiếp của Giai cấp, Nhà nước, Cách mạng xã hội và sự phát triển các hình thức cộng đồng người.',
    readingMinutes: 9,
    goldenKeywords: [
      {
        term: 'Đặc trưng QUYẾT ĐỊNH NHẤT phân biệt các Giai cấp (Lênin)',
        cue: 'Khác nhau về QUAN HỆ ĐỐI VỚI VIỆC SỞ HỮU TƯ LIỆU SẢN XUẤT (trong 4 đặc trưng của định nghĩa giai cấp).',
      },
      {
        term: 'Nguồn gốc của Giai cấp: Sâu xa vs Trực tiếp',
        cue: 'Sâu xa = LLSX phát triển làm xuất hiện "của dư" tương đối • Trực tiếp = Sự ra đời của CHẾ ĐỘ TƯ HỮU về TLSX.',
      },
      {
        term: '4 Hình thức cộng đồng người trong lịch sử',
        cue: 'Thị tộc → Bộ lạc → Bộ tộc → Dân tộc (Phương Tây: Dân tộc hình thành gắn với CNTB; Phương Đông/VN: hình thành sớm gắn với dựng nước & giữ nước).',
      },
      {
        term: 'Nguồn gốc & Bản chất của Nhà nước',
        cue: 'Sâu xa = Kinh tế/Tư hữu • Trực tiếp = Mâu thuẫn giai cấp KHÔNG THỂ ĐIỀU HÒA ĐƯỢC • Bản chất = Công cụ thống trị giai cấp.',
      },
      {
        term: 'Cách mạng xã hội (CMXH)',
        cue: 'Sâu xa = Mâu thuẫn LLSX tiến bộ vs QHSX lỗi thời • Trực tiếp = Đấu tranh giai cấp • Vấn đề cơ bản của mọi CMXH = CHÍNH QUYỀN NHÀ NƯỚC.',
      },
    ],
    sections: [
      {
        heading: '1. Giai cấp, Đấu tranh Giai cấp & Quan hệ Giai cấp – Dân tộc',
        summary:
          'Giai cấp không phải hiện tượng vĩnh viễn: nó chỉ ra đời, tồn tại gắn liền với những giai đoạn phát triển lịch sử nhất định của sản xuất.',
        bullets: [
          {
            label: 'Định nghĩa Giai cấp của V.I. Lênin ("Sáng kiến vĩ đại")',
            detail:
              'Các tập đoàn người to lớn khác nhau về: (1) Địa vị trong một hệ thống sản xuất xã hội nhất định; (2) Quan hệ đối với TLSX (QUYẾT ĐỊNH NHẤT); (3) Vai trò trong tổ chức lao động xã hội; (4) Cách thức và quy mô hưởng thụ phần của cải xã hội. Nhờ đó tập đoàn này có thể chiếm đoạt lao động của tập đoàn khác.',
            highlight: 'Sở hữu TLSX quyết định địa vị giai cấp',
          },
          {
            label: 'Đấu tranh giai cấp & Các cộng đồng người (Dân tộc)',
            detail:
              'Đấu tranh giai cấp là ĐỘNG LỰC TRỰC TIẾP, QUAN TRỌNG của lịch sử các xã hội có giai cấp đối kháng, đỉnh cao dẫn tới Cách mạng xã hội. Cộng đồng người phát triển từ Thị tộc → Bộ lạc → Bộ tộc → Dân tộc (5 đặc trưng: lãnh thổ chung, kinh tế thống nhất [quyết định nhất], ngôn ngữ chung, văn hóa - tâm lý chung, nhà nước chung). Ở Việt Nam, giải phóng dân tộc gắn liền với giải phóng giai cấp.',
            highlight: 'Thị tộc → Bộ lạc → Bộ tộc → Dân tộc',
          },
        ],
        methodologyNote:
          'Mẹo phân biệt CỰC HAY THI của thầy Thuân về "Sâu xa vs Trực tiếp": (1) Giai cấp: Sâu xa = LLSX có của dư | Trực tiếp = Chế độ tư hữu TLSX; (2) Nhà nước: Sâu xa = Tư hữu kinh tế | Trực tiếp = Mâu thuẫn giai cấp không thể điều hòa; (3) CMXH: Sâu xa = Mâu thuẫn LLSX - QHSX | Trực tiếp = Đấu tranh giai cấp!',
      },
      {
        heading: '2. Nhà nước & Cách mạng Xã hội',
        summary:
          'Nhà nước là sản phẩm của một xã hội đã phát triển tới một giai đoạn nhất định khi mâu thuẫn giai cấp không thể điều hòa; chính quyền nhà nước là vấn đề cốt tử của mọi cuộc cách mạng.',
        bullets: [
          {
            label: 'Bản chất, 3 Đặc trưng & Chức năng của Nhà nước',
            detail:
              'Nhà nước mang bản chất của giai cấp thống trị về kinh tế. 3 đặc trưng phân biệt Nhà nước với tổ chức thị tộc nguyên thủy: (1) Quản lý cư dân trên một vùng lãnh thổ nhất định; (2) Có hệ thống cơ quan quyền lực chuyên nghiệp mang tính cưỡng chế (quân đội, cảnh sát, tòa án...); (3) Có hệ thống thuế khóa để nuôi bộ máy. Chức năng: Thống trị chính trị (quyết định) & Xã hội; Đối nội (quyết định) & Đối ngoại.',
            highlight: '3 đặc trưng Nhà nước: Lãnh thổ • Quyền lực cưỡng chế • Thuế khóa',
          },
          {
            label: 'Cách mạng xã hội, Tình thế cách mạng & Thời cơ cách mạng',
            detail:
              'CMXH thay đổi căn bản chế độ chính trị - xã hội tiến lên hình thái KT-XH cao hơn (khác với Cải cách chỉ thay đổi bộ phận và Đảo chính chỉ tranh giành quyền lực trong nội bộ giai cấp thống trị). CMXH bùng nổ và thắng lợi khi hội tụ Tình thế cách mạng (khách quan: trên không cai trị nổi như cũ, dưới không chịu sống như cũ, quần chúng sục sôi) + Nhân tố chủ quan chín muồi → tạo nên THỜI CƠ CÁCH MẠNG.',
            highlight: 'Phân biệt CMXH vs Cải cách vs Đảo chính',
          },
        ],
      },
    ],
    recallCards: [
      {
        prompt: 'Nguồn gốc trực tiếp dẫn đến sự ra đời của Nhà nước là gì?',
        keyword: 'Mâu thuẫn giai cấp gay gắt đến mức không thể điều hòa được',
        answer:
          'Nhà nước không phải cơ quan đứng trên các giai cấp để hòa giải, mà là công cụ giữ trật tự theo lợi ích giai cấp thống trị.',
      },
      {
        prompt: 'Vấn đề cơ bản nhất của mọi cuộc cách mạng xã hội là vấn đề gì?',
        keyword: 'Vấn đề giành chính quyền nhà nước',
        answer:
          'Giành chính quyền từ tay giai cấp thống trị lỗi thời về tay giai cấp cách mạng đại biểu cho phương thức sản xuất mới.',
      },
      {
        prompt: 'Đặc điểm đặc thù của sự hình thành dân tộc Việt Nam khác với các dân tộc ở Tây Âu như thế nào?',
        keyword: 'Hình thành rất sớm, gắn với nhu cầu trị thủy và chống ngoại xâm (không gắn với sự ra đời CNTB)',
        answer:
          'Ở Tây Âu dân tộc hình thành khi CNTB xóa bỏ cát cứ phong kiến; còn ở Việt Nam dân tộc hình thành sớm từ thời phong kiến độc lập.',
      },
      {
        prompt: 'Trong chức năng đối nội và đối ngoại của Nhà nước, chức năng nào giữ vai trò quyết định?',
        keyword: 'Chức năng đối nội quyết định chức năng đối ngoại',
        answer:
          'Bản chất chính sách đối ngoại là sự nối dài của chính sách đối nội ra phạm vi quốc tế.',
      },
    ],
  },
  {
    id: 'lesson-12',
    order: 12,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    title: 'Tồn tại Xã hội – Ý thức Xã hội & Triết học về Con người',
    subtitle:
      'Năm biểu hiện tính độc lập tương đối của Ý thức xã hội, bản chất con người là tổng hòa các quan hệ xã hội và vai trò chủ thể lịch sử của Quần chúng nhân dân.',
    readingMinutes: 10,
    diagramType: 'social-consciousness-5',
    goldenKeywords: [
      {
        term: '3 Yếu tố của Tồn tại xã hội (TTXH)',
        cue: 'PHƯƠNG THỨC SẢN XUẤT VẬT CHẤT (cơ bản, quyết định nhất!) + Điều kiện tự nhiên, địa lý + Dân số và mật độ dân số.',
      },
      {
        term: 'Kết cấu Ý thức xã hội (YTXH)',
        cue: 'Theo trình độ: Ý thức thông thường vs Ý thức lý luận • Theo cấp độ tâm lý-tư tưởng: Tâm lý xã hội vs Hệ tư tưởng • 7 Hình thái YTXH.',
      },
      {
        term: '5 Tính độc lập tương đối của YTXH',
        cue: 'Thường lạc hậu hơn • Có thể vượt trước (tư tưởng khoa học) • Có tính kế thừa • Tác động qua lại giữa các hình thái • Tác động trở lại TTXH (QUAN TRỌNG NHẤT).',
      },
      {
        term: 'Bản chất Con người (Luận cương 6 về Feuerbach)',
        cue: '"Trong tính hiện thực của nó, bản chất con người là TỔNG HÒA những quan hệ xã hội" (thống nhất thực thể sinh học & thực thể xã hội).',
      },
      {
        term: 'Chủ thể sáng tạo chân chính ra lịch sử',
        cue: 'QUẦN CHÚNG NHÂN DÂN (hạt nhân cơ bản là những người lao động sản xuất ra của cải vật chất và tinh thần).',
      },
    ],
    sections: [
      {
        heading: '1. Biện chứng giữa Tồn tại Xã hội và Ý thức Xã hội',
        summary:
          'Tồn tại xã hội quyết định ý thức xã hội, nhưng ý thức xã hội không thụ động mà có tính độc lập tương đối rất rõ nét qua 5 biểu hiện.',
        bullets: [
          {
            label: '3 Nguyên nhân làm Ý thức xã hội THƯỜNG lạc hậu hơn Tồn tại xã hội',
            detail:
              '(1) TTXH biến đổi nhanh do hoạt động thực tiễn không ngừng nên YTXH phản ánh không kịp; (2) Sức mạnh bảo thủ, sức ỳ của thói quen, truyền thống, tập quán ăn sâu qua nhiều thế hệ; (3) YTXH gắn với lợi ích của những giai cấp, tập đoàn phản động lỗi thời muốn níu giữ tư tưởng cũ để bảo vệ đặc quyền.',
            highlight: 'Thường lạc hậu (KHÔNG phải luôn luôn lạc hậu!)',
          },
          {
            label: 'Vượt trước, Kế thừa, Tương tác & Tác động trở lại',
            detail:
              'Trong điều kiện nhất định, TƯ TƯỞNG KHOA HỌC TIÊN TIẾN có thể vượt trước TTXH, dự báo tương lai (nhưng suy đến cùng vẫn bắt nguồn từ mầm mống hiện thực trong TTXH!). YTXH tác động trở lại TTXH là biểu hiện QUAN TRỌNG NHẤT của tính độc lập tương đối.',
            highlight: 'Tư tưởng khoa học có thể vượt trước TTXH',
          },
        ],
        teacherExample:
          'Ví dụ thực tế ở Việt Nam: Nền kinh tế đã sang thời đại công nghiệp, chuyển đổi số (TTXH mới), nhưng tâm lý "trọng nam khinh nữ", thói quen sản xuất tiểu nông manh mún hay tục mê tín rải vàng mã vẫn còn tồn đọng → minh chứng sống động cho tính THƯỜNG LẠC HẬU của Ý thức xã hội!',
      },
      {
        heading: '2. Triết học về Con người, Giải phóng Con người & Quần chúng Nhân dân',
        summary:
          'Điểm xuất phát và mục tiêu cao cả nhất của toàn bộ Triết học Mác - Lênin là sự nghiệp giải phóng con người một cách triệt để và toàn diện.',
        bullets: [
          {
            label: 'Con người là thực thể Sinh học – Xã hội',
            detail:
              'Mặt sinh học là tiền đề vật chất tự nhiên tất yếu; mặt xã hội là phương diện ĐẶC TRƯNG BẢN CHẤT phân biệt con người với con vật (con người khác con vật bắt đầu từ khi SẢN XUẤT RA TƯ LIỆU SINH HOẠT của mình). Bản chất con người không phải cái trừu tượng cố hữu của cá nhân riêng lẻ mà trong tính hiện thực của nó là TỔNG HÒA CÁC QUAN HỆ XÃ HỘI. Con người vừa là SẢN PHẨM của lịch sử, vừa là CHỦ THỂ sáng tạo ra lịch sử.',
            highlight: 'Thực thể sinh học - xã hội • Tổng hòa các QHXH',
          },
          {
            label: 'Tha hóa con người & Vai trò của Quần chúng nhân dân vs Lãnh tụ',
            detail:
              'Tha hóa lao động (do chế độ tư hữu TBCN sinh ra) làm sản phẩm lao động và bản thân hành vi lao động quay lại nô dịch người công nhân; giải phóng con người gắn liền xóa bỏ chế độ áp bức bóc lột ("Sự phát triển tự do của mỗi người là điều kiện cho sự phát triển tự do của tất cả mọi người"). QUẦN CHÚNG NHÂN DÂN là chủ thể sáng tạo chân chính ra lịch sử trên 3 mặt: (1) Lực lượng sản xuất cơ bản của xã hội; (2) Động lực cơ bản của mọi cuộc CMXH; (3) Sáng tạo và kiểm chứng các giá trị văn hóa tinh thần. Lãnh tụ/vĩ nhân do phong trào quần chúng sinh ra, có thể thúc đẩy nhanh hoặc làm chậm tiến trình lịch sử nhưng KHÔNG quyết định thay quy luật lịch sử.',
            highlight: 'Quần chúng nhân dân sáng tạo lịch sử • Chống tệ sùng bái cá nhân',
          },
        ],
      },
    ],
    recallCards: [
      {
        prompt: 'Trong 3 yếu tố cấu thành Tồn tại xã hội, yếu tố nào giữ vai trò cơ bản và quyết định nhất?',
        keyword: 'Phương thức sản xuất vật chất',
        answer:
          'Không phải điều kiện tự nhiên địa lý hay mật độ dân số! Phương thức sản xuất quyết định diện mạo đời sống xã hội.',
      },
      {
        prompt: 'Biểu hiện nào là quan trọng nhất trong 5 biểu hiện tính độc lập tương đối của Ý thức xã hội?',
        keyword: 'Sự tác động trở lại của ý thức xã hội đối với tồn tại xã hội',
        answer:
          'Mức độ tác động phụ thuộc vào tính tiến bộ/phản động của tư tưởng và mức độ thâm nhập của tư tưởng vào quần chúng nhân dân.',
      },
      {
        prompt: 'Con người bắt đầu tự phân biệt mình với súc vật ngay khi con người bắt đầu làm gì (theo C.Mác & Ph.Ăngghen)?',
        keyword: 'Bắt đầu sản xuất ra những tư liệu sinh hoạt của mình (lao động sản xuất)',
        answer:
          'Con vật chỉ thu lượm cái có sẵn trong tự nhiên, còn con người chế tạo công cụ sản xuất cải biến tự nhiên.',
      },
      {
        prompt: 'Tuyệt đối hóa vai trò của lãnh tụ, hạ thấp vai trò của quần chúng nhân dân dẫn tới sai lầm gì?',
        keyword: 'Tệ sùng bái cá nhân (lập trường duy tâm về lịch sử)',
        answer:
          'Ngược lại, phủ nhận vai trò tổ chức dẫn dắt của lãnh tụ sẽ rơi vào chủ nghĩa vô chính phủ, tự phát.',
      },
    ],
  },
];

export const CONCEPT_TRAPS: ConceptTrap[] = [
  {
    id: 'trap-01',
    chapter: 'chuong-1',
    title: 'Vấn đề cơ bản của Triết học: "1 vấn đề 2 mặt" vs "2 vấn đề"',
    conceptA: {
      name: '1 Vấn đề cơ bản duy nhất',
      cue: 'Mối quan hệ giữa Tư duy và Tồn tại (Ý thức và Vật chất).',
    },
    conceptB: {
      name: '2 Mặt của vấn đề cơ bản',
      cue: 'Mặt 1: Bản thể luận (cái nào có trước) • Mặt 2: Nhận thức luận (nhận thức được không).',
    },
    commonTrap: 'Đề gài: "Triết học có hai vấn đề cơ bản là bản thể luận và nhận thức luận." → SAI!',
    quickTip: 'Thấy "2 vấn đề cơ bản" là gạch ngay, chỉ đúng khi viết "1 vấn đề cơ bản gồm 2 mặt".',
  },
  {
    id: 'trap-02',
    chapter: 'chuong-1',
    title: 'Chủ nghĩa Duy tâm Chủ quan vs Chủ nghĩa Duy tâm Khách quan',
    conceptA: {
      name: 'Duy tâm Chủ quan (Berkeley, Hume)',
      cue: 'Thổi phồng cảm giác, tâm thức, "cái tôi" tồn tại ngay BÊN TRONG con người.',
    },
    conceptB: {
      name: 'Duy tâm Khách quan (Plato, Hegel)',
      cue: 'Thừa nhận Ý niệm, Tinh thần tuyệt đối, Trời/Đạo tồn tại BÊN NGOÀI, có trước con người.',
    },
    commonTrap: 'Thấy chữ "khách quan" trong Duy tâm khách quan tưởng là thừa nhận vật chất khách quan!',
    quickTip: 'Cảm giác cá nhân ("Người buồn cảnh vui đâu") = Chủ quan • Ý niệm/Mệnh trời = Khách quan.',
  },
  {
    id: 'trap-03',
    chapter: 'chuong-1',
    title: 'Nguồn gốc lý luận của Chủ nghĩa Mác vs Nguồn gốc lý luận TRỰC TIẾP của Triết học Mác',
    conceptA: {
      name: 'Chủ nghĩa Mác nói chung (3 bộ phận)',
      cue: 'Triết học cổ điển Đức + KTCT cổ điển Anh + CNXH không tưởng Pháp & Anh.',
    },
    conceptB: {
      name: 'Riêng Triết học Mác (trực tiếp)',
      cue: 'Chỉ kế thừa trực tiếp TRIẾT HỌC CỔ ĐIỂN ĐỨC (PBC của Hegel & CNDV của Feuerbach).',
    },
    commonTrap: 'Đề hỏi nguồn gốc lý luận TRỰC TIẾP của TRIẾT HỌC Mác nhưng lại khoanh cả Anh và Pháp.',
    quickTip: 'Đọc kỹ chủ ngữ câu hỏi là "Chủ nghĩa Mác" (3 nguồn) hay "Triết học Mác" (Triết học Đức).',
  },
  {
    id: 'trap-04',
    chapter: 'chuong-2a',
    title: 'Phạm trù Vật chất vs Vật thể cụ thể',
    conceptA: {
      name: 'Vật chất (Phạm trù triết học)',
      cue: 'Chỉ toàn bộ thực tại khách quan nói chung: vô hạn, vô tận, không sinh ra và không mất đi.',
    },
    conceptB: {
      name: 'Vật thể (Dạng vật chất cụ thể)',
      cue: 'Cái bàn, nguyên tử, ngôi sao...: hữu hạn, có sinh ra, biến đổi và chuyển hóa sang dạng khác.',
    },
    commonTrap: 'Đồng nhất vật chất với nguyên tử hoặc khối lượng (sai lầm của CNDV siêu hình TK XVII-XVIII).',
    quickTip: 'Vật thể có sinh có diệt; Vật chất (thực tại khách quan) không sinh không diệt.',
  },
  {
    id: 'trap-05',
    chapter: 'chuong-2a',
    title: 'PHƯƠNG THỨC tồn tại vs HÌNH THỨC tồn tại của Vật chất',
    conceptA: {
      name: 'Phương thức tồn tại của vật chất',
      cue: 'VẬN ĐỘNG (cách thức mà vật chất tồn tại và tự biểu hiện sự tồn tại của mình).',
    },
    conceptB: {
      name: 'Hình thức tồn tại của vật chất',
      cue: 'KHÔNG GIAN và THỜI GIAN (quảng tính 3 chiều và trường tính 1 chiều).',
    },
    commonTrap: 'Đề tráo chữ: "Không gian và thời gian là phương thức tồn tại của vật chất" → SAI!',
    quickTip: 'Nhớ khẩu quyết: Phương thức = Vận động • Hình thức = Không gian & Thời gian.',
  },
  {
    id: 'trap-06',
    chapter: 'chuong-2a',
    title: 'Thuộc tính Phản ánh vs Ý thức',
    conceptA: {
      name: 'Phản ánh',
      cue: 'Thuộc tính phổ biến của MỌI DẠNG VẬT CHẤT (từ viên đá vô cơ đến bộ óc người).',
    },
    conceptB: {
      name: 'Ý thức',
      cue: 'Hình thức phản ánh CAO NHẤT chỉ riêng có ở BỘ ÓC CON NGƯỜI xã hội.',
    },
    commonTrap: 'Đề gài: "Ý thức là thuộc tính phổ biến của mọi dạng vật chất" → SAI!',
    quickTip: 'Mọi vật chất đều có Phản ánh; chỉ bộ óc con người xã hội mới có Ý thức.',
  },
  {
    id: 'trap-07',
    chapter: 'chuong-2a',
    title: 'Nguồn gốc Tự nhiên vs Nguồn gốc Xã hội của Ý thức',
    conceptA: {
      name: 'Nguồn gốc Tự nhiên (Điều kiện cần)',
      cue: 'Bộ óc con người + Thế giới khách quan tác động (nguồn gốc sâu xa).',
    },
    conceptB: {
      name: 'Nguồn gốc Xã hội (Điều kiện đủ)',
      cue: 'Lao động và Ngôn ngữ — quyết định TRỰC TIẾP sự ra đời của ý thức.',
    },
    commonTrap: 'Hỏi yếu tố nào quyết định TRỰC TIẾP sự hình thành ý thức lại khoanh nhầm "Bộ óc người".',
    quickTip: 'Quyết định trực tiếp sự ra đời ý thức = Nguồn gốc xã hội (trong đó Lao động là cốt tử nhất).',
  },
  {
    id: 'trap-08',
    chapter: 'chuong-2a',
    title: 'Vận động nói chung vs Sự phát triển',
    conceptA: {
      name: 'Vận động',
      cue: 'MỌI sự biến đổi nói chung (cả tiến lên, thụt lùi, tuần hoàn lặp lại).',
    },
    conceptB: {
      name: 'Phát triển',
      cue: 'Chỉ khuynh hướng vận động ĐI LÊN từ thấp đến cao, cái mới tiến bộ thay thế cái cũ.',
    },
    commonTrap: '"Mọi sự vận động đều là sự phát triển" → SAI!',
    quickTip: 'Phát triển là trường hợp đặc biệt (nhánh đi lên) của vận động.',
  },
  {
    id: 'trap-09',
    chapter: 'chuong-2a',
    title: 'Quan điểm Toàn diện vs Chủ nghĩa Chiết trung vs Thuật Ngụy biện',
    conceptA: {
      name: 'Quan điểm Toàn diện biện chứng',
      cue: 'Xem xét đầy đủ mọi mối liên hệ NHƯNG chỉ rõ đâu là mối liên hệ cơ bản, trọng tâm.',
    },
    conceptB: {
      name: 'Chiết trung & Ngụy biện',
      cue: 'Chiết trung = cào bằng ngang nhau không có trọng tâm • Ngụy biện = cố tình đánh tráo phụ thành chính.',
    },
    commonTrap: 'Tưởng "chia đều nguồn lực bằng nhau cho mọi việc" là thực hiện quan điểm toàn diện.',
    quickTip: 'Toàn diện phải CÓ TRỌNG TÂM; cào bằng là Chiết trung; tráo đổi cố ý là Ngụy biện.',
  },
  {
    id: 'trap-10',
    chapter: 'chuong-2b',
    title: 'Cái Riêng vs Cái Chung vs Cái Đơn Nhất',
    conceptA: {
      name: 'Cái Riêng (Toàn bộ)',
      cue: 'Phong phú, đa dạng hơn Cái chung (Cái riêng = Cái chung + Cái đơn nhất).',
    },
    conceptB: {
      name: 'Cái Chung (Bộ phận bản chất)',
      cue: 'Sâu sắc, bản chất hơn Cái riêng; có thể chuyển hóa qua lại với CÁI ĐƠN NHẤT.',
    },
    commonTrap: 'Tưởng theo nghĩa đời thường "cái chung lớn hơn, bao chứa cái riêng" và "cái riêng chuyển thành cái chung".',
    quickTip: 'Cái chung nằm TRONG cái riêng • Chỉ Cái đơn nhất ↔ Cái chung chuyển hóa cho nhau!',
  },
  {
    id: 'trap-11',
    chapter: 'chuong-2b',
    title: 'Nguyên nhân vs Nguyên cớ vs Điều kiện',
    conceptA: {
      name: 'Nguyên nhân',
      cue: 'Sự tương tác nội tại TRỰC TIẾP SINH RA kết quả.',
    },
    conceptB: {
      name: 'Điều kiện & Nguyên cớ',
      cue: 'Điều kiện chỉ xúc tác giúp nguyên nhân phát tác; Nguyên cớ là sự việc bề ngoài che đậy nguyên nhân thật.',
    },
    commonTrap: '"Mọi hiện tượng xuất hiện trước về mặt thời gian đều là nguyên nhân của hiện tượng sau" → SAI!',
    quickTip: 'Có trước + trực tiếp sản sinh mới là Nguyên nhân (Đông qua Xuân tới không phải Đông sinh ra Xuân).',
  },
  {
    id: 'trap-12',
    chapter: 'chuong-2b',
    title: 'Vị trí 3 Quy luật cơ bản: Cách thức vs Nguồn gốc vs Khuynh hướng',
    conceptA: {
      name: 'Lượng - Chất & Phủ định của phủ định',
      cue: 'Lượng - Chất = CÁCH THỨC (phương thức) • Phủ định của phủ định = KHUYNH HƯỚNG (xoáy ốc).',
    },
    conceptB: {
      name: 'Quy luật Mâu thuẫn (Hạt nhân)',
      cue: 'Chỉ ra NGUỒN GỐC và ĐỘNG LỰC bên trong của sự vận động, phát triển.',
    },
    commonTrap: 'Đề đảo chéo 3 từ khóa Cách thức, Nguồn gốc/Động lực và Khuynh hướng giữa 3 quy luật.',
    quickTip: 'Học thuộc lòng 6 chữ vàng: Lượng-Chất = Cách thức • Mâu thuẫn = Nguồn gốc • Phủ định = Khuynh hướng.',
  },
  {
    id: 'trap-13',
    chapter: 'chuong-2b',
    title: 'Bệnh Tả khuynh vs Bệnh Hữu khuynh (Quy luật Lượng - Chất)',
    conceptA: {
      name: 'Bệnh Tả khuynh',
      cue: 'Chủ quan, NÓNG VỘI, đốt cháy giai đoạn muốn thực hiện bước nhảy khi CHƯA tích lũy đủ lượng.',
    },
    conceptB: {
      name: 'Bệnh Hữu khuynh',
      cue: 'BẢO THỦ, trì trệ, rụt rè không dám thực hiện bước nhảy dù lượng ĐÃ tích lũy đủ đến điểm nút.',
    },
    commonTrap: 'Sinh viên rất hay nhớ ngược Tả với Hữu khi vào phòng thi 38 giây/câu.',
    quickTip: 'Tả = Tăng tốc quá đà (Nóng vội) • Hữu = Hãm phanh đứng yên (Bảo thủ).',
  },
  {
    id: 'trap-14',
    chapter: 'chuong-2b',
    title: 'Thống nhất vs Đấu tranh của các mặt đối lập',
    conceptA: {
      name: 'Sự Thống nhất của các mặt đối lập',
      cue: 'Có tính TƯƠNG ĐỐI, tạm thời, có điều kiện (gắn với trạng thái đứng im tương đối).',
    },
    conceptB: {
      name: 'Sự Đấu tranh của các mặt đối lập',
      cue: 'Có tính TUYỆT ĐỐI, vĩnh viễn (gắn với tính tuyệt đối của sự vận động).',
    },
    commonTrap: 'Đề đảo ngược: "Thống nhất là tuyệt đối, đấu tranh là tương đối" → SAI!',
    quickTip: 'Thống nhất = Đứng im = Tương đối • Đấu tranh = Vận động = Tuyệt đối.',
  },
  {
    id: 'trap-15',
    chapter: 'chuong-2b',
    title: 'Biểu tượng (Cảm tính) vs Khái niệm (Lý tính)',
    conceptA: {
      name: 'Biểu tượng',
      cue: 'Hình thức CAO NHẤT của NHẬN THỨC CẢM TÍNH (hình ảnh bề ngoài lưu giữ trong trí nhớ).',
    },
    conceptB: {
      name: 'Khái niệm',
      cue: 'Hình thức ĐẦU TIÊN của NHẬN THỨC LÝ TÍNH (phản ánh thuộc tính chung, bản chất).',
    },
    commonTrap: 'Xếp nhầm "Biểu tượng" vào giai đoạn Tư duy trừu tượng (nhận thức lý tính).',
    quickTip: 'Cảm tính: Cảm giác - Tri giác - Biểu tượng • Lý tính: Khái niệm - Phán đoán - Suy lý.',
  },
  {
    id: 'trap-16',
    chapter: 'chuong-3',
    title: 'Trong Lực lượng sản xuất: Yếu tố QUYẾT ĐỊNH NHẤT vs Yếu tố ĐỘNG NHẤT',
    conceptA: {
      name: 'Người lao động',
      cue: 'Nhân tố HÀNG ĐẦU, giữ vai trò QUYẾT ĐỊNH NHẤT trong lực lượng sản xuất.',
    },
    conceptB: {
      name: 'Công cụ lao động',
      cue: 'Yếu tố ĐỘNG NHẤT, CÁCH MẠNG NHẤT và là thước đo trình độ chinh phục tự nhiên.',
    },
    commonTrap: 'Đề hỏi "nhân tố giữ vai trò quyết định nhất trong LLSX" lại khoanh "Công cụ lao động"!',
    quickTip: 'Hỏi QUYẾT ĐỊNH NHẤT → Người lao động • Hỏi ĐỘNG NHẤT / CÁCH MẠNG NHẤT → Công cụ lao động.',
  },
  {
    id: 'trap-17',
    chapter: 'chuong-3',
    title: 'Cơ sở Hạ tầng (Triết học) vs Kết cấu Hạ tầng Kỹ thuật (Đời thường)',
    conceptA: {
      name: 'Cơ sở hạ tầng (Triết học Mác - Lênin)',
      cue: 'Toàn bộ các QUAN HỆ SẢN XUẤT hợp thành cơ cấu kinh tế (thống trị, tàn dư, mầm mống).',
    },
    conceptB: {
      name: 'Điện, đường, trường, trạm, cảng biển',
      cue: 'Là kết cấu hạ tầng kỹ thuật → thuộc TƯ LIỆU LAO ĐỘNG trong Lực lượng sản xuất!',
    },
    commonTrap: 'Bẫy kinh điển nhất Chương 3: cho cầu đường, viễn thông thuộc Cơ sở hạ tầng triết học.',
    quickTip: 'CSHT triết học = 100% là Quan hệ sản xuất (kinh tế), KHÔNG có bê tông sắt thép nào ở đây!',
  },
  {
    id: 'trap-18',
    chapter: 'chuong-3',
    title: 'Nguồn gốc Sâu xa vs Nguồn gốc Trực tiếp (Giai cấp • Nhà nước • CMXH)',
    conceptA: {
      name: 'Nguồn gốc Sâu xa (Kinh tế / LLSX)',
      cue: 'Giai cấp: LLSX có của dư • Nhà nước: Kinh tế tư hữu • CMXH: Mâu thuẫn LLSX vs QHSX.',
    },
    conceptB: {
      name: 'Nguồn gốc Trực tiếp (Xã hội / Giai cấp)',
      cue: 'Giai cấp: Chế độ tư hữu TLSX • Nhà nước: Mâu thuẫn giai cấp không điều hòa • CMXH: Đấu tranh giai cấp.',
    },
    commonTrap: 'Trộn lẫn hai chữ "sâu xa" và "trực tiếp" giữa 3 phạm trù lớn của Chương 3.',
    quickTip: 'Sâu xa luôn nằm ở LLSX / Kinh tế • Trực tiếp luôn nằm ở Tư hữu / Xung đột giai cấp.',
  },
  {
    id: 'trap-19',
    chapter: 'chuong-3',
    title: 'Ý thức xã hội "THƯỜNG lạc hậu" vs "LUÔN LUÔN lạc hậu"',
    conceptA: {
      name: 'Thường lạc hậu hơn Tồn tại xã hội',
      cue: 'ĐÚNG — phần lớn tâm lý, tập quán, hệ tư tưởng cũ biến đổi chậm hơn đời sống vật chất.',
    },
    conceptB: {
      name: 'Có thể vượt trước Tồn tại xã hội',
      cue: 'ĐÚNG với các TƯ TƯỞNG KHOA HỌC, TIÊN TIẾN dự báo đúng tương lai.',
    },
    commonTrap: '"Ý thức xã hội luôn luôn biến đổi chậm hơn tồn tại xã hội trong mọi trường hợp" → SAI!',
    quickTip: 'Thấy chữ tuyệt đối hóa "luôn luôn lạc hậu" là SAI vì còn tính vượt trước của tư tưởng khoa học.',
  },
  {
    id: 'trap-20',
    chapter: 'chuong-3',
    title: 'Vai trò Quần chúng nhân dân vs Vai trò Lãnh tụ / Vĩ nhân',
    conceptA: {
      name: 'Quần chúng nhân dân',
      cue: 'Lực lượng QUYẾT ĐỊNH, chủ thể sáng tạo chân chính ra lịch sử.',
    },
    conceptB: {
      name: 'Lãnh tụ / Cá nhân kiệt xuất',
      cue: 'Định hướng, tổ chức, thúc đẩy nhanh hoặc kìm hãm tiến trình, KHÔNG làm thay quy luật lịch sử.',
    },
    commonTrap: '"Vĩ nhân, lãnh tụ là người quyết định chiều hướng phát triển của lịch sử" → Duy tâm lịch sử (SAI)!',
    quickTip: 'Quần chúng nhân dân = Quyết định sáng tạo lịch sử • Lãnh tụ = Tổ chức dẫn dắt phong trào.',
  },
];

export const METHODOLOGY_DISEASES: MethodologyDisease[] = [
  {
    id: 'dis-01',
    name: 'Bệnh chủ quan duy ý chí',
    violatedPrinciple: 'Nguyên tắc tôn trọng tính khách quan (Quan hệ Vật chất – Ý thức)',
    manifestation:
      'Tuyệt đối hóa vai trò của ý chí, tình cảm, mong muốn chủ quan; đề ra mục tiêu, chính sách bất chấp điều kiện vật chất thực tế và quy luật khách quan.',
    remedy:
      'Mọi chủ trương, kế hoạch phải xuất phát từ hiện thực khách quan, tôn trọng và hành động đúng theo quy luật khách quan.',
  },
  {
    id: 'dis-02',
    name: 'Bệnh thụ động, trông chờ, ỷ lại',
    violatedPrinciple: 'Nguyên tắc phát huy tính năng động chủ quan (Quan hệ Vật chất – Ý thức)',
    manifestation:
      'Hạ thấp vai trò tích cực sáng tạo của ý thức; đổ lỗi hoàn toàn cho hoàn cảnh khách quan, ngồi chờ thời cơ mà không nỗ lực học tập, cải tạo thực tiễn.',
    remedy:
      'Nâng cao tri thức khoa học, rèn luyện bản lĩnh, ý chí tự lực tự cường để chủ động cải biến hoàn cảnh trong khuôn khổ quy luật.',
  },
  {
    id: 'dis-03',
    name: 'Bệnh phiến diện, một chiều',
    violatedPrinciple: 'Quan điểm toàn diện (Nguyên lý về mối liên hệ phổ biến)',
    manifestation:
      'Chỉ nhìn thấy một mặt, một mối liên hệ bề ngoài hay tức thời rồi vội vã quy chụp bản chất toàn bộ sự vật ("thầy bói xem voi").',
    remedy:
      'Phải đặt sự vật trong tổng thể các mặt, các mối liên hệ trực tiếp và gián tiếp để đánh giá khách quan.',
  },
  {
    id: 'dis-04',
    name: 'Chủ nghĩa chiết trung (Bình quân chủ nghĩa)',
    violatedPrinciple: 'Quan điểm toàn diện có trọng tâm & Quan điểm lịch sử - cụ thể',
    manifestation:
      'Kết hợp vô nguyên tắc các mặt đối lập hoặc cào bằng dàn trải mọi mối liên hệ ngang nhau, không phân biệt được đâu là khâu trọng tâm, chủ yếu.',
    remedy:
      'Trong tổng thể các mối liên hệ phải phân loại và xác định đúng khâu then chốt, mặt bản chất ở từng giai đoạn cụ thể.',
  },
  {
    id: 'dis-05',
    name: 'Thuật ngụy biện',
    violatedPrinciple: 'Quan điểm toàn diện & Tính khách quan của nhận thức',
    manifestation:
      'Cố ý đánh tráo mối liên hệ thứ yếu, ngẫu nhiên, bề ngoài thành mối liên hệ cơ bản, bản chất nhằm che đậy sai lầm hoặc dẫn dắt sai sự thật ("đánh bùn sang ao").',
    remedy:
      'Giữ vững tính trung thực khách quan khoa học, phân tích đúng bản chất và nguyên nhân thực sự của sự việc.',
  },
  {
    id: 'dis-06',
    name: 'Bệnh bảo thủ, trì trệ, định kiến',
    violatedPrinciple: 'Quan điểm phát triển (Nguyên lý về sự phát triển)',
    manifestation:
      'Nhìn sự vật đứng yên bất biến, khư khư giữ cách làm cũ đã lỗi thời, ác cảm với cái mới hoặc đánh giá con người mãi theo lỗi lầm quá khứ.',
    remedy:
      'Nhìn nhận sự vật trong xu hướng tự đổi mới đi lên; nhạy bén phát hiện, cổ vũ và tạo điều kiện cho cái mới hợp quy luật phát triển.',
  },
  {
    id: 'dis-07',
    name: 'Bệnh tả khuynh (Nóng vội, đốt cháy giai đoạn)',
    violatedPrinciple: 'Quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất',
    manifestation:
      'Chưa kiên trì tích lũy đủ về lượng đến điểm nút đã nôn nóng muốn thực hiện ngay bước nhảy về chất (VD: học vẹt 1 đêm đòi giỏi ngoại ngữ, ép công nghiệp hóa khi chưa có cơ sở vật chất).',
    remedy:
      'Kiên trì tích lũy từng bước vững chắc về lượng trong giới hạn Độ cho tới khi chín muồi tại Điểm nút.',
  },
  {
    id: 'dis-08',
    name: 'Bệnh hữu khuynh (Rụt rè, ngại đổi mới)',
    violatedPrinciple: 'Quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến sự thay đổi về chất',
    manifestation:
      'Khi lượng đã tích lũy đủ đến điểm nút và thời cơ đã chín muồi nhưng vẫn do dự, cầu toàn, không dám quyết đoán thực hiện bước nhảy để chuyển sang chất mới.',
    remedy:
      'Khi đã hội đủ điều kiện lượng tại điểm nút phải có bản lĩnh quyết tâm thực hiện bước nhảy kịp thời để tạo đột phá.',
  },
  {
    id: 'dis-09',
    name: 'Bệnh giáo điều & Bệnh kinh nghiệm chủ nghĩa',
    violatedPrinciple: 'Nguyên tắc thống nhất giữa Lý luận và Thực tiễn (và Cái chung – Cái riêng)',
    manifestation:
      'Giáo điều: tuyệt đối hóa sách vở, sao chép rập khuôn mô hình nước ngoài tách rời thực tiễn cụ thể. Kinh nghiệm chủ nghĩa: coi thường lý luận khoa học, tự mãn với vốn kinh nghiệm cá nhân manh mún.',
    remedy:
      'Học đi đôi với hành; lý luận phải liên hệ thực tiễn và cá biệt hóa linh hoạt theo điều kiện lịch sử - cụ thể; thực tiễn phải được soi sáng bởi lý luận khoa học.',
  },
];

