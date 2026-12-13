import React from 'react';
import { QuizQuestion, LessonId } from '../types/study';
import {
  CheckCircle2,
  XCircle,
  KeyRound,
  AlertTriangle,
  Lightbulb,
  BookOpen,
} from 'lucide-react';

const LETTERS = ['A', 'B', 'C', 'D'];

interface Props {
  question: QuizQuestion;
  selectedIndex?: number | null;
  mode?: 'feedback' | 'reference';
  onOpenLesson?: (lessonId: LessonId) => void;
}

export const QuestionExplanationBox: React.FC<Props> = ({
  question,
  selectedIndex = null,
  mode = 'feedback',
  onOpenLesson,
}) => {
  const hasSelection = selectedIndex !== null && selectedIndex !== undefined && selectedIndex >= 0;
  const isCorrect = hasSelection && selectedIndex === question.correctIndex;
  const isWrong = hasSelection && selectedIndex !== question.correctIndex;

  const formatOptionLabel = (idx: number) => {
    if (question.kind === 'true-false') {
      return idx === 0 ? 'ĐÚNG' : 'SAI';
    }
    return `${LETTERS[idx]}. ${question.options[idx]}`;
  };

  return (
    <div
      className={`mt-4 rounded-2xl border p-4 sm:p-5 transition-all ${
        mode === 'reference'
          ? 'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70'
          : isCorrect
          ? 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/25'
          : isWrong
          ? 'border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20'
          : 'border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70'
      }`}
    >
      {/* Top Status Banner */}
      {mode === 'feedback' && hasSelection && (
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-200/70 dark:border-slate-800">
          {isCorrect ? (
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold text-sm">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Chính xác! Bạn đã nắm đúng bản chất câu hỏi này.</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-semibold text-sm">
              <XCircle className="w-4 h-4 shrink-0" />
              <span>Chưa chính xác — Câu này đã được lưu vào Sổ tay câu sai để bạn ôn lại.</span>
            </div>
          )}
        </div>
      )}

      {/* Side-by-side comparison when user picked wrong */}
      {isWrong && selectedIndex !== null && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3.5 text-xs">
          <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-white/90 dark:bg-slate-900 p-3">
            <div className="font-semibold text-rose-600 dark:text-rose-400 mb-0.5">
              Phương án bạn chọn (Sai):
            </div>
            <div className="text-slate-700 dark:text-slate-300 font-medium">
              {formatOptionLabel(selectedIndex)}
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-white/90 dark:bg-slate-900 p-3">
            <div className="font-semibold text-emerald-600 dark:text-emerald-400 mb-0.5">
              Đáp án chuẩn giáo trình:
            </div>
            <div className="text-slate-800 dark:text-slate-100 font-semibold">
              {formatOptionLabel(question.correctIndex)}
            </div>
          </div>
        </div>
      )}

      {/* Golden Keyword Pill */}
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-teal-100/90 text-teal-800 dark:bg-teal-950 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800/70">
          <KeyRound className="w-3.5 h-3.5 shrink-0" />
          Từ khóa chốt 38s: {question.keyword}
        </span>
      </div>

      {/* Main Explanation */}
      <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed space-y-2">
        <div>
          <span className="font-semibold text-slate-900 dark:text-white">Giải thích chi tiết: </span>
          <span>{question.explanation}</span>
        </div>
      </div>

      {/* Example if available */}
      {question.example && (
        <div className="mt-3 rounded-xl bg-white/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-3 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
          <Lightbulb className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-slate-900 dark:text-slate-100">Ví dụ minh họa thực tiễn: </strong>
            {question.example}
          </div>
        </div>
      )}

      {/* Trap Warning if available */}
      {question.trapWarning && (
        <div className="mt-2.5 rounded-xl bg-amber-50/90 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="font-semibold">Cảnh báo bẫy đề NEU: </strong>
            {question.trapWarning}
          </div>
        </div>
      )}

      {/* Jump to Sacred Notebook Lesson */}
      {onOpenLesson && (
        <div className="mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800/80 flex justify-end">
          <button
            type="button"
            onClick={() => onOpenLesson(question.lessonId)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:text-teal-800 dark:hover:text-teal-300 transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Xem lại mục này trong Vở Triết Thần Thánh →</span>
          </button>
        </div>
      )}
    </div>
  );
};
