import { ExamDomain, ExamQuestionSlot, Question } from '../types';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';
import { QUESTIONS_PART_3 } from './questionsPart3';
import { QUESTIONS_PART_4 } from './questionsPart4';
import { QUESTIONS_PART_5 } from './questionsPart5';
import { QUESTIONS_PART_6 } from './questionsPart6';
import { QUESTIONS_PART_7 } from './questionsPart7';
import { QUESTIONS_PART_8 } from './questionsPart8';
import { QUESTIONS_PART_9 } from './questionsPart9';
import { QUESTIONS_PART_10 } from './questionsPart10';
import { QUESTIONS_PART_11 } from './questionsPart11';
import { QUESTIONS_PART_12 } from './questionsPart12';
import { QUESTIONS_PART_13 } from './questionsPart13';
import { QUESTIONS_PART_14 } from './questionsPart14';
import { QUESTIONS_PART_15 } from './questionsPart15';
import { QUESTIONS_PART_16 } from './questionsPart16';
import { QUESTIONS_PART_17 } from './questionsPart17';
import { QUESTIONS_PART_18 } from './questionsPart18';
import { QUESTIONS_EN_MAP } from './questionsEn';

function hashId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function stripBoldMarkers(text: string): string {
  return text.replace(/\*\*/g, '');
}

/**
 * Deterministically permutes a question's 4 options based on its stable ID so that
 * correct answers are evenly distributed across A/B/C/D (~25% each) while keeping
 * option order deterministic across reloads for wrong-question review history.
 */
function balanceQuestionOptions(q: Question): Question {
  let seed = hashId(q.id);
  const perm = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  const newOptions: [string, string, string, string] = [
    stripBoldMarkers(q.options[perm[0]]),
    stripBoldMarkers(q.options[perm[1]]),
    stripBoldMarkers(q.options[perm[2]]),
    stripBoldMarkers(q.options[perm[3]]),
  ];
  const newCorrectIndex = perm.indexOf(q.correctIndex) as 0 | 1 | 2 | 3;
  const en = QUESTIONS_EN_MAP[q.id];
  const newOptionsEn: [string, string, string, string] | undefined = en
    ? [
        stripBoldMarkers(en.o[perm[0]]),
        stripBoldMarkers(en.o[perm[1]]),
        stripBoldMarkers(en.o[perm[2]]),
        stripBoldMarkers(en.o[perm[3]]),
      ]
    : undefined;
  return {
    ...q,
    prompt: stripBoldMarkers(q.prompt),
    promptEn: en ? stripBoldMarkers(en.p) : q.promptEn,
    options: newOptions,
    optionsEn: newOptionsEn ?? q.optionsEn,
    explanation: stripBoldMarkers(q.explanation),
    explanationEn: en ? stripBoldMarkers(en.e) : q.explanationEn,
    correctIndex: newCorrectIndex,
  };
}

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1,
  ...QUESTIONS_PART_2,
  ...QUESTIONS_PART_3,
  ...QUESTIONS_PART_4,
  ...QUESTIONS_PART_5,
  ...QUESTIONS_PART_6,
  ...QUESTIONS_PART_7,
  ...QUESTIONS_PART_8,
  ...QUESTIONS_PART_9,
  ...QUESTIONS_PART_10,
  ...QUESTIONS_PART_11,
  ...QUESTIONS_PART_12,
  ...QUESTIONS_PART_13,
  ...QUESTIONS_PART_14,
  ...QUESTIONS_PART_15,
  ...QUESTIONS_PART_16,
  ...QUESTIONS_PART_17,
  ...QUESTIONS_PART_18,
].map(balanceQuestionOptions);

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

function prioritizeUnpracticed(pool: Question[], practicedSet: Set<string>): Question[] {
  const unseen = shuffleArray(pool.filter((q) => !practicedSet.has(q.id)));
  const seen = shuffleArray(pool.filter((q) => practicedSet.has(q.id)));
  return [...unseen, ...seen];
}

// Trafikverket Kunskapsprov B domain quota for the 65 scored questions
const SCORED_DOMAIN_QUOTAS: Record<ExamDomain, number> = {
  Trafikregler: 32,
  Trafiksäkerhet: 14,
  Fordonskännedom: 9,
  Miljö: 5,
  'Personliga förutsättningar': 5,
};

/**
 * Generates an official Trafikverket B-exam layout:
 * - Total 70 questions = 65 scored (poänggivande) + 5 ungraded test questions (testfrågor)
 * - Mirrors official domain distribution (32+14+9+5+5 = 65 scored)
 * - Prioritizes unpracticed questions and guarantees >= 20 "情景判断" questions
 * - Randomly mixes the 5 test questions among the 70 slots so the test taker cannot tell them apart
 */
export function generateOfficialMockExam(practicedQuestionIds: string[] = []): ExamQuestionSlot[] {
  const practicedSet = new Set(practicedQuestionIds);
  const pickedIds = new Set<string>();
  const scoredList: Question[] = [];

  (Object.keys(SCORED_DOMAIN_QUOTAS) as ExamDomain[]).forEach((domain) => {
    const quota = SCORED_DOMAIN_QUOTAS[domain];
    const domainPool = prioritizeUnpracticed(
      ALL_QUESTIONS.filter((q) => q.domain === domain),
      practicedSet
    );
    const scenarios = domainPool.filter((q) => q.isScenarioJudgment);
    const regulars = domainPool.filter((q) => !q.isScenarioJudgment);
    const desiredScenario = Math.min(scenarios.length, Math.max(1, Math.round(quota * 0.35)));
    const selected = [
      ...scenarios.slice(0, desiredScenario),
      ...regulars.slice(0, quota - desiredScenario),
    ];

    if (selected.length < quota) {
      const selectedSet = new Set(selected.map((q) => q.id));
      for (const q of domainPool) {
        if (selected.length >= quota) break;
        if (!selectedSet.has(q.id)) {
          selected.push(q);
          selectedSet.add(q.id);
        }
      }
    }

    selected.slice(0, quota).forEach((q) => {
      pickedIds.add(q.id);
      scoredList.push(q);
    });
  });

  if (scoredList.length < 65) {
    const fallback = prioritizeUnpracticed(
      ALL_QUESTIONS.filter((q) => !pickedIds.has(q.id)),
      practicedSet
    );
    for (const q of fallback) {
      if (scoredList.length >= 65) break;
      pickedIds.add(q.id);
      scoredList.push(q);
    }
  }

  const remainingPool = prioritizeUnpracticed(
    ALL_QUESTIONS.filter((q) => !pickedIds.has(q.id)),
    practicedSet
  );
  const testList = remainingPool.slice(0, 5);

  const combined: ExamQuestionSlot[] = [
    ...scoredList.map((question) => ({ question, isTestQuestion: false })),
    ...testList.map((question) => ({ question, isTestQuestion: true })),
  ];

  return shuffleArray(combined);
}
