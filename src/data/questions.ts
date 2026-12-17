import { ExamQuestionSlot, Question } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export const ALL_QUESTIONS: Question[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates an official Trafikverket B-exam layout:
 * - Total 70 questions = 65 scored (poänggivande) + 5 ungraded test questions (testfrågor)
 * - Guarantees strong inclusion of "情景判断" (Scenario Judgment) questions (>= 22 in every exam)
 * - Randomly mixes the 5 test questions among the 70 slots so the test taker cannot tell them apart
 */
export function generateOfficialMockExam(): ExamQuestionSlot[] {
  const scenarioPool = shuffleArray(ALL_QUESTIONS.filter((q) => q.isScenarioJudgment));
  const regularPool = shuffleArray(ALL_QUESTIONS.filter((q) => !q.isScenarioJudgment));

  // Ensure at least 24 scenario judgment questions + fill up to 70 total
  const chosenScenarios = scenarioPool.slice(0, Math.min(24, scenarioPool.length));
  const remainingNeeded = 70 - chosenScenarios.length;
  const leftoverScenarios = scenarioPool.slice(chosenScenarios.length);
  const restPool = shuffleArray([...regularPool, ...leftoverScenarios]);
  const selected70 = shuffleArray([...chosenScenarios, ...restPool.slice(0, remainingNeeded)]);

  // Mark exactly 5 random indices as testfrågor (65 remain scored)
  const indices = shuffleArray(selected70.map((_, idx) => idx));
  const testIndexSet = new Set(indices.slice(0, 5));

  return selected70.map((question, idx) => ({
    question,
    isTestQuestion: testIndexSet.has(idx),
  }));
}
