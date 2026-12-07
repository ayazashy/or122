export type Lang = 'ar' | 'en';
export type ThemeMode = 'light' | 'dark';
export type ActiveTab = 'dashboard' | 'study' | 'practice' | 'simulator' | 'plan';

export type ExamBlockId = 'midterm1' | 'midterm2' | 'final';
export type BlockFilter = 'all' | ExamBlockId;

export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5' | 'ch6' | 'ch7' | 'ch8';

export type SourceTag =
  | 'past_exam'
  | 'official_exercise'
  | 'lecture_example'
  | 'exam_drill';

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface TermBlockConfig {
  id: ExamBlockId;
  order: number;
  titleAr: string;
  titleEn: string;
  subtitleAr: string;
  subtitleEn: string;
  chapters: ChapterId[];
  isPriority?: boolean;
  examQuestionCount: number;
  durationMinutes: number;
  examFormatAr: string;
  examFormatEn: string;
  accentColor: 'sky' | 'violet' | 'amber';
}

export interface FormulaItem {
  labelAr: string;
  labelEn: string;
  tex: string;
  noteAr?: string;
  noteEn?: string;
}

export interface ConceptSection {
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  bulletsAr?: string[];
  bulletsEn?: string[];
}

export type ExplanationMode = 'scratch' | 'summary';

export interface UserProfile {
  name: string;
  onboarded: boolean;
}

export interface FoundationPart {
  termEn: string;
  meaningAr: string;
}

export interface ChapterFoundation {
  contextAr: string;
  parts: FoundationPart[];
  whyAr: string;
  howStepsAr: string[];
}

export interface ChapterVideo {
  title: string;
  videoId: string;
  isReview?: boolean;
}

export interface WalkthroughStep {
  titleAr: string;
  explanationAr: string;
  formulaTex?: string;
  visual?: QuestionVisual;
}

export interface ChapterMeta {
  id: ChapterId;
  code: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  ksuExamTipAr: string;
  ksuExamTipEn: string;
  warningBannerAr?: string;
  warningBannerEn?: string;
  foundation: ChapterFoundation;
  checklistAr: string[];
  checklistEn: string[];
  formulas: FormulaItem[];
  concepts: ConceptSection[];
  workedVisual?: QuestionVisual;
  walkthrough?: WalkthroughStep[];
  videos?: ChapterVideo[];
}

export interface SimplexTableauVisual {
  kind: 'simplex';
  headers: string[];
  rows: {
    bv: string;
    cells: (string | number)[];
    ratio?: string;
    isZRow?: boolean;
    isPivotRow?: boolean;
  }[];
  pivotColIndex?: number;
  pivotCellCoord?: { rowIndex: number; colIndex: number };
  maskedSymbols?: Record<string, string>;
  captionAr?: string;
  captionEn?: string;
}

export interface TransportationMatrixVisual {
  kind: 'transportation';
  rowLabels: string[];
  colLabels: string[];
  costs: (number | 'inf')[][];
  allocations?: (number | 'eps' | null)[][];
  supply: number[];
  demand: number[];
  u?: (number | null)[];
  v?: (number | null)[];
  deltas?: (number | null)[][];
  loopMarks?: ('+' | '-' | null)[][];
  isMaximization?: boolean;
  captionAr?: string;
  captionEn?: string;
}

export interface HungarianMatrixVisual {
  kind: 'assignment';
  rowLabels: string[];
  colLabels: string[];
  matrix: number[][];
  isMaximization?: boolean;
  coveredRows?: number[];
  coveredCols?: number[];
  assignedCells?: [number, number][];
  hValue?: number;
  captionAr?: string;
  captionEn?: string;
}

export interface IterationTableVisual {
  kind: 'iteration';
  method: 'bisection' | 'newton';
  headers: string[];
  rows: (string | number)[][];
  stopRowIndex?: number;
  captionAr?: string;
  captionEn?: string;
}

export interface GenericTableVisual {
  kind: 'table';
  headers: string[];
  rows: (string | number)[][];
  captionAr?: string;
  captionEn?: string;
}

export interface DecisionMatrixVisual {
  kind: 'decision';
  tableType: 'profit' | 'cost' | 'regret';
  rowHeaderLabel?: string;
  colGroupLabel?: string;
  rowLabels: string[];
  colLabels: string[];
  probabilities?: (number | string)[];
  values: (number | string)[][];
  summaryColLabel?: string;
  summaryColValues?: (number | string)[];
  highlightRowIndex?: number;
  captionAr?: string;
  captionEn?: string;
}

export type QuestionVisual =
  | SimplexTableauVisual
  | TransportationMatrixVisual
  | HungarianMatrixVisual
  | IterationTableVisual
  | DecisionMatrixVisual
  | GenericTableVisual;

export interface McqOption {
  id: OptionLetter;
  textAr: string;
  textEn: string;
}

export interface McqQuestion {
  id: string;
  chapterId: ChapterId;
  groupId?: string;
  sourceTag: SourceTag;
  sourceExam: string;
  repeatCount: number;
  isHighYield: boolean;
  mathVerified: boolean;
  promptAr: string;
  promptEn: string;
  stemAr?: string;
  stemEn?: string;
  visual?: QuestionVisual;
  options: McqOption[];
  correctOptionId: OptionLetter;
  stepsAr: string[];
  stepsEn: string[];
  trapAr?: string;
  trapEn?: string;
  tags: string[];
}

export type QuestionStatus = 'unseen' | 'wrong' | 'review' | 'mastered';

export interface QuestionProgressEntry {
  status: QuestionStatus;
  selectedOptionId?: OptionLetter;
  attempts: number;
  bookmarked: boolean;
  note?: string;
  updatedAt: string;
}

export interface ExamAttemptRecord {
  id: string;
  date: string;
  mode: 'final40' | 'finalHighYield' | 'midterm1' | 'midterm2';
  totalQuestions: number;
  correctCount: number;
  durationSec: number;
  byChapter: Partial<Record<ChapterId, { correct: number; total: number }>>;
}

export interface StudyPlanState {
  targetBlock: ExamBlockId;
  daysUntilExam: number;
  completedTasks: string[];
}

export interface UserProgressState {
  version: 1;
  profile: UserProfile;
  settings: {
    lang: Lang;
    theme: ThemeMode;
    activeBlock: BlockFilter;
    stepRevealMode: 'step' | 'all';
    explanationMode: ExplanationMode;
  };
  questionProgress: Record<string, QuestionProgressEntry>;
  chapterChecklist: Record<string, number[]>;
  chapterNotes: Record<string, string>;
  examHistory: ExamAttemptRecord[];
  studyPlan: StudyPlanState;
}
