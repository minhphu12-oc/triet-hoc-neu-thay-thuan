import React, { useState, useEffect, useRef } from 'react';
import { ChapterId, LessonId, NavTab } from '../types/study';
import {
  NOTEBOOK_LESSONS,
  ESSAY_TOPICS,
  CONCEPT_TRAPS,
  METHODOLOGY_DISEASES,
  CHAPTER_SHORT_LABELS,
} from '../data';
import { SnowfallOverlay, SwayingChristmasTree } from './NoelEffects';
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
  ListTree,
  ChevronDown,
  ChevronRight,
  CheckCircle2,
  AlertTriangle,
  Stethoscope,
  Home,
  Snowflake,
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
  const [expandedGroup, setExpandedGroup] = useState<
    'notebook' | 'practice' | 'essays' | null
  >(null);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Close compact TOC popover on Escape or outside click
  useEffect(() => {
    if (!tocOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSetTocOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        popoverRef.current &&
        !popoverRef.current.contains(target) &&
        triggerRef.current &&
        !triggerRef.current.contains(target)
      ) {
        onSetTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onMouseDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, [tocOpen, onSetTocOpen]);

  const navigateAndClose = (fn: () => void) => {
    fn();
    onSetTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Warm Noel overlay intensity: lighter on Dashboard so the cat shines, softer frosted on reading views
  const isDashboard = activeTab === 'dashboard';
  const lightVeil = isDashboard
    ? 'linear-gradient(180deg, rgba(250,246,240,0.52) 0%, rgba(223,206,185,0.44) 100%)'
    : 'linear-gradient(180deg, rgba(250,246,240,0.74) 0%, rgba(244,235,223,0.78) 100%)';
  const darkVeil = isDashboard
    ? 'linear-gradient(180deg, rgba(32,29,17,0.62) 0%, rgba(32,29,17,0.76) 100%)'
    : 'linear-gradient(180deg, rgba(32,29,17,0.80) 0%, rgba(26,23,14,0.86) 100%)';

  return (
    <div className="relative min-h-screen flex flex-col text-[#201D11] dark:text-[#F4ECE1]">
      {/* Noel Black Cat Background Layer behind ALL sections */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/backgrounds/bg-noel-cat.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 transition-all duration-300"
        style={{ background: darkMode ? darkVeil : lightVeil }}
      />

      {/* Falling Snowflakes on Home Dashboard */}
      {isDashboard && <SnowfallOverlay enabled={snowEnabled} />}

      {/* Sticky Minimal Noel Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#DFCEB9]/80 dark:border-[#535033]/50 bg-[#FFFDF9]/88 dark:bg-[#201D11]/88 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 relative">
          {/* Left: Compact Mục lục Trigger + Home + Mini Tree + Breadcrumb */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
            <button
              ref={triggerRef}
              type="button"
              onClick={() => onSetTocOpen(!tocOpen)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#B91C16] hover:bg-[#9D1611] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors shrink-0"
            >
              {tocOpen ? <X className="w-4 h-4" /> : <ListTree className="w-4 h-4" />}
              <span>Mục lục</span>
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose(() => onSelectTab('dashboard'))}
              title="Về Trang chủ"
              className="p-1.5 rounded-xl border border-[#DFCEB9] dark:border-[#535033] bg-white/80 dark:bg-[#2B2718] text-[#535033] dark:text-[#DFCEB9] hover:border-[#B28459] transition-colors shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>

            <SwayingChristmasTree className="w-6 h-7 hidden sm:block shrink-0" />

            <div className="hidden sm:flex items-center gap-1.5 text-xs sm:text-sm min-w-0">
              {breadcrumbParent && (
                <>
                  <span className="text-[#7E5736] dark:text-[#DFCEB9]/70 shrink-0">
                    {breadcrumbParent}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-[#B28459] shrink-0" />
                </>
              )}
              <span className="font-semibold text-[#201D11] dark:text-[#FAF6F0] truncate">
                {breadcrumbTitle}
              </span>
            </div>
          </div>

          {/* Right: Snow toggle (on Dashboard) + Mistake pill + Dark Mode */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {isDashboard && (
              <button
                type="button"
                onClick={() => setSnowEnabled((v) => !v)}
                title={snowEnabled ? 'Tắt tuyết rơi' : 'Bật tuyết rơi'}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors ${
                  snowEnabled
                    ? 'border-[#DFCEB9] bg-[#FAF6F0] text-[#535033] dark:border-[#535033] dark:bg-[#2B2718] dark:text-[#DFCEB9]'
                    : 'border-slate-200 dark:border-slate-700 text-slate-400'
                }`}
              >
                <Snowflake className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{snowEnabled ? 'Tuyết' : 'Tắt tuyết'}</span>
              </button>
            )}

            {mistakeCount > 0 && (
              <button
                type="button"
                onClick={() => navigateAndClose(() => onSelectTab('mistakes'))}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F8E4E2] dark:bg-[#B91C16]/25 border border-[#B91C16]/30 text-[#B91C16] dark:text-[#F0C5C1] text-xs font-semibold hover:bg-[#F0C5C1]/60 transition-colors"
              >
                <BookmarkX className="w-3.5 h-3.5" />
                <span className="font-mono">{mistakeCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onToggleDarkMode}
              aria-label="Chuyển giao diện Sáng / Tối"
              className="p-1.5 rounded-xl border border-[#DFCEB9] dark:border-[#535033] bg-white/80 dark:bg-[#2B2718] text-[#535033] dark:text-[#DFCEB9] hover:border-[#B28459] transition-colors"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#DFCEB9]" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* COMPACT FLOATING TOC POPOVER (Never covers half the screen!) */}
          {tocOpen && (
            <div
              ref={popoverRef}
              className="absolute left-4 sm:left-6 top-full mt-2 z-50 w-[290px] sm:w-[310px] max-h-[72vh] flex flex-col rounded-2xl border border-[#DFCEB9] dark:border-[#535033] bg-[#FFFDF9]/98 dark:bg-[#201D11]/98 backdrop-blur-xl shadow-2xl overflow-hidden"
            >
              <div className="px-3.5 py-2.5 border-b border-[#DFCEB9]/70 dark:border-[#535033]/60 flex items-center justify-between bg-[#FAF6F0]/80 dark:bg-[#282416]">
                <span className="text-xs font-bold tracking-wide text-[#535033] dark:text-[#DFCEB9] uppercase">
                  Mục lục Học phần NEU
                </span>
                <span className="text-[10px] font-mono text-[#B28459]">ESC đóng</span>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1 text-xs">
                {/* 1. Trang chủ */}
                <button
                  type="button"
                  onClick={() => navigateAndClose(() => onSelectTab('dashboard'))}
                  className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl font-semibold transition-colors ${
                    activeTab === 'dashboard'
                      ? 'bg-[#B91C16] text-white'
                      : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5 shrink-0" />
                  <span>Trang chủ & Tổng quan</span>
                </button>

                {/* 2. Vở Triết Thần Thánh */}
                <div className="rounded-xl border border-[#DFCEB9]/60 dark:border-[#535033]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedGroup((g) => (g === 'notebook' ? null : 'notebook'))
                    }
                    className={`w-full flex items-center justify-between px-2.5 py-2 font-semibold transition-colors ${
                      activeTab === 'notebook'
                        ? 'bg-[#F8E4E2]/70 dark:bg-[#B91C16]/20 text-[#B91C16] dark:text-[#DFCEB9]'
                        : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#B91C16] dark:text-[#B28459]" />
                      <span>Vở Triết Thần Thánh</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-[10px] font-mono text-[#7E5736] dark:text-[#DFCEB9]/75">
                        14
                      </span>
                      {expandedGroup === 'notebook' ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {expandedGroup === 'notebook' && (
                    <div className="p-1.5 space-y-0.5 max-h-56 overflow-y-auto border-t border-[#DFCEB9]/50 dark:border-[#535033]/50 bg-white/80 dark:bg-[#1B180E]">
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
                            className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] flex items-center gap-1.5 transition-colors ${
                              isCurrent
                                ? 'bg-[#B91C16] text-white font-semibold'
                                : 'text-[#201D11] dark:text-[#E8DFD1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                            }`}
                          >
                            <span className="font-mono text-[10px] opacity-75 shrink-0">
                              {String(lesson.order).padStart(2, '0')}
                            </span>
                            <span className="truncate flex-1">{lesson.title}</span>
                            {done && !isCurrent && (
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() =>
                          navigateAndClose(() => onSelectNotebookPage('traps'))
                        }
                        className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 ${
                          activeTab === 'notebook' && notebookPage === 'traps'
                            ? 'bg-[#B91C16] text-white'
                            : 'text-[#7E5736] dark:text-[#DFCEB9] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                        }`}
                      >
                        <AlertTriangle className="w-3 h-3 shrink-0" />
                        <span>{CONCEPT_TRAPS.length} Bẫy Thuật Ngữ NEU</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          navigateAndClose(() => onSelectNotebookPage('diseases'))
                        }
                        className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 ${
                          activeTab === 'notebook' && notebookPage === 'diseases'
                            ? 'bg-[#B91C16] text-white'
                            : 'text-[#B91C16] dark:text-[#F0C5C1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                        }`}
                      >
                        <Stethoscope className="w-3 h-3 shrink-0" />
                        <span>{METHODOLOGY_DISEASES.length} Căn Bệnh Phương Pháp Luận</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* 3. Ôn tập Quiz */}
                <div className="rounded-xl border border-[#DFCEB9]/60 dark:border-[#535033]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedGroup((g) => (g === 'practice' ? null : 'practice'))
                    }
                    className={`w-full flex items-center justify-between px-2.5 py-2 font-semibold transition-colors ${
                      activeTab === 'practice'
                        ? 'bg-[#F8E4E2]/70 dark:bg-[#B91C16]/20 text-[#B91C16] dark:text-[#DFCEB9]'
                        : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <BookOpenCheck className="w-3.5 h-3.5 text-[#535033] dark:text-[#B28459]" />
                      <span>Ôn tập Quiz</span>
                    </span>
                    {expandedGroup === 'practice' ? (
                      <ChevronDown className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" />
                    )}
                  </button>

                  {expandedGroup === 'practice' && (
                    <div className="p-1.5 space-y-0.5 border-t border-[#DFCEB9]/50 dark:border-[#535033]/50 bg-white/80 dark:bg-[#1B180E]">
                      {(
                        [
                          { id: 'all', label: `Tất cả (${totalQuestionsCount} câu)` },
                          { id: 'chuong-1', label: 'Chương 1: Triết học & Vai trò' },
                          { id: 'chuong-2a', label: 'Chương 2A: Vật chất, Ý thức' },
                          { id: 'chuong-2b', label: 'Chương 2B: Phạm trù, Quy luật' },
                          { id: 'chuong-3', label: 'Chương 3: Duy vật lịch sử' },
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
                            className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] transition-colors ${
                              active
                                ? 'bg-[#B91C16] text-white font-semibold'
                                : 'text-[#201D11] dark:text-[#E8DFD1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                            }`}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* 4. Phòng Luyện Bộ Đề */}
                <button
                  type="button"
                  onClick={() => navigateAndClose(() => onSelectTab('exam'))}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl font-semibold transition-colors ${
                    activeTab === 'exam'
                      ? 'bg-[#B91C16] text-white'
                      : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Timer className="w-3.5 h-3.5 shrink-0" />
                    <span>Luyện Bộ Đề NEU</span>
                  </span>
                  <span className="text-[10px] font-mono opacity-80">80c/50p</span>
                </button>

                {/* 5. Sổ tay Câu sai */}
                <button
                  type="button"
                  onClick={() => navigateAndClose(() => onSelectTab('mistakes'))}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl font-semibold transition-colors ${
                    activeTab === 'mistakes'
                      ? 'bg-[#B91C16] text-white'
                      : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <BookmarkX className="w-3.5 h-3.5 shrink-0" />
                    <span>Sổ tay Câu sai</span>
                  </span>
                  {mistakeCount > 0 && (
                    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full bg-[#B91C16]/15 text-[#B91C16] dark:bg-white/15 dark:text-white">
                      {mistakeCount}
                    </span>
                  )}
                </button>

                {/* 6. Ngân hàng Trắc nghiệm */}
                <button
                  type="button"
                  onClick={() => navigateAndClose(() => onSelectTab('bank'))}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl font-semibold transition-colors ${
                    activeTab === 'bank'
                      ? 'bg-[#B91C16] text-white'
                      : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Library className="w-3.5 h-3.5 shrink-0" />
                    <span>Ngân hàng Trắc nghiệm</span>
                  </span>
                  <span className="text-[10px] font-mono opacity-80">
                    {totalQuestionsCount}
                  </span>
                </button>

                {/* 7. 14 Câu Tự luận chuẩn Giáo trình Tím */}
                <div className="rounded-xl border border-[#DFCEB9]/60 dark:border-[#535033]/60 overflow-hidden">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedGroup((g) => (g === 'essays' ? null : 'essays'))
                    }
                    className={`w-full flex items-center justify-between px-2.5 py-2 font-semibold transition-colors ${
                      activeTab === 'essays'
                        ? 'bg-[#F8E4E2]/70 dark:bg-[#B91C16]/20 text-[#B91C16] dark:text-[#DFCEB9]'
                        : 'text-[#201D11] dark:text-[#F4ECE1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="w-3.5 h-3.5 text-[#B28459]" />
                      <span>Tự luận (Bản tím 2021)</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="text-[10px] font-mono text-[#7E5736] dark:text-[#DFCEB9]/75">
                        {totalEssaysCount} câu
                      </span>
                      {expandedGroup === 'essays' ? (
                        <ChevronDown className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  {expandedGroup === 'essays' && (
                    <div className="p-1.5 space-y-0.5 max-h-56 overflow-y-auto border-t border-[#DFCEB9]/50 dark:border-[#535033]/50 bg-white/80 dark:bg-[#1B180E]">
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
                            className={`w-full text-left px-2 py-1.5 rounded-lg text-[11px] flex items-center gap-1.5 transition-colors ${
                              isCurrent
                                ? 'bg-[#B91C16] text-white font-semibold'
                                : 'text-[#201D11] dark:text-[#E8DFD1] hover:bg-[#FAF6F0] dark:hover:bg-[#2E2A1A]'
                            }`}
                          >
                            <span className="font-mono text-[10px] opacity-75 shrink-0">
                              C{String(essay.order).padStart(2, '0')}
                            </span>
                            <span className="truncate flex-1">
                              {essay.title}
                            </span>
                            <span className="text-[9px] opacity-60 shrink-0">
                              {CHAPTER_SHORT_LABELS[essay.chapter]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile breadcrumb */}
        <div className="sm:hidden px-4 pb-2 flex items-center gap-1.5 text-xs text-[#7E5736] dark:text-[#DFCEB9]/80 truncate">
          {breadcrumbParent && (
            <>
              <span className="shrink-0">{breadcrumbParent}</span>
              <ChevronRight className="w-3 h-3 shrink-0" />
            </>
          )}
          <span className="font-semibold text-[#201D11] dark:text-[#FAF6F0] truncate">
            {breadcrumbTitle}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 w-full">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-7">{children}</div>
      </main>
    </div>
  );
};
