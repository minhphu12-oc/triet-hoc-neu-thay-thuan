import React, { useState, useEffect, useMemo } from 'react';
import { ChapterId, LessonId, NavTab } from './types/study';
import {
  ALL_QUESTIONS,
  ESSAY_TOPICS,
  NOTEBOOK_LESSONS,
  CHAPTER_SHORT_LABELS,
} from './data';
import { useStudyStore } from './hooks/useStudyStore';
import { Layout, NotebookSubPage } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { SacredNotebookView } from './components/SacredNotebookView';
import { PracticeQuizView } from './components/PracticeQuizView';
import { MockExamView } from './components/MockExamView';
import { MistakeNotebookView } from './components/MistakeNotebookView';
import { QuestionBankView } from './components/QuestionBankView';
import { EssayBankView } from './components/EssayBankView';

function parseHashRoute(): {
  tab: NavTab;
  notebookPage: NotebookSubPage;
  essayId: string;
  chapter: ChapterId | 'all';
} {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const [seg1, seg2] = hash.split('/');

  const validTabs: NavTab[] = [
    'dashboard',
    'notebook',
    'practice',
    'exam',
    'mistakes',
    'bank',
    'essays',
  ];
  const tab: NavTab = validTabs.includes(seg1 as NavTab)
    ? (seg1 as NavTab)
    : 'dashboard';

  let notebookPage: NotebookSubPage = 'lesson-01';
  if (tab === 'notebook' && seg2) {
    if (
      seg2 === 'traps' ||
      seg2 === 'diseases' ||
      NOTEBOOK_LESSONS.some((l) => l.id === seg2)
    ) {
      notebookPage = seg2 as NotebookSubPage;
    }
  }

  let essayId = ESSAY_TOPICS[0]?.id ?? 'essay-01';
  if (tab === 'essays' && seg2 && ESSAY_TOPICS.some((e) => e.id === seg2)) {
    essayId = seg2;
  }

  let chapter: ChapterId | 'all' = 'all';
  if (
    tab === 'practice' &&
    seg2 &&
    ['chuong-1', 'chuong-2a', 'chuong-2b', 'chuong-3'].includes(seg2)
  ) {
    chapter = seg2 as ChapterId;
  }

  return { tab, notebookPage, essayId, chapter };
}

