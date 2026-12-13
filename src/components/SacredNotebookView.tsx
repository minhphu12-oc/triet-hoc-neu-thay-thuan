import React, { useState, useEffect } from 'react';
import { LessonId, QuizQuestion } from '../types/study';
import { NotebookSubPage } from './Layout';
import {
  NOTEBOOK_LESSONS,
  CONCEPT_TRAPS,
  METHODOLOGY_DISEASES,
  CHAPTER_SHORT_LABELS,
  normalizeVi,
} from '../data';
import { PhilosophicalDiagram } from './PhilosophicalDiagrams';
import {
  KeyRound,
  Lightbulb,
  ShieldAlert,
  CheckCircle2,
  BookOpenCheck,
  Eye,
  EyeOff,
  Search,
  Stethoscope,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ListTree,
  Layers,
} from 'lucide-react';

interface Props {
  activePage: NotebookSubPage;
  onSelectPage: (page: NotebookSubPage) => void;
  onOpenToc: () => void;
  completedLessons: LessonId[];
  onToggleComplete: (id: LessonId) => void;
  onPracticeLesson: (id: LessonId) => void;
  allQuestions: QuizQuestion[];
}

type LessonInnerTab = 'overview' | 'lecture' | 'flashcards' | 'all';

const ALL_PAGES: NotebookSubPage[] = [
  ...NOTEBOOK_LESSONS.map((l) => l.id),
  'traps',
  'diseases',
];

