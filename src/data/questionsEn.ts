import { QuestionEnEntry } from '../types';
import { QUESTIONS_EN_PART_1 } from './questionsEnPart1';
import { QUESTIONS_EN_PART_2 } from './questionsEnPart2';
import { QUESTIONS_EN_PART_3 } from './questionsEnPart3';
import { QUESTIONS_EN_PART_4 } from './questionsEnPart4';

export const QUESTIONS_EN_MAP: Record<string, QuestionEnEntry> = {
  ...QUESTIONS_EN_PART_1,
  ...QUESTIONS_EN_PART_2,
  ...QUESTIONS_EN_PART_3,
  ...QUESTIONS_EN_PART_4,
};
