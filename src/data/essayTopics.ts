import { EssayTopic } from '../types/study';

/**
 * 14 Câu hỏi Tự luận trọng tâm (Chuẩn Giáo trình Triết học Mác - Lênin
 * dành cho bậc đại học hệ không chuyên lý luận chính trị — bản bìa màu tím mới nhất,
 * NXB Chính trị Quốc gia Sự thật, 2021).
 */
export const ESSAY_TOPICS: EssayTopic[] = [
  {
    id: 'essay-01',
    order: 1,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    lessonId: 'lesson-01',
    title: 'Vấn đề cơ bản của triết học, tại sao lại là vấn đề cơ bản?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày nội dung vấn đề cơ bản của triết học theo Giáo trình Triết học Mác - Lênin (hệ không chuyên). Giải thích tại sao mối quan hệ giữa vật chất và ý thức lại là vấn đề cơ bản của mọi triết học?',
    keyConcepts: [
      {
        term: 'Vấn đề cơ bản của triết học (Ph.Ăngghen)',
        definition:
          'Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại (hay giữa ý thức và vật chất, giữa tinh thần và giới tự nhiên).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Nội dung hai mặt của vấn đề cơ bản của triết học',
        points: [
          'Mặt thứ nhất (Bản thể luận): Trả lời câu hỏi giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào? Giải quyết mặt này chia các nhà triết học thành Chủ nghĩa duy vật (vật chất có trước, quyết định ý thức), Chủ nghĩa duy tâm (ý thức có trước, quyết định vật chất — gồm duy tâm chủ quan và duy tâm khách quan) và Nhị nguyên luận.',
          'Mặt thứ hai (Nhận thức luận): Trả lời câu hỏi con người có khả năng nhận thức được thế giới hay không? Giải quyết mặt này chia thành Khả tri luận (thuyết có thể biết), Bất khả tri luận (thuyết không thể biết) và Hoài nghi luận.',
        ],
      },
      {
        heading: '2. Tại sao mối quan hệ giữa vật chất và ý thức lại là vấn đề cơ bản của triết học?',
        points: [
          'Thứ nhất, mọi sự vật, hiện tượng trong thế giới vô cùng phong phú nhưng xét đến cùng đều quy về hai hiện tượng rộng lớn nhất là hiện tượng vật chất và hiện tượng tinh thần (ý thức). Không có hiện tượng nào nằm ngoài hai lĩnh vực này.',
          'Thứ hai, đây là vấn đề nền tảng và là điểm xuất phát để giải quyết tất cả các vấn đề triết học khác (từ tự nhiên, xã hội đến tư duy con người).',
          'Thứ ba, cách giải quyết vấn đề này là tiêu chuẩn khách quan duy nhất để xác định lập trường thế giới quan (duy vật hay duy tâm, khả tri hay bất khả tri) của mọi nhà triết học và học thuyết triết học trong lịch sử.',
        ],
      },
    ],
    methodology: [
      'Xác lập lập trường thế giới quan duy vật biện chứng: luôn giải thích thế giới từ cơ sở vật chất khách quan, không tin vào lực lượng siêu nhiên thần bí.',
      'Kiên định lập trường khả tri luận: tin tưởng vào khả năng nhận thức khoa học của con người trong khám phá quy luật tự nhiên và xã hội.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Đường lối đổi mới kinh tế ở Việt Nam xuất phát từ thực tại vật chất, điều kiện kinh tế - xã hội khách quan của đất nước thay vì duy ý chí chủ quan.',
      ],
      neuStudent: [
        'Sinh viên NEU khi phân tích các vấn đề kinh tế, tài chính cần bám sát số liệu thực tế khách quan và quy luật thị trường, tránh cảm tính hay mê tín may rủi.',
      ],
    },
    scoringTips:
      'Giáo trình bản màu tím nhấn mạnh: Chỉ có MỘT vấn đề cơ bản gồm HAI mặt; cần nêu đủ 3 lý do giải thích vì sao đây là vấn đề cơ bản.',
  },
  {
    id: 'essay-02',
    order: 2,
    chapter: 'chuong-1',
    chapterLabel: 'Chương 1',
    lessonId: 'lesson-01',
    title: 'Chủ nghĩa duy vật có mấy hình thức? Hình thức nào phát triển cao nhất? Vì sao?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Chủ nghĩa duy vật trong lịch sử đã phát triển qua mấy hình thức cơ bản? Hình thức nào phát triển cao nhất? Phân tích vì sao.',
    keyConcepts: [
      {
        term: 'Chủ nghĩa duy vật',
        definition:
          'Trường phái triết học giải quyết mặt thứ nhất vấn đề cơ bản của triết học theo hướng khẳng định vật chất là tính thứ nhất (có trước, quyết định), ý thức là tính thứ hai (có sau, bị quyết định).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Ba hình thức cơ bản của Chủ nghĩa duy vật trong lịch sử (theo Giáo trình bản tím)',
        points: [
          'Hình thức 1 — Chủ nghĩa duy vật chất phác (thời cổ đại): Thừa nhận tính thứ nhất của vật chất, lấy bản thân giới tự nhiên để giải thích tự nhiên, không viện đến thần linh. Tuy nhiên còn mang nặng tính trực quan, ngây thơ, đồng nhất vật chất với một hay một vài dạng vật thể cụ thể (nước, lửa, không khí, nguyên tử...).',
          'Hình thức 2 — Chủ nghĩa duy vật siêu hình (thế kỷ XV – XVIII, đỉnh cao thế kỷ XVII – XVIII): Chịu ảnh hưởng mạnh của cơ học cổ điển; góp phần lớn đẩy lùi thế giới quan duy tâm, tôn giáo trung cổ. Hạn chế là nhìn thế giới như một cỗ máy khổng lồ cô lập, tĩnh tại, không vận động phát triển nội tại và "duy vật nửa vời" (duy tâm khi giải thích xã hội).',
          'Hình thức 3 — Chủ nghĩa duy vật biện chứng (từ những năm 40 của thế kỷ XIX): Do C.Mác và Ph.Ăngghen xây dựng, sau đó V.I. Lênin bảo vệ và phát triển.',
        ],
      },
      {
        heading: '2. Hình thức phát triển cao nhất là Chủ nghĩa duy vật biện chứng — Vì sao?',
        points: [
          'Kế thừa tinh hoa các học thuyết triết học trước đó và sử dụng triệt để thành tựu của khoa học đương đại, khắc phục được hạn chế trực quan ngây thơ của CNDV cổ đại và hạn chế máy móc, siêu hình của CNDV cận đại.',
          'Thống nhất hữu cơ giữa chủ nghĩa duy vật với phép biện chứng, phản ánh đúng đắn hiện thực khách quan trong mối liên hệ phổ biến và sự phát triển không ngừng.',
          'Sáng tạo ra Chủ nghĩa duy vật lịch sử, mở rộng lập trường duy vật vào lĩnh vực đời sống xã hội — trở thành chủ nghĩa duy vật triệt để nhất.',
          'Gắn bó chặt chẽ giữa lý luận và thực tiễn: không chỉ giải thích thế giới mà còn là công cụ khoa học, cách mạng để cải tạo thế giới.',
        ],
      },
    ],
    methodology: [
      'Kiên định thế giới quan duy vật biện chứng, nhìn nhận sự vật trong sự vận động phát triển và mối liên hệ qua lại; khắc phục tư duy siêu hình tĩnh tại và chủ nghĩa duy tâm.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Vận dụng CNDV biện chứng giúp Đảng ta phân tích đúng thực trạng kinh tế đất nước gắn với bối cảnh biến đổi nhanh của kinh tế thế giới để đề ra chính sách thích ứng kịp thời.',
      ],
      neuStudent: [
        'Sinh viên NEU rèn luyện tư duy biện chứng khoa học: học đi đôi với hành, phân tích doanh nghiệp trong tổng thể thị trường đang biến động chứ không học vẹt máy móc.',
      ],
    },
    scoringTips:
      'Trả lời thẳng theo 3 bước: (1) Có 3 hình thức cơ bản → phân tích ưu & hạn chế từng hình thức; (2) Khẳng định CNDV biện chứng cao nhất; (3) Nêu rõ 4 lý do vì sao.',
  },
  {
    id: 'essay-03',
    order: 3,
    chapter: 'chuong-2a',
    chapterLabel: 'Chương 2A',
    lessonId: 'lesson-04',
    title: 'Vật chất và ý thức? Kết cấu của ý thức? Tại sao nói ý thức quan trọng?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày khái niệm vật chất (định nghĩa của V.I. Lênin), nguồn gốc - bản chất - kết cấu của ý thức và mối quan hệ biện chứng giữa vật chất và ý thức. Từ đó giải thích tại sao nói ý thức có vai trò rất quan trọng?',
    keyConcepts: [
      {
        term: 'Định nghĩa vật chất của V.I. Lênin',
        definition:
          '"Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và tồn tại không lệ thuộc vào cảm giác."',
      },
      {
        term: 'Ý thức',
        definition:
          'Là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, tự giác, năng động, sáng tạo thế giới khách quan vào bộ óc con người trên cơ sở thực tiễn lịch sử - xã hội.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Kết cấu của ý thức (theo Giáo trình bản tím)',
        points: [
          'Các lớp cấu trúc của ý thức (chiều ngang): Gồm Tri thức, Tình cảm, Niềm tin, Ý chí... Trong đó TRI THỨC là nhân tố cơ bản, cốt lõi nhất và là phương thức tồn tại của ý thức (tình cảm, ý chí chỉ phát huy đúng hướng trên nền tri thức khoa học).',
          'Các cấp độ của ý thức (chiều sâu nội tâm): Gồm Tự ý thức (ý thức hướng về nhận thức, đánh giá chính bản thân mình), Tiềm thức (những tri thức đã tích lũy thành kỹ năng ở tầng sâu) và Vô thức (những trạng thái tâm lý chưa qua sự kiểm soát trực tiếp của lý trí).',
        ],
      },
      {
        heading: '2. Tại sao nói ý thức rất quan trọng? (Tính độc lập tương đối và vai trò tác động trở lại của ý thức đối với vật chất)',
        points: [
          'Mặc dù vật chất quyết định nguồn gốc, nội dung, bản chất và sự vận động của ý thức, nhưng ý thức một khi ra đời có tính độc lập tương đối, không thụ động mà tác động trở lại cực kỳ mạnh mẽ đối với vật chất thông qua hoạt động thực tiễn của con người.',
          'Ý thức trang bị cho con người tri thức về hiện thực khách quan, trên cơ sở đó xác định mục tiêu, đề ra phương hướng, xây dựng kế hoạch và lựa chọn phương pháp hành động phù hợp.',
          'Ý thức chỉ đạo hoạt động thực tiễn theo hai chiều: Nếu phản ánh đúng quy luật khách quan sẽ thúc đẩy thực tiễn phát triển nhanh, nhân lên sức mạnh vật chất; ngược lại nếu sai lệch, duy ý chí sẽ dẫn tới thất bại, kìm hãm xã hội.',
          'Trong thời đại kinh tế tri thức và Cách mạng công nghiệp 4.0 ngày nay, vai trò của tri thức khoa học, tư duy sáng tạo và ý chí con người càng trở thành động lực trực tiếp cực kỳ to lớn.',
        ],
      },
    ],
    methodology: [
      'Quán triệt nguyên tắc tôn trọng tính khách quan kết hợp phát huy tính năng động chủ quan: vừa xuất phát từ thực tế khách quan, vừa coi trọng giáo dục tri thức khoa học, rèn luyện ý chí sáng tạo; chống chủ quan duy ý chí và chống thụ động ỷ lại.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam coi giáo dục - đào tạo và khoa học - công nghệ là quốc sách hàng đầu nhằm phát huy tối đa nhân tố tri thức, sáng tạo của con người trong phát triển kinh tế.',
      ],
      neuStudent: [
        'Tri thức chuyên môn, mục tiêu nghề nghiệp rõ ràng và ý chí kỷ luật (ý thức) giúp sinh viên NEU tận dụng hiệu quả nguồn lực vật chất, thời gian và công cụ số để bứt phá.',
      ],
    },
    scoringTips:
      'Bắt buộc nêu đủ cả 2 lát cắt kết cấu ý thức trong sách tím (Lớp cấu trúc: Tri thức, Tình cảm, Niềm tin, Ý chí + Cấp độ: Tự ý thức, Tiềm thức, Vô thức) và nhấn mạnh ý thức tác động lại vật chất THÔNG QUA HOẠT ĐỘNG THỰC TIỄN.',
  },
  {
    id: 'essay-04',
    order: 4,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-07',
    title: 'Quy luật mâu thuẫn & Có phải mọi mâu thuẫn đều là nguồn gốc, động lực phát triển không?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày nội dung Quy luật thống nhất và đấu tranh của các mặt đối lập (quy luật mâu thuẫn) và khái quát mối liên hệ với quy luật lượng – chất. Trả lời và giải thích: Có phải mọi mâu thuẫn đều là động lực, nguồn gốc của sự phát triển không? Vì sao?',
    keyConcepts: [
      {
        term: 'Mặt đối lập & Mâu thuẫn biện chứng',
        definition:
          'Mặt đối lập là những mặt, những yếu tố có khuynh hướng, tính chất trái ngược nhau nhưng đồng thời là điều kiện, tiền đề tồn tại của nhau. Mâu thuẫn biện chứng là sự liên hệ thống nhất và đấu tranh giữa các mặt đối lập trong sự vật, hiện tượng.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Nội dung cơ bản của Quy luật Mâu thuẫn (và liên hệ Quy luật Lượng – Chất)',
        points: [
          'Vị trí: Quy luật thống nhất và đấu tranh của các mặt đối lập là "hạt nhân" của phép biện chứng duy vật, vạch ra NGUỒN GỐC và ĐỘNG LỰC bên trong của mọi sự vận động, phát triển (còn Quy luật lượng – chất chỉ ra CÁCH THỨC phát triển).',
          'Sự thống nhất giữa các mặt đối lập: Các mặt đối lập nương tựa nhau, làm tiền đề cho nhau tồn tại, có sự đồng nhất và tác động ngang nhau tạm thời → Thống nhất mang tính TƯƠNG ĐỐI, tạm thời.',
          'Sự đấu tranh giữa các mặt đối lập: Tác động bài trừ, phủ định lẫn nhau làm mâu thuẫn phát triển từ khác biệt → đối lập → xung đột gay gắt → chuyển hóa giải quyết mâu thuẫn, làm cái cũ mất đi, cái mới ra đời → Đấu tranh mang tính TUYỆT ĐỐI.',
          'Phân loại mâu thuẫn: Mâu thuẫn bên trong – bên ngoài; cơ bản – không cơ bản; chủ yếu – thứ yếu; đối kháng – không đối kháng.',
        ],
      },
      {
        heading: '2. Có phải MỌI mâu thuẫn đều là nguồn gốc, động lực của sự phát triển không? Vì sao?',
        points: [
          'Khẳng định dứt khoát: KHÔNG! Không phải mọi mâu thuẫn đều là nguồn gốc, động lực của sự phát triển.',
          'Lý do 1: Chỉ có MÂU THUẪN BIỆN CHỨNG (mâu thuẫn khách quan tồn tại vốn có bên trong sự vật, hiện tượng và được giải quyết đúng quy luật thông qua đấu tranh giữa các mặt đối lập) mới tạo ra nguồn gốc, động lực thúc đẩy sự phát triển.',
          'Lý do 2: Mâu thuẫn logic hình thức (những mâu thuẫn chủ quan, tiền hậu bất nhất, nói trước đá sau do tư duy sai lầm tạo ra) KHÔNG phải nguồn gốc của sự phát triển mà là lỗi tư duy cần phải loại bỏ.',
          'Lý do 3: Trong thực tiễn, những mâu thuẫn mang tính đối kháng phá hoại hoặc mâu thuẫn không được phát hiện, giải quyết kịp thời, đúng phương pháp còn có thể gây kìm hãm, rối loạn sự phát triển.',
        ],
      },
    ],
    methodology: [
      'Thừa nhận tính khách quan của mâu thuẫn; phân tích cụ thể từng loại mâu thuẫn để có cách giải quyết phù hợp.',
      'Giải quyết mâu thuẫn bằng con đường đấu tranh giữa các mặt đối lập theo quy luật khách quan, không điều hòa mâu thuẫn vô nguyên tắc và không nóng vội chủ quan.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Cạnh tranh lành mạnh trên thị trường (mâu thuẫn biện chứng giữa các doanh nghiệp) thúc đẩy đổi mới công nghệ, nâng cao chất lượng hàng hóa; ngược lại văn bản pháp luật chồng chéo tự mâu thuẫn nhau lại cản trở đầu tư.',
      ],
      neuStudent: [
        'Mâu thuẫn nội tại giữa yêu cầu cao của thị trường lao động với trình độ hiện tại của bản thân là động lực để sinh viên NEU học tập, rèn kỹ năng mỗi ngày.',
      ],
    },
    scoringTips:
      'Mở đầu ý 2 phải viết rõ chữ "KHÔNG" và chỉ thẳng cụm từ chốt của thầy Thuân: "Vì chỉ có MÂU THUẪN BIỆN CHỨNG mới là nguồn gốc, động lực của sự phát triển (phân biệt với mâu thuẫn logic hình thức)".',
  },
  {
    id: 'essay-05',
    order: 5,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-07',
    title: 'Thay đổi về lượng có dẫn đến thay đổi về chất không? Vì sao?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Dựa vào Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại (Giáo trình bản tím), hãy giải thích: Thay đổi về lượng có dẫn ngay đến thay đổi về chất không? Vì sao?',
    keyConcepts: [
      {
        term: 'Chất & Lượng',
        definition:
          'Chất là tính quy định khách quan vốn có của sự vật, là sự thống nhất hữu cơ các thuộc tính cơ bản làm cho sự vật là nó. Lượng là tính quy định khách quan về quy mô, số lượng, trình độ, tốc độ, nhịp điệu vận động của sự vật.',
      },
      {
        term: 'Độ • Điểm nút • Bước nhảy',
        definition:
          'Độ là khoảng giới hạn mà sự thay đổi về lượng chưa làm thay đổi căn bản về chất. Điểm nút là giới hạn mà tại đó lượng đã tích lũy đủ để làm thay đổi chất. Bước nhảy là giai đoạn chuyển hóa cơ bản về chất của sự vật.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Trả lời trực diện câu hỏi: Thay đổi về lượng có dẫn NGAY đến thay đổi về chất không?',
        points: [
          'Khẳng định: KHÔNG phải mọi sự thay đổi về lượng đều lập tức dẫn đến sự thay đổi căn bản về chất ngay được!',
          'Lý do 1 (Giới hạn của ĐỘ): Mọi sự vật đều là sự thống nhất giữa chất và lượng trong một khoảng giới hạn gọi là ĐỘ. Khi sự tăng hoặc giảm về lượng vẫn còn nằm trong giới hạn Độ thì chất của sự vật chưa thay đổi căn bản (sự vật vẫn là nó).',
          'Lý do 2 (Điều kiện ĐIỂM NÚT & BƯỚC NHẢY): Sự thay đổi về lượng CHỈ dẫn đến sự thay đổi về chất khi lượng tích lũy vượt quá giới hạn Độ, đạt tới ĐIỂM NÚT và thực hiện thành công BƯỚC NHẢY (toàn bộ hoặc cục bộ, tức thời hoặc dần dần).',
          'Chiều ngược lại: Khi chất mới ra đời, nó lại tác động trở lại lượng mới, làm thay đổi quy mô, kết cấu, trình độ và nhịp điệu vận động của lượng mới.',
        ],
      },
    ],
    methodology: [
      'Muốn tạo ra sự thay đổi về chất phải kiên trì tích lũy dần dần về lượng cho tới khi đạt điểm nút.',
      'Chống hai căn bệnh sai lầm: Bệnh TẢ KHUYNH (chủ quan, nóng vội, đốt cháy giai đoạn, muốn thực hiện bước nhảy khi chưa tích lũy đủ lượng) và Bệnh HỮU KHUYNH (bảo thủ, trì trệ, rụt rè không dám thực hiện bước nhảy khi lượng đã tích lũy đủ đến điểm nút).',
      'Vận dụng linh hoạt các hình thức bước nhảy phù hợp từng sự vật và điều kiện cụ thể.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Tăng trưởng kinh tế cần tích lũy bền bỉ về vốn, hạ tầng, công nghệ và nhân lực chất lượng cao (Lượng) để đạt bước nhảy chuyển đổi mô hình tăng trưởng từ gia công sang kinh tế tri thức (Chất).',
      ],
      neuStudent: [
        'Trong 4 năm đại học tại NEU, sinh viên phải tích lũy đủ số tín chỉ, kiến thức chuyên ngành và chuẩn ngoại ngữ (trong giới hạn Độ vẫn là sinh viên); đạt đủ điều kiện tốt nghiệp (Điểm nút) mới thực hiện Bước nhảy trở thành cử nhân kinh tế. Tránh học dồn 1 đêm trước thi (tả khuynh) hoặc đủ năng lực nhưng ngại ứng tuyển thực tập (hữu khuynh).',
      ],
    },
    scoringTips:
      'Phải trình bày rõ bộ 5 khái niệm trong sách tím: Chất – Lượng – Độ – Điểm nút – Bước nhảy, lấy ví dụ kinh điển (nước 0°C–100°C hoặc tín chỉ sinh viên) và chốt đủ 2 bệnh Tả khuynh / Hữu khuynh.',
  },
  {
    id: 'essay-06',
    order: 6,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-08',
    title: 'Lý luận nhận thức, 2 giai đoạn của nhận thức & Các hoạt động thực tiễn',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày bản chất nhận thức, hai giai đoạn cơ bản của quá trình nhận thức (nhận thức cảm tính và nhận thức lý tính), khái niệm thực tiễn, ba hình thức cơ bản và bốn vai trò của thực tiễn đối với nhận thức theo Giáo trình bản màu tím.',
    keyConcepts: [
      {
        term: 'Nhận thức',
        definition:
          'Quá trình phản ánh biện chứng hiện thực khách quan vào trong bộ óc con người một cách tích cực, tự giác và sáng tạo trên cơ sở thực tiễn.',
      },
      {
        term: 'Thực tiễn',
        definition:
          'Toàn bộ những hoạt động vật chất - cảm tính, có tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội phục vụ nhân loại tiến bộ.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Ba hình thức cơ bản & Bốn vai trò của Hoạt động thực tiễn',
        points: [
          'Ba hình thức cơ bản của thực tiễn: (1) Hoạt động sản xuất vật chất (hình thức sớm nhất, cơ bản và QUAN TRỌNG NHẤT quyết định các hình thức khác); (2) Hoạt động chính trị - xã hội (hình thức cao nhất nhằm cải tạo các quan hệ xã hội); (3) Hoạt động thực nghiệm khoa học (hình thức đặc biệt ngày càng có vai trò to lớn trong thời đại KHCN).',
          'Bốn vai trò của thực tiễn đối với nhận thức: Thực tiễn là CƠ SỞ của nhận thức; là ĐỘNG LỰC của nhận thức; là MỤC ĐÍCH của nhận thức; và là TIÊU CHUẨN DUY NHẤT để kiểm tra chân lý.',
        ],
      },
      {
        heading: '2. Hai giai đoạn của quá trình nhận thức (Con đường biện chứng của V.I. Lênin)',
        points: [
          'Giai đoạn 1 — Nhận thức cảm tính (Trực quan sinh động): Phản ánh trực tiếp bề ngoài của sự vật qua giác quan, gồm 3 hình thức từ thấp đến cao: Cảm giác (phản ánh thuộc tính riêng lẻ) → Tri giác (hình ảnh trọn vẹn bề ngoài) → Biểu tượng (hình ảnh lưu giữ tái hiện trong trí nhớ, là cầu nối lên lý tính).',
          'Giai đoạn 2 — Nhận thức lý tính (Tư duy trừu tượng): Phản ánh gián tiếp, trừu tượng, khái quát bản chất và quy luật bên trong sự vật, gồm 3 hình thức: Khái niệm → Phán đoán → Suy lý (suy luận).',
          'Mối quan hệ biện chứng: Nhận thức cảm tính cung cấp tài liệu trực tiếp cho nhận thức lý tính; nhận thức lý tính soi sáng, định hướng nhận thức cảm tính; cả hai đều bắt nguồn từ thực tiễn và phải quay về thực tiễn để kiểm nghiệm chân lý.',
        ],
      },
    ],
    methodology: [
      'Quán triệt nguyên tắc thống nhất giữa lý luận và thực tiễn ("học đi đôi với hành"): khắc phục bệnh giáo điều (coi nhẹ thực tiễn) và bệnh kinh nghiệm (coi nhẹ lý luận).',
      'Kết hợp hài hòa nhận thức cảm tính và lý tính, chống chủ nghĩa duy cảm và chủ nghĩa duy lý.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Các chính sách cải cách kinh tế ở Việt Nam (như Khoán 10, phát triển kinh tế số) đều được tổng kết từ thực tiễn đời sống, khái quát thành lý luận rồi đưa trở lại kiểm nghiệm trong thực tế.',
      ],
      neuStudent: [
        'Sinh viên NEU kết hợp học lý thuyết kinh tế - quản trị trên lớp với khảo sát thực tế doanh nghiệp, giải Business Case và đi thực tập sớm để kiểm chứng tri thức.',
      ],
    },
    scoringTips:
      'Phải ghi chính xác câu kinh điển của V.I. Lênin: "Từ trực quan sinh động đến tư duy trừu tượng, và từ tư duy trừu tượng đến thực tiễn — đó là con đường biện chứng của sự nhận thức chân lý".',
  },
  {
    id: 'essay-07',
    order: 7,
    chapter: 'chuong-2b',
    chapterLabel: 'Chương 2B',
    lessonId: 'lesson-08',
    title: 'Chân lý là gì? Chân lý và sai lầm có thể chuyển hoá được cho nhau không?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày khái niệm chân lý và các tính chất cơ bản của chân lý theo Giáo trình Triết học Mác - Lênin (bản tím). Phân tích và giải thích: Chân lý và sai lầm có thể chuyển hoá được cho nhau không?',
    keyConcepts: [
      {
        term: 'Chân lý',
        definition:
          'Là tri thức phù hợp với hiện thực khách quan mà nó phản ánh và đã được thực tiễn kiểm nghiệm.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Các tính chất cơ bản của Chân lý (theo Giáo trình bản tím)',
        points: [
          'Tính khách quan: Nội dung của chân lý phản ánh hiện thực khách quan, không phụ thuộc vào ý muốn chủ quan của con người hay lợi ích giai cấp.',
          'Tính tương đối và Tính tuyệt đối: Chân lý tương đối là tri thức phản ánh đúng hiện thực khách quan nhưng chưa hoàn toàn đầy đủ trong điều kiện lịch sử nhất định; Chân lý tuyệt đối là tri thức phản ánh đầy đủ, toàn diện hiện thực khách quan (là tổng số vô hạn của các chân lý tương đối).',
          'Tính cụ thể: Không có chân lý trừu tượng chung chung, chân lý luôn gắn với những điều kiện không gian, thời gian, hoàn cảnh và mối liên hệ xác định.',
        ],
      },
      {
        heading: '2. Chân lý và Sai lầm có thể chuyển hoá được cho nhau không?',
        points: [
          'Khẳng định: CÓ! Trong những điều kiện nhất định, chân lý và sai lầm có thể chuyển hóa cho nhau — bắt nguồn trực tiếp từ TÍNH TƯƠNG ĐỐI và TÍNH CỤ THỂ của chân lý.',
          'Chân lý chuyển hóa thành sai lầm: Khi người ta tuyệt đối hóa một chân lý tương đối, đem áp dụng máy móc vượt ra ngoài giới hạn điều kiện, không gian và thời gian mà nó đúng (VD: Cơ chế kế hoạch hóa tập trung bao cấp phù hợp trong điều kiện chiến tranh, nhưng đem duy trì máy móc trong thời bình hòa bình lại trở thành sai lầm kìm hãm phát triển; hoặc định luật cơ học cổ điển Newton đúng ở vận tốc nhỏ nhưng sai lệch ở vật lý lượng tử cận vận tốc ánh sáng).',
          'Sai lầm chuyển hóa thành chân lý (trên con đường nhận thức): Khi con người nghiêm túc kiểm nghiệm trong thực tiễn, nhận ra sai lầm, phân tích đúng nguyên nhân để sửa chữa, điều chỉnh tri thức tiến tới phản ánh đúng hiện thực khách quan ("thất bại là mẹ thành công").',
        ],
      },
    ],
    methodology: [
      'Tôn trọng tính khách quan của sự thật; luôn vận dụng chân lý theo quan điểm lịch sử - cụ thể, không ngừng học hỏi cập nhật tri thức mới và kiên quyết chống bệnh giáo điều bảo thủ.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Đường lối Đổi mới năm 1986 ở Việt Nam thể hiện bản lĩnh nhìn thẳng vào sự thật, khắc phục sai lầm duy ý chí thời kỳ trước để hình thành nhận thức khoa học đúng đắn về kinh tế thị trường định hướng XHCN.',
      ],
      neuStudent: [
        'Mô hình kinh doanh hay công thức tiếp thị từng đúng vài năm trước có thể lỗi thời khi AI và thương mại điện tử bùng nổ; sinh viên kinh tế phải liên tục cập nhật dữ liệu mới thay vì áp dụng cứng nhắc.',
      ],
    },
    scoringTips:
      'Điểm chốt ăn trọn điểm của câu này: Nêu đủ 4 tính chất (Khách quan – Tương đối – Tuyệt đối – Cụ thể) và khẳng định CÓ chuyển hóa nhờ tính cụ thể + lấy 1 ví dụ thực tế rõ ràng!',
  },
  {
    id: 'essay-08',
    order: 8,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-09',
    title: 'Lực lượng sản xuất là gì? Bộ phận nào quan trọng nhất trong LLSX? (Con người)',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày khái niệm và kết cấu của Lực lượng sản xuất theo Giáo trình Triết học Mác - Lênin (bản tím). Phân tích tại sao trong các bộ phận của lực lượng sản xuất, con người (người lao động) lại là nhân tố quan trọng nhất, giữ vai trò quyết định?',
    keyConcepts: [
      {
        term: 'Lực lượng sản xuất (LLSX)',
        definition:
          'Là sự kết hợp giữa người lao động với tư liệu sản xuất, tạo ra sức sản xuất và năng lực thực tiễn làm biến đổi các đối tượng vật chất của giới tự nhiên theo nhu cầu nhất định của con người và xã hội.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Kết cấu của Lực lượng sản xuất (theo Giáo trình bản tím)',
        points: [
          'Người lao động: Con người có tri thức, kinh nghiệm, kỹ năng lao động và năng lực sáng tạo nhất định trong quá trình sản xuất của xã hội.',
          'Tư liệu sản xuất: Gồm (1) Đối tượng lao động (loại có sẵn trong tự nhiên & loại đã qua chế biến) và (2) Tư liệu lao động (gồm Công cụ lao động và Phương tiện lao động như đường sá, kho bãi, bến cảng...).',
          'Ngày nay, khoa học đã trở thành lực lượng sản xuất trực tiếp, thâm nhập vào cả người lao động lẫn tư liệu sản xuất.',
        ],
      },
      {
        heading: '2. Vì sao Người lao động (Con người) là nhân tố quan trọng nhất, giữ vai trò quyết định hàng đầu?',
        points: [
          'Thứ nhất, chính người lao động là chủ thể sáng tạo ra công cụ lao động, cải tiến công nghệ và tìm kiếm, chế biến đối tượng lao động.',
          'Thứ hai, dù máy móc, tư liệu sản xuất có hiện đại đến đâu nhưng nếu tách rời bàn tay, khối óc và tri thức điều khiển của người lao động thì cũng chỉ là những vật vô tri, không thể tự tạo ra sản phẩm và giá trị mới.',
          'Thứ ba, người lao động là chủ thể trực tiếp của quá trình sản xuất, quyết định hiệu quả khai thác tư liệu sản xuất và năng suất lao động xã hội (V.I. Lênin khẳng định: "Lực lượng sản xuất hàng đầu của toàn thể nhân loại là công nhân, là người lao động").',
        ],
      },
    ],
    methodology: [
      'Trong chiến lược phát triển kinh tế, muốn nâng cao lực lượng sản xuất trước hết phải đặt trọng tâm đầu tư vào phát triển con người: nâng cao dân trí, đào tạo nhân lực chất lượng cao và bồi dưỡng nhân tài.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam xác định phát triển nguồn nhân lực chất lượng cao (đặc biệt nhân lực công nghệ số, bán dẫn, quản trị hiện đại) là một trong ba đột phá chiến lược để nâng cao năng lực cạnh tranh quốc gia.',
      ],
      neuStudent: [
        'Sinh viên NEU cần chủ động nâng cao năng lực chuyên môn, ngoại ngữ, kỹ năng số và đạo đức nghề nghiệp để trở thành nhân tố "người lao động chất lượng cao" dẫn dắt sự phát triển của doanh nghiệp.',
      ],
    },
    scoringTips:
      'Phân biệt thật rõ Câu 8 và Câu 9: Câu 8 hỏi "QUAN TRỌNG NHẤT / HÀNG ĐẦU" → Người lao động (Con người); Câu 9 hỏi "CÁCH MẠNG NHẤT / ĐỘNG NHẤT" → Công cụ lao động.',
  },
  {
    id: 'essay-09',
    order: 9,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-09',
    title: 'Trong các bộ phận của LLSX, bộ phận nào cách mạng nhất, khoa học nhất? (Công cụ lao động)',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trong các yếu tố cấu thành lực lượng sản xuất, phân tích vì sao Công cụ lao động lại là bộ phận động nhất, cách mạng nhất và phản ánh rõ nhất trình độ khoa học của sản xuất xã hội?',
    keyConcepts: [
      {
        term: 'Công cụ lao động',
        definition:
          'Là những phương tiện vật chất mà con người trực tiếp sử dụng để tác động vào đối tượng lao động nhằm biến đổi chúng tạo ra của cải vật chất phục vụ nhu cầu xã hội (thuộc Tư liệu lao động trong LLSX).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Vị trí đặc biệt của Công cụ lao động trong Lực lượng sản xuất',
        points: [
          'Công cụ lao động là yếu tố vật chất "trung gian", "truyền dẫn" giữa người lao động với đối tượng lao động, giúp nối dài và tăng cường sức mạnh cơ bắp lẫn trí óc của con người.',
        ],
      },
      {
        heading: '2. Vì sao Công cụ lao động là bộ phận động nhất, cách mạng nhất và kết tinh khoa học rõ nhất?',
        points: [
          'Yếu tố ĐỘNG NHẤT: Nhu cầu đời sống con người ngày càng tăng đòi hỏi phải không ngừng nâng cao năng suất lao động; vì vậy công cụ lao động luôn là bộ phận được con người cải tiến, đổi mới thường xuyên và nhanh nhất.',
          'Yếu tố CÁCH MẠNG NHẤT: Mỗi cuộc cách mạng về công cụ lao động (từ đồ đá → kim loại → máy hơi nước → máy điện → máy tính, tự động hóa, AI) đều làm biến đổi tận gốc năng suất lao động, kéo theo sự thay đổi kỹ năng người lao động, phân công lao động và cuối cùng làm thay đổi cả Quan hệ sản xuất và chế độ xã hội.',
          'Yếu tố phản ánh rõ nhất trình độ KHOA HỌC (và thước đo thời đại): Công cụ lao động chính là "tri thức khoa học được vật chất hóa". C.Mác khẳng định: "Những thời đại kinh tế khác nhau không phải ở chỗ chúng sản xuất ra cái gì, mà là ở chỗ chúng sản xuất bằng cái gì, với những tư liệu lao động nào".',
        ],
      },
    ],
    methodology: [
      'Trong phát triển sản xuất phải luôn coi trọng đổi mới máy móc, thiết bị, ứng dụng nhanh các thành tựu khoa học - công nghệ hiện đại vào công cụ lao động; đồng thời nâng cao trình độ người lao động tương xứng để làm chủ công cụ mới.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Các doanh nghiệp Việt Nam đẩy mạnh tự động hóa dây chuyền sản xuất, ứng dụng phần mềm ERP, trí tuệ nhân tạo (AI) và thương mại điện tử để thay thế công cụ thủ công năng suất thấp.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động làm chủ các "công cụ lao động trí óc" thời đại số như Excel nâng cao, Python/SQL phân tích dữ liệu, Power BI và các công cụ AI hỗ trợ nghiên cứu để nhân gấp nhiều lần hiệu suất học tập và làm việc.',
      ],
    },
    scoringTips:
      'Đừng quên trích câu kinh điển của C.Mác về "những thời đại kinh tế khác nhau... sản xuất bằng cái gì, với những tư liệu lao động nào" và nêu ví dụ chuyển từ cối xay gió (phong kiến) sang máy hơi nước (tư bản công nghiệp)!',
  },
  {
    id: 'essay-10',
    order: 10,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-09',
    title: 'Từ mối quan hệ giữa LLSX và QHSX, lý giải vì sao Việt Nam phát triển kinh tế thị trường?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày nội dung Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất (Giáo trình bản tím). Từ quy luật này, hãy lý giải vì sao Việt Nam chủ trương phát triển nền kinh tế thị trường định hướng xã hội chủ nghĩa nhiều thành phần?',
    keyConcepts: [
      {
        term: 'Quy luật LLSX – QHSX',
        definition:
          'Lực lượng sản xuất và quan hệ sản xuất là hai mặt thống nhất biện chứng của một phương thức sản xuất; trong đó LLSX quyết định QHSX, còn QHSX có tính độc lập tương đối tác động trở lại LLSX (phù hợp thì thúc đẩy, không phù hợp thì kìm hãm).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Nội dung mối quan hệ biện chứng giữa LLSX và QHSX',
        points: [
          'LLSX quyết định QHSX: Trình độ phát triển của LLSX như thế nào thì đòi hỏi QHSX (gồm 3 mặt: sở hữu TLSX, tổ chức quản lý và phân phối sản phẩm) phải phù hợp như thế ấy.',
          'QHSX tác động trở lại LLSX: Khi QHSX phù hợp với trình độ LLSX sẽ tạo địa bàn và động lực thúc đẩy LLSX phát triển mạnh mẽ; ngược lại nếu QHSX lạc hậu hoặc bị đẩy "vượt trước" giả tạo do chủ quan duy ý chí sẽ kìm hãm, phá hoại LLSX.',
        ],
      },
      {
        heading: '2. Lý giải vì sao Việt Nam phát triển Kinh tế thị trường (định hướng XHCN)',
        points: [
          'Thực trạng LLSX ở Việt Nam: Đi lên CNXH từ nền kinh tế nông nghiệp lạc hậu, trình độ LLSX ở nước ta hiện nay còn thấp và KHÔNG ĐỒNG ĐỀU, tồn tại đan xen nhiều trình độ khác nhau (từ thủ công nhỏ lẻ, nửa cơ khí đến công nghiệp hiện đại và kinh tế số).',
          'Tất yếu khách quan của QHSX đa dạng & Kinh tế thị trường: Để QHSX phù hợp với một LLSX đa trình độ như vậy, không thể duy trì mô hình công hữu thuần nhất và cơ chế bao cấp cứng nhắc như trước 1986; bắt buộc phải phát triển nền kinh tế nhiều hình thức sở hữu, nhiều thành phần kinh tế vận hành theo cơ chế THỊ TRƯỜNG (nhà nước, tập thể, tư nhân, có vốn đầu tư nước ngoài).',
          'Cơ chế thị trường với các quy luật khách quan (giá trị, cung - cầu, cạnh tranh) tạo động lực trực tiếp kích thích doanh nghiệp và người lao động đổi mới công nghệ, nâng cao năng suất, huy động tối đa mọi nguồn lực trong và ngoài nước để phát triển nhanh LLSX.',
          'Giữ vững định hướng XHCN thông qua vai trò quản lý, điều tiết vĩ mô của Nhà nước pháp quyền XHCN nhằm phát huy mặt tích cực và khắc phục khuyết tật của thị trường, gắn tăng trưởng kinh tế với tiến bộ và công bằng xã hội.',
        ],
      },
    ],
    methodology: [
      'Phát triển kinh tế phải tôn trọng quy luật khách quan QHSX phù hợp với trình độ LLSX; hoàn thiện đồng bộ thể chế kinh tế thị trường định hướng XHCN, xóa bỏ tư duy bao cấp duy ý chí.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Nhờ chuyển đổi sang kinh tế thị trường định hướng XHCN từ Đổi mới 1986, Việt Nam giải phóng mạnh mẽ sức sản xuất, thoát khỏi khủng hoảng kinh tế - xã hội, tăng trưởng liên tục và hội nhập sâu rộng vào kinh tế toàn cầu.',
      ],
      neuStudent: [
        'Sinh viên các chuyên ngành kinh tế tại NEU nắm chắc cơ chế vận hành thị trường gắn với đặc thù thể chế Việt Nam để khởi nghiệp, quản trị doanh nghiệp và hoạch định chính sách hiệu quả.',
      ],
    },
    scoringTips:
      'Chốt đúng mạch lập luận ăn điểm tuyệt đối: "LLSX ở VN đa trình độ, không đồng đều → QHSX phải đa dạng sở hữu, nhiều thành phần → vận hành theo Kinh tế thị trường mới PHÙ HỢP quy luật và giải phóng sức sản xuất!"',
  },
  {
    id: 'essay-11',
    order: 11,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-09',
    title: 'Vì sao ở Việt Nam phải xác định công nghiệp hoá, hiện đại hoá là nhiệm vụ hàng đầu?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Từ lý luận về vai trò của sản xuất vật chất và quy luật LLSX – QHSX trong Giáo trình Triết học Mác - Lênin (bản tím), hãy phân tích vì sao ở Việt Nam phải xác định công nghiệp hóa, hiện đại hóa là nhiệm vụ trung tâm hàng đầu trong thời kỳ quá độ lên CNXH?',
    keyConcepts: [
      {
        term: 'Sản xuất vật chất & Lực lượng sản xuất',
        definition:
          'Sản xuất vật chất là cơ sở tồn tại và phát triển của xã hội; Lực lượng sản xuất là nền tảng vật chất - kỹ thuật giữ vai trò quyết định sự phát triển của mỗi phương thức sản xuất và chế độ xã hội.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Cơ sở lý luận từ Chủ nghĩa duy vật lịch sử',
        points: [
          'Mỗi chế độ xã hội mới muốn đứng vững và thắng lợi hoàn toàn trước chế độ cũ đều phải xây dựng được một cơ sở vật chất - kỹ thuật hiện đại với năng suất lao động xã hội cao hơn hẳn chế độ cũ.',
          'Theo quy luật QHSX phù hợp với trình độ LLSX, muốn củng cố và phát triển vững chắc QHSX xã hội chủ nghĩa thì trước hết phải đẩy mạnh phát triển Lực lượng sản xuất lên trình độ đại công nghiệp hiện đại.',
        ],
      },
      {
        heading: '2. Cơ sở thực tiễn đặc thù của Việt Nam',
        points: [
          'Xuất phát điểm thấp: Việt Nam tiến lên CNXH từ một nước nông nghiệp lạc hậu, bỏ qua chế độ TBCN nên chưa trải qua giai đoạn phát triển đại công nghiệp cơ khí; công cụ lao động, kết cấu hạ tầng và năng suất lao động còn khoảng cách lớn so với các nước phát triển.',
          'Yêu cầu cấp bách của thời đại 4.0: Nếu không đẩy nhanh Công nghiệp hóa gắn với Hiện đại hóa (chuyển đổi số, kinh tế tri thức, công nghệ cao), Việt Nam sẽ đối mặt với nguy cơ tụt hậu xa hơn về kinh tế và rơi vào bẫy thu nhập trung bình.',
          'Ý nghĩa toàn diện: Thực hiện thành công CNH, HĐH không chỉ xây dựng nền kinh tế độc lập tự chủ, nâng cao đời sống nhân dân mà còn tăng cường tiềm lực quốc phòng - an ninh bảo vệ vững chắc Tổ quốc.',
        ],
      },
    ],
    methodology: [
      'Kiên trì đặt phát triển LLSX thông qua CNH, HĐH gắn với kinh tế tri thức và bảo vệ môi trường làm nhiệm vụ trung tâm xuyên suốt; đầu tư đồng bộ cho con người và khoa học - công nghệ.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam thúc đẩy chuyển dịch cơ cấu kinh tế từ nông nghiệp sang công nghiệp chế biến, chế tạo công nghệ cao, công nghiệp bán dẫn, năng lượng sạch và hạ tầng số quốc gia.',
      ],
      neuStudent: [
        'Sinh viên NEU trau dồi kiến thức quản trị hiện đại, kinh tế số và ngoại ngữ để góp phần nâng cao năng suất lao động và năng lực đổi mới sáng tạo của nền kinh tế.',
      ],
    },
    scoringTips:
      'Kết hợp chặt chẽ cả 2 vế: Cơ sở lý luận (chế độ mới cần cơ sở vật chất - kỹ thuật hiện đại, LLSX quyết định QHSX) + Thực tiễn Việt Nam (xuất phát điểm nông nghiệp lạc hậu, bỏ qua TBCN, tránh tụt hậu).',
  },
  {
    id: 'essay-12',
    order: 12,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-10',
    title: 'Vì sao ở Việt Nam trong đổi mới phải xác định đổi mới kinh tế là trọng tâm?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Vận dụng mối quan hệ biện chứng giữa Cơ sở hạ tầng và Kiến trúc thượng tầng trong Giáo trình Triết học Mác - Lênin (bản tím), hãy lý giải vì sao ở Việt Nam trong công cuộc đổi mới phải xác định đổi mới kinh tế là trọng tâm?',
    keyConcepts: [
      {
        term: 'Cơ sở hạ tầng (CSHT)',
        definition:
          'Toàn bộ những quan hệ sản xuất của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó (đại diện cho mặt KINH TẾ).',
      },
      {
        term: 'Kiến trúc thượng tầng (KTTT)',
        definition:
          'Toàn bộ những quan điểm, tư tưởng xã hội với những thiết chế xã hội tương ứng (nhà nước, đảng phái, pháp luật...) được hình thành trên một CSHT nhất định (đại diện cho mặt CHÍNH TRỊ – tinh thần).',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Cơ sở lý luận: Mối quan hệ biện chứng giữa CSHT và KTTT',
        points: [
          'CSHT quyết định KTTT: CSHT đại diện cho mặt KINH TẾ, còn KTTT đại diện cho mặt CHÍNH TRỊ – tinh thần. CSHT nào thì sinh ra KTTT ấy; khi CSHT biến đổi căn bản thì sớm hay muộn KTTT cũng phải biến đổi theo. Nói gọn lại: KINH TẾ QUYẾT ĐỊNH CHÍNH TRỊ.',
          'KTTT có tính độc lập tương đối và tác động trở lại mạnh mẽ đối với CSHT (đặc biệt qua Nhà nước và pháp luật): nếu phù hợp quy luật kinh tế sẽ thúc đẩy kinh tế phát triển, nếu lạc hậu hoặc bất ổn sẽ kìm hãm, phá hoại kinh tế.',
        ],
      },
      {
        heading: '2. Lý giải vì sao Việt Nam xác định "Đổi mới kinh tế là trọng tâm"',
        points: [
          'Nguyên tắc phương pháp luận trực tiếp: Vì CSHT (Kinh tế) quyết định KTTT (Chính trị) — cái nào giữ vai trò quyết định thì phải tập trung đổi mới cái đó trước để tạo nền tảng vật chất vững chắc cho toàn xã hội.',
          'Xuất phát từ thực trạng khủng hoảng trước 1986: Nền kinh tế bao cấp trì trệ, lạm phát cao, đời sống nhân dân thiếu thốn đòi hỏi bức thiết phải tập trung tháo gỡ cơ chế kinh tế trước để giải phóng sức sản xuất, ổn định đời sống và củng cố niềm tin của nhân dân.',
          'Kết hợp từng bước đổi mới chính trị thận trọng, vững chắc: Không đổi mới chính trị nóng vội gây mất ổn định (bài học đổ vỡ ở Liên Xô và Đông Âu), mà từng bước hoàn thiện Nhà nước pháp quyền XHCN, cải cách hành chính và thể chế pháp luật để mở đường thúc đẩy kinh tế phát triển.',
        ],
      },
    ],
    methodology: [
      'Giải quyết đúng đắn mối quan hệ biện chứng giữa kinh tế và chính trị: kết hợp chặt chẽ đổi mới kinh tế với đổi mới chính trị, lấy đổi mới kinh tế làm trọng tâm, đồng thời giữ vững ổn định chính trị - xã hội.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Thành tựu gần 40 năm Đổi mới khẳng định tính đúng đắn tuyệt đối của chủ trương này: kinh tế tăng trưởng mạnh tạo nguồn lực củng cố hệ thống chính trị, quốc phòng và nâng cao vị thế quốc tế của Việt Nam.',
      ],
      neuStudent: [
        'Sinh viên NEU hiểu sâu mối gắn kết kinh tế – chính trị – pháp luật để đánh giá đúng môi trường kinh doanh và chính sách điều hành vĩ mô của Nhà nước.',
      ],
    },
    scoringTips:
      'Bám sát đúng mạch chốt trong vở thầy Thuân: "CSHT đại diện mặt kinh tế, KTTT đại diện mặt chính trị → CSHT quyết định KTTT → Kinh tế quyết định chính trị → Cái nào quyết định thì phải đổi mới cái đấy trước!"',
  },
  {
    id: 'essay-13',
    order: 13,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-10',
    title: 'Vì sao sự phát triển các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Phân tích cấu trúc Hình thái kinh tế - xã hội và giải thích tại sao C.Mác khẳng định: Sự phát triển của các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên (theo Giáo trình bản tím)?',
    keyConcepts: [
      {
        term: 'Hình thái kinh tế - xã hội',
        definition:
          'Là một phạm trù cơ bản của chủ nghĩa duy vật lịch sử dùng để chỉ xã hội ở từng nấc thang lịch sử nhất định với một kiểu quan hệ sản xuất đặc trưng cho xã hội đó, phù hợp với một trình độ nhất định của lực lượng sản xuất và một kiến trúc thượng tầng tương ứng được xây dựng trên quan hệ sản xuất ấy.',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Ba yếu tố cơ bản cấu thành Hình thái kinh tế - xã hội',
        points: [
          'Lực lượng sản xuất (nền tảng vật chất - kỹ thuật của xã hội).',
          'Quan hệ sản xuất (quan hệ cơ bản, quyết định, tạo thành cơ sở hạ tầng của xã hội).',
          'Kiến trúc thượng tầng (hệ thống tư tưởng và thiết chế chính trị - xã hội tương ứng).',
        ],
      },
      {
        heading: '2. Vì sao sự phát triển các Hình thái KT-XH là một "quá trình lịch sử - tự nhiên"?',
        points: [
          'Thứ nhất, sự vận động và thay thế lẫn nhau từ thấp đến cao của các hình thái KT-XH (Cộng sản nguyên thủy → Chiếm hữu nô lệ → Phong kiến → Tư bản chủ nghĩa → Cộng sản chủ nghĩa) bị chi phối bởi các QUY LUẬT KHÁCH QUAN nội tại của xã hội (cốt lõi là quy luật QHSX phù hợp với trình độ phát triển của LLSX và quy luật KTTT phù hợp với CSHT), hoàn toàn không phụ thuộc vào ý muốn chủ quan của bất kỳ cá nhân hay lực lượng siêu nhiên nào.',
          'Thứ hai, nguồn gốc sâu xa của sự vận động đó bắt đầu từ sự phát triển không ngừng của Lực lượng sản xuất → làm biến đổi QHSX (CSHT) → dẫn tới sự biến đổi của KTTT, làm hình thái KT-XH cũ lỗi thời bị thay thế bằng hình thái KT-XH mới cao hơn thông qua cách mạng xã hội.',
          'Thứ ba, tính lịch sử - tự nhiên vừa bao hàm sự phát triển TUẦN TỰ theo quy luật chung của toàn nhân loại, vừa bao hàm sự phát triển "BỎ QUA" một hoặc vài hình thái KT-XH nhất định ở từng quốc gia cụ thể do tác động của điều kiện lịch sử, đặc thù dân tộc và giao lưu thời đại (như con đường quá độ lên CNXH bỏ qua chế độ TBCN ở Việt Nam).',
        ],
      },
    ],
    methodology: [
      'Nghiên cứu xã hội phải xuất phát từ sản xuất vật chất và các quy luật khách quan của hình thái KT-XH; vận dụng sáng tạo tính quy luật chung kết hợp với điều kiện lịch sử - cụ thể của dân tộc.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Việt Nam quá độ lên CNXH bỏ qua chế độ TBCN (bỏ qua việc xác lập vị trí thống trị của QHSX và KTTT TBCN, nhưng kế thừa thành tựu khoa học, công nghệ và quản lý hiện đại nhân loại đạt được dưới CNTB) là hoàn toàn hợp quy luật lịch sử - tự nhiên.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động hội nhập quốc tế, tiếp thu tinh hoa tri thức quản trị và công nghệ toàn cầu gắn với phục vụ mục tiêu phát triển đất nước định hướng XHCN.',
      ],
    },
    scoringTips:
      'Phải làm nổi bật đủ 3 ý của "lịch sử - tự nhiên": (1) Tuân theo quy luật khách quan nội tại (LLSX-QHSX, CSHT-KTTT); (2) Nguồn gốc sâu xa từ LLSX; (3) Bao gồm cả phát triển tuần tự lẫn phát triển bỏ qua có điều kiện.',
  },
  {
    id: 'essay-14',
    order: 14,
    chapter: 'chuong-3',
    chapterLabel: 'Chương 3',
    lessonId: 'lesson-12',
    title: 'Con người là gì? Bản chất của con người?',
    examFrequency: 'Rất hay thi',
    prompt:
      'Trình bày quan niệm của Triết học Mác - Lênin (Giáo trình bản tím) về khái niệm Con người và phân tích luận điểm về Bản chất con người.',
    keyConcepts: [
      {
        term: 'Con người',
        definition:
          'Là một thực thể sinh học - xã hội; là sản phẩm của lịch sử và của chính bản thân con người; vừa là chủ thể của lịch sử, vừa là sản phẩm của lịch sử.',
      },
      {
        term: 'Bản chất con người (C.Mác — Luận cương về Phoi-ơ-bắc)',
        definition:
          '"Bản chất con người không phải là một cái trừu tượng cố hữu của cá nhân riêng biệt. Trong tính hiện thực của nó, bản chất con người là tổng hòa các quan hệ xã hội."',
      },
    ],
    coreAnalysis: [
      {
        heading: '1. Con người là một thực thể Sinh học – Xã hội',
        points: [
          'Phương diện sinh học: Con người là kết quả tiến hóa lâu dài của giới tự nhiên, có cơ thể sinh vật, bộ óc và chịu sự chi phối của các quy luật sinh học (ăn, ở, trao đổi chất, di truyền, sinh trưởng...). Mặt sinh học là cơ sở, tiền đề tự nhiên tất yếu.',
          'Phương diện xã hội: Con người chỉ thực sự trở thành con người khi lao động sản xuất ra tư liệu sinh hoạt, có ngôn ngữ, tư duy và sống trong cộng đồng xã hội. Mặt xã hội là phương diện ĐẶC TRƯNG BẢN CHẤT phân biệt con người với các loài động vật khác.',
          'Hai phương diện này thống nhất hữu cơ trong mỗi con người; mặt sinh học của con người đã được "xã hội hóa".',
        ],
      },
      {
        heading: '2. Phân tích luận điểm "Trong tính hiện thực của nó, bản chất con người là tổng hòa các quan hệ xã hội"',
        points: [
          'Không có con người trừu tượng chung chung thoát ly lịch sử: con người luôn sống trong những điều kiện lịch sử, thời đại và chế độ xã hội cụ thể.',
          'Bản chất con người hình thành, bộc lộ và biến đổi thông qua TỔNG HÒA các quan hệ xã hội (quan hệ kinh tế - sản xuất giữ vai trò quyết định, cùng các quan hệ giai cấp, dân tộc, gia đình, chính trị, đạo đức, văn hóa...).',
          'Chữ "tổng hòa" biểu thị sự kết hợp hữu cơ, đan xen và tương tác lẫn nhau giữa các quan hệ xã hội chứ không phải phép cộng cơ học đơn thuần; do đó bản chất con người KHÔNG bất biến mà luôn vận động, phát triển cùng sự phát triển của các quan hệ xã hội.',
        ],
      },
    ],
    methodology: [
      'Trong nhận thức và đánh giá con người phải xem xét toàn diện cả mặt sinh học lẫn mặt xã hội, đặt con người trong các quan hệ xã hội lịch sử - cụ thể.',
      'Muốn giải phóng và phát triển con người toàn diện phải gắn liền với việc cải tạo, xây dựng các quan hệ xã hội tốt đẹp, công bằng và phát huy tính tích cực chủ thể của mỗi cá nhân.',
    ],
    practicalApplication: {
      vietnamEconomy: [
        'Đảng và Nhà nước đặt con người vào vị trí trung tâm, là chủ thể, nguồn lực chủ yếu và là mục tiêu của sự phát triển bền vững; chăm lo toàn diện cả vật chất, sức khỏe lẫn giáo dục và môi trường xã hội lành mạnh.',
      ],
      neuStudent: [
        'Sinh viên NEU chủ động tham gia và xây dựng các mối quan hệ học thuật, nghề nghiệp, cộng đồng tích cực, rèn luyện cả thể lực lẫn trí lực để không ngừng hoàn thiện nhân cách bản thân.',
      ],
    },
    scoringTips:
      'Câu 14 chuẩn theo Mục IV Chương 3 Giáo trình bản tím: Phải có đủ 2 phần lớn (Con người là thực thể sinh học - xã hội + Phân tích câu "tổng hòa các quan hệ xã hội" của C.Mác) và giải thích rõ "tổng hòa ≠ tổng cộng"!',
  },
];
