import React, { useState, useMemo } from 'react';
import { ChapterId, LessonId, QuizQuestion } from '../types/study';
import { MistakeRecord } from '../hooks/useStudyStore';
import { CHAPTER_SHORT_LABELS } from '../data';
import { QuestionExplanationBox } from './QuestionExplanationBox';
import {
  BookmarkX,
  Bookmark,
  CheckCircle2,
  Play,
  Trash2,
  BookOpenCheck,
} from 'lucide-react';

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  allQuestions: QuizQuestion[];
  mistakes: Record<string, MistakeRecord>;
  bookmarks: string[];
  onResolveMistake: (qId: string) => void;
  onClearAllMistakes: () => void;
  onToggleBookmark: (qId: string) => void;
  onRecordAnswer: (qId: string, selectedIndex: number, isCorrect: boolean) => void;
  onOpenLesson: (lessonId: LessonId) => void;
}

export const MistakeNotebookView: React.FC<Props> = ({
  allQuestions,
  mistakes,
  bookmarks,
  onResolveMistake,
  onClearAllMistakes,
  onToggleBookmark,
  onRecordAnswer,
  onOpenLesson,
}) => {
  const [tab, setTab] = useState<'mistakes' | 'bookmarks'>('mistakes');
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [drillMode, setDrillMode] = useState(false);
  const [drillAnswers, setDrillAnswers] = useState<Record<string, number>>({});

  const mistakeQuestions = useMemo(() => {
    return allQuestions
      .filter((q) => mistakes[q.id])
      .filter((q) => (chapterFilter === 'all' ? true : q.chapter === chapterFilter))
      .sort(
        (a, b) =>
          (mistakes[b.id]?.wrongCount ?? 0) - (mistakes[a.id]?.wrongCount ?? 0)
      );
  }, [allQuestions, mistakes, chapterFilter]);

  const bookmarkedQuestions = useMemo(() => {
    return allQuestions
      .filter((q) => bookmarks.includes(q.id))
      .filter((q) => (chapterFilter === 'all' ? true : q.chapter === chapterFilter));
  }, [allQuestions, bookmarks, chapterFilter]);

  const activeQuestions = tab === 'mistakes' ? mistakeQuestions : bookmarkedQuestions;

  const handleDrillPick = (q: QuizQuestion, idx: number) => {
    if (drillAnswers[q.id] !== undefined) return;
    const ok = idx === q.correctIndex;
    setDrillAnswers((prev) => ({ ...prev, [q.id]: idx }));
    onRecordAnswer(q.id, idx, ok);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Sổ tay Câu Sai & Câu Đánh Dấu
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Mọi câu bạn chọn sai ở phần Ôn tập hoặc Phòng thi thử đều được lưu tự động tại đây kèm lời giải để xóa triệt để lỗ hổng kiến thức.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setDrillMode((v) => !v);
                  setDrillAnswers({});
                }}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  drillMode
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-teal-600 hover:bg-teal-700 text-white'
                }`}
              >
                {drillMode ? (
                  <>
                    <BookOpenCheck className="w-3.5 h-3.5" /> Chuyển sang Xem lời giải luôn
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" /> Chế độ Làm lại Xóa câu sai
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setTab('mistakes');
                setDrillAnswers({});
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                tab === 'mistakes'
                  ? 'bg-rose-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <BookmarkX className="w-3.5 h-3.5" />
              <span>Câu từng làm sai ({Object.keys(mistakes).length})</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('bookmarks');
                setDrillAnswers({});
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold ${
                tab === 'bookmarks'
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Đã đánh dấu ({bookmarks.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <select
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value as ChapterId | 'all')}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
            >
              <option value="all">Tất cả chương</option>
              <option value="chuong-1">Chương 1</option>
              <option value="chuong-2a">Chương 2A</option>
              <option value="chuong-2b">Chương 2B</option>
              <option value="chuong-3">Chương 3</option>
            </select>

            {tab === 'mistakes' && Object.keys(mistakes).length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('Xóa toàn bộ danh sách câu sai?')) {
                    onClearAllMistakes();
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 font-semibold"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Xóa hết</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* List */}
      {activeQuestions.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12 text-center space-y-2">
          <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
          <div className="text-base font-bold text-slate-900 dark:text-white">
            {tab === 'mistakes'
              ? 'Tuyệt vời! Hiện không có câu hỏi nào trong Sổ tay câu sai.'
              : 'Bạn chưa đánh dấu câu hỏi nào.'}
          </div>
          <p className="text-xs text-slate-500">
            Khi bạn làm Quiz hoặc Thi thử và chọn nhầm đáp án, câu hỏi sẽ tự động xuất hiện ở đây.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {activeQuestions.map((q) => {
            const record = mistakes[q.id];
            const drillSel = drillAnswers[q.id];
            const showExplanation = !drillMode || drillSel !== undefined;

            return (
              <div
                key={q.id}
                className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                      {CHAPTER_SHORT_LABELS[q.chapter]} • {q.topic}
                    </span>
                    {record && (
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                        Sai {record.wrongCount} lần
                      </span>
                    )}
                  </div>

                  {tab === 'mistakes' ? (
                    <button
                      type="button"
                      onClick={() => onResolveMistake(q.id)}
                      className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-semibold transition-colors"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Đã nắm vững (Xóa)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(q.id)}
                      className="text-xs text-amber-600 font-semibold hover:underline"
                    >
                      Bỏ đánh dấu
                    </button>
                  )}
                </div>

                <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white mb-4">
                  {q.question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                  {q.options.map((opt, idx) => {
                    const isTrue = q.correctIndex === idx;
                    if (drillMode) {
                      const picked = drillSel === idx;
                      let cls =
                        'border-slate-200 dark:border-slate-800 hover:border-teal-400';
                      if (drillSel !== undefined) {
                        if (isTrue)
                          cls =
                            'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/35 font-semibold';
                        else if (picked)
                          cls = 'border-rose-400 bg-rose-50/80 dark:bg-rose-950/35';
                        else cls = 'border-slate-200/60 dark:border-slate-800 opacity-65';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={drillSel !== undefined}
                          onClick={() => handleDrillPick(q, idx)}
                          className={`text-left p-3 rounded-xl border flex items-start gap-2.5 transition-all ${cls}`}
                        >
                          <span className="font-mono font-bold">
                            {q.kind === 'true-false'
                              ? idx === 0
                                ? 'Đ.'
                                : 'S.'
                              : `${LETTERS[idx]}.`}
                          </span>
                          <span className="flex-1">{opt}</span>
                        </button>
                      );
                    }

                    const wasLastWrongPick = record?.lastSelectedIndex === idx && !isTrue;
                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                          isTrue
                            ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 font-medium'
                            : wasLastWrongPick
                            ? 'border-rose-400 bg-rose-50/60 dark:bg-rose-950/25'
                            : 'border-slate-200/70 dark:border-slate-800 opacity-75'
                        }`}
                      >
                        <span className="font-mono font-bold">
                          {q.kind === 'true-false'
                            ? idx === 0
                              ? 'Đ.'
                              : 'S.'
                            : `${LETTERS[idx]}.`}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {wasLastWrongPick && (
                          <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 shrink-0">
                            Bạn từng chọn
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {showExplanation && (
                  <QuestionExplanationBox
                    question={q}
                    selectedIndex={
                      drillMode
                        ? drillSel ?? null
                        : record?.lastSelectedIndex ?? null
                    }
                    mode={drillMode ? 'feedback' : 'reference'}
                    onOpenLesson={onOpenLesson}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
