export type ChapterId = 'chuong-1' | 'chuong-2a' | 'chuong-2b' | 'chuong-3';

export type QuestionKind = 'mcq' | 'true-false';

export type LessonId =
  | 'lesson-01'
  | 'lesson-02'
  | 'lesson-03'
  | 'lesson-04'
  | 'lesson-05'
  | 'lesson-06'
  | 'lesson-07'
  | 'lesson-08'
  | 'lesson-09'
  | 'lesson-10'
  | 'lesson-11'
  | 'lesson-12';

export type NavTab =
  | 'dashboard'
  | 'notebook'
  | 'practice'
  | 'exam'
  | 'mistakes'
  | 'bank'
  | 'essays';

export interface ChapterMeta {
  id: ChapterId;
  shortTitle: string;
  fullTitle: string;
  examWeight: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  kind: QuestionKind;
  chapter: ChapterId;
  lessonId: LessonId;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  keyword: string;
  explanation: string;
  example?: string;
  trapWarning?: string;
  difficulty?: 'co-ban' | 'van-dung' | 'nang-cao';
}

export interface NotebookSection {
  heading: string;
  summary: string;
  bullets: {
    label: string;
    detail: string;
    highlight?: string;
  }[];
  teacherExample?: string;
  methodologyNote?: string;
}

export interface RecallCard {
  prompt: string;
  answer: string;
  keyword: string;
}

export type DiagramType =
  | 'worldview-tree'
  | 'matter-consciousness'
  | 'dialectics-architecture'
  | 'six-categories'
  | 'three-laws'
  | 'cognition-cycle'
  | 'socio-economic-formation'
  | 'social-consciousness-5';

export interface NotebookLesson {
  id: LessonId;
  order: number;
  chapter: ChapterId;
  chapterLabel: string;
  title: string;
  subtitle: string;
  readingMinutes: number;
  goldenKeywords: { term: string; cue: string }[];
  diagramType?: DiagramType;
  sections: NotebookSection[];
  recallCards: RecallCard[];
}

export interface ConceptTrap {
  id: string;
  chapter: ChapterId;
  title: string;
  conceptA: { name: string; cue: string };
  conceptB: { name: string; cue: string };
  commonTrap: string;
  quickTip: string;
}

export interface MethodologyDisease {
  id: string;
  name: string;
  violatedPrinciple: string;
  manifestation: string;
  remedy: string;
}

export interface EssayTopic {
  id: string;
  order: number;
  chapter: ChapterId;
  chapterLabel: string;
  lessonId: LessonId;
  title: string;
  examFrequency: 'Rất hay thi' | 'Trọng tâm' | 'Vận dụng cao';
  prompt: string;
  keyConcepts: { term: string; definition: string }[];
  coreAnalysis: { heading: string; points: string[] }[];
  methodology: string[];
  practicalApplication: {
    vietnamEconomy: string[];
    neuStudent: string[];
  };
  scoringTips: string;
}

export interface ExamPreset {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  durationMinutes: number;
  questionCount: number;
  mode: 'neu-80' | 'midterm' | 'true-false-only' | 'chapter-focus';
  setIndex?: number;
  focusChapter?: ChapterId;
}

export interface ExamHistoryItem {
  id: string;
  presetTitle: string;
  completedAt: string;
  totalQuestions: number;
  correctCount: number;
  score10: number;
  durationSeconds: number;
  wrongQuestionIds: string[];
}
