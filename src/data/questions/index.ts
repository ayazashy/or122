import type { ChapterId, McqQuestion } from '../../types';
import { CH1_MODELING_QUESTIONS } from './ch1Modeling';
import { CH2_GRAPHICAL_QUESTIONS } from './ch2Graphical';
import { CH3_SENSITIVITY_QUESTIONS } from './ch3Sensitivity';
import { CH4_SIMPLEX_QUESTIONS } from './ch4Simplex';
import { CH5_TRANSPORTATION_QUESTIONS } from './ch5Transportation';
import { CH6_ASSIGNMENT_QUESTIONS } from './ch6Assignment';
import { CH7_NONLINEAR_QUESTIONS } from './ch7Nonlinear1D';
import { CH8_DECISION_QUESTIONS } from './ch8DecisionTheory';

export const ALL_QUESTIONS: McqQuestion[] = [
  ...CH1_MODELING_QUESTIONS,
  ...CH2_GRAPHICAL_QUESTIONS,
  ...CH3_SENSITIVITY_QUESTIONS,
  ...CH4_SIMPLEX_QUESTIONS,
  ...CH5_TRANSPORTATION_QUESTIONS,
  ...CH6_ASSIGNMENT_QUESTIONS,
  ...CH7_NONLINEAR_QUESTIONS,
  ...CH8_DECISION_QUESTIONS,
];

export const QUESTIONS_BY_CHAPTER: Record<ChapterId, McqQuestion[]> = {
  ch1: CH1_MODELING_QUESTIONS,
  ch2: CH2_GRAPHICAL_QUESTIONS,
  ch3: CH3_SENSITIVITY_QUESTIONS,
  ch4: CH4_SIMPLEX_QUESTIONS,
  ch5: CH5_TRANSPORTATION_QUESTIONS,
  ch6: CH6_ASSIGNMENT_QUESTIONS,
  ch7: CH7_NONLINEAR_QUESTIONS,
  ch8: CH8_DECISION_QUESTIONS,
};

export interface RepeatClusterSummary {
  id: string;
  chapterId: ChapterId;
  titleAr: string;
  titleEn: string;
  exams: string;
  repeats: number;
}

export const REPEAT_CLUSTERS: RepeatClusterSummary[] = [
  {
    id: 'cl-6x6-profit',
    chapterId: 'ch6',
    titleAr: 'مصفوفة أرباح التخصيص $6 \\times 6$ (عمال 1–6 $\\times$ شوارع 1–6 = $159$)',
    titleEn: '$6 \\times 6$ Profit Assignment Matrix (Workers 1–6 $\\times$ Ave 1–6 = $159$)',
    exams: 'Mid2 432 · Final 442 · Final 1444',
    repeats: 3,
  },
  {
    id: 'cl-4x4-devices',
    chapterId: 'ch6',
    titleAr: 'مصفوفة تخصيص $4 \\times 4$ للأجهزة (TV/PC/Laptop/Printer = $8$)',
    titleEn: '$4 \\times 4$ Devices Assignment (TV/PC/Laptop/Printer = $8$)',
    exams: 'Mid2 451 · Mid2 452',
    repeats: 3,
  },
  {
    id: 'cl-3x3-tp-nwcm',
    chapterId: 'ch5',
    titleAr: 'مسألة النقل $3 \\times 3$ بالركن الشمالي الغربي ($x_{22} = 10, Z = 1020$)',
    titleEn: '$3 \\times 3$ Transportation NWCM ($x_{22} = 10, Z = 1020$)',
    exams: 'Mid2 451 · Mid2 452',
    repeats: 3,
  },
  {
    id: 'cl-lp-tp-assign',
    chapterId: 'ch5',
    titleAr: 'تحديد قيود النقل (العرض/الطلب) وقيود التخصيص الثنائية ($= 1$)',
    titleEn: 'Identifying TP Supply/Demand & Assignment Binary ($= 1$) Constraints',
    exams: '1436 · 1437 · 1438 · 432 · 442 · 452 · 461',
    repeats: 7,
  },
  {
    id: 'cl-modi-loop',
    chapterId: 'ch5',
    titleAr: 'حساب $u_i$ و $v_j$ و $\\delta_{ij}$ وتنفيذ حلقة تحوير واحدة MODI',
    titleEn: 'MODI $u_i, v_j, \\delta_{ij} = u_i + v_j - c_{ij}$ & 1 Closed-Loop Iteration',
    exams: '1436 · 1437-1 · 1437-2 · 1438 · 432 · 442 · 451 · 461',
    repeats: 8,
  },
  {
    id: 'cl-ex7-q4',
    chapterId: 'ch7',
    titleAr: 'تصنيف النقاط ($-4x^3+5x^2$: ثابتة، جذر، عظمى، صغرى، والنهاية على $[a,b]$)',
    titleEn: 'Critical Taxonomy ($-4x^3+5x^2$: Fixed, Root, Max/Min) & $[a,b]$ Endpoints',
    exams: 'Ch.8 Lecture · Exercise 7 Q1–Q4 & HW',
    repeats: 3,
  },
  {
    id: 'cl-dt-theory',
    chapterId: 'ch8',
    titleAr: 'معايير نظرية القرار (Most Likelihood و Laplace وصيغة هورويتز $+/-$)',
    titleEn: 'Decision Theory Rules (Most Likelihood under Risk, Laplace, Hurwicz Formula Sign)',
    exams: 'Final 432 · Final 452 · Decision Theory Notes',
    repeats: 3,
  },
  {
    id: 'cl-dt-hurwicz-range',
    chapterId: 'ch8',
    titleAr: 'فترة معامل التفاؤل $\\alpha$ في هورويتز أو فترة الاحتمال $p$ للأمثلية',
    titleEn: 'Hurwicz Optimistic $\\alpha$-Range & Probability $p$-Range Keeping Opt. Strategy',
    exams: 'Final 2021 · Final 451 · Final 452',
    repeats: 3,
  },
  {
    id: 'cl-dt-lecture-repeat',
    chapterId: 'ch8',
    titleAr: 'تكرار أمثلة المحاضرة وتمارين 8 (EOL=$1.8$ و Ex 19.2 و 1441)',
    titleEn: 'Verbatim Lecture & Tutorial Repeats (Lecture Ex4 EOL=$1.8$, HW 19.2, 1441 EOL)',
    exams: 'Lecture Notes · Exercises 8 · Final 432 · Final 451 · Final 1441',
    repeats: 4,
  },
];
