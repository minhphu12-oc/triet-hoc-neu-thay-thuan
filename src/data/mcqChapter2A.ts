import type { QuizQuestion } from '../types/study';

export const MCQ_CHAPTER_2A: QuizQuestion[] = [
  // ============================================================================
  // LESSON 03: VẬT CHẤT VÀ PHƯƠNG THỨC TỒN TẠI CỦA VẬT CHẤT (c2a-01 -> c2a-30)
  // ============================================================================
  {
    id: 'c2a-01',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Quan niệm trước Mác về vật chất',
    question:
      'Điểm chung trong quan niệm của cả chủ nghĩa duy tâm khách quan và chủ nghĩa duy tâm chủ quan về phạm trù vật chất là gì?',
    options: [
      'Phủ nhận hoàn toàn sự tồn tại hiện hữu của mọi sự vật, hiện tượng trong thế giới xung quanh',
      'Thừa nhận sự tồn tại của các sự vật, hiện tượng vật chất nhưng phủ nhận đặc tính tồn tại khách quan của chúng',
      'Quy vật chất về một dạng vật thể hữu hình cụ thể như nước, lửa, không khí hoặc nguyên tử',
      'Đồng nhất hoàn toàn vật chất với khối lượng cơ học và năng lượng vật lý trong không gian',
    ],
    correctIndex: 1,
    keyword: 'Phủ nhận tính tồn tại khách quan',
    explanation:
      'Chủ nghĩa duy tâm (cả khách quan và chủ quan) không phủ nhận sự hiện diện của cái bàn, cái cây hay các sự vật vật chất, nhưng họ phủ nhận tính tự thân tồn tại khách quan của chúng, coi vật chất chỉ là sự "tha hóa" của Ý niệm tuyệt đối (duy tâm khách quan) hoặc là "phức hợp của những cảm giác" (duy tâm chủ quan).',
    trapWarning:
      'Đề thi NEU rất hay bẫy phương án "Chủ nghĩa duy tâm phủ nhận sự tồn tại của sự vật vật chất". Họ vẫn thừa nhận sự vật tồn tại, nhưng phủ nhận TÍNH KHÁCH QUAN của sự tồn tại đó.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-02',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Quan niệm trước Mác về vật chất',
    question:
      'Đặc điểm nổi bật và cũng là hạn chế lớn nhất của chủ nghĩa duy vật thời kỳ cổ đại trong quan niệm về vật chất là gì?',
    options: [
      'Quy vật chất nói chung về một hay một vài dạng vật thể cụ thể, cảm tính và xem chúng là khởi nguyên của thế giới',
      'Đồng nhất vật chất với khối lượng và giải thích mọi sự biến đổi dựa trên các định luật cơ học cổ điển',
      'Xem vật chất là một phạm trù triết học trừu tượng tách rời hoàn toàn khỏi các dạng vật thể cảm tính',
      'Coi vật chất là sản phẩm sáng tạo của một lực lượng siêu nhiên tối cao đứng bên ngoài vũ trụ',
    ],
    correctIndex: 0,
    keyword: 'Đồng nhất vật chất với vật thể cụ thể',
    explanation:
      'Các nhà duy vật thời cổ đại xuất phát từ chính bản thân thế giới tự nhiên để giải thích thế giới (lập trường duy vật đúng đắn), nhưng do trình độ khoa học còn hạn chế nên mang tính trực quan, chất phác: đồng nhất vật chất nói chung với những vật thể hữu hình cụ thể như nước, lửa, không khí, đất, ngũ hành hoặc nguyên tử.',
    trapWarning:
      'Không nhầm lẫn giữa CNDV cổ đại (đồng nhất vật chất với vật thể cảm tính cụ thể) và CNDV siêu hình thế kỷ XVII - XVIII (đồng nhất vật chất với khối lượng và tính cơ học).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-03',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Quan niệm trước Mác về vật chất',
    question:
      'Trong lịch sử triết học Hy Lạp cổ đại, hai nhà triết học duy vật Ta-lét (Thales) và Hê-ra-clít (Heraclitus) lần lượt coi bản nguyên vật chất đầu tiên của thế giới là gì?',
    options: [
      'Không khí và nguyên tử',
      'Đất và A-pây-rôn (Apeiron)',
      'Nước và lửa',
      'Lửa và ngũ hành',
    ],
    correctIndex: 2,
    keyword: 'Ta-lét: Nước | Hê-ra-clít: Lửa',
    explanation:
      'Ta-lét quan niệm khởi nguyên của mọi sự vật trong vũ trụ là "nước", còn Hê-ra-clít coi thế giới như một ngọn "lửa" vĩnh hằng, đang bùng cháy và tắt đi theo những quy luật (logos) nhất định. A-na-xi-men coi là không khí, A-na-xi-man-đrơ coi là Apeiron, còn Đê-mô-crít coi là nguyên tử.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-04',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Quan niệm trước Mác về vật chất',
    question:
      'Đóng góp tiến bộ nổi bật nhất của thuyết Nguyên tử do Lơ-xíp và Đê-mô-crít khởi xướng thời kỳ cổ đại trong lịch sử phát triển quan niệm về vật chất là gì?',
    options: [
      'Chứng minh bằng thực nghiệm vật lý rằng nguyên tử gồm hạt nhân mang điện dương và lớp vỏ điện tử',
      'Khắc phục triệt để hạn chế trực quan và định nghĩa vật chất bằng phương pháp đối lập với ý thức',
      'Khẳng định khối lượng của nguyên tử luôn thay đổi phụ thuộc vào vận tốc chuyển động của nó',
      'Dự báo khoa học thiên tài về cấu trúc hạt nhỏ nhất của thế giới vật chất, vượt qua việc quy vật chất về các vật thể hữu hình thông thường',
    ],
    correctIndex: 3,
    keyword: 'Đê-mô-crít - dự báo cấu trúc nguyên tử',
    explanation:
      'Thuyết Nguyên tử của Lơ-xíp và Đê-mô-crít là đỉnh cao của chủ nghĩa duy vật cổ đại: thay vì quy vật chất về những dạng vật thể nhìn thấy ngay bằng mắt thường (nước, lửa, đất), các ông dự báo thế giới cấu tạo từ những hạt vật chất nhỏ bé nhất, không thể phân chia là "nguyên tử" (atomos). Tuy vậy, đây vẫn là phỏng đoán trực quan và vẫn đồng nhất vật chất với một dạng cụ thể là nguyên tử.',
    trapWarning:
      'Thuyết nguyên tử thời cổ đại chỉ là dự báo triết học mang tính trực quan, chưa có chứng minh thực nghiệm vật lý hiện đại.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-05',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Quan niệm trước Mác về vật chất',
    question:
      'Đặc trưng tiêu biểu và hạn chế phương pháp luận lớn nhất của chủ nghĩa duy vật thế kỷ XVII - XVIII trong quan niệm về vật chất là gì?',
    options: [
      'Quy bản chất của thế giới vật chất về năm yếu tố Kim, Mộc, Thủy, Hỏa, Thổ chuyển hóa lẫn nhau',
      'Đồng nhất vật chất với khối lượng và nguyên tử bất biến, giải thích mọi sự vận động thuần túy theo quy luật cơ học',
      'Coi không gian và thời gian là những hình thức trực quan tiên nghiệm có sẵn trong ý thức chủ quan',
      'Khẳng định vật chất và vận động gắn bó hữu cơ nhưng phủ nhận khả năng con người nhận thức được thế giới',
    ],
    correctIndex: 1,
    keyword: 'CNDV siêu hình TK XVII-XVIII: đồng nhất vật chất = khối lượng',
    explanation:
      'Do cơ học cổ điển Niu-tơn phát triển rực rỡ nhất đương thời, chủ nghĩa duy vật thế kỷ XVII - XVIII mang tính siêu hình, máy móc: tiếp tục coi nguyên tử là phần tử nhỏ nhất không thể phân chia, đồng nhất vật chất với khối lượng bất biến và tách rời vật chất khỏi vận động, không gian, thời gian.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-06',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Cuộc khủng hoảng vật lý cuối TK XIX - đầu TK XX',
    question:
      'Những phát minh khoa học tự nhiên nào vào cuối thế kỷ XIX - đầu thế kỷ XX đã trực tiếp bác bỏ quan niệm siêu hình về nguyên tử bất biến và khối lượng bất biến?',
    options: [
      'Định luật bảo toàn và chuyển hóa năng lượng, học thuyết tế bào và thuyết tiến hóa của Đác-uyn',
      'Thuyết nhật tâm của Cô-péc-ních, định luật vạn vật hấp dẫn của Niu-tơn và hình học Ơ-clít',
      'Phát hiện ra tia X, hiện tượng phóng xạ, điện tử và sự thay đổi khối lượng của điện tử theo vận tốc',
      'Phát minh ra máy hơi nước, động cơ đốt trong, máy tính điện tử và công nghệ trí tuệ nhân tạo',
    ],
    correctIndex: 2,
    keyword: 'Tia X (1895) - Phóng xạ (1896) - Điện tử (1897) - Kaufman (1901)',
    explanation:
      'Năm 1895 Rơnghen phát hiện tia X; năm 1896 Béccơren phát hiện hiện tượng phóng xạ; năm 1897 Tômxơn phát hiện điện tử (electron) nhỏ hơn nguyên tử; năm 1901 Kaufman chứng minh khối lượng điện tử thay đổi theo vận tốc chuyển động. Những phát minh này đập tan quan niệm siêu hình rằng nguyên tử là giới hạn cuối cùng và khối lượng là bất biến.',
    trapWarning:
      'Ba phát minh: Bảo toàn năng lượng - Học thuyết tế bào - Thuyết tiến hóa Đác-uyn là tiền đề khoa học tự nhiên cho sự ra đời của triết học Mác giữa thế kỷ XIX (Chương 1), KHÔNG phải các phát minh gây khủng hoảng vật lý cuối thế kỷ XIX - đầu thế kỷ XX!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-07',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Cuộc khủng hoảng vật lý cuối TK XIX - đầu TK XX',
    question:
      'Phân tích cuộc khủng hoảng trong vật lý học cuối thế kỷ XIX - đầu thế kỷ XX khi nhiều nhà khoa học hoang mang cho rằng "vật chất tiêu tan", V.I. Lênin đã rút ra kết luận triết học sâu sắc nào?',
    options: [
      'Không phải bản thân vật chất tiêu tan mà chỉ có giới hạn hiểu biết trước đây của con người về vật chất là tiêu tan',
      'Vật chất thực sự đã biến mất để chuyển hóa hoàn toàn thành năng lượng thuần túy và các phương trình toán học',
      'Nguyên tử đã bị phá vỡ nên chủ nghĩa duy vật không còn cơ sở khoa học tự nhiên để tiếp tục tồn tại',
      'Khoa học tự nhiên hiện đại buộc phải quay trở về với thuyết bất khả tri để tránh mâu thuẫn lý luận',
    ],
    correctIndex: 0,
    keyword: 'Giới hạn nhận thức về vật chất tiêu tan',
    explanation:
      'V.I. Lênin chỉ rõ: trước kia các nhà vật lý đồng nhất vật chất với nguyên tử và khối lượng bất biến, nên khi nguyên tử bị phân chia và khối lượng biến đổi, họ tưởng rằng "vật chất tiêu tan". Thực chất vật chất khách quan vẫn tồn tại vĩnh viễn, chỉ có giới hạn nhận thức siêu hình của con người về cấu trúc vật chất tới thời điểm đó đã bị vượt qua.',
    trapWarning:
      'Cẩn thận bẫy câu chữ: Chủ nghĩa duy tâm vật lý học lợi dụng phát minh mới để rêu rao "vật chất tiêu tan", còn V.I. Lênin khẳng định chỉ "giới hạn hiểu biết của chúng ta về vật chất tới nay là tiêu tan".',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-08',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Vì sao V.I. Lênin không sử dụng phương pháp định nghĩa thông thường của logic học hình thức mà phải dùng phương pháp định nghĩa đặc biệt khi định nghĩa phạm trù vật chất?',
    options: [
      'Vì vật chất luôn biến đổi quá nhanh nên không một khái niệm ngôn ngữ nào có thể nắm bắt được bản chất của nó',
      'Vì khoa học tự nhiên đầu thế kỷ XX chưa tìm ra các hạt cơ bản nhỏ hơn điện tử trong hạt nhân nguyên tử',
      'Vì phạm trù vật chất có nội hàm quá hẹp nên cần quy nó vào phạm trù tồn tại nói chung để mở rộng ngoại diên',
      'Vì vật chất là phạm trù triết học rộng nhất, không có phạm trù nào rộng hơn để quy vào nên phải đem đối lập nó với ý thức',
    ],
    correctIndex: 3,
    keyword: 'Phương pháp định nghĩa đặc biệt: đối lập vật chất với ý thức',
    explanation:
      'Định nghĩa thông thường quy khái niệm cần định nghĩa vào một khái niệm giống rộng hơn rồi chỉ ra đặc trưng riêng (ví dụ: hình vuông là hình chữ nhật có bốn cạnh bằng nhau). Nhưng "vật chất" là phạm trù triết học khái quát nhất, rộng đến cùng cực, không có khái niệm nào rộng hơn nó. Do đó V.I. Lênin phải đem đối lập vật chất với phạm trù rộng ngang nó là "ý thức" trên phương diện nhận thức luận cơ bản.',
    trapWarning:
      'Đừng nhầm với việc quy vật chất vào phạm trù "tồn tại" — vì cả vật chất lẫn ý thức đều tồn tại, quy vào tồn tại sẽ rơi vào sai lầm của Đuy-rinh.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-09',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Định nghĩa kinh điển về phạm trù vật chất của V.I. Lênin được trình bày trong tác phẩm nào dưới đây?',
    options: [
      'Bút ký triết học',
      'Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán',
      'Chống Đuy-rinh',
      'Biện chứng của tự nhiên',
    ],
    correctIndex: 1,
    keyword: 'Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán (1909)',
    explanation:
      'Định nghĩa vật chất nổi tiếng của V.I. Lênin được đưa ra trong tác phẩm "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán" (xuất bản năm 1909) nhằm bảo vệ và phát triển chủ nghĩa duy vật biện chứng trước sự tấn công của chủ nghĩa Makhơ (chủ nghĩa kinh nghiệm phê phán). "Chống Đuy-rinh" và "Biện chứng của tự nhiên" là các tác phẩm của Ph. Ăngghen.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-10',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Theo định nghĩa vật chất của V.I. Lênin, thuộc tính cơ bản nhất, phổ biến nhất của mọi dạng vật chất dùng để phân biệt vật chất với ý thức là gì?',
    options: [
      'Tồn tại khách quan, độc lập và không lệ thuộc vào cảm giác, ý thức của con người',
      'Có khối lượng nghỉ xác định, chiếm một thể tích hữu hạn và có thể cân đo đong đếm trực tiếp',
      'Luôn đứng im tuyệt đối trong không gian ba chiều và không thay đổi cấu trúc hạt nhân',
      'Tác động trực tiếp được vào mắt thường mà không cần thông qua bất kỳ phương tiện khoa học nào',
    ],
    correctIndex: 0,
    keyword: 'Thực tại khách quan',
    explanation:
      'V.I. Lênin khẳng định: "Vật chất là một phạm trù triết học dùng để chỉ thực tại khách quan...". Thuộc tính "thực tại khách quan" (tồn tại bên ngoài, độc lập, không phụ thuộc vào cảm giác và ý thức con người, dù con người đã nhận thức được hay chưa) là tiêu chuẩn duy nhất và phổ biến nhất để phân biệt cái gì là vật chất với cái gì là ý thức.',
    trapWarning:
      'Rất nhiều sinh viên nhầm "Vận động" là thuộc tính phân biệt vật chất với ý thức trong định nghĩa của Lênin. Vận động là phương thức tồn tại của vật chất (ý thức cũng vận động biến đổi!), còn tiêu chuẩn tối hậu phân biệt vật chất với ý thức phải là "Thực tại khách quan"!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-11',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Việc V.I. Lênin mở đầu định nghĩa bằng khẳng định "Vật chất là một phạm trù triết học..." có ý nghĩa lý luận cốt lõi nào sau đây?',
    options: [
      'Khẳng định vật chất chỉ tồn tại như một khái niệm thuần túy trong tư duy lý luận của các nhà triết học',
      'Chứng minh triết học đứng trên mọi ngành khoa học tự nhiên và quyết định cấu tạo của các hạt cơ bản',
      'Phân biệt vật chất với tư cách sự khái quát triết học vô hạn, vĩnh viễn với các dạng vật thể cụ thể, hữu hạn trong khoa học chuyên ngành',
      'Xóa bỏ hoàn toàn việc nghiên cứu cấu trúc vi mô của nguyên tử trong vật lý học và hóa học hiện đại',
    ],
    correctIndex: 2,
    keyword: 'Phân biệt phạm trù vật chất với vật thể cụ thể',
    explanation:
      'Các dạng vật chất cụ thể (cái bàn, nguyên tử, ngôi sao, cơ thể sống) đều có giới hạn, có sinh ra, mất đi và chuyển hóa từ dạng này sang dạng khác. Ngược lại, vật chất với tư cách là phạm trù triết học chỉ toàn bộ thực tại khách quan nói chung thì vô hạn, vô tận, không tự nhiên sinh ra và không bao giờ mất đi. Khắc phục được sự đồng nhất vật chất với vật thể của CNDV trước Mác.',
    trapWarning:
      'Bẫy kinh điển: "Vật chất không có sinh ra và mất đi, nhưng vật thể cụ thể thì có sinh ra và mất đi". Đừng đánh đồng phạm trù vật chất với vật thể cụ thể!',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-12',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Trong định nghĩa vật chất của V.I. Lênin, mệnh đề "...được cảm giác của chúng ta chép lại, chụp lại, phản ánh..." trực tiếp giải quyết nội dung triết học nào?',
    options: [
      'Giải quyết mặt thứ nhất vấn đề cơ bản của triết học theo lập trường chủ nghĩa duy tâm khách quan',
      'Khẳng định cảm giác chủ quan của con người là nguồn gốc sinh ra mọi sự vật trong thế giới vật chất',
      'Chứng minh nhận thức của con người chỉ là sự sao chép thụ động, máy móc như chiếc gương phẳng',
      'Giải quyết mặt thứ hai vấn đề cơ bản của triết học theo lập trường khả tri luận duy vật, bác bỏ thuyết bất khả tri',
    ],
    correctIndex: 3,
    keyword: 'Khả tri luận - con người nhận thức được vật chất',
    explanation:
      'Định nghĩa vật chất của V.I. Lênin giải quyết triệt để cả hai mặt vấn đề cơ bản của triết học: mệnh đề "thực tại khách quan... tồn tại không lệ thuộc vào cảm giác" giải quyết mặt thứ nhất (vật chất có trước, quyết định ý thức); còn mệnh đề "được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh" giải quyết mặt thứ hai, khẳng định con người hoàn toàn có khả năng nhận thức được thế giới vật chất (khả tri luận).',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-13',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Định nghĩa vật chất của V.I. Lênin đã tạo cơ sở lý luận như thế nào cho các ngành khoa học xã hội và chủ nghĩa duy vật lịch sử?',
    options: [
      'Quy mọi hiện tượng kinh tế - xã hội phức tạp về sự vận động của các hạt nguyên tử và phân tử sinh học',
      'Cho phép xác định được vật chất dưới dạng xã hội là tồn tại xã hội và các quan hệ vật chất khách quan trong lịch sử',
      'Khẳng định ý thức tư tưởng của các vĩ nhân là thực tại khách quan quyết định tiến trình phát triển xã hội',
      'Tách biệt hoàn toàn lĩnh vực xã hội ra khỏi thế giới vật chất vì xã hội chỉ gồm những con người có ý thức',
    ],
    correctIndex: 1,
    keyword: 'Xác định vật chất trong lĩnh vực xã hội',
    explanation:
      'Chủ nghĩa duy vật trước Mác "duy vật ở dưới (tự nhiên) nhưng duy tâm ở trên (xã hội)" vì họ tưởng vật chất phải là vật thể sờ thấy, cân đo được nên không tìm ra vật chất trong xã hội. Với tiêu chuẩn "thực tại khách quan", định nghĩa của Lênin giúp các nhà khoa học nhận diện dạng vật chất xã hội chính là phương thức sản xuất, tồn tại xã hội, quan hệ sản xuất tồn tại khách quan không phụ thuộc ý muốn chủ quan.',
    example:
      'Trong kinh tế học, quy luật cung - cầu hay quan hệ sản xuất tư bản chủ nghĩa không có hình khối, màu sắc hay khối lượng cơ học, nhưng chúng tồn tại khách quan ngoài ý thức con người nên thuộc phạm trù vật chất.',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-14',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Định nghĩa vật chất của V.I. Lênin',
    question:
      'Căn cứ vào định nghĩa vật chất của V.I. Lênin, tập hợp các đối tượng và hiện tượng nào dưới đây ĐỀU thuộc phạm trù vật chất?',
    options: [
      'Trường điện từ, sóng hấp dẫn trong vũ trụ và quan hệ sản xuất tồn tại khách quan trong đời sống xã hội',
      'Nguyên tử sắt, ánh sáng Mặt Trời và khái niệm "lạm phát" trong giáo trình kinh tế vĩ mô',
      'Cơ thể sinh học của con người, nỗi buồn thất tình và dự định khởi nghiệp của sinh viên',
      'Hạt photon, giấc mơ ban đêm và hệ thống các định lý hình học trong tư duy trừu tượng',
    ],
    correctIndex: 0,
    keyword: 'Nhận diện thực tại khách quan (kể cả trường vật lý & quan hệ sản xuất)',
    explanation:
      'Trường điện từ và sóng hấp dẫn (dù không phải chất rắn hữu hình hay không có khối lượng nghỉ) cùng với quan hệ sản xuất trong xã hội đều tồn tại khách quan, độc lập với ý thức con người nên đều thuộc phạm trù vật chất. Ngược lại, khái niệm trong sách, nỗi buồn, dự định, giấc mơ, định lý trong tư duy đều là hiện tượng tinh thần (ý thức).',
    trapWarning:
      'Đừng thấy "trường điện từ" không cầm nắm được hay "quan hệ sản xuất" là hiện tượng xã hội mà loại khỏi phạm trù vật chất; chỉ cần tồn tại khách quan ngoài ý thức thì đó là vật chất!',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-15',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Theo Ph. Ăngghen và chủ nghĩa duy vật biện chứng, vận động của vật chất được định nghĩa khái quát nhất là gì?',
    options: [
      'Là hình thức tồn tại duy nhất biểu thị quảng tính và trật tự kết cấu ba chiều của các vật thể hữu hình',
      'Là sự dịch chuyển vị trí đơn thuần của các vật thể trong không gian dưới tác động của ngoại lực cơ học',
      'Là phương thức tồn tại và là thuộc tính cố hữu của vật chất, bao gồm mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ',
      'Là trạng thái bất thường chỉ xuất hiện tạm thời khi sự vật bị phá vỡ thế cân bằng tĩnh tại ban đầu',
    ],
    correctIndex: 2,
    keyword: 'Phương thức tồn tại của vật chất = Vận động',
    explanation:
      'Trong tác phẩm "Biện chứng của tự nhiên", Ph. Ăngghen viết: "Vận động, hiểu theo nghĩa chung nhất, - tức được hiểu là một phương thức tồn tại của vật chất, là một thuộc tính cố hữu của vật chất, - thì bao gồm tất cả mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ, kể từ sự thay đổi vị trí đơn giản cho đến tư duy".',
    trapWarning:
      'Phân biệt thật kỹ 3 cụm từ cực hay hỏi ở NEU: (1) Phương thức tồn tại của vật chất = Vận động; (2) Hình thức tồn tại của vật chất = Không gian và thời gian; (3) Phương thức tồn tại của ý thức = Tri thức.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-16',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Chủ nghĩa duy vật biện chứng giải thích nguồn gốc vận động của thế giới vật chất như thế nào để khắc phục hạn chế của chủ nghĩa duy vật siêu hình?',
    options: [
      'Vật chất vốn dĩ tĩnh tại, chỉ bắt đầu vận động sau khi nhận được "cái hích đầu tiên" từ một lực lượng bên ngoài',
      'Vận động của vật chất là sự tự thân vận động, bắt nguồn từ sự tác động qua lại và giải quyết mâu thuẫn giữa các yếu tố bên trong sự vật',
      'Nguồn gốc vận động của vật chất nằm ở sự tha hóa và tự triển khai của Ý niệm tuyệt đối qua các giai đoạn lịch sử',
      'Vật chất vận động là do con người không ngừng tác động và áp đặt các quy luật tư duy chủ quan lên giới tự nhiên',
    ],
    correctIndex: 1,
    keyword: 'Tự thân vận động',
    explanation:
      'Không có vật chất không vận động và không có vận động tách rời vật chất. Nguồn gốc của vận động nằm ngay bên trong bản thân thế giới vật chất (sự tác động tương hỗ giữa các mặt, các yếu tố đối lập nội tại), gọi là "tự thân vận động". Chủ nghĩa duy vật siêu hình tách vật chất khỏi vận động nên cuối cùng phải cầu viện "cái hích của Thượng đế" (rơi vào duy tâm).',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-17',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Dựa trên những thành tựu khoa học đương thời, Ph. Ăngghen đã phân chia vận động của vật chất thành năm hình thức cơ bản theo trình tự từ thấp đến cao nào dưới đây?',
    options: [
      'Vận động vật lý -> Vận động cơ học -> Vận động hóa học -> Vận động sinh học -> Vận động xã hội',
      'Vận động cơ học -> Vận động hóa học -> Vận động vật lý -> Vận động sinh học -> Vận động tư duy',
      'Vận động tự nhiên -> Vận động kỹ thuật -> Vận động sinh học -> Vận động kinh tế -> Vận động chính trị',
      'Vận động cơ học -> Vận động vật lý -> Vận động hóa học -> Vận động sinh học -> Vận động xã hội',
    ],
    correctIndex: 3,
    keyword: '5 hình thức vận động: Cơ - Lý - Hóa - Sinh - Xã hội',
    explanation:
      'Ph. Ăngghen chia vận động của vật chất thành 5 hình thức cơ bản sắp xếp từ thấp đến cao tương ứng với trình độ kết cấu của vật chất: (1) Cơ học (dịch chuyển vị trí của vật thể); (2) Vật lý (nhiệt, điện, từ, hạt cơ bản...); (3) Hóa học (hóa hợp và phân giải các chất); (4) Sinh học (trao đổi chất, di truyền, tiến hóa của cơ thể sống); (5) Xã hội (sự biến đổi, thay thế các hình thái kinh tế - xã hội thông qua hoạt động của con người).',
    trapWarning:
      'Chú ý thứ tự "Cơ - Lý - Hóa - Sinh - Xã hội". Hình thức cao nhất trong 5 hình thức vận động vật chất của Ăngghen là "Vận động xã hội" (không phải "vận động tư duy").',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-18',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Nhận định nào sau đây phản ánh ĐÚNG nguyên tắc biện chứng về mối quan hệ giữa năm hình thức vận động cơ bản của vật chất?',
    options: [
      'Các hình thức vận động cao nảy sinh trên cơ sở các hình thức vận động thấp, bao hàm chúng nhưng khác về chất và không thể quy giản về hình thức thấp',
      'Mỗi sự vật cụ thể trong hiện thực chỉ được phép mang duy nhất một hình thức vận động tương ứng với cấu tạo của nó',
      'Các hình thức vận động cao thực chất chỉ là phép cộng giản đơn của các hình thức vận động cơ học và vật lý ở cấp độ vi mô',
      'Các hình thức vận động tồn tại biệt lập hoàn toàn, không có sự chuyển hóa hay liên hệ qua lại với nhau',
    ],
    correctIndex: 0,
    keyword: 'Hình thức cao bao hàm hình thức thấp nhưng không quy giản',
    explanation:
      'Theo CNDV biện chứng: (1) Các hình thức vận động khác nhau về chất; (2) Hình thức vận động cao xuất hiện trên cơ sở các hình thức thấp và bao hàm trong nó các hình thức thấp hơn (ví dụ con người hoạt động xã hội vẫn có trao đổi chất sinh học, phản ứng hóa học, chuyển động cơ học); (3) Mỗi sự vật có nhiều hình thức vận động nhưng luôn được đặc trưng bởi hình thức vận động cao nhất mà nó có; (4) Không được quy giản hình thức cao về hình thức thấp.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-19',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Trào lưu "chủ nghĩa Đác-uyn xã hội" giải thích sự phân hóa giàu nghèo, khủng hoảng kinh tế và chiến tranh trong xã hội loài người thuần túy bằng quy luật đấu tranh sinh tồn "cá lớn nuốt cá bé" của giới động vật. Sai lầm phương pháp luận của trào lưu này là gì?',
    options: [
      'Tách rời hoàn toàn vận động của xã hội loài người khỏi các điều kiện tự nhiên và môi trường sinh thái',
      'Tuyệt đối hóa trạng thái đứng im của xã hội, phủ nhận sự thay đổi của các phương thức sản xuất',
      'Quy giản hình thức vận động xã hội bậc cao về hình thức vận động sinh học bậc thấp, xóa nhòa đặc trưng về chất của xã hội',
      'Đồng nhất hình thức vận động sinh học của cơ thể sống với vận động cơ học của các cỗ máy vô tri',
    ],
    correctIndex: 2,
    keyword: 'Sai lầm quy giản vận động xã hội về vận động sinh học',
    explanation:
      'Xã hội loài người vận động theo các quy luật kinh tế - xã hội đặc thù (như quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất). Chủ nghĩa Đác-uyn xã hội đem quy luật chọn lọc tự nhiên (vận động sinh học) áp đặt nguyên xi để biện hộ cho áp bức, bất công xã hội, tức là mắc sai lầm quy giản hình thức vận động cao về hình thức vận động thấp.',
    trapWarning:
      'CNDV siêu hình thế kỷ XVII-XVIII quy mọi vận động về vận động CƠ HỌC; còn thuyết Đác-uyn xã hội thế kỷ XIX quy vận động xã hội về vận động SINH HỌC.',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-20',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Trong triết học Mác - Lênin, khái niệm "đứng im" được hiểu theo nghĩa khoa học nào sau đây?',
    options: [
      'Là trạng thái ngừng nghỉ tuyệt đối, chấm dứt hoàn toàn mọi sự biến đổi ở cả bên ngoài lẫn cấu trúc bên trong sự vật',
      'Là một trạng thái đặc biệt của vận động — vận động trong thế cân bằng, trong sự ổn định tương đối khi sự vật chưa thay đổi căn bản về chất',
      'Là thuộc tính vĩnh viễn và tuyệt đối của thế giới vật chất, làm nền tảng sinh ra các chuyển động tạm thời',
      'Là ảo giác chủ quan của các giác quan con người do không quan sát kịp tốc độ biến đổi của nguyên tử',
    ],
    correctIndex: 1,
    keyword: 'Đứng im = vận động trong thế cân bằng, ổn định tương đối',
    explanation:
      'Chủ nghĩa duy vật biện chứng không đối lập tuyệt đối đứng im với vận động, mà xem đứng im là một trường hợp đặc biệt của vận động: vận động trong trạng thái cân bằng, ổn định tương đối. Nhờ có đứng im tương đối mà sự vật mới phân hóa thành các chất xác định, tồn tại với tư cách là nó để con người nhận thức và tác động.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-21',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Vì sao phép biện chứng duy vật khẳng định vận động là tuyệt đối, vĩnh viễn còn đứng im chỉ mang tính tương đối và tạm thời?',
    options: [
      'Vì đứng im chỉ diễn ra đối với giới tự nhiên vô sinh còn xã hội loài người không bao giờ có trạng thái ổn định',
      'Vì đứng im chỉ tồn tại trong tư duy lý thuyết của các nhà vật lý học chứ không hề có trong đời sống hiện thực',
      'Vì đứng im chỉ xảy ra ở tầm vĩ mô của các thiên hà còn thế giới vi mô của các hạt cơ bản luôn ngừng nghỉ',
      'Vì đứng im chỉ xảy ra trong một mối quan hệ xác định, đối với một hình thức vận động nhất định và trong khoảng thời gian sự vật còn giữ nguyên chất',
    ],
    correctIndex: 3,
    keyword: 'Đứng im: 1 mối quan hệ + 1 hình thức vận động + tạm thời',
    explanation:
      'Tính tương đối và tạm thời của đứng im thể hiện ở 3 điểm then chốt: (1) Chỉ xảy ra trong một mối quan hệ nhất định (so với hệ quy chiếu này là đứng im, so với hệ quy chiếu khác lại đang chuyển động); (2) Chỉ xảy ra đối với một hình thức vận động cụ thể tại một lúc chứ không phải mọi hình thức vận động; (3) Chỉ biểu hiện tạm thời khi sự vật chưa biến đổi căn bản về chất, sớm muộn sẽ bị vận động tuyệt đối phá vỡ.',
    trapWarning:
      'Khi gặp câu hỏi trắc nghiệm có các từ "trong mọi mối quan hệ", "đối với mọi hình thức vận động" gắn với đứng im thì chắc chắn phương án đó SAI!',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-22',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Khi nhận xét "Tòa nhà Trung tâm đào tạo Đại học Kinh tế Quốc dân đang đứng yên", dưới góc độ duy vật biện chứng, nhận xét đó đúng trong phạm vi nào?',
    options: [
      'Đúng trong mối quan hệ vị trí cơ học so với mặt đất, còn tòa nhà vẫn đang quay cùng Trái Đất và có các vận động lý, hóa bên trong',
      'Đúng một cách tuyệt đối đối với mọi hệ quy chiếu trong vũ trụ và đối với cả năm hình thức vận động của vật chất',
      'Đúng đối với vận động vật lý và hóa học của bê tông cốt thép nhưng sai đối với vận động cơ học trên mặt đất',
      'Chỉ là cách nói ước lệ phi khoa học vì trong thực tế tòa nhà không hề có bất kỳ sự ổn định tương đối nào về chất',
    ],
    correctIndex: 0,
    keyword: 'Ví dụ đứng im tương đối theo hệ quy chiếu và hình thức vận động',
    explanation:
      'Tòa nhà đứng yên là xét trong mối quan hệ cơ học với mặt đất (khoảng cách vị trí với sân trường không đổi) và đang giữ ổn định về chất là một công trình kiến trúc. Tuy nhiên, so với Mặt Trời thì tòa nhà đang chuyển động cùng Trái Đất với tốc độ hàng chục km/giây, và bên trong kết cấu bê tông, thép vẫn diễn ra chuyển động nhiệt của phân tử (vật lý) và quá trình oxy hóa (hóa học).',
    example:
      'Tương tự, sinh viên ngồi yên nghe giảng trong lớp là đứng im cơ học so với chiếc ghế, nhưng tim vẫn đập (sinh học) và tư duy vẫn hoạt động không ngừng.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-23',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Vận động và đứng im',
    question:
      'Nhà triết học cổ đại Cratylos đã đẩy mệnh đề biện chứng "Không ai tắm hai lần trên cùng một dòng sông" của thầy mình là Hê-ra-clít đi tới cực đoan thành "Không ai có thể tắm dù chỉ một lần trên cùng một dòng sông". Quan niệm của Cratylos mắc sai lầm gì?',
    options: [
      'Tuyệt đối hóa sự đứng im tĩnh tại của dòng sông, rơi vào quan điểm siêu hình máy móc',
      'Đồng nhất vận động xã hội với vận động cơ học của dòng nước chảy trong tự nhiên',
      'Tuyệt đối hóa vận động và phủ nhận hoàn toàn sự đứng im tương đối, rơi vào chủ nghĩa tương đối cực đoan và ngụy biện',
      'Phủ nhận nguồn gốc tự thân vận động của vật chất để cầu viện tới lực lượng siêu nhiên',
    ],
    correctIndex: 2,
    keyword: 'Tuyệt đối hóa vận động -> chủ nghĩa tương đối & ngụy biện',
    explanation:
      'Hê-ra-clít nói "không ai tắm hai lần trên cùng một dòng sông" để diễn đạt tính không ngừng biến đổi của vạn vật. Nhưng Cratylos tuyệt đối hóa sự biến đổi đến mức phủ nhận mọi sự ổn định tương đối về chất ("vừa chạm chân xuống nước thì dòng sông đã không còn là nó nữa nên một lần cũng không tắm được"), dẫn tới thuyết tương đối cực đoan và bất khả tri (không thể gọi tên hay nhận thức bất cứ vật gì).',
    trapWarning:
      'Phân biệt câu của Hê-ra-clít ("không tắm HAI lần" -> biện chứng tự phát đúng đắn) với câu của Cratylos ("không tắm dù MỘT lần" -> ngụy biện, phủ nhận đứng im tương đối).',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-24',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Theo quan điểm của chủ nghĩa duy vật biện chứng, không gian và thời gian có vị trí như thế nào đối với vật chất?',
    options: [
      'Là những chiếc khung trống rỗng tuyệt đối tồn tại độc lập bên ngoài, chứa đựng các vật thể vật chất bên trong',
      'Là những hình thức tồn tại khách quan của vật chất vận động, gắn bó hữu cơ không thể tách rời vật chất vận động',
      'Là những hình thức trực quan tiên nghiệm có sẵn trong cấu trúc nhận thức chủ quan của con người nhằm sắp xếp cảm giác',
      'Là phương thức tồn tại duy nhất quyết định nguồn gốc tự thân biến đổi của mọi sự vật trong thế giới tự nhiên',
    ],
    correctIndex: 1,
    keyword: 'Hình thức tồn tại của vật chất = Không gian & Thời gian',
    explanation:
      'V.I. Lênin chỉ rõ: "Trong thế giới không có gì ngoài vật chất đang vận động và vật chất đang vận động không thể vận động ở đâu ngoài không gian và thời gian". Không gian và thời gian là những HÌNH THỨC tồn tại khách quan của vật chất vận động, không có không gian, thời gian thuần túy tách rời vật chất.',
    trapWarning:
      'Phương án "chiếc khung trống rỗng tách rời vật chất" là quan điểm siêu hình của Niu-tơn; phương án "hình thức trực quan tiên nghiệm" là quan điểm duy tâm chủ quan của I. Kant; phương án "phương thức tồn tại" là của Vận động!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-25',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Trong triết học Mác - Lênin, nội hàm của phạm trù "không gian" và phạm trù "thời gian" được phân biệt chuẩn xác như thế nào?',
    options: [
      'Không gian chỉ trình tự kế tiếp trước sau của các biến cố; thời gian chỉ vị trí và thể tích choán chỗ của vật thể',
      'Không gian là thuộc tính của giới tự nhiên vô sinh; thời gian là thuộc tính riêng có của lịch sử xã hội loài người',
      'Không gian là hình thức tồn tại một chiều không thuận nghịch; thời gian là hình thức tồn tại đa chiều có thể đảo ngược',
      'Không gian chỉ quảng tính, kết cấu và vị trí cùng tồn tại của sự vật; thời gian chỉ độ dài diễn biến và trình tự kế tiếp của các quá trình',
    ],
    correctIndex: 3,
    keyword: 'Không gian: quảng tính, cùng tồn tại | Thời gian: độ dài, kế tiếp',
    explanation:
      'Không gian là hình thức tồn tại của vật chất xét về mặt quảng tính (chiều cao, chiều rộng, chiều dài), sự cùng tồn tại, trật tự, kết cấu và sự tác động lẫn nhau. Thời gian là hình thức tồn tại của vật chất vận động xét về mặt độ dài diễn biến, sự kế tiếp nhau của các quá trình từ quá khứ qua hiện tại tới tương lai.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-26',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Theo chủ nghĩa duy vật biện chứng, những tính chất cơ bản chung của không gian và thời gian là gì?',
    options: [
      'Có tính khách quan, tính vĩnh cửu và vô tận; không gian hiện thực có ba chiều còn thời gian chỉ có một chiều',
      'Có tính chủ quan, hữu hạn và bất biến; cả không gian lẫn thời gian đều có ba chiều đối xứng thuận nghịch',
      'Có tính khách quan nhưng hữu hạn về điểm khởi đầu; không gian có một chiều còn thời gian có bốn chiều',
      'Phụ thuộc vào cảm giác tâm lý của người quan sát nên không có số chiều hay tính chất khách quan xác định',
    ],
    correctIndex: 0,
    keyword: 'Khách quan - Vĩnh cửu, vô tận - Không gian 3 chiều, Thời gian 1 chiều',
    explanation:
      'Không gian và thời gian gắn liền với vật chất nên mang các tính chất: (1) Tính khách quan (tồn tại độc lập với ý thức con người); (2) Tính vĩnh cửu và vô tận (xét trên toàn bộ thế giới vật chất thì không có tận cùng về không gian và không có điểm khởi đầu hay kết thúc tuyệt đối về thời gian); (3) Tính ba chiều của không gian (dài, rộng, cao) và tính một chiều không đảo ngược của thời gian (quá khứ -> hiện tại -> tương lai).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-27',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Sự ra đời và kiểm chứng thực nghiệm của Thuyết tương đối (A. Anh-xtanh) trong vật lý học thế kỷ XX có ý nghĩa triết học nào đối với quan niệm về không gian và thời gian?',
    options: [
      'Chứng minh không gian và thời gian chỉ là quy ước chủ quan của người quan sát đặt ở các hệ quy chiếu khác nhau',
      'Khẳng định lại sự đúng đắn tuyệt đối của quan niệm Niu-tơn về không gian bất biến và thời gian trôi đều ở mọi nơi',
      'Bác bỏ quan niệm siêu hình tách rời không gian, thời gian khỏi vật chất; chứng minh chúng biến đổi gắn liền với khối lượng và vận tốc vật chất',
      'Cho thấy con người có thể dùng ý chí tinh thần để đảo ngược chiều trôi của thời gian vật lý từ tương lai về quá khứ',
    ],
    correctIndex: 2,
    keyword: 'Thuyết tương đối chứng minh không-thời gian gắn liền vật chất vận động',
    explanation:
      'Thuyết tương đối hẹp và thuyết tương đối rộng của A. Anh-xtanh chứng minh rằng độ dài không gian và nhịp chảy thời gian không phải là hằng số tuyệt đối tách biệt khỏi vật chất, mà co giãn, uốn cong phụ thuộc vào tốc độ vận động của hệ và trường hấp dẫn (khối lượng vật chất). Đây là bằng chứng khoa học tự nhiên hùng hồn xác nhận quan điểm duy vật biện chứng.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-28',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Luận điểm cốt lõi nào dưới đây thể hiện đúng lập trường nhất nguyên luận của chủ nghĩa duy vật biện chứng về tính thống nhất của thế giới?',
    options: [
      'Thế giới thống nhất ở sự tồn tại nói chung của cả các sự vật vật chất lẫn các hiện tượng tinh thần',
      'Bản chất của thế giới là vật chất; thế giới thống nhất ở tính vật chất của nó',
      'Thế giới thống nhất ở chỗ mọi sự vật đều là sản phẩm tha hóa từ một Ý niệm tuyệt đối tối cao',
      'Thế giới gồm hai bản nguyên vật chất và tinh thần tồn tại song song, độc lập nhưng hài hòa với nhau',
    ],
    correctIndex: 1,
    keyword: 'Thế giới thống nhất ở tính vật chất',
    explanation:
      'Chủ nghĩa duy vật biện chứng đứng trên lập trường duy vật nhất nguyên triệt để: khẳng định bản chất của thế giới là vật chất, chỉ có một thế giới duy nhất và thống nhất là thế giới vật chất; ngay cả ý thức, tinh thần cũng chỉ là thuộc tính, là sản phẩm của một dạng vật chất có tổ chức cao là bộ óc con người trong quá trình phản ánh thế giới vật chất.',
    trapWarning:
      'Bẫy kinh điển trong đề thi NEU: "Thế giới thống nhất ở sự tồn tại của nó" là mệnh đề SAI của Đuy-rinh (bị Ph. Ăngghen phê phán). Đáp án chuẩn phải là: "Thế giới thống nhất ở TÍNH VẬT CHẤT của nó"!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-29',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Nội dung nào dưới đây KHÔNG thuộc các biểu hiện cơ bản của tính thống nhất vật chất của thế giới theo chủ nghĩa duy vật biện chứng?',
    options: [
      'Chỉ có một thế giới duy nhất và thống nhất là thế giới vật chất tồn tại khách quan, có trước và độc lập với ý thức con người',
      'Mọi bộ phận của thế giới có mối liên hệ vật chất thống nhất, đều là những dạng cụ thể của vật chất và chuyển hóa lẫn nhau',
      'Thế giới vật chất tồn tại vĩnh viễn, vô hạn và vô tận, không tự nhiên sinh ra và không bao giờ mất đi hoàn toàn',
      'Thế giới vật chất có một thời điểm khởi đầu từ hư vô và tồn tại nhờ một lực đẩy tinh thần tối cao bên ngoài vũ trụ',
    ],
    correctIndex: 3,
    keyword: 'Biểu hiện tính thống nhất vật chất của thế giới',
    explanation:
      'Tính thống nhất vật chất của thế giới được biểu hiện ở 3 điểm cơ bản tương ứng với 3 phương án đầu: (1) Chỉ có một thế giới duy nhất là thế giới vật chất tồn tại khách quan; (2) Mọi bộ phận trong thế giới đều là dạng cụ thể của vật chất, liên hệ và chuyển hóa lẫn nhau (được chứng minh qua định luật bảo toàn năng lượng, thuyết tế bào, tiến hóa...); (3) Thế giới vật chất vĩnh viễn, vô hạn, không sinh ra từ hư vô và không mất đi. Phương án nói thế giới sinh ra từ hư vô nhờ lực đẩy tinh thần là quan điểm duy tâm tôn giáo.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-30',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Không gian, thời gian và tính thống nhất vật chất',
    question:
      'Trong tác phẩm "Chống Đuy-rinh", vì sao Ph. Ăngghen kiên quyết bác bỏ luận điểm của Đuy-rinh cho rằng "Tính thống nhất của thế giới là ở sự tồn tại của nó"?',
    options: [
      'Vì cả thế giới vật chất lẫn ý thức, ảo tưởng đều tồn tại, nên dừng lại ở sự tồn tại sẽ xóa nhòa ranh giới giữa chủ nghĩa duy vật và chủ nghĩa duy tâm',
      'Vì thế giới hiện thực hoàn toàn không tồn tại mà chỉ là dòng biến dịch liên tục không có bản chất xác định',
      'Vì khái niệm tồn tại chỉ áp dụng riêng cho đời sống xã hội của con người chứ không áp dụng được cho giới tự nhiên',
      'Vì Đuy-rinh đã phủ nhận hoàn toàn sự tồn tại của tư duy và các hiện tượng tâm lý tinh thần trong đầu óc con người',
    ],
    correctIndex: 0,
    keyword: 'Phê phán Đuy-rinh: Tồn tại là điều kiện tiền đề, không phải bản chất thống nhất',
    explanation:
      'Ph. Ăngghen chỉ ra rằng: thế giới đương nhiên phải tồn tại trước đã rồi mới nói đến việc nó thống nhất hay không (tồn tại chỉ là tiền đề). Nhưng câu hỏi triết học cốt tử là nó tồn tại với bản chất gì — vật chất hay tinh thần? Cả viên đá ngoài đường lẫn bóng ma, thần thánh trong trí tưởng tượng của nhà duy tâm đều "tồn tại" (một bên tồn tại khách quan, một bên tồn tại trong ý thức). Nếu chỉ nói thống nhất ở "sự tồn tại" thì rơi vào chiết trung, mở đường cho chủ nghĩa duy tâm.',
    difficulty: 'nang-cao',
  },

  // ============================================================================
  // LESSON 04: NGUỒN GỐC, BẢN CHẤT, KẾT CẤU CỦA Ý THỨC & QUAN HỆ VẬT CHẤT - Ý THỨC (c2a-31 -> c2a-60)
  // ============================================================================
  {
    id: 'c2a-31',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Các đại biểu của chủ nghĩa duy vật tầm thường thế kỷ XVIII - XIX (như Phô-gtơ, Mô-lê-sốt) tuyên bố rằng "Bộ óc tiết ra tư tưởng giống như gan tiết ra mật". Quan niệm này đã mắc sai lầm căn bản nào?',
    options: [
      'Tách rời hoàn toàn ý thức ra khỏi cơ quan vật chất là bộ óc người để thần thánh hóa đời sống tinh thần',
      'Coi mọi dạng vật chất vô sinh trong giới tự nhiên như đá sỏi, kim loại đều có đời sống tâm lý và ý thức',
      'Đồng nhất thô thiển ý thức với một dạng vật chất sinh lý, phủ nhận đặc trưng phi vật thể và nguồn gốc xã hội của ý thức',
      'Tuyệt đối hóa vai trò của ngôn ngữ và giao tiếp xã hội mà phủ nhận vai trò sinh học của hệ thần kinh trung ương',
    ],
    correctIndex: 2,
    keyword: 'CNDV tầm thường: đồng nhất ý thức = chất tiết vật chất ("gan tiết ra mật")',
    explanation:
      'Mật là một chất lỏng vật chất có khối lượng, thành phần hóa học cụ thể do gan tiết ra; trong khi ý thức là hình ảnh tinh thần (phi vật thể) phản ánh thế giới khách quan thông qua hoạt động thực tiễn - xã hội. Chủ nghĩa duy vật tầm thường đồng nhất ý thức với vật chất nên không hiểu được bản chất phản ánh năng động và bản chất xã hội của ý thức.',
    trapWarning:
      'Phân biệt hai sai lầm: "Vật hoạt luận" cho rằng mọi vật chất đều có ý thức; còn "Chủ nghĩa duy vật tầm thường" cho rằng óc tiết ra ý thức như gan tiết ra mật (đồng nhất ý thức với vật chất).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-32',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Theo quan điểm của chủ nghĩa duy vật biện chứng, nguồn gốc tự nhiên của ý thức được hợp thành bởi hai yếu tố không thể tách rời nào?',
    options: [
      'Hoạt động lao động sản xuất vật chất và hệ thống tín hiệu ngôn ngữ của cộng đồng người',
      'Bộ óc con người hoạt động bình thường và sự tác động của thế giới khách quan lên bộ óc thông qua các giác quan',
      'Hệ thống phản xạ không điều kiện bẩm sinh và bản năng sinh tồn di truyền từ các loài động vật bậc cao',
      'Năng lực tự chiêm nghiệm nội tâm của linh hồn và sự soi sáng của các quy luật logic tiên nghiệm',
    ],
    correctIndex: 1,
    keyword: 'Nguồn gốc tự nhiên = Bộ óc người + Thế giới khách quan phản ánh vào bộ óc',
    explanation:
      'Nguồn gốc tự nhiên của ý thức gồm hai mặt thống nhất: (1) Về phía chủ thể phản ánh: phải có bộ óc con người sống và hoạt động sinh lý thần kinh bình thường; (2) Về phía khách thể được phản ánh: phải có thế giới hiện thực khách quan bên ngoài tác động vào bộ óc người thông qua các giác quan để cung cấp nội dung phản ánh.',
    trapWarning:
      'Nhiều bạn chọn nhầm phương án chỉ có "Bộ óc con người" là đủ cho nguồn gốc tự nhiên. Thiếu thế giới khách quan tác động vào bộ óc thì bộ óc không có bất kỳ chất liệu nào để phản ánh!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-33',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Chủ nghĩa duy vật biện chứng xác định vị trí, vai trò của bộ óc con người đối với ý thức như thế nào?',
    options: [
      'Bộ óc người là dạng vật chất sống có tổ chức cao nhất, là cơ quan vật chất của ý thức còn ý thức là chức năng của bộ óc người',
      'Bộ óc người là nguồn gốc duy nhất tự sản sinh ra mọi tri thức mà không cần tiếp xúc với hiện thực bên ngoài',
      'Bộ óc người chỉ là nơi trú ngụ tạm thời của một linh hồn bất tử tồn tại độc lập với cơ thể sinh học',
      'Bộ óc người có cấu trúc sinh lý hoàn toàn giống hệt hệ thần kinh của các loài linh trưởng và máy tính điện tử',
    ],
    correctIndex: 0,
    keyword: 'Ý thức là chức năng của bộ óc con người',
    explanation:
      'Ý thức không thể tồn tại bên ngoài bộ óc người. Bộ óc con người với khoảng 86 - 100 tỷ tế bào thần kinh (nơ-ron) liên kết chằng chịt là kết quả tiến hóa lâu dài của vật chất, đóng vai trò là khí quan (cơ quan) vật chất của ý thức. Khi bộ óc bị tổn thương nặng, hoạt động ý thức sẽ bị rối loạn hoặc mất đi.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-34',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Trong tác phẩm "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán", V.I. Lênin khẳng định mọi dạng vật chất đều có một thuộc tính chung gần giống với cảm giác làm tiền đề tự nhiên cho sự ra đời của ý thức. Thuộc tính đó là gì?',
    options: [
      'Thuộc tính tư duy trừu tượng',
      'Thuộc tính cảm ứng sinh học',
      'Thuộc tính tự ý thức',
      'Thuộc tính phản ánh',
    ],
    correctIndex: 3,
    keyword: 'Mọi dạng vật chất đều có thuộc tính phản ánh',
    explanation:
      'V.I. Lênin nêu giả thuyết khoa học sâu sắc: "Лоgic là giả định rằng mọi vật chất đều có một thuộc tính về bản chất gần giống với cảm giác, tức là thuộc tính phản ánh". Phản ánh là sự tái tạo những đặc điểm của một hệ thống vật chất này ở một hệ thống vật chất khác trong quá trình tác động qua lại của chúng. Ý thức con người chính là hình thức phản ánh cao nhất của vật chất.',
    trapWarning:
      'Mọi dạng vật chất đều có thuộc tính PHẢN ÁNH (Đúng), nhưng nếu nói mọi dạng vật chất đều có CẢM GIÁC hoặc Ý THỨC thì lại là SAI (vật hoạt luận)!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-35',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Sự phát triển của thuộc tính phản ánh gắn liền với sự tiến hóa của kết cấu vật chất diễn ra theo trình tự từ thấp đến cao nào dưới đây?',
    options: [
      'Phản ánh sinh học -> Phản ánh vật lý, hóa học -> Phản ánh tâm lý động vật -> Phản ánh ý thức con người',
      'Phản ánh vật lý, hóa học -> Phản ánh tâm lý động vật -> Phản ánh sinh học -> Phản ánh ý thức con người',
      'Phản ánh vật lý, hóa học -> Phản ánh sinh học -> Phản ánh tâm lý động vật -> Phản ánh năng động, sáng tạo của ý thức',
      'Phản ánh cơ học -> Phản ánh cảm giác -> Phản ánh ngôn ngữ -> Phản ánh trí tuệ nhân tạo',
    ],
    correctIndex: 2,
    keyword: 'Vật lý, hóa học -> Sinh học -> Tâm lý động vật -> Ý thức',
    explanation:
      'Cùng với sự tiến hóa của thế giới vật chất từ giới tự nhiên vô sinh lên giới tự nhiên hữu sinh, động vật bậc cao và con người, các hình thức phản ánh phát triển qua 4 cấp độ từ thấp đến cao: (1) Phản ánh vật lý, hóa học (giới vô sinh); (2) Phản ánh sinh học (giới sinh vật nói chung: kích thích, cảm ứng, phản xạ); (3) Phản ánh tâm lý (động vật có hệ thần kinh trung ương); (4) Phản ánh ý thức (chỉ có ở con người).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-36',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Điểm khác biệt căn bản về chất giữa hình thức phản ánh vật lý, hóa học ở giới vô sinh với hình thức phản ánh sinh học ở giới hữu sinh là gì?',
    options: [
      'Phản ánh vật lý, hóa học mang tính chủ động sáng tạo, còn phản ánh sinh học mang tính thụ động máy móc',
      'Phản ánh vật lý, hóa học mang tính thụ động, chưa có định hướng lựa chọn; còn phản ánh sinh học đã có tính định hướng, lựa chọn giúp cơ thể thích nghi',
      'Phản ánh vật lý, hóa học chỉ diễn ra trong phòng thí nghiệm, còn phản ánh sinh học diễn ra ngoài môi trường tự nhiên',
      'Phản ánh sinh học luôn sử dụng hệ thống ngôn ngữ ký hiệu trừu tượng, còn phản ánh vật lý, hóa học thì không',
    ],
    correctIndex: 1,
    keyword: 'Phản ánh sinh học có tính định hướng, lựa chọn để thích nghi',
    explanation:
      'Ở giới tự nhiên vô sinh (như dấu chân in trên cát, thanh sắt bị gỉ trong không khí ẩm), sự phản ánh mang tính thụ động, cơ giới, vật nhận tác động không tự chọn lọc cái có lợi hay tránh cái có hại. Bước sang giới hữu sinh, phản ánh sinh học mang đặc trưng mới về chất là tính định hướng, lựa chọn nhằm duy trì quá trình trao đổi chất, bảo tồn và phát triển cơ thể sống.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-37',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Hiện tượng rễ cây luôn đâm sâu về phía có nguồn nước, ngọn cây vươn về phía có ánh sáng hoặc hoa hướng dương xoay theo Mặt Trời là biểu hiện của cấp độ phản ánh nào?',
    options: [
      'Tính kích thích — hình thức phản ánh sinh học đặc trưng ở thực vật và sinh vật bậc thấp chưa có hệ thần kinh',
      'Tính cảm ứng và phản xạ có điều kiện — hình thức phản ánh của động vật có hệ thần kinh trung ương',
      'Phản ánh tâm lý động vật bậc cao gắn với cảm xúc và trí nhớ hình ảnh trực quan',
      'Phản ánh vật lý, hóa học thuần túy giống như sự giãn nở vì nhiệt của một thanh kim loại vô sinh',
    ],
    correctIndex: 0,
    keyword: 'Thực vật -> Tính kích thích',
    explanation:
      'Trong phản ánh sinh học có các nấc thang: ở thực vật và cơ thể đơn bào chưa có hệ thần kinh là "tính kích thích" (đáp trả các tác động trực tiếp của môi trường liên quan đến trao đổi chất); ở động vật đã xuất hiện hệ thần kinh là "tính cảm ứng" (thể hiện qua các phản xạ không điều kiện); lên tới động vật bậc cao có hệ thần kinh trung ương mới xuất hiện "phản ánh tâm lý" (phản xạ có điều kiện, cảm giác, tri giác sơ khai).',
    trapWarning:
      'Đề thi rất hay hỏi phân biệt: Thực vật -> Tính kích thích; Động vật có hệ thần kinh -> Tính cảm ứng (phản xạ); Động vật có hệ thần kinh trung ương -> Tâm lý động vật.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-38',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Vì sao tâm lý của các loài động vật bậc cao (như tinh tinh biết dùng que khều mối, chó nghiệp vụ làm theo hiệu lệnh) dù rất phát triển vẫn KHÔNG được coi là ý thức?',
    options: [
      'Vì các loài động vật bậc cao hoàn toàn không có não bộ, hệ thần kinh trung ương hay các giác quan nhận biết thế giới',
      'Vì động vật bậc cao không hề có bất kỳ phản xạ có điều kiện hay cảm xúc sợ hãi, vui mừng nào trước môi trường',
      'Vì cơ thể động vật bậc cao không diễn ra quá trình trao đổi chất sinh học với môi trường tự nhiên bên ngoài',
      'Vì tâm lý động vật vẫn mang tính bản năng sinh học trực tiếp, chưa có khả năng khái quát bản chất sự vật bằng ngôn ngữ để cải tạo thế giới có mục đích',
    ],
    correctIndex: 3,
    keyword: 'Tâm lý động vật = bản năng sinh học, chưa có ngôn ngữ & cải tạo có mục đích',
    explanation:
      'C. Mác từng so sánh: con ong xây tổ khéo léo làm nhiều kiến trúc sư phải hổ thẹn, nhưng điều phân biệt kiến trúc sư tồi nhất với con ong giỏi nhất là trước khi xây bằng sáp hay gạch đá, người kiến trúc sư đã xây dựng ngôi nhà ở trong đầu mình (mô hình tinh thần có mục đích sáng tạo). Tâm lý động vật phụ thuộc trực tiếp vào nhu cầu sinh học bản năng, không có tư duy trừu tượng bằng ngôn ngữ.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-39',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Theo triết học Mác - Lênin, nguồn gốc xã hội dẫn tới sự ra đời và phát triển của ý thức con người bao gồm hai nhân tố cơ bản nào?',
    options: [
      'Nhà nước pháp quyền và hệ thống tôn giáo tín ngưỡng',
      'Lao động và ngôn ngữ',
      'Giáo dục đại học và các thiết bị công nghệ thông tin',
      'Bộ óc con người và các phản xạ có điều kiện phức tạp',
    ],
    correctIndex: 1,
    keyword: 'Nguồn gốc xã hội = Lao động + Ngôn ngữ',
    explanation:
      'Ph. Ăngghen chỉ rõ trong tác phẩm "Tác dụng của lao động trong quá trình chuyển biến từ vượn thành người": "Trước hết là lao động; sau lao động và đồng thời với lao động là ngôn ngữ; đó là hai sức kích thích chủ yếu đã ảnh hưởng đến bộ óc của con vượn, làm cho bộ óc đó dần dần biến chuyển thành bộ óc con người".',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-40',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Vai trò quyết định của hoạt động lao động đối với sự hình thành ý thức con người được thể hiện qua những khía cạnh cơ bản nào?',
    options: [
      'Lao động giúp con người thoát ly hoàn toàn khỏi các quy luật sinh học và không còn cần đến giới tự nhiên',
      'Lao động tạo ra tiền tệ và lợi nhuận tài chính trước rồi từ đó mới sinh ra bộ óc của loài người hiện đại',
      'Lao động hoàn thiện bộ óc và giác quan người, buộc sự vật bộc lộ thuộc tính quy luật và làm nảy sinh nhu cầu giao tiếp bằng ngôn ngữ',
      'Lao động thay thế hoàn toàn chức năng phản ánh của hệ thần kinh trung ương bằng sự vận động cơ bắp tay chân',
    ],
    correctIndex: 2,
    keyword: 'Vai trò của lao động: hoàn thiện óc/giác quan + bộc lộ quy luật + nảy sinh ngôn ngữ',
    explanation:
      'Lao động (hoạt động chế tạo và sử dụng công cụ tác động vào tự nhiên) có 3 vai trò lớn đối với sự hình thành ý thức: (1) Giải phóng hai chi trước, dáng đi thẳng, hoàn thiện bộ óc và các giác quan con người; (2) Thay vì chỉ hưởng thụ cái có sẵn, con người tác động làm sự vật biến đổi và bộc lộ các thuộc tính, kết cấu, quy luật bản chất để con người nhận thức; (3) Lao động mang tính tập thể làm nảy sinh nhu cầu "cần phải nói với nhau một cái gì đó", dẫn tới sự ra đời của ngôn ngữ.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-41',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Khi bàn về mối quan hệ giữa ngôn ngữ và tư duy trong tác phẩm "Hệ tư tưởng Đức", C. Mác và Ph. Ăngghen đã mệnh danh ngôn ngữ là gì?',
    options: [
      'Cái vỏ vật chất của tư duy và là hiện thực trực tiếp của tư tưởng',
      'Nội dung tinh thần thuần túy quyết định sự tồn tại của thế giới khách quan',
      'Phương thức tồn tại duy nhất của mọi dạng vật chất trong tự nhiên và xã hội',
      'Bản chất sinh học bẩm sinh được di truyền nguyên vẹn qua mã gen của loài người',
    ],
    correctIndex: 0,
    keyword: 'Ngôn ngữ = cái vỏ vật chất của tư duy',
    explanation:
      'Ngôn ngữ (tiếng nói và chữ viết) là hệ thống tín hiệu vật chất (âm thanh vật lý, ký tự hình ảnh cảm tính) mang nội dung ý thức tinh thần bên trong. Do đó C. Mác và Ph. Ăngghen gọi ngôn ngữ là "cái vỏ vật chất của tư duy", là "hiện thực trực tiếp của tư tưởng". Không có ngôn ngữ thì ý thức không thể hình thành, tồn tại và thể hiện ra bên ngoài.',
    trapWarning:
      'Ghi nhớ: Ngôn ngữ là "cái vỏ vật chất của tư duy" (hệ thống tín hiệu vật chất thứ hai), KHÔNG đồng nhất ngôn ngữ với bản thân tư duy/ý thức (cái vỏ khác với cái ruột tinh thần bên trong)!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-42',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Ngôn ngữ đóng vai trò như thế nào đối với sự ra đời và phát triển của ý thức con người?',
    options: [
      'Chỉ đóng vai trò là công cụ phát âm sinh học để bày tỏ các cảm xúc bản năng giống tiếng kêu của loài vật',
      'Là nhân tố duy nhất tự sản sinh ra tri thức khoa học mà không cần thông qua hoạt động thực tiễn lao động',
      'Giúp con người giữ nguyên tư duy ở trình độ trực quan cảm tính để không bao giờ phải khái quát hóa sự vật',
      'Vừa là phương tiện giao tiếp truyền đạt kinh nghiệm lịch sử - xã hội, vừa là công cụ của tư duy giúp trừu tượng hóa, khái quát hóa hiện thực',
    ],
    correctIndex: 3,
    keyword: 'Hai vai trò của ngôn ngữ: phương tiện giao tiếp + công cụ của tư duy',
    explanation:
      'Ngôn ngữ thực hiện hai chức năng không thể thiếu đối với ý thức: (1) Là phương tiện giao tiếp xã hội, giúp trao đổi tư tưởng, tình cảm và lưu giữ, truyền thụ tri thức, kinh nghiệm từ thế hệ này sang thế hệ khác; (2) Là công cụ của tư duy, nhờ từ ngữ và khái niệm mà con người có thể tách khỏi sự vật cảm tính trực tiếp để tư duy trừu tượng, khái quát bản chất và quy luật sự vật.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-43',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Khi đánh giá vai trò của nguồn gốc tự nhiên và nguồn gốc xã hội đối với sự ra đời của ý thức, nhận định nào sau đây là CHUẨN XÁC nhất theo chủ nghĩa duy vật biện chứng?',
    options: [
      'Nguồn gốc tự nhiên là điều kiện đủ giữ vai trò quyết định trực tiếp, còn nguồn gốc xã hội chỉ là điều kiện bổ trợ thứ yếu',
      'Nguồn gốc tự nhiên là điều kiện cần, còn nguồn gốc xã hội — trực tiếp nhất là thực tiễn lao động — là điều kiện đủ giữ vai trò quyết định trực tiếp nhất',
      'Hai nguồn gốc tồn tại tách rời độc lập, chỉ cần một trong hai nguồn gốc cũng đủ hình thành ý thức con người hoàn chỉnh',
      'Nguồn gốc xã hội có trước trong lịch sử tiến hóa rồi mới tạo ra giới tự nhiên vô sinh và thuộc tính phản ánh vật lý',
    ],
    correctIndex: 1,
    keyword: 'Tự nhiên = điều kiện cần | Xã hội (lao động/thực tiễn) = điều kiện đủ, quyết định trực tiếp nhất',
    explanation:
      'Để ý thức ra đời, không thể thiếu cả nguồn gốc tự nhiên lẫn nguồn gốc xã hội. Tuy nhiên, nguồn gốc tự nhiên mới chỉ là tiền đề vật chất - sinh học (điều kiện cần); chính nguồn gốc xã hội (mà nhân tố cơ bản, trực tiếp nhất là hoạt động thực tiễn lao động cùng với ngôn ngữ) mới là điều kiện đủ tạo nên bước nhảy vọt từ tâm lý động vật sang ý thức con người.',
    trapWarning:
      'Câu hỏi "Nguồn gốc/yếu tố nào quyết định TRỰC TIẾP NHẤT sự ra đời của ý thức?" xuất hiện cực kỳ thường xuyên trong đề thi NEU. Đáp án luôn là: Nguồn gốc xã hội (hoặc Lao động / Hoạt động thực tiễn xã hội)!',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-44',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguồn gốc của ý thức',
    question:
      'Trong lịch sử khoa học từng ghi nhận những đứa trẻ sơ sinh bị lạc vào rừng sâu và được bầy sói nuôi dưỡng (như hai bé gái Amala và Kamala ở Ấn Độ): dù có cấu tạo bộ óc người bình thường và sống giữa thiên nhiên nhưng các em không biết nói, không có tư duy và ý thức con người. Thực tế này chứng minh trực tiếp luận điểm triết học nào?',
    options: [
      'Bộ óc con người hoàn toàn không đóng vai trò gì trong việc hình thành tâm lý và ý thức',
      'Thế giới tự nhiên rừng sâu không phải là thực tại khách quan nên không thể tác động vào giác quan',
      'Nguồn gốc tự nhiên mới chỉ là điều kiện cần; nếu tách rời lao động, ngôn ngữ và các quan hệ xã hội thì ý thức con người không thể hình thành',
      'Ý thức của mỗi cá nhân là năng lực bẩm sinh được quyết định hoàn toàn bởi hệ gen di truyền từ cha mẹ',
    ],
    correctIndex: 2,
    keyword: 'Minh chứng "người sói": thiếu môi trường xã hội -> không hình thành ý thức người',
    explanation:
      'Những đứa trẻ được thú rừng nuôi dưỡng có đủ hai yếu tố của nguồn gốc tự nhiên (bộ óc người + thế giới tự nhiên tác động vào giác quan), nhưng hoàn toàn thiếu nguồn gốc xã hội (không tham gia hoạt động lao động, không được giao tiếp bằng ngôn ngữ và sống ngoài cộng đồng xã hội loài người). Do đó đời sống tâm lý của các em chỉ dừng ở mức bản năng động vật, chứng minh bản chất và nguồn gốc xã hội quyết định của ý thức.',
    example:
      'C. Mác khẳng định: "Ý thức ngay từ đầu đã là một sản phẩm xã hội, và vẫn như vậy chừng nào con người còn tồn tại".',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-45',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Bản chất và kết cấu của ý thức',
    question:
      'Theo chủ nghĩa duy vật biện chứng, bản chất của ý thức được khái quát đầy đủ và chính xác nhất qua luận điểm nào dưới đây?',
    options: [
      'Ý thức là hình ảnh chủ quan của thế giới khách quan, là quá trình phản ánh tích cực, năng động, sáng tạo hiện thực khách quan của óc người và mang bản chất lịch sử - xã hội',
      'Ý thức là sự sao chép nguyên xi, thụ động thế giới vật chất vào bộ óc con người giống như hình ảnh phản chiếu trong một tấm gương phẳng',
      'Ý thức là thực thể tinh thần độc lập tự sản sinh ra các quy luật vận động rồi áp đặt cho giới tự nhiên và xã hội loài người',
      'Ý thức là một dạng vật chất đặc biệt không có khối lượng được tiết ra trực tiếp từ các phản ứng điện hóa của tế bào thần kinh',
    ],
    correctIndex: 0,
    keyword: 'Bản chất ý thức: hình ảnh chủ quan + phản ánh năng động, sáng tạo + bản chất lịch sử - xã hội',
    explanation:
      'Chủ nghĩa duy vật biện chứng chỉ rõ 3 khía cạnh thống nhất trong bản chất của ý thức: (1) Là hình ảnh chủ quan của thế giới khách quan; (2) Là quá trình phản ánh tích cực, tự giác, năng động và sáng tạo (khác hẳn sự phản chiếu thụ động kiểu "soi gương" của CNDV siêu hình); (3) Là một hiện tượng lịch sử - xã hội, mang bản chất xã hội sâu sắc.',
    trapWarning:
      'Nếu đáp án dùng cụm từ "phản ánh nguyên xi như chụp ảnh, soi gương" thì đó là quan điểm của chủ nghĩa duy vật SIÊU HÌNH, không phải chủ nghĩa duy vật biện chứng!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-46',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Kết cấu của ý thức',
    question:
      'Khi xem xét kết cấu của ý thức theo các lớp mặt cắt chiều ngang, yếu tố nào giữ vai trò là nhân tố cơ bản, cốt lõi và là phương thức tồn tại của ý thức?',
    options: [
      'Tình cảm',
      'Tri thức',
      'Ý chí',
      'Vô thức',
    ],
    correctIndex: 1,
    keyword: 'Tri thức = nhân tố cốt lõi + phương thức tồn tại của ý thức',
    explanation:
      'Theo C.Mác, phương thức tồn tại của ý thức và của một cái gì đó đối với ý thức chính là TRI THỨC. Ý thức mà không bao hàm tri thức thì chỉ là sự trừu tượng trống rỗng; mọi tình cảm, niềm tin hay ý chí đúng đắn đều phải đặt trên nền tảng tri thức khoa học.',
    trapWarning:
      'Đừng nhầm với "Vận động là phương thức tồn tại của vật chất" — còn "Tri thức là phương thức tồn tại của ý thức"!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-47',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Kết cấu của ý thức theo chiều sâu',
    question:
      'Theo lát cắt chiều sâu của thế giới nội tâm con người, kết cấu của ý thức bao gồm những cấp độ cơ bản nào?',
    options: [
      'Cảm giác, tri giác và biểu tượng',
      'Khái niệm, phán đoán và suy lý',
      'Tự ý thức, tiềm thức và vô thức',
      'Tâm lý xã hội và hệ tư tưởng xã hội',
    ],
    correctIndex: 2,
    keyword: 'Chiều sâu nội tâm của ý thức: Tự ý thức – Tiềm thức – Vô thức',
    explanation:
      'Nếu theo các yếu tố hợp thành (chiều ngang) ý thức gồm tri thức, tình cảm, niềm tin, ý chí; thì theo chiều sâu của thế giới nội tâm (chiều dọc), ý thức bao gồm ba cấp độ: Tự ý thức, Tiềm thức và Vô thức.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-48',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Tự ý thức',
    question:
      'Khả năng con người tự nhận thức về bản thân mình (vị trí, năng lực, đạo đức, ưu khuyết điểm của chính mình) trong mối quan hệ với thế giới bên ngoài được gọi là gì?',
    options: [
      'Tiềm thức',
      'Vô thức',
      'Tự ý thức',
      'Trực giác bản năng',
    ],
    correctIndex: 2,
    keyword: 'Tự ý thức = ý thức hướng vào nhận thức chính bản thân chủ thể',
    explanation:
      'Tự ý thức là một thành tố rất quan trọng đánh dấu trình độ phát triển cao của ý thức, trong đó chủ thể tự biến chính mình thành đối tượng để đánh giá, điều chỉnh hành vi và hoàn thiện nhân cách.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-49',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Tiềm thức và Vô thức',
    question:
      'Những tri thức mà chủ thể đã có được từ trước nhưng đã gần như trở thành kỹ năng, thành thục nằm ở tầng sâu ý thức và có thể tự động hướng dẫn thao tác mà không cần sự kiểm soát trực tiếp liên tục của lý trí gọi là gì?',
    options: [
      'Tiềm thức',
      'Bản năng di truyền thuần túy',
      'Tự ý thức bậc cao',
      'Phản xạ không điều kiện bẩm sinh',
    ],
    correctIndex: 0,
    keyword: 'Tiềm thức = tri thức đã tích lũy chuyển thành kỹ năng tự động ở tầng sâu',
    explanation:
      'Tiềm thức là những hoạt động tâm lý diễn ra bên ngoài sự kiểm soát trực tiếp của chủ thể ở thời điểm hiện tại, nhưng thực chất là tri thức đã được tích lũy từ trước (ví dụ gõ bàn phím 10 ngón thành thạo), giúp giảm sự quá tải của tư duy khi xử lý công việc lặp lại.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-50',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Trí tuệ nhân tạo (AI) và Ý thức con người',
    question:
      'Theo quan điểm của chủ nghĩa duy vật biện chứng, nhận định nào dưới đây phản ánh ĐÚNG bản chất mối quan hệ giữa Trí tuệ nhân tạo (AI) và ý thức con người?',
    options: [
      'AI hiện đại đã có bản chất xã hội và tự ý thức giống hệt bộ óc con người nên sẽ thay thế hoàn toàn con người',
      'AI thực chất là quá trình vật lý - kỹ thuật mô phỏng một số thao tác tư duy logic do con người lập trình, không có bản chất lịch sử - xã hội nên không thể đồng nhất với ý thức con người',
      'AI là một thực thể tinh thần siêu nhiên độc lập thoát ly hoàn toàn khỏi các quy luật vật lý',
      'AI không có bất kỳ tác dụng nào trong việc hỗ trợ hoạt động nhận thức và lao động của con người',
    ],
    correctIndex: 1,
    keyword: 'AI = công cụ vật chất mô phỏng thao tác tư duy, không có bản chất xã hội của ý thức',
    explanation:
      'Dù AI xử lý dữ liệu cực nhanh ở nhiều tác vụ chuyên biệt, nó vẫn chỉ là hệ thống máy móc vật lý thực thi thuật toán do con người tạo ra; AI không có bộ óc sinh học trải qua lao động xã hội, không có tình cảm nhân văn, lương tâm và tự ý thức.',
    trapWarning:
      'Các câu hỏi tình huống về ChatGPT/AI trong đề NEU luôn bẫy ở việc đánh đồng "tốc độ tính toán" với "ý thức". Luôn chọn phương án khẳng định AI không mang bản chất lịch sử - xã hội!',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-51',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Ba bước sáng tạo của ý thức',
    question:
      'Tính tích cực, năng động, sáng tạo của sự phản ánh ý thức được thể hiện tập trung qua chuỗi ba khâu liên tiếp nào?',
    options: [
      'Tiếp nhận xử lý thông tin có chọn lọc → Mô hình hóa đối tượng trong tư duy (tạo ý tưởng, dự báo) → Hiện thực hóa tư tưởng thông qua hoạt động thực tiễn',
      'Sao chép thụ động nguyên xi sự vật → Lưu trữ tĩnh tại trong trí nhớ → Lặp lại y hệt bản gốc không thay đổi',
      'Tự suy diễn ra khái niệm tiên nghiệm → Áp đặt quy luật chủ quan cho giới tự nhiên → Bỏ qua kiểm nghiệm thực tiễn',
      'Phản xạ vô điều kiện bẩm sinh → Thích nghi sinh học thụ động → Di truyền gen cho thế hệ sau',
    ],
    correctIndex: 0,
    keyword: '3 bước sáng tạo của ý thức: Trao đổi thông tin → Mô hình hóa tư duy → Hiện thực hóa qua thực tiễn',
    explanation:
      'Ý thức không chụp ảnh thụ động mà sáng tạo qua 3 bước: (1) Trao đổi thông tin hai chiều có chọn lọc, định hướng; (2) Mô hình hóa đối tượng trong tư duy dưới dạng hình ảnh tinh thần (sáng tạo cái mới, dự báo tương lai); (3) Chuyển mô hình từ tư duy ra hiện thực vật chất qua hoạt động thực tiễn.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-52',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Vai trò quyết định của vật chất đối với ý thức',
    question:
      'Theo chủ nghĩa duy vật biện chứng, vai trò quyết định của vật chất đối với ý thức được thể hiện toàn diện trên bốn khía cạnh nào?',
    options: [
      'Vật chất quyết định nguồn gốc, nội dung, bản chất và sự vận động, biến đổi của ý thức',
      'Vật chất chỉ quyết định nguồn gốc sinh học, còn nội dung và sự biến đổi của ý thức hoàn toàn tự do tuyệt đối',
      'Vật chất quyết định hình thức ngôn ngữ nhưng không quyết định nội dung phản ánh của ý thức',
      'Vật chất xóa bỏ hoàn toàn tính độc lập tương đối và khả năng sáng tạo của ý thức con người',
    ],
    correctIndex: 0,
    keyword: 'Vật chất quyết định 4 mặt của ý thức: Nguồn gốc – Nội dung – Bản chất – Sự biến đổi',
    explanation:
      'Giáo trình Triết học Mác - Lênin chỉ rõ 4 khía cạnh vật chất quyết định ý thức: quyết định nguồn gốc ra đời, quyết định nội dung phản ánh, quyết định bản chất năng động sáng tạo (trên nền thực tiễn vật chất) và quyết định sự vận động, biến đổi phát triển của ý thức.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-53',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Tục ngữ Việt Nam về quan hệ Vật chất - Ý thức',
    question:
      'Câu tục ngữ Việt Nam "Có thực mới vực được đạo" hoặc "Phú quý sinh lễ nghĩa" phản ánh trực tiếp khía cạnh triết học nào trong mối quan hệ giữa vật chất và ý thức?',
    options: [
      'Ý thức sinh ra vật chất và quyết định sự tồn tại của vật chất',
      'Điều kiện vật chất, đời sống kinh tế quyết định đời sống tinh thần và sự vận động của ý thức',
      'Vật chất và ý thức tồn tại biệt lập không liên quan đến nhau',
      'Tư tưởng đạo đức hoàn toàn bất biến trước mọi thay đổi của đời sống vật chất',
    ],
    correctIndex: 1,
    keyword: '"Có thực mới vực được đạo" = Vật chất quyết định ý thức',
    explanation:
      'Nhu cầu ăn, ở, tồn tại vật chất ("thực") và điều kiện kinh tế ("phú quý") là tiền đề vật chất khách quan quy định khả năng duy trì, phát triển các chuẩn mực đạo đức, lễ nghĩa, tư tưởng tinh thần của con người.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-54',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Phương thức tác động trở lại của ý thức',
    question:
      'Ý thức có thể tác động trở lại làm biến đổi thế giới vật chất bằng con đường duy nhất nào?',
    options: [
      'Tự bản thân tư tưởng trong đầu trực tiếp dịch chuyển và biến đổi các vật thể bên ngoài',
      'Thông qua hoạt động thực tiễn vật chất của con người được trang bị phương tiện, công cụ vật chất',
      'Thông qua cầu nguyện và sức mạnh thần giao cách cảm siêu nhiên',
      'Thông qua việc phủ nhận các quy luật vật lý và kinh tế khách quan',
    ],
    correctIndex: 1,
    keyword: 'Ý thức tác động lại vật chất BẮT BUỘC thông qua hoạt động thực tiễn của con người',
    explanation:
      'C.Mác nhấn mạnh: Tư tưởng căn bản không thể tự nó thực hiện được điều gì cả; muốn thực hiện tư tưởng thì cần có những con người sử dụng lực lượng thực tiễn vật chất. Ý thức chỉ đạo mục tiêu, phương hướng, biện pháp cho hoạt động thực tiễn của con người.',
    trapWarning:
      'Đề rất hay gài câu: "Ý thức có thể trực tiếp làm biến đổi vật chất mà không cần thông qua thực tiễn" → Nhớ chọn SAI!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-55',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Hai hướng tác động của ý thức',
    question:
      'Sự tác động trở lại của ý thức đối với vật chất diễn ra theo hai chiều hướng tích cực hoặc tiêu cực phụ thuộc trước hết vào yếu tố nào?',
    options: [
      'Số lượng người tin theo tư tưởng đó nhiều hay ít bất kể đúng sai',
      'Mức độ phản ánh đúng đắn hay sai lệch của ý thức đối với hiện thực và quy luật khách quan',
      'Cường độ mong muốn cảm tính mãnh liệt của cá nhân chủ thể',
      'Tính cổ xưa hay mới lạ về hình thức diễn đạt của tư tưởng đó',
    ],
    correctIndex: 1,
    keyword: 'Phản ánh ĐÚNG quy luật khách quan → thúc đẩy • Phản ánh SAI / duy ý chí → kìm hãm',
    explanation:
      'Nếu ý thức phản ánh đúng điều kiện vật chất và quy luật khách quan thì sẽ định hướng hành động đúng, thúc đẩy thực tiễn phát triển nhanh; ngược lại nếu phản ánh sai lệch, chủ quan duy ý chí thì hành động sẽ thất bại, kìm hãm thực tiễn.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-56',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Nguyên tắc tôn trọng khách quan kết hợp năng động chủ quan',
    question:
      'Từ mối quan hệ biện chứng giữa vật chất và ý thức, triết học Mác - Lênin rút ra nguyên tắc phương pháp luận cơ bản nào cho nhận thức và hoạt động thực tiễn?',
    options: [
      'Tuyệt đối hóa điều kiện vật chất khách quan, phó mặc hoàn toàn cho hoàn cảnh tự nhiên',
      'Lấy ý chí và nhiệt tình cách mạng làm yếu tố quyết định duy nhất để vượt qua mọi quy luật kinh tế',
      'Tôn trọng tính khách quan kết hợp chặt chẽ với phát huy tính năng động chủ quan',
      'Chiết trung dung hòa ngang nhau giữa chủ nghĩa duy vật và chủ nghĩa duy tâm',
    ],
    correctIndex: 2,
    keyword: 'PPL Vật chất – Ý thức: Tôn trọng khách quan + Phát huy tính năng động chủ quan',
    explanation:
      'Vì vật chất quyết định ý thức nên phải tôn trọng tính khách quan (xuất phát từ thực tế, tuân thủ quy luật khách quan); đồng thời vì ý thức có tính độc lập tương đối tác động mạnh mẽ trở lại nên phải phát huy tính năng động sáng tạo của nhân tố chủ quan.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-57',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Bệnh chủ quan duy ý chí',
    question:
      'Một doanh nghiệp đặt kế hoạch tăng trưởng doanh thu gấp 10 lần ngay trong quý tới chỉ bằng khẩu hiệu quyết tâm, bất chấp năng lực dây chuyền sản xuất yếu kém và sức mua thị trường đang suy giảm. Dưới góc độ triết học, doanh nghiệp này mắc căn bệnh phương pháp luận nào?',
    options: [
      'Bệnh kinh nghiệm chủ nghĩa hẹp hòi',
      'Bệnh chủ quan duy ý chí',
      'Bệnh thụ động trông chờ ỷ lại',
      'Thuyết bất khả tri hoài nghi',
    ],
    correctIndex: 1,
    keyword: 'Bất chấp điều kiện vật chất & quy luật khách quan, lấy ý muốn thay thực tế = Bệnh chủ quan duy ý chí',
    explanation:
      'Bệnh chủ quan duy ý chí là sai lầm thổi phồng, tuyệt đối hóa vai trò của ý chí, mong muốn chủ quan, thoát ly điều kiện vật chất thực tế và bất chấp quy luật khách quan của thị trường.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-58',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Vai trò của ý thức trong thời đại kinh tế tri thức',
    question:
      'Trong thời đại kinh tế tri thức và Cách mạng công nghiệp 4.0 ngày nay, vai trò của tri thức khoa học và sáng tạo ngày càng to lớn. Điều này có làm thay đổi vai trò quyết định của vật chất đối với ý thức không?',
    options: [
      'Có, ngày nay ý thức đã chuyển sang giữ vai trò quyết định hoàn toàn đối với vật chất',
      'Không, suy đến cùng vật chất vẫn quyết định ý thức vì chính tri thức khoa học cũng phản ánh quy luật khách quan và phải dựa trên hạ tầng vật chất, thực tiễn để hiện thực hóa',
      'Có, vật chất và ý thức đã đổi chỗ cho nhau trong xã hội thông tin',
      'Không, vì tri thức khoa học hiện đại thực chất là một dạng vật chất có khối lượng',
    ],
    correctIndex: 1,
    keyword: 'Kinh tế tri thức càng chứng minh sự tác động mạnh của ý thức, nhưng vật chất VẪN quyết định suy đến cùng',
    explanation:
      'Tri thức khoa học dù quan trọng đến đâu cũng bắt nguồn từ việc phản ánh các quy luật của thế giới vật chất, phụ thuộc vào hạ tầng kỹ thuật (siêu máy tính, phòng thí nghiệm, năng lượng) và chỉ tạo ra của cải khi được vật chất hóa qua lao động sản xuất.',
    trapWarning:
      'Câu bẫy nâng cao rất hay gặp: Thấy kinh tế số phát triển liền tưởng "ý thức quyết định vật chất" là trượt ngay sang chủ nghĩa duy tâm!',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-59',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Quan điểm duy vật tầm thường về ý thức',
    question:
      'Luận điểm của một số nhà duy vật tầm thường thế kỷ XIX cho rằng: "Óc tiết ra ý thức cũng giống như gan tiết ra mật" mắc phải sai lầm cơ bản nào?',
    options: [
      'Thần thánh hóa ý thức thành thực thể siêu nhiên tách rời cơ thể người',
      'Đồng nhất một cách thô thiển ý thức (hiện tượng tinh thần - xã hội) với một dạng vật chất sinh lý tiết ra từ cơ quan nội tạng',
      'Phủ nhận vai trò của bộ óc con người đối với hoạt động tâm lý',
      'Đề cao quá mức vai trò của lao động và ngôn ngữ xã hội',
    ],
    correctIndex: 1,
    keyword: '"Óc tiết ra ý thức như gan tiết ra mật" = Duy vật tầm thường (đồng nhất ý thức với vật chất)',
    explanation:
      'Các nhà duy vật tầm thường (như Vogt, Büchner, Moleschott) không hiểu bản chất phản ánh năng động sáng tạo và bản chất xã hội của ý thức, nên đã quy giản thô bạo ý thức thành một chất vật chất hữu hình do não tiết ra.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-60',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Ngôn ngữ trong nguồn gốc xã hội của ý thức',
    question:
      'Trong tác phẩm "Hệ tư tưởng Đức", C.Mác và Ph.Ăngghen đã định danh ngôn ngữ là gì trong mối quan hệ với tư duy, ý thức?',
    options: [
      'Nội dung duy nhất quyết định mọi quy luật khách quan',
      'Cái vỏ vật chất của tư duy (hiện thực trực tiếp của tư tưởng)',
      'Nguồn gốc tự nhiên sinh học bẩm sinh của loài người',
      'Sự tha hóa thần bí của Ý niệm tuyệt đối',
    ],
    correctIndex: 1,
    keyword: 'Ngôn ngữ = "Cái vỏ vật chất của tư duy" / "Hiện thực trực tiếp của tư tưởng"',
    explanation:
      'Ngôn ngữ (âm thanh tiếng nói, ký hiệu chữ viết) là hệ thống tín hiệu vật chất mang nội dung ý thức; không có ngôn ngữ thì tư duy không thể trừu tượng hóa, khái quát hóa và không thể trao đổi, lưu giữ kinh nghiệm từ thế hệ này sang thế hệ khác.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-61',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Biện chứng khách quan và Biện chứng chủ quan',
    question:
      'Theo Ph.Ăngghen, mối quan hệ giữa "biện chứng khách quan" và "biện chứng chủ quan" được hiểu chính xác như thế nào?',
    options: [
      'Biện chứng chủ quan có trước và áp đặt quy luật cho biện chứng khách quan của giới tự nhiên',
      'Biện chứng khách quan là biện chứng của bản thân thế giới vật chất, còn biện chứng chủ quan là sự phản ánh biện chứng khách quan vào tư duy, ý thức con người',
      'Biện chứng khách quan và biện chứng chủ quan là hai hệ thống quy luật đối lập loại trừ nhau hoàn toàn',
      'Biện chứng khách quan chỉ tồn tại trong xã hội, còn biện chứng chủ quan tồn tại trong giới tự nhiên vô cơ',
    ],
    correctIndex: 1,
    keyword: 'Biện chứng khách quan (thế giới vật chất) quyết định Biện chứng chủ quan (tư duy biện chứng)',
    explanation:
      'Ph.Ăngghen chỉ rõ: Biện chứng gọi là khách quan thì chi phối trong toàn bộ giới tự nhiên, còn biện chứng gọi là chủ quan (tức tư duy biện chứng) thì chỉ là sự phản ánh sự chi phối của sự vận động thông qua các mặt đối lập trong hiện thực khách quan.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-62',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Định nghĩa Phép biện chứng duy vật',
    question:
      'Ph.Ăngghen đã định nghĩa ngắn gọn Phép biện chứng duy vật là môn khoa học nghiên cứu về đối tượng nào?',
    options: [
      'Khoa học về những quy luật riêng biệt của từng ngành vật lý, hóa học và sinh học cụ thể',
      'Khoa học về những quy luật phổ biến của sự vận động và sự phát triển của tự nhiên, của xã hội loài người và của tư duy',
      'Khoa học thuần túy về các quy tắc kết cấu ngữ pháp và tam đoạn luận logic hình thức',
      'Khoa học về sự tự vận động khép kín của Ý niệm tuyệt đối trước khi có tự nhiên',
    ],
    correctIndex: 1,
    keyword: 'PBCDV = khoa học về những quy luật PHỔ BIẾN của vận động, phát triển của tự nhiên – xã hội – tư duy',
    explanation:
      'Trong tác phẩm "Chống Đuy-rinh", Ph.Ăngghen khẳng định phép biện chứng chẳng qua chỉ là môn khoa học về những quy luật phổ biến của sự vận động và sự phát triển của tự nhiên, của xã hội loài người và của tư duy.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-63',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Cấu trúc tổng thể của Phép biện chứng duy vật',
    question:
      'Hệ thống lý luận của Phép biện chứng duy vật được cấu trúc chặt chẽ gồm những thành tố cơ bản nào?',
    options: [
      'Hai nguyên lý cơ bản, ba quy luật cơ bản và sáu cặp phạm trù cơ bản',
      'Ba nguyên lý cơ bản, hai quy luật cơ bản và năm cặp phạm trù cơ bản',
      'Một nguyên lý duy nhất, bốn quy luật cơ bản và tám cặp phạm trù cơ bản',
      'Bốn nguyên lý cơ bản, sáu quy luật cơ bản và ba cặp phạm trù cơ bản',
    ],
    correctIndex: 0,
    keyword: 'Cấu trúc PBCDV: 2 Nguyên lý – 3 Quy luật cơ bản – 6 Cặp phạm trù',
    explanation:
      'Phép biện chứng duy vật lấy 2 nguyên lý (Mối liên hệ phổ biến & Sự phát triển) làm nền tảng xuất phát, được cụ thể hóa qua 6 cặp phạm trù cơ bản và 3 quy luật cơ bản (Lượng - Chất, Mâu thuẫn, Phủ định của phủ định).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-64',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Khái niệm Mối liên hệ',
    question:
      'Trong phép biện chứng duy vật, phạm trù "mối liên hệ" dùng để chỉ nội dung đầy đủ nào?',
    options: [
      'Chỉ sự tiếp xúc cơ học va chạm bề ngoài giữa các vật thể rắn trong không gian',
      'Các mối ràng buộc tương hỗ, sự quy định, sự tác động qua lại và sự chuyển hóa lẫn nhau giữa các yếu tố trong một đối tượng hoặc giữa các đối tượng với nhau',
      'Sự sắp xếp ngẫu nhiên do trí tưởng tượng chủ quan của con người gán ghép cho các sự kiện rời rạc',
      'Sự đồng nhất tuyệt đối không có bất kỳ khác biệt nào giữa mọi sự vật trên thế giới',
    ],
    correctIndex: 1,
    keyword: 'Mối liên hệ = sự quy định + tác động qua lại + chuyển hóa lẫn nhau',
    explanation:
      'Nắm đủ 3 vế trong khái niệm mối liên hệ biện chứng: (1) sự quy định lẫn nhau (làm điều kiện tồn tại cho nhau), (2) sự tác động qua lại lẫn nhau, và (3) sự chuyển hóa lẫn nhau giữa các mặt, các sự vật hiện tượng.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-65',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Cơ sở của mối liên hệ phổ biến',
    question:
      'Theo quan điểm duy vật biện chứng, cơ sở sâu xa quyết định sự tồn tại của mối liên hệ phổ biến giữa mọi sự vật, hiện tượng trên thế giới là gì?',
    options: [
      'Ý chí sáng tạo tối cao của Thượng đế sắp đặt trật tự vũ trụ',
      'Tính thống nhất vật chất của thế giới',
      'Nhu cầu phân loại khái niệm thuận tiện của tư duy con người',
      'Sự tha hóa của Tinh thần thế giới qua các nấc thang logic',
    ],
    correctIndex: 1,
    keyword: 'Cơ sở của mối liên hệ phổ biến = Tính thống nhất vật chất của thế giới',
    explanation:
      'Sở dĩ vạn vật dù đa dạng vô cùng nhưng đều liên hệ và chuyển hóa được cho nhau là vì chúng đều chỉ là những dạng, những kết cấu khác nhau của cùng một thế giới vật chất thống nhất duy nhất.',
    trapWarning:
      'Đây là tiêu chuẩn phân biệt quan điểm duy vật biện chứng với chủ nghĩa duy tâm (vốn tìm cơ sở mối liên hệ ở Ý niệm hoặc cảm giác chủ quan).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-66',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Tính chất của mối liên hệ phổ biến',
    question:
      'Mối liên hệ phổ biến có ba tính chất cơ bản nào dưới đây?',
    options: [
      'Tính chủ quan, tính bất biến và tính đơn tuyến một chiều',
      'Tính khách quan, tính phổ biến và tính đa dạng, phong phú',
      'Tính khách quan, tính ngẫu nhiên thuần túy và tính chu kỳ khép kín',
      'Tính tiên nghiệm, tính kế thừa và tính bất khả tri',
    ],
    correctIndex: 1,
    keyword: '3 tính chất Mối liên hệ phổ biến: Khách quan – Phổ biến – Đa dạng, phong phú',
    explanation:
      'Mối liên hệ phổ biến có 3 tính chất: Tính khách quan (vốn có của sự vật), Tính phổ biến (tồn tại ở cả tự nhiên, xã hội và tư duy) và Tính đa dạng, phong phú (phân hóa theo không gian, thời gian, lĩnh vực cụ thể).',
    trapWarning:
      'Chú ý: "Tính kế thừa" nằm trong 4 tính chất của Sự phát triển, KHÔNG nằm trong 3 tính chất của Mối liên hệ phổ biến!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-67',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Ý nghĩa phương pháp luận của Nguyên lý mối liên hệ phổ biến',
    question:
      'Nguyên tắc phương pháp luận trực tiếp được rút ra từ Nguyên lý về mối liên hệ phổ biến là gì?',
    options: [
      'Quan điểm phát triển',
      'Quan điểm toàn diện và quan điểm lịch sử - cụ thể',
      'Chủ nghĩa chiết trung và thuyết tương đối',
      'Phương pháp tách biệt cô lập từng yếu tố tĩnh tại',
    ],
    correctIndex: 1,
    keyword: 'Nguyên lý Mối liên hệ phổ biến → Quan điểm Toàn diện + Quan điểm Lịch sử - cụ thể',
    explanation:
      'Từ tính khách quan và tính phổ biến của mối liên hệ rút ra Quan điểm toàn diện; kết hợp thêm tính đa dạng, phong phú của các mối liên hệ theo không gian, thời gian rút ra Quan điểm lịch sử - cụ thể.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-68',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Quan điểm toàn diện vs Chủ nghĩa chiết trung',
    question:
      'Điểm khác biệt căn bản nhất giữa "Quan điểm toàn diện" của phép biện chứng duy vật với "Chủ nghĩa chiết trung" là gì?',
    options: [
      'Quan điểm toàn diện chỉ xem xét một mối liên hệ duy nhất, còn chiết trung xem xét tất cả các mối liên hệ',
      'Quan điểm toàn diện xem xét đầy đủ các mối liên hệ nhưng biết phân loại để xác định đúng mặt cơ bản, khâu trọng tâm chủ yếu; còn chiết trung lắp ghép vô nguyên tắc, cào bằng ngang nhau các mặt',
      'Quan điểm toàn diện phủ nhận các mối liên hệ gián tiếp, còn chiết trung đề cao mối liên hệ gián tiếp',
      'Quan điểm toàn diện và chủ nghĩa chiết trung hoàn toàn đồng nhất về phương pháp nhận thức',
    ],
    correctIndex: 1,
    keyword: 'Toàn diện = đủ các mặt + CÓ TRỌNG TÂM • Chiết trung = lắp ghép vô nguyên tắc, cào bằng',
    explanation:
      'V.I. Lênin cảnh báo toàn diện không có nghĩa là dàn đều bình quân chủ nghĩa. Người có tư duy biện chứng phải bao quát mọi mặt nhưng đồng thời tìm ra đúng mắt khâu trọng tâm quyết định bản chất sự vật ở từng giai đoạn.',
    trapWarning:
      'Câu phân biệt Toàn diện vs Chiết trung vs Ngụy biện xuất hiện cực dày trong đề trắc nghiệm phòng máy NEU!',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-69',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Thuật ngụy biện',
    question:
      'Trong tranh luận kinh tế, một người cố tình đánh tráo một chi tiết ngẫu nhiên, thứ yếu bên ngoài thành mối liên hệ bản chất, chủ yếu nhằm bào chữa cho quyết định thua lỗ của mình. Sai lầm đó trong triết học gọi là gì?',
    options: [
      'Quan điểm lịch sử - cụ thể',
      'Thuật ngụy biện',
      'Tư duy trừu tượng hóa khoa học',
      'Bệnh hữu khuynh bảo thủ',
    ],
    correctIndex: 1,
    keyword: 'Cố ý đánh tráo mối liên hệ thứ yếu/ngẫu nhiên thành chủ yếu/bản chất = Thuật ngụy biện',
    explanation:
      'Thuật ngụy biện lợi dụng tính đa dạng, linh hoạt của các mối liên hệ để cố ý tráo đổi vị trí giữa cái không cơ bản với cái cơ bản, biến sai thành đúng nhằm đánh lừa nhận thức.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-70',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Quan điểm lịch sử - cụ thể',
    question:
      'Một chính sách kích cầu kinh tế phát huy hiệu quả rất tốt trong giai đoạn suy thoái giảm phát, nhưng nếu đem áp dụng y nguyên vào giai đoạn nền kinh tế đang lạm phát phi mã sẽ gây hậu quả nghiêm trọng. Bài học này minh chứng trực tiếp cho yêu cầu của nguyên tắc phương pháp luận nào?',
    options: [
      'Quan điểm lịch sử - cụ thể',
      'Chủ nghĩa hoài nghi bất khả tri',
      'Phương pháp siêu hình tĩnh tại',
      'Thuyết định mệnh duy tâm khách quan',
    ],
    correctIndex: 0,
    keyword: 'Đặt sự vật/chính sách vào đúng không gian, thời gian, bối cảnh xác định = Quan điểm lịch sử - cụ thể',
    explanation:
      'Quan điểm lịch sử - cụ thể đòi hỏi khi nhận thức và vận dụng bất kỳ giải pháp nào cũng phải gắn chặt với điều kiện không gian, thời gian và hoàn cảnh lịch sử cụ thể đang vận động ("mọi thứ đều phụ thuộc vào điều kiện, địa điểm và thời gian").',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-71',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Truyện ngụ ngôn Thầy bói xem voi',
    question:
      'Câu chuyện dân gian "Thầy bói xem voi" phê phán trực tiếp căn bệnh sai lầm nào đối lập với Quan điểm toàn diện?',
    options: [
      'Bệnh phiến diện, một chiều, tuyệt đối hóa nhận thức bộ phận thành bản chất toàn thể',
      'Chủ nghĩa chiết trung cào bằng mọi mặt',
      'Bệnh hữu khuynh rụt rè không dám kết luận',
      'Thuyết duy lý kinh viện xa rời giác quan',
    ],
    correctIndex: 0,
    keyword: '"Thầy bói xem voi" = Bệnh phiến diện, một chiều (vi phạm Quan điểm toàn diện)',
    explanation:
      'Mỗi ông thầy bói chỉ sờ vào một bộ phận riêng lẻ của con voi (vòi, ngà, tai, chân, đuôi) rồi vội quy chụp đó là toàn bộ bản chất con voi — điển hình cho lối nhìn phiến diện, cục bộ, siêu hình.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-72',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Khái niệm Phát triển trong phép biện chứng duy vật',
    question:
      'Phạm trù "Phát triển" trong phép biện chứng duy vật được định nghĩa chuẩn xác là gì?',
    options: [
      'Mọi sự dịch chuyển vị trí của vật thể trong không gian ba chiều',
      'Quá trình vận động từ thấp đến cao, từ kém hoàn thiện đến hoàn thiện hơn, từ chất cũ đến chất mới ở trình độ cao hơn',
      'Sự tăng lên hoặc giảm đi đơn thuần về số lượng, kích thước mà không có bất kỳ biến đổi nào về chất',
      'Sự vận động tuần hoàn khép kín lặp lại nguyên xi điểm xuất phát ban đầu',
    ],
    correctIndex: 1,
    keyword: 'Phát triển = vận động ĐI LÊN từ thấp đến cao, ra đời chất mới tiến bộ hơn',
    explanation:
      'Phép biện chứng duy vật phân biệt rõ "vận động" (mọi biến đổi nói chung) với "phát triển" (chỉ khái quát xu hướng vận động tiến lên, đổi mới về chất ở trình độ cao hơn).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-73',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'So sánh Vận động và Phát triển',
    question:
      'Khẳng định nào dưới đây diễn đạt ĐÚNG mối quan hệ giữa phạm trù "Vận động" và phạm trù "Phát triển"?',
    options: [
      'Mọi sự vận động đều là sự phát triển',
      'Phát triển là một trường hợp đặc biệt của vận động (khuynh hướng vận động đi lên); mọi sự phát triển đều là vận động nhưng không phải mọi sự vận động đều là phát triển',
      'Phát triển có ngoại diên rộng hơn vận động và bao chứa toàn bộ vận động',
      'Vận động chỉ diễn ra trong tự nhiên, còn phát triển chỉ diễn ra trong xã hội loài người',
    ],
    correctIndex: 1,
    keyword: 'Phát triển ⊂ Vận động (phát triển chỉ là nhánh vận động đi lên)',
    explanation:
      'Vận động bao gồm cả biến đổi đi lên (tiến hóa, phát triển), biến đổi đi xuống (thoái hóa, suy tàn) và vận động tuần hoàn. Do đó phát triển là khuynh hướng chủ đạo đi lên nằm trong vận động.',
    trapWarning:
      'Gặp câu nhận định "Mọi sự vận động đều là sự phát triển" thì chắc chắn là SAI!',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-74',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Nguồn gốc của sự phát triển',
    question:
      'Theo quan điểm biện chứng duy vật, nguồn gốc thực sự quy định tính khách quan của mọi quá trình phát triển nằm ở đâu?',
    options: [
      'Cú hích đầu tiên từ bên ngoài của Thượng đế',
      'Sự thống nhất và đấu tranh giải quyết các mâu thuẫn vốn có ngay bên trong bản thân sự vật, hiện tượng',
      'Mong muốn cải tiến chủ quan của nhà quản lý áp đặt từ bên ngoài vào sự vật',
      'Sự lắp ghép cơ học các vật thể không liên quan lại với nhau',
    ],
    correctIndex: 1,
    keyword: 'Nguồn gốc phát triển = giải quyết mâu thuẫn nội tại bên trong sự vật (tự thân phát triển)',
    explanation:
      'Đối lập với quan điểm siêu hình và duy tâm tìm nguồn gốc phát triển ở lực lượng bên ngoài, phép biện chứng duy vật khẳng định phát triển là quá trình "tự thân" do giải quyết mâu thuẫn giữa các mặt đối lập ngay bên trong sự vật.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-75',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Bốn tính chất của sự phát triển',
    question:
      'Sự phát triển theo phép biện chứng duy vật bao gồm đầy đủ bốn tính chất cơ bản nào?',
    options: [
      'Tính khách quan, tính phổ biến, tính kế thừa và tính đa dạng, phong phú',
      'Tính chủ quan, tính ngẫu nhiên, tính đoạn tuyệt sạch trơn và tính thẳng tắp',
      'Tính bất biến, tính tuần hoàn khép kín, tính đồng nhất và tính siêu hình',
      'Tính khách quan, tính cá biệt thuần túy, tính phi lịch sử và tính tuyến tính',
    ],
    correctIndex: 0,
    keyword: '4 tính chất Sự phát triển: Khách quan – Phổ biến – Kế thừa – Đa dạng, phong phú',
    explanation:
      'Giáo trình Bộ GD&ĐT (2021) hệ thống hóa 4 tính chất cơ bản của sự phát triển: Tính khách quan, Tính phổ biến, Tính kế thừa và Tính đa dạng, phong phú.',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-76',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Tính kế thừa của sự phát triển',
    question:
      'Tính kế thừa biện chứng trong quá trình phát triển của sự vật, hiện tượng được hiểu như thế nào là ĐÚNG?',
    options: [
      'Sự vật mới ra đời giữ lại nguyên xi 100% mọi yếu tố của sự vật cũ không bỏ đi thứ gì',
      'Sự vật mới ra đời xóa bỏ sạch trơn toàn bộ quá khứ, bắt đầu lại từ con số không tuyệt đối',
      'Sự vật mới ra đời từ lòng sự vật cũ: lọc bỏ những yếu tố tiêu cực, lỗi thời và giữ lại, cải tạo có chọn lọc những hạt nhân tích cực còn thích hợp của cái cũ',
      'Sự vật mới quay trở lại lặp y hệt trạng thái cũ không có gì đổi mới về chất',
    ],
    correctIndex: 2,
    keyword: 'Kế thừa biện chứng = có chọn lọc, phê phán, cải biến yếu tố tích cực (không bê nguyên xi, không xóa sạch trơn)',
    explanation:
      'Cái mới không thể xuất hiện từ hư không mà nảy sinh hợp quy luật từ cái cũ: vừa đoạn tuyệt với mặt lạc hậu cản trở, vừa bảo lưu và nâng cấp những giá trị hợp lý của cái cũ trong cấu trúc mới cao hơn.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-77',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Con đường quanh co của sự phát triển',
    question:
      'Nhận định nào dưới đây phản ánh đúng đắn con đường diễn tiến thực tế của sự phát triển theo phép biện chứng duy vật?',
    options: [
      'Phát triển luôn luôn là một đường thẳng tắp đi lên êm ả, không bao giờ có thất bại hay bước lùi nào',
      'Phát triển là quá trình tiến lên theo đường xoáy ốc quanh co, phức tạp, có thể trải qua những bước quanh co, thậm chí thụt lùi tạm thời cục bộ nhưng khuynh hướng tất yếu chung vẫn là đi lên',
      'Phát triển là vòng tròn khép kín quay mãi một chỗ không phân biệt được cao thấp',
      'Phát triển hoàn toàn ngẫu nhiên hỗn loạn không tuân theo bất kỳ quy luật nào',
    ],
    correctIndex: 1,
    keyword: 'Con đường phát triển: Quanh co, phức tạp, đường xoáy ốc, có thể lùi tạm thời nhưng xu hướng chung là đi lên',
    explanation:
      'Hiểu rõ tính quanh co, phức tạp của sự phát triển giúp con người giữ vững bản lĩnh kiên trì, lạc quan khoa học khi gặp khủng hoảng hay thất bại tạm thời trong cải cách kinh tế và khởi nghiệp.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-78',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Quan điểm phát triển và chống định kiến',
    question:
      'Trong công tác quản trị nhân sự, một giám đốc luôn giữ định kiến khắt khe với một nhân viên trẻ chỉ vì sai sót nhỏ từ hai năm trước, phủ nhận toàn bộ sự nỗ lực học hỏi và tiến bộ vượt bậc hiện nay của nhân viên đó. Vị giám đốc này đã vi phạm trực tiếp nguyên tắc nào?',
    options: [
      'Quan điểm phát triển',
      'Thuyết bất khả tri của Hume',
      'Nhị nguyên luận của Descartes',
      'Chủ nghĩa duy cảm trực quan',
    ],
    correctIndex: 0,
    keyword: 'Bảo thủ, định kiến, nhìn người bất biến tĩnh tại = Vi phạm Quan điểm phát triển',
    explanation:
      'Quan điểm phát triển đòi hỏi phải nhìn nhận con người và sự vật trong quá trình tự đổi mới vươn lên, phát hiện những nhân tố tích cực mới nảy sinh và kiên quyết khắc phục tư tưởng bảo thủ, thành kiến, định kiến cố chấp.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-79',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Thái độ đối với cái mới theo Quan điểm phát triển',
    question:
      'Khi một mô hình công nghệ mới hợp quy luật vừa xuất hiện nhưng còn non yếu và chưa hoàn thiện ngay lập tức, người quán triệt Quan điểm phát triển cần có thái độ như thế nào?',
    options: [
      'Chế giễu, vùi dập ngay vì quy mô hiện tại của nó còn nhỏ hơn mô hình truyền thống cũ',
      'Thờ ơ đứng ngoài quan sát, chờ khi nào cả xã hội làm xong xuôi hết mới làm theo',
      'Nhạy bén phát hiện tính tất yếu tiến bộ của cái mới, trân trọng ủng hộ và chủ động tạo điều kiện nuôi dưỡng để cái mới chiến thắng cái cũ lỗi thời',
      'Bắt ép bỏ sạch toàn bộ hệ thống hiện hành ngay trong một ngày bất chấp rủi ro sụp đổ',
    ],
    correctIndex: 2,
    keyword: 'Thái độ với cái mới: Nhạy bén phát hiện + Ủng hộ, tạo điều kiện cho cái mới hợp quy luật thắng lợi',
    explanation:
      'Ban đầu cái mới thường còn nhỏ bé, non yếu so với cái cũ đang giữ ưu thế tạm thời, nhưng vì cái mới đại diện cho xu thế phát triển tất yếu nên nó có sức sống mãnh liệt; phương pháp luận biện chứng đòi hỏi phải chủ động bảo vệ và bồi đắp cho cái mới.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-80',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Quan niệm siêu hình vs biện chứng về sự phát triển',
    question:
      'Sự đối lập căn bản giữa quan niệm siêu hình và quan niệm biện chứng về sự phát triển nằm ở điểm cốt lõi nào?',
    options: [
      'Quan niệm siêu hình coi phát triển chỉ là tăng giảm thuần túy về lượng, lặp lại chất cũ và nguồn gốc ở bên ngoài; còn quan niệm biện chứng coi phát triển là sự biến đổi về chất đi lên do giải quyết mâu thuẫn bên trong',
      'Quan niệm siêu hình đề cao bước nhảy vọt về chất, còn quan niệm biện chứng phủ nhận bước nhảy về chất',
      'Quan niệm siêu hình thừa nhận mâu thuẫn nội tại, còn quan niệm biện chứng phủ nhận mâu thuẫn',
      'Quan niệm siêu hình chỉ áp dụng cho xã hội, còn quan niệm biện chứng chỉ áp dụng cho cơ học',
    ],
    correctIndex: 0,
    keyword: 'Siêu hình = tăng giảm lượng đơn thuần, nguồn gốc bên ngoài • Biện chứng = đổi chất đi lên, mâu thuẫn bên trong',
    explanation:
      'V.I. Lênin đã chỉ ra hai quan niệm cơ bản đối lập về sự phát triển: một quan niệm (siêu hình) chết cứng, nghèo nàn quy phát triển về tăng/giảm, lặp lại; còn quan niệm kia (biện chứng) sinh động tìm thấy nguồn gốc tự vận động ở sự thống nhất và đấu tranh của các mặt đối lập.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-81',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Tính chất của không gian và thời gian',
    question:
      'Thuyết tương đối của A. Einstein chứng minh rằng không gian và thời gian biến đổi phụ thuộc vào tốc độ chuyển động và khối lượng trường hấp dẫn của vật chất. Thành tựu vật lý hiện đại này khẳng định luận điểm triết học nào?',
    options: [
      'Không gian và thời gian chỉ là cảm giác chủ quan tương đối của người quan sát',
      'Không gian và thời gian là những hình thức tồn tại khách quan gắn bó hữu cơ không thể tách rời với vật chất đang vận động',
      'Không gian và thời gian là cái hộp rỗng tuyệt đối bất biến tồn tại độc lập bên ngoài vật chất như Newton quan niệm',
      'Vật chất đã hoàn toàn biến mất, chỉ còn lại phương trình toán học thuần túy',
    ],
    correctIndex: 1,
    keyword: 'Thuyết tương đối Einstein chứng minh Không gian – Thời gian gắn liền hữu cơ với Vật chất vận động',
    explanation:
      'Thuyết tương đối bác bỏ quan điểm siêu hình của cơ học cổ điển về "không gian rỗng, thời gian thuần túy tách rời vật chất", đồng thời xác nhận rực rỡ quan điểm duy vật biện chứng: không gian, thời gian là hình thức tồn tại khách quan của vật chất vận động.',
    difficulty: 'nang-cao',
  },
  {
    id: 'c2a-82',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-03',
    topic: 'Số chiều của Không gian và Thời gian',
    question:
      'Xét trong quy mô thế giới vĩ mô thông thường mà con người sinh sống, tính chất số chiều của không gian và thời gian được xác định như thế nào?',
    options: [
      'Không gian có một chiều, thời gian có ba chiều',
      'Không gian có ba chiều (dài, rộng, cao), thời gian có một chiều không thuận nghịch (từ quá khứ qua hiện tại tới tương lai)',
      'Cả không gian và thời gian đều có ba chiều thuận nghịch đi ngược lại được tùy ý',
      'Không gian không có chiều nào, còn thời gian là vòng tròn lặp lại quá khứ',
    ],
    correctIndex: 1,
    keyword: 'Không gian 3 chiều (quảng tính) • Thời gian 1 chiều quá khứ → hiện tại → tương lai (trường tính)',
    explanation:
      'Không gian biểu thị quảng tính (kết cấu, vị trí, độ dài - rộng - cao 3 chiều), còn thời gian biểu thị trường tính (độ lâu mau, trình tự kế tiếp một chiều không đảo ngược từ quá khứ → hiện tại → tương lai).',
    difficulty: 'co-ban',
  },
  {
    id: 'c2a-83',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-04',
    topic: 'Tình cảm và Ý chí trong kết cấu ý thức',
    question:
      'V.I. Lênin từng viết: "Không có tình cảm của con người thì xưa nay không có và không thể có sự tìm tòi chân lý của con người". Luận điểm này nhấn mạnh vai trò gì trong kết cấu của ý thức?',
    options: [
      'Tình cảm có thể thay thế hoàn toàn tri thức khoa học và thực tiễn khách quan',
      'Tình cảm lành mạnh khi hòa quyện với tri thức khoa học sẽ trở thành động lực tinh thần to lớn thúc đẩy hoạt động nhận thức và thực tiễn',
      'Chân lý chỉ là sản phẩm của cảm xúc chủ quan nhất thời không mang tính khách quan',
      'Con người chỉ cần hành động theo cảm tính bản năng mà không cần lý trí',
    ],
    correctIndex: 1,
    keyword: 'Tri thức là cốt lõi, còn Tình cảm & Ý chí là động lực tinh thần to lớn thúc đẩy tìm tòi chân lý',
    explanation:
      'Trong kết cấu ý thức, tri thức là cốt lõi soi đường, nhưng nếu thiếu tình cảm say mê, niềm tin và ý chí kiên cường vượt khó thì tri thức không thể chuyển hóa thành hành động cách mạng tìm kiếm chân lý và cải tạo thực tiễn.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-84',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Vận dụng tổng hợp Nguyên tắc khách quan và Quan điểm toàn diện',
    question:
      'Trong đường lối Đổi mới từ năm 1986, Đảng Cộng sản Việt Nam chủ trương: "Nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật" đồng thời gắn tăng trưởng kinh tế với tiến bộ, công bằng xã hội và bảo vệ môi trường. Chủ trương này thể hiện sự vận dụng thống nhất các nguyên tắc triết học nào?',
    options: [
      'Nguyên tắc tôn trọng tính khách quan và Quan điểm toàn diện, phát triển',
      'Chủ nghĩa duy tâm chủ quan và phương pháp siêu hình',
      'Chủ nghĩa chiết trung bình quân và thuyết bất khả tri',
      'Bệnh tả khuynh nóng vội và chủ nghĩa kinh nghiệm thuần túy',
    ],
    correctIndex: 0,
    keyword: '"Nhìn thẳng vào sự thật" = Tôn trọng khách quan • Gắn kinh tế - xã hội - môi trường = Toàn diện & Phát triển',
    explanation:
      '"Nhìn thẳng vào sự thật" chính là xuất phát từ hiện thực khách quan, khắc phục bệnh chủ quan duy ý chí; còn kết hợp hài hòa kinh tế (trọng tâm) với xã hội và môi trường chính là vận dụng chuẩn mực quan điểm toàn diện và quan điểm phát triển bền vững.',
    difficulty: 'van-dung',
  },
  {
    id: 'c2a-85',
    kind: 'mcq',
    chapter: 'chuong-2a',
    lessonId: 'lesson-05',
    topic: 'Phân kỳ trong Quan điểm phát triển',
    question:
      'Theo Quan điểm phát triển kết hợp Quan điểm lịch sử - cụ thể, vì sao khi nghiên cứu một quá trình phát triển lâu dài (như chiến lược phát triển doanh nghiệp 10 năm), ta phải chia quá trình đó thành các giai đoạn (phân kỳ) khác nhau?',
    options: [
      'Để cắt đứt hoàn toàn mối liên hệ giữa quá khứ, hiện tại và tương lai của doanh nghiệp',
      'Vì ở mỗi giai đoạn phát triển cụ thể, đặc điểm chất lượng, mâu thuẫn chủ yếu và nhiệm vụ trọng tâm có sự biến đổi khác nhau nên cần giải pháp tác động phù hợp từng chặng',
      'Vì sự phát triển thực chất chỉ là sự lắp ghép rời rạc các đoạn thẳng không liên quan',
      'Để áp dụng duy nhất một công thức quản trị cố định bất biến cho mọi chặng đường',
    ],
    correctIndex: 1,
    keyword: 'Phân kỳ giai đoạn phát triển = nhận diện đúng biến đổi đặc thù & mâu thuẫn chủ yếu ở từng chặng',
    explanation:
      'Quán triệt quan điểm phát triển đòi hỏi phải phân chia quá trình phát triển thành các giai đoạn nối tiếp kế thừa nhau, qua đó nắm bắt đúng đặc trưng và nhiệm vụ trọng tâm của từng giai đoạn để đề ra đối sách sát thực, tránh rập khuôn máy móc.',
    difficulty: 'nang-cao',
  },
];
