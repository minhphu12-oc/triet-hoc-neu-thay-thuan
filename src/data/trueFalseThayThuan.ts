import type { QuizQuestion } from '../types/study';

export const TRUE_FALSE_THAY_THUAN: QuizQuestion[] = [
  // ============================================================================
  // CHƯƠNG 1 (chuong-1): tf-01 -> tf-14 (14 câu | lesson-01, lesson-02)
  // ============================================================================
  {
    id: 'tf-01',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái lược về triết học và đối tượng của triết học',
    question:
      'Theo quan điểm của triết học Mác - Lênin, triết học là "khoa học của mọi khoa học".',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Triết học Mác - Lênin chấm dứt tham vọng "khoa học của các khoa học", chỉ nghiên cứu quy luật chung nhất.',
    explanation:
      'Nhận định SAI. Quan niệm "triết học là khoa học của mọi khoa học" chỉ xuất hiện ở thời cổ đại (khi các ngành khoa học cụ thể chưa tách khỏi triết học) và đạt đỉnh cao cực đoan trong hệ thống triết học duy tâm của G.W.F. Hegel. Khi khoa học tự nhiên thế kỷ XIX phát triển độc lập, triết học Mác - Lênin đã đoạn tuyệt với tham vọng đứng trên các khoa học khác, xác định rõ đối tượng của mình là tiếp tục giải quyết mối quan hệ giữa tư duy và tồn tại trên cơ sở nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy.',
    example:
      'Kinh tế học nghiên cứu quy luật cung - cầu, vật lý học nghiên cứu định luật bảo toàn năng lượng, còn triết học Mác - Lênin khái quát quy luật lượng - chất, mâu thuẫn tác động xuyên suốt cả tự nhiên, kinh tế - xã hội và tư duy.',
    trapWarning:
      'Bẫy cụm từ "khoa học của mọi khoa học" — sinh viên dễ tưởng đây là lời ca ngợi vai trò nền tảng của triết học Mác - Lênin nên chọn nhầm ĐÚNG.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-02',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Vấn đề cơ bản của triết học',
    question:
      'Triết học có hai vấn đề cơ bản là bản thể luận và nhận thức luận.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Triết học chỉ có MỘT vấn đề cơ bản duy nhất (quan hệ giữa tư duy và tồn tại) gồm HAI mặt.',
    explanation:
      'Nhận định SAI. Theo Ph. Ăngghen: "Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại" (hay giữa ý thức và vật chất). Như vậy, triết học chỉ có duy nhất MỘT vấn đề cơ bản, còn bản thể luận (mặt thứ nhất: giữa vật chất và ý thức cái nào có trước, cái nào quyết định cái nào) và nhận thức luận (mặt thứ hai: con người có khả năng nhận thức được thế giới hay không) là HAI MẶT của cùng một vấn đề cơ bản đó, không phải hai vấn đề cơ bản tách rời.',
    example:
      'Khi phân loại một trường phái triết học (như chủ nghĩa duy vật biện chứng), ta xét cách trường phái đó trả lời cả hai mặt (vật chất quyết định ý thức và con người nhận thức được thế giới) của một vấn đề cơ bản duy nhất.',
    trapWarning:
      'Bẫy đánh tráo số lượng "hai mặt của một vấn đề cơ bản" thành "hai vấn đề cơ bản" — lỗi sai cực kỳ phổ biến trong đề thi NEU.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-03',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Triết học - hạt nhân lý luận của thế giới quan',
    question: 'Triết học là hạt nhân lý luận của thế giới quan.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Triết học diễn đạt thế giới quan bằng hệ thống khái niệm, phạm trù, quy luật lý luận chặt chẽ.',
    explanation:
      'Nhận định ĐÚNG. Thế giới quan bao gồm tri thức, niềm tin và lý tưởng của con người về thế giới và vị trí con người trong thế giới, tồn tại dưới nhiều hình thức như thế giới quan huyền thoại, thế giới quan tôn giáo và thế giới quan triết học. Bản thân triết học chính là thế giới quan, nhưng khác với huyền thoại (dựa vào trí tưởng tượng) hay tôn giáo (dựa vào đức tin), triết học hệ thống hóa các quan điểm bằng khái niệm, phạm trù, quy luật logic và lập luận lý tính nên giữ vai trò hạt nhân lý luận định hướng toàn bộ thế giới quan.',
    example:
      'Một sinh viên kinh tế có thế giới quan duy vật biện chứng sẽ phân tích khủng hoảng thị trường dựa trên dữ liệu thực tế và quy luật kinh tế khách quan thay vì tin vào vận rủi siêu nhiên.',
    trapWarning:
      'Cẩn thận phân biệt: "Triết học là hạt nhân lý luận của thế giới quan" thì ĐÚNG, nhưng nếu nói "Triết học đồng nhất hoàn toàn với mọi thế giới quan" thì lại SAI.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-04',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Nguồn gốc xã hội và tính giai cấp của triết học',
    question:
      'Trong xã hội có phân chia giai cấp, mọi học thuyết triết học đều mang tính giai cấp.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Không có triết học "phi giai cấp"; mọi học thuyết đều phản ánh lập trường, lợi ích của giai cấp nhất định.',
    explanation:
      'Nhận định ĐÚNG. Triết học chỉ ra đời khi lực lượng sản xuất phát triển đến mức xã hội phân chia thành giai cấp và lao động trí óc tách khỏi lao động chân tay. Trong xã hội có giai cấp, không tồn tại bất kỳ hệ thống triết học trung lập hay "phi giai cấp" nào: dù công khai hay che giấu, trực tiếp hay gián tiếp, mỗi học thuyết triết học đều khái quát thế giới quan và phục vụ lợi ích chính trị - xã hội của những giai cấp, lực lượng xã hội xác định.',
    example:
      'Chủ nghĩa duy vật Pháp thế kỷ XVIII là vũ khí tư tưởng của giai cấp tư sản đang lên chống lại chế độ phong kiến và thần học nhà thờ; triết học Mác - Lênin công khai đại biểu cho lập trường giai cấp công nhân và nhân dân lao động.',
    trapWarning:
      'Nhiều sinh viên thấy từ "mọi" liền phản xạ chọn SAI, nhưng với điều kiện rõ ràng "Trong xã hội có phân chia giai cấp" thì khẳng định mọi triết học đều mang tính giai cấp là hoàn toàn ĐÚNG.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-05',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question:
      'Chủ nghĩa duy tâm hoàn toàn tiêu cực, phản khoa học và không có đóng góp gì cho sự phát triển nhận thức của nhân loại.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Chủ nghĩa duy tâm (như Kant, Hegel) có đóng góp lớn trong việc khám phá tính năng động của tư duy và phép biện chứng.',
    explanation:
      'Nhận định SAI. Dù giải quyết sai lầm mặt thứ nhất vấn đề cơ bản của triết học khi tuyệt đối hóa tinh thần, chủ nghĩa duy tâm không phải là sự vô nghĩa hoàn toàn. V.I. Lênin gọi chủ nghĩa duy tâm là "một bông hoa không kết quả nhưng mọc trên cái cây sống của nhận thức con người". Nhiều đại biểu lớn của chủ nghĩa duy tâm (như Plato, I. Kant, G.W.F. Hegel) đã đi sâu phân tích vai trò năng động sáng tạo của ý thức, cấu trúc logic của khái niệm và xây dựng phép biện chứng sâu sắc — trở thành tiền đề lý luận trực tiếp để C. Mác cải tạo thành phép biện chứng duy vật.',
    example:
      'G.W.F. Hegel tuy đứng trên lập trường duy tâm khách quan ("Ý niệm tuyệt đối") nhưng là người đầu tiên trình bày toàn bộ giới tự nhiên, lịch sử và tư duy như một quá trình vận động, biến đổi biện chứng không ngừng.',
    trapWarning:
      'Bẫy phủ định sạch trơn qua các từ cực đoan "hoàn toàn tiêu cực", "không có đóng góp gì" — đi ngược tinh thần kế thừa biện chứng của triết học Mác - Lênin.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-06',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Các hình thức lịch sử của chủ nghĩa duy vật',
    question:
      'Chủ nghĩa duy vật biện chứng là hình thức phát triển cao nhất của chủ nghĩa duy vật trong lịch sử triết học.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Vượt qua tính chất phác cổ đại và tính siêu hình thế kỷ XVII - XVIII, thống nhất hữu cơ duy vật với biện chứng.',
    explanation:
      'Nhận định ĐÚNG. Trong lịch sử triết học, chủ nghĩa duy vật trải qua ba hình thức cơ bản: (1) Chủ nghĩa duy vật chất phác thời cổ đại; (2) Chủ nghĩa duy vật siêu hình, máy móc thế kỷ XVII - XVIII; và (3) Chủ nghĩa duy vật biện chứng do C. Mác, Ph. Ăngghen sáng lập và V.I. Lênin phát triển. Chủ nghĩa duy vật biện chứng là đỉnh cao nhất vì dựa vững chắc trên thành tựu khoa học hiện đại, khắc phục tính trực quan ngây thơ lẫn tính máy móc siêu hình, đồng thời duy vật triệt để trên cả lĩnh vực tự nhiên và lĩnh vực lịch sử - xã hội.',
    example:
      'Nếu Thales quy bản nguyên vật chất về "nước" (duy vật chất phác) và các nhà duy vật thế kỷ XVII - XVIII coi con người như cỗ máy cơ học (duy vật siêu hình), thì CNDV biện chứng chỉ ra vật chất là thực tại khách quan luôn tự thân vận động theo các quy luật biện chứng.',
    trapWarning:
      'Đừng nhầm lẫn với "hình thức đầu tiên" (CNDV chất phác) hay nghi ngờ cụm từ "cao nhất" — trong giáo trình chuẩn, CNDV biện chứng đích thực là hình thức phát triển cao nhất của CNDV.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-07',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Phương pháp biện chứng và phương pháp siêu hình',
    question:
      'Phương pháp tư duy siêu hình hoàn toàn sai lầm và không có bất kỳ tác dụng tích cực nào trong nghiên cứu khoa học.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Phương pháp siêu hình vẫn hợp lý và cần thiết trong phạm vi hữu hạn khi phân loại, giải phẫu sự vật ở trạng thái tĩnh.',
    explanation:
      'Nhận định SAI. Theo Ph. Ăngghen, phương pháp siêu hình có lý do tồn tại chính đáng và đóng vai trò tích cực trong một phạm vi nhất định: trước khi nghiên cứu các quá trình biến đổi phức tạp, khoa học cần tách từng sự vật, bộ phận ra khỏi mối liên hệ chung để đo đạc, phân loại, mô tả cấu trúc ở trạng thái đứng im tương đối. Phương pháp siêu hình chỉ trở nên sai lầm, hạn chế khi bị tuyệt đối hóa và áp dụng vượt quá giới hạn để xem xét các mối liên hệ sâu sắc, sự chuyển hóa và phát triển.',
    example:
      'Trong kế toán doanh nghiệp, bảng cân đối kế toán chụp lại tài sản và nguồn vốn tại một thời điểm tĩnh xác định (cách tiếp cận tĩnh hữu ích), nhưng để hoạch định chiến lược dài hạn thì phải đặt doanh nghiệp trong biến động thị trường (tư duy biện chứng).',
    trapWarning:
      'Bẫy tuyệt đối hóa "hoàn toàn sai lầm", "không có bất kỳ tác dụng tích cực nào" — triết học Mác - Lênin phê phán sự tuyệt đối hóa siêu hình chứ không phủ nhận giá trị cục bộ của phân tích tĩnh.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-08',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Sự ra đời và bước ngoặt cách mạng của triết học Mác',
    question:
      'Triết học Mác ra đời là sự lắp ghép cơ học giữa phép biện chứng của G.W.F. Hegel và chủ nghĩa duy vật của L. Feuerbach.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — C. Mác kế thừa có phê phán và cải tạo chất mới trên cơ sở thực tiễn, không phải phép cộng lắp ghép cơ học.',
    explanation:
      'Nhận định SAI. Triết học cổ điển Đức (đặc biệt là Hegel và Feuerbach) là nguồn gốc lý luận trực tiếp của triết học Mác, nhưng C. Mác và Ph. Ăngghen không "cộng gộp" hay "lắp ghép cơ học" hai học thuyết đó. Các ông đã thực hiện một cuộc cách mạng triết học thông qua phê phán và cải tạo biện chứng: lột bỏ cái vỏ thần bí duy tâm trong hệ thống Hegel để cứu lấy "hạt nhân hợp lý" của phép biện chứng, đồng thời vượt bỏ tính siêu hình, trực quan và duy tâm về lịch sử của Feuerbach, gắn kết lý luận với thực tiễn phong trào công nhân và khoa học tự nhiên.',
    example:
      'Phép biện chứng của Mác không phải là "Ý niệm tuyệt đối tự tha hóa" của Hegel được đổi tên, mà là quy luật vận động khách quan của chính thế giới vật chất được phản ánh vào tư duy con người.',
    trapWarning:
      'Bẫy cụm từ "lắp ghép cơ học" (hoặc "kết hợp giản đơn") — thấy đúng hai tên Hegel và Feuerbach nhưng sai hoàn toàn về bản chất phương pháp kế thừa biện chứng.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-09',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Hạn chế của chủ nghĩa duy vật trước Mác',
    question:
      'Trước khi triết học Mác ra đời, các nhà duy vật thế kỷ XVII - XVIII và L. Feuerbach đã duy vật triệt để trên cả lĩnh vực tự nhiên lẫn lĩnh vực lịch sử - xã hội.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Chủ nghĩa duy vật trước Mác là "duy vật nửa vời": duy vật về tự nhiên nhưng duy tâm về lịch sử - xã hội.',
    explanation:
      'Nhận định SAI. Một hạn chế lớn nhất của toàn bộ chủ nghĩa duy vật trước Mác (kể cả L. Feuerbach) là tính không triệt để, thường gọi là "duy vật ở tầng dưới nhưng duy tâm ở tầng trên": khi giải thích giới tự nhiên thì họ đứng trên lập trường duy vật, nhưng khi bước sang giải thích xã hội loài người, họ lại quy động lực phát triển lịch sử về ý thức, lý tính, đạo đức, tình yêu tôn giáo hoặc ý chí của các bậc vĩ nhân, chứ chưa thấy vai trò quyết định của sản xuất vật chất.',
    example:
      'L. Feuerbach phê phán sâu sắc thần học Kitô giáo và khẳng định tự nhiên tồn tại khách quan, nhưng lại muốn xây dựng một "tôn giáo mới của tình yêu" để cải tạo xã hội thay vì cải tạo phương thức sản xuất vật chất.',
    trapWarning:
      'Bẫy cụm từ "duy vật triệt để trên cả lĩnh vực tự nhiên lẫn lĩnh vực lịch sử - xã hội" — chỉ có chủ nghĩa duy vật của Mác - Ăngghen - Lênin mới đạt tới sự triệt để này.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-10',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Bước ngoặt cách mạng trong triết học Mác',
    question:
      'Sự sáng tạo ra chủ nghĩa duy vật lịch sử là một trong những phát hiện vĩ đại nhất tạo nên bước ngoặt cách mạng trong triết học của C. Mác và Ph. Ăngghen.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Chủ nghĩa duy vật lịch sử trục xuất chủ nghĩa duy tâm khỏi lĩnh vực xã hội, làm cho CNDV trở nên triệt để.',
    explanation:
      'Nhận định ĐÚNG. V.I. Lênin đánh giá chủ nghĩa duy vật lịch sử của C. Mác là thành tựu vĩ đại nhất của tư tưởng khoa học. Bằng việc mở rộng chủ nghĩa duy vật biện chứng vào nghiên cứu lịch sử - xã hội và phát hiện ra vai trò quyết định của sản xuất vật chất (học thuyết hình thái kinh tế - xã hội), C. Mác và Ph. Ăngghen đã khắc phục sự tách rời giữa tự nhiên với xã hội, chấm dứt sự thống trị của chủ nghĩa duy tâm trong quan niệm về lịch sử và đặt nền tảng biến chủ nghĩa xã hội từ không tưởng thành khoa học.',
    example:
      'Nhờ chủ nghĩa duy vật lịch sử, các cuộc khủng hoảng kinh tế hay cách mạng xã hội được giải thích từ mâu thuẫn khách quan giữa lực lượng sản xuất và quan hệ sản xuất chứ không phải do "lòng người suy đồi".',
    trapWarning:
      'Sinh viên dễ lưỡng lự trước cụm từ "phát hiện vĩ đại nhất", nhưng đây chính là nhận định kinh điển của Ph. Ăngghen và V.I. Lênin về hai phát kiến vĩ đại của C. Mác (CNDV lịch sử và học thuyết giá trị thặng dư).',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-11',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Điều kiện và tiền đề ra đời triết học Mác',
    question:
      'Ba phát minh lớn của khoa học tự nhiên giữa thế kỷ XIX (định luật bảo toàn và chuyển hóa năng lượng, thuyết tế bào, thuyết tiến hóa) là nguồn gốc lý luận trực tiếp hình thành triết học Mác.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Ba phát minh đó là TIỀN ĐỀ KHOA HỌC TỰ NHIÊN, không phải nguồn gốc lý luận trực tiếp.',
    explanation:
      'Nhận định SAI. Cần phân biệt chính xác ba nhóm điều kiện, tiền đề cho sự ra đời của chủ nghĩa Mác: (1) Điều kiện kinh tế - xã hội; (2) Nguồn gốc lý luận trực tiếp (Triết học cổ điển Đức, Kinh tế chính trị học cổ điển Anh, Chủ nghĩa xã hội không tưởng Pháp); và (3) Tiền đề khoa học tự nhiên (Định luật bảo toàn và chuyển hóa năng lượng, Thuyết tế bào, Thuyết tiến hóa của Ch. Darwin). Việc đánh tráo "tiền đề khoa học tự nhiên" thành "nguồn gốc lý luận trực tiếp" là sai về phân loại học thuật.',
    example:
      'Thuyết tế bào và thuyết tiến hóa cung cấp bằng chứng khoa học thực nghiệm chứng minh tính thống nhất vật chất và sự phát triển biện chứng của giới sinh vật (tiền đề KHTN), còn phép biện chứng của Hegel mới là nguồn gốc lý luận trực tiếp.',
    trapWarning:
      'Bẫy đánh tráo khái niệm "tiền đề khoa học tự nhiên" thành "nguồn gốc lý luận trực tiếp" — tên 3 phát minh hoàn toàn đúng khiến người đọc đọc lướt rất dễ khoanh ĐÚNG.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-12',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Sự thống nhất giữa tính đảng và tính khoa học',
    question:
      'Triết học Mác - Lênin công khai khẳng định tính đảng giai cấp công nhân nên tất yếu làm suy giảm tính khách quan khoa học.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Tính đảng cộng sản và tính khoa học khách quan thống nhất hữu cơ vì lợi ích giai cấp công nhân phù hợp quy luật lịch sử.',
    explanation:
      'Nhận định SAI. Tính giai cấp, tính đảng chỉ đối lập với tính khách quan khoa học đối với những giai cấp bóc lột đang đi ngược chiều tiến bộ lịch sử (buộc phải che giấu hoặc bóp méo sự thật để bảo vệ đặc quyền). Ngược lại, giai cấp công nhân hiện đại đại diện cho phương thức sản xuất tiên tiến, có lợi ích cơ bản thống nhất với lợi ích của nhân dân lao động và chiều hướng vận động khách quan của lịch sử. Vì vậy, trong triết học Mác - Lênin, lập trường tính đảng càng kiên định thì yêu cầu tôn trọng sự thật khách quan khoa học càng triệt để.',
    example:
      'Để giải phóng mình và toàn xã hội, giai cấp công nhân cần nhận thức đúng đắn quy luật khách quan của nền sản xuất tư bản chủ nghĩa (như trong bộ "Tư bản" của C. Mác) chứ không cần bất kỳ ảo tưởng tô hồng nào.',
    trapWarning:
      'Bẫy định kiến thông thường cho rằng "đã đứng về một đảng phái/giai cấp thì không thể khách quan", kết hợp với từ "tất yếu làm suy giảm".',
    difficulty: 'nang-cao',
  },
  {
    id: 'tf-13',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Chức năng thế giới quan và phương pháp luận',
    question:
      'Triết học Mác - Lênin cung cấp sẵn các công thức vạn năng và lời giải cụ thể thay thế cho các ngành khoa học chuyên ngành như kinh tế học, luật học hay vật lý học.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Triết học Mác - Lênin là thế giới quan và phương pháp luận chung nhất, không làm thay khoa học cụ thể.',
    explanation:
      'Nhận định SAI. Chức năng cơ bản của triết học Mác - Lênin là chức năng thế giới quan duy vật biện chứng và chức năng phương pháp luận chung nhất. Ph. Ăngghen và V.I. Lênin nhiều lần nhấn mạnh học thuyết của Mác không phải là giáo điều có sẵn để rập khuôn máy móc, càng không làm thay nhiệm vụ nghiên cứu thực nghiệm, định lượng của các khoa học chuyên ngành; nó chỉ định hướng nguyên tắc tư duy để các nhà khoa học và người hoạt động thực tiễn tránh rơi vào siêu hình, duy tâm.',
    example:
      'Nguyên tắc toàn diện của triết học giúp nhà quản trị kinh doanh biết khảo sát đa chiều các nhân tố vĩ mô - vi mô, nhưng để định giá sản phẩm tối ưu vẫn phải dùng mô hình kinh tế lượng, tài chính và nghiên cứu thị trường chuyên sâu.',
    trapWarning:
      'Bẫy cụm từ "cung cấp sẵn các công thức vạn năng" và "thay thế cho các ngành khoa học chuyên ngành" — biến triết học thành bệnh giáo điều.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-14',
    kind: 'true-false',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Bản chất của triết học Mác - Lênin',
    question:
      'Trong triết học Mác - Lênin, chủ nghĩa duy vật và phép biện chứng thống nhất hữu cơ với nhau.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Mỗi luận điểm duy vật đều mang tính biện chứng và mỗi nguyên tắc biện chứng đều đứng trên nền tảng duy vật.',
    explanation:
      'Nhận định ĐÚNG. Trước C. Mác, chủ nghĩa duy vật và phép biện chứng bị tách rời nhau: chủ nghĩa duy vật thế kỷ XVII - XVIII bị cầm tù trong phương pháp tư duy siêu hình, còn phép biện chứng cổ điển Đức lại bị đặt trên nền tảng duy tâm thần bí. Công lao vĩ đại của C. Mác và Ph. Ăngghen là hợp nhất chúng thành một chỉnh thể thống nhất hữu cơ không thể tách rời: chủ nghĩa duy vật mang bản chất biện chứng và phép biện chứng mang bản chất duy vật.',
    example:
      'Khi giải thích nguồn gốc ý thức, triết học Mác - Lênin vừa khẳng định bộ óc vật chất và thế giới khách quan có trước (duy vật), vừa chỉ ra sự tác động trở lại năng động sáng tạo của ý thức thông qua thực tiễn (biện chứng).',
    trapWarning:
      'Đừng nhầm câu này với bẫy "lắp ghép cơ học": "lắp ghép cơ học" thì SAI, còn "thống nhất hữu cơ" giữa chủ nghĩa duy vật và phép biện chứng là đặc trưng cốt lõi ĐÚNG của triết học Mác - Lênin.',
    difficulty: 'co-ban',
  },

  // ============================================================================
  // CHƯƠNG 2A (chuong-2a): tf-15 -> tf-32 (18 câu | lesson-03, lesson-04, lesson-05)
  // ============================================================================
  {
    id: 'tf-15',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Định nghĩa vật chất của V.I. Lênin đã đồng nhất phạm trù vật chất triết học với các dạng vật thể cụ thể cảm tính.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Định nghĩa của Lênin phân biệt rõ phạm trù vật chất (thực tại khách quan) với các dạng vật thể cụ thể.',
    explanation:
      'Nhận định SAI. Chính chủ nghĩa duy vật trước Mác mới mắc sai lầm đồng nhất vật chất với vật thể hoặc một thuộc tính cụ thể của vật thể (nước, lửa, nguyên tử, khối lượng cơ học), dẫn tới cuộc khủng hoảng vật lý học cuối thế kỷ XIX khi phát hiện ra điện tử và tia X. Định nghĩa vật chất của V.I. Lênin trong tác phẩm "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán" đã khắc phục triệt để sai lầm đó bằng cách chỉ ra thuộc tính phổ biến nhất, duy nhất để nhận biết vật chất là "thực tại khách quan" tồn tại độc lập với ý thức con người.',
    example:
      'Trường điện từ, sóng hấp dẫn hay hạt photon không phải là "hòn đá, cái bàn" có khối lượng nghỉ cố định, nhưng chúng tồn tại thực ngoài ý thức con người nên hoàn toàn thuộc phạm trù vật chất theo định nghĩa của V.I. Lênin.',
    trapWarning:
      'Bẫy cụm từ "đồng nhất... với các dạng vật thể cụ thể" — gán ngược hạn chế của chủ nghĩa duy vật cũ cho định nghĩa kinh điển của V.I. Lênin.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-16',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Phương thức tồn tại của vật chất: Vận động và đứng im',
    question:
      'Theo chủ nghĩa duy vật biện chứng, vận động của vật chất là tuyệt đối, vĩnh viễn, còn đứng im chỉ là tương đối, tạm thời.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Vận động là thuộc tính cố hữu của vật chất; đứng im chỉ xảy ra trong một quan hệ, một hình thức vận động và thời gian tạm thời.',
    explanation:
      'Nhận định ĐÚNG. Vận động hiểu theo nghĩa chung nhất là mọi sự biến đổi nói chung, là phương thức tồn tại và thuộc tính cố hữu không thể tách rời của vật chất, do mâu thuẫn bên trong vật chất tự thân quy định nên mang tính tuyệt đối, vĩnh viễn. Ngược lại, đứng im chỉ là một trạng thái đặc biệt của vận động (vận động trong thăng bằng, ổn định về chất) mang tính tương đối và tạm thời vì chỉ đúng trong một hệ quy chiếu xác định, đối với một hình thức vận động cụ thể và trong một khoảng thời gian hữu hạn.',
    example:
      'Tòa nhà A2 Đại học Kinh tế Quốc dân đứng im tương đối về mặt cơ học so với mặt đất, nhưng cùng lúc đó nó đang quay theo Trái Đất quanh Mặt Trời và các phân tử bê tông bên trong vẫn dao động nhiệt, biến đổi hóa lý từng giây.',
    trapWarning:
      'Chú ý không bị lừa đảo vế: "Vận động tuyệt đối, đứng im tương đối" là ĐÚNG; chỉ khi nào đề đảo ngược thành "Đứng im tuyệt đối" hoặc "Vận động tương đối" mới SAI.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-17',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Năm hình thức vận động cơ bản của vật chất',
    question:
      'Theo phân loại của Ph. Ăngghen, vận động xã hội là hình thức vận động cao nhất nên có thể quy giản hoàn toàn về vận động sinh học và vận động cơ học.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Hình thức vận động cao bao hàm hình thức thấp nhưng có chất riêng đặc thù, tuyệt đối không thể quy giản về hình thức thấp.',
    explanation:
      'Nhận định SAI. Ph. Ăngghen chia vận động của vật chất thành 5 hình thức cơ bản từ thấp đến cao: cơ học, vật lý, hóa học, sinh học và xã hội. Các hình thức vận động cao ra đời trên cơ sở bao hàm các hình thức vận động thấp hơn, nhưng mỗi hình thức vận động cao lại có kết cấu vật chất và quy luật đặc trưng riêng về chất, không thể quy giản hay giải thích trọn vẹn bằng các quy luật của hình thức vận động thấp hơn.',
    example:
      'Thuyết "Đác-uyn xã hội" đem quy luật chọn lọc sinh học "cá lớn nuốt cá bé" của giới động vật áp đặt nguyên xi để biện hộ cho chiến tranh xâm lược và phân hóa giàu nghèo trong xã hội tư bản là sai lầm quy giản siêu hình.',
    trapWarning:
      'Bẫy cụm từ "quy giản hoàn toàn về..." — vế đầu "vận động xã hội là hình thức vận động cao nhất" rất đúng nhằm dẫn dụ sinh viên bỏ qua sai lầm quy giản ở vế sau.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-18',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian và thời gian',
    question:
      'Không gian và thời gian có thể tồn tại độc lập, tách rời khỏi vật chất đang vận động.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Không gian và thời gian là hình thức tồn tại khách quan gắn liền không tách rời với vật chất vận động.',
    explanation:
      'Nhận định SAI. Chủ nghĩa duy vật biện chứng khẳng định không gian (quảng tính, trật tự kết cấu cùng tồn tại) và thời gian (độ dài diễn biến, trình tự kế tiếp) là những hình thức tồn tại khách quan của bản thân vật chất đang vận động. V.I. Lênin chỉ rõ: trong thế giới không có gì ngoài vật chất đang vận động, và vật chất đang vận động không thể vận động ở đâu khác ngoài không gian và thời gian. Quan niệm về "không gian trống rỗng thuần túy" tách rời vật chất là quan điểm siêu hình của cơ học cổ điển Newton đã bị thuyết tương đối của A. Einstein bác bỏ.',
    example:
      'Thuyết tương đối rộng của Einstein chứng minh trường hấp dẫn của các thiên thể có khối lượng lớn làm cong không - thời gian và làm thời gian trôi chậm lại, chứng tỏ không - thời gian gắn chặt với vật chất vận động.',
    trapWarning:
      'Bẫy cụm từ "tồn tại độc lập, tách rời khỏi vật chất" — dễ nhầm với tính khách quan của không gian, thời gian (khách quan với ý thức con người chứ KHÔNG tách rời vật chất).',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-19',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Ý nghĩa phương pháp luận của định nghĩa vật chất',
    question:
      'Theo định nghĩa vật chất của V.I. Lênin, những quy luật kinh tế khách quan (như quy luật giá trị, quy luật cung - cầu) không thuộc phạm trù vật chất vì con người không thể nhìn thấy hay cầm nắm trực tiếp được chúng.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Tồn tại xã hội, quan hệ vật chất và quy luật kinh tế tồn tại khách quan ngoài ý thức nên mang tính vật chất xã hội.',
    explanation:
      'Nhận định SAI. Giá trị to lớn của định nghĩa vật chất của V.I. Lênin là mở rộng phạm trù vật chất sang lĩnh vực đời sống xã hội: bất cứ thực tại nào tồn tại khách quan, độc lập với ý thức xã hội đều mang tính vật chất. Trong kinh tế - xã hội, vật chất không chỉ là nhà xưởng, máy móc hữu hình mà còn tồn tại dưới dạng các quan hệ sản xuất vật chất và các quy luật kinh tế khách quan; con người không nhìn thấy chúng bằng mắt thường nhưng nhận thức được chúng qua biểu hiện giá cả, lạm phát, khủng hoảng.',
    example:
      'Dù không ai "cầm nắm" được quy luật cung - cầu bằng tay, nhưng khi ngân hàng trung ương bơm tiền vượt quá lưu thông hàng hóa, lạm phát khách quan vẫn tất yếu xảy ra bất chấp mong muốn chủ quan.',
    trapWarning:
      'Bẫy đánh đồng "vật chất" với "vật thể hữu hình nhìn thấy, cầm nắm được" — rất hay gặp trong câu hỏi vận dụng dành cho sinh viên khối ngành kinh tế NEU.',
    difficulty: 'nang-cao',
  },
  {
    id: 'tf-20',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Tính thống nhất vật chất của thế giới',
    question:
      'Thế giới thống nhất ở tính vật chất của nó; chỉ có một thế giới duy nhất và thống nhất là thế giới vật chất tồn tại khách quan.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Nhất nguyên luận duy vật biện chứng khẳng định thế giới vật chất là duy nhất, vĩnh viễn, vô tận.',
    explanation:
      'Nhận định ĐÚNG. Chủ nghĩa duy vật biện chứng bác bỏ cả nhị nguyên luận lẫn nhất nguyên luận duy tâm (cho rằng thế giới thống nhất ở sự tồn tại nói chung hay ở tinh thần, Thượng đế). Thế giới thống nhất ở tính vật chất thể hiện ở chỗ: chỉ có một thế giới duy nhất là thế giới vật chất tồn tại khách quan, vĩnh viễn, vô hạn, không do ai sinh ra và không bị tiêu diệt; mọi bộ phận trong thế giới đều là những dạng cụ thể của vật chất có liên hệ, chuyển hóa lẫn nhau, và ngay cả ý thức cũng chỉ là sản phẩm của một dạng vật chất có tổ chức cao là bộ óc người.',
    example:
      'Quang phổ học chứng minh các ngôi sao cách Trái Đất hàng tỷ năm ánh sáng cũng được cấu tạo từ những nguyên tố hóa học vật chất tương đồng với các nguyên tố trên Trái Đất.',
    trapWarning:
      'Lưu ý phân biệt: "Thế giới thống nhất ở tính vật chất" là ĐÚNG (CNDV biện chứng), còn "Thế giới thống nhất ở tính tồn tại của nó" là SAI (ngụy biện của E. Dühring bị Ph. Ăngghen phê phán).',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-21',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc tự nhiên của ý thức',
    question:
      'Ý thức là thuộc tính phổ biến vốn có của mọi dạng vật chất trong tự nhiên.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — PHẢN ÁNH mới là thuộc tính của mọi dạng vật chất, còn Ý THỨC chỉ là thuộc tính của bộ óc con người.',
    explanation:
      'Nhận định SAI. Theo V.I. Lênin, mọi dạng vật chất đều có một thuộc tính chung gần giống với cảm giác là thuộc tính PHẢN ÁNH (từ phản ánh vật lý - hóa học ở giới vô cơ, phản ánh sinh học ở thực vật - động vật, tâm lý động vật bậc cao cho đến phản ánh ý thức). Còn Ý THỨC là hình thức phản ánh cao nhất, chỉ gắn riêng với một dạng vật chất sống có tổ chức tinh vi nhất là bộ óc con người kết hợp với lao động và ngôn ngữ. Cho rằng mọi vật chất đều có ý thức là rơi vào thuyết "vật hoạt luận".',
    example:
      'Thanh sắt bị rỉ sét trong không khí ẩm hay hoa hướng dương quay về phía ánh sáng Mặt Trời là phản ánh hóa học và phản ánh kích thích sinh học, hoàn toàn không phải hành vi có ý thức.',
    trapWarning:
      'Bẫy đánh tráo hai khái niệm "Phản ánh" và "Ý thức" đi kèm từ "mọi dạng vật chất" — câu hỏi bẫy kinh điển nhất phần nguồn gốc ý thức.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-22',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Bản chất của ý thức và Trí tuệ nhân tạo (AI)',
    question:
      'Trí tuệ nhân tạo (AI) hiện đại đã có bản chất giống hệt ý thức con người và có thể thay thế hoàn toàn ý thức con người.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — AI chỉ là quá trình vật chất kỹ thuật mô phỏng thao tác tư duy, không có bản chất lịch sử - xã hội như ý thức người.',
    explanation:
      'Nhận định SAI. Dù trí tuệ nhân tạo (AI) có tốc độ tính toán và xử lý dữ liệu vượt trội con người ở nhiều tác vụ chuyên biệt, bản chất của AI vẫn là hệ thống máy móc vật lý vận hành theo thuật toán và dữ liệu do con người tạo ra. Ý thức con người là sự phản ánh năng động, sáng tạo mang bản chất xã hội - lịch sử, gắn liền với lao động thực tiễn, nhu cầu sinh tồn, tình cảm, đạo đức và sự tự ý thức; do đó người máy thông minh không có bản chất giống hệt và không thể thay thế hoàn toàn ý thức con người.',
    example:
      'Một mô hình AI có thể phân tích hàng triệu báo cáo tài chính trong vài giây để gợi ý danh mục đầu tư, nhưng mục đích đầu tư vì trách nhiệm gia đình, đạo đức kinh doanh và quyết định chịu trách nhiệm pháp lý cuối cùng vẫn thuộc về con người.',
    trapWarning:
      'Bẫy cụm từ "bản chất giống hệt" và "thay thế hoàn toàn" — gắn với chủ đề thời sự công nghệ AI rất hay được thầy Thuân đưa vào đề thi và câu hỏi liên hệ.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-23',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc xã hội của ý thức',
    question:
      'Trong các nguồn gốc hình thành ý thức, nguồn gốc xã hội (lao động và ngôn ngữ) là nhân tố quyết định trực tiếp nhất sự ra đời của ý thức.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Nguồn gốc tự nhiên là điều kiện cần, còn nguồn gốc xã hội (lao động và ngôn ngữ) là điều kiện đủ quyết định trực tiếp.',
    explanation:
      'Nhận định ĐÚNG. Ý thức ra đời từ hai nguồn gốc không thể tách rời là nguồn gốc tự nhiên (bộ óc người và thế giới khách quan) và nguồn gốc xã hội (lao động và ngôn ngữ). Trong đó, nguồn gốc tự nhiên đóng vai trò tiền đề vật chất (điều kiện cần), còn nguồn gốc xã hội — trước hết là thực tiễn lao động cải tạo tự nhiên và sự hình thành ngôn ngữ ("cái vỏ vật chất của tư duy") — giữ vai trò quyết định trực tiếp nhất (điều kiện đủ) chuyển hóa bộ não vượn người và tâm lý động vật thành bộ óc người và ý thức xã hội.',
    example:
      'Những đứa trẻ không may bị lạc và lớn lên trong bầy thú hoang từ sơ sinh dù vẫn có cấu tạo bộ não người (nguồn gốc tự nhiên) nhưng do tách rời lao động, giao tiếp ngôn ngữ và cộng đồng xã hội nên không hình thành được ý thức con người.',
    trapWarning:
      'Nhiều sinh viên nhầm rằng "theo chủ nghĩa duy vật thì nguồn gốc tự nhiên phải quyết định trực tiếp hơn nguồn gốc xã hội" rồi chọn SAI — hãy nhớ lao động xã hội chính là hoạt động vật chất thực tiễn!',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-24',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Bản chất xã hội của ý thức',
    question:
      'Vì ý thức là chức năng của bộ óc con người nên bản chất của ý thức hoàn toàn chỉ là một hiện tượng tự nhiên - sinh học thuần túy.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Bộ óc là cơ quan vật chất của ý thức, nhưng bản chất của ý thức ngay từ đầu đã là một hiện tượng lịch sử - xã hội.',
    explanation:
      'Nhận định SAI. Chủ nghĩa duy vật tầm thường thế kỷ XIX từng sai lầm khi quy ý thức thành sản phẩm sinh lý thuần túy kiểu "óc tiết ra tư tưởng giống như gan tiết ra mật". Chủ nghĩa duy vật biện chứng khẳng định bộ óc người là cơ quan vật chất không thể thiếu của ý thức, nhưng bản chất của ý thức là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh năng động, sáng tạo gắn liền với lao động, ngôn ngữ và các quan hệ xã hội; vì vậy ý thức mang bản chất xã hội sâu sắc.',
    example:
      'Tư duy khởi nghiệp số, khái niệm thương mại điện tử hay ý thức pháp luật của sinh viên thế kỷ XXI không phải do đột biến sinh học bộ não mà do đời sống kinh tế - xã hội hiện đại quy định.',
    trapWarning:
      'Bẫy cụm từ "hoàn toàn chỉ là một hiện tượng tự nhiên - sinh học thuần túy" — biến chủ nghĩa duy vật biện chứng thành chủ nghĩa duy vật tầm thường.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-25',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Mối quan hệ vật chất - ý thức và nguyên tắc khách quan',
    question:
      'Trong nhận thức và hoạt động thực tiễn, để quán triệt nguyên tắc khách quan, con người chỉ cần tôn trọng quy luật khách quan là đủ, không cần phát huy tính năng động chủ quan.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Nguyên tắc phương pháp luận đòi hỏi thống nhất cả hai mặt: tôn trọng khách quan ĐI ĐÔI VỚI phát huy tính năng động chủ quan.',
    explanation:
      'Nhận định SAI. Từ mối quan hệ biện chứng giữa vật chất và ý thức (vật chất quyết định ý thức, đồng thời ý thức có tính độc lập tương đối và tác động trở lại vật chất thông qua thực tiễn), triết học Mác - Lênin rút ra nguyên tắc phương pháp luận thống nhất hai yêu cầu: vừa phải xuất phát từ thực tế khách quan, tôn trọng quy luật khách quan, vừa phải phát huy tính năng động sáng tạo của ý thức. Nếu chỉ tôn trọng khách quan mà phủ nhận nhân tố chủ quan sẽ rơi vào chủ nghĩa khách quan thụ động, ỷ lại, bó tay trước hoàn cảnh.',
    example:
      'Trước xu thế chuyển đổi số khách quan của nền kinh tế, doanh nghiệp không thể ngồi yên "chờ thị trường tự điều tiết" mà phải chủ động đào tạo nhân sự, đổi mới mô hình quản trị và ứng dụng công nghệ để bứt phá.',
    trapWarning:
      'Bẫy từ hạn định "chỉ cần... là đủ, không cần..." — cắt bỏ vế thứ hai không thể thiếu của nguyên tắc tôn trọng khách quan kết hợp phát huy năng động chủ quan.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-26',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Sự tác động trở lại của ý thức đối với vật chất',
    question:
      'Ý thức tự nó không thể trực tiếp làm biến đổi thế giới vật chất mà phải thông qua hoạt động thực tiễn vật chất của con người.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Tư tưởng tự nó không dịch chuyển được một hạt bụi nếu không thông qua hành động vật chất của con người.',
    explanation:
      'Nhận định ĐÚNG. Chủ nghĩa duy vật biện chứng khẳng định vai trò to lớn của ý thức, tri thức khoa học và ý chí cách mạng, nhưng không thần thánh hóa ý thức như chủ nghĩa duy tâm. C. Mác viết: "Vũ khí của sự phê phán cố nhiên không thể thay thế được sự phê phán của vũ khí, lực lượng vật chất chỉ có thể bị đánh đổ bằng lực lượng vật chất; nhưng lý luận cũng sẽ trở thành lực lượng vật chất một khi nó thâm nhập vào quần chúng". Mọi ý tưởng chỉ biến thành hiện thực khi con người tổ chức hoạt động thực tiễn sử dụng công cụ, phương tiện vật chất.',
    example:
      'Một bản kế hoạch kinh doanh khởi nghiệp dù xuất sắc đến đâu trên giấy cũng không tạo ra doanh thu nếu đội ngũ sáng lập không huy động vốn, xây dựng sản phẩm và bán hàng ngoài thị trường thực tế.',
    trapWarning:
      'Đừng hiểu nhầm câu này phủ nhận vai trò của ý thức — câu nhận định khẳng định đúng cơ chế bắt buộc để ý thức tác động trở lại vật chất là "thông qua hoạt động thực tiễn".',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-27',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Hai loại hình biện chứng: Biện chứng khách quan và biện chứng chủ quan',
    question:
      'Biện chứng chủ quan là sự phản ánh biện chứng khách quan của thế giới vật chất vào trong bộ óc và tư duy của con người.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Biện chứng của bản thân sự vật (khách quan) quy định biện chứng của khái niệm, tư duy (chủ quan).',
    explanation:
      'Nhận định ĐÚNG. Ph. Ăngghen phân biệt hai hình thức biện chứng thống nhất với nhau: biện chứng khách quan là biện chứng chi phối trong toàn bộ giới tự nhiên và xã hội vật chất khách quan; còn biện chứng chủ quan (tư duy biện chứng) chỉ là sự phản ánh sự vận động thông qua các mặt đối lập vốn có trong thế giới khách quan vào ý thức, tư duy con người. Biện chứng khách quan giữ vai trò quyết định, còn biện chứng chủ quan có tính độc lập tương đối.',
    example:
      'Sự thống nhất và mâu thuẫn giữa cung và cầu trên thị trường hàng hóa là biện chứng khách quan; còn mô hình lý thuyết cung - cầu trong giáo trình Kinh tế vi mô phản ánh mối liên hệ đó là biện chứng chủ quan.',
    trapWarning:
      'Chú ý thứ tự chiều phản ánh: "Biện chứng chủ quan phản ánh biện chứng khách quan" là ĐÚNG; nếu đảo ngược thành "Biện chứng khách quan phản ánh biện chứng chủ quan" sẽ rơi vào duy tâm Hegel (SAI).',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-28',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Nguyên lý về mối liên hệ phổ biến và quan điểm toàn diện',
    question:
      'Quán triệt quan điểm toàn diện đòi hỏi khi xem xét sự vật phải coi mọi mối liên hệ của nó đều có vị trí, vai trò ngang bằng nhau.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Cào bằng mọi mối liên hệ là chủ nghĩa chiết trung; quan điểm toàn diện đòi hỏi phải phân biệt mối liên hệ cơ bản, chủ yếu.',
    explanation:
      'Nhận định SAI. Tính đa dạng, phong phú của các mối liên hệ chỉ ra rằng sự vật có mối liên hệ bên trong và bên ngoài, cơ bản và không cơ bản, chủ yếu và thứ yếu, trực tiếp và gián tiếp. Quan điểm toàn diện yêu cầu xem xét tất cả các mặt, các mối liên hệ của sự vật NHƯNG đồng thời phải biết phân loại, đánh giá đúng vị trí, vai trò của từng mối liên hệ để rút ra mặt bản chất, trọng tâm. Việc dàn trải, cào bằng mọi mối liên hệ ngang nhau chính là sai lầm của chủ nghĩa chiết trung.',
    example:
      'Khi sinh viên NEU lập kế hoạch học kỳ, phải cân đối cả học chuyên ngành, ngoại ngữ, nghiên cứu khoa học, hoạt động CLB và làm thêm, nhưng phải xác định nhiệm vụ trọng tâm cốt lõi là học tập và rèn luyện năng lực nghề nghiệp thay vì chia đều thời gian cơ học.',
    trapWarning:
      'Bẫy đánh tráo "quan điểm toàn diện" với "bình quân dàn trải / chủ nghĩa chiết trung" qua cụm từ "vị trí, vai trò ngang bằng nhau".',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-29',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Nguyên lý về sự phát triển: Phân biệt vận động và phát triển',
    question:
      'Theo chủ nghĩa duy vật biện chứng, mọi sự vận động, biến đổi của sự vật trong thế giới đều là sự phát triển.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Vận động bao gồm mọi biến đổi (tiến lên, thụt lùi, tuần hoàn), còn phát triển chỉ là khuynh hướng vận động đi lên.',
    explanation:
      'Nhận định SAI. Phạm trù "vận động" rộng hơn phạm trù "phát triển". Vận động là mọi sự biến đổi nói chung, bao hàm cả khuynh hướng đi lên, khuynh hướng suy thoái đi xuống và sự vận động tuần hoàn lặp lại ở trình độ cũ. Trong khi đó, phát triển là một phạm trù triết học dùng để chỉ quá trình vận động theo khuynh hướng tiến lên từ thấp đến cao, từ đơn giản đến phức tạp, từ kém hoàn thiện đến hoàn thiện hơn (ra đời cái mới hợp quy luật). Do đó, mọi sự phát triển đều là vận động, nhưng không phải mọi sự vận động đều là phát triển.',
    example:
      'Doanh nghiệp mở rộng quy mô chuyển đổi sang công nghệ xanh hiện đại là sự phát triển; còn doanh nghiệp làm ăn thua lỗ dẫn tới phá sản hay hiện tượng xói mòn đất đai vẫn là sự vận động nhưng không phải là sự phát triển của đối tượng đó.',
    trapWarning:
      'Bẫy lượng từ phổ quát "mọi sự vận động... đều là sự phát triển" — một trong những câu hỏi nhận định xuất hiện dày đặc nhất trong các đề thi giữa kỳ và cuối kỳ NEU.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-30',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Tính chất của sự phát triển',
    question:
      'Sự phát triển của sự vật, hiện tượng diễn ra theo một đường thẳng tắp, liên tục tiến lên mà không có bất kỳ bước quanh co hay thụt lùi tạm thời nào.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Phát triển là quá trình phức tạp theo đường "xoáy ốc", có thể bao hàm những bước quanh co, thất bại hoặc thụt lùi tạm thời.',
    explanation:
      'Nhận định SAI. Quan niệm coi sự phát triển là đường thẳng tắp tăng giảm thuần túy về lượng là quan điểm siêu hình. Phép biện chứng duy vật khẳng định phát triển là cuộc đấu tranh gay gắt giữa cái mới tiến bộ và cái cũ lỗi thời trong muôn vàn mối liên hệ đan xen; vì vậy con đường phát triển không thẳng tắp mà diễn ra theo hình "xoáy ốc" quanh co, phức tạp, đôi khi có những bước chững lại hoặc thụt lùi tạm thời cục bộ, nhưng xét về khuynh hướng tất yếu chung thì cái mới hợp quy luật cuối cùng vẫn chiến thắng.',
    example:
      'Quá trình tăng trưởng của một nền kinh tế không phải năm nào GDP cũng tăng đều một đường thẳng mà trải qua các chu kỳ điều chỉnh, suy thoái ngắn hạn rồi tái cơ cấu để vươn lên quy mô và năng suất cao hơn.',
    trapWarning:
      'Bẫy cụm từ "đường thẳng tắp, liên tục tiến lên" và "không có bất kỳ bước quanh co hay thụt lùi tạm thời nào" — ý nghĩa phương pháp luận của nguyên tắc phát triển chính là giúp ta lạc quan khoa học, không bi quan nản chí khi gặp thất bại tạm thời.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-31',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Tính khách quan của sự phát triển',
    question:
      'Nguồn gốc của sự phát triển nằm ngay trong bản thân sự vật, hiện tượng, do sự thống nhất và đấu tranh giữa các mặt đối lập bên trong sự vật quy định.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Tính khách quan của sự phát triển bắt nguồn từ việc giải quyết mâu thuẫn nội tại tự thân của sự vật.',
    explanation:
      'Nhận định ĐÚNG. Khi bàn về tính khách quan của sự phát triển, phép biện chứng duy vật chỉ rõ nguồn gốc của sự phát triển không nằm ở lực lượng siêu nhiên (như chủ nghĩa duy tâm, tôn giáo quan niệm) và cũng không thuần túy do cú hích ngoại lực bên ngoài (như quan điểm siêu hình cơ giới), mà nằm ngay trong bản thân sự vật, hiện tượng; thực chất là quá trình tự thân giải quyết mâu thuẫn giữa các mặt đối lập bên trong sự vật đó, không phụ thuộc vào ý muốn chủ quan của con người.',
    example:
      'Sự phát triển năng lực chuyên môn của một sinh viên xét đến cùng bắt nguồn từ mâu thuẫn bên trong giữa yêu cầu kiến thức nghề nghiệp ngày càng cao với trình độ hiện có của chính bản thân sinh viên đó, chứ không thầy cô nào học thay được.',
    trapWarning:
      'Câu khẳng định chuẩn lý luận 100% — đừng bị đánh lừa chỉ vì thấy câu nhắc đến "mặt đối lập" ngay trong bài Nguyên lý về sự phát triển.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-32',
    kind: 'true-false',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Quan điểm lịch sử - cụ thể',
    question:
      'Quan điểm lịch sử - cụ thể yêu cầu khi nhận thức và giải quyết vấn đề phải gắn sự vật với không gian, thời gian và những điều kiện, hoàn cảnh lịch sử xác định của nó.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Không có chân lý trừu tượng; mọi sự vật chỉ bộc lộ bản chất, quy luật trong điều kiện không - thời gian cụ thể.',
    explanation:
      'Nhận định ĐÚNG. Được rút ra trực tiếp từ nguyên lý về mối liên hệ phổ biến và nguyên lý về sự phát triển, quan điểm lịch sử - cụ thể đòi hỏi khi phân tích, đánh giá hay đề ra chủ trương tác động vào bất kỳ sự vật, hiện tượng nào cũng phải đặt nó trong đúng bối cảnh không gian, thời gian và những mối liên hệ lịch sử cụ thể đã sinh ra và quy định sự tồn tại của nó; nhờ đó khắc phục bệnh giáo điều, rập khuôn máy móc kinh nghiệm nơi khác hoặc thời kỳ khác.',
    example:
      'Cơ chế kế hoạch hóa tập trung bao cấp từng phát huy tác dụng huy động tối đa nguồn lực cho tiền tuyến trong hoàn cảnh chiến tranh bảo vệ Tổ quốc, nhưng khi đất nước hòa bình xây dựng kinh tế thì không còn phù hợp và cần chuyển sang kinh tế thị trường định hướng XHCN.',
    trapWarning:
      'Đây là mệnh đề ĐÚNG hoàn toàn; cần phân biệt quan điểm lịch sử - cụ thể (tôn trọng bối cảnh khách quan) với chủ nghĩa tương đối tùy tiện.',
    difficulty: 'van-dung',
  },

  // ============================================================================
  // CHƯƠNG 2B (chuong-2b): tf-33 -> tf-49 (17 câu | lesson-06, lesson-07, lesson-08)
  // ============================================================================
  {
    id: 'tf-33',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-06',
    topic: 'Cặp phạm trù Cái riêng - Cái chung - Cái đơn nhất',
    question:
      'Cái riêng là một bộ phận của cái chung nên cái chung bao giờ cũng rộng hơn và phong phú, đa dạng hơn cái riêng.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Cái chung chỉ là một bộ phận nằm trong cái riêng (sâu sắc hơn), còn cái riêng mới toàn diện, phong phú hơn cái chung.',
    explanation:
      'Nhận định SAI. Trong ngôn ngữ đời thường ta hay nhầm "cái chung" là tập hợp lớn chứa các cá thể nhỏ, nhưng trong triết học Mác - Lênin, "cái riêng" là một sự vật, hiện tượng, quá trình hoàn chỉnh, còn "cái chung" chỉ là những mặt, những thuộc tính, yếu tố lặp lại ở nhiều cái riêng. Công thức chuẩn là: Cái riêng = Cái chung + Cái đơn nhất. Vì vậy, cái chung là bộ phận của cái riêng nên cái chung SÂU SẮC HƠN (phản ánh bản chất, quy luật), còn cái riêng là cái toàn bộ nên PHONG PHÚ, ĐA DẠNG HƠN cái chung.',
    example:
      'Mỗi doanh nghiệp cụ thể (cái riêng) vừa mang những đặc trưng chung của mọi doanh nghiệp như hạch toán thu - chi, tìm kiếm lợi nhuận (cái chung), vừa có văn hóa nội bộ, bí quyết công nghệ, đội ngũ nhân sự độc bản riêng (cái đơn nhất) nên phong phú hơn khái niệm "doanh nghiệp nói chung".',
    trapWarning:
      'Bẫy ngôn ngữ đời thường cực hiểm: cứ tưởng "chung > riêng" nên khoanh ĐÚNG! Ghi nhớ khẩu quyết thầy Thuân: "Cái riêng phong phú hơn, cái chung sâu sắc hơn".',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-34',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-06',
    topic: 'Cặp phạm trù Nguyên nhân và Kết quả',
    question:
      'Mọi hiện tượng xuất hiện trước về mặt thời gian đều là nguyên nhân sinh ra hiện tượng xuất hiện kế tiếp sau nó.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Nguyên nhân có trước kết quả, nhưng sự nối tiếp thời gian thuần túy chưa đủ tạo thành quan hệ sản sinh nhân - quả.',
    explanation:
      'Nhận định SAI. Nguyên nhân là sự tác động lẫn nhau giữa các mặt trong một sự vật hoặc giữa các sự vật với nhau gây ra những biến đổi nhất định (kết quả). Tuy nguyên nhân bao giờ cũng xuất hiện trước kết quả về mặt thời gian, nhưng giữa nguyên nhân và kết quả phải có mối liên hệ SẢN SINH tất yếu. Không được ngụy biện "sau cái đó tức là vì cái đó" (post hoc ergo propter hoc), cũng như phải phân biệt nguyên nhân thực sự với nguyên cớ và điều kiện.',
    example:
      'Ban ngày luôn xuất hiện trước ban đêm, mùa xuân luôn đến trước mùa hạ, nhưng ban ngày không phải là nguyên nhân sinh ra ban đêm (nguyên nhân thực sự của cả ngày lẫn đêm là sự tự quay quanh trục của Trái Đất).',
    trapWarning:
      'Bẫy ngụy biện nhân quả qua cụm từ "Mọi hiện tượng xuất hiện trước về mặt thời gian đều là nguyên nhân..." — thiếu hẳn yếu tố cốt lõi là "mối liên hệ sản sinh".',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-35',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-06',
    topic: 'Cặp phạm trù Tất nhiên và Ngẫu nhiên',
    question:
      'Trong nhận thức và hoạt động thực tiễn, con người phải dựa vào cái tất nhiên chứ không thể dựa vào cái ngẫu nhiên, nhưng đồng thời không được bỏ qua cái ngẫu nhiên.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Hoạch định dựa trên cái tất nhiên, đồng thời nghiên cứu cái ngẫu nhiên để tìm ra cái tất nhiên và dự phòng bất trắc.',
    explanation:
      'Nhận định ĐÚNG. Đây chính là ý nghĩa phương pháp luận chuẩn xác của cặp phạm trù Tất nhiên và Ngẫu nhiên. Vì cái tất nhiên bắt nguồn từ mối liên hệ bản chất bên trong và chi phối khuynh hướng phát triển cơ bản của sự vật nên trong hành động phải dựa vào cái tất nhiên. Tuy nhiên, cái tất nhiên không tồn tại thuần túy mà luôn vạch đường đi cho mình xuyên qua vô số cái ngẫu nhiên, và hai mặt này có thể chuyển hóa cho nhau; vì thế ta phải nghiên cứu các hiện tượng ngẫu nhiên để phát hiện quy luật tất nhiên ẩn đằng sau, đồng thời luôn có phương án dự phòng trước biến cố ngẫu nhiên.',
    example:
      'Nhà đầu tư chứng khoán xây dựng danh mục dài hạn dựa trên giá trị nội tại và tăng trưởng lợi nhuận của doanh nghiệp (cái tất nhiên), nhưng vẫn phải trích quỹ dự phòng rủi ro trước các cú sốc tin tức bất ngờ ngắn hạn (cái ngẫu nhiên).',
    trapWarning:
      'Câu có hai vế tưởng như mâu thuẫn ("không dựa vào cái ngẫu nhiên" nhưng "không bỏ qua cái ngẫu nhiên") dễ khiến sinh viên bối rối, song đây là luận điểm biện chứng hoàn toàn ĐÚNG.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-36',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-06',
    topic: 'Cặp phạm trù Nội dung và Hình thức',
    question:
      'Mỗi nội dung xác định chỉ có thể được thể hiện duy nhất qua một hình thức tương ứng và ngược lại.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Giữa nội dung và hình thức không có sự tương ứng cứng nhắc "một - một"; một nội dung có thể có nhiều hình thức và ngược lại.',
    explanation:
      'Nhận định SAI. Nội dung và hình thức thống nhất biện chứng với nhau nhưng không ràng buộc máy móc một chiều. Cùng một nội dung trong những điều kiện phát triển khác nhau có thể được thể hiện bằng nhiều hình thức phong phú khác nhau; ngược lại, cùng một hình thức tổ chức cũng có thể chứa đựng những nội dung khác nhau, thậm chí đối lập nhau. Vì vậy trong thực tiễn cần biết vận dụng linh hoạt mọi hình thức có thể có để phục vụ hiệu quả cho nội dung.',
    example:
      'Cùng một nội dung kiến thức môn Triết học Mác - Lênin có thể truyền tải qua bài giảng trên giảng đường, sách giáo trình, sơ đồ tư duy tương tác hoặc ngân hàng câu hỏi luyện thi trực tuyến; ngược lại hình thức công ty cổ phần có thể tồn tại trong cả nền kinh tế tư bản chủ nghĩa lẫn nền kinh tế thị trường định hướng XHCN.',
    trapWarning:
      'Bẫy từ hạn định tuyệt đối "chỉ có thể được thể hiện duy nhất qua một hình thức" — phủ nhận tính đa dạng trong mối quan hệ giữa nội dung và hình thức.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-37',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-06',
    topic: 'Cặp phạm trù Bản chất và Hiện tượng',
    question:
      'Giả tượng là hiện tượng xuyên tạc bản chất nên hoàn toàn không phản ánh bản chất của sự vật.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Giả tượng vẫn là một loại hiện tượng khách quan do bản chất sinh ra và vẫn phản ánh bản chất (dù dưới dạng đảo ngược, xuyên tạc).',
    explanation:
      'Nhận định SAI. Bản chất và hiện tượng thống nhất hữu cơ với nhau: bản chất bao giờ cũng bộc lộ ra qua hiện tượng, còn hiện tượng nào cũng biểu hiện bản chất ở mức độ nhất định. "Giả tượng" không phải ảo giác chủ quan vô căn cứ mà là một dạng hiện tượng khách quan đặc biệt do bản chất khúc xạ qua những điều kiện ngoại cảnh phức tạp; vì thế giả tượng VẪN phản ánh bản chất của sự vật, chỉ có điều nó phản ánh một cách xuyên tạc, chệch hướng hoặc đảo ngược y như ảnh ảo trong gương.',
    example:
      'Trong kinh tế tư bản chủ nghĩa, phạm trù "tiền công" bề ngoài hiện ra như giá cả của toàn bộ lao động công nhân đã bỏ ra (giả tượng che lấp bóc lột), nhưng chính giả tượng đó vẫn bắt nguồn từ và phản ánh bản chất quan hệ mua bán hàng hóa sức lao động.',
    trapWarning:
      'Bẫy cực khó thuộc nhóm phân loại điểm 9 - 10: thấy "giả tượng xuyên tạc bản chất" rất đúng nên dễ tưởng "không phản ánh bản chất" cũng đúng!',
    difficulty: 'nang-cao',
  },
  {
    id: 'tf-38',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-06',
    topic: 'Cặp phạm trù Khả năng và Hiện thực',
    question:
      'Trong đời sống xã hội, khả năng không thể tự động biến thành hiện thực nếu thiếu hoạt động thực tiễn có ý thức của con người.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Khác với tự nhiên biến đổi tự phát, trong xã hội mọi khả năng chuyển thành hiện thực đều cần nhân tố chủ quan con người.',
    explanation:
      'Nhận định ĐÚNG. Trong giới tự nhiên vô sinh hay hữu sinh hoang dã, khả năng có thể tự phát chuyển hóa thành hiện thực chỉ nhờ sự tương tác ngẫu nhiên hoặc tất yếu của các điều kiện tự nhiên khách quan (như hạt giống gặp đất ẩm, nhiệt độ thích hợp tự nảy mầm). Trái lại, trong lĩnh vực đời sống xã hội, mọi quy luật lịch sử đều vận hành thông qua hoạt động của những con người có ý thức, mục đích; do đó khả năng khách quan dù thuận lợi đến đâu cũng không thể tự biến thành hiện thực nếu thiếu sự nỗ lực tổ chức thực tiễn của nhân tố chủ quan.',
    example:
      'Việt Nam có vị trí địa kinh tế thuận lợi và lực lượng lao động trẻ (khả năng phát triển kinh tế cao), nhưng tiềm năng đó chỉ trở thành hiện thực tăng trưởng khi có đường lối thể chế đúng đắn của Nhà nước và nỗ lực sản xuất kinh doanh của doanh nghiệp, người dân.',
    trapWarning:
      'Lưu ý phạm vi câu hỏi đã chỉ rõ "Trong đời sống xã hội" nên nhận định hoàn toàn ĐÚNG (nếu đề nói "Trong cả tự nhiên lẫn xã hội..." thì mới SAI).',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-39',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-07',
    topic: 'Quy luật chuyển hóa từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại',
    question:
      'Mọi sự thay đổi về lượng của sự vật đều ngay lập tức dẫn đến sự thay đổi căn bản về chất của sự vật đó.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Trong giới hạn của Độ, lượng đổi chưa làm chất đổi căn bản; chỉ khi đạt Điểm nút và thực hiện Bước nhảy thì chất mới đổi.',
    explanation:
      'Nhận định SAI. Chất là mặt tương đối ổn định, còn lượng là mặt thường xuyên biến đổi. Sự thay đổi của lượng không lập tức làm thay đổi ngay chất căn bản của sự vật khi sự biến đổi đó còn nằm trong khoảng giới hạn gọi là ĐỘ (khoảng giới hạn mà sự thay đổi về lượng chưa phá vỡ sự thống nhất giữa chất và lượng). Chỉ khi lượng tích lũy vượt quá giới hạn Độ tại ĐIỂM NÚT và hội đủ điều kiện thực hiện BƯỚC NHẢY thì sự vật mới chuyển hóa căn bản từ chất cũ sang chất mới.',
    example:
      'Ở áp suất tiêu chuẩn, nước tăng nhiệt độ từ 20 độ C lên 50 độ C hay 90 độ C là sự thay đổi liên tục về lượng nhưng nước vẫn ở thể lỏng (chưa đổi chất trong giới hạn Độ từ 0 đến dưới 100 độ C); chỉ khi chạm điểm nút 100 độ C và tiếp tục thu nhiệt mới diễn ra bước nhảy hóa hơi.',
    trapWarning:
      'Bẫy hai cụm từ "Mọi sự thay đổi về lượng" và "ngay lập tức" — bỏ qua hoàn toàn các phạm trù trung gian sống còn của quy luật là Độ, Điểm nút và Bước nhảy.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-40',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-07',
    topic: 'Chiều tác động ngược lại của chất mới đối với lượng',
    question:
      'Khi chất mới ra đời từ bước nhảy, nó không thụ động mà tác động trở lại làm thay đổi quy mô, nhịp điệu và phương thức vận động mới của lượng.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Quy luật Lượng - Chất có tính hai chiều: lượng đổi dẫn đến chất đổi và chất mới ra đời quy định sự biến đổi mới của lượng.',
    explanation:
      'Nhận định ĐÚNG. Tên đầy đủ của quy luật là "Quy luật chuyển hóa từ những sự thay đổi về lượng dẫn đến những sự thay đổi về chất VÀ NGƯỢC LẠI". Vế "ngược lại" khẳng định khi bước nhảy hoàn thành và chất mới ra đời, chất mới sẽ thiết lập một giới hạn Độ mới, mở ra không gian phát triển mới làm thay đổi kết cấu, quy mô, trình độ và tốc độ tích lũy của lượng nhanh hơn, rộng lớn hơn so với khi còn ở chất cũ.',
    example:
      'Khi một sinh viên tốt nghiệp đại học và trở thành chuyên viên kiểm toán chuyên nghiệp (chất mới ra đời sau bước nhảy tốt nghiệp), tốc độ tích lũy kiến thức thực tiễn nghề nghiệp, thu nhập và mạng lưới quan hệ công việc (lượng mới) sẽ tăng nhanh và khác hẳn thời còn là học sinh phổ thông.',
    trapWarning:
      'Nhiều sinh viên chỉ học thuộc chiều xuôi "lượng đổi -> chất đổi" nên khi gặp câu hỏi về chiều ngược lại "chất mới tác động trở lại lượng" lại nghi ngờ chọn SAI.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-41',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-07',
    topic: 'Quy luật thống nhất và đấu tranh của các mặt đối lập',
    question:
      'Theo quy luật mâu thuẫn, sự thống nhất của các mặt đối lập là tuyệt đối, vĩnh viễn, còn sự đấu tranh giữa các mặt đối lập là tương đối, tạm thời.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Bị đảo ngược hoàn toàn: THỐNG NHẤT là tương đối, tạm thời; còn ĐẤU TRANH của các mặt đối lập mới là tuyệt đối, vĩnh viễn.',
    explanation:
      'Nhận định SAI. V.I. Lênin chỉ rõ: "Sự thống nhất (phù hợp, đồng nhất, tác dụng ngang nhau) của các mặt đối lập là có điều kiện, tạm thời, thoáng qua, tương đối. Sự đấu tranh của các mặt đối lập bài trừ lẫn nhau là tuyệt đối, cũng như sự phát triển, sự vận động là tuyệt đối". Tính tương đối của sự thống nhất gắn với trạng thái đứng im tương đối, ổn định tạm thời của sự vật cụ thể; còn tính tuyệt đối của sự đấu tranh gắn liền với tính tuyệt đối của sự vận động, phá vỡ cái cũ để chuyển hóa sang cái mới không ngừng.',
    example:
      'Trong nền kinh tế thị trường, sự cân bằng cung - cầu tại một mức giá (thống nhất) chỉ là tạm thời, thoáng qua ở một thời điểm; còn sự cạnh tranh, giằng co biến động giữa người mua và người bán, giữa các doanh nghiệp với nhau (đấu tranh) diễn ra liên tục không ngừng.',
    trapWarning:
      'Bẫy đảo cặp tính từ "tuyệt đối / tương đối" cực kỳ kinh điển giữa Vận động - Đứng im và Đấu tranh - Thống nhất của các mặt đối lập!',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-42',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-07',
    topic: 'Phương pháp luận giải quyết mâu thuẫn biện chứng',
    question:
      'Để thúc đẩy sự vật phát triển bền vững, nguyên tắc giải quyết mâu thuẫn đúng đắn nhất là điều hòa, dung hợp để xóa nhòa sự đấu tranh giữa các mặt đối lập.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Mâu thuẫn chỉ được giải quyết bằng sự đấu tranh của các mặt đối lập khi điều kiện chín muồi, không được điều hòa mâu thuẫn.',
    explanation:
      'Nhận định SAI. Vì đấu tranh giữa các mặt đối lập là nguồn gốc và động lực bên trong của mọi sự vận động, phát triển, nên nguyên tắc phương pháp luận của quy luật mâu thuẫn yêu cầu phải thừa nhận tính khách quan của mâu thuẫn, phân tích cụ thể từng loại mâu thuẫn và giải quyết mâu thuẫn bằng con đường ĐẤU TRANH giữa các mặt đối lập phù hợp với điều kiện chín muồi. Thái độ né tránh, che giấu hay điều hòa mâu thuẫn về mặt nguyên tắc chỉ làm mâu thuẫn âm ỉ tích tụ gay gắt hơn và kìm hãm sự phát triển.',
    example:
      'Trong quản trị doanh nghiệp, khi quy trình quản lý thủ công cũ kỹ mâu thuẫn với yêu cầu tốc độ số hóa hiện đại, ban lãnh đạo không thể "dung hòa nửa vời" giữ nguyên thói quen giấy tờ lạc hậu mà phải quyết liệt cải tổ quy trình và đào tạo lại nhân sự.',
    trapWarning:
      'Bẫy tâm lý đời thường thích từ "điều hòa, dung hợp, êm đẹp" gắn với cụm từ "phát triển bền vững" — trong triết học Mác - Lênin, "điều hòa mâu thuẫn" là sai lầm phương pháp luận.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-43',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-07',
    topic: 'Phủ định biện chứng và tính kế thừa',
    question:
      'Phủ định biện chứng là sự xóa bỏ sạch trơn, hoàn toàn cái cũ để tạo lập cái mới hoàn toàn khác biệt.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Xóa bỏ sạch trơn là phủ định siêu hình; phủ định biện chứng luôn mang tính khách quan và tính kế thừa có chọn lọc.',
    explanation:
      'Nhận định SAI. Phủ định biện chứng là sự phủ định tự thân làm tiền đề, điều kiện cho sự phát triển, mang các đặc trưng cơ bản là tính khách quan, tính phổ biến, tính đa dạng và đặc biệt là TÍNH KẾ THỪA. Trong phủ định biện chứng, cái mới ra đời từ lòng cái cũ chỉ gạt bỏ những yếu tố đã lỗi thời, lạc hậu, cản trở sự phát triển, đồng thời chọn lọc, giữ lại và cải biến những hạt nhân tích cực của cái cũ cho phù hợp với chất mới. Thái độ xóa bỏ sạch trơn quá khứ là phủ định siêu hình (bệnh hư vô chủ nghĩa).',
    example:
      'Xây dựng nền văn hóa Việt Nam tiên tiến, đậm đà bản sắc dân tộc là quá trình phủ định biện chứng: loại bỏ các hủ tục mê tín, trọng nam khinh nữ lạc hậu nhưng kế thừa, phát huy truyền thống yêu nước, hiếu học, nhân ái của cha ông.',
    trapWarning:
      'Bẫy cụm từ "xóa bỏ sạch trơn, hoàn toàn cái cũ" — đánh tráo phủ định siêu hình vào định nghĩa phủ định biện chứng.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-44',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-07',
    topic: 'Quy luật phủ định của phủ định',
    question:
      'Quy luật phủ định của phủ định khái quát khuynh hướng phát triển tiến lên theo đường "xoáy ốc" của sự vật, hiện tượng.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Đường "xoáy ốc" thể hiện rõ tính kế thừa, tính lặp lại ở trình độ cao hơn và tính tiến lên vô tận của sự phát triển.',
    explanation:
      'Nhận định ĐÚNG. Trong ba quy luật cơ bản của phép biện chứng duy vật: quy luật Lượng - Chất chỉ ra CÁCH THỨC phát triển, quy luật Mâu thuẫn chỉ ra NGUỒN GỐC, ĐỘNG LỰC phát triển, còn quy luật Phủ định của phủ định chỉ ra KHUYNH HƯỚNG của sự phát triển. Qua một chu kỳ gồm ít nhất hai lần phủ định biện chứng, sự vật dường như quay lại hình thái ban đầu nhưng trên cơ sở cao hơn hẳn về chất. V.I. Lênin dùng hình ảnh đường "xoáy ốc" để diễn tả sự thống nhất giữa tính kế thừa, tính lặp lại và tính tiến lên không ngừng đó.',
    example:
      'Hạt thóc gieo xuống đất nảy mầm thành cây lúa (phủ định lần 1), cây lúa sinh trưởng trổ bông tạo ra hàng trăm hạt thóc mới tốt hơn (phủ định lần 2 - phủ định của phủ định): lặp lại hình thái hạt thóc nhưng nhiều hơn về lượng và biến đổi về phẩm chất giống.',
    trapWarning:
      'Cẩn thận phân biệt vai trò của 3 quy luật: Phủ định của phủ định chỉ ra "khuynh hướng đường xoáy ốc" là ĐÚNG (nếu đề nói chỉ ra "nguồn gốc" hay "cách thức" thì mới SAI).',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-45',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-08',
    topic: 'Thực tiễn và các hình thức cơ bản của thực tiễn',
    question:
      'Trong ba hình thức cơ bản của hoạt động thực tiễn, hoạt động sản xuất vật chất là hình thức nguyên thủy nhất, cơ bản nhất và giữ vai trò quyết định nhất.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Sản xuất vật chất quyết định sự sinh tồn của xã hội và chi phối cả hoạt động chính trị - xã hội lẫn thực nghiệm khoa học.',
    explanation:
      'Nhận định ĐÚNG. Thực tiễn là toàn bộ hoạt động vật chất - cảm tính, có tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội, gồm ba hình thức cơ bản: hoạt động sản xuất vật chất, hoạt động chính trị - xã hội và hoạt động thực nghiệm khoa học. Trong đó, sản xuất vật chất xuất hiện sớm nhất ngay từ khi con người tách khỏi giới động vật, cung cấp tư liệu sinh hoạt duy trì sự tồn tại của con người và tạo ra cơ sở vật chất, công cụ kỹ thuật quyết định quy mô, trình độ của hoạt động chính trị - xã hội cũng như thực nghiệm khoa học.',
    example:
      'Phải nhờ nền sản xuất công nghiệp chế tạo được kính viễn vọng không gian, máy gia tốc hạt và siêu máy tính (sản xuất vật chất) thì các nhà vật lý hiện đại mới tiến hành được những thực nghiệm khoa học tầm cỡ vũ trụ và hạ nguyên tử.',
    trapWarning:
      'Sinh viên trong môi trường đại học đôi khi đề cao quá mức "thực nghiệm khoa học" thành hình thức quyết định nhất — hãy nhớ duy vật biện chứng luôn khẳng định sản xuất vật chất là cơ bản, quyết định nhất.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-46',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-08',
    topic: 'Thực tiễn là tiêu chuẩn kiểm tra chân lý',
    question:
      'Thực tiễn là tiêu chuẩn duy nhất để kiểm tra chân lý, đồng thời tiêu chuẩn thực tiễn vừa có tính tuyệt đối vừa có tính tương đối.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Tuyệt đối vì là tiêu chuẩn khách quan duy nhất; tương đối vì thực tiễn mỗi thời đại luôn vận động và có giới hạn lịch sử.',
    explanation:
      'Nhận định ĐÚNG. Theo C. Mác và V.I. Lênin, không thể lấy ý thức kiểm tra ý thức mà chỉ có thực tiễn vật chất mới là tiêu chuẩn khách quan duy nhất để kiểm nghiệm tri thức đúng hay sai. Tiêu chuẩn thực tiễn có tính tuyệt đối ở chỗ chỉ có thực tiễn mới bác bỏ triệt để được mọi ngụy biện chủ quan, duy tâm; đồng thời có tính tương đối vì thực tiễn không đứng yên một chỗ mà luôn phát triển qua từng giai đoạn lịch sử, giúp bổ sung, hoàn thiện nhận thức và ngăn ngừa việc biến tri thức đã đạt được thành tín điều cứng nhắc.',
    example:
      'Thực tiễn hàng không và cơ khí thế kỷ XVIII - XIX chứng thực tính đúng đắn của cơ học cổ điển Newton (tính tuyệt đối trong phạm vi vận tốc nhỏ), nhưng thực tiễn công nghệ hạt nhân và vệ tinh GPS thế kỷ XX lại chỉ ra giới hạn của nó để bổ sung bằng thuyết tương đối (tính tương đối).',
    trapWarning:
      'Thấy vừa có từ "duy nhất, tuyệt đối" lại vừa có từ "tương đối" trong cùng một câu, nhiều thí sinh tưởng câu tự mâu thuẫn nên chọn SAI — thực tế đây là luận điểm kinh điển của V.I. Lênin.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-47',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-08',
    topic: 'Con đường biện chứng của sự nhận thức chân lý',
    question:
      'Nhận thức cảm tính (cảm giác, tri giác, biểu tượng) có khả năng phản ánh trực tiếp được bản chất và quy luật vận động bên trong của sự vật.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Nhận thức cảm tính chỉ phản ánh trực tiếp vẻ bề ngoài, hiện tượng; phải lên nhận thức lý tính mới nắm bắt được bản chất, quy luật.',
    explanation:
      'Nhận định SAI. Nhận thức cảm tính (trực quan sinh động, gồm cảm giác, tri giác, biểu tượng) là giai đoạn đầu tiên của quá trình nhận thức, có ưu điểm là phản ánh trực tiếp, cụ thể, sinh động sự vật khi chúng tác động vào giác quan, nhưng giới hạn của nó là chỉ dừng lại ở những thuộc tính bề ngoài, hiện tượng cảm tính, chưa phân biệt được cái bản chất với cái không bản chất. Chỉ khi chuyển lên giai đoạn nhận thức lý tính (tư duy trừu tượng: khái niệm, phán đoán, suy lý), con người mới phản ánh gián tiếp, khái quát được bản chất sâu sắc và quy luật bên trong của sự vật.',
    example:
      'Nhìn bảng điện chứng khoán xanh - đỏ nhấp nháy trên màn hình là nhận thức cảm tính (thấy giá biến động bề ngoài); còn phân tích dòng tiền vĩ mô, lãi suất và định giá P/E để hiểu quy luật chu kỳ thị trường phải nhờ tư duy trừu tượng (nhận thức lý tính).',
    trapWarning:
      'Bẫy ghép đặc điểm "phản ánh trực tiếp" (đúng của nhận thức cảm tính) với đối tượng "bản chất và quy luật bên trong" (thuộc về nhận thức lý tính).',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-48',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-08',
    topic: 'Mối quan hệ giữa nhận thức cảm tính và nhận thức lý tính',
    question:
      'Vì ở trình độ cao hơn nên mọi nhận thức lý tính (tư duy trừu tượng) đều luôn luôn đúng đắn và phản ánh trung thực hiện thực khách quan.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Nhận thức lý tính phản ánh gián tiếp, trừu tượng nên nếu tách rời dữ liệu cảm tính và thực tiễn rất dễ rơi vào ảo tưởng, sai lầm.',
    explanation:
      'Nhận định SAI. Nhận thức lý tính là trình độ nhận thức cao hơn nhận thức cảm tính vì đi sâu nắm bắt bản chất và quy luật sự vật, nhưng chính vì mang tính gián tiếp và trừu tượng hóa cao nên tư duy lý tính chứa đựng nguy cơ xa rời hiện thực khách quan, suy diễn chủ quan, giáo điều hoặc xây dựng nên những khái niệm sai lầm nếu thiếu tài liệu cảm tính xác thực và không quay trở về thực tiễn để kiểm tra.',
    example:
      'Một mô hình toán kinh tế được suy luận logic chặt chẽ trên lý thuyết nhưng xây dựng trên các giả định phi thực tế (tách rời dữ liệu thị trường thực nghiệm) sẽ đưa ra dự báo sai lệch hoàn toàn khi áp dụng vào điều hành chính sách.',
    trapWarning:
      'Bẫy tuyệt đối hóa "mọi nhận thức lý tính đều luôn luôn đúng đắn" — rơi vào chủ nghĩa duy lý cực đoan tách rời lý tính khỏi cảm tính và thực tiễn.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-49',
    kind: 'true-false',
    chapter: 'chuong-2b',
    lessonId: 'lesson-08',
    topic: 'Chân lý và các tính chất của chân lý',
    question:
      'Mọi chân lý đều mang tính khách quan, tính cụ thể, đồng thời là sự thống nhất giữa tính tương đối và tính tuyệt đối.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Đó chính là 4 tính chất cơ bản không tách rời của mọi chân lý trong lý luận nhận thức duy vật biện chứng.',
    explanation:
      'Nhận định ĐÚNG. Chân lý là những tri thức phù hợp với hiện thực khách quan và đã được thực tiễn kiểm nghiệm. Bất kỳ chân lý khoa học nào cũng hội đủ các tính chất cơ bản: (1) Tính khách quan (nội dung phản ánh thuộc về thế giới khách quan, không lệ thuộc ý chí hay số đông chủ quan); (2) Tính tương đối và tính tuyệt đối thống nhất với nhau (phản ánh đúng nhưng chưa hoàn toàn đầy đủ ở mỗi thời điểm, song là những nấc thang tiệm cận chân lý tuyệt đối); và (3) Tính cụ thể ("không có chân lý trừu tượng, chân lý luôn luôn là cụ thể", gắn với điều kiện không gian, thời gian xác định).',
    example:
      'Mệnh đề "Tổng ba góc của một tam giác bằng 180 độ" là chân lý khách quan, nhưng mang tính cụ thể và tương đối vì chỉ đúng trong mặt phẳng hình học Euclid (trên mặt cầu hình học phi Euclid tổng này khác 180 độ).',
    trapWarning:
      'Đừng thấy chữ "Mọi chân lý" mà vội vàng khoanh SAI — bốn tính chất (khách quan, tương đối, tuyệt đối, cụ thể) đúng với tất cả mọi chân lý!',
    difficulty: 'van-dung',
  },

  // ============================================================================
  // CHƯƠNG 3 (chuong-3): tf-50 -> tf-65 (16 câu | lesson-09, lesson-10, lesson-11, lesson-12)
  // ============================================================================
  {
    id: 'tf-50',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-09',
    topic: 'Cấu trúc và vai trò các yếu tố trong lực lượng sản xuất',
    question:
      'Trong cấu trúc của lực lượng sản xuất, công cụ lao động là nhân tố giữ vai trò quyết định nhất.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — NGƯỜI LAO ĐỘNG mới giữ vai trò quyết định nhất; còn công cụ lao động là yếu tố động nhất, cách mạng nhất.',
    explanation:
      'Nhận định SAI. Lực lượng sản xuất là sự kết hợp giữa người lao động với tư liệu sản xuất (trong đó công cụ lao động là bộ phận quan trọng nhất của tư liệu lao động). Tuy công cụ lao động là yếu tố ĐỘNG NHẤT, CÁCH MẠNG NHẤT và là thước đo trình độ chinh phục tự nhiên của con người, nhưng NGƯỜI LAO ĐỘNG (với thể lực, trí lực, kỹ năng, kinh nghiệm và phẩm chất sáng tạo) mới là nhân tố hàng đầu giữ vai trò QUYẾT ĐỊNH NHẤT vì chính con người chế tạo, cải tiến và vận hành công cụ lao động; tách khỏi người lao động thì mọi máy móc hiện đại đều chỉ là vật chết.',
    example:
      'Dây chuyền bán dẫn hay hệ thống phần mềm ERP hiện đại đến đâu (công cụ lao động) cũng không thể tự sinh ra giá trị gia tăng nếu thiếu đội ngũ kỹ sư, nhà quản trị và công nhân lành nghề (người lao động) sáng tạo và vận hành.',
    trapWarning:
      'Bẫy số 1 Chương 3 của thầy Thuân: đánh tráo "yếu tố động nhất, cách mạng nhất" (công cụ lao động) với "nhân tố giữ vai trò quyết định nhất" (người lao động)!',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-51',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-09',
    topic: 'Quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất',
    question:
      'Khi muốn mở đường thúc đẩy lực lượng sản xuất phát triển nhanh, có thể chủ động thiết lập ngay một quan hệ sản xuất tiên tiến vượt xa trình độ hiện có của lực lượng sản xuất.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Quan hệ sản xuất dù lạc hậu hơn HAY "vượt trước" giả tạo so với trình độ LLSX đều vi phạm quy luật và kìm hãm LLSX.',
    explanation:
      'Nhận định SAI. Quy luật cơ bản nhất của sự vận động xã hội đòi hỏi quan hệ sản xuất (sở hữu, tổ chức quản lý, phân phối) phải PHÙ HỢP với trình độ phát triển thực tế của lực lượng sản xuất. Quan hệ sản xuất chỉ mở đường thúc đẩy lực lượng sản xuất khi nó tương thích với tính chất và trình độ của lực lượng sản xuất hiện có. Nếu chủ quan duy ý chí xóa bỏ ngay các hình thức sở hữu, phân phối còn phù hợp để áp đặt một quan hệ sản xuất "tiên tiến vượt xa" giả tạo khi lực lượng sản xuất còn thấp kém thì quan hệ sản xuất đó sẽ trở nên bất cập, triệt tiêu động lực lao động và kìm hãm sản xuất.',
    example:
      'Trước công cuộc Đổi mới 1986 ở Việt Nam, việc nóng vội xóa bỏ kinh tế tư nhân, cá thể để thiết lập ồ ạt sở hữu công hữu thuần nhất và phân phối bình quân khi LLSX còn lạc hậu đã làm sản xuất đình trệ; Đại hội VI đã sửa chữa sai lầm này bằng việc phát triển kinh tế nhiều thành phần.',
    trapWarning:
      'Bẫy từ ngữ hấp dẫn "chủ động thiết lập quan hệ sản xuất tiên tiến để mở đường thúc đẩy nhanh" — đánh trúng tư duy chủ quan duy ý chí trái quy luật khách quan.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-52',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-09',
    topic: 'Biện chứng giữa Cơ sở hạ tầng và Kiến trúc thượng tầng',
    question:
      'Theo triết học Mác - Lênin, cơ sở hạ tầng của một quốc gia bao gồm hệ thống điện, đường, trường, trạm, cầu cống và mạng lưới viễn thông.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Điện, đường, trường, trạm là kết cấu hạ tầng kỹ thuật (thuộc LLSX); còn CƠ SỞ HẠ TẦNG triết học là toàn bộ các QUAN HỆ SẢN XUẤT.',
    explanation:
      'Nhận định SAI. Đây là sự nhầm lẫn phổ biến nhất giữa thuật ngữ báo chí - kinh tế thông thường với phạm trù triết học Mác - Lênin. Hệ thống điện, đường, trường, trạm, bến cảng, viễn thông là các công trình vật chất kỹ thuật (kết cấu hạ tầng kinh tế - xã hội, thuộc về tư liệu sản xuất trong lực lượng sản xuất). Trong khi đó, phạm trù CƠ SỞ HẠ TẦNG trong chủ nghĩa duy vật lịch sử dùng để chỉ TOÀN BỘ NHỮNG QUAN HỆ SẢN XUẤT của một xã hội trong sự vận động hiện thực của chúng hợp thành cơ cấu kinh tế của xã hội đó (gồm QHSX thống trị, QHSX tàn dư và QHSX mầm mống).',
    example:
      'Cơ sở hạ tầng của Việt Nam trong thời kỳ quá độ hiện nay không phải là cao tốc Bắc - Nam hay sân bay Long Thành, mà là cơ cấu kinh tế nhiều thành phần vận hành theo cơ chế thị trường định hướng XHCN, trong đó kinh tế nhà nước giữ vai trò chủ đạo.',
    trapWarning:
      'Bẫy đồng âm thuật ngữ kinh điển nhất môn Triết học Mác - Lênin! Tuyệt đối không bao giờ đánh đồng "Cơ sở hạ tầng" trong triết học với "điện, đường, trường, trạm".',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-53',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-09',
    topic: 'Vai trò của Nhà nước trong Kiến trúc thượng tầng',
    question:
      'Trong kiến trúc thượng tầng của xã hội có đối kháng giai cấp, Nhà nước là thiết chế có quyền lực mạnh nhất và tác động trực tiếp, mạnh mẽ nhất trở lại cơ sở hạ tầng.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Nhà nước nắm công cụ bạo lực cưỡng chế, pháp luật và công cụ kinh tế vĩ mô nên tác động mạnh mẽ nhất tới cơ sở hạ tầng.',
    explanation:
      'Nhận định ĐÚNG. Kiến trúc thượng tầng gồm toàn bộ hệ thống quan điểm tư tưởng xã hội (chính trị, pháp quyền, đạo đức, tôn giáo, nghệ thuật, triết học) cùng những thiết chế xã hội tương ứng (nhà nước, đảng phái, giáo hội, đoàn thể...). Trong các yếu tố đó, Nhà nước là bộ máy quyền lực chính trị đặc biệt của giai cấp thống trị về kinh tế, nắm giữ pháp luật, quân đội, cảnh sát, tòa án và nguồn lực tài khóa - tiền tệ nên có sức mạnh vật chất cưỡng chế và điều tiết trực tiếp, to lớn nhất đối với cơ sở hạ tầng kinh tế (có thể thúc đẩy kinh tế phát triển nếu đúng quy luật, hoặc kìm hãm nếu đi ngược quy luật).',
    example:
      'Thông qua việc ban hành Luật Doanh nghiệp, Luật Đầu tư và chính sách thuế - tín dụng, Nhà nước trực tiếp định hình môi trường pháp lý, thúc đẩy hoặc điều tiết sự vận động của các thành phần kinh tế trong cơ sở hạ tầng.',
    trapWarning:
      'Một số thí sinh sợ cụm từ so sánh bậc nhất "quyền lực mạnh nhất, tác động mạnh mẽ nhất" nên chọn SAI, nhưng đối với vai trò của Nhà nước trong kiến trúc thượng tầng thì khẳng định này hoàn toàn ĐÚNG.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-54',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-09',
    topic: 'Sự phát triển các hình thái kinh tế - xã hội là quá trình lịch sử - tự nhiên',
    question:
      'Sự phát triển của các hình thái kinh tế - xã hội là một quá trình lịch sử - tự nhiên, vì vậy mọi quốc gia trên thế giới đều bắt buộc phải trải qua tuần tự tất cả các hình thái kinh tế - xã hội từ thấp đến cao.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Xét toàn nhân loại thì tuần tự, nhưng từng quốc gia cụ thể có thể PHÁT TRIỂN BỎ QUA một hoặc vài hình thái KT-XH lỗi thời.',
    explanation:
      'Nhận định SAI. Tính "lịch sử - tự nhiên" có nghĩa là sự thay thế các hình thái kinh tế - xã hội tuân theo các quy luật khách quan nội tại (quy luật LLSX - QHSX, CSHT - KTTT) chứ không phụ thuộc ý muốn thần linh hay vĩ nhân. Tuy nhiên, quá trình lịch sử - tự nhiên bao hàm cả sự thống nhất giữa tính quy luật phổ biến với tính đa dạng đặc thù: xét trên tổng thể lịch sử toàn thế giới là sự tiến hóa tuần tự qua 5 hình thái KT-XH, nhưng xét ở từng quốc gia, dân tộc cụ thể — do điều kiện lịch sử bên trong và sự giao lưu, tác động của thời đại quốc tế — có thể phát triển BỎ QUA một hoặc một vài hình thái KT-XH để tiến lên hình thái cao hơn mà vẫn hợp quy luật khách quan.',
    example:
      'Hoa Kỳ hay Australia trong lịch sử đã bỏ qua chế độ phong kiến để tiến thẳng lên chủ nghĩa tư bản; Việt Nam lựa chọn con đường quá độ lên chủ nghĩa xã hội bỏ qua chế độ tư bản chủ nghĩa phù hợp với xu thế thời đại và điều kiện lịch sử dân tộc.',
    trapWarning:
      'Bẫy suy diễn tuyến tính "vì là quá trình lịch sử - tự nhiên nên mọi quốc gia đều bắt buộc phải đi tuần tự..." — phủ nhận cơ sở lý luận của con đường quá độ bỏ qua chế độ TBCN ở Việt Nam.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-55',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-10',
    topic: 'Nguồn gốc của giai cấp',
    question:
      'Nguyên nhân sâu xa của sự xuất hiện giai cấp là sự phát triển của lực lượng sản xuất làm xuất hiện "của dư", còn nguyên nhân trực tiếp là sự ra đời chế độ tư hữu về tư liệu sản xuất.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Phân biệt chuẩn xác nguyên nhân sâu xa (LLSX phát triển tạo của dư) và nguyên nhân trực tiếp (chế độ tư hữu về TLSX).',
    explanation:
      'Nhận định ĐÚNG. Chủ nghĩa duy vật lịch sử bác bỏ các thuyết thần học hay sinh học coi giai cấp là vĩnh viễn. Cuối xã hội nguyên thủy, việc sử dụng công cụ kim loại và phân công lao động xã hội làm lực lượng sản xuất phát triển, năng suất lao động tăng lên tạo ra sản phẩm thặng dư ("của dư" tương đối) — đây là NGUYÊN NHÂN SÂU XA tạo khả năng cho người này chiếm đoạt lao động của người khác. Khả năng đó biến thành hiện thực khi những người có chức quyền trong thị tộc chiếm đoạt tư liệu sản xuất chung thành tài sản riêng — sự xuất hiện chế độ tư hữu về tư liệu sản xuất chính là NGUYÊN NHÂN TRỰC TIẾP phân hóa xã hội thành giai cấp.',
    example:
      'Khi công cụ đồng và sắt ra đời giúp một người làm ra nhiều hơn mức nuôi sống bản thân (của dư), tù binh chiến tranh không còn bị giết như trước mà bị biến thành nô lệ làm việc trên ruộng đất tư hữu của chủ nô.',
    trapWarning:
      'Đọc kỹ xem đề có đảo vị trí "nguyên nhân sâu xa" với "nguyên nhân trực tiếp" không: ở câu này đề đặt đúng vị trí cả hai vế nên đáp án là ĐÚNG.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-56',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-10',
    topic: 'Định nghĩa giai cấp của V.I. Lênin',
    question:
      'Trong định nghĩa giai cấp của V.I. Lênin, sự khác nhau về mức thu nhập và lối sống là đặc trưng cơ bản nhất quyết định tất cả các đặc trưng khác của giai cấp.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Đặc trưng cơ bản, quyết định nhất phân biệt các giai cấp là QUAN HỆ ĐỐI VỚI TƯ LIỆU SẢN XUẤT, không phải mức thu nhập.',
    explanation:
      'Nhận định SAI. Trong tác phẩm "Sáng kiến vĩ đại", V.I. Lênin chỉ ra 4 đặc trưng của giai cấp: (1) Địa vị trong một hệ thống sản xuất xã hội nhất định; (2) Quan hệ khác nhau đối với tư liệu sản xuất; (3) Vai trò trong tổ chức lao động xã hội; và (4) Phương thức và quy mô hưởng thụ phần của cải xã hội. Trong 4 đặc trưng đó, QUAN HỆ ĐỐI VỚI TƯ LIỆU SẢN XUẤT (ai chiếm hữu tư liệu sản xuất chủ yếu của xã hội) giữ vai trò quyết định nhất; còn phương thức và mức thu nhập chỉ là hệ quả phái sinh từ quan hệ sở hữu tư liệu sản xuất. Lấy mức thu nhập làm tiêu chí phân chia giai cấp là quan điểm xã hội học tư sản che mờ bản chất sở hữu và bóc lột.',
    example:
      'Một giám đốc làm thuê hưởng lương cao vẫn là người bán sức lao động quản lý nếu không sở hữu tư liệu sản xuất chủ yếu, khác về bản chất giai cấp với các nhà tư bản đại cổ đông nắm quyền chi phối tập đoàn.',
    trapWarning:
      'Bẫy đánh tráo "hệ quả phân phối thu nhập" thành "đặc trưng cơ bản quyết định nhất" của giai cấp.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-57',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-10',
    topic: 'Nguồn gốc và bản chất của Nhà nước',
    question:
      'Nhà nước là một hiện tượng xã hội vĩnh viễn, ra đời và tồn tại gắn liền với toàn bộ lịch sử xã hội loài người.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Nhà nước là một phạm trù lịch sử: chỉ ra đời khi mâu thuẫn giai cấp không thể điều hòa được và sẽ tự tiêu vong khi giai cấp mất đi.',
    explanation:
      'Nhận định SAI. Theo Ph. Ăngghen và V.I. Lênin, Nhà nước không phải là quyền lực từ bên ngoài áp đặt vào xã hội và càng không phải hiện tượng vĩnh cửu gắn với mọi giai đoạn lịch sử. Trong hàng vạn năm của xã hội cộng sản nguyên thủy, loài người chung sống và tự quản qua thị tộc, bộ lạc mà hoàn toàn chưa có Nhà nước. Nhà nước chỉ ra đời ở đâu và lúc nào mà mâu thuẫn giai cấp khách quan không thể điều hòa được; và trong tương lai cao của xã hội cộng sản chủ nghĩa, khi đối kháng giai cấp và phân chia giai cấp bị xóa bỏ hoàn toàn trên phạm vi toàn thế giới, Nhà nước cũng sẽ tự tiêu vong.',
    example:
      'Các bộ lạc nguyên thủy duy trì trật tự bằng uy tín đạo đức của tộc trưởng và phong tục tập quán chung mà không hề có bộ máy cảnh sát, nhà tù, quân đội chuyên nghiệp hay hệ thống thu thuế cưỡng chế (Nhà nước).',
    trapWarning:
      'Bẫy hai cụm từ "hiện tượng xã hội vĩnh viễn" và "toàn bộ lịch sử xã hội loài người" — phủ nhận tính lịch sử của phạm trù Nhà nước.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-58',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-10',
    topic: 'Cách mạng xã hội',
    question:
      'Vấn đề chính quyền nhà nước là vấn đề cơ bản của mọi cuộc cách mạng xã hội.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Giành chính quyền nhà nước về tay giai cấp cách mạng tiến bộ là dấu hiệu cốt lõi nhất của mọi cuộc cách mạng xã hội.',
    explanation:
      'Nhận định ĐÚNG. V.I. Lênin khẳng định: "Vấn đề cơ bản của mọi cuộc cách mạng là vấn đề chính quyền nhà nước". Theo nghĩa hẹp, cách mạng xã hội là đỉnh cao của đấu tranh giai cấp nhằm lật đổ chính quyền của giai cấp thống trị lỗi thời, giành lấy chính quyền nhà nước về tay giai cấp cách mạng tiến bộ; từ đó mới sử dụng chính quyền nhà nước mới làm đòn bẩy cải tạo toàn diện quan hệ sản xuất cũ, xây dựng hình thái kinh tế - xã hội mới cao hơn (cách mạng xã hội theo nghĩa rộng).',
    example:
      'Thắng lợi của Cách mạng Tháng Tám năm 1945 ở Việt Nam trước hết tập trung vào việc đập tan ách thống trị thực dân - phong kiến, giành chính quyền về tay nhân dân để khai sinh nước Việt Nam Dân chủ Cộng hòa.',
    trapWarning:
      'Đừng ngại chữ "mọi cuộc cách mạng xã hội" ở đây — đây là trích dẫn nguyên lý nổi tiếng của V.I. Lênin phân biệt cách mạng xã hội với cải cách hay đảo chính.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-59',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-11',
    topic: 'Khái niệm và kết cấu của Tồn tại xã hội',
    question:
      'Trong các yếu tố cấu thành tồn tại xã hội, phương thức sản xuất vật chất là yếu tố cơ bản và giữ vai trò quyết định nhất.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Tồn tại xã hội gồm 3 yếu tố (tự nhiên địa lý, dân số, PTSX vật chất), trong đó phương thức sản xuất vật chất quyết định nhất.',
    explanation:
      'Nhận định ĐÚNG. Tồn tại xã hội là toàn bộ sinh hoạt vật chất và những điều kiện sinh hoạt vật chất của xã hội, bao gồm ba yếu tố cơ bản: điều kiện tự nhiên - hoàn cảnh địa lý, dân số và mật độ dân số, và phương thức sản xuất vật chất. Hai yếu tố tự nhiên và dân số là điều kiện thường xuyên, tất yếu có thể làm nhanh hoặc chậm sự phát triển xã hội, nhưng PHƯƠNG THỨC SẢN XUẤT VẬT CHẤT mới là nhân tố quyết định trực tiếp tính chất, kết cấu của tồn tại xã hội cũng như sự biến đổi của toàn bộ đời sống tinh thần (ý thức xã hội).',
    example:
      'Dù cùng nằm trên bán đảo Triều Tiên có điều kiện địa lý - khí hậu tương đồng, sự khác biệt về phương thức tổ chức sản xuất kinh tế tạo nên diện mạo đời sống vật chất và ý thức xã hội rất khác biệt.',
    trapWarning:
      'Chú ý phân biệt với thuyết "quyết định luận địa lý" (coi khí hậu, tài nguyên quyết định nhất) hay thuyết "nhân khẩu học" (coi dân số quyết định nhất).',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-60',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-11',
    topic: 'Tính độc lập tương đối của Ý thức xã hội',
    question:
      'Do tồn tại xã hội quyết định ý thức xã hội nên ý thức xã hội luôn luôn biến đổi chậm hơn tồn tại xã hội trong mọi trường hợp.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Ý thức xã hội THƯỜNG lạc hậu hơn tồn tại xã hội, nhưng những tư tưởng khoa học tiến bộ có thể VƯỢT TRƯỚC tồn tại xã hội.',
    explanation:
      'Nhận định SAI. Ý thức xã hội có tính độc lập tương đối thể hiện ở 5 khía cạnh. Đúng là ý thức xã hội THƯỜNG lạc hậu hơn tồn tại xã hội (do tồn tại xã hội biến đổi trước, do sức ỳ tập quán và lợi ích giai cấp bảo thủ), nhưng KHÔNG PHẢI "luôn luôn chậm hơn trong mọi trường hợp". Trong những điều kiện lịch sử nhất định, các tư tưởng khoa học và lý luận tiên tiến phản ánh đúng quy luật vận động khách quan có khả năng VƯỢT TRƯỚC tồn tại xã hội hiện thời để dự báo tương lai và soi đường chỉ đạo hoạt động thực tiễn.',
    example:
      'Ngay từ giữa thế kỷ XIX khi chủ nghĩa tư bản còn đang phát triển mạnh, chủ nghĩa Mác đã phân tích mâu thuẫn nội tại của phương thức sản xuất tư bản chủ nghĩa và dự báo khoa học về sự ra đời tất yếu của hình thái kinh tế - xã hội cộng sản chủ nghĩa.',
    trapWarning:
      'Bẫy tuyệt đối hóa từ "thường lạc hậu hơn" thành "luôn luôn biến đổi chậm hơn... trong mọi trường hợp" — xóa bỏ tính vượt trước của tư tưởng khoa học.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-61',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-11',
    topic: 'Tính thường lạc hậu của Ý thức xã hội',
    question:
      'Khi tồn tại xã hội cũ đã mất đi và phương thức sản xuất mới được xác lập, toàn bộ các yếu tố của ý thức xã hội cũ sẽ lập tức biến mất theo.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Do tính thường lạc hậu và sức ỳ tập quán truyền thống, nhiều tàn dư ý thức xã hội cũ vẫn tồn tại dai dẳng rất lâu.',
    explanation:
      'Nhận định SAI. Theo nguyên lý về tính độc lập tương đối của ý thức xã hội, ý thức xã hội không biến đổi đồng bộ tức thời một cách cơ học theo tồn tại xã hội. Khi tồn tại xã hội cũ (cơ sở kinh tế - xã hội cũ) đã bị xóa bỏ, nhiều tư tưởng, tâm lý, thói quen, tập tục lạc hậu do xã hội cũ sinh ra vẫn còn lưu giữ dai dẳng trong đời sống tinh thần qua nhiều thế hệ bởi sức mạnh bảo thủ của thói quen truyền thống và sự níu kéo của các lực lượng phản tiến bộ.',
    example:
      'Chế độ phong kiến và nền sản xuất tiểu nông tự cấp tự túc ở Việt Nam đã chấm dứt từ lâu, nhưng tâm lý trọng nam khinh nữ, tác phong tùy tiện "giờ cao su", cục bộ địa phương hay mê tín dị đoan vẫn còn tồn tại ở không ít nơi.',
    trapWarning:
      'Bẫy cơ học hóa vai trò quyết định của tồn tại xã hội qua cụm từ "toàn bộ... sẽ lập tức biến mất theo" — phủ nhận tính độc lập tương đối của ý thức xã hội.',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-62',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-11',
    topic: 'Các hình thái ý thức xã hội',
    question:
      'Trong các hình thái ý thức xã hội, ý thức chính trị và ý thức pháp quyền phản ánh trực tiếp và tập trung nhất các quan hệ kinh tế của xã hội.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Chính trị là biểu hiện tập trung của kinh tế; ý thức chính trị và pháp quyền nằm "gần" cơ sở kinh tế nhất.',
    explanation:
      'Nhận định ĐÚNG. Các hình thái ý thức xã hội (ý thức chính trị, pháp quyền, đạo đức, nghệ thuật, tôn giáo, khoa học, triết học) đều bắt nguồn từ tồn tại xã hội nhưng phản ánh cơ sở kinh tế ở những cấp độ trực tiếp hay gián tiếp khác nhau. Trong khi nghệ thuật, tôn giáo, triết học phản ánh tồn tại xã hội một cách gián tiếp, sâu xa hơn, thì ý thức chính trị và ý thức pháp quyền gắn liền trực tiếp với lợi ích kinh tế cốt tử của các giai cấp và quyền lực nhà nước (V.I. Lênin: "Chính trị là sự biểu hiện tập trung của kinh tế"), do đó chúng phản ánh trực tiếp nhất cơ sở kinh tế và chi phối các hình thái ý thức xã hội khác.',
    example:
      'Mọi biến động lớn trong quan hệ sở hữu đất đai, thuế khóa, thị trường tài chính và hội nhập thương mại quốc tế đều được phản ánh nhanh chóng, trực tiếp nhất vào đường lối chính sách của Đảng cầm quyền và các bộ luật kinh tế của Nhà nước.',
    trapWarning:
      'Đây là mệnh đề lý luận chuẩn xác — đừng nhầm lẫn sang ý thức đạo đức hay triết học (vốn là những hình thái ý thức xã hội "ở xa" cơ sở kinh tế hơn).',
    difficulty: 'van-dung',
  },
  {
    id: 'tf-63',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-12',
    topic: 'Khái niệm con người và bản chất con người',
    question:
      'Bản chất con người là một cái gì cố định, trừu tượng, bất biến do bản năng tự nhiên sinh học quy định sẵn từ khi mới sinh ra.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — Theo C. Mác: "Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội" (mang tính lịch sử - cụ thể, biến đổi).',
    explanation:
      'Nhận định SAI. Trong "Luận cương về Feuerbach" (luận cương số 6), C. Mác phê phán quan niệm siêu hình của Feuerbach và khẳng định: "Bản chất con người không phải là một cái trừu tượng cố hữu của cá nhân riêng biệt. Trong tính hiện thực của nó, bản chất con người là tổng hòa những quan hệ xã hội". Mặt tự nhiên sinh học là tiền đề vật chất không thể thiếu, nhưng bản chất con người không do gen sinh học định sẵn bất biến mà được hình thành, thể hiện và biến đổi không ngừng thông qua hoạt động thực tiễn lao động và sự đan xen, tổng hòa các quan hệ xã hội lịch sử - cụ thể.',
    example:
      'Con người thời kinh tế số toàn cầu hóa ngày nay có tư duy công dân toàn cầu, nhu cầu sáng tạo và phương thức giao tiếp xã hội rất khác so với người nông dân tự cấp tự túc thời trung cổ — chứng tỏ bản chất con người vận động theo các quan hệ xã hội.',
    trapWarning:
      'Bẫy thuyết "quyết định luận sinh học" kết hợp các từ siêu hình "cố định, trừu tượng, bất biến... quy định sẵn từ khi mới sinh ra".',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-64',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-12',
    topic: 'Con người vừa là sản phẩm của lịch sử vừa là chủ thể của lịch sử',
    question:
      'Con người là thực thể thống nhất giữa mặt sinh học và mặt xã hội, vừa là sản phẩm của lịch sử vừa là chủ thể sáng tạo ra lịch sử.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 0,
    keyword:
      'ĐÚNG — Mặt sinh học là tiền đề tự nhiên, mặt xã hội quy định bản chất; con người được lịch sử tạo ra đồng thời tự làm ra lịch sử.',
    explanation:
      'Nhận định ĐÚNG. Triết học Mác - Lênin xem xét con người một cách toàn diện trong sự thống nhất biện chứng giữa bản tính tự nhiên - sinh học (cơ thể sống tuân theo quy luật sinh học, là tiền đề vật chất đầu tiên) và bản tính xã hội (hình thành qua lao động, ngôn ngữ, giao tiếp cộng đồng, quyết định bản chất người). Đồng thời, mỗi thế hệ con người sinh ra đều thừa hưởng lực lượng sản xuất và văn hóa do các thế hệ trước để lại (là sản phẩm của lịch sử), nhưng chính bằng hoạt động thực tiễn cải tạo tự nhiên và xã hội, con người thúc đẩy xã hội tiến lên (là chủ thể chân chính sáng tạo ra lịch sử).',
    example:
      'Thế hệ trẻ Việt Nam hôm nay thừa hưởng thành quả độc lập dân tộc và hơn 40 năm Đổi mới (sản phẩm của lịch sử), đồng thời trực tiếp làm chủ khoa học - công nghệ để kiến tạo nền kinh tế số hiện đại của đất nước trong tương lai (chủ thể sáng tạo lịch sử).',
    trapWarning:
      'Câu khái quát trọn vẹn 2 luận điểm nền tảng nhất của triết học Mác - Lênin về con người — hoàn toàn ĐÚNG, không có từ gài bẫy sai.',
    difficulty: 'co-ban',
  },
  {
    id: 'tf-65',
    kind: 'true-false',
    chapter: 'chuong-3',
    lessonId: 'lesson-12',
    topic: 'Vai trò của quần chúng nhân dân và lãnh tụ trong lịch sử',
    question:
      'Các vĩ nhân, lãnh tụ kiệt xuất là chủ thể tối cao quyết định và sáng tạo ra toàn bộ tiến trình phát triển của lịch sử nhân loại.',
    options: ['Nhận định ĐÚNG', 'Nhận định SAI'],
    correctIndex: 1,
    keyword:
      'SAI — QUẦN CHÚNG NHÂN DÂN mới là chủ thể sáng tạo chân chính và động lực cơ bản của lịch sử; lãnh tụ chỉ định hướng, thúc đẩy.',
    explanation:
      'Nhận định SAI. Đề cao tuyệt đối vĩ nhân, coi lãnh tụ là người quyết định toàn bộ lịch sử là quan điểm duy tâm về lịch sử (tệ sùng bái cá nhân). Chủ nghĩa duy vật lịch sử khẳng định QUẦN CHÚNG NHÂN DÂN mới là chủ thể sáng tạo chân chính ra lịch sử trên cả ba phương diện: (1) Lực lượng trực tiếp sản xuất ra của cải vật chất nuôi sống xã hội; (2) Nguồn gốc và chủ thể sáng tạo mọi giá trị văn hóa tinh thần; và (3) Lực lượng cơ bản quyết định thắng lợi của mọi cuộc cách mạng xã hội. Cá nhân kiệt xuất, lãnh tụ giữ vai trò vô cùng to lớn trong việc nắm bắt quy luật, đề ra đường lối và tổ chức quần chúng để đẩy nhanh tiến trình lịch sử, nhưng lãnh tụ nảy sinh từ phong trào quần chúng và không thể thay thế quần chúng.',
    example:
      'Chủ tịch Hồ Chí Minh với thiên tài lãnh đạo đã tìm ra con đường cứu nước đúng đắn và sáng lập Đảng, Mặt trận Việt Minh, nhưng Người luôn khẳng định: "Cách mạng là sự nghiệp của quần chúng" và "Dễ trăm lần không dân cũng chịu, khó vạn lần dân liệu cũng xong".',
    trapWarning:
      'Bẫy chủ nghĩa duy tâm lịch sử qua cụm từ "chủ thể tối cao quyết định và sáng tạo ra toàn bộ tiến trình phát triển của lịch sử" — đảo ngược vai trò giữa lãnh tụ và quần chúng nhân dân.',
    difficulty: 'co-ban',
  },
];
