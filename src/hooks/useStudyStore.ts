import { useState, useEffect, useCallback } from 'react';
import { ExamHistoryItem, LessonId } from '../types/study';

const STORAGE_KEY = 'triet_neu_thay_thuan_progress_v1';
const THEME_KEY = 'triet_neu_theme';

export interface MistakeRecord {
  questionId: string;
  wrongCount: number;
  lastSelectedIndex: number;
  updatedAt: string;
}

export interface StudyProgressState {
  answeredMap: Record<string, { isCorrect: boolean; selectedIndex: number }>;
  mistakes: Record<string, MistakeRecord>;
  bookmarks: string[];
  completedLessons: LessonId[];
  examHistory: ExamHistoryItem[];
}

const DEFAULT_STATE: StudyProgressState = {
  answeredMap: {},
  mistakes: {},
  bookmarks: [],
  completedLessons: [],
  examHistory: [],
};

export function useStudyStore() {
  const [state, setState] = useState<StudyProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_STATE;
      return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_STATE;
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  }, [darkMode]);

  const recordAnswer = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      setState((prev) => {
        const nextMistakes = { ...prev.mistakes };
        if (!isCorrect) {
          const existing = nextMistakes[questionId];
          nextMistakes[questionId] = {
            questionId,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastSelectedIndex: selectedIndex,
            updatedAt: new Date().toISOString(),
          };
        }
        return {
          ...prev,
          answeredMap: {
            ...prev.answeredMap,
            [questionId]: { isCorrect, selectedIndex },
          },
          mistakes: nextMistakes,
        };
      });
    },
    []
  );

  const resolveMistake = useCallback((questionId: string) => {
    setState((prev) => {
      const nextMistakes = { ...prev.mistakes };
      delete nextMistakes[questionId];
      return { ...prev, mistakes: nextMistakes };
    });
  }, []);

  const clearAllMistakes = useCallback(() => {
    setState((prev) => ({ ...prev, mistakes: {} }));
  }, []);

  const toggleBookmark = useCallback((questionId: string) => {
    setState((prev) => {
      const exists = prev.bookmarks.includes(questionId);
      return {
        ...prev,
        bookmarks: exists
          ? prev.bookmarks.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarks],
      };
    });
  }, []);

  const toggleLessonComplete = useCallback((lessonId: LessonId) => {
    setState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  }, []);

  const recordExamResult = useCallback(
    (
      item: ExamHistoryItem,
      wrongAnswers: { questionId: string; selectedIndex: number }[],
      allAttempted: { questionId: string; selectedIndex: number; isCorrect: boolean }[]
    ) => {
      setState((prev) => {
        const nextMistakes = { ...prev.mistakes };
        for (const w of wrongAnswers) {
          const existing = nextMistakes[w.questionId];
          nextMistakes[w.questionId] = {
            questionId: w.questionId,
            wrongCount: (existing?.wrongCount ?? 0) + 1,
            lastSelectedIndex: w.selectedIndex,
            updatedAt: new Date().toISOString(),
          };
        }
        const nextAnswered = { ...prev.answeredMap };
        for (const a of allAttempted) {
          nextAnswered[a.questionId] = {
            isCorrect: a.isCorrect,
            selectedIndex: a.selectedIndex,
          };
        }
        return {
          ...prev,
          answeredMap: nextAnswered,
          mistakes: nextMistakes,
          examHistory: [item, ...prev.examHistory].slice(0, 25),
        };
      });
    },
    []
  );

  const resetAllProgress = useCallback(() => {
    setState(DEFAULT_STATE);
  }, []);

  return {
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
  };
}
