import { ExamHistoryRecord, UserProgress, WrongQuestionRecord } from '../types';

const STORAGE_KEY = 'sweden_b_automat_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  masteredKnowledgeIds: [],
  bookmarkedKnowledgeIds: [],
  wrongQuestions: {},
  examHistory: [],
  practicedQuestionIds: [],
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      masteredKnowledgeIds: Array.isArray(parsed.masteredKnowledgeIds) ? parsed.masteredKnowledgeIds : [],
      bookmarkedKnowledgeIds: Array.isArray(parsed.bookmarkedKnowledgeIds) ? parsed.bookmarkedKnowledgeIds : [],
      wrongQuestions: parsed.wrongQuestions && typeof parsed.wrongQuestions === 'object' ? parsed.wrongQuestions : {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      practicedQuestionIds: Array.isArray(parsed.practicedQuestionIds) ? parsed.practicedQuestionIds : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function recordWrongAnswer(
  progress: UserProgress,
  questionId: string,
  selectedIndex: number
): UserProgress {
  const existing: WrongQuestionRecord | undefined = progress.wrongQuestions[questionId];
  const updatedRecord: WrongQuestionRecord = {
    questionId,
    wrongCount: (existing?.wrongCount ?? 0) + 1,
    lastSelectedIndex: selectedIndex,
    lastWrongAt: new Date().toISOString(),
    resolved: false,
    note: existing?.note,
  };
  return {
    ...progress,
    wrongQuestions: {
      ...progress.wrongQuestions,
      [questionId]: updatedRecord,
    },
  };
}

export function markWrongResolved(
  progress: UserProgress,
  questionId: string,
  resolved: boolean
): UserProgress {
  const existing = progress.wrongQuestions[questionId];
  if (!existing) return progress;
  return {
    ...progress,
    wrongQuestions: {
      ...progress.wrongQuestions,
      [questionId]: {
        ...existing,
        resolved,
      },
    },
  };
}

export function removeWrongRecord(progress: UserProgress, questionId: string): UserProgress {
  const next = { ...progress.wrongQuestions };
  delete next[questionId];
  return {
    ...progress,
    wrongQuestions: next,
  };
}

export function appendExamHistory(
  progress: UserProgress,
  record: ExamHistoryRecord
): UserProgress {
  return {
    ...progress,
    examHistory: [record, ...progress.examHistory].slice(0, 30),
  };
}
