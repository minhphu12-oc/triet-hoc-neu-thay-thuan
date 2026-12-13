import { ExamPreset, QuizQuestion, ChapterId } from '../types/study';

export const EXAM_PRESETS: ExamPreset[] = [
  {
    id: 'neu-final-80-set-1',
    title: 'Đề Thi Máy Chuẩn NEU - Bộ Đề Số 01',
    subtitle: 'Mô phỏng 100% cấu trúc phòng máy Đại học Kinh tế Quốc dân (80 câu / 50 phút)',
    badge: 'Chuẩn thi máy NEU',
    durationMinutes: 50,
    questionCount: 80,
    mode: 'neu-80',
    setIndex: 0,
  },
  {
    id: 'neu-final-80-set-2',
    title: 'Đề Thi Máy Chuẩn NEU - Bộ Đề Số 02',
    subtitle: 'Bộ câu hỏi độc lập không trùng Đề 01, phân bổ đủ 3 chương theo ma trận đề NEU',
    badge: 'Chuẩn thi máy NEU',
    durationMinutes: 50,
    questionCount: 80,
    mode: 'neu-80',
    setIndex: 1,
  },
  {
    id: 'neu-final-80-set-3',
    title: 'Đề Thi Máy Chuẩn NEU - Bộ Đề Số 03',
    subtitle: 'Tăng cường các câu hỏi vận dụng, tình huống thực tiễn & bẫy thuật ngữ dễ nhầm',
    badge: 'Chuẩn thi máy NEU',
    durationMinutes: 50,
    questionCount: 80,
    mode: 'neu-80',
    setIndex: 2,
  },
  {
    id: 'neu-final-80-set-4',
    title: 'Đề Thi Máy Chuẩn NEU - Bộ Đề Số 04',
    subtitle: 'Đề tổng duyệt cuối kỳ kết hợp Trắc nghiệm 4 đáp án & Nhận định Đúng/Sai',
    badge: 'Tổng duyệt cuối kỳ',
    durationMinutes: 50,
    questionCount: 80,
    mode: 'neu-80',
    setIndex: 3,
  },
  {
    id: 'neu-midterm-1',
    title: 'Đề Kiểm Tra Giữa Kỳ - Chương 1 & Chương 2A',
    subtitle: 'Trọng tâm Thế giới quan, Định nghĩa vật chất Lênin, Ý thức & Hai nguyên lý',
    badge: 'Giữa kỳ / Điều kiện',
    durationMinutes: 30,
    questionCount: 40,
    mode: 'midterm',
    setIndex: 0,
  },
  {
    id: 'neu-midterm-2',
    title: 'Đề Kiểm Tra Trọng Tâm Phép Biện Chứng & Nhận Thức',
    subtitle: 'Xoáy sâu 6 cặp phạm trù, 3 quy luật cơ bản và Lý luận nhận thức duy vật biện chứng',
    badge: 'Giữa kỳ / Chuyên đề',
    durationMinutes: 30,
    questionCount: 40,
    mode: 'chapter-focus',
    focusChapter: 'chuong-2b',
    setIndex: 0,
  },
  {
    id: 'neu-chapter3-focus',
    title: 'Đề Chuyên Sâu Chủ Nghĩa Duy Vật Lịch Sử (Chương 3)',
    subtitle: 'LLSX - QHSX, CSHT - KTTT, Hình thái KT-XH, Nhà nước, Ý thức xã hội & Con người',
    badge: 'Trọng tâm Chương 3',
    durationMinutes: 30,
    questionCount: 40,
    mode: 'chapter-focus',
    focusChapter: 'chuong-3',
    setIndex: 0,
  },
  {
    id: 'thay-thuan-true-false-1',
    title: 'Đề Đặc Sản Nhận Định Đúng / Sai Thầy Thuân - Phần 1',
    subtitle: '32 câu nhận định lý luận kinh điển hay bẫy từ khóa tuyệt đối hóa nhất trên lớp',
    badge: 'Đặc sản thầy Thuân',
    durationMinutes: 25,
    questionCount: 32,
    mode: 'true-false-only',
    setIndex: 0,
  },
  {
    id: 'thay-thuan-true-false-2',
    title: 'Đề Đặc Sản Nhận Định Đúng / Sai Thầy Thuân - Phần 2',
    subtitle: '33 câu nhận định vận dụng sâu Phép biện chứng & Chủ nghĩa duy vật lịch sử',
    badge: 'Đặc sản thầy Thuân',
    durationMinutes: 25,
    questionCount: 33,
    mode: 'true-false-only',
    setIndex: 1,
  },
];

function pickSlice<T>(items: T[], count: number, offset: number): T[] {
  if (items.length === 0 || count <= 0) return [];
  const result: T[] = [];
  const start = (offset * count) % items.length;
  for (let i = 0; i < Math.min(count, items.length); i++) {
    result.push(items[(start + i) % items.length]);
  }
  return result;
}

export function buildExamQuestions(
  preset: ExamPreset,
  allQuestions: QuizQuestion[]
): QuizQuestion[] {
  const mcqs = allQuestions.filter((q) => q.kind === 'mcq');
  const tfs = allQuestions.filter((q) => q.kind === 'true-false');
  const idx = preset.setIndex ?? 0;

  if (preset.mode === 'true-false-only') {
    if (idx === 0) return tfs.slice(0, preset.questionCount);
    return tfs.slice(32, 32 + preset.questionCount);
  }

  if (preset.mode === 'midterm') {
    const c1 = mcqs.filter((q) => q.chapter === 'chuong-1');
    const c2a = mcqs.filter((q) => q.chapter === 'chuong-2a');
    return [...pickSlice(c1, 16, idx), ...pickSlice(c2a, 24, idx)];
  }

  if (preset.mode === 'chapter-focus' && preset.focusChapter) {
    const pool = allQuestions.filter((q) => q.chapter === preset.focusChapter);
    return pickSlice(pool, preset.questionCount, idx);
  }

  // Standard NEU 80-question computer exam distribution:
  // Chương 1: 14 câu (~17.5%), Chương 2A: 20 câu (25%), Chương 2B: 22 câu (27.5%), Chương 3: 24 câu (30%)
  if (idx === 3) {
    // Set 4 blends 64 high-yield MCQs + 16 True/False statements
    const c1 = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-1'), 12, 3);
    const c2a = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-2a'), 16, 3);
    const c2b = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-2b'), 18, 3);
    const c3 = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-3'), 18, 3);
    const tfMix = pickSlice(tfs, 16, 1);
    return [...c1, ...c2a, ...c2b, ...c3, ...tfMix];
  }

  const c1 = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-1'), 14, idx);
  const c2a = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-2a'), 20, idx);
  const c2b = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-2b'), 22, idx);
  const c3 = pickSlice(mcqs.filter((q) => q.chapter === 'chuong-3'), 24, idx);

  return [...c1, ...c2a, ...c2b, ...c3];
}

export function buildRandomExamQuestions(
  allQuestions: QuizQuestion[],
  count: number,
  chapters: ChapterId[],
  includeTrueFalse: boolean
): QuizQuestion[] {
  const pool = allQuestions.filter(
    (q) =>
      chapters.includes(q.chapter) &&
      (includeTrueFalse ? true : q.kind === 'mcq')
  );
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}
