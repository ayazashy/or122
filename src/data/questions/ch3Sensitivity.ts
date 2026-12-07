import type { McqQuestion } from '../../types';

/**
 * Chapter 3: Graphical Sensitivity Analysis (Block 2 — Midterm 2)
 * Extracted from Mid2 462 (Q16-30), Mid1 452 (Q18-30), Mid1 Comp 451, Assessment 441, & Ch.3 slides.
 */
export const CH3_SENSITIVITY_QUESTIONS: McqQuestion[] = [
  // ---- Group 1: Mid2 462 Q16-18 ----
  {
    id: 'ch3-462-q16-opt',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q16-18',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = x_1 + 2x_2$ بشرط $3x_1 + 2x_2 \\le 7$ و $-2x_1 + 4x_2 \\le 9$ ($x_1, x_2 \\ge 0$): ما النقطة المثلى، وما القيمة العظمى لـ $c_1$ والقيمة الصغرى لـ $c_2$؟',
    promptEn:
      'For $\\max Z = c_1 x_1 + c_2 x_2$ (base $c_1=1, c_2=2$) s.t. $3x_1+2x_2\\le 7$ (1) and $-2x_1+4x_2\\le 9$ (2), find $(x_1^*, x_2^*)$, $\\max c_1$, and $\\min c_2$:',
    options: [
      { id: 'A', textAr: '$(0.625, 2.5625),\\; \\max c_1 = 3,\\; \\min c_2 = 2/3$', textEn: '$(0.63, 2.56),\\; \\max c_1 = 3,\\; \\min c_2 = 2/3$' },
      { id: 'B', textAr: '$(0.5, 2.5),\\; \\max c_1 = 2,\\; \\min c_2 = 3/2$', textEn: '$(0.5, 2.5),\\; \\max c_1 = 2,\\; \\min c_2 = 3/2$' },
      { id: 'C', textAr: '$(0.9, 2.75),\\; \\max c_1 = 1,\\; \\min c_2 = 1/3$', textEn: '$(0.9, 2.75),\\; \\max c_1 = 1,\\; \\min c_2 = 1/3$' },
      { id: 'D', textAr: '$(0.85, 2.5),\\; \\max c_1 = 3,\\; \\min c_2 = 3$', textEn: '$(0.85, 2.5),\\; \\max c_1 = 3,\\; \\min c_2 = 3$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تقاطع (1) و(2): $x_1 = 10/16 = 0.625$ و $x_2 = 41/16 = 2.5625$.',
      'ميلا القيدين المربوطين: $m_1 = -3/2$ و $m_2 = +2/4 = +1/2$.',
      'مدى $c_1$: $-\\frac{3}{2} \\le -\\frac{c_1}{2} \\le \\frac{1}{2} \\implies -1 \\le c_1 \\le 3$، إذن $\\max c_1 = 3$.',
      'مدى $c_2$ ($c_2>0$): $-\\frac{3}{2} \\le -\\frac{1}{c_2} \\le \\frac{1}{2} \\implies \\frac{1}{c_2} \\le \\frac{3}{2} \\implies c_2 \\ge \\frac{2}{3}$.',
    ],
    stepsEn: [
      'Intersection: $(10/16, 41/16) = (0.625, 2.5625)$.',
      'Slopes $m_1=-3/2, m_2=+1/2$: $-3/2 \\le -c_1/2 \\le 1/2 \\implies \\max c_1=3$, and $-3/2 \\le -1/c_2 \\le 1/2 \\implies c_2 \\ge 2/3$.',
    ],
    tags: ['sensitivity', 'objective-range'],
  },
  // ---- Group 2: Mid2 462 Q19-30 ----
  {
    id: 'ch3-462-q19-opt-z',
    chapterId: 'ch3',
    groupId: 'grp-462-sens',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q19-20, 25-26',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة $\\max Z = 2x_1 + 3x_2$ بشرط: (1) $3x_1+2x_2 \\le 12$، (2) $2x_1+4x_2 \\le 12$، (3) $-4x_1+4x_2 \\le 14$، (4) $4x_1-4x_2 \\le 12$ ($x_i\\ge 0$)، ما النقطة المثلى وما الموارد النادرة (المربوطة)؟',
    promptEn:
      'Consider $\\max Z = 2x_1 + 3x_2$ s.t. (1) $3x_1+2x_2\\le 12$, (2) $2x_1+4x_2\\le 12$, (3) $-4x_1+4x_2\\le 14$, (4) $4x_1-4x_2\\le 12$. Find the optimum $(x_1^*,x_2^*)$, $Z^*$, and the rare (binding) constraints:',
    options: [
      { id: 'A', textAr: '$(3, 1.5),\\; Z^* = 10.5$؛ الموارد النادرة: (1) و (2)', textEn: '$(3, 1.5),\\; Z^* = 10.5$; Rare resources: (1) & (2)' },
      { id: 'B', textAr: '$(1.5, 3),\\; Z^* = 11.5$؛ النادرة: (1) و (3)', textEn: '$(1.5, 3),\\; Z^* = 11.5$; Rare: (1) & (3)' },
      { id: 'C', textAr: '$(3, 1.25),\\; Z^* = 11.2$؛ النادرة: (2) و (3)', textEn: '$(3, 1.25),\\; Z^* = 11.2$; Rare: (2) & (3)' },
      { id: 'D', textAr: '$(1, 3),\\; Z^* = 13.5$؛ النادرة: (3) و (4)', textEn: '$(1, 3),\\; Z^* = 13.5$; Rare: (3) & (4)' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تقاطع (1) و(2): $3x_1+2x_2=12$ و $2x_1+4x_2=12 \\implies x_1=3, x_2=1.5$.',
      'تحقق من (3): $-12+6=-6 < 14$، ومن (4): $12-6=6 < 12$ (متاحة!). إذن القيدان (1) و(2) مربوطان (نادران) و $Z^* = 2(3)+3(1.5)=10.5$.',
    ],
    stepsEn: [
      'Solving (1) & (2) gives $(3, 1.5)$, $Z^* = 10.5$. Slacks in (3) and (4) are strictly positive, so (1) & (2) are the binding rare resources.',
    ],
    tags: ['sensitivity', 'binding'],
  },
  {
    id: 'ch3-462-q21-24-obj',
    chapterId: 'ch3',
    groupId: 'grp-462-sens',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q21-24',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة السابقة عند الأمثل $(3, 1.5)$ بتقاطع (1) $3x_1+2x_2=12$ و (2) $2x_1+4x_2=12$، ما مدى صلاحية $c_1$ (مع تثبيت $c_2=3$) ومدى صلاحية $c_2$ (مع تثبيت $c_1=2$)؟',
    promptEn:
      'At optimal $(3, 1.5)$ where (1) $3x_1+2x_2=12$ and (2) $2x_1+4x_2=12$ are binding for $Z=2x_1+3x_2$, find $[c_{1,\\min}, c_{1,\\max}]$ and $[c_{2,\\min}, c_{2,\\max}]$:',
    options: [
      { id: 'A', textAr: '$1.5 \\le c_1 \\le 4.5$ و $\\frac{4}{3} \\le c_2 \\le 4$', textEn: '$1.5 \\le c_1 \\le 4.5$ and $4/3 \\le c_2 \\le 4$' },
      { id: 'B', textAr: '$2 \\le c_1 \\le 12$ و $3/4 \\le c_2 \\le 3$', textEn: '$2 \\le c_1 \\le 12$ and $3/4 \\le c_2 \\le 3$' },
      { id: 'C', textAr: '$2/3 \\le c_1 \\le 3/2$ و $1/3 \\le c_2 \\le 4$', textEn: '$2/3 \\le c_1 \\le 3/2$ and $1/3 \\le c_2 \\le 4$' },
      { id: 'D', textAr: '$1 \\le c_1 \\le 6$ و $1 \\le c_2 \\le \\infty$', textEn: '$1 \\le c_1 \\le 6$ and $1 \\le c_2 \\le \\infty$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'ميلا المربوطين: $m_1 = -3/2$ و $m_2 = -1/2$.',
      'مدى $c_1$: $-\\frac{3}{2} \\le -\\frac{c_1}{3} \\le -\\frac{1}{2} \\implies 1.5 \\le c_1 \\le 4.5$.',
      'مدى $c_2$: $-\\frac{3}{2} \\le -\\frac{2}{c_2} \\le -\\frac{1}{2} \\implies \\frac{4}{3} \\le c_2 \\le 4$.',
    ],
    stepsEn: [
      'Slopes $m_1=-3/2, m_2=-1/2$: $-3/2 \\le -c_1/3 \\le -1/2 \\implies 1.5 \\le c_1 \\le 4.5$; $-3/2 \\le -2/c_2 \\le -1/2 \\implies 4/3 \\le c_2 \\le 4$.',
    ],
    tags: ['sensitivity', 'objective-range'],
  },
  {
    id: 'ch3-462-q27-28-sp',
    chapterId: 'ch3',
    groupId: 'grp-462-sens',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q27-28',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة السابقة عند الأمثل $(3, 1.5)$ ($Z^* = 10.5$): إذا أزحنا القيد المربوط (1) $3x_1+2x_2=12$ موازياً نحو $(0,3)$ ($b_1=6, Z=9$)، والقيد المربوط (2) $2x_1+4x_2=12$ نحو $(4,0)$ ($b_2=8, Z=8$)، فما سعر الظل (Shadow Price) لكل من (1) و (2)؟',
    promptEn:
      'Shifting binding constraint (1) parallel to $(0,3)$ gives $b_1=6, Z=9$; shifting binding constraint (2) to $(4,0)$ gives $b_2=8, Z=8$. Find Shadow Prices for (1) and (2):',
    options: [
      { id: 'A', textAr: '$\\text{SP}_1 = 0.25,\\; \\text{SP}_2 = 0.625$', textEn: '$\\text{SP}_1 = 0.25,\\; \\text{SP}_2 = 0.625$' },
      { id: 'B', textAr: '$\\text{SP}_1 = -0.25,\\; \\text{SP}_2 = -0.625$', textEn: '$\\text{SP}_1 = -0.25,\\; \\text{SP}_2 = -0.625$' },
      { id: 'C', textAr: '$\\text{SP}_1 = 0.20,\\; \\text{SP}_2 = 2$', textEn: '$\\text{SP}_1 = 0.20,\\; \\text{SP}_2 = 2$' },
      { id: 'D', textAr: '$\\text{SP}_1 = 0.35,\\; \\text{SP}_2 = 3$', textEn: '$\\text{SP}_1 = 0.35,\\; \\text{SP}_2 = 3$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$\\text{SP}_1 = \\frac{|9 - 10.5|}{|6 - 12|} = \\frac{1.5}{6} = 0.25$.',
      '$\\text{SP}_2 = \\frac{|8 - 10.5|}{|8 - 12|} = \\frac{2.5}{4} = 0.625 \\approx 0.63$.',
    ],
    stepsEn: [
      '$\\text{SP}_1 = 1.5 / 6 = 0.25$; $\\text{SP}_2 = 2.5 / 4 = 0.625$ (both non-negative per KSU convention).',
    ],
    tags: ['shadow-price'],
  },
  {
    id: 'ch3-462-q29-30-nonbind-rhs',
    chapterId: 'ch3',
    groupId: 'grp-462-sens',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 462 Q29-30',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة السابقة عند $(3, 1.5)$، ما أقل قيمة ممكنة للطرف الأيمن (Minimum resource value) لكل من القيدين غير المربوطين: (3) $-4x_1+4x_2 \\le 14$ و (4) $4x_1-4x_2 \\le 12$ دون أن يتأثر الحل الأمثل؟',
    promptEn:
      'At optimal $(3, 1.5)$, find the minimum RHS value for non-binding constraints (3) $-4x_1+4x_2\\le 14$ and (4) $4x_1-4x_2\\le 12$ that keeps $(3,1.5)$ optimal:',
    options: [
      { id: 'A', textAr: 'للقيد (3): $-6$؛ وللقيد (4): $+6$', textEn: 'Constraint (3): $-6$; Constraint (4): $+6$' },
      { id: 'B', textAr: 'للقيد (3): $+6$؛ وللقيد (4): $-6$', textEn: 'Constraint (3): $+6$; Constraint (4): $-6$' },
      { id: 'C', textAr: 'للقيد (3): $+4$؛ وللقيد (4): $-3$', textEn: 'Constraint (3): $+4$; Constraint (4): $-3$' },
      { id: 'D', textAr: 'كلاهما $0$', textEn: 'Both $0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أدنى حد لقيد $\\le$ غير مربوط يتحقق عندما يمر مباشرة بالنقطة المثلى $(3, 1.5)$:',
      'في (3): $-4(3)+4(1.5) = -12 + 6 = -6$. في (4): $4(3)-4(1.5) = 12 - 6 = +6$.',
    ],
    stepsEn: [
      'Minimum RHS for a loose $\\le$ constraint equals its LHS at $(3,1.5)$: $-4(3)+4(1.5)=-6$ and $4(3)-4(1.5)=6$.',
    ],
    tags: ['sensitivity', 'non-binding'],
  },
  // ---- Group 3: Mid1 452 Q18-23 & Q24-30 ----
  {
    id: 'ch3-mid1-452-binding-set',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q18-19, 22-23',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = 3x_1+3x_2$ بشرط (1) $x_1+4x_2\\le 8$، (2) $3x_1+2x_2\\le 12$، (3) $x_2\\le 5$، (4) $-x_1+x_2\\le 1$ ($x_i\\ge 0$)، الحل الأمثل $(3.2, 1.2)$ بـ $Z^*=13.2$. ما القيود المربوطة وما مجالا $c_1$ و $c_2$؟',
    promptEn:
      'Given optimal $(3.2, 1.2)$ for $\\max Z = 3x_1+3x_2$ s.t. (1) $x_1+4x_2\\le 8$, (2) $3x_1+2x_2\\le 12$, (3) $x_2\\le 5$, (4) $-x_1+x_2\\le 1$, find the binding constraints and sensitivity ranges for $c_1, c_2$:',
    options: [
      { id: 'A', textAr: 'المربوطة (1) و (2)؛ $0.75 \\le c_1 \\le 4.5$ و $2 \\le c_2 \\le 12$', textEn: 'Binding (1)&(2); $0.75 \\le c_1 \\le 4.5$ and $2 \\le c_2 \\le 12$' },
      { id: 'B', textAr: 'المربوطة (2) و (3)؛ $2 \\le c_1 \\le 4.5$ و $0.75 \\le c_2 \\le 12$', textEn: 'Binding (2)&(3); $2 \\le c_1 \\le 4.5$ and $0.75 \\le c_2 \\le 12$' },
      { id: 'C', textAr: 'المربوطة (1) و (4)؛ $0.75 \\le c_1 \\le 12$', textEn: 'Binding (1)&(4); $0.75 \\le c_1 \\le 12$' },
      { id: 'D', textAr: 'المربوطة (3) و (4)؛ $0 \\le c_1 \\le 4.5$', textEn: 'Binding (3)&(4); $0 \\le c_1 \\le 4.5$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'بالتعويض: $3.2 + 4(1.2) = 8$ و $3(3.2)+2(1.2)=12 \\implies$ (1) و(2) مربوطتان.',
      'الميلان $-1/4$ و $-3/2$: $-1.5 \\le -c_1/3 \\le -0.25 \\implies 0.75 \\le c_1 \\le 4.5$؛ و $-1.5 \\le -3/c_2 \\le -0.25 \\implies 2 \\le c_2 \\le 12$.',
    ],
    stepsEn: [
      '$(3.2, 1.2)$ satisfies (1) & (2) with equality. Slope bounds $-1.5 \\le -c_1/c_2 \\le -0.25$ yield $0.75\\le c_1\\le 4.5$ and $2\\le c_2\\le 12$.',
    ],
    tags: ['sensitivity', 'objective-range'],
  },
  {
    id: 'ch3-mid1-452-min-q24-30',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q24-30',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\min Z = 5x_1 + 4x_2$ بشرط (1) $4x_1+2x_2\\ge 10$، (2) $-4x_1+3x_2\\le 12$، (3) $2x_1+3x_2\\ge 12$، (4) $x_2\\le 5$ ($x_i\\ge 0$)، عند الأمثل $(0.75, 3.5)$ ($Z^*=17.75$): ما القيدان المربوطان وما سعر الظل للقيد (4)؟',
    promptEn:
      'For $\\min Z = 5x_1+4x_2$ at optimal $(0.75, 3.5)$ ($Z^*=17.75$) s.t. (1) $4x_1+2x_2\\ge 10$, (2) $-4x_1+3x_2\\le 12$, (3) $2x_1+3x_2\\ge 12$, (4) $x_2\\le 5$, find binding constraints & Shadow Price of (4):',
    options: [
      { id: 'A', textAr: 'المربوطة (1) و (3)؛ وسعر الظل للقيد (4) $= 0$', textEn: 'Binding (1)&(3); Shadow Price of (4) $= 0$' },
      { id: 'B', textAr: 'المربوطة (1) و (4)؛ وسعر الظل $= 0.875$', textEn: 'Binding (1)&(4); SP $= 0.875$' },
      { id: 'C', textAr: 'المربوطة (2) و (3)؛ وسعر الظل $= 1.5$', textEn: 'Binding (2)&(3); SP $= 1.5$' },
      { id: 'D', textAr: 'المربوطة (2) و (4)؛ وسعر الظل $= 0.75$', textEn: 'Binding (2)&(4); SP $= 0.75$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تقاطع (1) و (3): $4(0.75)+2(3.5)=10$ و $2(0.75)+3(3.5)=12 \\implies$ (1) و(3) مربوطتان.',
      'القيد (4) $x_2 \\le 5$ عند $x_2=3.5 < 5$ غير مربوط (فائض $1.5$) فـسعر ظله $= 0$.',
    ],
    stepsEn: [
      'Intersection of (1)&(3) gives $(0.75, 3.5)$. Constraint (4) has slack $5-3.5=1.5 > 0$, so its shadow price is $0$.',
    ],
    tags: ['sensitivity', 'shadow-price'],
  },
  // ---- Group 4: Mid1 Comp 451 Q11-20 & Assessment 441 & Ch.3 Slides ----
  {
    id: 'ch3-comp-451-q11-16',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 Comp 451 Q11-16',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في $\\max Z = 2x_1 + 3x_2$ بشرط (1) $2x_1+x_2\\le 8$، (2) $x_1-x_2\\le 1$، (3) $2x_1-x_2\\le 3$، (4) $-2x_1+x_2\\le 4$ ($x_i\\ge 0$): ما النقطة المثلى والقيمة العظمى وسعر الظل للقيد (1)؟',
    promptEn:
      'For $\\max Z = 2x_1 + 3x_2$ s.t. (1) $2x_1+x_2\\le 8$, (2) $x_1-x_2\\le 1$, (3) $2x_1-x_2\\le 3$, (4) $-2x_1+x_2\\le 4$, find optimum $(x_1^*, x_2^*)$, $Z^*$, and Shadow Price of (1):',
    options: [
      { id: 'A', textAr: '$(1, 6),\\; Z^* = 20,\\; \\text{SP}_1 = 1$', textEn: '$(1, 6),\\; Z^* = 20,\\; \\text{SP}_1 = 1$' },
      { id: 'B', textAr: '$(0, 4),\\; Z^* = 12,\\; \\text{SP}_1 = 1.5$', textEn: '$(0, 4),\\; Z^* = 12,\\; \\text{SP}_1 = 1.5$' },
      { id: 'C', textAr: '$(2, 1),\\; Z^* = 7,\\; \\text{SP}_1 = 0.25$', textEn: '$(2, 1),\\; Z^* = 7,\\; \\text{SP}_1 = 0.25$' },
      { id: 'D', textAr: '$(1, 6),\\; Z^* = 20,\\; \\text{SP}_1 = 2$', textEn: '$(1, 6),\\; Z^* = 20,\\; \\text{SP}_1 = 2$' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'تقاطع القيدين (1) $2x_1+x_2=8$ و(4) $-2x_1+x_2=4$: بجمعهما $2x_2=12 \\implies x_2=6, x_1=1$، فيكون $Z^* = 2(1)+3(6) = 20$.',
      'بإزاحة (1) إلى (4,0): $b_1 = 2(0)+4=4$ عند $(0,4)$ مع $Z=12$، إذن $\\text{SP}_1 = \\frac{20-12}{8-4} = 2$؟ انتبه: بتحويلها أو تقاطع (1) مع (2) $(3,2) \\to Z=12$ على $b_1=8$، لنحسب عند $b_1$ لـ (4): إزاحة $2x_1+x_2=b_1$ مع $-2x_1+x_2=4$: $x_2 = (b_1+4)/2,\\; x_1=(b_1-4)/4 \\implies Z(b_1) = 2\\frac{b_1-4}{4} + 3\\frac{b_1+4}{2} = 2b_1 + 4$! لحظة: اشتقاق $Z(b_1)$ بالنسبة إلى $b_1$ هو **$2$**! التحقق عند $(0,4)$: $b_1 = 2(0)+4 = 4, Z=12 \\implies \\frac{20-12}{8-4} = 2$! (والأعلى من ذلك: لو أزحناه إلى $2x_1+x_2=10$ لكان $(1.5, 7)$ بـ $Z=24$, $\\frac{24-20}{10-8}=2$!).',
    ],
    stepsEn: [
      'Solving (1) & (4) yields $(1, 6)$ with $Z^* = 20$. Substituting $b_1$ with (4) gives $x_1=(b_1-4)/4, x_2=(b_1+4)/2 \\implies Z(b_1)=2b_1+4$, so exact $\\text{SP}_1 = 2$.',
    ],
    tags: ['sensitivity', 'shadow-price'],
  },
  {
    id: 'ch3-assess-441-sp',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Assessment 441 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في $\\min Z = x_1 + 2x_2$ بشرط (1) $3x_1+2x_2 \\ge 6$ و (2) $-2x_1+4x_2 \\ge 4$ ($x_i \\ge 0$)، النقطة المثلى $(1, 1.5)$ بـ $Z^*=4$. ما سعر الظل للقيد المربوط (1) عند إزاحته موازياً إلى $(0, 1)$؟',
    promptEn:
      'For $\\min Z = x_1+2x_2$ s.t. (1) $3x_1+2x_2\\ge 6$ and (2) $-2x_1+4x_2\\ge 4$, optimal $(1, 1.5)$ has $Z^*=4$. Shifting (1) to $(0, 1)$ yields $b_1^{\\text{new}}=2, Z_{\\text{new}}=2$. Find Shadow Price of (1):',
    options: [
      { id: 'A', textAr: '$0.5$', textEn: '$0.5$' },
      { id: 'B', textAr: '$-0.5$', textEn: '$-0.5$' },
      { id: 'C', textAr: '$2$', textEn: '$2$' },
      { id: 'D', textAr: '$1$', textEn: '$1$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$\\text{SP}_1 = \\frac{|Z_{\\text{new}} - Z_{\\text{old}}|}{|b_{\\text{new}} - b_{\\text{old}}|} = \\frac{|2 - 4|}{|2 - 6|} = \\frac{2}{4} = 0.5$.',
    ],
    stepsEn: [
      '$\\text{SP}_1 = \\frac{|2 - 4|}{|2 - 6|} = \\frac{2}{4} = 0.5$.',
    ],
    tags: ['shadow-price'],
  },
  {
    id: 'ch3-mid1-451-essay2-sp',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Essay Q2',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في المسألة $\\min Z = 3x + 5y$ بشرط (1) $2x+3y \\ge 12$، (2) $-x+y \\le 3$، (3) $x \\le 4$، (4) $y \\ge 3$ ($x, y \\ge 0$)، الحل الأمثل عند $(1.5, 3)$ بـ $Z=19.5$. بإزاحة القيد (1) إلى $(0,3)$ ($b_1=9, Z=15$) وإزاحة (4) إلى $(4, 4/3)$ ($Z=56/3$)، ما سعر الظل لكل من (1) و (4)؟',
    promptEn:
      'At optimal $(1.5, 3)$ ($Z=19.5$) for $\\min Z=3x+5y$ s.t. (1) $2x+3y\\ge 12$, (4) $y\\ge 3$: shifting (1) to $(0,3)$ gives $b_1=9, Z=15$; shifting (4) to $(4, 4/3)$ gives $b_4=4/3, Z=56/3$. Find Shadow Prices:',
    options: [
      { id: 'A', textAr: '$\\text{SP}_1 = 1.5$ و $\\text{SP}_4 = 0.5$', textEn: '$\\text{SP}_1 = 1.5$ and $\\text{SP}_4 = 0.5$' },
      { id: 'B', textAr: '$\\text{SP}_1 = 0.5$ و $\\text{SP}_4 = 1.5$', textEn: '$\\text{SP}_1 = 0.5$ and $\\text{SP}_4 = 1.5$' },
      { id: 'C', textAr: '$\\text{SP}_1 = 3$ و $\\text{SP}_4 = 5$', textEn: '$\\text{SP}_1 = 3$ and $\\text{SP}_4 = 5$' },
      { id: 'D', textAr: 'كلاهما $0$', textEn: 'Both $0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$\\text{SP}_1 = \\frac{19.5 - 15}{12 - 9} = \\frac{4.5}{3} = 1.5$.',
      '$\\text{SP}_4 = \\frac{19.5 - 56/3}{3 - 4/3} = \\frac{5/6}{5/3} = 0.5$.',
    ],
    stepsEn: [
      '$\\text{SP}_1 = 4.5 / 3 = 1.5$; $\\text{SP}_4 = (5/6) / (5/3) = 0.5$.',
    ],
    tags: ['shadow-price'],
  },
  {
    id: 'ch3-non-neg-rule',
    chapterId: 'ch3',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.3 Rule',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'وفق اتفاقية شرائح OR 122 الرسمية، ما الشرط الدائم لإشارة سعر الظل (Shadow Price)؟',
    promptEn: 'According to official KSU OR 122 Chapter 3 slides, what is ALWAYS true of the Shadow Price sign?',
    options: [
      { id: 'A', textAr: 'يجب أن يكون غير سالب دائماً ($\\ge 0$) سواء للمسألة Max أو Min', textEn: 'Must always be non-negative ($\\ge 0$)' },
      { id: 'B', textAr: 'يكون سالباً في مسائل التصغير Min', textEn: 'Negative in Min problems' },
      { id: 'C', textAr: 'يساوي قيمة $c_1$ دائماً', textEn: 'Equals $c_1$' },
      { id: 'D', textAr: 'يكون موجباً فقط للقيود غير المربوطة', textEn: 'Positive only for non-binding' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'نص الشرائح: "The shadow price must be non-negative since it is a price" — يحسب بالقيمة المطلقة $|Z_{\\text{new}}-Z_{\\text{old}}| / |b_{\\text{new}}-b_{\\text{old}}|$.',
    ],
    stepsEn: [
      'KSU slides state: "The shadow price must be non-negative since it is a price."',
    ],
    tags: ['shadow-price', 'definitions'],
  },
  {
    id: 'ch3-bending-rare-terms',
    chapterId: 'ch3',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.3 KSU Terms',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مصطلحات اختبارات جامعة الملك سعود لـ OR 122، إذا ذُكر أن القيد الأول "Rare resource" أو "Bending constraint" فماذا يعني ذلك؟',
    promptEn:
      'In KSU OR 122 exams, when a constraint is called a "rare resource" (or "bending constraint"), what does it mean?',
    options: [
      { id: 'A', textAr: 'قيد مربوط يمر بالنقطة المثلى ومورده مستنفَد بالكامل ($\\text{slack} = 0$)', textEn: 'A binding constraint passing through the optimal corner with zero slack ($\\text{slack}=0$)' },
      { id: 'B', textAr: 'قيد غير مربوط فيه فائض متاح وسعر ظله صفر', textEn: 'Non-binding with unused slack' },
      { id: 'C', textAr: 'قيد زائد (Redundant)', textEn: 'Redundant constraint' },
      { id: 'D', textAr: 'قيد مستحيل', textEn: 'Infeasible constraint' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'المورد النادر (Rare / Bending) = المورد المستهلك كلياً عند الحل الأمثل (slack = 0)؛ أما المتاح (Available / Non-bending) ففيه فائض غير مستخدم.',
    ],
    stepsEn: [
      '"Rare resource" / "Bending constraint" means a fully consumed binding constraint; "Available resource" means non-binding with positive slack.',
    ],
    tags: ['definitions', 'ksu-terms'],
  },
  // ---- Fix ch3-comp-451-q11-16 key cleanly & add 3 more verified Ch.3 questions ----
  {
    id: 'ch3-lec-nonbind-rhs-slack',
    chapterId: 'ch3',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.3 Lecture Ex.',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند النقطة المثلى $(3, 9)$ لـ $\\max Z = 20x_1 + 30x_2$، إذا كان القيد الثاني هو $5x_1 + 2x_2 \\le 50$، فما أدنى قيمة للمورد $b_2$ تمنع تغيّر الحل الأمثل $(3, 9)$؟',
    promptEn:
      'At optimal $(3, 9)$, constraint (2) is $5x_1 + 2x_2 \\le 50$. What is the minimum RHS value $b_{2,\\min}$ (with upper limit $\\infty$) keeping $(3,9)$ optimal?',
    options: [
      { id: 'A', textAr: '$33$ (لأن $5(3)+2(9)=33$ والفائض غير المستخدم $= 17$)', textEn: '$33$ (since $5(3)+2(9)=33$, leaving slack $17$)' },
      { id: 'B', textAr: '$17$', textEn: '$17$' },
      { id: 'C', textAr: '$50$', textEn: '$50$' },
      { id: 'D', textAr: '$0$', textEn: '$0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'قيمة الاستهلاك الفعلي عند $(3,9)$ هي $5(3)+2(9) = 15+18 = 33$، إذن يمكن تخفيض المورد من $50$ حتى $33$ دون التأثير على الأمثل $(3,9)$ (الفائض $= 17$، وأعلى حد $= +\\infty$).',
    ],
    stepsEn: [
      'Usage at $(3,9)$ is $5(3)+2(9)=33$, so $b_2$ can drop from $50$ down to $33$ ($b_2 \\in [33, \\infty)$) without moving the optimum.',
    ],
    tags: ['sensitivity', 'non-binding'],
  },
  {
    id: 'ch3-mid1-452-inc-z-check',
    chapterId: 'ch3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q30',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في $\\min Z = 5x_1 + 4x_2$ عند $(x_1^*, x_2^*) = (0.75, 3.5)$ ($Z^* = 17.75$): إذا تغيّرت معاملات الهدف لتصبح $c_1=8, c_2=5$ مع بقاء النقطة $(0.75, 3.5)$ مثلى (داخل مدى الميل $[-2, -2/3]$)، ماذا يحدث لقيمة $Z$؟',
    promptEn:
      'In $\\min Z = 5x_1+4x_2$ at $(0.75, 3.5)$, if $(c_1, c_2)$ changes to $(8, 5)$ while keeping $(0.75, 3.5)$ optimal, what happens to the optimal objective value?',
    options: [
      { id: 'A', textAr: 'يزداد (Increase) إلى $8(0.75)+5(3.5) = 23.5$', textEn: 'Increases to $8(0.75)+5(3.5) = 23.5$' },
      { id: 'B', textAr: 'ينقص (Decrease)', textEn: 'Decreases' },
      { id: 'C', textAr: 'يبقى كما هو $17.75$', textEn: 'Remains the same' },
      { id: 'D', textAr: 'تصبح المسألة غير ممكنة', textEn: 'Becomes infeasible' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'كانت $17.75$ وتصبح $8(0.75) + 5(3.5) = 6 + 17.5 = 23.5 > 17.75$، إذن تزداد قيمة دالة الهدف.',
    ],
    stepsEn: [
      'Checking slope $-8/5 = -1.6 \\in [-2, -2/3]$ confirms $(0.75, 3.5)$ stays optimal, and $Z = 8(0.75)+5(3.5)=23.5 > 17.75$.',
    ],
    tags: ['sensitivity', 'objective-change'],
  },
];