export function App() {
  const {
    state,
    darkMode,
    setDarkMode,
    recordAnswer,
    resolveMistake,
    clearAllMistakes,
    toggleBookmark,
    toggleLessonComplete,
    recordExamResult,
    resetAllProgress,
  } = useStudyStore();

  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [notebookPage, setNotebookPage] = useState<NotebookSubPage>(
    initialRoute.notebookPage
  );
  const [selectedEssayId, setSelectedEssayId] = useState<string>(
    initialRoute.essayId
  );
  const [practiceChapter, setPracticeChapter] = useState<ChapterId | 'all'>(
    initialRoute.chapter
  );
  const [practiceLesson, setPracticeLesson] = useState<LessonId | 'all'>('all');
  const [tocOpen, setTocOpen] = useState(false);

  // Sync URL hash for browser Back / Forward support
  useEffect(() => {
    let nextHash = `#/${activeTab}`;
    if (activeTab === 'notebook') nextHash = `#/notebook/${notebookPage}`;
    else if (activeTab === 'essays') nextHash = `#/essays/${selectedEssayId}`;
    else if (activeTab === 'practice' && practiceChapter !== 'all') {
      nextHash = `#/practice/${practiceChapter}`;
    }
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, [activeTab, notebookPage, selectedEssayId, practiceChapter]);

  useEffect(() => {
    const onPopState = () => {
      const r = parseHashRoute();
      setActiveTab(r.tab);
      if (r.tab === 'notebook') setNotebookPage(r.notebookPage);
      if (r.tab === 'essays') setSelectedEssayId(r.essayId);
      if (r.tab === 'practice') {
        setPracticeChapter(r.chapter);
        setPracticeLesson('all');
      }
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleOpenNotebookPage = (page: NotebookSubPage) => {
    setNotebookPage(page);
    setActiveTab('notebook');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleOpenEssay = (essayId: string) => {
    setSelectedEssayId(essayId);
    setActiveTab('essays');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleSelectPracticeChapter = (chapter: ChapterId | 'all') => {
    setPracticeChapter(chapter);
    setPracticeLesson('all');
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handlePracticeLesson = (lessonId: LessonId) => {
    setPracticeChapter('all');
    setPracticeLesson(lessonId);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  // Compute crisp breadcrumb for current dedicated page
  const { breadcrumbParent, breadcrumbTitle } = useMemo(() => {
    switch (activeTab) {
      case 'dashboard':
        return { breadcrumbParent: undefined, breadcrumbTitle: 'Trang chủ & Tổng quan' };
      case 'notebook': {
        if (notebookPage === 'traps') {
          return {
            breadcrumbParent: 'Vở Triết Thần Thánh',
            breadcrumbTitle: '20 Bẫy Thuật Ngữ Đề NEU',
          };
        }
        if (notebookPage === 'diseases') {
          return {
            breadcrumbParent: 'Vở Triết Thần Thánh',
            breadcrumbTitle: '9 Căn Bệnh Phương Pháp Luận',
          };
        }
        const lesson = NOTEBOOK_LESSONS.find((l) => l.id === notebookPage);
        return {
          breadcrumbParent: 'Vở Triết Thần Thánh',
          breadcrumbTitle: lesson
            ? `Bài ${String(lesson.order).padStart(2, '0')}: ${lesson.title}`
            : 'Vở Triết Thần Thánh',
        };
      }
      case 'practice':
        return {
          breadcrumbParent: 'Ôn tập Quiz',
          breadcrumbTitle:
            practiceChapter === 'all'
              ? 'Toàn bộ ngân hàng'
              : CHAPTER_SHORT_LABELS[practiceChapter],
        };
      case 'exam':
        return {
          breadcrumbParent: undefined,
          breadcrumbTitle: 'Phòng Luyện Bộ Đề NEU (80c/50p)',
        };
      case 'mistakes':
        return {
          breadcrumbParent: undefined,
          breadcrumbTitle: 'Sổ tay Câu sai & Đánh dấu',
        };
      case 'bank':
        return {
          breadcrumbParent: undefined,
          breadcrumbTitle: 'Ngân hàng 405 Câu hỏi',
        };
      case 'essays': {
        const essay = ESSAY_TOPICS.find((e) => e.id === selectedEssayId);
        return {
          breadcrumbParent: 'Tự luận (Bản tím 2021)',
          breadcrumbTitle: essay
            ? `Câu ${String(essay.order).padStart(2, '0')}: ${essay.title}`
            : '14 Câu Tự luận Trọng tâm',
        };
      }
    }
  }, [activeTab, notebookPage, practiceChapter, selectedEssayId]);

  return (
    <Layout
      activeTab={activeTab}
      notebookPage={notebookPage}
      selectedEssayId={selectedEssayId}
      practiceChapter={practiceChapter}
      completedLessons={state.completedLessons}
      tocOpen={tocOpen}
      onSetTocOpen={setTocOpen}
      onSelectTab={setActiveTab}
      onSelectNotebookPage={handleOpenNotebookPage}
      onSelectEssay={handleOpenEssay}
      onSelectPracticeChapter={handleSelectPracticeChapter}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((v) => !v)}
      mistakeCount={Object.keys(state.mistakes).length}
      totalQuestionsCount={ALL_QUESTIONS.length}
      totalEssaysCount={ESSAY_TOPICS.length}
      breadcrumbParent={breadcrumbParent}
      breadcrumbTitle={breadcrumbTitle}
    >
      {activeTab === 'dashboard' && (
        <DashboardView
          allQuestions={ALL_QUESTIONS}
          progress={state}
          onOpenToc={() => setTocOpen(true)}
          onNavigate={setActiveTab}
          onOpenNotebookPage={handleOpenNotebookPage}
          onResetProgress={resetAllProgress}
        />
      )}

      {activeTab === 'notebook' && (
        <SacredNotebookView
          activePage={notebookPage}
          onSelectPage={handleOpenNotebookPage}
          onOpenToc={() => setTocOpen(true)}
          completedLessons={state.completedLessons}
          onToggleComplete={toggleLessonComplete}
          onPracticeLesson={handlePracticeLesson}
          allQuestions={ALL_QUESTIONS}
        />
      )}

      {activeTab === 'practice' && (
        <PracticeQuizView
          allQuestions={ALL_QUESTIONS}
          initialChapter={practiceChapter}
          initialLesson={practiceLesson}
          bookmarks={state.bookmarks}
          answeredMap={state.answeredMap}
          onRecordAnswer={recordAnswer}
          onToggleBookmark={toggleBookmark}
          onOpenLesson={handleOpenNotebookPage}
        />
      )}

      {activeTab === 'exam' && (
        <MockExamView
          allQuestions={ALL_QUESTIONS}
          onSaveExamResult={recordExamResult}
          onOpenLesson={handleOpenNotebookPage}
        />
      )}

      {activeTab === 'mistakes' && (
        <MistakeNotebookView
          allQuestions={ALL_QUESTIONS}
          mistakes={state.mistakes}
          bookmarks={state.bookmarks}
          onResolveMistake={resolveMistake}
          onClearAllMistakes={clearAllMistakes}
          onToggleBookmark={toggleBookmark}
          onRecordAnswer={recordAnswer}
          onOpenLesson={handleOpenNotebookPage}
        />
      )}

      {activeTab === 'bank' && (
        <QuestionBankView
          allQuestions={ALL_QUESTIONS}
          bookmarks={state.bookmarks}
          onToggleBookmark={toggleBookmark}
          onOpenLesson={handleOpenNotebookPage}
        />
      )}

      {activeTab === 'essays' && (
        <EssayBankView
          selectedEssayId={selectedEssayId}
          onSelectEssay={handleOpenEssay}
          onOpenToc={() => setTocOpen(true)}
          onOpenLesson={handleOpenNotebookPage}
        />
      )}
    </Layout>
  );
}

export default App;
