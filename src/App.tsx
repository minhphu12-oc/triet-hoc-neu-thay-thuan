import React, { useState } from 'react';
import { ChapterId, LessonId, NavTab } from './types/study';
import { ALL_QUESTIONS, ESSAY_TOPICS } from './data';
import { useStudyStore } from './hooks/useStudyStore';
import { Layout } from './components/Layout';
import { DashboardView } from './components/DashboardView';
import { SacredNotebookView } from './components/SacredNotebookView';
import { PracticeQuizView } from './components/PracticeQuizView';
import { MockExamView } from './components/MockExamView';
import { MistakeNotebookView } from './components/MistakeNotebookView';
import { QuestionBankView } from './components/QuestionBankView';
import { EssayBankView } from './components/EssayBankView';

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

  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [selectedLessonId, setSelectedLessonId] = useState<LessonId>('lesson-01');
  const [practiceChapter, setPracticeChapter] = useState<ChapterId | 'all'>('all');
  const [practiceLesson, setPracticeLesson] = useState<LessonId | 'all'>('all');

  const handleOpenLesson = (lessonId: LessonId) => {
    setSelectedLessonId(lessonId);
    setActiveTab('notebook');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartChapterPractice = (chapter: ChapterId) => {
    setPracticeChapter(chapter);
    setPracticeLesson('all');
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeLesson = (lessonId: LessonId) => {
    setPracticeChapter('all');
    setPracticeLesson(lessonId);
    setActiveTab('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Layout
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      darkMode={darkMode}
      onToggleDarkMode={() => setDarkMode((v) => !v)}
      mistakeCount={Object.keys(state.mistakes).length}
      totalQuestionsCount={ALL_QUESTIONS.length}
      totalEssaysCount={ESSAY_TOPICS.length}
    >
      {activeTab === 'dashboard' && (
        <DashboardView
          allQuestions={ALL_QUESTIONS}
          progress={state}
          onNavigate={setActiveTab}
          onStartChapterPractice={handleStartChapterPractice}
          onOpenLesson={handleOpenLesson}
          onResetProgress={resetAllProgress}
        />
      )}

      {activeTab === 'notebook' && (
        <SacredNotebookView
          selectedLessonId={selectedLessonId}
          onSelectLesson={setSelectedLessonId}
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
          onOpenLesson={handleOpenLesson}
        />
      )}

      {activeTab === 'exam' && (
        <MockExamView
          allQuestions={ALL_QUESTIONS}
          onSaveExamResult={recordExamResult}
          onOpenLesson={handleOpenLesson}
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
          onOpenLesson={handleOpenLesson}
        />
      )}

      {activeTab === 'bank' && (
        <QuestionBankView
          allQuestions={ALL_QUESTIONS}
          bookmarks={state.bookmarks}
          onToggleBookmark={toggleBookmark}
          onOpenLesson={handleOpenLesson}
        />
      )}

      {activeTab === 'essays' && <EssayBankView onOpenLesson={handleOpenLesson} />}
    </Layout>
  );
}

export default App;
