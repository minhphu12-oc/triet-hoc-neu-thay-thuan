import React, { useState, useEffect } from 'react';
import { ChapterId, LessonId, NavTab } from '../types/study';
import {
  NOTEBOOK_LESSONS,
  ESSAY_TOPICS,
  CONCEPT_TRAPS,
  METHODOLOGY_DISEASES,
  CHAPTER_SHORT_LABELS,
} from '../data';
import {
  LayoutDashboard,
  BookOpenCheck,
  Sparkles,
  Timer,
  BookmarkX,
  Library,
  FileText,
  Sun,
  Moon,
  X,
  GraduationCap,
  ListTree,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Home,
} from 'lucide-react';

export type NotebookSubPage = LessonId | 'traps' | 'diseases';

interface Props {
  activeTab: NavTab;
  notebookPage: NotebookSubPage;
  selectedEssayId: string;
  practiceChapter: ChapterId | 'all';
  completedLessons: LessonId[];
  tocOpen: boolean;
  onSetTocOpen: (open: boolean) => void;
  onSelectTab: (tab: NavTab) => void;
  onSelectNotebookPage: (page: NotebookSubPage) => void;
  onSelectEssay: (essayId: string) => void;
  onSelectPracticeChapter: (chapter: ChapterId | 'all') => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  mistakeCount: number;
  totalQuestionsCount: number;
  totalEssaysCount: number;
  breadcrumbTitle: string;
  breadcrumbParent?: string;
  children: React.ReactNode;
}

