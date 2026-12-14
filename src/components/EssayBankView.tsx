import React, { useState, useEffect } from 'react';
import { LessonId } from '../types/study';
import { ESSAY_TOPICS, CHAPTER_SHORT_LABELS } from '../data';
import {
  BookOpen,
  Building2,
  GraduationCap,
  Award,
  Compass,
  ChevronLeft,
  ChevronRight,
  ListTree,
} from 'lucide-react';

interface Props {
  selectedEssayId: string;
  onSelectEssay: (id: string) => void;
  onOpenToc: () => void;
  onOpenLesson: (lessonId: LessonId) => void;
}

type EssaySectionTab = 'theory' | 'methodology' | 'practice' | 'all';

export const EssayBankView: React.FC<Props> = ({
  selectedEssayId,
  onSelectEssay,
  onOpenToc,
  onOpenLesson,
}) => {
  const [sectionTab, setSectionTab] = useState<EssaySectionTab>('theory');

  useEffect(() => {
    setSectionTab('theory');
  }, [selectedEssayId]);

  const currentIndex = Math.max(
    0,
    ESSAY_TOPICS.findIndex((t) => t.id === selectedEssayId)
  );
  const topic = ESSAY_TOPICS[currentIndex] ?? ESSAY_TOPICS[0];
  const prevTopic = currentIndex > 0 ? ESSAY_TOPICS[currentIndex - 1] : null;
  const nextTopic =
    currentIndex < ESSAY_TOPICS.length - 1 ? ESSAY_TOPICS[currentIndex + 1] : null;

  const goTopic = (id: string) => {
    onSelectEssay(id);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <div className="space-y-4">
      {/* Top Pager Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
        <button
          type="button"
          disabled={!prevTopic}
          onClick={() => prevTopic && goTopic(prevTopic.id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-35 hover:bg-slate-50 dark:hover:bg-slate-800"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>
            {prevTopic ? `Câu ${String(prevTopic.order).padStart(2, '0')}` : 'Đầu danh sách'}
          </span>
        </button>

        <button
          type="button"
          onClick={onOpenToc}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#FAF6F0] dark:bg-[#2B2718] border border-[#DFCEB9] dark:border-[#535033] text-[#535033] dark:text-[#DFCEB9] text-xs font-semibold hover:border-[#B28459] transition-colors"
        >
          <ListTree className="w-3.5 h-3.5" />
          <span>
            Mục lục Tự luận (Câu {String(topic.order).padStart(2, '0')} / {ESSAY_TOPICS.length})
          </span>
        </button>

        <button
          type="button"
          disabled={!nextTopic}
          onClick={() => nextTopic && goTopic(nextTopic.id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold disabled:opacity-35 transition-colors"
        >
          <span>
            {nextTopic ? `Câu ${String(nextTopic.order).padStart(2, '0')}` : 'Cuối danh sách'}
          </span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Dedicated Single Essay Page */}
      <article className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 space-y-5">
        {/* Header */}
        <div className="pb-4 border-b border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-[#B91C16] text-white">
              CÂU TỰ LUẬN {String(topic.order).padStart(2, '0')}
            </span>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-[#FAF6F0] dark:bg-[#2E2A1A] border border-[#DFCEB9] dark:border-[#535033] text-[#535033] dark:text-[#DFCEB9]">
              {CHAPTER_SHORT_LABELS[topic.chapter]}
            </span>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200">
              Giáo trình bản tím 2021
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
            {topic.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 border border-slate-200/70 dark:border-slate-700/60">
            <strong className="text-slate-900 dark:text-white">Đề bài: </strong>
            {topic.prompt}
          </p>
        </div>

        {/* 4-Part Rubric Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80">
            {(
              [
                { id: 'theory', label: '1. Khái niệm & Lý luận' },
                { id: 'methodology', label: '2. Phương pháp luận & Mẹo điểm cao' },
                { id: 'practice', label: '3. Liên hệ VN & SV NEU' },
                { id: 'all', label: 'Xem toàn bộ' },
              ] as { id: EssaySectionTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSectionTab(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  sectionTab === t.id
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
            onClick={() => onOpenLesson(topic.lessonId)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-300 hover:underline"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Mở Vở Triết bài này →</span>
          </button>
        </div>

        {/* PART 1 & 2: KEY CONCEPTS + CORE ANALYSIS */}
        {(sectionTab === 'theory' || sectionTab === 'all') && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 p-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-2.5">
                Phần 1 • Khái niệm & Định nghĩa Cốt lõi
              </h2>
              <div className="space-y-2 text-xs sm:text-sm">
                {topic.keyConcepts.map((kc, idx) => (
                  <div key={idx} className="leading-relaxed">
                    <strong className="text-slate-900 dark:text-white">
                      • {kc.term}:{' '}
                    </strong>
                    <span className="text-slate-700 dark:text-slate-300">
                      {kc.definition}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                Phần 2 • Phân tích Nội dung Lý luận Trọng tâm
              </h2>
              {topic.coreAnalysis.map((sec, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 space-y-2"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {sec.heading}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {sec.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span className="text-teal-600 font-bold">–</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PART 3: METHODOLOGY + SCORING TIPS */}
        {(sectionTab === 'methodology' || sectionTab === 'all') && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-teal-50/60 dark:bg-teal-950/25 border border-teal-200/70 dark:border-teal-900/60 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-2.5">
                <Compass className="w-4 h-4" />
                <span>Phần 3 • Ý nghĩa Phương pháp luận Rút ra</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {topic.methodology.map((m, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-teal-600">✓</span>
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 p-4 flex items-start gap-2.5 text-xs sm:text-sm text-amber-950 dark:text-amber-200">
              <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>Lưu ý ăn điểm tuyệt đối với TS. Nguyễn Văn Thuân: </strong>
                {topic.scoringTips}
              </div>
            </div>
          </div>
        )}

        {/* PART 4: PRACTICAL APPLICATION */}
        {(sectionTab === 'practice' || sectionTab === 'all') && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-2.5">
                <Building2 className="w-4 h-4 text-teal-600" />
                <span>Phần 4A • Liên hệ Thực tiễn Kinh tế - Xã hội Việt Nam</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {topic.practicalApplication.vietnamEconomy.map((v, idx) => (
                  <li key={idx}>• {v}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-2.5">
                <GraduationCap className="w-4 h-4 text-indigo-600" />
                <span>Phần 4B • Liên hệ Sinh viên Kinh tế Quốc dân (NEU)</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {topic.practicalApplication.neuStudent.map((s, idx) => (
                  <li key={idx}>• {s}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
