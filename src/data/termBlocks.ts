import type { BlockFilter, ChapterId, ExamBlockId, TermBlockConfig } from '../types';

export const ACTIVE_TERM = '481';

/**
 * Single source of truth for Term 481's non-cumulative exam blocks.
 * To remap chapters for a future semester (e.g., 482 / 491), update this file only.
 */
export const TERM_BLOCKS: TermBlockConfig[] = [
  {
    id: 'midterm1',
    order: 1,
    titleAr: 'الاختبار الفصلي الأول',
    titleEn: 'Midterm 1',
    subtitleAr: 'النمذجة الخطية + الطريقة البيانية (غير تراكمي)',
    subtitleEn: 'LP Modeling + Graphical Method (Non-cumulative)',
    chapters: ['ch1', 'ch2'],
    examQuestionCount: 25,
    durationMinutes: 90,
    examFormatAr: 'اختبار فصلي (كتلة 1: فصلان مستقلان)',
    examFormatEn: 'Midterm Exam (Block 1: 2 standalone chapters)',
    accentColor: 'sky',
  },
  {
    id: 'midterm2',
    order: 2,
    titleAr: 'الاختبار الفصلي الثاني',
    titleEn: 'Midterm 2',
    subtitleAr: 'تحليل الحساسية + خوارزمية السمبلكس (غير تراكمي)',
    subtitleEn: 'Sensitivity Analysis + Simplex Algorithm (Non-cumulative)',
    chapters: ['ch3', 'ch4'],
    examQuestionCount: 30,
    durationMinutes: 90,
    examFormatAr: '30 سؤال اختيار من متعدد (جداول سمبلكس وحساسية)',
    examFormatEn: '30 MCQs (Simplex tableaus & Sensitivity analysis)',
    accentColor: 'violet',
  },
  {
    id: 'final',
    order: 3,
    isPriority: true,
    titleAr: 'الاختبار النهائي',
    titleEn: 'Final Exam',
    subtitleAr: 'النقل + التخصيص + الأمثلية غير الخطية في بُعد واحد ⭐',
    subtitleEn: 'Transportation + Assignment + Nonlinear 1D ⭐',
    chapters: ['ch5', 'ch6', 'ch7'],
    examQuestionCount: 40,
    durationMinutes: 180,
    examFormatAr: '40 سؤال اختيار من متعدد — تكرار عالٍ من الاختبارات السابقة',
    examFormatEn: '40 MCQs — High past-exam repeat frequency',
    accentColor: 'amber',
  },
];

export const OUT_OF_SCOPE_TOPICS = {
  term: ACTIVE_TERM,
  ar: [
    'نظرية القرار (Decision Theory: Laplace, Maximin, Maximax, Hurwicz, Savage, EOL)',
    'سلاسل ماركوف (Markov Chains)',
    'صفوف الانتظار (Queueing Theory)',
    'الشبكات ومسار أقصر طريق (Networks / Bellman / Kruskal)',
  ],
  en: [
    'Decision Theory (Laplace, Maximin, Maximax, Hurwicz, Savage, EOL)',
    'Markov Chains',
    'Queueing Theory',
    'Network Models (Shortest Path / Bellman / Kruskal)',
  ],
};

export function getBlockById(blockId: ExamBlockId): TermBlockConfig {
  const found = TERM_BLOCKS.find((b) => b.id === blockId);
  return found ?? TERM_BLOCKS[2];
}

export function getBlockForChapter(chapterId: ChapterId): TermBlockConfig {
  return TERM_BLOCKS.find((b) => b.chapters.includes(chapterId)) ?? TERM_BLOCKS[0];
}

export function getChaptersForFilter(filter: BlockFilter): ChapterId[] {
  if (filter === 'all') {
    return TERM_BLOCKS.flatMap((b) => b.chapters);
  }
  return getBlockById(filter).chapters;
}
