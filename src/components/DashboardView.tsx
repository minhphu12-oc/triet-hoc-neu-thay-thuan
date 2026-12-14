import React from 'react';
import { NavTab, QuizQuestion } from '../types/study';
import { NotebookSubPage } from './Layout';
import { StudyProgressState } from '../hooks/useStudyStore';
import { NOTEBOOK_LESSONS, CONCEPT_TRAPS, ESSAY_TOPICS } from '../data';
import { SwayingChristmasTree, HangingOrnament } from './NoelEffects';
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
      icon: <Sparkles className="w-5 h-5 text-[#B91C16] dark:text-[#DFCEB9]" />,
      accent: 'hover:border-[#B91C16]/60',
      onClick: () => onOpenNotebookPage('lesson-01'),
    },
    {
      title: 'Ôn tập Quiz Tức thì',
      subtitle: 'Chọn đáp án xong chấm ngay, giải thích rõ lý do sai & cảnh báo bẫy',
      badge: `${allQuestions.length} câu`,
      icon: <BookOpenCheck className="w-5 h-5 text-[#535033] dark:text-[#DFCEB9]" />,
      accent: 'hover:border-[#535033]/70',
      onClick: () => onNavigate('practice'),
    },
    {
      title: 'Phòng Luyện Bộ Đề NEU',
      subtitle: '4 bộ đề chuẩn máy 80 câu / 50 phút, đề giữa kỳ & đề Đúng/Sai',
      badge: '80c / 50p',
      icon: <Timer className="w-5 h-5 text-[#B28459]" />,
      accent: 'hover:border-[#B28459]',
      onClick: () => onNavigate('exam'),
    },
    {
      title: 'Sổ tay Câu sai & Đánh dấu',
      subtitle: 'Review lại các câu đã chọn sai kèm giải thích và làm lại xóa lỗi',
      badge: `${mistakeCount} câu sai`,
      icon: <BookmarkX className="w-5 h-5 text-[#B91C16]" />,
      accent: 'hover:border-[#B91C16]/60',
      onClick: () => onNavigate('mistakes'),
    },
    {
      title: 'Ngân hàng Trắc nghiệm & Đúng/Sai',
      subtitle: `Tra cứu toàn văn ${mcqCount} câu A/B/C/D & ${tfCount} câu Đúng/Sai thầy Thuân`,
      badge: `${allQuestions.length} câu`,
      icon: <Library className="w-5 h-5 text-[#535033] dark:text-[#DFCEB9]" />,
      accent: 'hover:border-[#535033]/70',
      onClick: () => onNavigate('bank'),
    },
    {
      title: 'Ngân hàng Tự luận (Bản Tím)',
      subtitle: `${ESSAY_TOPICS.length} câu hỏi trọng tâm chuẩn Giáo trình Triết học không chuyên mới nhất`,
      badge: `${ESSAY_TOPICS.length} câu`,
      icon: <FileText className="w-5 h-5 text-[#B28459]" />,
      accent: 'hover:border-[#B28459]',
      onClick: () => onNavigate('essays'),
    },
  ];

  return (
    <div className="space-y-5">
      {/* Cozy Noel Hero Panel with Swaying Tree & Hanging Ornaments */}
      <section className="relative overflow-hidden rounded-3xl border border-[#DFCEB9] dark:border-[#535033] bg-[#FFFDF9]/85 dark:bg-[#201D11]/85 backdrop-blur-md p-6 sm:p-7 shadow-sm">
        {/* Festive Christmas Ribbon Bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#B91C16] via-[#B28459] to-[#535033]" />

        {/* Subtle Hanging Ornaments top-right */}
        <div className="pointer-events-none absolute top-1 right-6 hidden sm:flex items-start gap-2.5 opacity-85">
          <HangingOrnament className="w-5 h-9" delay="0s" />
          <HangingOrnament className="w-4 h-7" delay="0.9s" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F8E4E2] text-[#B91C16] dark:bg-[#B91C16]/25 dark:text-[#F0C5C1] border border-[#B91C16]/20">
                NEU • LLNL1105
              </span>
              <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#FAF6F0] text-[#535033] dark:bg-[#535033]/40 dark:text-[#DFCEB9] border border-[#DFCEB9] dark:border-[#535033]">
                TS. Nguyễn Văn Thuân • Phiên bản Giáng Sinh
              </span>
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Đặt lại toàn bộ tiến độ làm bài hiện tại?')) {
                      onResetProgress();
                    }
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[#7E5736] dark:text-[#DFCEB9]/70 hover:text-[#B91C16] transition-colors ml-auto sm:ml-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Đặt lại</span>
                </button>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-[#201D11] dark:text-[#FAF6F0] mb-2 leading-snug">
              Triết học Mác - Lênin • Vở Triết & Luyện Đề NEU
            </h1>
            <p className="text-sm text-[#4F4838] dark:text-[#DFCEB9]/85 max-w-2xl leading-relaxed">
              Ôn thi cuối kỳ ấm áp mùa Noel: mở <strong>Mục lục</strong> gọn nhẹ ở góc trái để chuyển thẳng tới từng bài <strong>Vở Triết</strong>, <strong>405 câu Quiz</strong> hoặc <strong>14 câu Tự luận chuẩn Giáo trình tím</strong>.
            </p>
          </div>

          {/* Swaying Christmas Tree Mascot */}
          <div className="hidden sm:flex flex-col items-center justify-center shrink-0 pr-4 pt-3">
            <SwayingChristmasTree className="w-20 h-24 drop-shadow-sm" />
          </div>
        </div>

        {/* Progress Strip + Primary CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 mt-5 border-t border-[#DFCEB9]/70 dark:border-[#535033]/60">
          <div className="flex flex-wrap items-center gap-5 text-xs">
            <div>
              <span className="text-[#7E5736] dark:text-[#DFCEB9]/70 block">Đã luyện</span>
              <strong className="text-base font-mono text-[#201D11] dark:text-[#FAF6F0]">
                {answeredCount}/{allQuestions.length}
              </strong>
            </div>
            <div>
              <span className="text-[#7E5736] dark:text-[#DFCEB9]/70 block">Độ chính xác</span>
              <strong className="text-base font-mono text-emerald-700 dark:text-emerald-400">
                {accuracy}%
              </strong>
            </div>
            <div>
              <span className="text-[#7E5736] dark:text-[#DFCEB9]/70 block">Câu cần ôn lại</span>
              <strong className="text-base font-mono text-[#B91C16] dark:text-[#F0C5C1]">
                {mistakeCount}
              </strong>
            </div>
            <div>
              <span className="text-[#7E5736] dark:text-[#DFCEB9]/70 block">Bẫy thuật ngữ</span>
              <strong className="text-base font-mono text-[#B28459]">
                {CONCEPT_TRAPS.length} mục
              </strong>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenToc}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B91C16] hover:bg-[#9B1611] text-white text-sm font-semibold shadow-xs transition-colors"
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
            className={`group text-left rounded-2xl border border-[#DFCEB9]/90 dark:border-[#535033]/80 bg-[#FFFDF9]/85 dark:bg-[#201D11]/85 backdrop-blur-sm p-5 transition-all flex flex-col justify-between shadow-xs ${card.accent}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#FAF6F0] dark:bg-[#2E2A1A] border border-[#DFCEB9]/70 dark:border-[#535033] flex items-center justify-center">
                  {card.icon}
                </div>
                <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF6F0] dark:bg-[#2E2A1A] border border-[#DFCEB9]/70 dark:border-[#535033] text-[#535033] dark:text-[#DFCEB9]">
                  {card.badge}
                </span>
              </div>
              <h2 className="text-base font-bold text-[#201D11] dark:text-[#FAF6F0] mb-1 group-hover:text-[#B91C16] dark:group-hover:text-[#DFCEB9] transition-colors">
                {card.title}
              </h2>
              <p className="text-xs text-[#595140] dark:text-[#DFCEB9]/75 leading-relaxed">
                {card.subtitle}
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#B91C16] dark:text-[#DFCEB9]">
              <span>Mở trang này</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        ))}
      </section>
    </div>
  );
};
