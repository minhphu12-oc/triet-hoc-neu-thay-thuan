import React, { useState, useMemo, useEffect } from 'react';
import { ChapterId, LessonId, QuestionKind, QuizQuestion } from '../types/study';
import { CHAPTER_SHORT_LABELS, NOTEBOOK_LESSONS } from '../data';
import { QuestionExplanationBox } from './QuestionExplanationBox';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Eye,
} from 'lucide-react';

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  allQuestions: QuizQuestion[];
  initialChapter: ChapterId | 'all';
  initialLesson: LessonId | 'all';
  bookmarks: string[];
  answeredMap: Record<string, { isCorrect: boolean; selectedIndex: number }>;
  onRecordAnswer: (qId: string, selectedIndex: number, isCorrect: boolean) => void;
  onToggleBookmark: (qId: string) => void;
  onOpenLesson: (lessonId: LessonId) => void;
}

export const PracticeQuizView: React.FC<Props> = ({
  allQuestions,
  initialChapter,
  initialLesson,
  bookmarks,
  answeredMap,
  onRecordAnswer,
  onToggleBookmark,
  onOpenLesson,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(initialChapter);
  const [lessonFilter, setLessonFilter] = useState<LessonId | 'all'>(initialLesson);
  const [kindFilter, setKindFilter] = useState<QuestionKind | 'all'>('all');
  const [onlyUnanswered, setOnlyUnanswered] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Track answers within the current active practice session
  const [sessionAnswers, setSessionAnswers] = useState<Record<string, number>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reviewWrongSessionOnly, setReviewWrongSessionOnly] = useState(false);

  useEffect(() => {
    setChapterFilter(initialChapter);
  }, [initialChapter]);

  useEffect(() => {
    setLessonFilter(initialLesson);
  }, [initialLesson]);

  const baseQuestions = useMemo(() => {
    let list = allQuestions.filter((q) => {
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (lessonFilter !== 'all' && q.lessonId !== lessonFilter) return false;
      if (kindFilter !== 'all' && q.kind !== kindFilter) return false;
      if (onlyUnanswered && answeredMap[q.id] && sessionAnswers[q.id] === undefined) {
        return false;
      }
      return true;
    });

    if (shuffleSeed > 0) {
      list = [...list];
      let seed = shuffleSeed;
      for (let i = list.length - 1; i > 0; i--) {
        seed = (seed * 9301 + 49297) % 233280;
        const j = Math.floor((seed / 233280) * (i + 1));
        [list[i], list[j]] = [list[j], list[i]];
      }
    }
    return list;
  }, [
    allQuestions,
    chapterFilter,
    lessonFilter,
    kindFilter,
    onlyUnanswered,
    shuffleSeed,
    answeredMap,
    sessionAnswers,
  ]);

  const sessionWrongQuestions = useMemo(() => {
    return baseQuestions.filter(
      (q) =>
        sessionAnswers[q.id] !== undefined && sessionAnswers[q.id] !== q.correctIndex
    );
  }, [baseQuestions, sessionAnswers]);

  const activeList = reviewWrongSessionOnly ? sessionWrongQuestions : baseQuestions;
  const safeIndex = Math.min(currentIndex, Math.max(activeList.length - 1, 0));
  const currentQuestion = activeList[safeIndex];

  const sessionStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of baseQuestions) {
      const sel = sessionAnswers[q.id];
      if (sel !== undefined) {
        if (sel === q.correctIndex) correct++;
        else wrong++;
      }
    }
    return { correct, wrong, totalAttempted: correct + wrong };
  }, [baseQuestions, sessionAnswers]);

  const handleSelectOption = (optionIndex: number) => {
    if (!currentQuestion) return;
    if (sessionAnswers[currentQuestion.id] !== undefined) return; // Lock once selected in session
    const isCorrect = optionIndex === currentQuestion.correctIndex;
    setSessionAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIndex }));
    onRecordAnswer(currentQuestion.id, optionIndex, isCorrect);
  };

  const handleResetSession = () => {
    setSessionAnswers({});
    setCurrentIndex(0);
    setReviewWrongSessionOnly(false);
  };

  // Keyboard shortcuts: 1-4 to pick option, Left/Right arrows or Enter for navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLSelectElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (!currentQuestion) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (idx < currentQuestion.options.length) {
          handleSelectOption(idx);
        }
      } else if (e.key === 'ArrowRight' || e.key === 'Enter') {
        if (safeIndex < activeList.length - 1) {
          setCurrentIndex((i) => i + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (safeIndex > 0) {
          setCurrentIndex((i) => Math.max(0, i - 1));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const selectedOption = currentQuestion
    ? sessionAnswers[currentQuestion.id]
    : undefined;
  const isAnswered = selectedOption !== undefined;
  const isBookmarked = currentQuestion ? bookmarks.includes(currentQuestion.id) : false;

  return (
    <div className="space-y-5">
      {/* Top Filter & Session Control Bar */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Ôn tập Quiz Tương tác & Giải thích Tức thì
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Chọn đáp án (hoặc bấm phím <code className="font-mono">1-4</code>) để chấm điểm và xem phân tích đúng/sai ngay lập tức.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setCurrentIndex(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>Trộn thứ tự</span>
            </button>
            <button
              type="button"
              onClick={handleResetSession}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Làm mới phiên</span>
            </button>
          </div>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value as ChapterId | 'all');
              setLessonFilter('all');
              setCurrentIndex(0);
              setReviewWrongSessionOnly(false);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="all">Tất cả các Chương ({allQuestions.length} câu)</option>
            <option value="chuong-1">Chương 1: Triết học & Vai trò</option>
            <option value="chuong-2a">Chương 2A: Vật chất, Ý thức & 2 Nguyên lý</option>
            <option value="chuong-2b">Chương 2B: Phạm trù, Quy luật & Nhận thức</option>
            <option value="chuong-3">Chương 3: Chủ nghĩa duy vật lịch sử</option>
          </select>

          <select
            value={lessonFilter}
            onChange={(e) => {
              setLessonFilter(e.target.value as LessonId | 'all');
              setCurrentIndex(0);
              setReviewWrongSessionOnly(false);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="all">Tất cả 12 Bài Vở Triết</option>
            {NOTEBOOK_LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                Bài {String(l.order).padStart(2, '0')}: {l.title}
              </option>
            ))}
          </select>

          <select
            value={kindFilter}
            onChange={(e) => {
              setKindFilter(e.target.value as QuestionKind | 'all');
              setCurrentIndex(0);
              setReviewWrongSessionOnly(false);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
          >
            <option value="all">Mọi dạng câu hỏi</option>
            <option value="mcq">Trắc nghiệm 4 đáp án (A/B/C/D)</option>
            <option value="true-false">Nhận định Đúng / Sai thầy Thuân</option>
          </select>

          <label className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyUnanswered}
              onChange={(e) => {
                setOnlyUnanswered(e.target.checked);
                setCurrentIndex(0);
              }}
              className="rounded text-teal-600 focus:ring-teal-500"
            />
            <span className="font-medium">Chỉ lọc câu chưa từng làm</span>
          </label>
        </div>

        {/* Live Session Score & Quick Mistake Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Đúng: {sessionStats.correct}
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400">
              <XCircle className="w-3.5 h-3.5" /> Sai: {sessionStats.wrong}
            </span>
            <span className="text-slate-500">
              Danh sách hiện tại: <strong>{activeList.length}</strong> câu
            </span>
          </div>

          {sessionStats.wrong > 0 && (
            <button
              type="button"
              onClick={() => {
                setReviewWrongSessionOnly((v) => !v);
                setCurrentIndex(0);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-semibold transition-colors ${
                reviewWrongSessionOnly
                  ? 'bg-rose-600 text-white'
                  : 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>
                {reviewWrongSessionOnly
                  ? 'Quay lại toàn bộ câu hỏi'
                  : `Xem lại ${sessionStats.wrong} câu vừa làm sai`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Question Card */}
      {!currentQuestion ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Không có câu hỏi nào khớp với bộ lọc hiện tại.
          </p>
          <button
            type="button"
            onClick={() => {
              setChapterFilter('all');
              setLessonFilter('all');
              setKindFilter('all');
              setOnlyUnanswered(false);
              setReviewWrongSessionOnly(false);
            }}
            className="px-4 py-2 rounded-xl bg-teal-600 text-white text-xs font-semibold"
          >
            Hiển thị tất cả câu hỏi
          </button>
        </div>
      ) : (
        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
          {/* Meta Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                Câu {safeIndex + 1} / {activeList.length}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                {CHAPTER_SHORT_LABELS[currentQuestion.chapter]}
              </span>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {currentQuestion.topic}
              </span>
              {currentQuestion.kind === 'true-false' && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                  Nhận định Đúng / Sai
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onToggleBookmark(currentQuestion.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500 text-amber-500' : ''}`} />
              <span>{isBookmarked ? 'Đã lưu' : 'Đánh dấu'}</span>
            </button>
          </div>

          {/* Question Stem */}
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed mb-6">
            {currentQuestion.kind === 'true-false' ? (
              <>
                <span className="text-teal-700 dark:text-teal-400 font-bold mr-1.5">
                  [Nhận định]
                </span>
                &ldquo;{currentQuestion.question}&rdquo;
              </>
            ) : (
              currentQuestion.question
            )}
          </h2>

          {/* Options List */}
          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isTrueOption = currentQuestion.correctIndex === idx;

              let cardStyle =
                'border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-700 hover:bg-slate-50/80 dark:hover:bg-slate-800/50';
              let badgeStyle =
                'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';

              if (isAnswered) {
                if (isTrueOption) {
                  cardStyle =
                    'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 ring-1 ring-emerald-500/40';
                  badgeStyle = 'bg-emerald-600 text-white';
                } else if (isSelected && !isTrueOption) {
                  cardStyle =
                    'border-rose-400 bg-rose-50/80 dark:bg-rose-950/35 ring-1 ring-rose-400/40';
                  badgeStyle = 'bg-rose-600 text-white';
                } else {
                  cardStyle =
                    'border-slate-200/60 dark:border-slate-800/60 opacity-65';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${cardStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
                  >
                    {currentQuestion.kind === 'true-false'
                      ? idx === 0
                        ? 'Đ'
                        : 'S'
                      : LETTERS[idx]}
                  </span>
                  <div className="flex-1 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed">
                    {opt}
                  </div>
                  {isAnswered && isTrueOption && (
                    <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200">
                      Đáp án đúng
                    </span>
                  )}
                  {isAnswered && isSelected && !isTrueOption && (
                    <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200">
                      Bạn chọn
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Detailed Explanation */}
          {isAnswered && (
            <QuestionExplanationBox
              question={currentQuestion}
              selectedIndex={selectedOption}
              mode="feedback"
              onOpenLesson={onOpenLesson}
            />
          )}

          {/* Navigation Footer */}
          <div className="mt-6 pt-5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Câu trước</span>
            </button>

            <span className="text-xs text-slate-400 hidden sm:inline">
              Mẹo: Dùng phím <code className="font-mono">1-4</code> để chọn, <code className="font-mono">→</code> hoặc <code className="font-mono">Enter</code> để sang câu tiếp
            </span>

            <button
              type="button"
              disabled={safeIndex >= activeList.length - 1}
              onClick={() => setCurrentIndex((i) => Math.min(activeList.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold disabled:opacity-40 transition-colors"
            >
              <span>Câu tiếp theo</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