export const Layout: React.FC<Props> = ({
  activeTab,
  notebookPage,
  selectedEssayId,
  practiceChapter,
  completedLessons,
  tocOpen,
  onSetTocOpen,
  onSelectTab,
  onSelectNotebookPage,
  onSelectEssay,
  onSelectPracticeChapter,
  darkMode,
  onToggleDarkMode,
  mistakeCount,
  totalQuestionsCount,
  totalEssaysCount,
  breadcrumbTitle,
  breadcrumbParent,
  children,
}) => {
  const [expandedGroup, setExpandedGroup] = useState<'notebook' | 'practice' | 'essays' | null>(
    'notebook'
  );

  // Close TOC on Escape key
  useEffect(() => {
    if (!tocOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetTocOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tocOpen, onSetTocOpen]);

  const navigateAndClose = (fn: () => void) => {
    fn();
    onSetTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const tabBgConfig: Record<
    NavTab,
    { image: string; pos: string; lightVeil: string; darkVeil: string }
  > = {
    dashboard: {
      image: '/backgrounds/bg-pastel-waves.jpg',
      pos: 'center center',
      lightVeil:
        'linear-gradient(135deg, rgba(253,246,248,0.52), rgba(242,196,179,0.28), rgba(121,199,217,0.22))',
      darkVeil: 'rgba(22, 18, 23, 0.78)',
    },
    notebook: {
      image: '/backgrounds/bg-ocean.jpg',
      pos: 'center center',
      lightVeil:
        'linear-gradient(180deg, rgba(253,248,249,0.62), rgba(250,232,238,0.54))',
      darkVeil: 'rgba(20, 18, 24, 0.82)',
    },
    practice: {
      image: '/backgrounds/bg-pastel-waves.jpg',
      pos: 'center bottom',
      lightVeil:
        'linear-gradient(135deg, rgba(254,245,243,0.60), rgba(242,189,203,0.34))',
      darkVeil: 'rgba(24, 18, 23, 0.82)',
    },
    exam: {
      image: '/backgrounds/bg-ocean.jpg',
      pos: 'center top',
      lightVeil:
        'linear-gradient(180deg, rgba(244,247,250,0.68), rgba(253,248,249,0.62))',
      darkVeil: 'rgba(18, 22, 29, 0.84)',
    },
    mistakes: {
      image: '/backgrounds/bg-pastel-waves.jpg',
      pos: 'center top',
      lightVeil:
        'linear-gradient(135deg, rgba(253,244,246,0.64), rgba(242,189,203,0.36))',
      darkVeil: 'rgba(26, 17, 22, 0.84)',
    },
    bank: {
      image: '/backgrounds/bg-ocean.jpg',
      pos: 'center bottom',
      lightVeil:
        'linear-gradient(180deg, rgba(246,251,252,0.66), rgba(253,246,248,0.62))',
      darkVeil: 'rgba(18, 23, 28, 0.84)',
    },
    essays: {
      image: '/backgrounds/bg-pastel-waves.jpg',
      pos: 'right center',
      lightVeil:
        'linear-gradient(135deg, rgba(254,247,245,0.62), rgba(242,196,179,0.34))',
      darkVeil: 'rgba(24, 18, 22, 0.82)',
    },
  };

  const activeBg = tabBgConfig[activeTab];

  return (
    <div className="relative min-h-screen flex flex-col text-slate-900 dark:text-slate-100">
      {/* Per-Section Dynamic Background Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-cover bg-no-repeat transition-all duration-500"
        style={{
          backgroundImage: `url('${activeBg.image}')`,
          backgroundPosition: activeBg.pos,
        }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 transition-all duration-500"
        style={{
          background: darkMode ? activeBg.darkVeil : activeBg.lightVeil,
        }}
      />

      {/* Sticky Minimal Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#F2BDCB]/55 dark:border-[#D98B99]/20 bg-white/85 dark:bg-[#1D1720]/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-15 py-2.5 flex items-center justify-between gap-3">
          {/* Left: Prominent Mục lục Button + Breadcrumb */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSetTocOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors shrink-0"
            >
              <ListTree className="w-4 h-4" />
              <span>Mục lục</span>
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose(() => onSelectTab('dashboard'))}
              title="Về Trang chủ"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>

            <div className="hidden sm:flex items-center gap-1.5 text-xs sm:text-sm min-w-0">
              {breadcrumbParent && (
                <>
                  <span className="text-slate-400 dark:text-slate-500 shrink-0">
                    {breadcrumbParent}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </>
              )}
              <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                {breadcrumbTitle}
              </span>
            </div>
          </div>

          {/* Right: Quick Mistake Pill & Dark Mode Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            {mistakeCount > 0 && (
              <button
                type="button"
                onClick={() => navigateAndClose(() => onSelectTab('mistakes'))}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold hover:bg-rose-100 transition-colors"
              >
                <BookmarkX className="w-3.5 h-3.5" />
                <span className="hidden xs:inline">Câu sai:</span>
                <span className="font-mono">{mistakeCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Chuyển giao diện Sáng / Tối"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile current-page sub-bar */}
        <div className="sm:hidden px-4 pb-2 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 truncate">
          {breadcrumbParent && (
            <>
              <span className="shrink-0">{breadcrumbParent}</span>
              <ChevronRight className="w-3 h-3 shrink-0" />
            </>
          )}
          <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
            {breadcrumbTitle}
          </span>
        </div>
      </header>

      {/* Slide-over Interactive Table of Contents Drawer (Mục lục) */}
      {tocOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
            onClick={() => onSetTocOpen(false)}
          />
          <aside className="relative z-50 w-full max-w-md bg-white dark:bg-slate-900 h-full flex flex-col shadow-2xl border-r border-slate-200 dark:border-slate-800">
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                    Mục lục Triết Học NEU
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    Chọn từng phần để chuyển thẳng sang trang riêng
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSetTocOpen(false)}
                aria-label="Đóng mục lục"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Drawer Body: Full Hierarchical TOC */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {/* 1. Trang chủ */}
              <button
                type="button"
                onClick={() => navigateAndClose(() => onSelectTab('dashboard'))}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'dashboard'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Trang chủ & Tổng quan</span>
                </span>
              </button>

              {/* 2. Vở Triết Thần Thánh (Expandable with all 12 Lessons + Bẫy + Bệnh) */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedGroup((g) => (g === 'notebook' ? null : 'notebook'))
                  }
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'notebook'
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Vở Triết Thần Thánh</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                      14 phần
                    </span>
                    {expandedGroup === 'notebook' ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </button>

                {expandedGroup === 'notebook' && (
                  <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                    {NOTEBOOK_LESSONS.map((lesson) => {
                      const isCurrent =
                        activeTab === 'notebook' && notebookPage === lesson.id;
                      const done = completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() =>
                            navigateAndClose(() => onSelectNotebookPage(lesson.id))
                          }
                          className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all flex items-start gap-2 ${
                            isCurrent
                              ? 'bg-teal-600 text-white font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span
                            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${
                              isCurrent
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            {String(lesson.order).padStart(2, '0')}
                          </span>
                          <span className="flex-1 leading-snug">{lesson.title}</span>
                          {done && !isCurrent && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}

                    <div className="pt-1.5 mt-1.5 border-t border-slate-100 dark:border-slate-800 space-y-1">
                      <button
                        type="button"
                        onClick={() =>
                          navigateAndClose(() => onSelectNotebookPage('traps'))
                        }
                        className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                          activeTab === 'notebook' && notebookPage === 'traps'
                            ? 'bg-teal-600 text-white'
                            : 'text-amber-800 dark:text-amber-300 bg-amber-50/70 dark:bg-amber-950/30 hover:bg-amber-100/80'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>{CONCEPT_TRAPS.length} Bẫy Thuật Ngữ Đề NEU</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          navigateAndClose(() => onSelectNotebookPage('diseases'))
                        }
                        className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                          activeTab === 'notebook' && notebookPage === 'diseases'
                            ? 'bg-teal-600 text-white'
                            : 'text-rose-800 dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/30 hover:bg-rose-100/80'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Stethoscope className="w-3.5 h-3.5" />
                          <span>{METHODOLOGY_DISEASES.length} Căn Bệnh Phương Pháp Luận</span>
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* 3. Ôn tập Quiz theo từng Chương */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedGroup((g) => (g === 'practice' ? null : 'practice'))
                  }
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'practice'
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <BookOpenCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <span>Ôn tập Quiz (Giải thích ngay)</span>
                  </span>
                  {expandedGroup === 'practice' ? (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  )}
                </button>

                {expandedGroup === 'practice' && (
                  <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs">
                    {(
                      [
                        { id: 'all', label: `Tất cả câu hỏi (${totalQuestionsCount} câu)` },
                        { id: 'chuong-1', label: 'Chương 1: Triết học & Vai trò' },
                        { id: 'chuong-2a', label: 'Chương 2A: Vật chất, Ý thức & 2 Nguyên lý' },
                        { id: 'chuong-2b', label: 'Chương 2B: Phạm trù, Quy luật & Nhận thức' },
                        { id: 'chuong-3', label: 'Chương 3: Chủ nghĩa duy vật lịch sử' },
                      ] as { id: ChapterId | 'all'; label: string }[]
                    ).map((item) => {
                      const active =
                        activeTab === 'practice' && practiceChapter === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() =>
                            navigateAndClose(() => onSelectPracticeChapter(item.id))
                          }
                          className={`w-full text-left px-3 py-2 rounded-xl transition-colors ${
                            active
                              ? 'bg-teal-600 text-white font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 4. Phòng Luyện Bộ Đề NEU */}
              <button
                type="button"
                onClick={() => navigateAndClose(() => onSelectTab('exam'))}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'exam'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Timer className="w-4 h-4" />
                  <span>Phòng Luyện Bộ Đề NEU</span>
                </span>
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                    activeTab === 'exam'
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  80c / 50p
                </span>
              </button>

              {/* 5. Sổ tay Câu sai */}
              <button
                type="button"
                onClick={() => navigateAndClose(() => onSelectTab('mistakes'))}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'mistakes'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <BookmarkX className="w-4 h-4" />
                  <span>Sổ tay Câu sai & Đánh dấu</span>
                </span>
                {mistakeCount > 0 && (
                  <span
                    className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      activeTab === 'mistakes'
                        ? 'bg-white/20 text-white'
                        : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                    }`}
                  >
                    {mistakeCount}
                  </span>
                )}
              </button>

              {/* 6. Ngân hàng Trắc nghiệm */}
              <button
                type="button"
                onClick={() => navigateAndClose(() => onSelectTab('bank'))}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === 'bank'
                    ? 'bg-teal-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Library className="w-4 h-4" />
                  <span>Ngân hàng Trắc nghiệm & Đúng/Sai</span>
                </span>
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-full ${
                    activeTab === 'bank'
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {totalQuestionsCount}
                </span>
              </button>

              {/* 7. Ngân hàng 16 Chuyên đề Tự luận (Expandable by Topic) */}
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedGroup((g) => (g === 'essays' ? null : 'essays'))
                  }
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    activeTab === 'essays'
                      ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-200'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Ngân hàng Tự luận</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      {totalEssaysCount} đề
                    </span>
                    {expandedGroup === 'essays' ? (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </button>

                {expandedGroup === 'essays' && (
                  <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                    {ESSAY_TOPICS.map((essay) => {
                      const isCurrent =
                        activeTab === 'essays' && selectedEssayId === essay.id;
                      return (
                        <button
                          key={essay.id}
                          type="button"
                          onClick={() =>
                            navigateAndClose(() => onSelectEssay(essay.id))
                          }
                          className={`w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all flex items-start gap-2 ${
                            isCurrent
                              ? 'bg-teal-600 text-white font-semibold'
                              : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span
                            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${
                              isCurrent
                                ? 'bg-white/20 text-white'
                                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                            }`}
                          >
                            Đ{String(essay.order).padStart(2, '0')}
                          </span>
                          <span className="flex-1 leading-snug">
                            {essay.title}
                            <span
                              className={`block text-[10px] mt-0.5 ${
                                isCurrent ? 'text-teal-100' : 'text-slate-400'
                              }`}
                            >
                              {CHAPTER_SHORT_LABELS[essay.chapter]} • {essay.examFrequency}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="px-5 py-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400 flex items-center justify-between">
              <span>LLNL1105 • TS. Nguyễn Văn Thuân (NEU)</span>
              <span className="font-mono">ESC để đóng</span>
            </div>
          </aside>
        </div>
      )}

      {/* Main Single-Page Viewport */}
      <main className="flex-1 w-full">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7">{children}</div>
      </main>
    </div>
  );
};
