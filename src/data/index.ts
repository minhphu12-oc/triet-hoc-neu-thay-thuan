import {
  CHAPTER_METAS,
  NOTEBOOK_LESSONS,
  CONCEPT_TRAPS,
  METHODOLOGY_DISEASES,
} from './voTrietThanThanh';
import { MCQ_CHAPTER_1 } from './mcqChapter1';
import { MCQ_CHAPTER_2A } from './mcqChapter2A';
import { MCQ_CHAPTER_2B } from './mcqChapter2B';
import { MCQ_CHAPTER_3 } from './mcqChapter3';
import { TRUE_FALSE_THAY_THUAN } from './trueFalseThayThuan';
import { ESSAY_TOPICS } from './essayTopics';
import {
  EXAM_PRESETS,
  buildExamQuestions,
  buildRandomExamQuestions,
} from './examPresets';
import { QuizQuestion, ChapterId } from '../types/study';

export {
  CHAPTER_METAS,
  NOTEBOOK_LESSONS,
  CONCEPT_TRAPS,
  METHODOLOGY_DISEASES,
  MCQ_CHAPTER_1,
  MCQ_CHAPTER_2A,
  MCQ_CHAPTER_2B,
  MCQ_CHAPTER_3,
  TRUE_FALSE_THAY_THUAN,
  ESSAY_TOPICS,
  EXAM_PRESETS,
  buildExamQuestions,
  buildRandomExamQuestions,
};

export const ALL_MCQ_QUESTIONS: QuizQuestion[] = [
  ...MCQ_CHAPTER_1,
  ...MCQ_CHAPTER_2A,
  ...MCQ_CHAPTER_2B,
  ...MCQ_CHAPTER_3,
];

export const ALL_QUESTIONS: QuizQuestion[] = [
  ...ALL_MCQ_QUESTIONS,
  ...TRUE_FALSE_THAY_THUAN,
];

export const CHAPTER_LABELS: Record<ChapterId, string> = {
  'chuong-1': 'Chương 1: Triết học & Vai trò trong đời sống',
  'chuong-2a': 'Chương 2A: Vật chất, Ý thức & Hai nguyên lý',
  'chuong-2b': 'Chương 2B: Phạm trù, Quy luật & Nhận thức',
  'chuong-3': 'Chương 3: Chủ nghĩa duy vật lịch sử',
};

export const CHAPTER_SHORT_LABELS: Record<ChapterId, string> = {
  'chuong-1': 'Chương 1',
  'chuong-2a': 'Chương 2A',
  'chuong-2b': 'Chương 2B',
  'chuong-3': 'Chương 3',
};

export function normalizeVi(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}
