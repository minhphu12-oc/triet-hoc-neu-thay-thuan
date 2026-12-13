import type { QuizQuestion } from '../types/study';

export const MCQ_CHAPTER_1: QuizQuestion[] = [
  // ============================================================================
  // LESSON 01 (c1-01 -> c1-35): TRIẾT HỌC, THẾ GIỚI QUAN, VẤN ĐỀ CƠ BẢN & PHƯƠNG PHÁP
  // ============================================================================
  {
    id: 'c1-01',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Triết học ra đời vào khoảng thời gian nào và tại những khu vực nào trong lịch sử nhân loại?',
    options: [
      'Ngay từ khi loài người xuất hiện trong xã hội công xã nguyên thủy ở khắp các châu lục',
      'Khoảng từ thế kỷ VIII đến thế kỷ VI trước Công nguyên tại các trung tâm văn minh lớn thời cổ đại ở cả phương Đông và phương Tây',
      'Khoảng thế kỷ V trước Công nguyên chỉ riêng tại Hy Lạp và La Mã cổ đại phương Tây',
      'Khoảng thế kỷ XV - XVII ở Tây Âu gắn liền với sự ra đời của khoa học tự nhiên thực nghiệm'
    ],
    correctIndex: 1,
    keyword: 'Ra đời TK VIII - VI TCN = cả Đông lẫn Tây',
    explanation:
      'Theo Giáo trình Triết học Mác - Lênin (Bộ GD&ĐT 2021), triết học ra đời gần như đồng thời vào khoảng từ thế kỷ VIII đến thế kỷ VI TCN tại các trung tâm văn minh lớn của nhân loại thời cổ đại ở cả phương Đông (Ấn Độ, Trung Quốc) và phương Tây (Hy Lạp). Các phương án khác sai vì thời nguyên thủy chưa đủ điều kiện nhận thức - xã hội, và triết học không phải độc quyền của riêng phương Tây.',
    trapWarning:
      'Đề thi NEU rất hay bẫy "triết học chỉ ra đời ở Hy Lạp cổ đại còn phương Đông cổ đại chỉ có tôn giáo và đạo đức" — đây là quan điểm "châu Âu trung tâm" sai lầm.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-02',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Trong truyền thống văn hóa và tư tưởng Trung Quốc cổ đại, thuật ngữ "Triết" (哲) mang ý nghĩa gốc là gì?',
    options: [
      'Sự mặc khải thần bí của Thượng đế truyền xuống cho các bậc thánh nhân',
      'Sự gom góp các kinh nghiệm sản xuất nông nghiệp rời rạc trong dân gian',
      'Sự truy tìm bản chất của đối tượng nhận thức, biểu hiện cao của trí tuệ và sự hiểu biết sâu sắc về thế giới thiên - địa - nhân',
      'Nghệ thuật hùng biện và tranh cãi để giành chiến thắng trên nghị trường chính trị'
    ],
    correctIndex: 2,
    keyword: 'Trung Quốc: Triết = Trí (truy tìm bản chất, hiểu sâu sắc)',
    explanation:
      'Ở Trung Quốc cổ đại, chữ "Triết" (哲) có nghĩa là trí (trí tuệ), bao hàm sự truy tìm bản chất của đối tượng nhận thức, là biểu hiện cao của trí tuệ, sự hiểu biết sâu sắc của con người về toàn bộ thế giới (thiên - địa - nhân) và định hướng nhân sinh quan. Nó không phải là phép hùng biện thuần túy hay mặc khải thần bí.',
    trapWarning:
      'Cẩn thận phân biệt 3 từ khóa gốc: Trung Quốc = "Trí / truy tìm bản chất"; Ấn Độ (Darshana) = "Chiêm ngưỡng dựa trên lý trí"; Hy Lạp (Philosophia) = "Yêu mến sự thông thái".',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-03',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Ở Ấn Độ cổ đại, thuật ngữ "Darshana" dùng để chỉ triết học có nghĩa gốc là gì?',
    options: [
      'Chiêm ngưỡng, hàm ý là tri thức dựa trên lý trí, là con đường suy ngẫm để dẫn dắt con người đến với lẽ phải',
      'Yêu mến sự thông thái và khát vọng vươn tới chân lý khách quan bằng thực nghiệm cơ học',
      'Sự sùng bái mù quáng các lực lượng siêu nhiên thông qua nghi lễ hiến tế',
      'Khoa học thống kê các hiện tượng tự nhiên phục vụ tính lịch pháp và thiên văn'
    ],
    correctIndex: 0,
    keyword: 'Ấn Độ: Darshana = Chiêm ngưỡng (con đường suy ngẫm bằng lý trí)',
    explanation:
      'Thuật ngữ "Darshana" trong triết học Ấn Độ cổ đại có nghĩa gốc là "chiêm ngưỡng", nhưng không phải nhìn ngắm cảm tính bề ngoài hay mê tín mù quáng, mà hàm ý là tri thức dựa trên lý trí, là con đường suy ngẫm để dẫn dắt con người đến với lẽ phải, thấu đạt chân lý.',
    trapWarning:
      'Thấy chữ "chiêm ngưỡng" đừng vội loại vì tưởng là trực quan cảm tính — trong triết học Ấn Độ, "chiêm ngưỡng" (Darshana) gắn liền với tri thức dựa trên lý trí và suy ngẫm.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-04',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Theo nguyên nghĩa tiếng Hy Lạp cổ đại, thuật ngữ "Philosophia" (triết học) được hiểu như thế nào?',
    options: [
      'Môn học cung cấp kỹ năng cai trị nhà nước và soạn thảo pháp luật thành văn',
      'Hệ thống tín điều thiêng liêng bất biến dùng để giải thích ý chí của các vị thần trên đỉnh Olympus',
      'Tổng số mọi tri thức kỹ thuật thủ công nghiệp và thương mại hàng hải Địa Trung Hải',
      'Yêu mến sự thông thái, vừa mang nghĩa giải thích vũ trụ, vừa định hướng nhận thức - hành vi và khát vọng tìm kiếm chân lý'
    ],
    correctIndex: 3,
    keyword: 'Hy Lạp: Philosophia = Yêu mến sự thông thái',
    explanation:
      'Từ "Philosophia" xuất hiện ở Hy Lạp cổ đại với nghĩa gốc là "yêu mến sự thông thái". Với người Hy Lạp cổ đại, philosophia vừa mang nghĩa là giải thích vũ trụ, định hướng nhận thức và hành vi, vừa nhấn mạnh đến khát vọng tìm kiếm chân lý của con người.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-05',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Theo quan điểm của Triết học Mác - Lênin, định nghĩa nào dưới đây về triết học là chính xác và đầy đủ nhất?',
    options: [
      'Triết học là khoa học của mọi khoa học, đứng trên và bao trùm toàn bộ các ngành khoa học cụ thể',
      'Triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó, là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy',
      'Triết học là tổng hợp toàn bộ những kinh nghiệm sống, phong tục tập quán và niềm tin tôn giáo của cộng đồng người trong lịch sử',
      'Triết học là hệ thống tri thức nghiên cứu các quy luật đặc thù của từng lĩnh vực vật lý, sinh học, kinh tế và tâm lý con người'
    ],
    correctIndex: 1,
    keyword: 'Định nghĩa Triết học = Lý luận CHUNG NHẤT + Quy luật CHUNG NHẤT (TN - XH - TD)',
    explanation:
      'Triết học Mác - Lênin định nghĩa: Triết học là hệ thống quan điểm lý luận chung nhất về thế giới và vị trí con người trong thế giới đó, là khoa học về những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy. Triết học khác các khoa học cụ thể ở tính "chung nhất" và khác thế giới quan thông thường ở tính "hệ thống lý luận".',
    trapWarning:
      'Tuyệt đối tránh đáp án có cụm "khoa học của mọi khoa học" hoặc "nghiên cứu các quy luật cụ thể/đặc thù" — Triết học Mác - Lênin chỉ nghiên cứu quy luật CHUNG NHẤT của cả 3 lĩnh vực: tự nhiên, xã hội, tư duy.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-06',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Triết học chỉ có thể ra đời khi nguồn gốc nhận thức đạt tới trình độ nào sau đây?',
    options: [
      'Khi con người mới biết chế tạo công cụ đá thô sơ và ghi nhớ các biểu tượng cảm tính trực tiếp',
      'Khi tư duy huyền thoại phát triển tới đỉnh cao và chi phối tuyệt đối mọi hoạt động tinh thần của thị tộc',
      'Khi nhân loại hoàn thành cuộc cách mạng công nghiệp cơ khí hóa và xây dựng các phòng thí nghiệm hiện đại',
      'Khi kho tàng tri thức riêng lẻ đã tích lũy đến mức nhất định và năng lực tư duy trừu tượng phát triển đủ để khái quát thành các quan điểm, học thuyết lý luận chung'
    ],
    correctIndex: 3,
    keyword: 'Nguồn gốc nhận thức = Tri thức tích lũy + Tư duy trừu tượng khái quát hóa',
    explanation:
      'Trước khi triết học xuất hiện, thế giới quan thần thoại chi phối hoạt động nhận thức. Triết học chỉ ra đời khi con người tích lũy được vốn hiểu biết nhất định và tư duy con người đạt đến trình độ tư duy trừu tượng, có năng lực rút ra cái chung từ muôn vàn sự vật riêng lẻ để xây dựng hệ thống khái niệm, phạm trù, lý luận.',
    trapWarning:
      'Đừng nhầm nguồn gốc nhận thức của triết học với sự ra đời của khoa học thực nghiệm cận đại (TK XV-XVII); triết học ra đời từ cổ đại khi tư duy trừu tượng đủ sức vượt qua tư duy huyền thoại.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-07',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Nguồn gốc xã hội trực tiếp quy định sự ra đời của triết học trong lịch sử là gì?',
    options: [
      'Sự phát triển của sản xuất dẫn đến phân công lao động xã hội làm tách rời lao động trí óc với lao động chân tay, gắn liền với chế độ tư hữu và phân chia giai cấp',
      'Sự bình đẳng tuyệt đối về tài sản và sự hợp tác tự nguyện trong chế độ cộng sản nguyên thủy',
      'Sự giao lưu thương mại xuyên đại dương giữa chủ nghĩa tư bản châu Âu và các thuộc địa phương Đông',
      'Sự ra đời của hệ thống trường đại học công lập và công nghệ in ấn hàng loạt ở thời kỳ Phục hưng'
    ],
    correctIndex: 0,
    keyword: 'Nguồn gốc xã hội = Tách LĐ trí óc & chân tay + Xã hội có giai cấp',
    explanation:
      'Triết học không ra đời trong xã hội công xã nguyên thủy. Chỉ khi sản xuất phát triển tới mức xuất hiện chế độ tư hữu, xã hội phân chia thành giai cấp, nhà nước ra đời và lao động trí óc tách khỏi lao động chân tay (hình thành tầng lớp trí thức chuyên nghiên cứu, khái quát lý luận) thì triết học mới xuất hiện.',
    trapWarning:
      'Mẹo loại nhanh: hễ phương án nói triết học xuất hiện trong "xã hội chưa có giai cấp / công xã nguyên thủy" là SAI ngay từ gốc.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-08',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khái niệm và nguồn gốc triết học',
    question: 'Vì sao mọi hệ thống triết học trong xã hội có giai cấp đều mang tính giai cấp (tính đảng)?',
    options: [
      'Vì mọi nhà triết học đều bắt buộc phải giữ chức vụ quan chức trong bộ máy nhà nước đương thời',
      'Vì triết học chỉ nghiên cứu các cuộc đấu tranh chính trị chứ không bàn về giới tự nhiên',
      'Vì triết học ra đời trong xã hội có giai cấp nên dù trực tiếp hay gián tiếp cũng phản ánh, luận chứng và bảo vệ lợi ích của những giai cấp, lực lượng xã hội nhất định',
      'Vì nhà nước dùng pháp luật cấm đoán tất cả các cuộc tranh luận học thuật thuần túy'
    ],
    correctIndex: 2,
    keyword: 'Ra đời trong XH có giai cấp => Không có triết học "phi giai cấp"',
    explanation:
      'Do ra đời và tồn tại trong xã hội có phân chia giai cấp, bất kỳ học thuyết triết học nào (dù nhà triết học có tự nhận hay không) cũng đều xuất phát từ một lăng kính xã hội nhất định, phục vụ cho lợi ích của một giai cấp, lực lượng xã hội nhất định và thuộc về một trong hai khuynh hướng cơ bản: duy vật hoặc duy tâm (tính đảng trong triết học).',
    trapWarning:
      'Bẫy hay gặp: "Triết học tự nhiên là triết học trung lập, đứng ngoài và vượt lên trên mọi giai cấp" — thực tế không tồn tại thứ triết học phi giai cấp trong xã hội có giai cấp.',
    difficulty: 'nang-cao'
  },
  {
    id: 'c1-09',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Đối tượng của triết học trong lịch sử',
    question: 'Ở thời kỳ Hy Lạp cổ đại, đối tượng nghiên cứu của triết học có đặc điểm nổi bật nào?',
    options: [
      'Chỉ tập trung chứng minh sự tồn tại của Chúa trời và giải thích Kinh Thánh',
      'Triết học tự nhiên bao gồm trong nó tất cả những tri thức khoa học mà con người có được lúc bấy giờ, chưa có sự phân ngành độc lập của các khoa học cụ thể',
      'Hoàn toàn tách khỏi khoa học tự nhiên để chỉ chuyên sâu nghiên cứu logic hình thức và ngôn ngữ học',
      'Xác định rõ đối tượng riêng là các quy luật chung nhất của tự nhiên, xã hội và tư duy trên lập trường duy vật lịch sử'
    ],
    correctIndex: 1,
    keyword: 'Hy Lạp cổ đại = Triết học tự nhiên (ôm trọn mọi tri thức khoa học sơ khai)',
    explanation:
      'Thời Hy Lạp cổ đại, nền sản xuất và khoa học mới ở giai đoạn sơ khai nên chưa có sự phân chia thành các môn khoa học chuyên ngành độc lập. Triết học (đặc biệt là triết học tự nhiên) bao gồm trong nó hầu hết mọi tri thức về toán học, thiên văn, vật lý, sinh học, chính trị, đạo đức... Từ đó nảy sinh quan niệm coi triết học là "khoa học của các khoa học".',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-10',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Đối tượng của triết học trong lịch sử',
    question: 'Trong thời kỳ Trung cổ ở Tây Âu, nền triết học thống trị bị biến thành công cụ phục vụ cho lĩnh vực nào và mang tên gọi là gì?',
    options: [
      'Trở thành tôi tớ của thần học Ki-tô giáo dưới hình thức nền triết học kinh viện',
      'Trở thành cơ sở phương pháp luận cho cơ học thực nghiệm dưới hình thức triết học tự nhiên',
      'Trở thành vũ khí tư tưởng của giai cấp tư sản công thương dưới hình thức triết học Khai sáng',
      'Trở thành lý luận giải phóng nông nô dưới hình thức chủ nghĩa xã hội không tưởng'
    ],
    correctIndex: 0,
    keyword: 'Trung cổ Tây Âu = Triết học kinh viện (nô lệ của thần học)',
    explanation:
      'Suốt đêm trường Trung cổ ở Tây Âu, quyền lực của Giáo hội Thiên Chúa bao trùm đời sống tinh thần. Nền "triết học tự nhiên" cổ đại bị thay thế bằng nền "triết học kinh viện" — triết học trở thành nô lệ, tôi tớ của thần học, chuyên dùng lý lẽ kinh viện để chứng minh cho tính đúng đắn của các tín điều trong Kinh Thánh.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-11',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Đối tượng của triết học trong lịch sử',
    question: 'Nhà triết học nào được xem là người cuối cùng trước C. Mác còn ôm tham vọng xây dựng một hệ thống triết học vạn năng bao trùm mọi lĩnh vực với tư cách là "khoa học của mọi khoa học"?',
    options: [
      'L. Phoiơbắc (Feuerbach)',
      'R. Đềcác (Descartes)',
      'G.W.Ph. Hêghen (Hegel)',
      'Ph. Bêcơn (Francis Bacon)'
    ],
    correctIndex: 2,
    keyword: 'Đỉnh cao cuối cùng của "khoa học của mọi khoa học" = Hêghen',
    explanation:
      'Mặc dù từ thời Phục hưng - Cận đại các ngành khoa học cụ thể đã lần lượt tách khỏi triết học, G.W.Ph. Hêghen (đại biểu đỉnh cao của triết học cổ điển Đức) vẫn là nhà triết học cuối cùng ôm tham vọng xây dựng một hệ thống triết học duy tâm khách quan vạn năng đứng trên mọi khoa học cụ thể ("khoa học của mọi khoa học"). Sự ra đời của Triết học Mác đã chấm dứt hoàn toàn quan niệm lỗi thời đó.',
    trapWarning:
      'Đề NEU hay hỏi "hệ thống triết học cuối cùng coi triết học là khoa học của mọi khoa học là của ai?" — đáp án chuẩn là Hêghen (không phải Aristote ở cổ đại, càng không phải Mác).',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-12',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Thế giới quan',
    question: 'Khái niệm "thế giới quan" được hiểu đúng nhất là gì?',
    options: [
      'Toàn bộ các định luật vật lý, hóa học và sinh học mô tả cấu trúc vi mô của thế giới vật chất',
      'Những cảm xúc tâm lý tức thời, ngẫu nhiên của cá nhân khi tiếp xúc với môi trường xung quanh',
      'Hệ thống các quy tắc pháp luật và chuẩn mực đạo đức do nhà nước ban hành để quản lý xã hội',
      'Hệ thống tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về thế giới và về vị trí của con người (bao hàm cả cá nhân, xã hội và nhân loại) trong thế giới đó'
    ],
    correctIndex: 3,
    keyword: 'Thế giới quan = Tri thức + Tình cảm + Niềm tin + Lý tưởng về thế giới & vị trí con người',
    explanation:
      'Thế giới quan là khái niệm triết học chỉ hệ thống các tri thức, quan điểm, tình cảm, niềm tin, lý tưởng xác định về thế giới và về vị trí của con người trong thế giới đó. Thế giới quan quy định các nguyên tắc, thái độ, giá trị trong định hướng nhận thức và hoạt động thực tiễn của con người.',
    trapWarning:
      'Thế giới quan không chỉ nói về "thế giới tự nhiên bên ngoài" mà luôn bao hàm cả "vị trí, vai trò của con người trong thế giới đó" (thống nhất thế giới quan và nhân sinh quan).',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-13',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Thế giới quan',
    question: 'Trong cấu trúc của thế giới quan, mối quan hệ giữa "tri thức" và "niềm tin" diễn ra như thế nào?',
    options: [
      'Niềm tin giữ vai trò là cơ sở trực tiếp duy nhất, còn tri thức chỉ là yếu tố phụ trợ có thể bỏ qua',
      'Tri thức là cơ sở trực tiếp hình thành thế giới quan, nhưng tri thức chỉ gia nhập vào thế giới quan khi đã được kiểm nghiệm trong thực tiễn và trở thành niềm tin',
      'Chỉ cần tích lũy thật nhiều tri thức sách vở thì các tri thức đó tự động trở thành thế giới quan bền vững của con người',
      'Tri thức và niềm tin luôn bài trừ nhau vì đã có tri thức khoa học thì con người không còn cần bất kỳ niềm tin nào'
    ],
    correctIndex: 1,
    keyword: 'Tri thức = cơ sở trực tiếp; chỉ thành TGQ khi biến thành NIỀM TIN',
    example:
      'Một sinh viên NEU học thuộc lòng lý thuyết về quy luật cung - cầu và cạnh tranh nhưng chỉ khi tin tưởng sâu sắc và dùng nó định hướng rèn luyện năng lực nghề nghiệp thực tế, tri thức đó mới gia nhập vào thế giới quan của bạn.',
    explanation:
      'Trong thế giới quan có sự hòa quyện giữa tri thức, niềm tin và lý tưởng. Trong đó, tri thức là cơ sở trực tiếp để hình thành thế giới quan, song bản thân tri thức chưa phải là thế giới quan; tri thức chỉ gia nhập thế giới quan khi nó đã được kiểm nghiệm ít nhiều trong thực tiễn và rèn đúc thành niềm tin định hướng cho suy nghĩ và hành động.',
    trapWarning:
      'Bẫy 2 chiều trong đề NEU: nói "mọi tri thức đều là thế giới quan" là SAI; ngược lại nói "niềm tin mới là cơ sở trực tiếp duy nhất của thế giới quan" cũng SAI!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-14',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Thế giới quan',
    question: 'Lịch sử phát triển của tư duy nhân loại đã trải qua ba hình thức cơ bản nào của thế giới quan?',
    options: [
      'Thế giới quan huyền thoại, thế giới quan tôn giáo và thế giới quan triết học',
      'Thế giới quan kinh nghiệm, thế giới quan nghệ thuật và thế giới quan chính trị',
      'Thế giới quan cảm tính, thế giới quan lý tính và thế giới quan siêu hình',
      'Thế giới quan nguyên thủy, thế giới quan phong kiến và thế giới quan hiện đại'
    ],
    correctIndex: 0,
    keyword: '3 hình thức cơ bản của TGQ = Huyền thoại -> Tôn giáo -> Triết học',
    explanation:
      'Theo tiến trình lịch sử nhận thức, ba hình thức cơ bản của thế giới quan là: (1) Thế giới quan huyền thoại (thần thoại - hòa trộn thực và ảo, cảm xúc và lý trí thời nguyên thủy); (2) Thế giới quan tôn giáo (niềm tin vào sức mạnh siêu nhiên cao hơn lý trí); và (3) Thế giới quan triết học (diễn đạt bằng hệ thống khái niệm, phạm trù, quy luật lý tính).',
    trapWarning:
      'Đề thi thường trộn "thế giới quan khoa học cụ thể / kinh nghiệm thông thường" vào danh sách "3 hình thức lịch sử cơ bản" để gây nhiễu — hãy chốt đúng bộ ba: Huyền thoại - Tôn giáo - Triết học.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-15',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Thế giới quan',
    question: 'Nhận định nào dưới đây phản ánh đúng nhất mối quan hệ giữa triết học và thế giới quan?',
    options: [
      'Triết học và thế giới quan là hai khái niệm hoàn toàn đồng nhất về ngoại diên và nội hàm',
      'Triết học chỉ là một bộ phận phụ thuộc, đứng bên ngoài thế giới quan của con người',
      'Triết học là hạt nhân lý luận của thế giới quan, chi phối các thế giới quan khác nhưng không đồng nhất hoàn toàn với toàn bộ thế giới quan',
      'Chỉ có chủ nghĩa duy vật biện chứng mới là thế giới quan, còn các học thuyết duy tâm không phải là thế giới quan'
    ],
    correctIndex: 2,
    keyword: 'Triết học = Hạt nhân lý luận của TGQ (TGQ rộng hơn Triết học)',
    explanation:
      'Triết học là hạt nhân lý luận của thế giới quan vì: (1) bản thân triết học chính là thế giới quan; (2) trong các loại thế giới quan khác (tôn giáo, dân tộc, kinh nghiệm...) triết học bao giờ cũng là thành phần quan trọng, đóng vai trò cốt lõi lý luận; (3) triết học chi phối các thế giới quan khác; (4) thế giới quan triết học quy định các phương pháp tư duy khác. Tuy nhiên, thế giới quan còn chứa tình cảm, niềm tin, kinh nghiệm đời thường, huyền thoại, tôn giáo nên rộng hơn triết học.',
    trapWarning:
      'Cực kỳ hay bẫy câu Đúng/Sai và MCQ: "Mọi triết học đều là thế giới quan, nhưng không phải mọi thế giới quan đều là triết học" — đánh đồng 100% hai khái niệm là sai!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-16',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Theo Ph. Ăngghen, "vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại" là vấn đề nào?',
    options: [
      'Vấn đề bản chất con người, tự do cá nhân và mục đích tối hậu của đời sống đạo đức',
      'Vấn đề phương pháp nhận thức thế giới trong trạng thái cô lập tĩnh tại hay vận động phát triển',
      'Vấn đề nguồn gốc nhà nước, giai cấp và con đường giải phóng người lao động khỏi áp bức',
      'Vấn đề mối quan hệ giữa tư duy và tồn tại (hay giữa ý thức và vật chất)'
    ],
    correctIndex: 3,
    keyword: '1 vấn đề cơ bản duy nhất = Quan hệ giữa Tư duy & Tồn tại (Ý thức & Vật chất)',
    explanation:
      'Trong tác phẩm "Ludwig Feuerbach và sự cáo chung của triết học cổ điển Đức", Ph. Ăngghen chỉ rõ: "Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề quan hệ giữa tư duy với tồn tại" (hay giữa ý thức và vật chất, tinh thần và giới tự nhiên).',
    trapWarning:
      'Chú ý chữ số: Triết học chỉ có MỘT vấn đề cơ bản (gồm HAI mặt), tuyệt đối không có "hai vấn đề cơ bản của triết học"!',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-17',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Vì sao mối quan hệ giữa tư duy và tồn tại (ý thức và vật chất) lại được coi là vấn đề cơ bản của mọi triết học?',
    options: [
      'Vì đây là mối quan hệ bao trùm nhất, việc giải quyết nó là nền tảng, điểm xuất phát để giải quyết mọi vấn đề triết học khác và là tiêu chuẩn xác định lập trường thế giới quan của các triết gia',
      'Vì đây là vấn đề duy nhất mà các ngành khoa học tự nhiên như vật lý học, sinh học hoàn toàn bất lực không thể chạm tới',
      'Vì tất cả các nhà triết học từ cổ đại đến hiện đại đều có chung một câu trả lời thống nhất về mối quan hệ này',
      'Vì ngoài mối quan hệ giữa vật chất và ý thức thì triết học không còn nghiên cứu bất kỳ nội dung nào khác'
    ],
    correctIndex: 0,
    keyword: 'Là vấn đề cơ bản vì = Bao trùm nhất + Điểm xuất phát + Tiêu chuẩn phân định lập trường',
    explanation:
      'Mọi hiện tượng trong thế giới dù đa dạng đến đâu cũng quy về hoặc là hiện tượng vật chất, hoặc là hiện tượng tinh thần. Do đó, bất kỳ trường phái triết học nào cũng phải trực tiếp hoặc gián tiếp trả lời mối quan hệ này trước tiên; cách trả lời sẽ quyết định cách giải quyết các vấn đề khác và phân định rõ nhà triết học đứng trên lập trường duy vật hay duy tâm, khả tri hay bất khả tri.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-18',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Việc giải quyết mặt thứ nhất (mặt bản thể luận) của vấn đề cơ bản của triết học là tiêu chuẩn trực tiếp để phân chia các nhà triết học thành hai khuynh hướng nào?',
    options: [
      'Khả tri luận và bất khả tri luận',
      'Chủ nghĩa kinh nghiệm và chủ nghĩa duy lý',
      'Phương pháp biện chứng và phương pháp siêu hình',
      'Chủ nghĩa duy vật và chủ nghĩa duy tâm'
    ],
    correctIndex: 3,
    keyword: 'Mặt 1 (Bản thể luận: cái nào có trước?) => Duy vật vs Duy tâm',
    explanation:
      'Mặt thứ nhất trả lời câu hỏi: Giữa ý thức và vật chất thì cái nào có trước, cái nào có sau, cái nào quyết định cái nào? Những người cho rằng vật chất, giới tự nhiên là cái có trước và quyết định ý thức thuộc chủ nghĩa duy vật; ngược lại, những người cho rằng ý thức, tinh thần là cái có trước và sản sinh ra giới tự nhiên thuộc chủ nghĩa duy tâm.',
    trapWarning:
      'Rất dễ nhầm 3 cặp phân chia: Mặt 1 -> Duy vật / Duy tâm; Mặt 2 -> Khả tri / Bất khả tri; Phương pháp nhận thức -> Biện chứng / Siêu hình.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-19',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Mặt thứ hai (mặt nhận thức luận) của vấn đề cơ bản của triết học đặt ra câu hỏi cốt lõi nào sau đây?',
    options: [
      'Thế giới vật chất tồn tại trong trạng thái đứng im tuyệt đối hay vận động không ngừng?',
      'Nguồn gốc của đạo đức và nhà nước xuất phát từ khế ước xã hội hay từ ý muốn thần linh?',
      'Con người có khả năng nhận thức được thế giới hay không (tư duy chúng ta có thể phản ánh đúng đắn hiện thực hay không)?',
      'Giữa vật chất và ý thức cái nào là bản nguyên đầu tiên quyết định sự tồn tại của thế giới?'
    ],
    correctIndex: 2,
    keyword: 'Mặt 2 (Nhận thức luận) = Con người có nhận thức được thế giới không?',
    explanation:
      'Ph. Ăngghen diễn đạt mặt thứ hai của vấn đề cơ bản của triết học bằng câu hỏi: "Tư duy của chúng ta có thể nhận thức được thế giới hiện thực không? Chúng ta có thể trong những biểu tượng và khái niệm của chúng ta về thế giới hiện thực, tạo ra một sự phản ánh đúng đắn hiện thực không?", nói gọn là: Con người có khả năng nhận thức được thế giới hay không?',
    trapWarning:
      'Bẫy tinh vi của đề NEU: "Thế giới tồn tại cô lập tĩnh tại hay liên hệ vận động?" là câu hỏi phân biệt Siêu hình với Biện chứng, KHÔNG phải mặt thứ hai của vấn đề cơ bản của triết học!',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-20',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Trong lịch sử phát triển của triết học, chủ nghĩa duy vật đã trải qua ba hình thức cơ bản nào?',
    options: [
      'Chủ nghĩa duy vật tự phát, chủ nghĩa duy vật cổ điển Đức và chủ nghĩa duy vật biện chứng',
      'Chủ nghĩa duy vật chất phác, chủ nghĩa duy vật siêu hình và chủ nghĩa duy vật biện chứng',
      'Chủ nghĩa duy vật chủ quan, chủ nghĩa duy vật khách quan và chủ nghĩa duy vật lịch sử',
      'Chủ nghĩa duy vật thần thoại, chủ nghĩa duy vật kinh viện và chủ nghĩa duy vật thực nghiệm'
    ],
    correctIndex: 1,
    keyword: '3 hình thức CNDV = Chất phác (cổ đại) -> Siêu hình (TK XVII-XVIII) -> Biện chứng (Mác-Lênin)',
    explanation:
      'Cùng với sự phát triển của khoa học và thực tiễn, chủ nghĩa duy vật đã trải qua 3 hình thức cơ bản: (1) Chủ nghĩa duy vật chất phác thời cổ đại; (2) Chủ nghĩa duy vật siêu hình thế kỷ XV - XVIII (đỉnh cao TK XVII - XVIII); (3) Chủ nghĩa duy vật biện chứng do C. Mác và Ph. Ăngghen sáng lập, V.I. Lênin phát triển.',
    trapWarning:
      'Đừng nhầm với 3 hình thức của Phép biện chứng ("tự phát cổ đại - duy tâm cổ điển Đức - duy vật"). Trong chủ nghĩa duy vật KHÔNG có "CNDV chủ quan / CNDV khách quan" (đó là phân loại của chủ nghĩa duy tâm).',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-21',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Nhận định nào đánh giá đúng cả ưu điểm lẫn hạn chế của chủ nghĩa duy vật chất phác thời cổ đại?',
    options: [
      'Lấy bản thân giới tự nhiên để giải thích thế giới mà không viện đến thần linh, nhưng mang tính trực quan, phỏng đoán ngây thơ và đồng nhất vật chất với một hay một số vật thể cụ thể',
      'Dựa trên nền tảng cơ học thực nghiệm chính xác nhưng nhìn thế giới như một cỗ máy tĩnh tại không có sự phát triển',
      'Giải thích đúng đắn cả các quy luật tự nhiên lẫn quy luật phát triển của lịch sử - xã hội nhưng thiếu công cụ toán học',
      'Phủ nhận sự tồn tại khách quan của giới tự nhiên và quy mọi sự vật về phức hợp các cảm giác chủ quan của con người'
    ],
    correctIndex: 0,
    keyword: 'CNDV chất phác = Giải thích tự nhiên từ tự nhiên + Ngây thơ, đồng nhất vật chất với vật thể (nước, lửa, nguyên tử...)',
    example:
      'Talét cho rằng vạn vật sinh ra từ nước, Hêraclít coi bản nguyên là lửa, Đêmôcrít quy về nguyên tử, hay thuyết Ngũ hành (Kim, Mộc, Thủy, Hỏa, Thổ) ở Trung Quốc cổ đại.',
    explanation:
      'Chủ nghĩa duy vật chất phác thời cổ đại về cơ bản là đúng vì đã lấy bản thân giới tự nhiên để giải thích thế giới, không cầu viện thần linh hay đấng sáng tạo. Tuy nhiên, hạn chế của nó là những nhận định mang nặng tính trực quan, cảm tính, phỏng đoán và thường đồng nhất vật chất nói chung với một hoặc một số dạng vật thể hữu hình cụ thể.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-22',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Vì sao chủ nghĩa duy vật Tây Âu thế kỷ XVII - XVIII lại mang nặng tính chất siêu hình, máy móc?',
    options: [
      'Vì các triết gia thời kỳ này chịu sự kiểm duyệt gắt gao của Tòa án dị giáo Trung cổ',
      'Vì khoa học tự nhiên thời kỳ này chưa hề ra đời bất kỳ ngành nghiên cứu thực nghiệm nào',
      'Vì chịu sự tác động mạnh mẽ của cơ học cổ điển đang phát triển rực rỡ nhất lúc bấy giờ nên các triết gia xem toàn bộ thế giới như một cỗ máy khổng lồ tĩnh tại, cô lập',
      'Vì các nhà duy vật thế kỷ XVII - XVIII kế thừa nguyên xi phép biện chứng duy tâm của Hêghen'
    ],
    correctIndex: 2,
    keyword: 'CNDV TK XVII - XVIII máy móc, siêu hình <= Ảnh hưởng Cơ học cổ điển (Newton)',
    explanation:
      'Ở thế kỷ XVII - XVIII, cơ học cổ điển đạt được những thành tựu rực rỡ nhất trong các ngành khoa học tự nhiên, trong khi hóa học, sinh học, địa chất học còn chưa phát triển tương xứng. Do áp dụng máy móc các chuẩn mực cơ học vào triết học, các nhà duy vật thời kỳ này nhìn thế giới như một cỗ máy cơ giới khổng lồ mà mỗi bộ phận ở trạng thái biệt lập và tĩnh tại.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-23',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Hạn chế lớn nhất khiến toàn bộ chủ nghĩa duy vật trước C. Mác bị gọi là "chủ nghĩa duy vật không triệt để" (duy vật nửa vời) là gì?',
    options: [
      'Duy vật khi giải thích các hiện tượng của giới tự nhiên nhưng lại trượt sang quan điểm duy tâm khi giải thích các hiện tượng lịch sử - xã hội',
      'Thừa nhận sự tồn tại của Thượng đế như người sáng tạo ra vật chất ở thời điểm ban đầu trong mọi học thuyết',
      'Phủ nhận khả năng nhận thức thế giới của con người và rơi vào thuyết bất khả tri',
      'Từ chối hoàn toàn việc sử dụng các thành tựu của khoa học tự nhiên để chống lại tôn giáo'
    ],
    correctIndex: 0,
    keyword: 'CNDV trước Mác không triệt để = Duy vật ở TỰ NHIÊN, nhưng Duy tâm ở XÃ HỘI',
    explanation:
      'Ngay cả những nhà duy vật xuất sắc nhất trước C. Mác (như các nhà duy vật Pháp TK XVIII hay L. Phoiơbắc ở Đức) cũng chỉ giữ được lập trường duy vật khi xem xét giới tự nhiên ("duy vật ở tầng dưới"), còn khi bước sang lĩnh vực lịch sử - xã hội lại lấy ý thức, tình yêu, đạo đức, pháp luật hay ý chí vĩ nhân làm động lực quyết định xã hội ("duy tâm ở tầng trên"). Chỉ đến C. Mác với phát kiến Chủ nghĩa duy vật lịch sử, hạn chế này mới được khắc phục triệt để.',
    trapWarning:
      'Câu hỏi phân loại điểm 9-10 ở NEU! Nhớ cụm vàng của thầy Thuân: "Duy vật trước Mác: dưới tự nhiên thì duy vật, lên xã hội thì duy tâm".',
    difficulty: 'nang-cao'
  },
  {
    id: 'c1-24',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Căn cứ vào đâu để phân biệt chủ nghĩa duy tâm chủ quan với chủ nghĩa duy tâm khách quan?',
    options: [
      'Chủ nghĩa duy tâm chủ quan thừa nhận ý thức có trước, còn chủ nghĩa duy tâm khách quan thừa nhận vật chất khách quan có trước',
      'Chủ nghĩa duy tâm chủ quan phủ nhận khả năng nhận thức thế giới, còn chủ nghĩa duy tâm khách quan luôn thuộc thuyết bất khả tri',
      'Chủ nghĩa duy tâm chủ quan chỉ tồn tại ở phương Tây, còn chủ nghĩa duy tâm khách quan chỉ tồn tại ở phương Đông',
      'Chủ nghĩa duy tâm chủ quan coi ý thức, cảm giác của con người là cái có trước; còn chủ nghĩa duy tâm khách quan coi một thực thể tinh thần khách quan có trước và độc lập với con người là bản nguyên thế giới'
    ],
    correctIndex: 3,
    keyword: 'DT chủ quan = cảm giác/ý thức CON NGƯỜI; DT khách quan = TINH THẦN khách quan ngoài con người',
    explanation:
      'Cả hai hình thức của chủ nghĩa duy tâm đều khẳng định tính thứ nhất của tinh thần/ý thức so với vật chất. Điểm khác nhau là: CNDT chủ quan thừa nhận tính thứ nhất của ý thức con người (phủ nhận sự tồn tại khách quan của hiện thực, coi sự vật là phức hợp cảm giác); còn CNDT khách quan thừa nhận tính thứ nhất của một thực thể tinh thần khách quan ("Ý niệm", "Ý niệm tuyệt đối", "Lý", "Trời") có trước, tồn tại độc lập với cả giới tự nhiên lẫn con người.',
    trapWarning:
      'Bẫy chữ "khách quan": thấy "chủ nghĩa duy tâm khách quan" tuyệt đối đừng tưởng nó thừa nhận vật chất khách quan có trước! Cái "khách quan" của nó là TINH THẦN khách quan (Ý niệm tuyệt đối, Thượng đế, Mệnh trời).',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-25',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Luận điểm của nhà triết học Anh G. Béc-cơ-li (Berkeley): "Tồn tại tức là được cảm nhận" (sự vật chẳng qua là phức hợp các cảm giác của tôi) thuộc lập trường triết học nào?',
    options: [
      'Chủ nghĩa duy vật chất phác cảm tính',
      'Chủ nghĩa duy tâm khách quan',
      'Chủ nghĩa duy tâm chủ quan',
      'Nhị nguyên luận triết học'
    ],
    correctIndex: 2,
    keyword: 'Berkeley ("phức hợp cảm giác") / Vương Dương Minh ("ngoài tâm không có vật") = Duy tâm CHỦ QUAN',
    example:
      'Trong đời sống kinh doanh, nếu một người quản lý cho rằng "thị trường khủng hoảng hay không chỉ do tâm lý tưởng tượng trong đầu tôi chứ không có quy luật cung cầu khách quan nào cả" thì đó là biểu hiện của tư duy duy tâm chủ quan.',
    explanation:
      'G. Berkeley và D. Hume (cùng với phái Makhơ sau này, hay Vương Dương Minh ở phương Đông với câu "ngoài tâm không có vật") đã thổi phồng vai trò cảm giác, tâm trí cá nhân con người, cho rằng sự vật chỉ tồn tại chừng nào con người cảm nhận nó. Đây là lập trường điển hình của chủ nghĩa duy tâm chủ quan.',
    trapWarning:
      'Thấy chữ "cảm giác / cảm nhận" nhiều sinh viên lầm tưởng là "duy vật cảm tính" — sai hoàn toàn! Duy vật coi vật chất tác động vào giác quan gây ra cảm giác, còn Berkeley coi cảm giác tạo nên sự vật (duy tâm chủ quan).',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-26',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Học thuyết của Platôn về "thế giới Ý niệm" sinh ra thế giới sự vật cảm tính, hệ thống của Hêghen về sự tha hóa của "Ý niệm tuyệt đối", hay quan niệm "Sống chết có mệnh, phú quý tại trời" đều thuộc trường phái nào?',
    options: [
      'Chủ nghĩa duy vật biện chứng',
      'Chủ nghĩa duy tâm khách quan',
      'Chủ nghĩa duy tâm chủ quan',
      'Chủ nghĩa duy vật siêu hình'
    ],
    correctIndex: 1,
    keyword: 'Platôn (Ý niệm) + Hêghen (Ý niệm tuyệt đối) + Chu Hy (Lý) + Mệnh Trời = Duy tâm KHÁCH QUAN',
    explanation:
      '"Thế giới Ý niệm" (Plato), "Ý niệm tuyệt đối / Tinh thần thế giới" (Hegel), "Lý" (Chu Hy) hay "Trời / Mệnh trời" đều được quan niệm là những lực lượng tinh thần siêu cá nhân, tồn tại khách quan trước giới tự nhiên và con người, sinh ra và chi phối vạn vật. Do đó chúng thuộc chủ nghĩa duy tâm khách quan.',
    trapWarning:
      'Trong các câu tục ngữ/cổ ngữ đề NEU trích dẫn: "Người buồn cảnh có vui đâu bao giờ" (nếu tuyệt đối hóa tâm trạng quyết định cảnh vật) nghiêng về duy tâm chủ quan; còn "Cha mẹ sinh con, trời sinh tính" hay "Phú quý tại trời" là duy tâm khách quan!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-27',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Chủ nghĩa duy vật và chủ nghĩa duy tâm',
    question: 'Theo V.I. Lênin, nguồn gốc nhận thức sâu xa dẫn đến sự nảy sinh và tồn tại của chủ nghĩa duy tâm là gì?',
    options: [
      'Chỉ thuần túy là sự dối trá, bịa đặt có chủ ý của tầng lớp tăng lữ mà hoàn toàn không có bất kỳ cơ sở nào trong hoạt động tư duy',
      'Do giác quan sinh học của con người bẩm sinh bị sai lệch nên không bao giờ tiếp xúc được với các vật thể hữu hình',
      'Sự xem xét phiến diện, tuyệt đối hóa, thổi phồng một mặt, một đặc tính nào đó của quá trình nhận thức phức tạp thành cái tuyệt đối tách rời khỏi vật chất và giới tự nhiên',
      'Do sự phát triển quá nhanh của khoa học kỹ thuật hiện đại làm biến mất hoàn toàn thế giới vật chất'
    ],
    correctIndex: 2,
    keyword: 'Nguồn gốc nhận thức của CNDT = Tuyệt đối hóa, thổi phồng 1 mặt của quá trình nhận thức',
    explanation:
      'V.I. Lênin chỉ rõ chủ nghĩa duy tâm không phải là thứ vô nghĩa thuần túy mà là "một bông hoa không kết quả, nhưng là bông hoa mọc trên cái cây sống của nhận thức đầy sinh khí của con người". Quá trình nhận thức vốn đi theo đường cong phức tạp (khái quát hóa, trừu tượng hóa); chỉ cần tuyệt đối hóa, kéo thẳng một đoạn nhỏ (ví dụ tuyệt đối hóa cảm giác -> CNDT chủ quan; tuyệt đối hóa khái niệm chung/lý tính -> CNDT khách quan) và tách nó khỏi vật chất thì sẽ rơi vào chủ nghĩa duy tâm.',
    trapWarning:
      'Đề NEU rất hay gài câu: "Chủ nghĩa duy tâm chỉ có nguồn gốc xã hội, hoàn toàn là sự bịa đặt vô căn cứ về mặt nhận thức" — câu này SAI theo quan điểm biện chứng của Lênin!',
    difficulty: 'nang-cao'
  },
  {
    id: 'c1-28',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Vấn đề cơ bản của triết học',
    question: 'Nhị nguyên luận trong triết học (với đại biểu điển hình là R. Đềcác - Descartes) có đặc trưng cốt lõi và khuynh hướng kết cục như thế nào?',
    options: [
      'Khẳng định chỉ có một bản nguyên duy nhất là vật chất nhưng vật chất tồn tại dưới hai trạng thái rắn và lỏng',
      'Vượt lên trên cả chủ nghĩa duy vật và chủ nghĩa duy tâm để trở thành học thuyết khoa học triệt để nhất của thời hiện đại',
      'Phủ nhận cả sự tồn tại của vật chất lẫn sự tồn tại của tinh thần trong vũ trụ',
      'Giải thích thế giới bằng cả hai bản nguyên vật chất và tinh thần song song độc lập nhau, nhưng khi giải thích đến cùng sự thống nhất của chúng thì xét cho cùng lại trượt vào chủ nghĩa duy tâm'
    ],
    correctIndex: 3,
    keyword: 'Nhị nguyên luận (Descartes) = 2 bản nguyên độc lập (VC + YT) => xét đến cùng trượt vào Duy tâm',
    explanation:
      'Trái với nhất nguyên luận (chỉ thừa nhận 1 bản nguyên: hoặc duy vật, hoặc duy tâm), nhị nguyên luận (tiêu biểu là Descartes với hai thực thể quảng tính vật chất và tư duy tinh thần) cố dung hòa khi cho rằng cả hai tồn tại song song, độc lập, không cái nào sinh ra cái nào. Song khi buộc phải giải thích nguồn gốc sự ăn khớp giữa chúng, Descartes lại cầu viện đến Thượng đế — tức là rốt cuộc vẫn rơi vào chủ nghĩa duy tâm.',
    trapWarning:
      'Nhớ kỹ: Duy vật và Duy tâm đều thuộc "Nhất nguyên luận" (1 bản nguyên); còn Nhị nguyên luận tuy muốn đứng giữa nhưng xét đến cùng lại nghiêng về chủ nghĩa duy tâm.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-29',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khả tri luận và bất khả tri luận',
    question: 'Nhận định nào sau đây là ĐÚNG khi nói về học thuyết Khả tri luận (Thuyết có thể biết)?',
    options: [
      'Cho rằng con người đã biết hết mọi chân lý tuyệt đối ngay tại một thời điểm mà không cần trải qua quá trình nhận thức lâu dài',
      'Chỉ có các nhà triết học duy vật mới theo khả tri luận, còn tất cả các nhà triết học duy tâm đều theo bất khả tri luận',
      'Khẳng định về nguyên tắc con người có thể hiểu được bản chất của sự vật; lập trường này bao gồm tuyệt đại đa số các nhà duy vật và cả nhiều nhà duy tâm (như Hêghen)',
      'Khẳng định con người chỉ biết được hiện tượng bề ngoài chứ vĩnh viễn không thể biết được "vật tự nó"'
    ],
    correctIndex: 2,
    keyword: 'Khả tri luận = Nhận thức được bản chất thế giới (gồm đa số Duy vật + cả một số Duy tâm như Hêghen)',
    explanation:
      'Khả tri luận khẳng định về nguyên tắc con người có thể hiểu được bản chất của sự vật, hiện tượng. Không chỉ các nhà duy vật khẳng định khả năng nhận thức thế giới vật chất, mà nhiều nhà duy tâm (tiêu biểu là Hegel) cũng theo khả tri luận — chỉ có điều họ giải thích việc nhận thức thế giới là quá trình "Ý niệm tuyệt đối tự nhận thức lại chính mình".',
    trapWarning:
      'Bẫy kinh điển đề NEU: "Mọi nhà triết học duy tâm đều là nhà bất khả tri luận" -> SAI! Platôn và Hêghen là các nhà duy tâm khách quan nhưng vẫn thuộc Khả tri luận.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-30',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khả tri luận và bất khả tri luận',
    question: 'Quan điểm của Đ. Hium (Hume) khi cho rằng con người chỉ dừng lại ở cảm giác mà không biết được có thực tại khách quan đằng sau cảm giác hay không, và quan điểm của I. Cantơ (Kant) về ranh giới không thể vượt qua để nhận thức "vật tự nó" thuộc trào lưu nào?',
    options: [
      'Khả tri luận duy vật biện chứng',
      'Bất khả tri luận (Thuyết không thể biết)',
      'Chủ nghĩa duy vật chất phác cổ đại',
      'Phép biện chứng tự phát'
    ],
    correctIndex: 1,
    keyword: 'Hume + Kant ("vật tự nó" không thể biết) = Bất khả tri luận',
    explanation:
      'Bất khả tri luận (Agnosticism) phủ nhận khả năng nhận thức bản chất thế giới khách quan của con người (ít nhất là về nguyên tắc đối với thực tại tối hậu). Đại biểu điển hình nhất là D. Hume (nghi ngờ sự tồn tại của vật chất đằng sau cảm giác) và I. Kant (thừa nhận có "vật tự nó" khách quan nhưng cho rằng lý tính con người chỉ biết được "hiện tượng / vật cho ta" chứ không thể nắm bắt bản chất "vật tự nó").',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-31',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Khả tri luận và bất khả tri luận',
    question: 'Trào lưu Hoài nghi luận đã từng đóng vai trò tích cực trong giai đoạn lịch sử nào ở Tây Âu và vì sao?',
    options: [
      'Thời kỳ Phục hưng, vì sự hoài nghi đối với mọi tri thức kinh viện đã trở thành vũ khí tư tưởng chống lại hệ tư tưởng giáo điều và uy quyền thần học Trung cổ',
      'Thời kỳ hiện đại, vì chứng minh được khoa học thực nghiệm hoàn toàn vô ích',
      'Thời kỳ Trung cổ, vì giúp Giáo hội củng cố lòng tin tuyệt đối vào Kinh Thánh',
      'Thời kỳ công xã nguyên thủy, vì giúp người tối cổ vượt qua nỗi sợ hãi thiên nhiên'
    ],
    correctIndex: 0,
    keyword: 'Hoài nghi luận thời Phục hưng = Tích cực chống giáo điều & uy quyền thần học Trung cổ',
    explanation:
      'Hoài nghi luận ra đời từ thời cổ đại (Pyrrho) nâng sự hoài nghi lên thành nguyên tắc xem xét mọi tri thức và cho rằng con người không thể đạt đến chân lý khách quan. Tuy hạn chế về nhận thức luận, nhưng ở thời kỳ Phục hưng, hoài nghi luận đã đóng vai trò lịch sử quan trọng trong cuộc đấu tranh giải phóng tư tưởng khỏi sự thống trị độc đoán, giáo điều của thần học và triết học kinh viện Trung cổ.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-32',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Biện chứng và siêu hình',
    question: 'Trong Triết học Mác - Lênin, đặc trưng bản chất của phương pháp tư duy siêu hình là gì?',
    options: [
      'Nghiên cứu các hiện tượng tâm linh, ma quỷ và thế giới siêu nhiên bên ngoài vũ trụ vật chất',
      'Xem xét sự vật trong mối liên hệ ràng buộc lẫn nhau và luôn tự thân vận động do mâu thuẫn nội tại',
      'Kết hợp hài hòa giữa phân tích định tính và mô hình hóa toán học hiện đại',
      'Nhận thức đối tượng ở trạng thái cô lập, tách rời và tĩnh tại bất biến; nếu có biến đổi thì chỉ là tăng giảm thuần túy về lượng do nguyên nhân bên ngoài ("chỉ thấy cây mà không thấy rừng")'
    ],
    correctIndex: 3,
    keyword: 'Phương pháp siêu hình = Cô lập + Tĩnh tại + Chỉ đổi về lượng do bên ngoài ("thấy cây không thấy rừng")',
    explanation:
      'Theo Ph. Ăngghen, phương pháp siêu hình nhận thức đối tượng ở trạng thái cô lập, tách rời khỏi các chỉnh thể khác và ở trạng thái tĩnh tại; nếu thừa nhận biến đổi thì chỉ là biến đổi về số lượng, vị trí bề ngoài, còn nguyên nhân biến đổi nằm ở bên ngoài đối tượng, tư duy cứng nhắc theo công thức "hoặc là... hoặc là...", "chỉ nhìn thấy những sự vật riêng biệt mà không nhìn thấy mối liên hệ qua lại giữa những sự vật ấy, chỉ nhìn thấy cây mà không nhìn thấy rừng".',
    trapWarning:
      'Bẫy ngôn ngữ đời thường: Trong triết học Mác - Lênin, "siêu hình" là một PHƯƠNG PHÁP TƯ DUY (cô lập, tĩnh tại, máy móc), tuyệt đối KHÔNG phải "thế giới tâm linh, bói toán, ma quỷ siêu nhiên"!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-33',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Biện chứng và siêu hình',
    question: 'Đặc trưng cốt lõi của phương pháp tư duy biện chứng đối lập với phương pháp siêu hình ở điểm nào?',
    options: [
      'Khéo léo dùng thuật ngụy biện ngôn từ để biến cái sai thành cái đúng trong tranh luận',
      'Nhận thức đối tượng trong các mối liên hệ phổ biến vốn có, ở trạng thái luôn vận động, phát triển cả về lượng và chất với nguồn gốc là sự đấu tranh của các mặt đối lập bên trong sự vật',
      'Tách rời hoàn toàn sự vật ra khỏi bối cảnh lịch sử - cụ thể để giữ cho khái niệm không bao giờ thay đổi',
      'Chỉ thừa nhận sự tăng trưởng tuần tự về quy mô mà phủ nhận mọi bước nhảy vọt về chất'
    ],
    correctIndex: 1,
    keyword: 'Phương pháp biện chứng = Liên hệ phổ biến + Vận động phát triển (Lượng-Chất) + Nguồn gốc bên trong ("thấy cả cây lẫn rừng")',
    explanation:
      'Phương pháp biện chứng nhận thức đối tượng trong các mối liên hệ quy định, ràng buộc, tác động qua lại lẫn nhau và ở trạng thái luôn vận động, biến đổi, phát triển (vừa thay đổi về lượng vừa nhảy vọt về chất, cái mới ra đời thay thế cái cũ) với nguồn gốc tự thân là sự đấu tranh của các mặt đối lập nội tại. Nhờ đó chủ thể "không chỉ thấy cây mà còn thấy cả rừng".',
    trapWarning:
      'Phân biệt rõ "Biện chứng" (khoa học về mối liên hệ và sự phát triển khách quan) với "Ngụy biện" (tráo trở, đánh tráo khái niệm chủ quan) và "Chiết trung" (lắp ghép vô nguyên tắc).',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-34',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Biện chứng và siêu hình',
    question: 'Cùng với sự phát triển của tư duy con người, phép biện chứng đã trải qua ba hình thức lịch sử cơ bản nào?',
    options: [
      'Phép biện chứng tự phát thời cổ đại, phép biện chứng duy tâm cổ điển Đức và phép biện chứng duy vật',
      'Phép biện chứng chất phác, phép biện chứng siêu hình và phép biện chứng duy vật',
      'Phép biện chứng thần thoại, phép biện chứng kinh viện Trung cổ và phép biện chứng thực nghiệm cận đại',
      'Phép biện chứng chủ quan, phép biện chứng khách quan và phép biện chứng nhị nguyên'
    ],
    correctIndex: 0,
    keyword: '3 hình thức PBC = Tự phát cổ đại -> Duy tâm cổ điển Đức (Kant -> Hegel) -> Duy vật (Mác - Lênin)',
    explanation:
      'Ba hình thức cơ bản của phép biện chứng là: (1) Phép biện chứng tự phát thời cổ đại (Phật giáo, Lão Tử, Heraclitus — trực quan nhưng chưa được chứng minh bằng KHTN thực nghiệm); (2) Phép biện chứng duy tâm trong triết học cổ điển Đức (mở đầu bởi Kant, hoàn thiện ở Hegel — có hệ thống chặt chẽ nhưng đặt trên nền duy tâm); (3) Phép biện chứng duy vật do C. Mác và Ph. Ăngghen sáng lập, V.I. Lênin phát triển.',
    trapWarning:
      'Bẫy trộn danh sách cực phổ biến ở NEU: KHÔNG BAO GIỜ có khái niệm "phép biện chứng siêu hình" (biện chứng và siêu hình là 2 phương pháp đối lập nhau!).',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-35',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-01',
    topic: 'Biện chứng và siêu hình',
    question: 'Theo Triết học Mác - Lênin, mối quan hệ giữa "biện chứng khách quan" và "biện chứng chủ quan" được hiểu đúng như thế nào?',
    options: [
      'Biện chứng chủ quan của tư duy là cái có trước, sáng tạo ra và áp đặt các quy luật biện chứng cho giới tự nhiên khách quan',
      'Biện chứng khách quan và biện chứng chủ quan là hai hệ thống quy luật hoàn toàn khác biệt, không liên quan gì đến nhau',
      'Biện chứng khách quan là biện chứng của bản thân thế giới vật chất; còn biện chứng chủ quan là sự phản ánh biện chứng khách quan vào đầu óc, tư duy biện chứng của con người',
      'Biện chứng khách quan chỉ tồn tại trong tự nhiên, còn trong đời sống xã hội chỉ tồn tại biện chứng chủ quan'
    ],
    correctIndex: 2,
    keyword: 'Biện chứng khách quan (của thế giới vật chất) quyết định Biện chứng chủ quan (tư duy biện chứng phản ánh)',
    explanation:
      'Ph. Ăngghen chỉ rõ: Biện chứng gọi là khách quan thì chi phối trong toàn bộ giới tự nhiên (và sự vận động khách quan của xã hội), còn biện chứng gọi là chủ quan (tức tư duy biện chứng) thì chỉ là sự phản ánh sự chi phối của biện chứng khách quan vào ý thức con người. Hai hình thức này thống nhất về nội dung quy luật nhưng khác nhau về hình thức tồn tại, trong đó biện chứng khách quan quyết định biện chứng chủ quan.',
    trapWarning:
      'Hêghen đảo lộn cho rằng biện chứng của khái niệm/ý niệm đẻ ra biện chứng của sự vật; C. Mác đã "đặt phép biện chứng đứng lại trên đôi chân duy vật của nó": biện chứng của sự vật quyết định biện chứng của tư duy!',
    difficulty: 'nang-cao'
  },

  // ============================================================================
  // LESSON 02 (c1-36 -> c1-65): TRIẾT HỌC MÁC - LÊNIN & VAI TRÒ TRONG ĐỜI SỐNG XÃ HỘI
  // ============================================================================
  {
    id: 'c1-36',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Điều kiện ra đời Triết học Mác',
    question: 'Triết học Mác ra đời vào khoảng thời gian nào và trong không gian lịch sử nào?',
    options: [
      'Cuối thế kỷ XVIII tại nước Pháp gắn liền với Đại cách mạng tư sản Pháp năm 1789',
      'Đầu thế kỷ XX tại nước Nga gắn liền với cuộc Cách mạng Tháng Mười năm 1917',
      'Giữa thế kỷ XVII tại nước Anh gắn liền với cuộc cách mạng tư sản Anh',
      'Những năm 40 của thế kỷ XIX tại các nước Tây Âu có nền sản xuất tư bản chủ nghĩa phát triển'
    ],
    correctIndex: 3,
    keyword: 'Triết học Mác ra đời = Những năm 40 của thế kỷ XIX ở Tây Âu',
    explanation:
      'Triết học Mác ra đời vào những năm 40 của thế kỷ XIX ở Tây Âu (Anh, Pháp, Đức...) khi phương thức sản xuất tư bản chủ nghĩa đã phát triển mạnh mẽ nhờ cách mạng công nghiệp và mâu thuẫn giai cấp giữa vô sản với tư sản đã bộc lộ gay gắt.',
    trapWarning:
      'Phân biệt mốc thời gian: Những năm 1840 ở Tây Âu = C. Mác & Ph. Ăngghen sáng lập Triết học Mác; cuối TK XIX - đầu TK XX ở Nga = V.I. Lênin bảo vệ và phát triển Triết học Mác.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-37',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Điều kiện ra đời Triết học Mác',
    question: 'Điều kiện kinh tế - xã hội nào giữ vai trò là cơ sở thực tiễn chủ yếu nhất và trực tiếp nhất cho sự ra đời của Triết học Mác?',
    options: [
      'Nhu cầu mở rộng thị trường thuộc địa hải ngoại của giai cấp thương nhân tư sản châu Âu',
      'Sự suy tàn của chế độ chiếm hữu nô lệ và phong trào khởi nghĩa của nông dân tự canh ở Đông Âu',
      'Sự phát triển mạnh của phương thức sản xuất tư bản chủ nghĩa cùng sự xuất hiện của giai cấp vô sản trên vũ đài lịch sử như một lực lượng chính trị - xã hội độc lập với thực tiễn cách mạng sôi nổi',
      'Sự bảo trợ tài chính và khuyến khích học thuật của các vương triều quân chủ chuyên chế Phổ'
    ],
    correctIndex: 2,
    keyword: 'Điều kiện KT-XH cốt lõi = PTSX TBCN phát triển + Giai cấp vô sản trở thành lực lượng chính trị độc lập',
    explanation:
      'Có 3 điều kiện kinh tế - xã hội gắn kết chặt chẽ: (1) Sự củng cố và phát triển của PTSX TBCN trong điều kiện cách mạng công nghiệp; (2) Sự xuất hiện của giai cấp vô sản trên vũ đài lịch sử với tư cách một lực lượng chính trị - xã hội độc lập; (3) Thực tiễn cách mạng của giai cấp vô sản là cơ sở chủ yếu nhất và trực tiếp nhất đòi hỏi phải có lý luận khoa học, cách mạng soi đường.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-38',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Điều kiện ra đời Triết học Mác',
    question: 'Ba phong trào đấu tranh tiêu biểu đánh dấu giai cấp vô sản châu Âu đã bước lên vũ đài chính trị độc lập vào những năm 30 - 40 của thế kỷ XIX là gì?',
    options: [
      'Cách mạng tư sản Pháp (1789), Công xã Pari (1871) và Cách mạng Tháng Mười Nga (1917)',
      'Khởi nghĩa thợ dệt Lyon ở Pháp (1831, 1834), phong trào Hiến chương ở Anh (cuối những năm 1830 - 1840) và khởi nghĩa thợ dệt Xilêdi ở Đức (1844)',
      'Phong trào Luddite đập phá máy móc ở Anh, khởi nghĩa nông dân Đức và cuộc chiến tranh giành độc lập ở Bắc Mỹ',
      'Phong trào Văn hóa Phục hưng ở Ý, Cải cách tôn giáo ở Đức và Phong trào Khai sáng ở Pháp'
    ],
    correctIndex: 1,
    keyword: '3 phong trào công nhân tiêu biểu 1830s-1840s = Dệt Lyon (Pháp) + Hiến chương (Anh) + Dệt Xilêdi (Đức)',
    explanation:
      'Ba cuộc đấu tranh lớn chứng tỏ giai cấp công nhân đã chuyển từ đấu tranh tự phát sang lực lượng chính trị độc lập chống giai cấp tư sản ở thập niên 1830 - 1840 là: Khởi nghĩa công nhân dệt ở Lyon (Pháp, 1831 & 1834), Phong trào Hiến chương ở Anh (cuối những năm 30 - đầu 40 TK XIX) và Khởi nghĩa công nhân dệt ở Xilêdi (Silesia - Đức, 1844).',
    trapWarning:
      'Đừng chọn đáp án có "Công xã Pari (1871)"! Công xã Pari diễn ra năm 1871 — sau khi Triết học Mác đã ra đời từ thập niên 1840 (Công xã Pari là cơ sở thực tiễn để Mác bổ sung, phát triển lý luận giai đoạn 1848-1895).',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-39',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nguồn gốc lý luận và tiền đề khoa học tự nhiên',
    question: 'Theo V.I. Lênin, ba nguồn gốc lý luận của Chủ nghĩa Mác nói chung (tương ứng với ba bộ phận cấu thành Chủ nghĩa Mác) là gì?',
    options: [
      'Triết học cổ điển Đức, Kinh tế chính trị học cổ điển Anh và Chủ nghĩa xã hội không tưởng phê phán Pháp - Anh',
      'Chủ nghĩa duy vật Anh thế kỷ XVII, Sinh học tiến hóa Đác-uyn và Xã hội học thực chứng Pháp',
      'Triết học tự nhiên Hy Lạp cổ đại, Luật học La Mã và Tư tưởng Khai sáng Pháp thế kỷ XVIII',
      'Thần học cải cách Đức, Kinh tế học trọng nông Pháp và Chủ nghĩa dân túy Nga'
    ],
    correctIndex: 0,
    keyword: '3 nguồn gốc lý luận của CHỦ NGHĨA MÁC = Triết cổ điển Đức + KTCT cổ điển Anh + CNXH không tưởng Pháp-Anh',
    explanation:
      'Chủ nghĩa Mác gồm 3 bộ phận cấu thành (Triết học Mác, Kinh tế chính trị Mác, Chủ nghĩa xã hội khoa học) kế thừa có phê phán đỉnh cao tinh hoa văn hóa nhân loại đầu TK XIX là 3 nguồn gốc lý luận: Triết học cổ điển Đức (Hegel, Feuerbach), Kinh tế chính trị cổ điển Anh (A. Smith, D. Ricardo) và Chủ nghĩa xã hội không tưởng phê phán Pháp - Anh (Saint-Simon, Fourier, Owen).',
    trapWarning:
      'Đọc cực kỹ đề bài hỏi về "Chủ nghĩa Mác nói chung" hay hỏi riêng về "nguồn gốc lý luận TRỰC TIẾP của Triết học Mác"! Đây là câu bẫy số 1 Chương 1 của NEU.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-40',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nguồn gốc lý luận và tiền đề khoa học tự nhiên',
    question: 'Nguồn gốc lý luận TRỰC TIẾP cho sự ra đời của TRIẾT HỌC MÁC là gì?',
    options: [
      'Kinh tế chính trị học cổ điển Anh của A. Smith và D. Ricardo',
      'Chủ nghĩa xã hội không tưởng phê phán Pháp của Xanh Ximông và Phuriê',
      'Chủ nghĩa duy vật siêu hình Pháp thế kỷ XVIII của Điđơrô và Hônbách',
      'Triết học cổ điển Đức, đặc biệt là phép biện chứng của G.W.Ph. Hêghen và chủ nghĩa duy vật của L. Phoiơbắc'
    ],
    correctIndex: 3,
    keyword: 'Nguồn gốc lý luận TRỰC TIẾP của TRIẾT HỌC MÁC = Triết học cổ điển Đức (Hêghen + Phoiơbắc)',
    explanation:
      'Nếu xét toàn bộ Chủ nghĩa Mác thì có 3 nguồn gốc lý luận; nhưng xét riêng nguồn gốc lý luận TRỰC TIẾP của Triết học Mác thì đó chính là Triết học cổ điển Đức — trực tiếp nhất là hai đỉnh cao G.W.Ph. Hêghen và L. Phoiơbắc.',
    trapWarning:
      'Bẫy kinh điển NEU: Nếu đề hỏi "Nguồn gốc lý luận TRỰC TIẾP của TRIẾT HỌC MÁC" mà có một phương án ghi "cả 3 nguồn gốc (Đức, Anh, Pháp)" và một phương án ghi "Triết học cổ điển Đức (Hêghen và Phoiơbắc)" thì BẮT BUỘC chọn "Triết học cổ điển Đức"!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-41',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nguồn gốc lý luận và tiền đề khoa học tự nhiên',
    question: 'C. Mác và Ph. Ăngghen đã kế thừa có phê phán triết học của Hêghen và Phoiơbắc theo cách thức nào để xây dựng nên chủ nghĩa duy vật biện chứng?',
    options: [
      'Kế thừa "hạt nhân hợp lý" trong phép biện chứng của Hêghen (bỏ vỏ thần bí duy tâm) và kế thừa "hạt nhân cơ bản" duy vật của Phoiơbắc (khắc phục tính siêu hình và duy tâm về xã hội)',
      'Kế thừa thế giới quan duy vật triệt để của Hêghen và kế thừa phép biện chứng cách mạng của Phoiơbắc',
      'Cộng gộp nguyên xi toàn bộ hệ thống triết học của Hêghen với toàn bộ chủ nghĩa duy vật nhân bản của Phoiơbắc',
      'Bác bỏ sạch trơn cả Hêghen lẫn Phoiơbắc để xây dựng một học thuyết mới hoàn toàn không kế thừa tư tưởng trước đó'
    ],
    correctIndex: 0,
    keyword: 'Hêghen -> lấy Phép biện chứng (bỏ duy tâm); Phoiơbắc -> lấy CNDV (bỏ siêu hình & duy tâm xã hội)',
    explanation:
      'C. Mác và Ph. Ăngghen không lắp ghép cơ học mà cải tạo biện chứng: đối với Hegel, các ông lột bỏ cái vỏ thần bí duy tâm khách quan để cứu lấy "hạt nhân hợp lý" là phép biện chứng; đối với Feuerbach, các ông vượt qua hạn chế siêu hình, nhân bản trừu tượng và duy tâm về lịch sử để kế thừa "hạt nhân cơ bản" là chủ nghĩa duy vật vô thần, từ đó sáng tạo ra chủ nghĩa duy vật biện chứng.',
    trapWarning:
      'Đề thi rất hay tráo tên: "kế thừa chủ nghĩa duy vật của Hêghen và phép biện chứng của Phoiơbắc" — đọc lướt 3 giây là mất điểm oan! Nhớ: Hêghen = Biện chứng; Phoiơbắc = Duy vật.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-42',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nguồn gốc lý luận và tiền đề khoa học tự nhiên',
    question: 'Ba phát minh vĩ đại của khoa học tự nhiên thế kỷ XIX đóng vai trò tiền đề khoa học trực tiếp cho sự ra đời của Triết học Mác là gì?',
    options: [
      'Định luật vạn vật hấp dẫn của Newton, thuyết nhật tâm của Côpécních và hình học giải tích của Đềcác',
      'Thuyết tương đối của Anhxtanh, cơ học lượng tử và công nghệ giải mã bản đồ gen người',
      'Việc phát hiện ra tia X của Rơnghen, hiện tượng phóng xạ của Béccơren và điện tử của Tômxơn',
      'Định luật bảo toàn và chuyển hóa năng lượng, học thuyết tế bào và học thuyết tiến hóa của Đác-uyn'
    ],
    correctIndex: 3,
    keyword: '3 tiền đề KHTN của Triết học Mác = Bảo toàn năng lượng + Học thuyết tế bào + Tiến hóa Darwin',
    explanation:
      'Theo Ph. Ăngghen, ba phát minh lớn đóng vai trò tiền đề khoa học tự nhiên cho sự hình thành chủ nghĩa duy vật biện chứng là: (1) Định luật bảo toàn và chuyển hóa năng lượng; (2) Học thuyết tế bào (Schleiden và Schwann); (3) Học thuyết tiến hóa (Charles Darwin).',
    trapWarning:
      'Cực kỳ cẩn thận bẫy thời kỳ: Tia X, phóng xạ, điện tử, thuyết tương đối là các phát minh vật lý cuối TK XIX - đầu TK XX (bối cảnh thời V.I. Lênin viết năm 1908), KHÔNG phải 3 tiền đề ra đời Triết học Mác những năm 1840!',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-43',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nguồn gốc lý luận và tiền đề khoa học tự nhiên',
    question: 'Ý nghĩa triết học sâu sắc nhất của ba phát minh lớn trong khoa học tự nhiên thế kỷ XIX đối với sự ra đời của Triết học Mác là gì?',
    options: [
      'Trực tiếp chỉ ra quy luật giá trị thặng dư và phương pháp tổ chức khởi nghĩa vũ trang của giai cấp vô sản',
      'Chứng minh triết học không còn lý do tồn tại vì khoa học tự nhiên đã giải quyết xong mọi vấn đề nhân sinh',
      'Vạch rõ mối liên hệ, tính thống nhất vật chất và sự vận động, phát triển biện chứng của giới tự nhiên, làm phá sản quan điểm siêu hình và thần học duy tâm',
      'Khẳng định mọi hiện tượng xã hội đều tuân theo đúng quy luật chọn lọc sinh học cá lớn nuốt cá bé của giới động vật'
    ],
    correctIndex: 2,
    keyword: 'Ý nghĩa 3 phát minh KHTN = Chứng minh tính thống nhất vật chất & biện chứng khách quan của TỰ NHIÊN (đập tan siêu hình)',
    explanation:
      'Ba phát minh lớn đã chứng minh bằng tài liệu khoa học thực chứng rằng các hình thức vận động vật chất chuyển hóa lẫn nhau (bảo toàn năng lượng), giới thực vật và động vật có chung nguồn gốc cấu tạo (tế bào) và các loài không bất biến do Chúa tạo ra mà tiến hóa từ thấp đến cao (Darwin). Qua đó chúng làm sụp đổ phương pháp tư duy siêu hình và thần học, cung cấp cơ sở KHTN vững chắc cho thế giới quan duy vật biện chứng.',
    trapWarning:
      'Tránh bẫy "Thuyết Đác-uyn xã hội": Học thuyết tiến hóa chứng minh tính biện chứng của giới tự nhiên sinh học, tuyệt đối không áp đặt máy móc quy luật sinh học làm quy luật phát triển của xã hội loài người!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-44',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nhân tố chủ quan và các giai đoạn hình thành Triết học Mác',
    question: 'Tại sao cùng sống trong những điều kiện kinh tế - xã hội và tiền đề lý luận - khoa học đầu thế kỷ XIX, chỉ có C. Mác và Ph. Ăngghen mới thực hiện được bước ngoặt cách mạng sáng lập ra Triết học Mác?',
    options: [
      'Vì chỉ có hai ông được tiếp cận những tài liệu bí mật chưa từng công bố của triết học cổ điển Đức',
      'Nhờ nhân tố chủ quan: trí tuệ uyên bác kết hợp hoạt động thực tiễn cách mạng sôi nổi, tình yêu thương nhân dân lao động và lập trường dứt khoát đứng về phía giai cấp công nhân',
      'Vì hai ông xuất thân từ tầng lớp công nhân nghèo khổ nên tự phát hiểu hết bản chất chủ nghĩa tư bản mà không cần nghiên cứu lý luận',
      'Vì hai ông đứng ngoài mọi cuộc xung đột giai cấp để giữ thái độ quan sát thuần túy học thuật'
    ],
    correctIndex: 1,
    keyword: 'Nhân tố chủ quan = Trí tuệ uyên bác + Hoạt động thực tiễn cách mạng + Đứng vững trên lập trường giai cấp công nhân',
    explanation:
      'Điều kiện khách quan chỉ tạo ra khả năng; để biến khả năng thành hiện thực cần nhân tố chủ quan của C. Mác và Ph. Ăngghen: thiên tài trí tuệ, tinh thần lao động khoa học nghiêm túc, tình bạn vĩ đại, và đặc biệt là sự gắn bó mật thiết với phong trào công nhân, đứng hẳn trên lập trường giai cấp công nhân để tổng kết thực tiễn và khái quát khoa học. (Lưu ý: Mác và Ăngghen không xuất thân từ giai cấp công nhân nhưng đã tự nguyện chuyển hẳn sang lập trường giai cấp công nhân).',
    trapWarning:
      'Bẫy tiểu sử: C. Mác (con một luật sư) và Ph. Ăngghen (con một chủ xưởng dệt) KHÔNG xuất thân từ giai cấp công nhân, mà các ông chuyển sang đứng trên LẬP TRƯỜNG của giai cấp công nhân!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-45',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nhân tố chủ quan và các giai đoạn hình thành Triết học Mác',
    question: 'Thời kỳ từ năm 1841 đến năm 1844 trong quá trình hình thành Triết học Mác được đánh dấu bằng bước chuyển biến tư tưởng căn bản nào của C. Mác và Ph. Ăngghen?',
    options: [
      'Bước chuyển từ chủ nghĩa duy tâm và dân chủ cách mạng sang chủ nghĩa duy vật và chủ nghĩa cộng sản',
      'Bước chuyển từ chủ nghĩa duy vật siêu hình sang chủ nghĩa duy tâm khách quan Hêghen',
      'Bước chuyển từ chủ nghĩa xã hội khoa học sang chủ nghĩa tự do kinh tế tư sản',
      'Bước chuyển từ nghiên cứu kinh tế chính trị học sang nghiên cứu thuần túy thần học tôn giáo'
    ],
    correctIndex: 0,
    keyword: 'Giai đoạn 1841 - 1844 = Chuyển từ Duy tâm & Dân chủ cách mạng -> Duy vật & Cộng sản chủ nghĩa',
    explanation:
      'Khi mới bước vào hoạt động khoa học (1841), C. Mác và Ph. Ăngghen là những thành viên tích cực của phái Hêghen trẻ (lập trường duy tâm và dân chủ cách mạng). Thông qua thực tiễn làm báo Sông Ranh và tiếp xúc trực tiếp phong trào công nhân ở Anh, Pháp (1842-1844), hai ông đã chuyển hẳn sang lập trường chủ nghĩa duy vật và chủ nghĩa cộng sản (thể hiện rõ đầu năm 1844 trên tạp chí Niên giám Pháp - Đức).',
    trapWarning:
      'Đừng ngộ nhận C. Mác vừa viết luận án Tiến sĩ năm 1841 đã là nhà duy vật biện chứng ngay — phải qua bước chuyển lịch sử giai đoạn 1841 - 1844!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-46',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nhân tố chủ quan và các giai đoạn hình thành Triết học Mác',
    question: 'Tác phẩm nào do C. Mác viết vào mùa xuân năm 1845 được Ph. Ăngghen đánh giá là "văn kiện đầu tiên chứa đựng mầm mống thiên tài của một thế giới quan mới"?',
    options: [
      'Gia đình thần thánh',
      'Sự khốn cùng của triết học',
      'Luận cương về Phoiơbắc',
      'Góp phần phê phán khoa kinh tế chính trị'
    ],
    correctIndex: 2,
    keyword: '"Mầm mống thiên tài của thế giới quan mới" (xuân 1845) = Luận cương về Phoiơbắc (11 luận cương)',
    explanation:
      'Mùa xuân năm 1845, C. Mác viết 11 luận cương ngắn gọn mang tên "Luận cương về Phoiơbắc". Đây là văn kiện đầu tiên phê phán căn bệnh thiếu quan điểm thực tiễn của mọi chủ nghĩa duy vật cũ, vạch ra bản chất xã hội của con người ("tổng hòa những quan hệ xã hội") và khẳng định vai trò cải tạo thế giới của triết học mới — được Ph. Ăngghen gọi là văn kiện đầu tiên chứa đựng mầm mống thiên tài của thế giới quan mới.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-47',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Nhân tố chủ quan và các giai đoạn hình thành Triết học Mác',
    question: 'Tác phẩm nào ra đời vào tháng 2 năm 1848 đã đánh dấu sự hình thành về cơ bản của chủ nghĩa Mác nói chung và Triết học Mác nói riêng với tư cách một chỉnh thể lý luận hoàn chỉnh?',
    options: [
      'Hệ tư tưởng Đức (1845 - 1846)',
      'Tuyên ngôn của Đảng Cộng sản (1848)',
      'Bộ Tư bản tập I (1867)',
      'Chống Đuyrinh (1878)'
    ],
    correctIndex: 1,
    keyword: 'Tháng 2/1848: Tuyên ngôn của Đảng Cộng sản = Chủ nghĩa Mác & Triết học Mác hình thành về cơ bản như một chỉnh thể',
    explanation:
      'Sau khi đề xuất các nguyên lý DVBC và DVLS trong "Gia đình thần thánh", "Luận cương về Phoiơbắc", "Hệ tư tưởng Đức" và "Sự khốn cùng của triết học" (giai đoạn 1844 - 1848), sự ra đời của "Tuyên ngôn của Đảng Cộng sản" (2/1848) đã trình bày chủ nghĩa Mác như một chỉnh thể thống nhất, đánh dấu sự hình thành về cơ bản của chủ nghĩa Mác và Triết học Mác. Sau mốc 1848 đến 1895 là thời kỳ bổ sung và phát triển toàn diện.',
    trapWarning:
      'Phân biệt 3 mốc tác phẩm hay hỏi ở NEU: "Luận cương về Phoiơbắc" (1845) = mầm mống thiên tài đầu tiên; "Hệ tư tưởng Đức" (1845-1846) = trình bày lần đầu khá hệ thống quan niệm DVLS; "Tuyên ngôn của Đảng Cộng sản" (1848) = đánh dấu hình thành về cơ bản với tư cách một chỉnh thể!',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-48',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Thực chất và ý nghĩa cuộc cách mạng trong triết học',
    question: 'Trong cuộc cách mạng trong triết học do C. Mác và Ph. Ăngghen thực hiện, phát kiến nào được V.I. Lênin đánh giá là thành tựu vĩ đại nhất của tư tưởng khoa học, làm tiêu tan hoàn toàn chủ nghĩa duy tâm trong lĩnh vực xã hội?',
    options: [
      'Lần đầu tiên đưa ra khái niệm phép biện chứng và các quy luật mâu thuẫn trong lịch sử tư tưởng',
      'Chứng minh được nguyên tử không phải là phần tử vật chất nhỏ nhất không thể phân chia',
      'Xây dựng thành công hệ thống tam đoạn luận của logic học hình thức cổ điển',
      'Sáng tạo ra chủ nghĩa duy vật lịch sử — vận dụng và mở rộng chủ nghĩa duy vật biện chứng vào nghiên cứu lịch sử, đời sống xã hội con người'
    ],
    correctIndex: 3,
    keyword: 'Đóng góp vĩ đại nhất của C. Mác trong triết học = Sáng tạo ra Chủ nghĩa duy vật lịch sử',
    explanation:
      'Trước Mác, chủ nghĩa duy vật mới chỉ dừng ở giới tự nhiên, còn lĩnh vực lịch sử - xã hội vẫn là "lãnh địa độc quyền" của chủ nghĩa duy tâm. Việc C. Mác và Ph. Ăngghen mở rộng chủ nghĩa duy vật biện chứng vào nhận thức xã hội, phát hiện ra tồn tại xã hội quyết định ý thức xã hội và quy luật vận động của các hình thái kinh tế - xã hội để sáng tạo ra Chủ nghĩa duy vật lịch sử chính là bước ngoặt vĩ đại nhất của cuộc cách mạng trong triết học.',
    trapWarning:
      'Nhớ rõ: C. Mác KHÔNG phải người đầu tiên nói tới chủ nghĩa duy vật hay phép biện chứng nói chung (cổ đại và Hegel đã có), nhưng C. Mác là người ĐẦU TIÊN sáng tạo ra Chủ nghĩa duy vật lịch sử (và sự thống nhất hữu cơ DVBC - DVLS)!',
    difficulty: 'nang-cao'
  },
  {
    id: 'c1-49',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Thực chất và ý nghĩa cuộc cách mạng trong triết học',
    question: 'Triết học Mác đã khắc phục tình trạng tách rời nhau giữa thế giới quan duy vật và phương pháp luận biện chứng trong lịch sử triết học trước đó bằng cách nào?',
    options: [
      'Tạo nên sự thống nhất hữu cơ giữa chủ nghĩa duy vật và phép biện chứng: làm cho chủ nghĩa duy vật trở nên biện chứng và phép biện chứng trở nên duy vật',
      'Hòa tan chủ nghĩa duy vật vào chủ nghĩa duy tâm trên tinh thần chiết trung dung hòa mọi trường phái',
      'Giữ nguyên phương pháp siêu hình cho khoa học tự nhiên và chỉ dùng phép biện chứng cho khoa học xã hội',
      'Loại bỏ hoàn toàn vấn đề bản thể luận để chỉ giữ lại phép biện chứng của khái niệm thuần túy'
    ],
    correctIndex: 0,
    keyword: 'Bước ngoặt 1 = Thống nhất hữu cơ Thế giới quan Duy vật & Phương pháp luận Biện chứng',
    explanation:
      'Trong triết học cận đại trước Mác, chủ nghĩa duy vật thì bị trói buộc trong phương pháp siêu hình (CNDV Pháp TK XVIII, Feuerbach), còn phép biện chứng phát triển rực rỡ nhất lại bị nhốt trong cái vỏ duy tâm thần bí (Hegel). C. Mác và Ph. Ăngghen đã cải tạo cả hai, xây dựng sự thống nhất hữu cơ không thể tách rời giữa thế giới quan duy vật và phương pháp luận biện chứng.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-50',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Thực chất và ý nghĩa cuộc cách mạng trong triết học',
    question: 'Luận điểm nổi tiếng của C. Mác: "Các nhà triết học đã chỉ giải thích thế giới bằng nhiều cách khác nhau, song vấn đề là cải tạo thế giới" thể hiện bước ngoặt căn bản nào của Triết học Mác?',
    options: [
      'Triết học Mác bác bỏ hoàn toàn nhiệm vụ nhận thức và giải thích thế giới để chỉ tập trung hành động thực tiễn trực tiếp',
      'Triết học Mác chuyển hẳn từ một ngành khoa học lý luận thành một bộ quy trình kỹ thuật sản xuất công nghiệp',
      'Triết học Mác khẳng định chỉ riêng ý chí chủ quan của các nhà triết học cũng đủ sức làm thay đổi mọi quy luật khách quan',
      'Triết học Mác thay đổi căn bản vai trò xã hội của triết học: thống nhất lý luận với thực tiễn, lấy việc giải thích đúng đắn thế giới làm cơ sở để cải tạo thế giới vì sự nghiệp giải phóng con người'
    ],
    correctIndex: 3,
    keyword: 'Luận cương 11 về Phoiơbắc = Thống nhất Lý luận & Thực tiễn (giải thích đúng để CẢI TẠO thế giới)',
    explanation:
      'Triết học trước Mác chủ yếu dừng ở thái độ chiêm nghiệm, giải thích thế giới mà chưa chỉ ra được lực lượng vật chất và con đường thực tiễn cải tạo xã hội. Triết học Mác đưa phạm trù THỰC TIỄN vào làm điểm xuất phát, khẳng định triết học không chỉ dừng ở giải thích đúng đắn thế giới khách quan mà mục đích tối cao là hướng dẫn hoạt động thực tiễn cách mạng của quần chúng và giai cấp vô sản để cải tạo thế giới.',
    trapWarning:
      'Coi chừng bẫy cực đoan: Triết học Mác KHÔNG phủ nhận việc giải thích thế giới! Muốn cải tạo thế giới thành công thì trước hết phải giải thích thế giới một cách khoa học, đúng quy luật khách quan.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-51',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Thực chất và ý nghĩa cuộc cách mạng trong triết học',
    question: 'Sự ra đời của Triết học Mác đã xác lập mối quan hệ mới đúng đắn giữa triết học và các ngành khoa học cụ thể như thế nào?',
    options: [
      'Triết học Mác đứng trên các khoa học cụ thể để xét duyệt và quyết định tính đúng sai của mọi thí nghiệm chuyên ngành',
      'Triết học Mác hòa tan hoàn toàn vào các ngành vật lý, hóa học, kinh tế học và không còn đối tượng nghiên cứu riêng',
      'Chấm dứt quan niệm coi triết học là "khoa học của mọi khoa học"; triết học trang bị thế giới quan và phương pháp luận chung nhất cho khoa học cụ thể, đồng thời khái quát thành tựu của khoa học cụ thể để phát triển',
      'Triết học Mác chỉ liên hệ với các ngành khoa học xã hội - nhân văn và tách rời hoàn toàn khỏi khoa học tự nhiên'
    ],
    correctIndex: 2,
    keyword: 'Triết học Mác <-> Khoa học cụ thể = Quan hệ hai chiều hữu cơ (bỏ "khoa học của mọi khoa học")',
    explanation:
      'Triết học Mác chấm dứt tham vọng ảo tưởng "khoa học của mọi khoa học". Giữa Triết học Mác và các khoa học cụ thể (cả KHTN lẫn KHXH) là mối quan hệ biện chứng hai chiều: các khoa học cụ thể cung cấp dữ liệu, thành tựu thực chứng để triết học khái quát, làm giàu thêm các phạm trù quy luật; ngược lại, Triết học Mác cung cấp thế giới quan duy vật và phương pháp luận biện chứng chung nhất định hướng cho các nhà khoa học.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-52',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Thực chất và ý nghĩa cuộc cách mạng trong triết học',
    question: 'Vì sao trong Triết học Mác - Lênin, tính đảng công khai (đứng trên lập trường giai cấp công nhân) và tính khoa học khách quan lại thống nhất hữu cơ với nhau?',
    options: [
      'Vì giai cấp công nhân chiếm số lượng đông đảo nhất ở mọi quốc gia ngay từ thời cổ đại',
      'Vì lợi ích căn bản của giai cấp công nhân hoàn toàn phù hợp với xu hướng vận động khách quan của lịch sử tiến lên giải phóng toàn xã hội, nên triết học càng khách quan khoa học thì càng cách mạng',
      'Vì tính đảng trong Triết học Mác - Lênin đồng nghĩa với việc tuân thủ mệnh lệnh hành chính chủ quan của cá nhân lãnh tụ',
      'Vì Triết học Mác - Lênin chỉ chọn lọc những sự thật nào có lợi trước mắt và bỏ qua những quy luật bất lợi'
    ],
    correctIndex: 1,
    keyword: 'Thống nhất Tính khoa học & Tính cách mạng (tính đảng) <= Lợi ích giai cấp công nhân thuận chiều quy luật lịch sử',
    explanation:
      'Khác với các giai cấp bóc lột lỗi thời thường phải bóp méo sự thật để duy trì đặc quyền đi ngược tiến trình lịch sử, giai cấp công nhân hiện đại chỉ có thể tự giải phóng mình khi đồng thời giải phóng toàn xã hội khỏi áp bức bóc lột — lợi ích căn bản của họ trùng khít với quy luật phát triển khách quan của lịch sử. Vì vậy, trong Triết học Mác - Lênin, tính khoa học càng cao, càng nghiêm túc thì tính đảng, tính cách mạng càng triệt để.',
    trapWarning:
      'Các học giả tư sản thường lập luận "đã có tính giai cấp/tính đảng thì mất khách quan khoa học" — nhớ luận cứ phản bác cốt lõi là sự thống nhất giữa lợi ích giai cấp vô sản với quy luật phát triển khách quan của lịch sử.',
    difficulty: 'nang-cao'
  },
  {
    id: 'c1-53',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Giai đoạn V.I. Lênin phát triển Triết học Mác',
    question: 'V.I. Lênin đã bảo vệ và phát triển sáng tạo Triết học Mác trong bối cảnh lịch sử thế giới cuối thế kỷ XIX - đầu thế kỷ XX có đặc điểm nổi bật nào?',
    options: [
      'Chủ nghĩa tư bản chuyển từ tự do cạnh tranh sang giai đoạn độc quyền (đế quốc chủ nghĩa), trung tâm cách mạng chuyển sang nước Nga, đồng thời xuất hiện những phát minh mới trong vật lý học và sự tấn công của chủ nghĩa cơ hội, xét lại',
      'Chủ nghĩa tư bản mới bắt đầu tích lũy nguyên thủy ở Tây Âu và giai cấp công nhân chưa hình thành chính đảng độc lập',
      'Hệ thống xã hội chủ nghĩa thế giới đã hình thành rộng khắp từ Đông Âu sang châu Á và bước vào cuộc cách mạng công nghiệp 4.0',
      'Khoa học tự nhiên hoàn toàn đình trệ không có phát minh mới nào kể từ sau thời đại của Newton và Darwin'
    ],
    correctIndex: 0,
    keyword: 'Bối cảnh thời Lênin (cuối TK XIX - đầu TK XX) = CNTB độc quyền + Cách mạng Nga + Khủng hoảng vật lý học + Chống xét lại',
    explanation:
      'Cuối thế kỷ XIX - đầu thế kỷ XX, CNTB chuyển sang giai đoạn đế quốc chủ nghĩa làm mâu thuẫn thời đại gay gắt, trung tâm cách mạng thế giới chuyển về nước Nga. Cùng lúc, những phát minh vật lý vi mô (tia X, phóng xạ, điện tử) gây ra cuộc "khủng hoảng thế giới quan trong vật lý học" bị chủ nghĩa duy tâm lợi dụng, cộng thêm chủ nghĩa xét lại trong Quốc tế II xuyên tạc chủ nghĩa Mác. Hoàn cảnh đó đòi hỏi V.I. Lênin phải bảo vệ và phát triển toàn diện Triết học Mác.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-54',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Giai đoạn V.I. Lênin phát triển Triết học Mác',
    question: 'Tác phẩm nào của V.I. Lênin (xuất bản năm 1909) đã tổng kết những thành tựu mới của khoa học tự nhiên, phê phán triệt để "chủ nghĩa duy tâm vật lý học", đưa ra định nghĩa kinh điển về phạm trù vật chất để bảo vệ chủ nghĩa duy vật biện chứng?',
    options: [
      'Nhà nước và cách mạng',
      'Làm gì?',
      'Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán',
      'Sáng kiến vĩ đại'
    ],
    correctIndex: 2,
    keyword: 'Định nghĩa Vật chất & giải quyết khủng hoảng vật lý học (1909) = Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán',
    explanation:
      'Trước sự tấn công của phái Makhơ - Avênariút (chủ nghĩa kinh nghiệm phê phán — thực chất là chủ nghĩa duy tâm chủ quan núp bóng vật lý học mới tuyên bố "vật chất tiêu tan"), V.I. Lênin viết tác phẩm "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán" (viết năm 1908, xuất bản tháng 5/1909), chỉ rõ cái tiêu tan chỉ là giới hạn hiểu biết trước đây của chúng ta về cấu trúc vật chất chứ không phải vật chất tiêu tan, đồng thời nêu định nghĩa kinh điển về vật chất.',
    trapWarning:
      'Ghi nhớ 3 tác phẩm kinh điển của Lênin hay thi nhất ở NEU: "Chủ nghĩa duy vật và chủ nghĩa kinh nghiệm phê phán" (định nghĩa vật chất); "Bút ký triết học" (phát triển phép biện chứng); "Sáng kiến vĩ đại" (định nghĩa giai cấp).',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-55',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Giai đoạn V.I. Lênin phát triển Triết học Mác',
    question: 'Trong tác phẩm nào (1914 - 1916), V.I. Lênin đã tập trung nghiên cứu sâu sắc và phát triển phép biện chứng duy vật, chỉ ra quy luật thống nhất và đấu tranh của các mặt đối lập là "hạt nhân" của phép biện chứng?',
    options: [
      'Bút ký triết học',
      'Chủ nghĩa đế quốc, giai đoạn tột cùng của chủ nghĩa tư bản',
      'Bệnh ấu trĩ "tả khuynh" trong phong trào cộng sản',
      'Bàn về quyền tự quyết dân tộc'
    ],
    correctIndex: 0,
    keyword: 'Bút ký triết học (1914 - 1916) = Phát triển Phép biện chứng duy vật ("hạt nhân" quy luật mâu thuẫn)',
    explanation:
      'Trong "Bút ký triết học" (1914 - 1916), V.I. Lênin đặc biệt chú trọng nghiên cứu phép biện chứng (qua việc phê phán, cải tạo phép biện chứng của Hegel), phát triển hệ thống các nguyên lý, quy luật, phạm trù, sự thống nhất giữa phép biện chứng, logic học và lý luận nhận thức, đồng thời khẳng định ngắn gọn: có thể định nghĩa phép biện chứng là học thuyết về sự thống nhất của các mặt đối lập (hạt nhân của phép biện chứng).',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-56',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Đối tượng và chức năng của Triết học Mác - Lênin',
    question: 'Đối tượng nghiên cứu của Triết học Mác - Lênin được xác định chính xác là gì?',
    options: [
      'Nghiên cứu toàn bộ các quy luật kinh tế đặc thù của phương thức sản xuất tư bản chủ nghĩa và xã hội chủ nghĩa',
      'Nghiên cứu những quy luật vận động riêng biệt của giới tự nhiên vô sinh, hữu sinh và cấu trúc nguyên tử',
      'Chỉ nghiên cứu các quy luật phát triển của xã hội loài người và con đường đấu tranh giai cấp của giai cấp vô sản',
      'Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật vận động, phát triển chung nhất của tự nhiên, xã hội và tư duy'
    ],
    correctIndex: 3,
    keyword: 'Đối tượng Triết học Mác - Lênin = Quan hệ VC-YT (trên lập trường DVBC) + Quy luật CHUNG NHẤT của TN, XH, TD',
    explanation:
      'Theo Giáo trình Bộ GD&ĐT 2021, đối tượng nghiên cứu của Triết học Mác - Lênin gồm hai nội dung gắn kết chặt chẽ: tiếp tục giải quyết mối quan hệ giữa tồn tại và tư duy (vật chất và ý thức) trên lập trường duy vật biện chứng triệt để, và nghiên cứu những quy luật vận động, phát triển chung nhất của cả ba lĩnh vực: tự nhiên, xã hội và tư duy.',
    trapWarning:
      'Đề NEU thường cắt bớt 1 trong 3 lĩnh vực (ví dụ chỉ ghi "quy luật chung nhất của tự nhiên và xã hội" mà bỏ quên "tư duy") hoặc đổi chữ "chung nhất" thành "tất cả các quy luật" — phải đủ cả 3: tự nhiên, xã hội và tư duy!',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-57',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Đối tượng và chức năng của Triết học Mác - Lênin',
    question: 'Điểm phân biệt ranh giới rõ ràng nhất về đối tượng nghiên cứu giữa Triết học Mác - Lênin với các ngành khoa học cụ thể (như Kinh tế học, Tài chính - Ngân hàng, Vật lý học, Sinh học) là gì?',
    options: [
      'Các khoa học cụ thể chỉ mô tả hiện tượng bên ngoài, còn chỉ có Triết học Mác - Lênin mới nghiên cứu bản chất và quy luật',
      'Các khoa học cụ thể nghiên cứu những quy luật riêng, đặc thù trong từng lĩnh vực xác định; còn Triết học Mác - Lênin nghiên cứu những quy luật chung nhất tác động phổ biến trong cả tự nhiên, xã hội và tư duy',
      'Triết học Mác - Lênin sử dụng tư duy trừu tượng, còn các khoa học cụ thể chỉ sử dụng quan sát cảm tính mà không có lý luận',
      'Các khoa học cụ thể mang tính khách quan, còn Triết học Mác - Lênin chỉ phản ánh ước muốn chủ quan của con người'
    ],
    correctIndex: 1,
    keyword: 'Khoa học cụ thể = Quy luật RIÊNG / ĐẶC THÙ từng lĩnh vực; Triết học Mác - Lênin = Quy luật CHUNG NHẤT cả 3 lĩnh vực',
    example:
      'Kinh tế học vi mô ở NEU nghiên cứu quy luật cung - cầu, chi phí cận biên (quy luật đặc thù kinh tế thị trường); còn quy luật lượng - chất hay mâu thuẫn của Triết học Mác - Lênin tác động trong cả vật lý, sinh học, kinh tế thị trường lẫn quá trình học tập tư duy.',
    explanation:
      'Mọi khoa học đều đi tìm bản chất và quy luật khách quan, đều vận dụng tư duy trừu tượng. Ranh giới phân định nằm ở phạm vi tác động của quy luật: khoa học cụ thể khám phá quy luật riêng/đặc thù của một miền hiện thực nhất định, còn Triết học Mác - Lênin khám phá những quy luật vận động, phát triển chung nhất xuyên suốt tự nhiên, xã hội và tư duy.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-58',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Đối tượng và chức năng của Triết học Mác - Lênin',
    question: 'Triết học Mác - Lênin có nhiều chức năng, nhưng hai chức năng cơ bản nhất, xuyên suốt nhất là gì?',
    options: [
      'Chức năng giải trí tinh thần và chức năng điều chỉnh hành vi pháp lý bắt buộc',
      'Chức năng thế giới quan và chức năng phương pháp luận',
      'Chức năng dự báo định lượng kinh tế và chức năng sáng tạo hình tượng thẩm mỹ',
      'Chức năng tích lũy số liệu thống kê và chức năng kiểm định thực nghiệm phòng thí nghiệm'
    ],
    correctIndex: 1,
    keyword: '2 chức năng cơ bản nhất của Triết học Mác - Lênin = Thế giới quan + Phương pháp luận',
    explanation:
      'Cũng như mọi hệ thống triết học nhưng ở trình độ khoa học và cách mạng cao nhất, Triết học Mác - Lênin thực hiện nhiều chức năng khác nhau (nhận thức, giáo dục, dự báo, phê phán...), song hai chức năng cơ bản, bao trùm và thống nhất hữu cơ nhất là chức năng thế giới quan (thế giới quan duy vật biện chứng) và chức năng phương pháp luận (phương pháp luận biện chứng duy vật).',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-59',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Đối tượng và chức năng của Triết học Mác - Lênin',
    question: 'Chức năng thế giới quan của Triết học Mác - Lênin thể hiện vai trò như thế nào đối với con người?',
    options: [
      'Cung cấp sẵn lời giải chi tiết cho mọi bài toán kỹ thuật, kế toán và lập trình phần mềm cụ thể mà không cần học chuyên ngành',
      'Khuyên con người thụ động chấp nhận số phận vì mọi quy luật khách quan đều không thể can thiệp',
      'Thay thế hoàn toàn vai trò của pháp luật, đạo đức và nghệ thuật trong đời sống tinh thần xã hội',
      'Giúp con người nhận thức đúng đắn thế giới và vị trí, vai trò cải tạo thế giới của bản thân; hình thành nhân sinh quan cách mạng, niềm tin khoa học và thái độ sống tích cực'
    ],
    correctIndex: 3,
    keyword: 'Chức năng TGQ = Định hướng nhận thức đúng thế giới & vị trí con người + Bồi dưỡng nhân sinh quan, niềm tin khoa học',
    explanation:
      'Thế giới quan duy vật biện chứng định hướng cho con người nhận thức đúng bản chất thế giới khách quan và sức mạnh cải tạo thế giới của hoạt động thực tiễn con người. Từ đó nó nâng cao vai trò tích cực, sáng tạo của chủ thể, hình thành nhân sinh quan cộng sản chủ nghĩa, lý tưởng sống cao đẹp, đồng thời là cơ sở khoa học để đấu tranh chống thế giới quan duy tâm, tôn giáo phản khoa học và thái độ bi quan, hoài nghi.',
    trapWarning:
      'Nhớ nguyên tắc của thầy Thuân: Triết học Mác - Lênin định hướng thế giới quan và phương pháp luận, KHÔNG BAO GIỜ là "chiếc chìa khóa vạn năng cung cấp sẵn đáp số cụ thể thay cho khoa học chuyên ngành"!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-60',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Đối tượng và chức năng của Triết học Mác - Lênin',
    question: 'Khái niệm "phương pháp luận" được định nghĩa chuẩn xác nhất như thế nào?',
    options: [
      'Là một thủ thuật hoặc quy trình thao tác kỹ thuật cụ thể để giải quyết một công việc sự vụ đơn lẻ',
      'Là bản tổng hợp số liệu khảo sát thực địa thu thập được bằng bảng hỏi xã hội học',
      'Là lý luận về hệ thống phương pháp; là hệ thống các quan điểm, nguyên tắc xuất phát chỉ đạo chủ thể trong việc xác định phạm vi, tìm tòi, xây dựng, lựa chọn và vận dụng các phương pháp',
      'Là tập hợp những thói quen ứng xử tự phát được truyền miệng từ thế hệ này sang thế hệ khác'
    ],
    correctIndex: 2,
    keyword: 'Phương pháp luận = Lý luận về phương pháp (hệ thống nguyên tắc chỉ đạo tìm tòi, lựa chọn, vận dụng phương pháp)',
    explanation:
      'Cần phân biệt rõ "phương pháp" (cách thức, thao tác cụ thể để đạt mục đích) với "phương pháp luận": Phương pháp luận là lý luận về phương pháp, là hệ thống các quan điểm, nguyên tắc xuất phát có vai trò chỉ đạo việc tìm tòi, xây dựng, lựa chọn và vận dụng các phương pháp trong nhận thức và thực tiễn đạt hiệu quả tối ưu.',
    trapWarning:
      'Đừng đánh đồng "Phương pháp luận" với "Phương pháp cụ thể"! Phương pháp cụ thể trả lời "làm thao tác gì?", còn phương pháp luận là hệ thống nguyên tắc lý luận chỉ đạo việc chọn và dùng các phương pháp đó.',
    difficulty: 'co-ban'
  },
  {
    id: 'c1-61',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Đối tượng và chức năng của Triết học Mác - Lênin',
    question: 'Xét theo phạm vi bao quát của các cấp độ phương pháp luận, phương pháp luận của Triết học Mác - Lênin thuộc cấp độ nào và có mối quan hệ ra sao với các phương pháp chuyên ngành?',
    options: [
      'Là phương pháp luận chung nhất định hướng cho nhận thức và thực tiễn ở mọi lĩnh vực, nhưng không thay thế cho phương pháp luận ngành và các phương pháp nghiên cứu chuyên ngành cụ thể',
      'Là phương pháp luận chuyên ngành chỉ áp dụng riêng trong lĩnh vực chính trị học và công tác xây dựng Đảng',
      'Là phương pháp luận chung nhất nên có thể thay thế hoàn toàn cho các phương pháp kinh tế lượng, kiểm toán và thực nghiệm vật lý',
      'Là phương pháp luận cấp thấp nhất, hoàn toàn phụ thuộc vào quy trình kỹ thuật của từng ngành nghề'
    ],
    correctIndex: 0,
    keyword: 'Triết học Mác - Lênin = Phương pháp luận CHUNG NHẤT (định hướng, KHÔNG thay thế phương pháp chuyên ngành)',
    example:
      'Khi phân tích lạm phát ở Việt Nam, sinh viên NEU phải kết hợp phương pháp luận biện chứng duy vật (xem xét toàn diện, lịch sử - cụ thể) với các mô hình kinh tế vĩ mô, kinh tế lượng chuyên ngành chứ không thể lấy câu chữ triết học thay cho số liệu CPI, cung tiền M2.',
    explanation:
      'Hệ thống phương pháp luận gồm 3 cấp độ: phương pháp luận ngành/bộ môn, phương pháp luận chung (cho một nhóm ngành) và phương pháp luận chung nhất (phương pháp luận triết học). Triết học Mác - Lênin đóng vai trò phương pháp luận chung nhất, soi đường cho các cấp độ kia nhưng tuyệt nhiên không làm thay hay xóa bỏ tính độc lập của phương pháp chuyên ngành.',
    trapWarning:
      'Tuyệt đối hóa vai trò của triết học (tưởng có triết học là khỏi cần học chuyên môn cụ thể) hay phủ nhận vai trò triết học (chủ nghĩa thực chứng hẹp hòi, coi thường lý luận) đều là hai thái cực sai lầm!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-62',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Vai trò của Triết học Mác - Lênin hiện nay',
    question: 'Trong học tập và vận dụng Triết học Mác - Lênin, nếu một chủ thể chỉ học thuộc lòng câu chữ trong sách kinh điển rồi áp dụng rập khuôn máy móc vào mọi nơi, mọi lúc bất chấp điều kiện thực tiễn lịch sử - cụ thể đã biến đổi thì người đó mắc phải căn bệnh nào?',
    options: [
      'Bệnh kinh nghiệm chủ nghĩa thuần túy (coi thường lý luận khái quát)',
      'Thuyết hoài nghi bất khả tri',
      'Chủ nghĩa thực dụng vô nguyên tắc',
      'Bệnh giáo điều, kinh viện, tách rời lý luận khỏi thực tiễn'
    ],
    correctIndex: 3,
    keyword: 'Rập khuôn sách vở, xa rời điều kiện lịch sử - cụ thể = Bệnh GIÁO ĐIỀU (đối lập với Bệnh KINH NGHIỆM)',
    explanation:
      'C. Mác, Ph. Ăngghen và V.I. Lênin luôn nhấn mạnh học thuyết của các ông không phải là giáo điều chết cứng để học thuộc lòng mà là kim chỉ nam cho hành động. Việc tách rời lý luận khỏi thực tiễn, bê nguyên xi mô hình hoặc câu chữ áp đặt bất chấp hoàn cảnh lịch sử - cụ thể chính là bệnh giáo điều. Ngược lại, tuyệt đối hóa kinh nghiệm vụn vặt mà coi nhẹ lý luận khoa học là bệnh kinh nghiệm.',
    trapWarning:
      'Cặp đôi bệnh phương pháp luận rất hay hỏi đối chiếu ở NEU: Coi nhẹ lý luận, chỉ tin kinh nghiệm cảm tính = Bệnh kinh nghiệm; Coi nhẹ thực tiễn biến đổi, rập khuôn sách vở/mô hình ngoại lai = Bệnh giáo điều!',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-63',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Vai trò của Triết học Mác - Lênin hiện nay',
    question: 'Đứng trên lập trường phương pháp luận của Triết học Mác - Lênin, sự sụp đổ của chế độ xã hội chủ nghĩa ở Liên Xô và Đông Âu cuối thế kỷ XX cần được nhận thức đúng đắn như thế nào?',
    options: [
      'Đó là bằng chứng chứng tỏ toàn bộ học thuyết Mác - Lênin đã hoàn toàn sai lầm ngay từ khi mới ra đời ở thế kỷ XIX',
      'Đó là kết quả tất yếu chứng minh chủ nghĩa tư bản là hình thái vĩnh hằng cuối cùng không còn bất kỳ mâu thuẫn nào của lịch sử',
      'Đó là sự sụp đổ của một mô hình chủ nghĩa xã hội hiện thực giáo điều, quan liêu bao cấp, vi phạm quy luật khách quan chứ không phải sự sụp đổ của bản chất khoa học, cách mạng của chủ nghĩa Mác - Lênin',
      'Đó chỉ là hiện tượng ngẫu nhiên thuần túy do điều kiện thời tiết và địa lý tự nhiên khắc nghiệt ở khu vực Đông Âu gây ra'
    ],
    correctIndex: 2,
    keyword: 'Sụp đổ Liên Xô - Đông Âu = Sụp đổ MỘT MÔ HÌNH giáo điều, chủ quan duy ý chí (KHÔNG phải sự cáo chung của CN Mác - Lênin)',
    explanation:
      'Sự sụp đổ ở Liên Xô và Đông Âu bắt nguồn từ việc duy trì quá lâu mô hình kế hoạch hóa tập trung quan liêu bao cấp xơ cứng, bệnh chủ quan duy ý chí, giáo điều, xa rời thực tiễn và những sai lầm nghiêm trọng trong đường lối cải tổ, phản bội nguyên tắc Mác - Lênin (chưa kể sự chống phá từ bên ngoài). Sự thất bại của một mô hình vận dụng sai quy luật càng khẳng định yêu cầu phải nắm vững đúng bản chất khoa học, cách mạng và phát triển sáng tạo Triết học Mác - Lênin như công cuộc Đổi mới thành công ở Việt Nam.',
    difficulty: 'nang-cao'
  },
  {
    id: 'c1-64',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Vai trò của Triết học Mác - Lênin hiện nay',
    question: 'Trong bối cảnh cuộc Cách mạng công nghiệp lần thứ tư (4.0), trí tuệ nhân tạo (AI), kinh tế số và toàn cầu hóa sâu rộng hiện nay, Triết học Mác - Lênin giữ vai trò gì nổi bật?',
    options: [
      'Trở nên lỗi thời và cần được thay thế hoàn toàn bằng khoa học dữ liệu và các thuật toán học máy (Machine Learning)',
      'Là cơ sở thế giới quan và phương pháp luận khoa học để phân tích bản chất các biến đổi thời đại, nhận diện đúng các mâu thuẫn xã hội mới và định hướng phát triển công nghệ vì sự giải phóng, phát triển toàn diện con người',
      'Kêu gọi con người từ bỏ công nghệ hiện đại để quay về nền kinh tế tự cung tự cấp nhằm bảo vệ môi trường tự nhiên',
      'Đóng vai trò trực tiếp viết mã nguồn phần mềm và thiết kế vi mạch bán dẫn thay cho các kỹ sư công nghệ thông tin'
    ],
    correctIndex: 1,
    keyword: 'Thời đại CMCN 4.0 & Toàn cầu hóa = Cơ sở TGQ & PPL phân tích xu hướng, mâu thuẫn thời đại và định hướng phát triển vì con người',
    example:
      'Trước làn sóng AI tạo sinh (Generative AI), phương pháp luận biện chứng duy vật giúp sinh viên NEU không rơi vào hai cực đoan: không thần thánh hóa AI rằng AI có "ý thức tự chủ thay thế hoàn toàn con người", cũng không bài xích công nghệ mà chủ động làm chủ AI như công cụ nâng cao năng suất lao động.',
    explanation:
      'Cuộc CMCN 4.0 và toàn cầu hóa làm lực lượng sản xuất biến đổi nhảy vọt, đồng thời làm nảy sinh nhiều vấn đề toàn cầu và mâu thuẫn xã hội gay gắt (phân cực giàu nghèo, khủng hoảng sinh thái, tha hóa số, xung đột địa chính trị). Triết học Mác - Lênin cung cấp thế giới quan duy vật và phép biện chứng để phân tích đúng xu hướng phát triển xã hội, tránh bệnh sùng bái kỹ thuật (kỹ trị) hoặc bi quan cực đoan, đặt con người vào vị trí trung tâm và mục tiêu của sự phát triển.',
    trapWarning:
      'Bẫy hiện đại: "Thời đại AI và Big Data có thể dự báo mọi thứ nên không còn cần tư duy lý luận triết học" — dữ liệu lớn nếu thiếu thế giới quan và phương pháp luận đúng sẽ dẫn tới sai lệch nhận thức và khủng hoảng giá trị nhân văn.',
    difficulty: 'van-dung'
  },
  {
    id: 'c1-65',
    kind: 'mcq',
    chapter: 'chuong-1',
    lessonId: 'lesson-02',
    topic: 'Vai trò của Triết học Mác - Lênin hiện nay',
    question: 'Đối với sự nghiệp Đổi mới toàn diện ở Việt Nam từ Đại hội VI (1986) của Đảng đến nay, Triết học Mác - Lênin thể hiện vai trò cốt lõi nào?',
    options: [
      'Là cơ sở lý luận khoa học trực tiếp cho công cuộc đổi mới tư duy (trước hết là tư duy kinh tế), tôn trọng quy luật khách quan, xuất phát từ thực tiễn Việt Nam để xây dựng kinh tế thị trường định hướng xã hội chủ nghĩa',
      'Là bộ quy tắc cố định yêu cầu Việt Nam phải giữ nguyên cơ chế kế hoạch hóa tập trung bao cấp và xóa bỏ ngay lập tức mọi thành phần kinh tế tư nhân',
      'Chỉ có ý nghĩa tham khảo về mặt lịch sử tư tưởng chứ không liên quan đến hoạch định đường lối phát triển kinh tế - xã hội hiện nay',
      'Cung cấp mô hình phát triển có sẵn từ nước ngoài để sao chép nguyên bản vào điều kiện kinh tế Việt Nam mà không cần tổng kết thực tiễn'
    ],
    correctIndex: 0,
    keyword: 'Vai trò ở Việt Nam (từ Đổi mới 1986) = Cơ sở lý luận khoa học đổi mới tư duy + Nhìn thẳng vào sự thật, tôn trọng quy luật khách quan',
    explanation:
      'Cùng với tư tưởng Hồ Chí Minh, chủ nghĩa Mác - Lênin (với hạt nhân lý luận là Triết học Mác - Lênin) là nền tảng tư tưởng, kim chỉ nam cho hành động của Đảng và cách mạng Việt Nam. Đại hội VI (1986) mở đầu công cuộc Đổi mới chính từ việc vận dụng đúng thế giới quan duy vật và phép biện chứng: "nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật", khắc phục bệnh chủ quan duy ý chí, tôn trọng quy luật khách quan (đặc biệt là quy luật quan hệ sản xuất phù hợp với trình độ phát triển của lực lượng sản xuất) để phát triển nền kinh tế thị trường định hướng XHCN.',
    trapWarning:
      'Ghi nhớ: Đổi mới ở Việt Nam KHÔNG phải là từ bỏ chủ nghĩa Mác - Lênin, mà là trở về đúng bản chất khoa học, cách mạng, thực tiễn của chủ nghĩa Mác - Lênin và vận dụng sáng tạo vào điều kiện cụ thể của Việt Nam!',
    difficulty: 'van-dung'
  }
];
