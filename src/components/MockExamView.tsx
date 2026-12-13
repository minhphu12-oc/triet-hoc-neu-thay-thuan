import React, { useState, useEffect, useMemo } from 'react';
import {
  ChapterId,
  ExamHistoryItem,
  ExamPreset,
  LessonId,
  QuizQuestion,
} from '../types/study';
import {
  EXAM_PRESETS,
  buildExamQuestions,
  buildRandomExamQuestions,
  CHAPTER_SHORT_LABELS,
} from '../data';
import { QuestionExplanationBox } from './QuestionExplanationBox';
import {
  Timer,
  Flag,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Award,
} from 'lucide-react';

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  allQuestions: QuizQuestion[];
  onSaveExamResult: (
    item: ExamHistoryItem,
    wrongAnswers: { questionId: string; selectedIndex: number }[],
    allAttempted: { questionId: string; selectedIndex: number; isCorrect: boolean }[]
  ) => void;
  onOpenLesson: (lessonId: LessonId) => void;
}

type ExamStage = 'lobby' | 'running' | 'review';
type ReviewFilter = 'wrong' | 'unanswered' | 'correct' | 'all';

export const MockExamView: React.FC<Props> = ({
  allQuestions,
  onSaveExamResult,
  onOpenLesson,
}) => {
  const [stage, setStage] = useState<ExamStage>('lobby');
  const [examTitle, setExamTitle] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(3000);
  const [initialSeconds, setInitialSeconds] = useState(3000);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('wrong');

  // Custom random exam generator settings
  const [customCount, setCustomCount] = useState<number>(80);
  const [customMinutes, setCustomMinutes] = useState<number>(50);
  const [customIncludeTF, setCustomIncludeTF] = useState<boolean>(true);

  const startExamWithList = (title: string, list: QuizQuestion[], minutes: number) => {
    setExamTitle(title);
    setQuestions(list);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setSecondsLeft(minutes * 60);
    setInitialSeconds(minutes * 60);
    setStage('running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPreset = (preset: ExamPreset) => {
    const list = buildExamQuestions(preset, allQuestions);
    startExamWithList(preset.title, list, preset.durationMinutes);
  };

  const handleStartCustom = () => {
    const chapters: ChapterId[] = ['chuong-1', 'chuong-2a', 'chuong-2b', 'chuong-3'];
    const list = buildRandomExamQuestions(
      allQuestions,
      customCount,
      chapters,
      customIncludeTF
    );
    startExamWithList(
      `Đề Trộn Ngẫu Nhiên (${list.length} câu / ${customMinutes} phút)`,
      list,
      customMinutes
    );
  };

  const submitExam = () => {
    let correctCount = 0;
    const wrongList: { questionId: string; selectedIndex: number }[] = [];
    const attemptedList: {
      questionId: string;
      selectedIndex: number;
      isCorrect: boolean;
    }[] = [];
    const wrongIds: string[] = [];

    for (const q of questions) {
      const sel = answers[q.id];
      if (sel !== undefined) {
        const ok = sel === q.correctIndex;
        attemptedList.push({ questionId: q.id, selectedIndex: sel, isCorrect: ok });
        if (ok) {
          correctCount++;
        } else {
          wrongList.push({ questionId: q.id, selectedIndex: sel });
          wrongIds.push(q.id);
        }
      } else {
        wrongIds.push(q.id);
      }
    }

    const score10 =
      questions.length > 0
        ? Math.round((correctCount / questions.length) * 1000) / 100
        : 0;

    const historyItem: ExamHistoryItem = {
      id: `exam-${Date.now()}`,
      presetTitle: examTitle,
      completedAt: new Date().toISOString(),
      totalQuestions: questions.length,
      correctCount,
      score10,
      durationSeconds: Math.max(1, initialSeconds - secondsLeft),
      wrongQuestionIds: wrongIds,
    };

    onSaveExamResult(historyItem, wrongList, attemptedList);
    setReviewFilter(wrongList.length > 0 ? 'wrong' : 'all');
    setStage('review');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Countdown timer
  useEffect(() => {
    if (stage !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage]);

  // Auto-submit if timer hits 0
  useEffect(() => {
    if (stage === 'running' && secondsLeft === 0) {
      submitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, stage]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Summary stats for review stage
  const reviewStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    const byChapter: Record<ChapterId, { total: number; right: number }> = {
      'chuong-1': { total: 0, right: 0 },
      'chuong-2a': { total: 0, right: 0 },
      'chuong-2b': { total: 0, right: 0 },
      'chuong-3': { total: 0, right: 0 },
    };

    for (const q of questions) {
      byChapter[q.chapter].total++;
      const sel = answers[q.id];
      if (sel === undefined) {
        unanswered++;
      } else if (sel === q.correctIndex) {
        correct++;
        byChapter[q.chapter].right++;
      } else {
        wrong++;
      }
    }
    const score10 =
      questions.length > 0 ? ((correct / questions.length) * 10).toFixed(2) : '0.00';
    return { correct, wrong, unanswered, score10, byChapter };
  }, [questions, answers]);

  const filteredReviewQuestions = useMemo(() => {
    return questions
      .map((q, index) => ({ q, index }))
      .filter(({ q }) => {
        const sel = answers[q.id];
        if (reviewFilter === 'wrong') return sel !== undefined && sel !== q.correctIndex;
        if (reviewFilter === 'unanswered') return sel === undefined;
        if (reviewFilter === 'correct') return sel === q.correctIndex;
        return true;
      });
  }, [questions, answers, reviewFilter]);

  const handleRetryMissed = () => {
    const missed = questions.filter((q) => answers[q.id] !== q.correctIndex);
    if (missed.length === 0) return;
    const mins = Math.max(10, Math.ceil(missed.length * 0.75));
    startExamWithList(`Làm lại ${missed.length} câu sai & chưa làm`, missed, mins);
  };

  /* ================= STAGE 1: LOBBY ================= */
  if (stage === 'lobby') {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
            <Timer className="w-3.5 h-3.5" />
            <span>PHÒNG THI MÁY MÔ PHỎNG • ĐẠI HỌC KINH TẾ QUỐC DÂN</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
            Luyện Bộ Đề Chuẩn NEU (80 Câu / 50 Phút) & Đề Chuyên Biệt
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Sau khi nộp bài, hệ thống tự động chấm điểm thang 10, thống kê tỷ lệ đúng theo từng chương và <strong>mở chế độ Review giải thích chi tiết từng câu làm sai</strong>.
          </p>
        </div>

        {/* Custom Random Generator */}
        <div className="rounded-2xl border border-teal-200 dark:border-teal-900/70 bg-teal-50/50 dark:bg-teal-950/25 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span>Trình Sinh Đề Trộn Ngẫu Nhiên Từ Kho {allQuestions.length} Câu</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Mỗi lần bấm sẽ bốc ngẫu nhiên một đề mới hoàn toàn từ ngân hàng câu hỏi.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <select
              value={customCount}
              onChange={(e) => {
                const c = Number(e.target.value);
                setCustomCount(c);
                setCustomMinutes(c === 80 ? 50 : c === 40 ? 25 : 15);
              }}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 font-semibold"
            >
              <option value={20}>20 câu (15 phút)</option>
              <option value={40}>40 câu (25 phút)</option>
              <option value={80}>80 câu chuẩn NEU (50 phút)</option>
            </select>
            <label className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer">
              <input
                type="checkbox"
                checked={customIncludeTF}
                onChange={(e) => setCustomIncludeTF(e.target.checked)}
                className="rounded text-teal-600"
              />
              <span>Gồm cả Đúng/Sai</span>
            </label>
            <button
              type="button"
              onClick={handleStartCustom}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Bắt đầu đề ngẫu nhiên</span>
            </button>
          </div>
        </div>

        {/* Preset Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {EXAM_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between hover:border-teal-400 dark:hover:border-teal-700 transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    {preset.badge}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {preset.questionCount} câu • {preset.durationMinutes}p
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                  {preset.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {preset.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleStartPreset(preset)}
                className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-teal-600 dark:bg-slate-800 dark:hover:bg-teal-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Vào phòng thi</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ================= STAGE 2: RUNNING EXAM ================= */
  if (stage === 'running') {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    const isFlagged = q ? !!flagged[q.id] : false;

    return (
      <div className="space-y-4">
        {/* Sticky Exam Topbar */}
        <div className="sticky top-14 lg:top-4 z-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="min-w-0">
            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {examTitle}
            </div>
            <div className="text-[11px] text-slate-500">
              Đã trả lời: <strong>{answeredCount}</strong> / {questions.length} câu
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-sm font-bold ${
                secondsLeft < 180
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300 animate-pulse'
                  : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-100'
              }`}
            >
              <Timer className="w-4 h-4" />
              <span>{formatTime(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                const remaining = questions.length - answeredCount;
                if (
                  remaining > 0 &&
                  !window.confirm(
                    `Bạn còn ${remaining} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay không?`
                  )
                ) {
                  return;
                }
                submitExam();
              }}
              className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs transition-colors"
            >
              Nộp bài & Chấm điểm
            </button>
          </div>
        </div>

        {/* Main Exam Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Active Question */}
          {q && (
            <div className="lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    Câu {currentIdx + 1} / {questions.length}
                  </span>
                  <span className="text-xs text-slate-500">
                    {CHAPTER_SHORT_LABELS[q.chapter]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                    isFlagged
                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>{isFlagged ? 'Đã gắn cờ' : 'Phân vân'}</span>
                </button>
              </div>

              <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed mb-6">
                {q.kind === 'true-false' ? `[Nhận định Đúng/Sai] "${q.question}"` : q.question}
              </h2>

              <div className="space-y-2.5">
                {q.options.map((opt, oIdx) => {
                  const picked = answers[q.id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                      }
                      className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                        picked
                          ? 'border-teal-600 bg-teal-50/80 dark:bg-teal-950/40 ring-1 ring-teal-600/40'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          picked
                            ? 'bg-teal-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {q.kind === 'true-false'
                          ? oIdx === 0
                            ? 'Đ'
                            : 'S'
                          : LETTERS[oIdx]}
                      </span>
                      <span className="text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                        {opt}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" /> Câu trước
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= questions.length - 1}
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-40"
                >
                  Câu tiếp <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Question Grid Navigator */}
          <div className="lg:col-span-4 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="text-xs font-bold text-slate-700 dark:text-slate-200 mb-3">
              Bảng Điều Hướng Câu Hỏi
            </div>
            <div className="grid grid-cols-8 sm:grid-cols-10 lg:grid-cols-6 xl:grid-cols-8 gap-1.5 max-h-80 overflow-y-auto pr-1">
              {questions.map((item, idx) => {
                const done = answers[item.id] !== undefined;
                const flag = !!flagged[item.id];
                const active = idx === currentIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-8 rounded-lg font-mono text-xs font-semibold transition-all ${
                      active
                        ? 'ring-2 ring-teal-600 bg-teal-50 dark:bg-teal-950 text-teal-800 dark:text-teal-200'
                        : flag
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                        : done
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3 text-[11px] text-slate-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-teal-600 inline-block" /> Đã làm
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-amber-300 inline-block" /> Phân vân
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-200 dark:bg-slate-700 inline-block" /> Chưa làm
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ================= STAGE 3: POST-EXAM REVIEW & EXPLANATION ================= */
  return (
    <div className="space-y-6">
      {/* Score Summary Card */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
              <Award className="w-4 h-4" />
              <span>KẾT QUẢ BÀI THI & PHÂN TÍCH LỖI SAI</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {examTitle}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Thời gian hoàn thành: {formatTime(Math.max(1, initialSeconds - secondsLeft))}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs text-slate-500">Điểm quy đổi thang 10</div>
              <div className="text-3xl font-mono font-bold text-teal-600 dark:text-teal-400">
                {reviewStats.score10} <span className="text-sm font-normal text-slate-400">/ 10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics + Chapter Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 py-5 border-b border-slate-200 dark:border-slate-800 text-xs">
          <div className="rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50 p-3.5 flex items-center justify-between">
            <span className="font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> Số câu Đúng
            </span>
            <span className="text-lg font-mono font-bold text-emerald-700 dark:text-emerald-300">
              {reviewStats.correct}
            </span>
          </div>
          <div className="rounded-2xl bg-rose-50/70 dark:bg-rose-950/25 border border-rose-200/70 dark:border-rose-900/50 p-3.5 flex items-center justify-between">
            <span className="font-semibold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
              <XCircle className="w-4 h-4" /> Số câu Chọn Sai
            </span>
            <span className="text-lg font-mono font-bold text-rose-700 dark:text-rose-300">
              {reviewStats.wrong}
            </span>
          </div>
          <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 p-3.5 flex items-center justify-between">
            <span className="font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4" /> Bỏ trống chưa chọn
            </span>
            <span className="text-lg font-mono font-bold text-amber-700 dark:text-amber-300">
              {reviewStats.unanswered}
            </span>
          </div>
        </div>

        {/* Breakdown by Chapter */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 text-xs">
          {(['chuong-1', 'chuong-2a', 'chuong-2b', 'chuong-3'] as ChapterId[]).map((cid) => {
            const st = reviewStats.byChapter[cid];
            if (st.total === 0) return null;
            const pct = Math.round((st.right / st.total) * 100);
            return (
              <div
                key={cid}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 p-3"
              >
                <div className="font-semibold text-slate-700 dark:text-slate-300">
                  {CHAPTER_SHORT_LABELS[cid]}
                </div>
                <div className="text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                  {st.right}/{st.total} ({pct}%)
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {(reviewStats.wrong > 0 || reviewStats.unanswered > 0) && (
            <button
              type="button"
              onClick={handleRetryMissed}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>
                Làm lại ngay {reviewStats.wrong + reviewStats.unanswered} câu sai & bỏ trống
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setStage('lobby')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <span>Chọn bộ đề khác</span>
          </button>
        </div>
      </div>

      {/* Filter Bar for Detailed Review */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          Chi tiết Đáp án & Giải thích Lý luận Từng Câu
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'wrong' as ReviewFilter, label: `Câu làm sai (${reviewStats.wrong})` },
            {
              id: 'unanswered' as ReviewFilter,
              label: `Bỏ trống (${reviewStats.unanswered})`,
            },
            { id: 'correct' as ReviewFilter, label: `Câu đúng (${reviewStats.correct})` },
            { id: 'all' as ReviewFilter, label: `Tất cả (${questions.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setReviewFilter(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                reviewFilter === tab.id
                  ? 'bg-teal-600 text-white'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reviewed Questions List */}
      <div className="space-y-4">
        {filteredReviewQuestions.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center text-sm text-slate-500">
            Không có câu hỏi nào trong mục lọc này.
          </div>
        ) : (
          filteredReviewQuestions.map(({ q, index }) => {
            const sel = answers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-2 mb-2.5">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                    Câu {index + 1}
                  </span>
                  <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    {CHAPTER_SHORT_LABELS[q.chapter]} • {q.topic}
                  </span>
                  {sel === undefined && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Chưa chọn đáp án
                    </span>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-4">
                  {q.question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {q.options.map((opt, oIdx) => {
                    const isRight = q.correctIndex === oIdx;
                    const isPicked = sel === oIdx;
                    return (
                      <div
                        key={oIdx}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                          isRight
                            ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 font-medium'
                            : isPicked
                            ? 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30'
                            : 'border-slate-200/70 dark:border-slate-800 opacity-75'
                        }`}
                      >
                        <span className="font-mono font-bold">
                          {q.kind === 'true-false'
                            ? oIdx === 0
                              ? 'Đ.'
                              : 'S.'
                            : `${LETTERS[oIdx]}.`}
                        </span>
                        <span className="flex-1">{opt}</span>
                      </div>
                    );
                  })}
                </div>

                <QuestionExplanationBox
                  question={q}
                  selectedIndex={sel ?? null}
                  mode={sel === undefined ? 'reference' : 'feedback'}
                  onOpenLesson={onOpenLesson}
                />
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
