import React, { useState } from 'react';
import { LessonId, QuizQuestion } from '../types/study';
import {
  NOTEBOOK_LESSONS,
  CONCEPT_TRAPS,
  METHODOLOGY_DISEASES,
  CHAPTER_SHORT_LABELS,
  normalizeVi,
} from '../data';
import { PhilosophicalDiagram } from './PhilosophicalDiagrams';
import {
  Sparkles,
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
} from 'lucide-react';

interface Props {
  selectedLessonId: LessonId;
  onSelectLesson: (id: LessonId) => void;
  completedLessons: LessonId[];
  onToggleComplete: (id: LessonId) => void;
  onPracticeLesson: (id: LessonId) => void;
  allQuestions: QuizQuestion[];
}

type SubView = 'lessons' | 'traps' | 'diseases';

export const SacredNotebookView: React.FC<Props> = ({
  selectedLessonId,
  onSelectLesson,
  completedLessons,
  onToggleComplete,
  onPracticeLesson,
  allQuestions,
}) => {
  const [subView, setSubView] = useState<SubView>('lessons');
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [hideDetailsMode, setHideDetailsMode] = useState(false);
  const [trapQuery, setTrapQuery] = useState('');

  const activeLesson =
    NOTEBOOK_LESSONS.find((l) => l.id === selectedLessonId) ?? NOTEBOOK_LESSONS[0];
  const isCompleted = completedLessons.includes(activeLesson.id);
  const lessonQuestionCount = allQuestions.filter(
    (q) => q.lessonId === activeLesson.id
  ).length;

  const toggleCard = (key: string) => {
    setRevealedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredTraps = CONCEPT_TRAPS.filter((t) => {
    if (!trapQuery.trim()) return true;
    const q = normalizeVi(trapQuery);
    return normalizeVi(
      `${t.title} ${t.conceptA.name} ${t.conceptB.name} ${t.commonTrap} ${t.quickTip}`
    ).includes(q);
  });

  return (
    <div className="space-y-6">
      {/* Header & Sub-navigation */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>BÍ KÍP TRUYỀN ĐỜI SINH VIÊN NEU • TS. NGUYỄN VĂN THUÂN</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Vở Triết Thần Thánh — Review Lý Thuyết & Sơ Đồ Tư Duy
            </h1>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSubView('lessons')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                subView === 'lessons'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              12 Bài Ghi Chép & Sơ Đồ
            </button>
            <button
              type="button"
              onClick={() => setSubView('traps')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                subView === 'traps'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {CONCEPT_TRAPS.length} Bẫy Thuật Ngữ
            </button>
            <button
              type="button"
              onClick={() => setSubView('diseases')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                subView === 'diseases'
                  ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {METHODOLOGY_DISEASES.length} Bệnh Phương Pháp Luận
            </button>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
          Hệ thống hóa cô đọng toàn bộ kiến thức cốt lõi theo phong cách học bằng <strong>Từ khóa chốt 38 giây</strong>, sơ đồ cấu trúc trực quan và ví dụ thực tế trên giảng đường của thầy Nguyễn Văn Thuân.
        </p>
      </div>

      {/* SUBVIEW 1: 12 LESSONS */}
      {subView === 'lessons' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Lesson Selector List */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-1 lg:sticky lg:top-6 max-h-[82vh] overflow-y-auto">
            <div className="px-2.5 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Mục lục 12 Bài Trọng Tâm
            </div>
            {NOTEBOOK_LESSONS.map((lesson) => {
              const active = lesson.id === activeLesson.id;
              const done = completedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => onSelectLesson(lesson.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-start gap-2.5 ${
                    active
                      ? 'bg-teal-600 text-white shadow-xs'
                      : 'hover:bg-slate-100 dark:hover:bg-slate-800/70 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  <span
                    className={`mt-0.5 text-[11px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      active
                        ? 'bg-white/20 text-white'
                        : done
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                    }`}
                  >
                    {String(lesson.order).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold leading-snug line-clamp-2">
                      {lesson.title}
                    </div>
                    <div
                      className={`text-[11px] mt-0.5 ${
                        active ? 'text-teal-100' : 'text-slate-400'
                      }`}
                    >
                      {CHAPTER_SHORT_LABELS[lesson.chapter]} • {lesson.readingMinutes} phút đọc
                    </div>
                  </div>
                  {done && !active && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Lesson Content */}
          <div className="lg:col-span-8 space-y-5">
            <article className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7">
              {/* Lesson Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                    BÀI {String(activeLesson.order).padStart(2, '0')} • {activeLesson.chapterLabel}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setHideDetailsMode((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    {hideDetailsMode ? (
                      <>
                        <Eye className="w-3.5 h-3.5" /> Hiện chi tiết
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Chế độ Tự nhẩm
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
                    <span>{isCompleted ? 'Đã thuộc bài này' : 'Đánh dấu đã thuộc'}</span>
                  </button>
                </div>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1.5">
                {activeLesson.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">
                {activeLesson.subtitle}
              </p>

              {/* Golden Keywords Box */}
              <div className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 p-4 mb-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-3">
                  <KeyRound className="w-4 h-4" />
                  <span>Từ khóa Vàng Chốt Đáp Án Trắc Nghiệm (38 Giây/Câu)</span>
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
                          hideDetailsMode ? 'blur-xs hover:blur-none transition-all select-none' : ''
                        }`}
                      >
                        {kw.cue}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Embedded Mindmap Diagram if lesson has one */}
              {activeLesson.diagramType && (
                <PhilosophicalDiagram type={activeLesson.diagramType} />
              )}

              {/* Main Lecture Sections */}
              <div className="space-y-6 mt-5">
                {activeLesson.sections.map((sec, sIdx) => (
                  <section
                    key={sIdx}
                    className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/25 p-4 sm:p-5"
                  >
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                      {sec.heading}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-3.5 leading-relaxed">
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
                            Ý nghĩa Phương pháp luận & Lưu ý thi:{' '}
                          </strong>
                          {sec.methodologyNote}
                        </div>
                      </div>
                    )}
                  </section>
                ))}
              </div>

              {/* Active Recall Flashcards */}
              <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Thẻ Tự Dò Bài Nhanh (Bấm vào thẻ để lật xem đáp án)
                  </h3>
                  <span className="text-xs text-slate-500">
                    {activeLesson.recallCards.length} câu hỏi chốt
                  </span>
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

              {/* Bottom CTA: Practice This Lesson's Quiz */}
              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Đọc xong lý thuyết? Làm ngay câu hỏi thực chiến của bài này để nhớ sâu 100%!
                </div>
                <button
                  type="button"
                  onClick={() => onPracticeLesson(activeLesson.id)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors"
                >
                  <BookOpenCheck className="w-4 h-4" />
                  <span>Luyện ngay {lessonQuestionCount} câu hỏi của Bài này</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      )}

      {/* SUBVIEW 2: 20 CONCEPT TRAPS */}
      {subView === 'traps' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={trapQuery}
              onChange={(e) => setTrapQuery(e.target.value)}
              placeholder="Tìm nhanh cặp khái niệm hay nhầm (VD: cơ sở hạ tầng, lượng chất, nguồn gốc, công cụ lao động...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTraps.map((trap, idx) => (
              <div
                key={trap.id}
                className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                    BẪY #{String(idx + 1).padStart(2, '0')} • {CHAPTER_SHORT_LABELS[trap.chapter]}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{trap.title}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/70 dark:border-teal-900/60 p-3">
                    <div className="font-bold text-teal-900 dark:text-teal-200 mb-1">
                      {trap.conceptA.name}
                    </div>
                    <div className="text-slate-700 dark:text-slate-300">{trap.conceptA.cue}</div>
                  </div>
                  <div className="rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/60 p-3">
                    <div className="font-bold text-indigo-900 dark:text-indigo-200 mb-1">
                      {trap.conceptB.name}
                    </div>
                    <div className="text-slate-700 dark:text-slate-300">{trap.conceptB.cue}</div>
                  </div>
                </div>
                <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/70 dark:border-rose-900/50 p-2.5 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-rose-700 dark:text-rose-300">Cách đề hay lừa: </strong>
                    {trap.commonTrap}
                  </div>
                </div>
                <div className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                  Mẹo nhớ 3 giây: {trap.quickTip}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBVIEW 3: METHODOLOGY DISEASES */}
      {subView === 'diseases' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {METHODOLOGY_DISEASES.map((d, idx) => (
            <div
              key={d.id}
              className="rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2.5"
            >
              <div className="flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-rose-500" />
                <span className="text-xs font-mono font-bold text-rose-600 dark:text-rose-400">
                  CĂN BỆNH #{String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{d.name}</h3>
              <div className="text-xs">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Vi phạm nguyên tắc / quy luật:{' '}
                </span>
                <span className="text-teal-700 dark:text-teal-300 font-medium">
                  {d.violatedPrinciple}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-800 dark:text-slate-200">Biểu hiện: </strong>
                {d.manifestation}
              </p>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50 p-2.5 text-xs text-slate-700 dark:text-slate-200">
                <strong className="text-emerald-800 dark:text-emerald-300">Cách khắc phục: </strong>
                {d.remedy}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
