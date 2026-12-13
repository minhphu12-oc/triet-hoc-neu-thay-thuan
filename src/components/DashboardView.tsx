import React from 'react';
import { ChapterId, LessonId, NavTab, QuizQuestion } from '../types/study';
import { StudyProgressState } from '../hooks/useStudyStore';
import {
  CHAPTER_METAS,
  NOTEBOOK_LESSONS,
  CONCEPT_TRAPS,
  ESSAY_TOPICS,
} from '../data';
import {
  Sparkles,
  BookOpenCheck,
  Timer,
  BookmarkX,
  FileText,
  ArrowRight,
  CheckCircle2,
  Target,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';

interface Props {
  allQuestions: QuizQuestion[];
  progress: StudyProgressState;
  onNavigate: (tab: NavTab) => void;
  onStartChapterPractice: (chapter: ChapterId) => void;
  onOpenLesson: (lessonId: LessonId) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<Props> = ({
  allQuestions,
  progress,
  onNavigate,
  onStartChapterPractice,
  onOpenLesson,
  onResetProgress,
}) => {
  const answeredEntries = Object.entries(progress.answeredMap);
  const answeredCount = answeredEntries.length;
  const correctCount = answeredEntries.filter(([, v]) => v.isCorrect).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const mistakeCount = Object.keys(progress.mistakes).length;
  const mcqCount = allQuestions.filter((q) => q.kind === 'mcq').length;
  const tfCount = allQuestions.filter((q) => q.kind === 'true-false').length;

  return (
    <div className="space-y-7">
      {/* Hero Header */}
      <section className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
            Đại học Kinh tế Quốc dân (NEU) • LLNL1105
          </span>
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Đề cương & Vở Triết TS. Nguyễn Văn Thuân
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5">
          Hệ thống Ôn tập & Luyện đề Triết học Mác - Lênin
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed mb-6">
          Tổng hợp trọn bộ <strong>Vở Triết Thần Thánh</strong> (từ khóa chốt 38 giây, sơ đồ tư duy, các căn bệnh phương pháp luận),{' '}
          <strong>{mcqCount} câu Trắc nghiệm 4 đáp án</strong>, <strong>{tfCount} câu Nhận định Đúng/Sai</strong> có giải thích chi tiết từng câu sai và{' '}
          <strong>{ESSAY_TOPICS.length} chuyên đề Tự luận vận dụng</strong>.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => onNavigate('notebook')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-xs transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Mở Vở Triết Thần Thánh</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('exam')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-sm font-semibold transition-colors"
          >
            <Timer className="w-4 h-4" />
            <span>Thi thử Chuẩn NEU (80 câu / 50p)</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors"
          >
            <BookOpenCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            <span>Làm Quiz Ôn tập ngay</span>
          </button>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Tiến độ câu hỏi</span>
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {answeredCount}
            <span className="text-sm font-normal text-slate-400"> / {allQuestions.length}</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Đã hoàn thành {Math.round((answeredCount / Math.max(allQuestions.length, 1)) * 100)}% ngân hàng
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Tỷ lệ chính xác</span>
            <Target className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">{accuracy}%</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {correctCount} câu trả lời đúng
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('mistakes')}
          className="text-left rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-rose-300 dark:hover:border-rose-800 p-4 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Sổ tay câu sai</span>
            <BookmarkX className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">{mistakeCount}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-1">
            <span>Bấm để review & làm lại</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('notebook')}
          className="text-left rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-300 dark:hover:border-teal-800 p-4 transition-colors"
        >
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
            <span>Vở Triết đã thuộc</span>
            <Sparkles className="w-4 h-4 text-teal-600" />
          </div>
          <div className="text-2xl font-bold text-slate-900 dark:text-white">
            {progress.completedLessons.length}
            <span className="text-sm font-normal text-slate-400"> / {NOTEBOOK_LESSONS.length}</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {CONCEPT_TRAPS.length} bẫy thuật ngữ đề NEU
          </div>
        </button>
      </section>

      {/* Progress by Chapter */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Lộ trình Ôn tập theo Cấu trúc Đề thi NEU
          </h2>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Bạn có chắc muốn đặt lại toàn bộ lịch sử làm bài không?')) {
                  onResetProgress();
                }
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-rose-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại tiến độ</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHAPTER_METAS.map((ch) => {
            const chapterQuestions = allQuestions.filter((q) => q.chapter === ch.id);
            const doneCount = chapterQuestions.filter((q) => progress.answeredMap[q.id]).length;
            const rightCount = chapterQuestions.filter(
              (q) => progress.answeredMap[q.id]?.isCorrect
            ).length;
            const pct =
              chapterQuestions.length > 0
                ? Math.round((doneCount / chapterQuestions.length) * 100)
                : 0;
            const firstLesson = NOTEBOOK_LESSONS.find((l) => l.chapter === ch.id);

            return (
              <div
                key={ch.id}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-mono font-semibold text-teal-700 dark:text-teal-400">
                      {ch.shortTitle}
                    </span>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      {ch.examWeight}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                    {ch.fullTitle}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {ch.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1.5">
                    <span>
                      Đã làm {doneCount}/{chapterQuestions.length} câu ({rightCount} đúng)
                    </span>
                    <span className="font-mono font-semibold">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-4">
                    <div
                      className="h-full bg-teal-600 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onStartChapterPractice(ch.id)}
                      className="flex-1 py-2 px-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold text-center transition-colors"
                    >
                      Luyện Quiz ({chapterQuestions.length} câu)
                    </button>
                    {firstLesson && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(firstLesson.id)}
                        className="py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
                      >
                        Đọc Vở Triết
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Quick Trap Preview & Recent Exam History */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Bẫy Thuật Ngữ Kinh Điển Trong Đề Thầy Nguyễn Văn Thuân
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notebook')}
              className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
            >
              Xem đủ {CONCEPT_TRAPS.length} bẫy →
            </button>
          </div>
          <div className="space-y-2.5">
            {CONCEPT_TRAPS.slice(0, 3).map((trap) => (
              <div
                key={trap.id}
                className="rounded-xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-3 text-xs"
              >
                <div className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                  {trap.title}
                </div>
                <p className="text-slate-600 dark:text-slate-300 mb-1">{trap.commonTrap}</p>
                <div className="text-teal-700 dark:text-teal-300 font-medium">
                  Mẹo chốt: {trap.quickTip}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                Lịch sử Thi thử Gần đây
              </h2>
              <FileText className="w-4 h-4 text-slate-400" />
            </div>

            {progress.examHistory.length === 0 ? (
              <div className="py-6 text-center text-xs text-slate-500 dark:text-slate-400">
                Bạn chưa làm đề thi thử nào. Hãy thử sức với bộ đề chuẩn phòng máy NEU 80 câu / 50 phút!
              </div>
            ) : (
              <div className="space-y-2.5">
                {progress.examHistory.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200/70 dark:border-slate-800 p-2.5 text-xs flex items-center justify-between"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                        {item.presetTitle}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        Đúng {item.correctCount}/{item.totalQuestions} câu
                      </div>
                    </div>
                    <span className="shrink-0 font-mono font-bold text-sm px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                      {item.score10.toFixed(1)}đ
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onNavigate('essays')}
            className="mt-4 w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-teal-600" />
            <span>Xem {ESSAY_TOPICS.length} Chuyên đề Tự luận & Dàn ý</span>
          </button>
        </div>
      </section>
    </div>
  );
};
