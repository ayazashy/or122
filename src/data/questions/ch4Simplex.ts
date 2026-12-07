import type { McqQuestion } from '../../types';

/**
 * Chapter 4: The Simplex Algorithm (Block 2 — Midterm 2)
 * Extracted from Mid2 462, Mid2 452, Mid2 451, Mid2 44, Mid2 432, & OR100 461 Mid2.
 */
export const CH4_SIMPLEX_QUESTIONS: McqQuestion[] = [
  // ---- Group 1: Mid2 462 Q1-5 & Mid2 432 Q1-4 ----
  {
    id: 'ch4-462-q1-5-basic',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q1-5',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = x_1 + 2x_2 + x_3$ بشرط $2x_1+x_2-2x_3\\le 4$، $x_1+2x_2+x_3\\le 3$، $2x_1-2x_2+x_3\\le 5$ ($x_i\\ge 0$): في التكرار الأول بالسمبلكس، أي متغير يدخل، وأي متغير يخرج، وما قيمة المتغير الأساسي الجديد $x_2$؟',
    promptEn:
      'For $\\max Z = x_1+2x_2+x_3$ s.t. $2x_1+x_2-2x_3\\le 4$, $x_1+2x_2+x_3\\le 3$, $2x_1-2x_2+x_3\\le 5$, identify entering, leaving, and the value of entering $x_2$ after Iteration 1:',
    options: [
      { id: 'A', textAr: 'يدخل $x_2$، يخرج $s_2$، قيمة $x_2 = 1.5$', textEn: '$x_2$ enters, $s_2$ leaves, $x_2 = 1.5$' },
      { id: 'B', textAr: 'يدخل $x_1$، يخرج $s_1$، قيمة $x_1 = 2$', textEn: '$x_1$ enters, $s_1$ leaves, $x_1 = 2$' },
      { id: 'C', textAr: 'يدخل $x_3$، يخرج $s_3$، قيمة $x_3 = 5$', textEn: '$x_3$ enters, $s_3$ leaves, $x_3 = 5$' },
      { id: 'D', textAr: 'يدخل $x_2$، يخرج $s_1$، قيمة $x_2 = 4$', textEn: '$x_2$ enters, $s_1$ leaves, $x_2 = 4$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'صف Z الابتدائي: $[-1, -2, -1, 0, 0, 0 \\mid 0]$. أكبر قيمة سالبة هي $-2 \\implies$ يدخل $x_2$.',
      'اختبار النسبة لعمود $x_2$: $s_1: 4/1 = 4$، $s_2: 3/2 = 1.5$، $s_3: 5/(-2)$ مرفوض لأنه سالب!',
      'أصغر نسبة موجبة $1.5$ في صف $s_2 \\implies$ يخرج $s_2$ ويصبح $x_2 = 1.5$ وتصبح $Z = 2(1.5) = 3$.',
    ],
    stepsEn: [
      'Row Z $[-1,-2,-1,0,0,0]$ chooses most negative ($x_2$). Ratio test: $4/1=4, 3/2=1.5$, row 3 skipped ($-2<0$). Thus $s_2$ leaves and $x_2 = 1.5, Z = 3$.',
    ],
    tags: ['simplex', 'ratio-test'],
  },
  {
    id: 'ch4-462-q6-15-repeated',
    chapterId: 'ch4',
    groupId: 'grp-451-simplex',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 451 / 452 / 462',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'الجدول الوسيط التالي لـ 4 متغيرات تكرر في اختبارات 451 و 452 و 462:',
    stemEn: 'Repeated 4-variable Simplex tableau (Mid2 451, 452, 462):',
    visual: {
      kind: 'simplex',
      headers: ['BV', 'X1', 'X2', 'X3', 'X4', 'S1', 'S2', 'S3', 'S4', 'Z'],
      pivotColIndex: 4,
      pivotCellCoord: { rowIndex: 1, colIndex: 4 },
      rows: [
        { bv: 'Z', cells: [0, 3.17, 0, -1.33, -0.33, 0, 0, 1.83, 15], isZRow: true },
        { bv: 'X3', cells: [0, -1.33, 1, 0.67, 0.67, 0, 0, -0.67, 0], isPivotRow: true },
        { bv: 'S2', cells: [0, 0.17, 0, 1.67, -0.33, 1, 0, -0.17, 6] },
        { bv: 'S3', cells: [0, -3.83, 0, 2.17, 1.67, 0, 1, -3.17, 2] },
        { bv: 'X1', cells: [1, 3.5, 0, -0.5, -1.0, 0, 0, 1.5, 5] },
      ],
    },
    promptAr: 'بإجراء تكرار واحد على الجدول أعلاه، ما مقدار التحسن في $Z$، وما القيمة في صف $X_4$ الجديد عمود $X_3$، وما القيمة في صف $S_3$ عمود $S_1$؟',
    promptEn:
      'Perform 1 iteration above: find $\\Delta Z$, entry $(X_4, X_3)$, and entry $(S_3, S_1)$:',
    options: [
      { id: 'A', textAr: '$\\Delta Z = 0$، $(X_4, X_3)=1.5$، $(S_3, S_1)=-0.5$', textEn: '$\\Delta Z = 0$, $(X_4, X_3)=1.5$, $(S_3, S_1)=-0.5$' },
      { id: 'B', textAr: '$\\Delta Z = 1.25$، $(X_4, X_3)=0.75$، $(S_3, S_1)=0.5$', textEn: '$\\Delta Z = 1.25$, $(X_4, X_3)=0.75$, $(S_3, S_1)=0.5$' },
      { id: 'C', textAr: '$\\Delta Z = 0$، $(X_4, X_3)=3.5$، $(S_3, S_1)=-2$', textEn: '$\\Delta Z = 0$, $(X_4, X_3)=3.5$, $(S_3, S_1)=-2$' },
      { id: 'D', textAr: '$\\Delta Z = 2.15$، $(X_4, X_3)=-2.5$، $(S_3, S_1)=-3.25$', textEn: '$\\Delta Z = 2.15$, $(X_4, X_3)=-2.5$, $(S_3, S_1)=-3.25$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'يدخل $X_4$، والنسب: صف $X_3$ يعطي $0 / (2/3) = 0$ (تلاشي!) فيخرج $X_3$ ويبقى $Z=15$ ($\\Delta Z=0$).',
      'قسمة صف الارتكاز $X_3$ على $(2/3)$ تعطي في عمود $X_3$: $1 / (2/3) = 1.5$، وفي عمود $S_1$: $(2/3)/(2/3) = 1$.',
      'صف $S_3$ الجديد في عمود $S_1$: $\\frac{5}{3} - \\frac{13}{6}(1) = -\\frac{3}{6} = -0.5$.',
    ],
    stepsEn: [
      '$X_4$ enters and $X_3$ leaves with RT $=0 \\implies \\Delta Z = 0$. Exact pivot gives $(X_4, X_3) = 3/2 = 1.5$ and $(S_3, S_1) = -1/2 = -0.5$.',
    ],
    tags: ['simplex', 'degeneracy', 'high-repeat'],
  },
  {
    id: 'ch4-462-q6-bv-nbv',
    chapterId: 'ch4',
    groupId: 'grp-451-simplex',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q6-7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'في الجدول الوسيط السابق ($X_3, S_2, S_3, X_1$ في عمود BV)، ما المتغيرات الأساسية وما غير الأساسية؟',
    promptEn: 'In the Mid2 462 tableau above, list the current Basic Variables (BV) and Non-Basic Variables (NBV):',
    options: [
      { id: 'A', textAr: 'BV: $X_1, X_3, S_2, S_3$ | NBV: $X_2, X_4, S_1, S_4$', textEn: 'BV: $X_1, X_3, S_2, S_3$ | NBV: $X_2, X_4, S_1, S_4$' },
      { id: 'B', textAr: 'BV: $X_2, X_3, S_1, S_4$ | NBV: $S_1, S_2, S_3, S_4$', textEn: 'BV: $X_2, X_3, S_1, S_4$ | NBV: $S_1, S_2, S_3, S_4$' },
      { id: 'C', textAr: 'BV: $X_1, X_2, X_3, X_4$ | NBV: $S_1, S_2, S_3, S_4$', textEn: 'BV: $X_1, X_2, X_3, X_4$ | NBV: $S_1, S_2, S_3, S_4$' },
      { id: 'D', textAr: 'BV: $X_3, X_1, S_3, S_1$ | NBV: $X_2, X_4, S_1, S_2$', textEn: 'BV: $X_3, X_1, S_3, S_1$ | NBV: $X_2, X_4, S_1, S_2$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تُقرأ الأساسية مباشرة من عمود BV: $X_3, S_2, S_3, X_1$، والبقية غير أساسية وتساوي صفراً: $X_2, X_4, S_1, S_4$.',
    ],
    stepsEn: [
      'Basic variables appear in the BV column ($X_1, X_3, S_2, S_3$); the other 4 ($X_2, X_4, S_1, S_4$) are non-basic ($=0$).',
    ],
    tags: ['simplex', 'bv-nbv'],
  },
  // ---- Group 2: Mid2 452 Q1-7 & Q28-30 ----
  {
    id: 'ch4-452-q28-30-step1',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 452 Q28-30',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = 3x_1 + 2x_2 + 4x_3 + 2.5x_4$ بشرط: $2x_1+x_2+4.5x_3+2x_4 \\le 10$، $x_1+x_2+2x_3+2.5x_4 \\le 11$، $3x_1+4x_2+2x_3+2x_4 \\le 17$، $2x_1+3x_2+3x_3+x_4 \\le 10$: في التكرار الأول من الجدول الابتدائي، ما المتغير الداخل والخارج وقيمة $Z$ الجديدة؟',
    promptEn:
      'From the initial Simplex tableau of $\\max Z=3x_1+2x_2+4x_3+2.5x_4$ s.t. $2x_1+x_2+4.5x_3+2x_4\\le 10$, $x_1+x_2+2x_3+2.5x_4\\le 11$, $3x_1+4x_2+2x_3+2x_4\\le 17$, $2x_1+3x_2+3x_3+x_4\\le 10$, find entering, leaving, and $Z$ after 1st iteration:',
    options: [
      { id: 'A', textAr: 'يدخل $X_3$، يخرج $S_1$، قيمة $Z \\approx 8.89$', textEn: '$X_3$ enters, $S_1$ leaves, $Z = 40/4.5 \\approx 8.89$' },
      { id: 'B', textAr: 'يدخل $X_1$، يخرج $S_4$، قيمة $Z = 15$', textEn: '$X_1$ enters, $S_4$ leaves, $Z = 15$' },
      { id: 'C', textAr: 'يدخل $X_4$، يخرج $S_2$، قيمة $Z = 11$', textEn: '$X_4$ enters, $S_2$ leaves, $Z = 11$' },
      { id: 'D', textAr: 'يدخل $X_2$، يخرج $S_3$، قيمة $Z = 8.5$', textEn: '$X_2$ enters, $S_3$ leaves, $Z = 8.5$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أكبر معامل في دالة تعظيم $Z$ هو $+4$ لـ $X_3$ (في صف Z يساوي $-4$) $\\implies$ يدخل $X_3$.',
      'النسب: $10/4.5 = 2.22$، $11/2 = 5.5$، $17/2 = 8.5$، $10/3 = 3.33$. الأصغر $2.22$ في صف $S_1$.',
      'يخرج $S_1$ وتصبح قيمة $Z = 4 \\times \\frac{10}{4.5} = \\frac{80}{9} \\approx 8.89$.',
    ],
    stepsEn: [
      'Largest objective coeff is $4$ ($X_3$). Minimum RT is $10/4.5 = 20/9 \\approx 2.22$ at $S_1 \\implies Z = 4(20/9) \\approx 8.89$.',
    ],
    tags: ['simplex', 'ratio-test'],
  },
  {
    id: 'ch4-452-q1-7-iter',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 452 Q1-7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'لدينا جدول السمبلكس الوسيط التالي لمسألة تعظيم:',
    stemEn: 'Consider this intermediate Max-LP Simplex tableau (Mid2 452 Q1-7):',
    visual: {
      kind: 'simplex',
      headers: ['BV', 'X1', 'X2', 'X3', 'X4', 'S1', 'S2', 'S3', 'S4', 'Z'],
      pivotColIndex: 2,
      pivotCellCoord: { rowIndex: 3, colIndex: 2 },
      rows: [
        { bv: 'Z', cells: [0, -0.53, 0, 0, 0.23, 0.46, 0, 0.11, 30.47], isZRow: true },
        { bv: 'X3', cells: [0, -0.04, 1, 0, 0.19, 0.0, 0, -0.07, 3.84] },
        { bv: 'X4', cells: [0, 0.35, 0, 1, -0.05, 0.15, 0, 0.0, 3.1] },
        { bv: 'S3', cells: [0, 3.45, 0, 0, 0.0, -0.13, 1, -0.36, 19.08], isPivotRow: true },
        { bv: 'X1', cells: [1, 0.63, 0, 0, -0.03, -0.06, 0, 0.14, 4.63] },
      ],
    },
    promptAr:
      'أجرِ تكراراً واحداً على الجدول أعلاه: ما المتغيران الخارج والداخل، وما قيمة $Z$ الجديدة ($\\approx 30.47 + 0.53\\times(19.08/3.45)$)؟',
    promptEn:
      'Perform one Simplex iteration above: identify (Leaving, Entering) and the new $Z$ value:',
    options: [
      { id: 'A', textAr: 'الخارج $S_3$ والداخل $X_2$؛ $Z \\approx 33.40$', textEn: 'Leaving $S_3$, Entering $X_2$; $Z \\approx 33.40$' },
      { id: 'B', textAr: 'الخارج $X_2$ والداخل $S_3$؛ $Z \\approx 33.40$', textEn: 'Leaving $X_2$, Entering $S_3$; $Z \\approx 33.40$' },
      { id: 'C', textAr: 'الخارج $X_4$ والداخل $X_2$؛ $Z \\approx 35.16$', textEn: 'Leaving $X_4$, Entering $X_2$; $Z \\approx 35.16$' },
      { id: 'D', textAr: 'الخارج $X_1$ والداخل $X_2$؛ $Z \\approx 34.36$', textEn: 'Leaving $X_1$, Entering $X_2$; $Z \\approx 34.36$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'القيمة السالبة الوحيدة في صف Z هي $-0.53 \\implies$ يدخل $X_2$.',
      'اختبار النسبة على الموجب: صف $X_4$ يعطي $3.10/0.35 = 8.86$، صف $S_3$ يعطي $19.08/3.45 = 5.53$، صف $X_1$ يعطي $4.63/0.63 = 7.35$ (صف $X_3$ سالب $-0.04$).',
      'أصغر نسبة $5.53 \\implies$ يخرج $S_3$ ويدخل $X_2 = 5.53$، وتصبح $Z \\approx 30.47 + 0.53(5.53) \\approx 33.40$ ويصبح الحل ممكناً وأمثل.',
    ],
    stepsEn: [
      '$X_2$ enters ($-0.53$). RTs: $X_4: 8.86$, $S_3: 5.53$ (min!), $X_1: 7.35$. Leaving $= S_3$, $X_2=5.53$, $Z \\approx 30.47 + 0.53(5.53) \\approx 33.40$.',
    ],
    tags: ['simplex', 'ratio-test'],
  },
  // ---- Group 3: Mid2 432 Q3 & Mid2 44 3rd Sem Unbounded ----
  {
    id: 'ch4-432-q3-multiple-opt',
    chapterId: 'ch4',
    groupId: 'grp-mid2-432-simplex',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q3',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'simplex',
      headers: ['BV', 'x1', 'x2', 'x3', 's1', 's2', 'RHS'],
      pivotColIndex: 3,
      pivotCellCoord: { rowIndex: 2, colIndex: 3 },
      rows: [
        { bv: 'Z', cells: [0, 1, -1, 2, 0, 8], isZRow: true },
        { bv: 'x1', cells: [1, -1, 2, 1, 0, 2] },
        { bv: 's2', cells: [0, -2, 2, 2, 1, 1], isPivotRow: true },
      ],
    },
    promptAr:
      'بعد إجراء تكرار واحد على الجدول أعلاه، ما نوع الحل الأمثل وما قيمة $Z^*$ وقيمة $x_3$ الجديدة؟',
    promptEn:
      'Perform one Simplex pivot on the Max-LP tableau above: classify the optimal solution and find $Z^*$ and new $x_3$:',
    options: [
      { id: 'A', textAr: 'حلول مثلى متعددة؛ $Z^* = 8.5,\\; x_3 = 0.5$', textEn: 'Multiple optimum solutions; $Z^* = 8.5, x_3 = 0.5$' },
      { id: 'B', textAr: 'حل أمثل وحيد؛ $Z^* = 9,\\; x_3 = 1$', textEn: 'Unique optimum; $Z^* = 9, x_3 = 1$' },
      { id: 'C', textAr: 'حل غير محدود؛ $Z^* = 8$', textEn: 'Unbounded; $Z^* = 8$' },
      { id: 'D', textAr: 'حل متلاشٍ؛ $Z^* = 9.5,\\; x_3 = 0.33$', textEn: 'Degenerate; $Z^* = 9.5, x_3 = 0.33$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'يدخل $x_3$ ($-1$) ويخرج $s_2$ ($\\text{RT}=1/2=0.5$).',
      'صف $Z$ الجديد $= [0, 0, 0, 3, 0.5 \\mid 8.5]$. جميع معاملات صف Z $\\ge 0$ (أمثل)، ولكن المتغير غير الأساسي $x_2$ له معامل $= 0 \\implies$ حلول مثلى متعددة.',
    ],
    stepsEn: [
      '$x_3$ replaces $s_2$ ($x_3=0.5$). New Row Z $= [0,0,0,3,0.5\\mid 8.5]$ has NBV $x_2$ coeff $=0 \\implies$ Multiple optimum solutions.',
    ],
    tags: ['simplex', 'multiple-optima'],
  },
  {
    id: 'ch4-mid2-44-unbounded-3rd',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 44 (3rd Sem) Q1-16',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في $\\max Z = 107x_1 + x_2 + 2x_3$ بالصيغة القياسية: $14x_1+x_2-6x_3+3x_4=7$، $16x_1+0.5x_2-6x_3+s_1=5$، $3x_1-x_2-x_3+s_2=0$ ($x_i,s_i \\ge 0$): ما عدد المتغيرات غير الأساسية، وبعد وضع $x_1$ أساسياً بدلاً من $x_4$ وظهور جميع معاملات $x_3$ غير موجبة ($\le 0$) في عمودها ذي القيمة السالبة في صف Z، ماذا نستنتج؟',
    promptEn:
      'For standard LPP $\\max Z = 107x_1+x_2+2x_3$ with 3 equations in 6 variables ($x_1..x_4, s_1, s_2$): how many non-basic variables exist, and if $x_3$ enters ($-642/14$? Wait: Row-0 negative) while all pivot column entries are $\\le 0$, what happens?',
    options: [
      { id: 'A', textAr: '$3$ متغيرات غير أساسية، والحل الأمثل غير محدود (Unbounded)', textEn: '$3$ non-basic variables; solution is Unbounded' },
      { id: 'B', textAr: '$2$ غير أساسية، والحل وحيد $Z=749$', textEn: '$2$ NBVs; unique $Z=749$' },
      { id: 'C', textAr: '$4$ غير أساسية، والحل متلاشٍ', textEn: '$4$ NBVs; degenerate' },
      { id: 'D', textAr: '$3$ غير أساسية، ولا يوجد حل ممكن', textEn: '$3$ NBVs; infeasible' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'عدد المعادلات $m=3$ وعدد المتغيرات $n=6 \\implies$ غير الأساسية $n - m = 3$.',
      'عدم وجود أي معامل موجب ($>0$) في عمود المتغير الداخل يمنع إجراء اختبار النسبة، فيتزايد $Z \\to +\\infty$ (غير محدود Unbounded).',
    ],
    stepsEn: [
      '$n - m = 6 - 3 = 3$ NBVs. An entering column with all entries $\\le 0$ has no leaving variable $\\implies$ Unbounded!',
    ],
    tags: ['simplex', 'unbounded'],
  },
  // ---- Group 4: OR100 461 Mid2 Q1-15 ----
  {
    id: 'ch4-or100-461-q1-3-counts',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q1-3',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للبرنامج الخطي $\\min Z = 2x_1 - 6x_2 + 4x_3$ بشرط $3$ قيود $\\le$ ($3x_1-x_2+3x_3\\le 7,\\; -2x_1+4x_2\\le 12,\\; -4x_1+3x_2+5x_3\\le 10$): بعد التحويل للصيغة القياسية، ما عدد المتغيرات غير الأساسية والأساسية والحلول الأساسية الممكن حسابها $\\binom{n}{m}$؟',
    promptEn:
      'Convert $\\min Z = 2x_1-6x_2+4x_3$ with 3 constraints ($\le$) into standard form. Find number of Non-Basic Vars, Basic Vars, and total Basic Solutions $\\binom{n}{m}$:',
    options: [
      { id: 'A', textAr: 'غير الأساسية $=3$، الأساسية $=3$، الحلول الأساسية $=20$', textEn: 'NBVs $=3$, BVs $=3$, Basic Solutions $=20$' },
      { id: 'B', textAr: 'غير الأساسية $=4$، الأساسية $=2$، الحلول $=15$', textEn: 'NBVs $=4$, BVs $=2$, Basic Solutions $=15$' },
      { id: 'C', textAr: 'غير الأساسية $=3$، الأساسية $=3$، الحلول $=10$', textEn: 'NBVs $=3$, BVs $=3$, Basic Solutions $=10$' },
      { id: 'D', textAr: 'غير الأساسية $=5$، الأساسية $=3$، الحلول $=25$', textEn: 'NBVs $=5$, BVs $=3$, Basic Solutions $=25$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'لدينا $3$ متغيرات أصلية + $3$ متغيرات فائض $s_1, s_2, s_3 \\implies n = 6$ متغيرات و $m = 3$ معادلات.',
      'الأساسية $= m = 3$، غير الأساسية $= n - m = 3$، وعدد الحلول الأساسية النظري $= \\binom{6}{3} = \\frac{6\\times 5\\times 4}{6} = 20$.',
    ],
    stepsEn: [
      '$n = 3 + 3 = 6$ variables, $m = 3$ equations $\\implies$ BVs $=3$, NBVs $=3$, and $\\binom{6}{3} = 20$.',
    ],
    tags: ['simplex', 'counts', 'high-repeat'],
  },
  {
    id: 'ch4-or100-461-q4-6-deg',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q4-6',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'في جدول السمبلكس لمسألة تعظيم الهدف (OR100 461 Q4-6):',
    stemEn: 'From OR100 461 Mid2 Q4-6 (Max Z):',
    visual: {
      kind: 'simplex',
      headers: ['BV', 'x1', 'x2', 'x3', 's1', 's2', 's3', 'RHS'],
      pivotColIndex: 2,
      pivotCellCoord: { rowIndex: 2, colIndex: 2 },
      rows: [
        { bv: 'Z', cells: [3, -2, 0, 4, 0, 0, 200], isZRow: true },
        { bv: 'x3', cells: [1, 0.5, 1, 0.5, 0, 0, 25] },
        { bv: 's2', cells: [-1, 5, 0, -1, 1, 0, 0], isPivotRow: true },
        { bv: 's3', cells: [0, 1.5, 0, -0.5, 0, 1, 1] },
      ],
    },
    promptAr: 'ما الحل الأمثل ونوعه بعد إجراء دورة واحدة يدخل فيها $x_2$؟',
    promptEn: 'What is the optimal solution and its classification after one pivot where $x_2$ enters?',
    options: [
      { id: 'A', textAr: '$(0, 0, 25),\\; Z^*=200$، حل أمثل وحيد متلاشٍ (Unique degenerate)', textEn: '$(0, 0, 25),\\; Z^*=200$, Unique degenerate optimum' },
      { id: 'B', textAr: '$(1, 0, 25),\\; Z^*=200$، غير متلاشٍ', textEn: '$(1, 0, 25),\\; Z^*=200$, non-degenerate' },
      { id: 'C', textAr: '$(0, 9, 25)$، حلول مثلى متعددة', textEn: '$(0, 9, 25)$, multiple optima' },
      { id: 'D', textAr: 'غير محدود', textEn: 'Unbounded' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'يدخل $x_2$ ($-2$). النسبة على صف $s_2$ هي $0 / 5 = 0$ (تلاشي!) فيخرج $s_2$ ويدخل $x_2 = 0$.',
      'في الجدول الجديد تصبح معاملات صف $Z$ كلها $> 0$ للمتغيرات غير الأساسية، إذن الحل أمثل وحيد مع $x_2=0$ متلاشٍ و $(x_1, x_2, x_3) = (0, 0, 25),\\; Z = 200$.',
    ],
    stepsEn: [
      '$x_2$ replaces $s_2$ with $\\text{RHS}=0 \\implies$ optimal $(0,0,25), Z^*=200$, degenerate and unique.',
    ],
    tags: ['simplex', 'degeneracy'],
  },
  {
    id: 'ch4-or100-461-q7-9-unb',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q7-9',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = 20x_1 + 10x_2 + x_3$ بشرط $3x_1 - 3x_2 + 5x_3 \\le 50$، $x_1 + x_3 \\le 10$، $x_1 - x_2 + 4x_3 \\le 20$ ($x_i \\ge 0$): ما قيمة $Z$ بعد التكرار الأول وما نوع الحل الأمثل النهائي؟',
    promptEn:
      'For $\\max Z = 20x_1+10x_2+x_3$ s.t. $3x_1-3x_2+5x_3\\le 50$, $x_1+x_3\\le 10$, $x_1-x_2+4x_3\\le 20$, what is $Z$ after Iteration 1 and the final LP classification?',
    options: [
      { id: 'A', textAr: 'بعد التكرار 1: $Z = 200$؛ والحل النهائي غير محدود (Unbounded)', textEn: 'After Iter 1: $Z = 200$; Final status: Unbounded' },
      { id: 'B', textAr: 'بعد التكرار 1: $Z = 150$؛ والحل وحيد', textEn: 'After Iter 1: $Z = 150$; Unique' },
      { id: 'C', textAr: 'بعد التكرار 1: $Z = 250$؛ والحل غير ممكن', textEn: 'After Iter 1: $Z = 250$; Infeasible' },
      { id: 'D', textAr: 'بعد التكرار 1: $Z = 100$؛ والحل متعدد', textEn: 'After Iter 1: $Z = 100$; Multiple' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'يدخل $x_1$ ($-20$). النسب: $50/3=16.7$, $10/1=10$ (الأصغر، يخرج $s_2$), $20/1=20 \\implies Z = 20(10) = 200$.',
      'بعد التبديل يصبح $x_2$ ذا معامل سالب في صف Z وكل معاملات عمود $x_2$ الباقية $\\le 0$ ($\le 0$) $\\implies$ غير محدود!',
    ],
    stepsEn: [
      'Iter 1 brings $x_1=10$ into basis giving $Z=200$; next step finds $x_2$ has negative Row-0 coeff and all column entries $\\le 0 \\implies$ Unbounded.',
    ],
    tags: ['simplex', 'unbounded'],
  },
  // ---- Group 5: Simplex Min vs Max rules, Standard form excess/slack & Convex Comb ----
  {
    id: 'ch4-min-stopping-rule',
    chapterId: 'ch4',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.4 Minimization Rule',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند حل مسألة **تصغير (Minimization)** بالسمبلكس مع كتابة صف الهدف بالصورة $Z - c_1 x_1 - c_2 x_2 - \\dots = 0$، أي متغير غير أساسي يدخل ومتى نتوقف؟',
    promptEn:
      'When solving a **Minimization** LPP via Simplex (Row 0 written as $Z - \\sum c_j x_j = 0$), which NBV enters and when do we stop?',
    options: [
      { id: 'A', textAr: 'يدخل أكثر قيمة موجبة، ونتوقف عندما تكون جميع معاملات غير الأساسية في صف $Z$ $\\le 0$', textEn: 'Enter most positive NBV; stop when all NBV entries in Row Z are $\\le 0$' },
      { id: 'B', textAr: 'يدخل أكثر قيمة سالبة، ونتوقف عند $\\ge 0$', textEn: 'Enter most negative; stop at $\\ge 0$' },
      { id: 'C', textAr: 'يدخل الصفر أولاً', textEn: 'Enter zero first' },
      { id: 'D', textAr: 'نتوقف عندما تكون RHS = 0', textEn: 'Stop when RHS = 0' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'عكس قاعدة Max: في التصغير Min يدخل أكبر معامل موجب في صف Z ($\\max > 0$) لأنه يخفض قيمة $Z$، ونتوقف عند $\\le 0$ لجميع المعاملات.',
    ],
    stepsEn: [
      'In Minimization ($Z - c_j x_j = 0$), a positive Row-0 entry means increasing that variable reduces $Z$; stop when all Row-0 NBV coefficients $\\le 0$.',
    ],
    trapAr: 'لا تستخدم قاعدة Max ($\\ge 0$) لمسائل Min دون ضرب $Z$ في $-1$ أو عكس الشرط!',
    trapEn: 'Reversed optimality condition for Min vs Max is a classic Mid-2 trap.',
    tags: ['simplex', 'min-rule'],
  },
  {
    id: 'ch4-standard-form-excess',
    chapterId: 'ch4',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.4 Standard Form',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند تحويل قيد متباينة من النوع $3x_1 + 2x_2 \\ge 12$ إلى الصيغة القياسية (Standard Form)، ما المتغير الذي نضيفه أو نطرحه؟',
    promptEn:
      'When converting constraint $3x_1 + 2x_2 \\ge 12$ to Simplex Standard Form, how is it written?',
    options: [
      { id: 'A', textAr: 'نطرح متغير عجز/فائض (Excess/Surplus): $3x_1 + 2x_2 - e_1 = 12,\\; e_1 \\ge 0$', textEn: 'Subtract excess variable $e_1 \\ge 0$: $3x_1 + 2x_2 - e_1 = 12$' },
      { id: 'B', textAr: 'نضيف متغير ركود (Slack): $3x_1 + 2x_2 + s_1 = 12$', textEn: 'Add slack $+s_1 = 12$' },
      { id: 'C', textAr: 'نتركه متباينة كما هو', textEn: 'Leave as inequality' },
      { id: 'D', textAr: 'نضيف $-s_1$ بعلامة سالبة في دالة الهدف', textEn: 'Put $-s_1$ in objective' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'متباينات $\\le$ تأخذ $+s_i$ (Slack)، بينما متباينات $\\ge$ تأخذ $-e_i$ (Excess/Surplus) مع $e_i \\ge 0$.',
    ],
    stepsEn: [
      'Constraints with $\\ge$ subtract a non-negative excess variable $-e_i$.',
    ],
    tags: ['standard-form'],
  },
  {
    id: 'ch4-432-q1-initial-tableau',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q1-2',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = 2x_1 + x_2 + 3x_3$ بشرط $2x_1+x_2-2x_3\\le 4$ و $x_1+2x_2+x_3\\le 3$ ($x_i\\ge 0$): ما المتغيرات الأساسية الابتدائية وما المتغير الداخل وأصغر نسبة؟',
    promptEn:
      'For $\\max Z = 2x_1+x_2+3x_3$ s.t. $2x_1+x_2-2x_3\\le 4$, $x_1+2x_2+x_3\\le 3$, find the initial BVs, entering NBV, and leaving BV:',
    options: [
      { id: 'A', textAr: 'BV الابتدائي $(s_1, s_2)$؛ يدخل $x_3$؛ النسب $(4/(-2)\\text{ مرفوض},\\; 3/1=3) \\implies$ يخرج $s_2$', textEn: 'Initial BVs $(s_1, s_2)$; $x_3$ enters; RT $(4/-2\\text{ invalid}, 3/1=3) \\implies s_2$ leaves' },
      { id: 'B', textAr: 'BV الابتدائي $(x_1, x_2)$؛ يدخل $x_3$؛ يخرج $s_1$', textEn: 'Initial BVs $(x_1, x_2)$; $x_3$ enters; $s_1$ leaves' },
      { id: 'C', textAr: 'يدخل $x_3$؛ النسبة الأولى $4/2=2 \\implies$ يخرج $s_1$', textEn: '$x_3$ enters; RT $4/2=2 \\implies s_1$ leaves' },
      { id: 'D', textAr: 'المسألة غير محدودة', textEn: 'Unbounded' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في الجدول الابتدائي تكون المتغيرات الأساسية هي متغيرات الركود $(s_1, s_2)$.',
      'معامل صف Z لـ $x_3$ هو $-3$ (الأكثر سالبية) فيدخل $x_3$. في الصف الأول $a_{13}=-2 < 0$ مرفوض، وفي الصف الثاني $3/1=3 \\implies$ يخرج $s_2$.',
    ],
    stepsEn: [
      'Initial basis is $(s_1, s_2)$. $x_3$ enters ($-3$). Since $-2<0$ is skipped in Row 1, $s_2$ leaves with ratio $3/1=3$.',
    ],
    tags: ['simplex', 'ratio-test'],
  },
  {
    id: 'ch4-or100-461-q10-15-convex',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q10-15',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كان لدينا حلان أمثلان بديلان للبرنامج الخطي ذاته: $X^{(1)} = (0, 0, 7)$ و $X^{(2)} = (44/7, 36/7, 0)$ (وكلاهما يعطي $Z^*=48$)، فما الصيغة العامة لجميع الحلول المثلى على القطعة الواصلة بينهما حيث $0 \\le \\alpha \\le 1$؟',
    promptEn:
      'Given two optimal corner points $X^{(1)}=(0,0,7)$ and $X^{(2)}=(44/7, 36/7, 0)$ yielding $Z^*=48$, how is every optimal convex combination parameterized for $0 \\le \\alpha \\le 1$?',
    options: [
      { id: 'A', textAr: '$\\alpha X^{(1)} + (1-\\alpha) X^{(2)} = \\left(\\frac{44(1-\\alpha)}{7},\\; \\frac{36(1-\\alpha)}{7},\\; 7\\alpha\\right)$', textEn: '$\\alpha X^{(1)} + (1-\\alpha) X^{(2)} = \\left(\\frac{44(1-\\alpha)}{7},\\; \\frac{36(1-\\alpha)}{7},\\; 7\\alpha\\right)$' },
      { id: 'B', textAr: '$\\alpha X^{(1)} - (1-\\alpha) X^{(2)}$', textEn: '$\\alpha X^{(1)} - (1-\\alpha) X^{(2)}$' },
      { id: 'C', textAr: '$(0, 7\\alpha, 0)$', textEn: '$(0, 7\\alpha, 0)$' },
      { id: 'D', textAr: '$X^{(1)} + X^{(2)}$', textEn: '$X^{(1)} + X^{(2)}$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أي تركيب محدب $X(\\alpha) = \\alpha X^{(1)} + (1-\\alpha) X^{(2)}$ حيث $0 \\le \\alpha \\le 1$ يحقق القيود ويعطي نفس القيمة العظمى $Z^*$.',
    ],
    stepsEn: [
      'Convex combination $\\alpha X^{(1)} + (1-\\alpha) X^{(2)}$ for $\\alpha \\in [0, 1]$ generates infinitely many optimal solutions.',
    ],
    tags: ['multiple-optima'],
  },
  // ---- Extra High-Yield Simplex Concepts & Pivot Drills ----
  {
    id: 'ch4-basic-sol-infeasible',
    chapterId: 'ch4',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q5',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = 2x_1+2x_2+3x_3$ بشرط $2x_1+x_2-2x_3\\le 4$ و $x_1+2x_2+2x_3\\le 1$: إذا اخترنا $x_1$ و $s_2$ كمتغيرات أساسية في الصيغة القياسية، ما الحل الأساسي $(x_1, x_2, x_3, s_1, s_2)$؟',
    promptEn:
      'In standard form for $\\max Z=2x_1+2x_2+3x_3$ s.t. $2x_1+x_2-2x_3\\le 4$ and $x_1+2x_2+2x_3\\le 1$, choosing BVs $(x_1, s_2)$ gives:',
    options: [
      { id: 'A', textAr: '$(2, 0, 0, 0, 1)$', textEn: '$(2, 0, 0, 0, 1)$' },
      { id: 'B', textAr: '$(2, 0, 0, 0, -1)$', textEn: '$(2, 0, 0, 0, -1)$' },
      { id: 'C', textAr: '$(2, 0, 0, -1, 0)$', textEn: '$(2, 0, 0, -1, 0)$' },
      { id: 'D', textAr: '$(0, 2, 0, 0, -1)$', textEn: '$(0, 2, 0, 0, -1)$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$x_2=x_3=s_1=0 \\implies 2x_1=4 \\implies x_1=2$, ومن المعادلة الثانية $2 + s_2 = 1 \\implies s_2 = -1$.',
    ],
    stepsEn: [
      'Setting $x_2=x_3=s_1=0$ solves $2x_1=4 \\implies x_1=2$ and $2+s_2=1 \\implies s_2=-1$.',
    ],
    tags: ['basic-solution'],
  },
  {
    id: 'ch4-zero-ratio-degeneracy',
    chapterId: 'ch4',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.4 Degeneracy',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'متى تظهر حالة التلاشي (Degeneracy) في جدول السمبلكس؟',
    promptEn: 'When does Degeneracy appear in a Simplex tableau?',
    options: [
      { id: 'A', textAr: 'عندما تساوي قيمة RHS لأحد المتغيرات الأساسية صفراً (أو تتساوى أصغر نسبة عند $0$)', textEn: 'When at least one basic variable has RHS = $0$ (or winning RT = $0$, yielding $\\Delta Z = 0$)' },
      { id: 'B', textAr: 'عندما يكون عمود الدخول كله سالباً', textEn: 'When pivot column is all negative' },
      { id: 'C', textAr: 'عندما يساوي معامل متغير غير أساسي في صف Z صفراً', textEn: 'When an NBV has $0$ in Row Z' },
      { id: 'D', textAr: 'عندما تساوي قيمة Z صفراً في التكرار الابتدائي', textEn: 'When initial Z = 0' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التلاشي يحدث عند وجود متغير أساسي قيمته RHS $= 0$ (وبالتالي إذا غادر في اختبار النسبة يظل التحسن في $Z$ مساوياً للصفر).',
    ],
    stepsEn: [
      'Degeneracy means one or more BVs take value $0$ on the RHS (leading to zero objective gain $\\Delta Z=0$ if pivoted out).',
    ],
    tags: ['degeneracy'],
  },
  {
    id: 'ch4-pivot-element-rule',
    chapterId: 'ch4',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.4 Pivot Rule',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'في اختبار النسبة الدنيا (Minimum Ratio Test) للسمبلكس، أي عناصر في عمود المتغير الداخل تُستثنى من القسمة؟',
    promptEn: 'During the Simplex Minimum Ratio Test $\\text{RHS}_i / a_{ik}$, which entries $a_{ik}$ in the entering column are INVALID / excluded?',
    options: [
      { id: 'A', textAr: 'القيم السالبة والصفرية ($a_{ik} \\le 0$)؛ نختبر الموجبة تماماً ($a_{ik} > 0$) فقط', textEn: 'Negative and zero entries ($a_{ik} \\le 0$); divide strictly by $a_{ik} > 0$ only' },
      { id: 'B', textAr: 'القيم الموجبة فقط', textEn: 'Positive entries only' },
      { id: 'C', textAr: 'القيم الأكبر من $1$', textEn: 'Entries $> 1$' },
      { id: 'D', textAr: 'لا يستثنى أي عنصر ما عدا الصفر', textEn: 'Only zeros excluded' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'القسمة على سالب أو صفر تعني تزايد المتغير الأساسي بلا حد أو ثباته ولا يضع سقفاً أعلى $\\implies$ نختبر $a_{ik} > 0$ فقط.',
    ],
    stepsEn: [
      'Entries $a_{ik} \\le 0$ do not restrict how large the entering variable can grow, so only strictly positive entries $a_{ik} > 0$ participate.',
    ],
    tags: ['ratio-test'],
  },
];
