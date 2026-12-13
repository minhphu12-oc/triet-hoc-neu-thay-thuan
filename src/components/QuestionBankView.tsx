import React, { useState, useMemo } from 'react';
import { ChapterId, LessonId, QuestionKind, QuizQuestion } from '../types/study';
import { CHAPTER_SHORT_LABELS, NOTEBOOK_LESSONS, normalizeVi } from '../data';
import { QuestionExplanationBox } from './QuestionExplanationBox';
import {
  Search,
  Eye,
  EyeOff,
  Bookmark,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const LETTERS = ['A', 'B', 'C', 'D'];
const PAGE_SIZE = 25;

interface Props {
  allQuestions: QuizQuestion[];
  bookmarks: string[];
  onToggleBookmark: (qId: string) => void;
  onOpenLesson: (lessonId: LessonId) => void;
}

export const QuestionBankView: React.FC<Props> = ({
  allQuestions,
  bookmarks,
  onToggleBookmark,
  onOpenLesson,
}) => {
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState<ChapterId | 'all'>('all');
  const [lesson, setLesson] = useState<LessonId | 'all'>('all');
  const [kind, setKind] = useState<QuestionKind | 'all'>('all');
  const [showAllAnswers, setShowAllAnswers] = useState(true);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const qNorm = normalizeVi(query);
    return allQuestions.filter((item) => {
      if (chapter !== 'all' && item.chapter !== chapter) return false;
      if (lesson !== 'all' && item.lessonId !== lesson) return false;
      if (kind !== 'all' && item.kind !== kind) return false;
      if (!qNorm) return true;
      const haystack = normalizeVi(
        `${item.question} ${item.options.join(' ')} ${item.keyword} ${item.topic} ${item.explanation}`
      );
      return haystack.includes(qNorm);
    });
  }, [allQuestions, query, chapter, lesson, kind]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleItems = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Ngân hàng Câu hỏi Trắc nghiệm & Nhận định Đúng/Sai
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Tra cứu toàn văn <strong>{allQuestions.length} câu hỏi</strong> kèm đáp án, từ khóa chốt 38 giây và lời giải thích chi tiết.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAllAnswers((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            {showAllAnswers ? (
              <>
                <EyeOff className="w-3.5 h-3.5" /> Ẩn đáp án để tự dò
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" /> Hiện toàn bộ đáp án & giải thích
              </>
            )}
          </button>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Tìm theo từ khóa bất kỳ (VD: Lênin, thực tại khách quan, lượng chất, cơ sở hạ tầng, tha hóa...)"
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <select
            value={chapter}
            onChange={(e) => {
              setChapter(e.target.value as ChapterId | 'all');
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 font-medium"
          >
            <option value="all">Tất cả Chương</option>
            <option value="chuong-1">Chương 1: Triết học & Vai trò</option>
            <option value="chuong-2a">Chương 2A: Vật chất, Ý thức & 2 Nguyên lý</option>
            <option value="chuong-2b">Chương 2B: Phạm trù, Quy luật & Nhận thức</option>
            <option value="chuong-3">Chương 3: Chủ nghĩa duy vật lịch sử</option>
          </select>

          <select
            value={lesson}
            onChange={(e) => {
              setLesson(e.target.value as LessonId | 'all');
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 font-medium"
          >
            <option value="all">Tất cả 12 Bài học</option>
            {NOTEBOOK_LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                Bài {String(l.order).padStart(2, '0')}: {l.title}
              </option>
            ))}
          </select>

          <select
            value={kind}
            onChange={(e) => {
              setKind(e.target.value as QuestionKind | 'all');
              setPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 font-medium"
          >
            <option value="all">Tất cả dạng câu ({allQuestions.length})</option>
            <option value="mcq">Trắc nghiệm 4 đáp án A/B/C/D</option>
            <option value="true-false">Nhận định Đúng / Sai thầy Thuân</option>
          </select>
        </div>

        <div className="text-xs text-slate-500">
          Tìm thấy <strong>{filtered.length}</strong> câu hỏi • Trang {safePage}/{totalPages}
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {visibleItems.map((q, idx) => {
          const globalNum = (safePage - 1) * PAGE_SIZE + idx + 1;
          const isOpen = showAllAnswers || !!expandedIds[q.id];
          const isBookmarked = bookmarks.includes(q.id);

          return (
            <div
              key={q.id}
              className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                    #{globalNum}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                    {CHAPTER_SHORT_LABELS[q.chapter]} • {q.topic}
                  </span>
                  {q.kind === 'true-false' && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                      Đúng / Sai
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {!showAllAnswers && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
                    >
                      {isOpen ? 'Ẩn đáp án' : 'Xem đáp án'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label="Đánh dấu câu hỏi"
                    className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        isBookmarked ? 'fill-amber-500 text-amber-500' : 'text-slate-400'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-4 leading-relaxed">
                {q.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                {q.options.map((opt, oIdx) => {
                  const isCorrect = isOpen && q.correctIndex === oIdx;
                  return (
                    <div
                      key={oIdx}
                      className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                        isCorrect
                          ? 'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 font-semibold text-emerald-950 dark:text-emerald-100'
                          : 'border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300'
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

              {isOpen && (
                <QuestionExplanationBox
                  question={q}
                  mode="reference"
                  onOpenLesson={onOpenLesson}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => {
              setPage((p) => Math.max(1, p - 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> Trang trước
          </button>
          <span className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300">
            Trang {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => {
              setPage((p) => Math.min(totalPages, p + 1));
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold disabled:opacity-40"
          >
            Trang sau <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