export const SacredNotebookView: React.FC<Props> = ({
  activePage,
  onSelectPage,
  onOpenToc,
  completedLessons,
  onToggleComplete,
  onPracticeLesson,
  allQuestions,
}) => {
  const [innerTab, setInnerTab] = useState<LessonInnerTab>('overview');
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [hideDetailsMode, setHideDetailsMode] = useState(false);
  const [trapQuery, setTrapQuery] = useState('');
  const [trapPage, setTrapPage] = useState(1);

  // Reset sub-tab when switching lessons
  useEffect(() => {
    setInnerTab('overview');
    setTrapPage(1);
  }, [activePage]);

  const currentIdx = ALL_PAGES.indexOf(activePage);
  const prevPage = currentIdx > 0 ? ALL_PAGES[currentIdx - 1] : null;
  const nextPage =
    currentIdx >= 0 && currentIdx < ALL_PAGES.length - 1
      ? ALL_PAGES[currentIdx + 1]
      : null;

  const goPage = (target: NotebookSubPage) => {
    onSelectPage(target);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const getPageShortLabel = (p: NotebookSubPage) => {
    if (p === 'traps') return '20 Bẫy thuật ngữ';
    if (p === 'diseases') return '9 Bệnh PPL';
    const found = NOTEBOOK_LESSONS.find((l) => l.id === p);
    return found ? `Bài ${String(found.order).padStart(2, '0')}` : p;
  };

  const renderPagePager = () => (
    <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
      <button
        type="button"
        disabled={!prevPage}
        onClick={() => prevPage && goPage(prevPage)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>{prevPage ? getPageShortLabel(prevPage) : 'Đầu sổ'}</span>
      </button>

      <button
        type="button"
        onClick={onOpenToc}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-semibold hover:bg-teal-100 transition-colors"
      >
        <ListTree className="w-3.5 h-3.5" />
        <span>
          Mục lục Vở Triết ({currentIdx + 1}/{ALL_PAGES.length})
        </span>
      </button>

      <button
        type="button"
        disabled={!nextPage}
        onClick={() => nextPage && goPage(nextPage)}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold disabled:opacity-35 transition-colors"
      >
        <span>{nextPage ? getPageShortLabel(nextPage) : 'Cuối sổ'}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );

  /* ================= PAGE: 20 CONCEPT TRAPS ================= */
  if (activePage === 'traps') {
    const filteredTraps = CONCEPT_TRAPS.filter((t) => {
      if (!trapQuery.trim()) return true;
      const q = normalizeVi(trapQuery);
      return normalizeVi(
        `${t.title} ${t.conceptA.name} ${t.conceptB.name} ${t.commonTrap} ${t.quickTip}`
      ).includes(q);
    });
    const perPage = 4;
    const totalTrapPages = Math.max(1, Math.ceil(filteredTraps.length / perPage));
    const safeTrapPage = Math.min(trapPage, totalTrapPages);
    const shownTraps = filteredTraps.slice(
      (safeTrapPage - 1) * perPage,
      safeTrapPage * perPage
    );

    return (
      <div className="space-y-4">
        {renderPagePager()}

        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                VỞ TRIẾT THẦN THÁNH • PHỤ LỤC 01
              </span>
              <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
                {CONCEPT_TRAPS.length} Bẫy Thuật Ngữ Hay Nhầm Trong Đề NEU
              </h1>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={trapQuery}
                onChange={(e) => {
                  setTrapQuery(e.target.value);
                  setTrapPage(1);
                }}
                placeholder="Lọc nhanh bẫy thuật ngữ..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {shownTraps.map((trap) => {
              const globalNum = CONCEPT_TRAPS.findIndex((x) => x.id === trap.id) + 1;
              return (
                <div
                  key={trap.id}
                  className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      BẪY #{String(globalNum).padStart(2, '0')} •{' '}
                      {CHAPTER_SHORT_LABELS[trap.chapter]}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {trap.title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-900/60 p-2.5">
                      <div className="font-bold text-teal-900 dark:text-teal-200 mb-0.5">
                        {trap.conceptA.name}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        {trap.conceptA.cue}
                      </div>
                    </div>
                    <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/60 p-2.5">
                      <div className="font-bold text-indigo-900 dark:text-indigo-200 mb-0.5">
                        {trap.conceptB.name}
                      </div>
                      <div className="text-slate-700 dark:text-slate-300">
                        {trap.conceptB.cue}
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 p-2 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-1.5">
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{trap.commonTrap}</span>
                  </div>
                  <div className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                    Mẹo 3s: {trap.quickTip}
                  </div>
                </div>
              );
            })}
          </div>

          {totalTrapPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                type="button"
                disabled={safeTrapPage <= 1}
                onClick={() => setTrapPage((p) => Math.max(1, p - 1))}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                ← Trang trước
              </button>
              <span className="text-xs font-mono font-semibold text-slate-500">
                Trang {safeTrapPage} / {totalTrapPages}
              </span>
              <button
                type="button"
                disabled={safeTrapPage >= totalTrapPages}
                onClick={() => setTrapPage((p) => Math.min(totalTrapPages, p + 1))}
                className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Trang sau →
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ================= PAGE: 9 METHODOLOGY DISEASES ================= */
  if (activePage === 'diseases') {
    return (
      <div className="space-y-4">
        {renderPagePager()}

        <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div>
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
              VỞ TRIẾT THẦN THÁNH • PHỤ LỤC 02
            </span>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white mt-1.5">
              {METHODOLOGY_DISEASES.length} Căn Bệnh Phương Pháp Luận Kinh Điển
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {METHODOLOGY_DISEASES.map((d, idx) => (
              <div
                key={d.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 p-4 space-y-2"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-rose-600 dark:text-rose-400">
                  <Stethoscope className="w-3.5 h-3.5" />
                  <span>BỆNH #{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {d.name}
                </h3>
                <div className="text-xs text-teal-700 dark:text-teal-300 font-medium">
                  Vi phạm: {d.violatedPrinciple}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {d.manifestation}
                </p>
                <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50 p-2 text-xs text-slate-700 dark:text-slate-200">
                  <strong className="text-emerald-800 dark:text-emerald-300">Khắc phục: </strong>
                  {d.remedy}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ================= PAGE: SINGLE DEDICATED LESSON (01..12) ================= */
  const activeLesson =
    NOTEBOOK_LESSONS.find((l) => l.id === activePage) ?? NOTEBOOK_LESSONS[0];
  const isCompleted = completedLessons.includes(activeLesson.id);
  const lessonQuestionCount = allQuestions.filter(
    (q) => q.lessonId === activeLesson.id
  ).length;

  const toggleCard = (key: string) => {
    setRevealedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-4">
      {renderPagePager()}

      <article className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
        {/* Lesson Title Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-800">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-lg bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                BÀI {String(activeLesson.order).padStart(2, '0')} • {activeLesson.chapterLabel}
              </span>
              <span className="text-xs text-slate-400">
                ~{activeLesson.readingMinutes} phút ôn
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              {activeLesson.title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {activeLesson.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setHideDetailsMode((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {hideDetailsMode ? (
                <>
                  <Eye className="w-3.5 h-3.5" /> Hiện chữ
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" /> Tự nhẩm
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onToggleComplete(activeLesson.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Đã thuộc' : 'Đánh dấu thuộc'}</span>
            </button>
          </div>
        </div>

        {/* Section Tabs inside the Lesson (Switch cleanly without scrolling!) */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
            {(
              [
                { id: 'overview', label: '1. Từ khóa 38s & Sơ đồ' },
                { id: 'lecture', label: '2. Nội dung Bài giảng' },
                {
                  id: 'flashcards',
                  label: `3. Tự dò Flashcard (${activeLesson.recallCards.length})`,
                },
                { id: 'all', label: 'Xem tất cả' },
              ] as { id: LessonInnerTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setInnerTab(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  innerTab === t.id
                    ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onPracticeLesson(activeLesson.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors"
          >
            <BookOpenCheck className="w-3.5 h-3.5" />
            <span>Làm {lessonQuestionCount} câu Quiz bài này</span>
          </button>
        </div>

        {/* TAB 1: GOLDEN KEYWORDS + DIAGRAM */}
        {(innerTab === 'overview' || innerTab === 'all') && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-3">
                <KeyRound className="w-4 h-4" />
                <span>Từ khóa Vàng Chốt Đáp Án (38 Giây/Câu)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeLesson.goldenKeywords.map((kw, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-amber-200/60 dark:border-slate-800 px-3 py-2 text-xs"
                  >
                    <span className="font-bold text-slate-900 dark:text-white">
                      {kw.term}:
                    </span>{' '}
                    <span
                      className={`text-slate-600 dark:text-slate-300 ${
                        hideDetailsMode
                          ? 'blur-xs hover:blur-none transition-all select-none'
                          : ''
                      }`}
                    >
                      {kw.cue}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {activeLesson.diagramType ? (
              <PhilosophicalDiagram type={activeLesson.diagramType} />
            ) : (
              <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 p-4 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Layers className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>
                    Bấm sang tab <strong>&ldquo;2. Nội dung Bài giảng&rdquo;</strong> để xem phân tích chi tiết & ví dụ giảng đường của thầy Thuân.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setInnerTab('lecture')}
                  className="px-3 py-1.5 rounded-lg bg-teal-600 text-white font-semibold shrink-0"
                >
                  Mở Bài giảng →
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: LECTURE SECTIONS */}
        {(innerTab === 'lecture' || innerTab === 'all') && (
          <div className="space-y-4">
            {activeLesson.sections.map((sec, sIdx) => (
              <section
                key={sIdx}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/25 p-4 sm:p-5"
              >
                <h2 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  {sec.heading}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
                  {sec.summary}
                </p>

                <div className="space-y-2.5">
                  {sec.bullets.map((b, bIdx) => (
                    <div
                      key={bIdx}
                      className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 p-3 text-xs sm:text-sm leading-relaxed"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-0.5">
                        <strong className="text-slate-900 dark:text-slate-100">
                          {b.label}
                        </strong>
                        {b.highlight && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300">
                            {b.highlight}
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-slate-600 dark:text-slate-300 ${
                          hideDetailsMode
                            ? 'blur-xs hover:blur-none transition-all cursor-pointer'
                            : ''
                        }`}
                      >
                        {b.detail}
                      </p>
                    </div>
                  ))}
                </div>

                {sec.teacherExample && (
                  <div className="mt-3 rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-900/60 p-3 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-teal-900 dark:text-teal-200">
                        Ví dụ giảng đường thầy Thuân:{' '}
                      </strong>
                      {sec.teacherExample}
                    </div>
                  </div>
                )}

                {sec.methodologyNote && (
                  <div className="mt-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/25 border border-indigo-200/70 dark:border-indigo-900/60 p-3 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2">
                    <ShieldAlert className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-indigo-900 dark:text-indigo-200">
                        Lưu ý phương pháp luận:{' '}
                      </strong>
                      {sec.methodologyNote}
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* TAB 3: ACTIVE RECALL FLASHCARDS */}
        {(innerTab === 'flashcards' || innerTab === 'all') && (
          <div className="space-y-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Bấm vào từng thẻ để tự kiểm tra trí nhớ nhanh trước khi làm Quiz:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeLesson.recallCards.map((card, cIdx) => {
                const cardKey = `${activeLesson.id}-${cIdx}`;
                const open = !!revealedCards[cardKey];
                return (
                  <button
                    key={cardKey}
                    type="button"
                    onClick={() => toggleCard(cardKey)}
                    className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-700 bg-slate-50/70 dark:bg-slate-800/40 p-4 transition-all"
                  >
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-100 mb-2">
                      Hỏi: {card.prompt}
                    </div>
                    {open ? (
                      <div className="pt-2 border-t border-slate-200/80 dark:border-slate-700 text-xs space-y-1">
                        <div className="font-semibold text-teal-700 dark:text-teal-300">
                          Chốt: {card.keyword}
                        </div>
                        <p className="text-slate-600 dark:text-slate-300">{card.answer}</p>
                      </div>
                    ) : (
                      <div className="text-[11px] font-medium text-teal-600 dark:text-teal-400">
                        Bấm để lật xem đáp án →
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
