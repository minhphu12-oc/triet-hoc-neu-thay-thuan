import React from 'react';
import { NavTab, QuizQuestion } from '../types/study';
import { NotebookSubPage } from './Layout';
import { StudyProgressState } from '../hooks/useStudyStore';
import { NOTEBOOK_LESSONS, CONCEPT_TRAPS, ESSAY_TOPICS } from '../data';
import {
  Sparkles,
  BookOpenCheck,
  Timer,
  BookmarkX,
  FileText,
  Library,
  ListTree,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';

interface Props {
  allQuestions: QuizQuestion[];
  progress: StudyProgressState;
  onOpenToc: () => void;
  onNavigate: (tab: NavTab) => void;
  onOpenNotebookPage: (page: NotebookSubPage) => void;
  onResetProgress: () => void;
}

export const DashboardView: React.FC<Props> = ({
  allQuestions,
  progress,
  onOpenToc,
  onNavigate,
  onOpenNotebookPage,
  onResetProgress,
}) => {
  const answeredEntries = Object.entries(progress.answeredMap);
  const answeredCount = answeredEntries.length;
  const correctCount = answeredEntries.filter(([, v]) => v.isCorrect).length;
  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const mistakeCount = Object.keys(progress.mistakes).length;
  const mcqCount = allQuestions.filter((q) => q.kind === 'mcq').length;
  const tfCount = allQuestions.filter((q) => q.kind === 'true-false').length;

  const destinationCards: {
    title: string;
    subtitle: string;
    badge: string;
    icon: React.ReactNode;
    accent: string;
    onClick: () => void;
  }[] = [
    {
      title: 'Vở Triết Thần Thánh',
      subtitle: '12 bài ghi chép, 8 sơ đồ tư duy, 20 bẫy thuật ngữ & 9 bệnh PPL',
      badge: `${progress.completedLessons.length}/${NOTEBOOK_LESSONS.length} bài`,
      icon: <Sparkles className="w-5 h-5 text-teal-600 dark:text-teal-400" />,
      accent: 'hover:border-teal-400 dark:hover:border-teal-700',
      onClick: () => onOpenNotebookPage('lesson-01'),
    },
    {
      title: 'Ôn tập Quiz Tức thì',
      subtitle: 'Chọn đáp án xong chấm ngay, giải thích rõ lý do sai & cảnh báo bẫy',
      badge: `${allQuestions.length} câu`,
      icon: <BookOpenCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      accent: 'hover:border-emerald-400 dark:hover:border-emerald-700',
      onClick: () => onNavigate('practice'),
    },
    {
      title: 'Phòng Luyện Bộ Đề NEU',
      subtitle: '4 bộ đề chuẩn máy 80 câu / 50 phút, đề giữa kỳ & đề Đúng/Sai',
      badge: '80c / 50p',
      icon: <Timer className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />,
      accent: 'hover:border-indigo-400 dark:hover:border-indigo-700',
      onClick: () => onNavigate('exam'),
    },
    {
      title: 'Sổ tay Câu sai & Đánh dấu',
      subtitle: 'Review lại các câu đã chọn sai kèm giải thích và làm lại xóa lỗi',
      badge: `${mistakeCount} câu sai`,
      icon: <BookmarkX className="w-5 h-5 text-rose-600 dark:text-rose-400" />,
      accent: 'hover:border-rose-400 dark:hover:border-rose-700',
      onClick: () => onNavigate('mistakes'),
    },
    {
      title: 'Ngân hàng Trắc nghiệm & Đúng/Sai',
      subtitle: `Tra cứu toàn văn ${mcqCount} câu A/B/C/D & ${tfCount} câu Đúng/Sai thầy Thuân`,
      badge: `${allQuestions.length} câu`,
      icon: <Library className="w-5 h-5 text-sky-600 dark:text-sky-400" />,
      accent: 'hover:border-sky-400 dark:hover:border-sky-700',
      onClick: () => onNavigate('bank'),
    },
    {
      title: 'Ngân hàng Tự luận NEU',
      subtitle: `${ESSAY_TOPICS.length} chuyên đề trọng tâm dàn ý 4 phần + trọn bộ câu tự luận thầy Thuân`,
      badge: `${ESSAY_TOPICS.length} đề`,
      icon: <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      accent: 'hover:border-amber-400 dark:hover:border-amber-700',
      onClick: () => onNavigate('essays'),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Compact Hero Panel */}
      <section className="relative overflow-hidden rounded-3xl border border-[#F2BDCB]/70 dark:border-[#D98B99]/25 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs p-6 sm:p-7 shadow-xs">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D98B99] via-[#F2C4B3] to-[#79C7D9]" />
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
              NEU • LLNL1105
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              TS. Nguyễn Văn Thuân
            </span>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Đặt lại toàn bộ tiến độ làm bài hiện tại?')) {
                  onResetProgress();
                }
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-rose-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại tiến độ</span>
            </button>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
          Triết học Mác - Lênin • Vở Triết & Luyện Đề NEU
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-5">
          Bấm nút <strong>Mục lục</strong> bất cứ lúc nào để chọn thẳng từng bài lý thuyết, từng chương Quiz, từng đề Tự luận hoặc phòng thi 80 câu / 50 phút mà không cần cuộn trang dài.
        </p>

        {/* Compact Progress Strip + Primary TOC CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <div>
              <span className="text-slate-400 block">Đã luyện</span>
              <strong className="text-base font-mono text-slate-900 dark:text-white">
                {answeredCount}/{allQuestions.length}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Độ chính xác</span>
              <strong className="text-base font-mono text-emerald-600 dark:text-emerald-400">
                {accuracy}%
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Câu cần ôn lại</span>
              <strong className="text-base font-mono text-rose-600 dark:text-rose-400">
                {mistakeCount}
              </strong>
            </div>
            <div>
              <span className="text-slate-400 block">Bẫy thuật ngữ</span>
              <strong className="text-base font-mono text-amber-600 dark:text-amber-400">
                {CONCEPT_TRAPS.length} mục
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenToc}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold shadow-xs transition-colors"
          >
            <ListTree className="w-4 h-4" />
            <span>Mở Mục lục Chọn Phần Học</span>
          </button>
        </div>
      </section>

      {/* Clean 6-Card Direct Page Switcher Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {destinationCards.map((card) => (
          <button
            key={card.title}
            type="button"
            onClick={card.onClick}
            className={`group text-left rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 transition-all flex flex-col justify-between ${card.accent}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  {card.icon}
                </div>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {card.badge}
                </span>
              </div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white mb-1 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                {card.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {card.subtitle}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-teal-600 dark:text-teal-400">
              <span>Mở trang này</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </section>
    </div>
  );
};
