import React, { useState, useMemo } from 'react';
import { ChapterId, LessonId } from '../types/study';
import { ESSAY_TOPICS, CHAPTER_SHORT_LABELS, normalizeVi } from '../data';
import {
  FileText,
  Search,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Building2,
  GraduationCap,
  Award,
  Compass,
} from 'lucide-react';

interface Props {
  onOpenLesson: (lessonId: LessonId) => void;
}

export const EssayBankView: React.FC<Props> = ({ onOpenLesson }) => {
  const [query, setQuery] = useState('');
  const [chapter, setChapter] = useState<ChapterId | 'all'>('all');
  const [openId, setOpenId] = useState<string>(ESSAY_TOPICS[0]?.id ?? 'essay-01');

  const filtered = useMemo(() => {
    const q = normalizeVi(query);
    return ESSAY_TOPICS.filter((item) => {
      if (chapter !== 'all' && item.chapter !== chapter) return false;
      if (!q) return true;
      return normalizeVi(
        `${item.title} ${item.prompt} ${item.keyConcepts
          .map((k) => k.term)
          .join(' ')}`
      ).includes(q);
    });
  }, [query, chapter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 mb-1">
            <FileText className="w-3.5 h-3.5" />
            <span>ĐỀ CƯƠNG TỰ LUẬN & TIỂU LUẬN VẬN DỤNG NEU • TS. NGUYỄN VĂN THUÂN</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Ngân hàng {ESSAY_TOPICS.length} Chuyên đề Tự luận & Dàn ý Chi tiết 4 Phần
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
            Mỗi chuyên đề được biên soạn theo đúng barem điểm của Bộ môn tại NEU: <strong>1. Khái niệm cốt lõi → 2. Phân tích nội dung lý luận → 3. Ý nghĩa phương pháp luận → 4. Liên hệ thực tiễn Kinh tế Việt Nam & Sinh viên NEU</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm chuyên đề tự luận (VD: vật chất ý thức, AI, lượng chất, cơ sở hạ tầng, bỏ qua TBCN...)"
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          <select
            value={chapter}
            onChange={(e) => setChapter(e.target.value as ChapterId | 'all')}
            className="px-3 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="all">Tất cả các Chương ({ESSAY_TOPICS.length} đề)</option>
            <option value="chuong-1">Chương 1: Triết học & Vai trò</option>
            <option value="chuong-2a">Chương 2A: Vật chất, Ý thức & 2 Nguyên lý</option>
            <option value="chuong-2b">Chương 2B: Phạm trù, Quy luật & Nhận thức</option>
            <option value="chuong-3">Chương 3: Chủ nghĩa duy vật lịch sử</option>
          </select>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-3.5">
        {filtered.map((topic) => {
          const isOpen = openId === topic.id;
          return (
            <div
              key={topic.id}
              className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : topic.id)}
                className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded bg-teal-600 text-white">
                      ĐỀ {String(topic.order).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {CHAPTER_SHORT_LABELS[topic.chapter]}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {topic.examFrequency}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {topic.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    <strong>Câu hỏi:</strong> {topic.prompt}
                  </p>
                </div>

                <span className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0">
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-5">
                  {/* Section 1: Key Concepts */}
                  <div className="rounded-2xl bg-slate-50/80 dark:bg-slate-800/40 border border-slate-200/70 dark:border-slate-800 p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 mb-3">
                      Phần 1 • Khái niệm & Định nghĩa Cốt lõi
                    </h3>
                    <div className="space-y-2.5 text-xs sm:text-sm">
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

                  {/* Section 2: Core Analysis */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                      Phần 2 • Phân tích Nội dung Lý luận Trọng tâm
                    </h3>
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

                  {/* Section 3: Methodology */}
                  <div className="rounded-2xl bg-teal-50/60 dark:bg-teal-950/25 border border-teal-200/70 dark:border-teal-900/60 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300 mb-2.5">
                      <Compass className="w-4 h-4" />
                      <span>Phần 3 • Ý nghĩa Phương pháp luận Rút ra</span>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      {topic.methodology.map((m, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="font-bold text-teal-600">✓</span>
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Section 4: Practical Application (Vietnam + NEU Student) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-2">
                        <Building2 className="w-4 h-4 text-teal-600" />
                        <span>Phần 4A • Liên hệ Thực tiễn Kinh tế - Xã hội Việt Nam</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {topic.practicalApplication.vietnamEconomy.map((v, idx) => (
                          <li key={idx}>• {v}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white mb-2">
                        <GraduationCap className="w-4 h-4 text-indigo-600" />
                        <span>Phần 4B • Liên hệ Sinh viên Kinh tế Quốc dân (NEU)</span>
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {topic.practicalApplication.neuStudent.map((s, idx) => (
                          <li key={idx}>• {s}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Scoring Tips & Jump to Lesson */}
                  <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/60 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-start gap-2 text-amber-950 dark:text-amber-200 flex-1">
                      <Award className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <strong>Lưu ý ăn điểm cao với thầy Thuân: </strong>
                        {topic.scoringTips}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(topic.lessonId)}
                      className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-300 hover:underline shrink-0"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Mở Vở Triết bài này →</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
