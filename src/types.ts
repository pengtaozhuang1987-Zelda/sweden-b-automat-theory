export type KnowledgeCategoryId =
  | 'automat-b'
  | 'trafikregler'
  | 'vagmarken'
  | 'trafiksakerhet'
  | 'fordon-miljo'
  | 'personliga';

export type ExamDomain =
  | 'Trafikregler'
  | 'Trafiksäkerhet'
  | 'Fordonskännedom'
  | 'Miljö'
  | 'Personliga förutsättningar';

export type QuestionTag = '情景判断' | '交通标志' | '自动挡B' | '核心规则' | '计算与距离';

export type SignCategory =
  | 'varningsmarken'
  | 'vajningsplikt'
  | 'forbudsmarken'
  | 'pabudsmarken'
  | 'anvisningsmarken'
  | 'tillaggstavlor';

export interface KnowledgeItem {
  id: string;
  category: KnowledgeCategoryId;
  title: string;
  swedishTerm: string;
  summary: string;
  keyPoints: string[];
  examTip: string;
  automatNote?: string;
  officialRef: string;
  highFrequency?: boolean;
}

export interface RoadSignItem {
  id: string;
  code: string;
  nameZh: string;
  nameSv: string;
  category: SignCategory;
  shapeDesc: string;
  ruleDesc: string;
  examTrap?: string;
}

export type ScenarioVisualId =
  | 'hogerregeln-4way'
  | 'utfartsregeln-parking'
  | 'roundabout-exit'
  | 'crosswalk-parking-10m'
  | 'busstop-parking'
  | 'overtaking-hill'
  | 'night-meeting-lights'
  | 'wildlife-dusk'
  | 'winter-braking-4x'
  | 'motorway-merge'
  | 'cyclist-right-turn'
  | 'automat-slope-b'
  | 'schoolbus-children'
  | 'sign-vajningsplikt'
  | 'sign-stopplikt'
  | 'sign-huvudled'
  | 'sign-forbjuden-infart'
  | 'sign-cirkulationsplats'
  | 'sign-gangfartsomrade'
  | 'sign-miljozon'
  | 'sign-datumparkering'
  | 'sign-motesforetrade'
  | 'sign-kurva'
  | 'sign-vilt'
  | 'sign-vagarbete'
  | 'sign-vagkorsning'
  | 'sign-overgangsstalle'
  | 'sign-forbud-fordon'
  | 'sign-omkorning'
  | 'sign-hastighet50'
  | 'sign-parkering-forbud'
  | 'sign-stanna-forbud'
  | 'sign-rakt-fram'
  | 'sign-motorvag'
  | 'sign-stracka';

export type QuestionLangMode = 'bilingual' | 'en' | 'zh';

export interface QuestionEnEntry {
  p: string;
  o: [string, string, string, string];
  e: string;
}

export interface Question {
  id: string;
  domain: ExamDomain;
  knowledgeCategory: KnowledgeCategoryId;
  isScenarioJudgment: boolean;
  tags: QuestionTag[];
  prompt: string;
  promptEn?: string;
  swedishHint?: string;
  visualId?: ScenarioVisualId;
  options: [string, string, string, string];
  optionsEn?: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  explanationEn?: string;
  officialRule: string;
}

export interface ExamQuestionSlot {
  question: Question;
  isTestQuestion: boolean; // 5 out of 70 are ungraded Trafikverket test questions
  shuffledOrder?: number[]; // optional, keep 4 options clear A/B/C/D
}

export interface WrongQuestionRecord {
  questionId: string;
  wrongCount: number;
  lastSelectedIndex: number;
  lastWrongAt: string;
  resolved: boolean;
  note?: string;
}

export interface ExamHistoryRecord {
  id: string;
  date: string;
  scoredCorrect: number;
  scoredTotal: 65;
  testCorrect: number;
  testTotal: 5;
  passed: boolean; // scoredCorrect >= 52
  durationSeconds: number;
  scenarioCorrect: number;
  scenarioTotal: number;
  domainBreakdown: Record<ExamDomain, { correct: number; total: number }>;
}

export interface UserProgress {
  masteredKnowledgeIds: string[];
  bookmarkedKnowledgeIds: string[];
  wrongQuestions: Record<string, WrongQuestionRecord>;
  examHistory: ExamHistoryRecord[];
  practicedQuestionIds: string[];
}
