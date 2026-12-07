import type { McqQuestion } from '../../types';

/**
 * Chapter 5: Transportation Model (Block 3 — Final Exam Priority)
 * 34 Python-verified MCQs using KSU official exam convention: δ_ij = u_i + v_j - c_ij
 */
export const CH5_TRANSPORTATION_QUESTIONS: McqQuestion[] = [
  // ---- Group 1: Final 1437-1 Q1 & Variants (NWCM with Degeneracy) ----
  {
    id: 'ch5-1437-1-nwcm',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q1',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'أوجد الحل الأساسي الممكن المبدئي لمسألة النقل التالية بطريقة الركن الشمالي الغربي (NWCM):',
    stemEn: 'Find the Initial Basic Feasible Solution using the North-West Corner Method (NWCM):',
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [2, 1, 1, 2],
        [3, 2, 1, 4],
        [4, 3, 2, 5],
      ],
      supply: [35, 35, 30],
      demand: [25, 30, 15, 30],
    },
    promptAr: 'ما قيم التخصيصات $x_{22}$ و $x_{23}$ و $x_{33}$ والتكلفة الابتدائية الناتجة؟',
    promptEn: 'What are $(x_{22}, x_{23}, x_{33})$ and the initial cost using NWCM?',
    options: [
      { id: 'A', textAr: '$x_{22}=15,\\; x_{23}=15,\\; x_{33}=0,\\; Z=265$', textEn: '$x_{22}=15,\\; x_{23}=15,\\; x_{33}=0,\\; Z=265$' },
      { id: 'B', textAr: '$x_{22}=20,\\; x_{23}=15,\\; x_{33}=0,\\; Z=265$', textEn: '$x_{22}=20,\\; x_{23}=15,\\; x_{33}=0,\\; Z=265$' },
      { id: 'C', textAr: '$x_{22}=20,\\; x_{23}=10,\\; x_{33}=5,\\; Z=260$', textEn: '$x_{22}=20,\\; x_{23}=10,\\; x_{33}=5,\\; Z=260$' },
      { id: 'D', textAr: '$x_{22}=30,\\; x_{23}=5,\\; x_{33}=0,\\; Z=275$', textEn: '$x_{22}=30,\\; x_{23}=5,\\; x_{33}=0,\\; Z=275$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'الركن الشمالي الغربي: $x_{11}=\\min(35,25)=25$، يتبقى $10$ في $S_1$.',
      '$x_{12}=\\min(10,30)=10$، ينتهي $S_1$ ويتبقى $20$ في $D_2$.',
      '$x_{22}=\\min(35,20)=20$، ثم $x_{23}=\\min(15,15)=15$ (ينتهي $S_2$ و $D_3$ معاً $\\implies$ تلاشي!).',
      'نضع $x_{33}=0$ (أو $\\varepsilon$) ثم $x_{34}=30$. التكلفة: $25(2)+10(1)+20(2)+15(1)+30(5)=265$.',
    ],
    stepsEn: [
      'NWCM allocates $x_{11}=25$, $x_{12}=10$, $x_{22}=20$, $x_{23}=15$.',
      'Exhausting S2 and D3 simultaneously triggers degeneracy, so set $x_{33}=0$ ($m+n-1=6$ cells) and $x_{34}=30$.',
      'Total cost: $25(2)+10(1)+20(2)+15(1)+0(2)+30(5)=265$.',
    ],
    trapAr: 'عند انتهاء صف وعمود في آنٍ واحد يلزم وضع قيمة صفرية ($0$ أو $\\varepsilon$) للحفاظ على $m+n-1=6$ خلايا أساسية.',
    trapEn: 'Always reserve a $0$ / $\\varepsilon$ basic cell when row and column exhaust together to keep $m+n-1=6$ basic variables.',
    tags: ['nwcm', 'degeneracy'],
  },
  // ---- Group 2: Mid2 432 Q5 ----
  {
    id: 'ch5-432-modi-1',
    chapterId: 'ch5',
    groupId: 'grp-mid2-432-tp',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q5',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'في مسألة النقل التالية (تصغير التكلفة، من اختبار 432)، لدينا الحل الأساسي الممكن المعطى:',
    stemEn: 'In the following minimization transportation table (Mid2 432 Q5), perform ONE MODI step:',
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3'],
      costs: [
        [3, 5, 1],
        [2, 3, 3],
        [5, 4, 2],
      ],
      allocations: [
        [15, null, null],
        [5, 10, 10],
        [null, null, 20],
      ],
      supply: [15, 25, 20],
      demand: [20, 10, 30],
    },
    promptAr:
      'باستخدام $\\delta_{ij} = u_i + v_j - c_{ij}$، أي خلية تدخل وما الخلية الخارجة وما التكلفة الجديدة بعد دورة تحسين واحدة؟',
    promptEn:
      'Using $\\delta_{ij} = u_i + v_j - c_{ij}$, identify the entering cell, leaving cell, and new cost after one loop:',
    options: [
      { id: 'A', textAr: 'تدخل $x_{13}$، تخرج $x_{23}$، التكلفة الجديدة $= 125$', textEn: '$x_{13}$ enters, $x_{23}$ leaves, new cost $= 125$' },
      { id: 'B', textAr: 'تدخل $x_{13}$، تخرج $x_{11}$، التكلفة الجديدة $= 135$', textEn: '$x_{13}$ enters, $x_{11}$ leaves, new cost $= 135$' },
      { id: 'C', textAr: 'تدخل $x_{31}$، تخرج $x_{21}$، التكلفة الجديدة $= 105$', textEn: '$x_{31}$ enters, $x_{21}$ leaves, new cost $= 105$' },
      { id: 'D', textAr: 'الحل الحالي أمثل ($Z=155$)', textEn: 'Current BFS is already optimal ($Z=155$)' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التكلفة الحالية: $15(3)+5(2)+10(3)+10(3)+20(2)=155$.',
      'مع $u_1=0$: $v_1=3,\\; u_2=-1,\\; v_2=4,\\; v_3=4,\\; u_3=-2$.',
      '$\\delta_{12}=-1,\\; \\delta_{13}=+3>0$ (الأكبر تدخل)، $\\delta_{31}=-4,\\; \\delta_{32}=-2$.',
      'الحلقة: $(1,3)^+ \\to (1,1)^-[15] \\to (2,1)^+[5] \\to (2,3)^-[10] \\implies \\theta=10$ وتخرج $x_{23}$؛ التكلفة الجديدة $= 155 - 10(3) = 125$.',
    ],
    stepsEn: [
      'Initial cost $= 155$. Setting $u_1=0$ yields $v=[3,4,4], u=[0,-1,-2]$.',
      'Empty cells: $\\delta_{13} = 0 + 4 - 1 = +3 > 0$ enters; loop gives $\\theta=\\min(15,10)=10$ and $x_{23}$ leaves.',
      'New cost $= 155 - 10(3) = 125$.',
    ],
    tags: ['modi', 'loop'],
  },
  // ---- Group 3: LP Constraints Recognition ----
  {
    id: 'ch5-lp-constraint-1',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 452 Q24 / Final 1437-1',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة نقل متوازنة من $3$ مصادر ($a_1=70, a_2=55, a_3=90$) إلى $4$ وجهات ($b_1=85, b_2=35, b_3=50, b_4=45$)، أي مما يلي يمثّل قيد الطلب للوجهة الثانية $D_2$؟',
    promptEn:
      'In a balanced 3-source ($70, 55, 90$), 4-destination ($85, 35, 50, 45$) transportation LP, which constraint models destination $D_2$?',
    options: [
      { id: 'A', textAr: '$x_{21} + x_{22} + x_{23} + x_{24} = 55$', textEn: '$x_{21} + x_{22} + x_{23} + x_{24} = 55$' },
      { id: 'B', textAr: '$x_{12} + x_{22} + x_{32} = 35$', textEn: '$x_{12} + x_{22} + x_{32} = 35$' },
      { id: 'C', textAr: '$x_{12} + x_{22} + x_{32} + x_{42} = 35$', textEn: '$x_{12} + x_{22} + x_{32} + x_{42} = 35$' },
      { id: 'D', textAr: '$x_{11} + x_{22} + x_{33} = 35$', textEn: '$x_{11} + x_{22} + x_{33} = 35$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'قيد الوجهة الثانية $j=2$ يجمع الكميات من كل المصادر الثلاثة $i=1,2,3$ إلى العمود 2.',
      'الخيار A يخص قيد عرض المصدر الثاني، والخيار C يضيف متغيراً غير موجود $x_{42}$. الصحيح: $x_{12}+x_{22}+x_{32}=35$.',
    ],
    stepsEn: [
      'Destination $D_2$ ($j=2$) sums over all $3$ sources: $x_{12}+x_{22}+x_{32}=35$.',
      'Note: A is Source 2 supply, and C falsely includes a 4th source $x_{42}$.',
    ],
    trapAr: 'فخ شهير: إضافة $x_{42}$ رغم وجود $3$ صفوف (مصادر) فقط!',
    trapEn: 'Watch row counts: only 3 sources exist, so $x_{42}$ does not exist!',
    tags: ['lp-constraints'],
  },
  // ---- Group 4: Final 1437-1 Table 2 (Q2-7) ----
  {
    id: 'ch5-1437-1-t2-u',
    chapterId: 'ch5',
    groupId: 'grp-1437-1-t2',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q2-7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'في جدول النقل التالي (تصغير الهدف، اختبار نهائي 1437-1)، لدينا الحل الابتدائي الموضح:',
    stemEn: 'Consider this minimization transportation BFS (Final 1437-1 Q2-7):',
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [4, 3, 4, 1],
        [6, 2, 2, 4],
        [2, 5, 3, 4],
      ],
      allocations: [
        [5, null, null, 25],
        [null, 15, 15, null],
        [30, null, 10, null],
      ],
      supply: [30, 30, 40],
      demand: [35, 15, 25, 25],
    },
    promptAr: 'عند وضع $u_1 = 0$، ما قيم $(u_1, u_2, u_3)$ وقيم $(v_1, v_2, v_3, v_4)$؟',
    promptEn: 'Setting $u_1 = 0$, what are $(u_1, u_2, u_3)$ and $(v_1, v_2, v_3, v_4)$?',
    options: [
      { id: 'A', textAr: '$u=(0,1,2),\\; v=(4,5,5,1)$', textEn: '$u=(0,1,2),\\; v=(4,5,5,1)$' },
      { id: 'B', textAr: '$u=(0,2,2),\\; v=(4,3,3,1)$', textEn: '$u=(0,2,2),\\; v=(4,3,3,1)$' },
      { id: 'C', textAr: '$u=(0,-1,-2),\\; v=(4,0,0,1)$', textEn: '$u=(0,-1,-2),\\; v=(4,0,0,1)$' },
      { id: 'D', textAr: '$u=(0,-3,-2),\\; v=(4,5,5,1)$', textEn: '$u=(0,-3,-2),\\; v=(4,5,5,1)$' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'من $(1,1)$ و $(1,4)$: $v_1 = 4 - 0 = 4$ و $v_4 = 1 - 0 = 1$.',
      'من $(3,1)$: $u_3 + 4 = 2 \\implies u_3 = -2$. من $(3,3)$: $-2 + v_3 = 3 \\implies v_3 = 5$.',
      'من $(2,3)$: $u_2 + 5 = 2 \\implies u_2 = -3$. من $(2,2)$: $-3 + v_2 = 2 \\implies v_2 = 5$.',
    ],
    stepsEn: [
      'From $u_1=0$: $v_1=4, v_4=1$.',
      'From $(3,1)$: $u_3=2-4=-2 \\implies$ $(3,3)$ gives $v_3=3-(-2)=5$.',
      'From $(2,3)$: $u_2=2-5=-3 \\implies$ $(2,2)$ gives $v_2=2-(-3)=5$.',
    ],
    tags: ['modi', 'uv-multipliers'],
  },
  {
    id: 'ch5-1437-1-t2-loop',
    chapterId: 'ch5',
    groupId: 'grp-1437-1-t2',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q4-7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [4, 3, 4, 1],
        [6, 2, 2, 4],
        [2, 5, 3, 4],
      ],
      allocations: [
        [5, null, null, 25],
        [null, 15, 15, null],
        [30, null, 10, null],
      ],
      supply: [30, 30, 40],
      demand: [35, 15, 25, 25],
      u: [0, -3, -2],
      v: [4, 5, 5, 1],
      deltas: [
        [null, 2, 1, null],
        [-5, null, null, -6],
        [null, -2, null, -5],
      ],
    },
    promptAr:
      'باستخدام $\\delta_{ij}$ الموضحة للجدول السابق، بعد تنفيذ حلقة التحوير من أكبر $\\delta$ موجبة، ما التكلفة الجديدة وهل يصبح الحل أمثل؟',
    promptEn:
      'After pivoting on the largest positive $\\delta_{ij}$ above, what is the new total cost and optimality status?',
    options: [
      { id: 'A', textAr: 'التكلفة الجديدة $= 195$، غير أمثل', textEn: 'New cost $= 195$, non-optimal' },
      { id: 'B', textAr: 'التكلفة الجديدة $= 185$، أمثل', textEn: 'New cost $= 185$, Optimal' },
      { id: 'C', textAr: 'التكلفة الجديدة $= 175$، أمثل', textEn: 'New cost $= 175$, Optimal' },
      { id: 'D', textAr: 'التكلفة الجديدة $= 200$، غير متوازن', textEn: 'New cost $= 200$, unbalanced' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'التكلفة الحالية: $5(4)+25(1)+15(2)+15(2)+30(2)+10(3)=195$.',
      'أكبر قيمة موجبة $\\delta_{12} = +2$ فتدخل $x_{12}$.',
      'الحلقة السداسية: $(1,2)^+ \\to (1,1)^-[5] \\to (3,1)^+[30] \\to (3,3)^-[10] \\to (2,3)^+[15] \\to (2,2)^-[15]$.',
      '$\\theta = \\min(5, 10, 15) = 5 \\implies$ التكلفة الجديدة $= 195 - 5(2) = 185$، وجميع $\\delta_{ij}$ الجديدة $\\le 0$ فالـحل أمثل.',
    ],
    stepsEn: [
      'Initial cost $= 195$. Entering cell $(1,2)$ has $\\delta_{12}=+2$.',
      '6-cell closed loop $(1,2)^+\\to(1,1)^-[5]\\to(3,1)^+\\to(3,3)^-[10]\\to(2,3)^+\\to(2,2)^-[15]$ yields $\\theta=5$.',
      'New cost $= 195 - 5(2) = 185$, and all subsequent $\\delta_{ij} \\le 0$ (Optimal).',
    ],
    tags: ['modi', '6-cell-loop'],
  },
  // ---- Group 5: Final 1437-1 Table 3 (Q8-14) ----
  {
    id: 'ch5-1437-1-t3-cost',
    chapterId: 'ch5',
    groupId: 'grp-1437-1-t3',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q10-12',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [5, 2, 3, 1],
        [6, 3, 2, 3],
        [3, 5, 3, 4],
      ],
      allocations: [
        [15, 15, null, null],
        [null, 15, 25, null],
        [10, null, null, 20],
      ],
      supply: [30, 40, 30],
      demand: [25, 30, 25, 20],
    },
    promptAr: 'ما تكلفة الحل الحالي وما قيم $u = (u_1, u_2, u_3)$ عند اختبار الأمثلية؟',
    promptEn: 'What is the current cost and what are $(u_1, u_2, u_3)$ for the table above?',
    options: [
      { id: 'A', textAr: 'التكلفة $= 300$، $u=(0,1,2)$', textEn: 'Cost $= 300$, $u=(0,1,2)$' },
      { id: 'B', textAr: 'التكلفة $= 310$، $u=(0,-1,-2)$', textEn: 'Cost $= 310$, $u=(0,-1,-2)$' },
      { id: 'C', textAr: 'التكلفة $= 310$، $u=(0,1,-2)$', textEn: 'Cost $= 310$, $u=(0,1,-2)$' },
      { id: 'D', textAr: 'التكلفة $= 250$، $u=(0,-3,-2)$', textEn: 'Cost $= 250$, $u=(0,-3,-2)$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      'التكلفة: $15(5)+15(2)+15(3)+25(2)+10(3)+20(4) = 75+30+45+50+30+80 = 310$.',
      'بتثبيت $u_1=0$: $v_1=5, v_2=2$. من $(2,2)$: $u_2=3-2=1$. من $(3,1)$: $u_3=3-5=-2$.',
    ],
    stepsEn: [
      'Cost $= 15(5)+15(2)+15(3)+25(2)+10(3)+20(4) = 310$.',
      'With $u_1=0$: $v_1=5, v_2=2$, $u_2=3-2=1$, $u_3=3-5=-2$.',
    ],
    tags: ['modi', 'uv-multipliers'],
  },
  {
    id: 'ch5-1437-1-t3-update',
    chapterId: 'ch5',
    groupId: 'grp-1437-1-t3',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q13-14',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [5, 2, 3, 1],
        [6, 3, 2, 3],
        [3, 5, 3, 4],
      ],
      allocations: [
        [15, 15, null, null],
        [null, 15, 25, null],
        [10, null, null, 20],
      ],
      supply: [30, 40, 30],
      demand: [25, 30, 25, 20],
      u: [0, 1, -2],
      v: [5, 2, 1, 6],
      deltas: [
        [null, null, -2, 5],
        [0, null, null, 4],
        [null, -5, -4, null],
      ],
    },
    promptAr:
      'بعد إدخال الخلية ذات أكبر $\\delta$ موجبة ($\\delta_{14}=+5$) وتنفيذ حلقة التحوير، ما التخصيصات الجديدة في الصف الثالث $(S_3)$ وما التكلفة الجديدة؟',
    promptEn:
      'After pivoting from $\\delta_{14}=+5$, what are the updated Row-3 allocations and the new total cost?',
    options: [
      { id: 'A', textAr: '$x_{31}=25,\\; x_{34}=5$، التكلفة $= 235$', textEn: '$x_{31}=25,\\; x_{34}=5$, cost $= 235$' },
      { id: 'B', textAr: '$x_{31}=10,\\; x_{34}=20$، التكلفة $= 310$', textEn: '$x_{31}=10,\\; x_{34}=20$, cost $= 310$' },
      { id: 'C', textAr: '$x_{31}=25,\\; x_{33}=5$، التكلفة $= 250$', textEn: '$x_{31}=25,\\; x_{33}=5$, cost $= 250$' },
      { id: 'D', textAr: '$x_{31}=15,\\; x_{34}=15$، التكلفة $= 260$', textEn: '$x_{31}=15,\\; x_{34}=15$, cost $= 260$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تدخل $x_{14}$ بالحلقة: $(1,4)^+ \\to (1,1)^-[15] \\to (3,1)^+[10] \\to (3,4)^-[20] \\implies \\theta = 15$.',
      'إذن يصبح $x_{14}=15,\\; x_{11}=0$ (تخرج)، $x_{31}=10+15=25$، $x_{34}=20-15=5$.',
      'التكلفة الجديدة: $310 - 15(5) = 235$.',
    ],
    stepsEn: [
      'Loop $(1,4)^+\\to(1,1)^-[15]\\to(3,1)^+[10]\\to(3,4)^-[20]$ gives $\\theta=15$.',
      'Row 3 updates to $x_{31}=25, x_{34}=5$; new cost $= 310 - 15(5) = 235$.',
    ],
    tags: ['modi', 'loop'],
  },
  // ---- Group 6: Final 1436-1 T2 & T3 ----
  {
    id: 'ch5-1436-1-nwcm',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [1, 2, 1, 3],
        [2, 1, 3, 4],
        [2, 3, 4, 5],
      ],
      supply: [30, 30, 40],
      demand: [20, 20, 30, 30],
    },
    promptAr: 'باستخدام الركن الشمالي الغربي (NWCM) على الجدول أعلاه، ما التخصيص الصحيح في العمود الثالث ($D_3$) والتكلفة الابتدائية؟',
    promptEn: 'Using NWCM on the table above, what are the Column-3 ($D_3$) allocations and initial cost?',
    options: [
      { id: 'A', textAr: '$x_{23}=20,\\; x_{33}=10$، التكلفة $= 290$', textEn: '$x_{23}=20,\\; x_{33}=10$, cost $= 290$' },
      { id: 'B', textAr: '$x_{23}=30$ فقط، التكلفة $= 270$', textEn: '$x_{23}=30$ only, cost $= 270$' },
      { id: 'C', textAr: '$x_{13}=10,\\; x_{23}=10,\\; x_{33}=10$', textEn: '$x_{13}=10,\\; x_{23}=10,\\; x_{33}=10$' },
      { id: 'D', textAr: '$x_{13}=20,\\; x_{33}=10$', textEn: '$x_{13}=20,\\; x_{33}=10$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'بالترتيب من الشمال الغربي: $x_{11}=20,\\; x_{12}=10,\\; x_{22}=10,\\; x_{23}=20,\\; x_{33}=10,\\; x_{34}=30$.',
      'التكلفة: $20(1)+10(2)+10(1)+20(3)+10(4)+30(5) = 20+20+10+60+40+150 = 290$.',
    ],
    stepsEn: [
      'NWCM: $x_{11}=20, x_{12}=10, x_{22}=10, x_{23}=20, x_{33}=10, x_{34}=30$.',
      'Cost $= 20+20+10+60+40+150 = 290$.',
    ],
    tags: ['nwcm'],
  },
  {
    id: 'ch5-1436-1-t2-loop',
    chapterId: 'ch5',
    groupId: 'grp-1436-1-t2',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q2-7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [1, 2, 1, 3],
        [2, 1, 3, 4],
        [2, 3, 4, 5],
      ],
      allocations: [
        [20, null, 10, null],
        [null, 20, 10, null],
        [null, null, 10, 30],
      ],
      supply: [30, 30, 40],
      demand: [20, 20, 30, 30],
    },
    promptAr: 'عند اختبار أمثلية الحل أعلاه، ما أكبر قيمة موجبة $\\delta^*$ وما التخصيصات الجديدة في الصف الأول بعد حلقة التحوير؟',
    promptEn: 'In the MODI check above, what is the largest positive $\\delta^*$ and the new Row-1 allocations after pivoting?',
    options: [
      { id: 'A', textAr: '$\\delta_{31}=+2$؛ $x_{11}=10,\\; x_{13}=20$', textEn: '$\\delta_{31}=+2$; $x_{11}=10,\\; x_{13}=20$' },
      { id: 'B', textAr: '$\\delta_{12}=+1$؛ $x_{11}=20,\\; x_{12}=10$', textEn: '$\\delta_{12}=+1$; $x_{11}=20,\\; x_{12}=10$' },
      { id: 'C', textAr: '$\\delta_{32}=+1$؛ $x_{11}=20,\\; x_{13}=10$', textEn: '$\\delta_{32}=+1$; $x_{11}=20,\\; x_{13}=10$' },
      { id: 'D', textAr: 'لا توجد $\\delta > 0$ (الحل أمثل)', textEn: 'No $\\delta > 0$ (Optimal)' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'بحساب $u=(0,2,3),\\; v=(1,-1,1,2)$ نجد $\\delta_{31}=3+1-2=+2$ هي الكبرى.',
      'الحلقة $(3,1)^+ \\to (3,3)^-[10] \\to (1,3)^+[10] \\to (1,1)^-[20] \\implies \\theta=10$.',
      'الصف الأول يصبح $x_{11}=10,\\; x_{13}=20$ وتقل التكلفة من $270$ إلى $250$.',
    ],
    stepsEn: [
      '$u=(0,2,3), v=(1,-1,1,2)$ gives $\\delta_{31}=3+1-2=+2$.',
      'Loop gives $\\theta=10$, updating Row 1 to $x_{11}=10, x_{13}=20$ ($Z: 270 \\to 250$).',
    ],
    tags: ['modi', 'loop'],
  },
  {
    id: 'ch5-1436-1-t3-modi',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q8-19',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [6, 2, 5, 0],
        [4, 7, 2, 4],
        [3, 8, 3, 1],
      ],
      allocations: [
        [null, 5, null, null],
        [10, 5, 10, null],
        [null, null, 5, 20],
      ],
      supply: [5, 25, 25],
      demand: [10, 10, 15, 20],
    },
    promptAr:
      'ما تكلفة الحل الحالي أعلاه، وما التكلفة بعد دورة تحسين واحدة عند إدخال $x_{31}$ ($\\delta_{31}=+2$)، وهل يصبح الحل الناتج أمثل؟',
    promptEn:
      'What is the current cost, the cost after one pivot entering $x_{31}$ ($\\delta_{31}=+2$), and is the result optimal?',
    options: [
      { id: 'A', textAr: 'حالي $140 \\to$ جديد $130$ (أمثل)', textEn: 'Current $140 \\to$ New $130$ (Optimal)' },
      { id: 'B', textAr: 'حالي $150 \\to$ جديد $140$ (غير أمثل)', textEn: 'Current $150 \\to$ New $140$ (Non-optimal)' },
      { id: 'C', textAr: 'حالي $140 \\to$ جديد $120$ (أمثل)', textEn: 'Current $140 \\to$ New $120$ (Optimal)' },
      { id: 'D', textAr: 'حالي $135 \\to$ جديد $125$ (أمثل)', textEn: 'Current $135 \\to$ New $125$ (Optimal)' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التكلفة الحالية: $5(2)+10(4)+5(7)+10(2)+5(3)+20(1) = 140$.',
      '$u=(0,5,6),\\; v=(-1,2,-3,-5)$، تدخل $(3,1)$ بـ $\\delta_{31}=6-1-3=+2$.',
      'الحلقة $(3,1)^+\\to(3,3)^-[5]\\to(2,3)^+[10]\\to(2,1)^-[10] \\implies \\theta=5 \\implies Z_{\\text{new}}=140-5(2)=130$، وكل $\\delta_{ij}\\le 0$ فهو أمثل.',
    ],
    stepsEn: [
      'Initial cost $= 140$. With $u=(0,5,6), v=(-1,2,-3,-5)$, $\\delta_{31}=+2$ enters.',
      'Loop $(3,1)^+\\to(3,3)^-[5]\\to(2,3)^+[10]\\to(2,1)^-[10]$ yields $\\theta=5$, new cost $=130$, optimal.',
    ],
    tags: ['modi', 'loop'],
  },
  // ---- Group 7: Final 1437-2 T1, T2, T3 ----
  {
    id: 'ch5-1437-2-nwcm',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [1, 2, 1, 2],
        [2, 3, 4, 1],
        [3, 2, 2, 5],
      ],
      supply: [40, 45, 35],
      demand: [30, 35, 25, 30],
    },
    promptAr: 'ما التوزيع الصحيح بطريقة الركن الشمالي الغربي في الصف الثاني ($S_2$) والصف الثالث ($S_3$)؟',
    promptEn: 'Using NWCM on the table above, what are the allocations in Row 2 ($S_2$) and Row 3 ($S_3$)?',
    options: [
      { id: 'A', textAr: '$S_2: (25, 20)\\; |\\; S_3: (5, 30)$', textEn: '$S_2: (x_{22}=25, x_{23}=20)\\; |\\; S_3: (x_{33}=5, x_{34}=30)$' },
      { id: 'B', textAr: '$S_2: (30, 15)\\; |\\; S_3: (5, 30)$', textEn: '$S_2: (30, 15)\\; |\\; S_3: (5, 30)$' },
      { id: 'C', textAr: '$S_2: (20, 20, 5)\\; |\\; S_3: (5, 5, 25)$', textEn: '$S_2: (20, 20, 5)\\; |\\; S_3: (5, 5, 25)$' },
      { id: 'D', textAr: '$S_2: (5, 20, 20)\\; |\\; S_3: (5, 30)$', textEn: '$S_2: (5, 20, 20)\\; |\\; S_3: (5, 30)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الصف الأول: $x_{11}=30,\\; x_{12}=10$ (يتبقى $25$ في $D_2$).',
      'الصف الثاني: $x_{22}=25,\\; x_{23}=20$ (ينتهي $S_2=45$ ويتبقى $5$ في $D_3$).',
      'الصف الثالث: $x_{33}=5,\\; x_{34}=30$.',
    ],
    stepsEn: [
      'Row 1: $x_{11}=30, x_{12}=10$.',
      'Row 2: $x_{22}=25, x_{23}=20$. Row 3: $x_{33}=5, x_{34}=30$.',
    ],
    tags: ['nwcm'],
  },
  {
    id: 'ch5-1437-2-t2-update',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q4-8',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [5, 2, 3, 1],
        [3, 3, 2, 3],
        [3, 1, 3, 4],
      ],
      allocations: [
        [30, 20, null, null],
        [null, 10, 30, null],
        [5, null, null, 25],
      ],
      supply: [50, 40, 30],
      demand: [35, 30, 30, 25],
      u: [0, 1, -2],
      v: [5, 2, 1, 6],
    },
    promptAr:
      'من الجدول أعلاه ($Z_{\\text{init}}=395$)، احسب $\\delta_{14}$ ثم أجرِ دورة تحسين واحدة لإيجاد التخصيص الجديد والتكلفة الجديدة:',
    promptEn:
      'In the table above ($Z_{\\text{init}}=395$), find $\\delta_{14}$ and perform one loop to get the new cost:',
    options: [
      { id: 'A', textAr: '$\\delta_{14}=+5,\\; \\theta=25,\\; Z_{\\text{new}}=270$', textEn: '$\\delta_{14}=+5,\\; \\theta=25,\\; Z_{\\text{new}}=270$' },
      { id: 'B', textAr: '$\\delta_{14}=+4,\\; \\theta=20,\\; Z_{\\text{new}}=315$', textEn: '$\\delta_{14}=+4,\\; \\theta=20,\\; Z_{\\text{new}}=315$' },
      { id: 'C', textAr: '$\\delta_{14}=-5,\\; Z_{\\text{new}}=395$', textEn: '$\\delta_{14}=-5,\\; Z_{\\text{new}}=395$' },
      { id: 'D', textAr: '$\\delta_{14}=+5,\\; \\theta=5,\\; Z_{\\text{new}}=370$', textEn: '$\\delta_{14}=+5,\\; \\theta=5,\\; Z_{\\text{new}}=370$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$\\delta_{14} = u_1 + v_4 - c_{14} = 0 + 6 - 1 = +5$ وهي أكبر $\\delta$ موجبة.',
      'الحلقة: $(1,4)^+ \\to (1,1)^-[30] \\to (3,1)^+[5] \\to (3,4)^-[25] \\implies \\theta = \\min(30,25) = 25$.',
      'تخرج $x_{34}$ وتصبح التكلفة: $395 - 25(5) = 270$.',
    ],
    stepsEn: [
      '$\\delta_{14} = 0 + 6 - 1 = +5$ (largest positive).',
      'Loop $(1,4)^+\\to(1,1)^-[30]\\to(3,1)^+[5]\\to(3,4)^-[25]$ sets $\\theta=25$, new cost $=395-125=270$.',
    ],
    tags: ['modi', 'loop'],
  },
  {
    id: 'ch5-1437-2-t3-opt',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q9-14',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [1, 2, 1, 2],
        [2, 3, 4, 1],
        [3, 2, 2, 5],
      ],
      allocations: [
        [30, null, 10, null],
        [null, 15, null, 30],
        [null, 20, 15, null],
      ],
      supply: [40, 45, 35],
      demand: [30, 35, 25, 30],
    },
    promptAr:
      'باستخدام $\\delta_{ij} = u_i + v_j - c_{ij}$ على هذا الجدول، ما الخلية الداخلة ($\\delta>0$) وما التكلفة النهائية المثلى بعد حلقة التحوير السداسية؟',
    promptEn:
      'For this table ($Z_{\\text{init}}=185$), which cell enters and what is the optimal cost after its 6-cell loop?',
    options: [
      { id: 'A', textAr: 'تدخل $x_{21}$ ($\\delta_{21}=+1$)؛ التكلفة $= 170$ (أمثل)', textEn: '$x_{21}$ enters ($\\delta_{21}=+1$); Optimal cost $= 170$' },
      { id: 'B', textAr: 'تدخل $x_{12}$ ($\\delta_{12}=+1$)؛ التكلفة $= 175$', textEn: '$x_{12}$ enters ($\\delta_{12}=+1$); cost $= 175$' },
      { id: 'C', textAr: 'تدخل $x_{34}$ ($\\delta_{34}=+2$)؛ التكلفة $= 155$', textEn: '$x_{34}$ enters ($\\delta_{34}=+2$); cost $= 155$' },
      { id: 'D', textAr: 'الحل الحالي أمثل ($185$)', textEn: 'Already optimal ($185$)' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التكلفة الحالية: $30(1)+10(1)+15(3)+30(1)+20(2)+15(2)=185$.',
      'مع $u_1=0$: $v_1=1, v_3=1$؛ من $(3,3)$: $u_3=2-1=1$؛ من $(3,2)$: $v_2=2-1=1$؛ من $(2,2)$: $u_2=3-1=2$؛ من $(2,4)$: $v_4=1-2=-1$.',
      'الخلية الوحيدة الموجبة: $\\delta_{21} = 2 + 1 - 2 = +1$. الحلقة السداسية تعطي $\\theta = 15 \\implies Z = 185 - 15 = 170$ (أمثل).',
    ],
    stepsEn: [
      '$u=(0,2,1), v=(1,1,1,-1)$ yields unique positive $\\delta_{21}=+1$.',
      '6-cell loop $(2,1)^+\\to(2,2)^-[15]\\to(3,2)^+\\to(3,3)^-[15]\\to(1,3)^+\\to(1,1)^-[30]$ has $\\theta=15 \\implies Z^*=170$.',
    ],
    tags: ['modi', '6-cell-loop'],
  },
  // ---- Group 8: Final 1438-1 T2 & T3 ----
  {
    id: 'ch5-1438-1-t2',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1438-1 Q4-8',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [2, 4, 2, 3],
        [4, 2, 5, 2],
        [5, 2, 3, 4],
      ],
      allocations: [
        [20, null, 10, null],
        [null, 25, null, 5],
        [null, null, 25, 15],
      ],
      supply: [30, 30, 40],
      demand: [20, 25, 35, 20],
    },
    promptAr: 'ما تكلفة الحل الحالي أعلاه، وأي خلية تدخل لتحسين الحل وما التكلفة الجديدة؟',
    promptEn: 'Find the current cost, the entering cell under MODI, and the improved cost for this table:',
    options: [
      { id: 'A', textAr: 'حالي $255$، تدخل $x_{32}$ ($\\delta_{32}=+2$)، جديد $= 225$', textEn: 'Current $255$, $x_{32}$ enters ($\\delta_{32}=+2$), new $= 225$' },
      { id: 'B', textAr: 'حالي $245$، تدخل $x_{32}$، جديد $= 215$', textEn: 'Current $245$, $x_{32}$ enters, new $= 215$' },
      { id: 'C', textAr: 'حالي $265$، تدخل $x_{21}$، جديد $= 235$', textEn: 'Current $265$, $x_{21}$ enters, new $= 235$' },
      { id: 'D', textAr: 'حالي $255$، الحل أمثل بالفعل', textEn: 'Current $255$, already optimal' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التكلفة الحالية: $20(2)+10(2)+25(2)+5(2)+25(3)+15(4)=255$.',
      '$u=(0,-1,1),\\; v=(2,3,2,3) \\implies \\delta_{32} = 1 + 3 - 2 = +2$ هي الأكبر.',
      'الحلقة $(3,2)^+\\to(3,4)^-[15]\\to(2,4)^+[5]\\to(2,2)^-[25] \\implies \\theta=15 \\implies Z_{\\text{new}}=255-15(2)=225$ (أمثل).',
    ],
    stepsEn: [
      'Initial cost $= 255$. Multipliers $u=(0,-1,1), v=(2,3,2,3)$ make $\\delta_{32}=+2$ largest.',
      'Loop $(3,2)^+\\to(3,4)^-[15]\\to(2,4)^+[5]\\to(2,2)^-[25]$ has $\\theta=15$, new cost $=225$ (optimal).',
    ],
    tags: ['modi', 'loop'],
  },
  {
    id: 'ch5-1438-1-t3',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1438-1 Q9-14',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [2, 1, 3, 2],
        [3, 3, 2, 1],
        [2, 1, 5, 2],
      ],
      allocations: [
        [5, 35, null, null],
        [null, 10, 25, null],
        [20, null, null, 30],
      ],
      supply: [40, 35, 50],
      demand: [25, 45, 25, 30],
    },
    promptAr:
      'باستخدام MODI على الجدول أعلاه ($Z_{\\text{init}}=225$)، ما قيم $u$ و $v$ وما قيمة $Z$ الجديدة بعد دورة تحوير واحدة؟',
    promptEn:
      'Using MODI on the table above ($Z_{\\text{init}}=225$), find $u, v$ and the improved objective $Z$ after one loop:',
    options: [
      { id: 'A', textAr: '$u=(0,2,0),\\; v=(2,1,0,2),\\; Z_{\\text{new}}=210$', textEn: '$u=(0,2,0),\\; v=(2,1,0,2),\\; Z_{\\text{new}}=210$' },
      { id: 'B', textAr: '$u=(0,-2,0),\\; v=(2,1,4,2),\\; Z_{\\text{new}}=195$', textEn: '$u=(0,-2,0),\\; v=(2,1,4,2),\\; Z_{\\text{new}}=195$' },
      { id: 'C', textAr: '$u=(0,3,2),\\; v=(2,1,3,2),\\; Z_{\\text{new}}=220$', textEn: '$u=(0,3,2),\\; v=(2,1,3,2),\\; Z_{\\text{new}}=220$' },
      { id: 'D', textAr: '$u=(0,1,0),\\; v=(2,1,0,2),\\; Z_{\\text{new}}=200$', textEn: '$u=(0,1,0),\\; v=(2,1,0,2),\\; Z_{\\text{new}}=200$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'مع $u_1=0$: $v_1=2, v_2=1 \\implies u_2=3-1=2,\\; v_3=2-2=0,\\; u_3=2-2=0,\\; v_4=2-0=2$.',
      'نجد $\\delta_{24} = 2 + 2 - 1 = +3$ تدخل بالحلقة السداسية: $(2,4)^+\\to(2,2)^-[10]\\to(1,2)^+[35]\\to(1,1)^-[5]\\to(3,1)^+[20]\\to(3,4)^-[30]$.',
      '$\\theta = \\min(10, 5, 30) = 5 \\implies Z_{\\text{new}} = 225 - 5(3) = 210$.',
    ],
    stepsEn: [
      '$u=(0,2,0), v=(2,1,0,2)$ gives $\\delta_{24}=2+2-1=+3$ entering.',
      '6-cell loop yields $\\theta=5$, so $Z_{\\text{new}} = 225 - 5(3) = 210$.',
    ],
    tags: ['modi', '6-cell-loop'],
  },
  // ---- Group 9: Final 442 Q31-40 ----
  {
    id: 'ch5-442-nwcm-lp',
    chapterId: 'ch5',
    groupId: 'grp-442-nwcm',
    sourceTag: 'past_exam',
    sourceExam: 'Final 442 Q31-32',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [2, 4, 3, 3],
        [3, 2, 1, 4],
        [3, 4, 2, 3],
      ],
      supply: [40, 45, 45],
      demand: [35, 45, 25, 25],
    },
    promptAr: 'ما زوجا التخصيصات $x_{23}$ و $x_{34}$ والتكلفة الابتدائية عند حل الجدول أعلاه بطريقة الركن الشمالي الغربي؟',
    promptEn: 'Solving the table above by NWCM, find $(x_{23}, x_{34})$ and the initial objective value:',
    options: [
      { id: 'A', textAr: '$x_{23}=5,\\; x_{34}=25,\\; Z=290$', textEn: '$x_{23}=5,\\; x_{34}=25,\\; Z=290$' },
      { id: 'B', textAr: '$x_{23}=20,\\; x_{34}=25,\\; Z=315$', textEn: '$x_{23}=20,\\; x_{34}=25,\\; Z=315$' },
      { id: 'C', textAr: '$x_{23}=40,\\; x_{34}=5,\\; Z=295$', textEn: '$x_{23}=40,\\; x_{34}=5,\\; Z=295$' },
      { id: 'D', textAr: '$x_{23}=35,\\; x_{34}=25,\\; Z=280$', textEn: '$x_{23}=35,\\; x_{34}=25,\\; Z=280$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$x_{11}=35,\\; x_{12}=5$ (ينتهي $S_1=40$).',
      '$x_{22}=40$ (يكمل $D_2=45$)، ثم $x_{23}=5$ (يكمل $S_2=45$).',
      '$x_{33}=20$ (يكمل $D_3=25$)، ثم $x_{34}=25$.',
      'التكلفة: $35(2)+5(4)+40(2)+5(1)+20(2)+25(3) = 70+20+80+5+40+75 = 290$.',
    ],
    stepsEn: [
      'NWCM: $x_{11}=35, x_{12}=5, x_{22}=40, x_{23}=5, x_{33}=20, x_{34}=25$.',
      'Total cost $= 35(2)+5(4)+40(2)+5(1)+20(2)+25(3) = 70+20+80+5+40+75 = 290$.',
    ],
    tags: ['nwcm'],
  },
  {
    id: 'ch5-442-modi-t2',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 442 Q36-40',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3'],
      costs: [
        [1, 2, 1],
        [2, 3, 2],
        [3, 1, 2],
      ],
      allocations: [
        [null, null, 20],
        [25, 5, null],
        [null, 30, 10],
      ],
      supply: [20, 30, 40],
      demand: [25, 35, 30],
    },
    promptAr: 'بعد تنفيذ دورة تحوير واحدة (MODI) على الجدول أعلاه ($Z_{\\text{init}}=135$)، ما المتغير الخارج وما الداخل وما قيمة $Z$ الجديدة؟',
    promptEn: 'After performing ONE MODI iteration on the table above ($Z_{\\text{init}}=135$), identify leaving, entering, and new $Z$:',
    options: [
      { id: 'A', textAr: 'يخرج $x_{22}$ ويدخل $x_{23}$، التكلفة الجديدة $= 125$', textEn: '$x_{22}$ leaves, $x_{23}$ enters, new cost $= 125$' },
      { id: 'B', textAr: 'يخرج $x_{33}$ ويدخل $x_{12}$، التكلفة الجديدة $= 120$', textEn: '$x_{33}$ leaves, $x_{12}$ enters, new cost $= 120$' },
      { id: 'C', textAr: 'يخرج $x_{22}$ ويدخل $x_{11}$، التكلفة الجديدة $= 135$', textEn: '$x_{22}$ leaves, $x_{11}$ enters, new cost $= 135$' },
      { id: 'D', textAr: 'الحل الحالي أمثل ولا يتحسن', textEn: 'Already optimal' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$u_1=0 \\implies v_3=1$؛ من $(3,3)$: $u_3=1 \\implies v_2=0 \\implies u_2=3 \\implies v_1=-1$.',
      'قيم $\\delta_{ij} = u_i + v_j - c_{ij}$: $\\delta_{23} = 3 + 1 - 2 = +2 > 0$ (تدخل).',
      'الحلقة $(2,3)^+ \\to (2,2)^-[5] \\to (3,2)^+[30] \\to (3,3)^-[10] \\implies \\theta=5$، فتخرج $x_{22}$، $x_{23}=5$، $x_{32}=35$، وتصبح $Z_{\\text{new}} = 135 - 5(2) = 125$ (أمثل).',
    ],
    stepsEn: [
      '$u=(0,3,1), v=(-1,0,1)$ gives $\\delta_{23}=3+1-2=+2$ entering.',
      'Loop $(2,3)^+\\to(2,2)^-[5]\\to(3,2)^+[30]\\to(3,3)^-[10]$ makes $x_{22}$ leave ($\\theta=5$), $x_{32}=35$, and new cost $=125$ (optimal).',
    ],
    tags: ['modi', 'loop'],
  },
  // ---- Group 10: Mid2 451 (Degenerate MODI Q9-13 + NWCM Q14-15) ----
  {
    id: 'ch5-451-deg-modi',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 451 Q9-12',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3', 'S4'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [10, 5, 17, 1],
        [1, 12, 6, 8],
        [4, 2, 5, 2],
        [7, 2, 4, 6],
      ],
      allocations: [
        [null, null, null, 90],
        [120, null, null, null],
        [null, 90, 50, 'eps'],
        [20, null, 'eps', null],
      ],
      supply: [90, 120, 140, 20],
      demand: [140, 90, 50, 90],
    },
    promptAr:
      'في جدول النقل المتلاشي أعلاه ($\\varepsilon = 0$ على $x_{34}, x_{43}$)، ما التكلفة الحالية وما مقدار التحسن بعد دورة تحسين واحدة؟',
    promptEn:
      'In this degenerate transportation table (with $0$s at $x_{34}, x_{43}$), find the current cost and the cost improvement after ONE MODI iteration:',
    options: [
      { id: 'A', textAr: 'التكلفة $= 780$، التحسن $= 80$ (تصبح $700$)', textEn: 'Cost $= 780$, Improvement $= 80$ (New $= 700$)' },
      { id: 'B', textAr: 'التكلفة $= 870$، التحسن $= 90$', textEn: 'Cost $= 870$, Improvement $= 90$' },
      { id: 'C', textAr: 'التكلفة $= 780$، التحسن $= 83$', textEn: 'Cost $= 780$, Improvement $= 83$' },
      { id: 'D', textAr: 'التكلفة $= 690$، التحسن $= 80$', textEn: 'Cost $= 690$, Improvement $= 80$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التكلفة: $90(1)+120(1)+90(2)+50(5)+20(7) = 90+120+180+250+140 = 780$.',
      'مع $u_1=0$ والحل عبر $\\varepsilon=0$: $v=(7,1,4,1),\\; u=(0,-6,1,0)$.',
      'أكبر $\\delta_{ij} = \\delta_{31} = 1 + 7 - 4 = +4$؛ الحلقة $(3,1)^+\\to(3,3)^-[50]\\to(4,3)^+[0]\\to(4,1)^-[20] \\implies \\theta=20$.',
      'التحسن $= 20 \\times 4 = 80$، وتصبح $x_{31}=20,\\; x_{33}=30$ والحل أمثل بـ $700$.',
    ],
    stepsEn: [
      'Current cost $= 90(1)+120(1)+90(2)+50(5)+20(7) = 780$.',
      'Using basic zeros at $(3,4),(4,3)$ gives $u=(0,-6,1,0), v=(7,1,4,1)$.',
      'Entering $(3,1)$ has $\\delta_{31}=1+7-4=+4$, $\\theta=\\min(50,20)=20 \\implies$ Improvement $= 20(4) = 80$.',
    ],
    tags: ['modi', 'degeneracy'],
  },
  {
    id: 'ch5-451-nwcm',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 451 Q14-15 / Mid2 452 Q26-27',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3'],
      costs: [
        [5, 3, 2],
        [1, 1, 5],
        [2, 5, 8],
      ],
      supply: [100, 60, 40],
      demand: [70, 40, 90],
    },
    promptAr: 'حل المسألة بطريقة الركن الشمالي الغربي: ما قيمة $x_{22}$ وما قيمة دالة الهدف الكلية؟',
    promptEn: 'Using NWCM on this repeated exam table, what are $x_{22}$ and the total cost?',
    options: [
      { id: 'A', textAr: '$x_{22}=30,\\; Z=1100$', textEn: '$x_{22}=30,\\; Z=1100$' },
      { id: 'B', textAr: '$x_{22}=50,\\; Z=950$', textEn: '$x_{22}=50,\\; Z=950$' },
      { id: 'C', textAr: '$x_{22}=10,\\; Z=1020$', textEn: '$x_{22}=10,\\; Z=1020$' },
      { id: 'D', textAr: '$x_{22}=70,\\; Z=2300$', textEn: '$x_{22}=70,\\; Z=2300$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      '$x_{11}=70$, يتبقى $30$ في $S_1 \\implies x_{12}=30$.',
      'يتبقى $40-30=10$ في $D_2 \\implies x_{22}=10$، ثم $x_{23}=50$ و $x_{33}=40$.',
      'التكلفة: $70(5)+30(3)+10(1)+50(5)+40(8) = 350+90+10+250+320 = 1020$.',
    ],
    stepsEn: [
      'NWCM allocates $x_{11}=70, x_{12}=30, x_{22}=10, x_{23}=50, x_{33}=40$.',
      'Cost $= 350+90+10+250+320 = 1020$.',
    ],
    tags: ['nwcm', 'high-repeat'],
  },
  // ---- Group 11: Mid2 432 Q11-15 ----
  {
    id: 'ch5-432-nwcm',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q11-15',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [2, 4, 3, 3],
        [1, 2, 1, 1],
        [3, 1, 2, 3],
      ],
      supply: [25, 25, 20],
      demand: [20, 15, 20, 15],
    },
    promptAr: 'باستخدام الركن الشمالي الغربي على الجدول أعلاه، ما قيم $x_{22}$ و $x_{23}$ والتكلفة الكلية؟',
    promptEn: 'Using NWCM on the table above, find $(x_{22}, x_{23})$ and the total initial cost:',
    options: [
      { id: 'A', textAr: '$x_{22}=0,\\; x_{23}=10,\\; Z=170$', textEn: '$x_{22}=0,\\; x_{23}=10,\\; Z=170$' },
      { id: 'B', textAr: '$x_{22}=15,\\; x_{23}=5,\\; Z=145$', textEn: '$x_{22}=15,\\; x_{23}=5,\\; Z=145$' },
      { id: 'C', textAr: '$x_{22}=10,\\; x_{23}=15,\\; Z=150$', textEn: '$x_{22}=10,\\; x_{23}=15,\\; Z=150$' },
      { id: 'D', textAr: '$x_{22}=10,\\; x_{23}=0,\\; Z=145$', textEn: '$x_{22}=10,\\; x_{23}=0,\\; Z=145$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      '$x_{11}=20,\\; x_{12}=5$؛ $x_{22}=10,\\; x_{23}=15$؛ $x_{33}=5,\\; x_{34}=15$.',
      'التكلفة: $20(2)+5(4)+10(2)+15(1)+5(2)+15(3) = 40+20+20+15+10+45 = 150$.',
    ],
    stepsEn: [
      'NWCM: $x_{11}=20, x_{12}=5, x_{22}=10, x_{23}=15, x_{33}=5, x_{34}=15$.',
      'Cost $= 40+20+20+15+10+45 = 150$.',
    ],
    tags: ['nwcm'],
  },
  // ---- Group 12: OR100 461 Mid2 Q16-19 (Reduced 2-var TP LP) ----
  {
    id: 'ch5-or100-461-reduced',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q16-19',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة نقل $2 \\times 3$ (مصدران $6, 9$ ووجهات $7, 5, 3$) بتكاليف صف1 $(2,3,11)$ وصف2 $(1,9,6)$: إذا رمزنا $x_1 = x_{11}$ و $x_2 = x_{12}$ (وحذفنا باقي المتغيرات بالتوازن $x_{13}=6-x_1-x_2,\\; x_{21}=7-x_1,\\; x_{22}=5-x_2,\\; x_{23}=x_1+x_2-3$)، ما قيمة دالة التكلفة المختصرة $Z(x_1, x_2)$؟',
    promptEn:
      'In a $2 \\times 3$ transportation problem (supplies $6, 9$; demands $7, 5, 3$; costs $[2,3,11; 1,9,6]$), eliminating variables in terms of $x_1=x_{11}$ and $x_2=x_{12}$ simplifies the total cost $Z$ to:',
    options: [
      { id: 'A', textAr: '$4x_1 + 11x_2$', textEn: '$4x_1 + 11x_2$' },
      { id: 'B', textAr: '$4x_1 - 11x_2 + 100$', textEn: '$4x_1 - 11x_2 + 100$' },
      { id: 'C', textAr: '$100 - 4x_1 - 11x_2$', textEn: '$100 - 4x_1 - 11x_2$' },
      { id: 'D', textAr: '$4x_1 + 11x_2 - 1$', textEn: '$4x_1 + 11x_2 - 1$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      '$Z = 2x_1 + 3x_2 + 11(6 - x_1 - x_2) + 1(7 - x_1) + 9(5 - x_2) + 6(x_1 + x_2 - 3)$.',
      'الثابت: $66 + 7 + 45 - 18 = 100$.',
      'معامل $x_1$: $2 - 11 - 1 + 6 = -4$. معامل $x_2$: $3 - 11 - 9 + 6 = -11$.',
      'إذن $Z = 100 - 4x_1 - 11x_2$ (ومع القيود $x_1+x_2 \\le 6$ و $x_1+x_2 \\ge 3$، يدخل $x_1=0, x_2=6$ ليعطي أقل تكلفة).',
    ],
    stepsEn: [
      '$Z = 2x_1 + 3x_2 + 11(6-x_1-x_2) + 1(7-x_1) + 9(5-x_2) + 6(x_1+x_2-3) = 100 - 4x_1 - 11x_2$.',
    ],
    tags: ['reduced-tp', 'lp-formulation'],
  },
  // ---- Group 13: OR100 461 Mid2 Q25-30 (MODI Optimality Check Sequence) ----
  {
    id: 'ch5-or100-461-modi-seq',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q25-30',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [6, 1, 9, 3],
        [11, 5, 2, 8],
        [10, 12, 4, 7],
      ],
      allocations: [
        [40, 30, null, null],
        [null, 5, 50, null],
        [45, null, null, 45],
      ],
      supply: [70, 55, 90],
      demand: [85, 35, 50, 45],
    },
    promptAr:
      'باستخدام $\\delta_{ij} = u_i + v_j - c_{ij}$ للحل المعطى أعلاه، هل الحل أمثل وما قيمة دالة الهدف المثلى؟',
    promptEn:
      'Checking MODI ($\\delta_{ij} = u_i + v_j - c_{ij}$) on the table above, is this solution optimal and what is its total cost?',
    options: [
      { id: 'A', textAr: 'أمثل، التكلفة $= 1060$', textEn: 'Optimal, cost $= 1060$' },
      { id: 'B', textAr: 'غير أمثل، التكلفة $= 1060$', textEn: 'Non-optimal, cost $= 1060$' },
      { id: 'C', textAr: 'أمثل، التكلفة $= 1160$', textEn: 'Optimal, cost $= 1160$' },
      { id: 'D', textAr: 'غير ممكن', textEn: 'Infeasible' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      'مع $u_1=0$: $v_1=6, v_2=1 \\implies u_2=5-1=4, v_3=2-4=-2, u_3=10-6=4, v_4=7-4=3$.',
      'قيم الفارغة: $\\delta_{13}=0-2-9=-11,\\; \\delta_{14}=0+3-3=0,\\; \\delta_{21}=4+6-11=-1,\\; \\delta_{24}=4+3-8=-1,\\; \\delta_{32}=4+1-12=-7,\\; \\delta_{33}=4-2-4=-2$.',
      'جميع $\\delta_{ij} \\le 0 \\implies$ الحل أمثل! التكلفة: $40(6)+30(1)+5(5)+50(2)+45(10)+45(7) = 240+30+25+100+450+315 = 1160$.',
    ],
    stepsEn: [
      '$u=(0,4,4), v=(6,1,-2,3)$. All empty $\\delta_{ij} \\le 0$ ($\\delta_{14}=0$ signals an alternative optimum).',
      'Total cost $= 240+30+25+100+450+315 = 1160$.',
    ],
    trapAr: 'وجود $\\delta_{14}=0$ يعني وجود حل أمثل بديل بنفس التكلفة $1160$، لكن الحل الحالي يبقى أمثل!',
    trapEn: '$\\delta_{14}=0$ indicates an alternate optimum with the SAME optimal cost, not non-optimality!',
    tags: ['modi', 'alternate-optima'],
  },
  // ---- Group 14: Special Cases (Unbalanced Dummy, Maximization, Infinity, Degeneracy) ----
  {
    id: 'ch5-unbalanced-dummy',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 Slides',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كان مجموع العرض الكلي في مسألة نقل أقل من مجموع الطلب الكلي ($\\sum a_i < \\sum b_j$؛ أي عجز في العرض بمقدار 20 وحدة)، فكيف نوازن الجدول قبل الحل؟',
    promptEn:
      'If total supply is less than total demand ($\\sum a_i < \\sum b_j$ by $20$ units), how do we balance the transportation table?',
    options: [
      { id: 'A', textAr: 'نضيف عموداً وهمياً بطلب $20$ وتكاليف نقل تساوي صفراً', textEn: 'Add a dummy column with demand $20$ and zero costs' },
      { id: 'B', textAr: 'نضيف صفاً وهمياً بعرض $20$ وتكاليف نقل تساوي صفراً ($0$)', textEn: 'Add a dummy row (dummy source) with supply $20$ and zero costs' },
      { id: 'C', textAr: 'نضيف صفاً وهمياً بتكاليف تساوي $\\infty$', textEn: 'Add a dummy row with $\\infty$ costs' },
      { id: 'D', textAr: 'لا يمكن موازنتها ولا حل لها', textEn: 'Cannot be balanced' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'عندما يكون العرض أقل من الطلب نحتاج لتغطية النقص في المصادر بإضافة **صف وهمي** بعرض يساوي الفرق $(\\sum b_j - \\sum a_i)$ وتكاليف شحن $= 0$.',
      'أما إذا كان العرض أكبر من الطلب ($\\sum a_i > \\sum b_j$) فنضيف عموداً وهمياً.',
    ],
    stepsEn: [
      'Shortage in supply ($\\sum a_i < \\sum b_j$) is balanced by adding a dummy row (source) with supply equal to the deficit and $0$ unit costs.',
    ],
    tags: ['unbalanced', 'dummy'],
  },
  {
    id: 'ch5-maximization-tp',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 Max TP',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند حل مسألة نقل **لتعظيم الربح** معطاة بمصفوفة أرباح $p_{ij}$، ما الخطوة الصحيحة الأولى للتحويل إلى مسألة تصغير قياسية؟',
    promptEn:
      'To solve a **Maximization** transportation problem given unit profits $p_{ij}$, what is the correct transformation?',
    options: [
      { id: 'A', textAr: 'طرح كل ربح من أكبر عنصر في المصفوفة: $c\'_{ij} = P_{\\max} - p_{ij}$', textEn: 'Convert to loss matrix: $c\'_{ij} = P_{\\max} - p_{ij}$' },
      { id: 'B', textAr: 'إضافة صف وهمي أولاً ثم جمع $P_{\\max}$ لكل صف', textEn: 'Add $P_{\\max}$ to every row' },
      { id: 'C', textAr: 'قسمة كل ربح على $P_{\\max}$', textEn: 'Divide each entry by $P_{\\max}$' },
      { id: 'D', textAr: 'لا يلزم أي تحويل وتطبيق MODI مباشرة بعلامة $+$', textEn: 'No conversion needed' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'نوازن الجدول أولاً (إن لزم) بإضافة صف/عمود وهمي بأرباح $0$، ثم نكوّن مصفوفة الخسائر $c\'_{ij} = P_{\\max} - p_{ij}$ ونحلها كتصغير، وأخيراً نحسب الربح من مصفوفة الأرباح الأصلية.',
    ],
    stepsEn: [
      'First balance with 0-profit dummy row/col if needed, then form Loss Matrix $c\'_{ij} = P_{\\max} - p_{ij}$, minimize using MODI, and compute final profit using original $p_{ij}$.',
    ],
    tags: ['maximization', 'loss-matrix'],
  },
  {
    id: 'ch5-infinity-prohibited',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Transportation Infinity PDF',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا مُنع الشحن على مسار محدد مثل $(S_2, D_3)$ بتكلفة $c_{23} = \\infty$ (أو $M$)، فكيف نعامله في مرحلة الحل الابتدائي واختبار MODI؟',
    promptEn:
      'If route $(S_2, D_3)$ is prohibited ($c_{23} = \\infty$ or $M$), how is it handled during IBFS and the MODI optimality test?',
    options: [
      { id: 'A', textAr: 'نضع فيه $x_{23}=0$ دائماً ونستبعده من التقييم في MODI (لا يُختار كخلية داخلة)', textEn: 'Keep $x_{23}=0$ and exclude $(2,3)$ from entering in MODI' },
      { id: 'B', textAr: 'نعوّضه بـ $0$ كتكلفة عادية', textEn: 'Replace $\\infty$ with cost $0$' },
      { id: 'C', textAr: 'نجعله الخلية الأولى في الركن الشمالي الغربي', textEn: 'Force NWCM allocation there' },
      { id: 'D', textAr: 'نحذف الصف الثاني والعمود الثالث من الجدول', textEn: 'Delete row 2 and col 3' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'المسار المحظور بتكلفة $\\infty$ يظل مفرّغاً ($x_{ij}=0$) ومستبعداً من الإدخال أثناء اختبار MODI.',
    ],
    stepsEn: [
      'Prohibited cells with $c_{ij}=\\infty$ must have $x_{ij}=0$ and cannot enter the basis in MODI.',
    ],
    tags: ['prohibited-route', 'infinity'],
  },
  {
    id: 'ch5-modi-sign-convention',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 MODI Rule',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'وفق اتفاقية اختبارات OR 122 الرسمية $\\delta_{ij} = u_i + v_j - c_{ij}$ لمسألة **تصغير التكلفة**، متى نتوقف ويكون الحل الأساسي الممكن أمثل؟',
    promptEn:
      'Under KSU’s official minimization convention $\\delta_{ij} = u_i + v_j - c_{ij}$, when is a transportation BFS optimal?',
    options: [
      { id: 'A', textAr: 'عندما تكون جميع $\\delta_{ij} \\le 0$ لجميع الخلايا الفارغة', textEn: 'When all empty-cell $\\delta_{ij} \\le 0$' },
      { id: 'B', textAr: 'عندما تكون جميع $\\delta_{ij} \\ge 0$ لجميع الخلايا الفارغة', textEn: 'When all empty-cell $\\delta_{ij} \\ge 0$' },
      { id: 'C', textAr: 'عندما يكون عدد الخلايا المملوءة $= m \\times n$', textEn: 'When occupied cells $= m \\times n$' },
      { id: 'D', textAr: 'عندما تتساوى قيم $u_i$ جميعها بالصفر', textEn: 'When all $u_i = 0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في اتفاقية $\\delta_{ij} = u_i + v_j - c_{ij}$ أي قيمة موجبة $\\delta_{ij} > 0$ تعني إمكانية خفض التكلفة، لذا نتوقف عند تحقق $\\delta_{ij} \\le 0$ لكل خلية فارغة.',
      '(انتبه: المذكرة الإضافية Infinity Notes تستخدم الإشارة المعاكسة $\\Delta_{ij} = c_{ij}-u_i-v_j \\ge 0$).',
    ],
    stepsEn: [
      'With $\\delta_{ij} = u_i + v_j - c_{ij}$, positive $\\delta_{ij} > 0$ yields a cost reduction of $\\theta \\cdot \\delta_{ij}$, so optimality holds iff all $\\delta_{ij} \\le 0$.',
    ],
    trapAr: 'لا تخلط إشارة الاختبار $\\delta_{ij} = u_i+v_j-c_{ij}$ بإشارة المذكرة الإضافية $\\Delta_{ij}=c_{ij}-u_i-v_j$!',
    trapEn: 'Keep signs straight: KSU exams use $\\delta_{ij}=u_i+v_j-c_{ij} \\le 0$ for optimality.',
    tags: ['modi', 'sign-convention'],
  },
  {
    id: 'ch5-basic-cells-count',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Ch.5 / Final Concepts',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لمسألة نقل متوازنة تحتوي على $m = 4$ مصادر و $n = 5$ وجهات، ما العدد الدقيق للخلايا الأساسية المطلوب لكي لا تكون المسألة متلاشية (Non-degenerate)؟',
    promptEn:
      'For a balanced transportation problem with $m = 4$ sources and $n = 5$ destinations, how many basic cells must be allocated for non-degeneracy?',
    options: [
      { id: 'A', textAr: '$m + n = 9$', textEn: '$m + n = 9$' },
      { id: 'B', textAr: '$m + n - 1 = 8$', textEn: '$m + n - 1 = 8$' },
      { id: 'C', textAr: '$m \\times n = 20$', textEn: '$m \\times n = 20$' },
      { id: 'D', textAr: '$m + n + 1 = 10$', textEn: '$m + n + 1 = 10$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'أحد قيود العرض/الطلب تابع خطياً للبقية لأن $\\sum a_i = \\sum b_j$، فيكون عدد المعادلات المستقلة والأساسيات $= m + n - 1 = 4 + 5 - 1 = 8$.',
    ],
    stepsEn: [
      'One constraint is redundant because $\\sum a_i = \\sum b_j$, leaving $m + n - 1 = 4 + 5 - 1 = 8$ basic cells.',
    ],
    tags: ['degeneracy', 'basic-cells'],
  },
  // ---- Group 15: Additional verified questions from 1437-1, 1437-2, 1438-1, 432, 442 ----
  {
    id: 'ch5-1437-1-q5-enter',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q5',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في جدول النقل من الاختبار النهائي 1437-1 (المصفوفة $4,3,4,1$ / $6,2,2,4$ / $2,5,3,4$) حيث $u=(0,-3,-2)$ و $v=(4,5,5,1)$، ما قيمة $\\delta_{ij}$ للخلية الفارغة التي تبدأ منها حلقة التحوير؟',
    promptEn:
      'In Final 1437-1 Q5 where $u=(0,-3,-2)$ and $v=(4,5,5,1)$ (row 1 costs $4,3,4,1$), what is $\\delta_{ij}$ of the entering cell?',
    options: [
      { id: 'A', textAr: '$\\delta_{12} = +2$', textEn: '$\\delta_{12} = +2$' },
      { id: 'B', textAr: '$\\delta_{13} = +1$', textEn: '$\\delta_{13} = +1$' },
      { id: 'C', textAr: '$\\delta_{21} = -5$', textEn: '$\\delta_{21} = -5$' },
      { id: 'D', textAr: '$\\delta_{32} = -2$', textEn: '$\\delta_{32} = -2$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'نحسب الفارغة الموجبة في الصف الأول: $\\delta_{12} = 0 + 5 - 3 = +2$ و $\\delta_{13} = 0 + 5 - 4 = +1$.',
      'نختار أكبر قيمة موجبة للدخول في حلقة التحوير وهي $\\delta_{12} = +2$.',
    ],
    stepsEn: [
      'Positive deltas are $\\delta_{12}=0+5-3=+2$ and $\\delta_{13}=0+5-4=+1$; enter the largest: $\\delta_{12}=+2$.',
    ],
    tags: ['modi', 'entering-cell'],
  },
  {
    id: 'ch5-1437-2-q2-constraint',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q2-3',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة نقل متوازنة من $3$ مصادر ($50, 40, 30$) إلى $4$ وجهات ($35, 30, 30, 25$)، أي مما يلي يمثّل قيد العرض للمصدر الأول ($S_1$)?',
    promptEn:
      'For a balanced transportation problem with supplies $(50, 40, 30)$ and demands $(35, 30, 30, 25)$, which constraint represents Source 1 supply?',
    options: [
      { id: 'A', textAr: '$x_{11}+x_{12}+x_{13}+x_{14} = 50$', textEn: '$x_{11}+x_{12}+x_{13}+x_{14} = 50$' },
      { id: 'B', textAr: '$x_{11}+x_{21}+x_{31} = 50$', textEn: '$x_{11}+x_{21}+x_{31} = 50$' },
      { id: 'C', textAr: '$x_{11}+x_{22}+x_{33}+x_{44} = 50$', textEn: '$x_{11}+x_{22}+x_{33}+x_{44} = 50$' },
      { id: 'D', textAr: '$x_{12}+x_{22}+x_{32}+x_{42} = 30$', textEn: '$x_{12}+x_{22}+x_{32}+x_{42} = 30$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'قيد عرض المصدر الأول $i=1$ يجمع الشحنات الخارجة منه إلى جميع الوجهات الأربع $j=1,2,3,4$: $x_{11}+x_{12}+x_{13}+x_{14}=50$.',
    ],
    stepsEn: [
      'Source 1 supply sums across all 4 destinations: $x_{11}+x_{12}+x_{13}+x_{14}=50$.',
    ],
    tags: ['lp-constraints'],
  },
  {
    id: 'ch5-1438-1-nwcm',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1438-1 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'transportation',
      rowLabels: ['S1', 'S2', 'S3'],
      colLabels: ['D1', 'D2', 'D3', 'D4'],
      costs: [
        [1, 3, 1, 2],
        [4, 4, 2, 3],
        [2, 2, 3, 5],
      ],
      supply: [35, 40, 30],
      demand: [40, 15, 20, 30],
    },
    promptAr:
      'باستخدام طريقة الركن الشمالي الغربي على الجدول أعلاه، ما التخصيصات الناتجة وهل يظهر تلاشي عند الخلية $(3,3)$؟',
    promptEn:
      'Applying NWCM to the table above, what are the allocations and does degeneracy occur at $(3,3)$?',
    options: [
      { id: 'A', textAr: '$x_{11}=35,\\; x_{21}=5,\\; x_{22}=15,\\; x_{23}=20,\\; x_{33}=0,\\; x_{34}=30$ (نعم تلاشي عند $x_{33}$)', textEn: '$x_{11}=35,\\; x_{21}=5,\\; x_{22}=15,\\; x_{23}=20,\\; x_{33}=0,\\; x_{34}=30$ (degenerate at $x_{33}$)' },
      { id: 'B', textAr: '$x_{11}=35,\\; x_{21}=5,\\; x_{22}=15,\\; x_{23}=15,\\; x_{24}=5,\\; x_{34}=25$', textEn: '$x_{11}=35,\\; x_{21}=5,\\; x_{22}=15,\\; x_{23}=15,\\; x_{24}=5,\\; x_{34}=25$' },
      { id: 'C', textAr: '$x_{11}=35,\\; x_{22}=15,\\; x_{23}=20,\\; x_{24}=5,\\; x_{31}=5,\\; x_{34}=25$', textEn: '$x_{11}=35,\\; x_{22}=15,\\; x_{23}=20,\\; x_{24}=5,\\; x_{31}=5,\\; x_{34}=25$' },
      { id: 'D', textAr: '$x_{11}=35,\\; x_{21}=5,\\; x_{22}=15,\\; x_{23}=20,\\; x_{34}=30$ فقط ($5$ خلايا)', textEn: '$x_{11}=35,\\; x_{21}=5,\\; x_{22}=15,\\; x_{23}=20,\\; x_{34}=30$ only (5 cells)' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$x_{11}=35$ (ينتهي $S_1$)، يتبقى $5$ في $D_1 \\implies x_{21}=5$ ثم $x_{22}=15$ ثم $x_{23}=20$، مما يستنفد $S_2$ و $D_3$ في آنٍ واحد.',
      'للحفاظ على $m+n-1=6$ خلايا أساسية، نضع $x_{33}=0$ ثم $x_{34}=30$ (مطابق للخيار D في الاختبار الفعلي 1438-1!).',
    ],
    stepsEn: [
      'NWCM allocates $x_{11}=35, x_{21}=5, x_{22}=15, x_{23}=20$, exhausting $S_2$ and $D_3$ together.',
      'Reserve $x_{33}=0$ to keep $m+n-1=6$ basic variables, and set $x_{34}=30$.',
    ],
    tags: ['nwcm', 'degeneracy'],
  },
  // ---- Additional MODI / Loop / Calculation Drills from Verified Past Tables ----
  {
    id: 'ch5-442-u-v-calc',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 442 T2',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة النقل $3 \\times 3$ (تكاليف صف1 $[1,2,1]$، صف2 $[2,3,2]$، صف3 $[3,1,2]$؛ خلايا مملوءة $x_{13}=20,\\; x_{21}=25,\\; x_{22}=5,\\; x_{32}=30,\\; x_{33}=10$) مع $u_1=0$، ما قيم $(u_1, u_2, u_3)$ و $(v_1, v_2, v_3)$؟',
    promptEn:
      'For the $3\\times 3$ table with costs $[1,2,1; 2,3,2; 3,1,2]$ and occupied cells $(1,3), (2,1), (2,2), (3,2), (3,3)$, setting $u_1=0$ gives:',
    options: [
      { id: 'A', textAr: '$u=(0,3,1),\\; v=(-1,0,1)$', textEn: '$u=(0,3,1),\\; v=(-1,0,1)$' },
      { id: 'B', textAr: '$u=(0,2,1),\\; v=(-1,1,1)$', textEn: '$u=(0,2,1),\\; v=(-1,1,1)$' },
      { id: 'C', textAr: '$u=(0,-3,-1),\\; v=(1,0,1)$', textEn: '$u=(0,-3,-1),\\; v=(1,0,1)$' },
      { id: 'D', textAr: '$u=(0,1,3),\\; v=(1,0,-1)$', textEn: '$u=(0,1,3),\\; v=(1,0,-1)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$u_1=0$ ومن $(1,3)$: $v_3 = 1 - 0 = 1$.',
      'من $(3,3)$: $u_3 = 2 - 1 = 1$. ومن $(3,2)$: $v_2 = 1 - 1 = 0$.',
      'من $(2,2)$: $u_2 = 3 - 0 = 3$. ومن $(2,1)$: $v_1 = 2 - 3 = -1$.',
    ],
    stepsEn: [
      '$u_1=0 \\implies v_3=1$ from $(1,3) \\implies u_3=2-1=1$ from $(3,3) \\implies v_2=1-1=0 \\implies u_2=3-0=3 \\implies v_1=2-3=-1$.',
    ],
    tags: ['modi', 'uv-multipliers'],
  },
  {
    id: 'ch5-452-nwcm-x22',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 452 Q26-27',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لجدول النقل $3 \\times 3$ (عرض $[100, 60, 40]$، طلب $[70, 40, 90]$، تكاليف صف1 $[5,3,2]$، صف2 $[1,1,5]$، صف3 $[2,5,8]$): عند تطبيق NWCM، أي متغير تكون قيمته $50$ وأيها $40$؟',
    promptEn:
      'In the NWCM solution for supplies $[100, 60, 40]$ and demands $[70, 40, 90]$ (costs $[5,3,2; 1,1,5; 2,5,8]$), which allocations equal $50$ and $40$?',
    options: [
      { id: 'A', textAr: '$x_{23}=50,\\; x_{33}=40$', textEn: '$x_{23}=50,\\; x_{33}=40$' },
      { id: 'B', textAr: '$x_{22}=50,\\; x_{33}=40$', textEn: '$x_{22}=50,\\; x_{33}=40$' },
      { id: 'C', textAr: '$x_{12}=50,\\; x_{23}=40$', textEn: '$x_{12}=50,\\; x_{23}=40$' },
      { id: 'D', textAr: '$x_{13}=50,\\; x_{32}=40$', textEn: '$x_{13}=50,\\; x_{32}=40$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$x_{11}=70, x_{12}=30, x_{22}=10, x_{23}=50, x_{33}=40$.',
    ],
    stepsEn: [
      'NWCM allocates $x_{11}=70, x_{12}=30, x_{22}=10, x_{23}=50, x_{33}=40$.',
    ],
    tags: ['nwcm', 'high-repeat'],
  },
  {
    id: 'ch5-surplus-dummy-col',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 Slides',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كانت مصفوفة نقل تحتوي على $3$ مصانع بعرض إجمالي $150$ وحدة، و $3$ أسواق بطلب إجمالي $120$ وحدة، فماذا نضيف لموازنة النموذج؟',
    promptEn:
      'If $3$ factories have total supply $150$ and $3$ markets have total demand $120$, how do we balance the transportation table?',
    options: [
      { id: 'A', textAr: 'عموداً رابعاً وهمياً $D_4$ بطلب $30$ وتكلفة $0$', textEn: 'A dummy 4th column $D_4$ with demand $30$ and cost $0$' },
      { id: 'B', textAr: 'صفاً رابعاً وهمياً $S_4$ بعرض $30$ وتكلفة $0$', textEn: 'A dummy 4th row $S_4$ with supply $30$ and cost $0$' },
      { id: 'C', textAr: 'عموداً وهمياً بطلب $30$ وتكلفة $1$', textEn: 'A dummy column with demand $30$ and cost $1$' },
      { id: 'D', textAr: 'نطرح $30$ من أحد المصانع عشوائياً', textEn: 'Subtract $30$ from a factory' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'فائض العرض ($150 - 120 = 30$) يُوازن بإضافة عمود (سوق) وهمي بطلب $30$ وتكلفة شحن $0$.',
    ],
    stepsEn: [
      'Supply surplus ($150 - 120 = 30$) requires adding a dummy column (destination) with demand $30$ and cost $0$.',
    ],
    tags: ['unbalanced', 'dummy'],
  },
  {
    id: 'ch5-theta-rule',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 MODI Rule',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في حلقة التحوير المغلقة كانت الخلايا ذات الإشارة السالبة $(-)$ تحمل الكميات $25$ و $10$ و $15$، بينما كانت قيمة الخلية الداخلة $\\delta_{ij} = +4$. ما قيمة $\\theta$ ومقدار الانخفاض في التكلفة الكلية؟',
    promptEn:
      'In a closed MODI loop, cells marked $(-)$ hold allocations $25, 10, 15$, and the entering cell has $\\delta_{ij}=+4$. What are $\\theta$ and the cost reduction?',
    options: [
      { id: 'A', textAr: '$\\theta = 10$، تنخفض التكلفة بمقدار $40$', textEn: '$\\theta = 10$, cost drops by $40$' },
      { id: 'B', textAr: '$\\theta = 25$، تنخفض التكلفة بمقدار $100$', textEn: '$\\theta = 25$, cost drops by $100$' },
      { id: 'C', textAr: '$\\theta = 15$، تنخفض التكلفة بمقدار $60$', textEn: '$\\theta = 15$, cost drops by $60$' },
      { id: 'D', textAr: '$\\theta = 10$، تزيد التكلفة بمقدار $40$', textEn: '$\\theta = 10$, cost rises by $40$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'لضمان بقاء جميع الكميات $\\ge 0$ نختار $\\theta = \\min\\{25, 10, 15\\} = 10$.',
      'مقدار تحسن دالة الهدف (انخفاض التكلفة) $= \\theta \\times \\delta_{ij} = 10 \\times 4 = 40$.',
    ],
    stepsEn: [
      'To preserve non-negativity, $\\theta = \\min\\{25, 10, 15\\} = 10$. Cost reduction $= \\theta \\cdot \\delta_{ij} = 10(4) = 40$.',
    ],
    tags: ['modi', 'theta'],
  },
  {
    id: 'ch5-or100-461-nonopt-check',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Q25-28',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في جدول النقل من OR100 461 (تكاليف $6,1,9,3$ / $11,5,2,8$ / $10,12,4,7$) عند تخصيص $(1,1)=40, (1,2)=30$ و $(2,2)=5, (2,3)=50$ و $(3,1)=45, (3,4)=45$، لاحظنا وجود $u_1=0, v_4=3$. إذا تغيّر التخصيص إلى $(1,3)=50, (1,4)=20$ و $(2,1)=55$ و $(3,1)=30, (3,2)=35, (3,4)=25$ مع $u=(0,5,4),\\; v=(6,8,9,3)$، لماذا يكون هذا الحل **غير أمثل**؟',
    promptEn:
      'For transportation costs $[6,1,9,3; 11,5,2,8; 10,12,4,7]$ with multipliers $u=(0,5,4)$ and $v=(6,8,9,3)$ (cell $(1,2)$ empty), why is this BFS non-optimal?',
    options: [
      { id: 'A', textAr: 'لأن $\\delta_{12} = 0 + 8 - 1 = +7 > 0$ (وكذلك $\\delta_{23} = 5 + 9 - 2 = +12 > 0$)', textEn: 'Because $\\delta_{12}=0+8-1=+7>0$ and $\\delta_{23}=5+9-2=+12>0$' },
      { id: 'B', textAr: 'لأن $\\delta_{12} = -7 < 0$', textEn: 'Because $\\delta_{12} = -7 < 0$' },
      { id: 'C', textAr: 'لأن $u_2$ موجب', textEn: 'Because $u_2$ is positive' },
      { id: 'D', textAr: 'لأن الجدول غير متوازن', textEn: 'Because the table is unbalanced' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'باستخدام $\\delta_{ij} = u_i + v_j - c_{ij}$: $\\delta_{12} = 0 + 8 - 1 = +7 > 0$ و $\\delta_{23} = 5 + 9 - 2 = +12 > 0$.',
      'وجود أي $\\delta_{ij} > 0$ يعني أن الحل غير أمثل ويمكن تحسينه (مثل Q25 في اختبار 461!).',
    ],
    stepsEn: [
      'Under $\\delta_{ij} = u_i + v_j - c_{ij}$, $\\delta_{12} = +7 > 0$ and $\\delta_{23} = +12 > 0$, proving non-optimality.',
    ],
    tags: ['modi', 'optimality-check'],
  },
  // ---- Extra High-Yield Final Practice Drills (Verified via Python) ----
  {
    id: 'ch5-max-tp-numeric',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 Max Example',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لجدول تعظيم أرباح نقل $2 \\times 2$ بأرباح صف1 $[12, 8]$ وصف2 $[10, 15]$ وعرض $[20, 30]$ وطلب $[25, 25]$، ما مصفوفة الخسائر $c\'_{ij} = P_{\\max} - p_{ij}$ وما أقصى ربح ممكن؟',
    promptEn:
      'For a $2\\times 2$ profit-maximization TP with profit matrix $[12, 8; 10, 15]$, supplies $[20, 30]$, demands $[25, 25]$, find the Loss Matrix and maximum total profit:',
    options: [
      { id: 'A', textAr: 'الخسائر $[3, 7; 5, 0]$؛ أقصى ربح $= 665$', textEn: 'Losses $[3, 7; 5, 0]$; Max profit $= 665$' },
      { id: 'B', textAr: 'الخسائر $[3, 7; 5, 0]$؛ أقصى ربح $= 590$', textEn: 'Losses $[3, 7; 5, 0]$; Max profit $= 590$' },
      { id: 'C', textAr: 'الخسائر $[0, 4; 5, 0]$؛ أقصى ربح $= 640$', textEn: 'Losses $[0, 4; 5, 0]$; Max profit $= 640$' },
      { id: 'D', textAr: 'الخسائر $[3, 7; 5, 0]$؛ أقصى ربح $= 615$', textEn: 'Losses $[3, 7; 5, 0]$; Max profit $= 615$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أكبر عنصر في مصفوفة الأرباح $P_{\\max} = 15$، فنطرح كل عنصر من $15$: صف1 $[3, 7]$ وصف2 $[5, 0]$.',
      'بتصغير الخسائر: نرسل $x_{11}=20, x_{21}=5, x_{22}=25$ (خسارة $20(3)+5(5)+25(0)=85$).',
      'أقصى ربح من الأرباح الأصلية: $20(12) + 5(10) + 25(15) = 240 + 50 + 375 = 665$.',
    ],
    stepsEn: [
      '$P_{\\max}=15 \\implies c\'_{ij} = [15-12, 15-8; 15-10, 15-15] = [3, 7; 5, 0]$.',
      'Min-loss assignment sends $x_{11}=20, x_{21}=5, x_{22}=25 \\implies Z_{\\max} = 20(12)+5(10)+25(15) = 665$.',
    ],
    tags: ['maximization', 'loss-matrix'],
  },
  {
    id: 'ch5-1437-1-q4-deltas',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q4',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة نقل بتكاليف صف1 $[4,3,4,1]$ وصف2 $[6,2,2,4]$ وصف3 $[2,5,3,4]$، كانت الخلايا الفارغة هي $(1,2),(1,3),(2,1),(2,4),(3,2),(3,4)$ ومع $u=(0,-3,-2),\\; v=(4,5,5,1)$. ما قيم $\\delta_{21}$ و $\\delta_{24}$ و $\\delta_{34}$؟',
    promptEn:
      'With costs $[4,3,4,1; 6,2,2,4; 2,5,3,4]$, $u=(0,-3,-2)$, $v=(4,5,5,1)$, compute $\\delta_{21}, \\delta_{24}, \\delta_{34}$:',
    options: [
      { id: 'A', textAr: '$(-5, -6, -5)$', textEn: '$(-5, -6, -5)$' },
      { id: 'B', textAr: '$(5, 6, 5)$', textEn: '$(5, 6, 5)$' },
      { id: 'C', textAr: '$(-1, 0, -1)$', textEn: '$(-1, 0, -1)$' },
      { id: 'D', textAr: '$(-2, -3, -3)$', textEn: '$(-2, -3, -3)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$\\delta_{21} = u_2+v_1-c_{21} = -3+4-6 = -5$.',
      '$\\delta_{24} = u_2+v_4-c_{24} = -3+1-4 = -6$.',
      '$\\delta_{34} = u_3+v_4-c_{34} = -2+1-4 = -5$.',
    ],
    stepsEn: [
      '$\\delta_{21}=-3+4-6=-5$, $\\delta_{24}=-3+1-4=-6$, $\\delta_{34}=-2+1-4=-5$.',
    ],
    tags: ['modi', 'deltas'],
  },
  {
    id: 'ch5-1437-2-q13-newcost',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q13',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كانت قيمة دالة الهدف في حل حالي تساوي $185$، وأكبر قيمة موجبة هي $\\delta_{21} = +1$، والكمية المنقولة في حلقة التحوير $\\theta = 15$، فكم تصبح قيمة دالة الهدف الجديدة؟',
    promptEn:
      'If current transportation cost is $185$, entering cell $\\delta_{21}=+1$, and loop shift $\\theta = 15$, what is the new total cost?',
    options: [
      { id: 'A', textAr: '$180$', textEn: '$180$' },
      { id: 'B', textAr: '$170$', textEn: '$170$' },
      { id: 'C', textAr: '$120$', textEn: '$120$' },
      { id: 'D', textAr: '$175$', textEn: '$175$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'التكلفة الجديدة $= Z_{\\text{old}} - \\theta \\times \\delta^* = 185 - 15(1) = 170$.',
    ],
    stepsEn: [
      'New cost $= Z_{\\text{old}} - \\theta \\cdot \\delta^* = 185 - 15(1) = 170$.',
    ],
    tags: ['modi', 'cost-update'],
  },
  {
    id: 'ch5-1438-1-q2-constraint',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1438-1 Q2-3',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة نقل متوازنة من $3$ مصادر ($30, 30, 40$) إلى $4$ وجهات ($20, 25, 35, 20$)، أي قيدين هما القيدان الصحيحان للمصدر الثالث $S_3$ والوجهة الأولى $D_1$؟',
    promptEn:
      'In a balanced $3\\times 4$ transportation LP with supplies $(30, 30, 40)$ and demands $(20, 25, 35, 20)$, pick the valid constraints for $S_3$ and $D_1$:',
    options: [
      { id: 'A', textAr: '$x_{31}+x_{32}+x_{33}+x_{34}=40$ و $x_{11}+x_{21}+x_{31}=20$', textEn: '$x_{31}+x_{32}+x_{33}+x_{34}=40$ and $x_{11}+x_{21}+x_{31}=20$' },
      { id: 'B', textAr: '$x_{13}+x_{23}+x_{33}=40$ و $x_{11}+x_{12}+x_{13}=20$', textEn: '$x_{13}+x_{23}+x_{33}=40$ and $x_{11}+x_{12}+x_{13}=20$' },
      { id: 'C', textAr: '$x_{31}+x_{32}+x_{33}=40$ و $x_{11}+x_{21}+x_{31}+x_{41}=20$', textEn: '$x_{31}+x_{32}+x_{33}=40$ and $x_{11}+x_{21}+x_{31}+x_{41}=20$' },
      { id: 'D', textAr: '$x_{31}+x_{32}+x_{33}+x_{34} \\ge 30$', textEn: '$x_{31}+x_{32}+x_{33}+x_{34} \\ge 30$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'المصدر الثالث $S_3$ يرسل لـ $4$ وجهات بمجموع عرض $40$؛ والوجهة الأولى $D_1$ تستقبل من $3$ مصادر بمجموع طلب $20$.',
    ],
    stepsEn: [
      'Supply $S_3$ sums across all 4 destinations ($40$); Demand $D_1$ sums across all 3 sources ($20$).',
    ],
    tags: ['lp-constraints'],
  },
  {
    id: 'ch5-mid2-432-row1',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q11-12',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في جدول نقل بـ $3$ صفوف (عرض $25, 25, 20$) و $4$ أعمدة (طلب $20, 15, 20, 15$)، أي المتباينتين التاليتين صيغة قيد صحيحة قبل الموازنة بالمساواة (قيود العرض $\\le$ والطلب $\\ge$)؟',
    promptEn:
      'In a $3\\times 4$ transportation model with supplies $(25,25,20)$ and demands $(20,15,20,15)$, which supply/demand inequality pair matches standard OR 122 LP form?',
    options: [
      { id: 'A', textAr: 'عرض $S_3: \\sum_{j=1}^4 x_{3j} \\le 20$ وطلب $D_1: x_{11}+x_{21}+x_{31} \\ge 20$', textEn: 'Supply $S_3: \\sum_{j=1}^4 x_{3j} \\le 20$ & Demand $D_1: x_{11}+x_{21}+x_{31} \\ge 20$' },
      { id: 'B', textAr: 'عرض $S_3: \\sum_{j=1}^4 x_{3j} \\ge 20$ وطلب $D_1: x_{11}+x_{21}+x_{31} \\le 20$', textEn: 'Supply $S_3: \\sum_{j=1}^4 x_{3j} \\ge 20$ & Demand $D_1: x_{11}+x_{21}+x_{31} \\le 20$' },
      { id: 'C', textAr: '$x_{21}+x_{22}+x_{23}+x_{24} \\ge 25$', textEn: '$x_{21}+x_{22}+x_{23}+x_{24} \\ge 25$' },
      { id: 'D', textAr: '$x_{13}+x_{23}+x_{33} \\le 20$', textEn: '$x_{13}+x_{23}+x_{33} \\le 20$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في الصيغة القياسية العامة: قيود العرض لا تتجاوز المتاح ($\\le a_i$)، وقيود الطلب تلبي الاحتياج على الأقل ($\\ge b_j$). وعند التوازن تتحقق المساواة.',
    ],
    stepsEn: [
      'Standard general TP inequalities use $\\le a_i$ for supplies and $\\ge b_j$ for demands (turning into $=$ when balanced).',
    ],
    tags: ['lp-constraints'],
  },
  {
    id: 'ch5-436-1-t2-u',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q2-3',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في جدول النقل $3\\times 4$ بتكاليف $[1,2,1,3; 2,1,3,4; 2,3,4,5]$ وخلايا مملوءة $(1,1),(1,3),(2,2),(2,3),(3,3),(3,4)$، ما قيم $(u_1,u_2,u_3)$ مع $u_1=0$؟',
    promptEn:
      'With costs $[1,2,1,3; 2,1,3,4; 2,3,4,5]$, occupied cells $(1,1),(1,3),(2,2),(2,3),(3,3),(3,4)$, and $u_1=0$, find $(u_1,u_2,u_3)$:',
    options: [
      { id: 'A', textAr: '$(0, 2, 3)$', textEn: '$(0, 2, 3)$' },
      { id: 'B', textAr: '$(0, -2, 3)$', textEn: '$(0, -2, 3)$' },
      { id: 'C', textAr: '$(0, -1, 1)$', textEn: '$(0, -1, 1)$' },
      { id: 'D', textAr: '$(0, 1, 1)$', textEn: '$(0, 1, 1)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$u_1=0 \\implies v_1=1, v_3=1$. من $(2,3)$: $u_2 = 3 - 1 = 2$. من $(3,3)$: $u_3 = 4 - 1 = 3$.',
    ],
    stepsEn: [
      '$u_1=0 \\implies v_1=1, v_3=1 \\implies u_2=3-1=2$ and $u_3=4-1=3$.',
    ],
    tags: ['modi', 'uv-multipliers'],
  },
  {
    id: 'ch5-436-1-t3-u-v',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q9-10',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمصفوفة $[6,2,5,0; 4,7,2,4; 3,8,3,1]$ وخلايا مملوءة $(1,2),(2,1),(2,2),(2,3),(3,3),(3,4)$ مع $u_1=0$، ما قيم $(u_1, u_2, u_3)$ و $(v_1, v_2, v_3, v_4)$؟',
    promptEn:
      'For costs $[6,2,5,0; 4,7,2,4; 3,8,3,1]$ and basic cells $(1,2),(2,1),(2,2),(2,3),(3,3),(3,4)$, setting $u_1=0$ yields:',
    options: [
      { id: 'A', textAr: '$u=(0,5,6),\\; v=(-1,2,-3,-5)$', textEn: '$u=(0,5,6),\\; v=(-1,2,-3,-5)$' },
      { id: 'B', textAr: '$u=(0,-5,-6),\\; v=(-1,-2,-3,-5)$', textEn: '$u=(0,-5,-6),\\; v=(-1,-2,-3,-5)$' },
      { id: 'C', textAr: '$u=(0,5,6),\\; v=(1,2,3,5)$', textEn: '$u=(0,5,6),\\; v=(1,2,3,5)$' },
      { id: 'D', textAr: '$u=(0,5,4),\\; v=(-1,2,-3,-3)$', textEn: '$u=(0,5,4),\\; v=(-1,2,-3,-3)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$u_1=0 \\implies v_2=2$. من $(2,2)$: $u_2=7-2=5 \\implies v_1=4-5=-1,\\; v_3=2-5=-3$.',
      'من $(3,3)$: $u_3=3-(-3)=6 \\implies v_4=1-6=-5$.',
    ],
    stepsEn: [
      '$u_1=0 \\implies v_2=2 \\implies u_2=5 \\implies v_1=-1, v_3=-3 \\implies u_3=6 \\implies v_4=-5$.',
    ],
    tags: ['modi', 'uv-multipliers'],
  },
  {
    id: 'ch5-436-1-t3-alloc',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q14-17',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'بعد إجراء دورة التحوير على جدول $1436\\text{-}1$ الثالث (حيث كانت $x_{21}=10, x_{22}=5, x_{23}=10, x_{33}=5, x_{34}=20$ ودخلت $x_{31}$ بـ $\\theta=5$)، ما قيم الصف الثاني $(x_{21}, x_{22}, x_{23})$ الجديدة؟',
    promptEn:
      'After pivoting from $x_{31}$ ($\\theta=5$) along $(3,1)^+\\to(3,3)^-[5]\\to(2,3)^+[10]\\to(2,1)^-[10]$, what are the updated Row-2 values $(x_{21}, x_{22}, x_{23})$?',
    options: [
      { id: 'A', textAr: '$(5, 5, 15)$', textEn: '$(5, 5, 15)$' },
      { id: 'B', textAr: '$(10, 5, 10)$', textEn: '$(10, 5, 10)$' },
      { id: 'C', textAr: '$(5, 10, 10)$', textEn: '$(5, 10, 10)$' },
      { id: 'D', textAr: '$(0, 5, 20)$', textEn: '$(0, 5, 20)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تنقص الخلية $(2,1)$ بمقدار $5$: $10 - 5 = 5$، وتزيد $(2,3)$ بمقدار $5$: $10 + 5 = 15$، وتبقى $(2,2) = 5$.',
    ],
    stepsEn: [
      '$x_{21}: 10 - 5 = 5$, $x_{22}: 5$ unchanged, $x_{23}: 10 + 5 = 15$.',
    ],
    tags: ['modi', 'loop'],
  },
  {
    id: 'ch5-451-q11-12',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 451 Q11-12',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة النقل المتلاشية من Mid2 451 بعد إكمال حلقة التحوير $(3,1)^+\\to(3,3)^-[50]\\to(4,3)^+[0]\\to(4,1)^-[20]$ ($\\theta=20$)، ما القيمتان الجديدتان للمتغيرين $x_{21}$ و $x_{33}$؟',
    promptEn:
      'After executing the loop $(3,1)^+\\to(3,3)^-[50]\\to(4,3)^+[0]\\to(4,1)^-[20]$ ($\\theta=20$) in Mid2 451, what are $x_{21}$ and $x_{33}$?',
    options: [
      { id: 'A', textAr: '$x_{21}=120,\\; x_{33}=30$', textEn: '$x_{21}=120,\\; x_{33}=30$' },
      { id: 'B', textAr: '$x_{21}=0,\\; x_{33}=50$', textEn: '$x_{21}=0,\\; x_{33}=50$' },
      { id: 'C', textAr: '$x_{21}=100,\\; x_{33}=30$', textEn: '$x_{21}=100,\\; x_{33}=30$' },
      { id: 'D', textAr: '$x_{21}=120,\\; x_{33}=90$', textEn: '$x_{21}=120,\\; x_{33}=90$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الخلية $x_{21}=120$ خارج الحلقة فتبقى $120$، بينما تنقص $x_{33}$ بمقدار $\\theta=20$ لتصبح $50 - 20 = 30$.',
    ],
    stepsEn: [
      '$x_{21}=120$ lies outside the loop (stays $120$); $x_{33}$ is $(-)$ so $50 - 20 = 30$.',
    ],
    tags: ['modi', 'degeneracy'],
  },
  {
    id: 'ch5-lp-obj-vars-count',
    chapterId: 'ch5',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.5 Concept',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'كم عدد متغيرات القرار $x_{ij}$ وعدد قيود العرض والطلب (قبل شرط عدم السلبية) في مسألة نقل تضم $3$ مصانع و $4$ مستودعات؟',
    promptEn:
      'How many decision variables $x_{ij}$ and supply/demand constraints (excluding non-negativity) appear in a $3 \\times 4$ transportation LP?',
    options: [
      { id: 'A', textAr: '$12$ متغيراً و $7$ قيود', textEn: '$12$ variables and $7$ constraints' },
      { id: 'B', textAr: '$7$ متغيرات و $12$ قيداً', textEn: '$7$ variables and $12$ constraints' },
      { id: 'C', textAr: '$12$ متغيراً و $6$ قيود', textEn: '$12$ variables and $6$ constraints' },
      { id: 'D', textAr: '$9$ متغيرات و $6$ قيود', textEn: '$9$ variables and $6$ constraints' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'عدد المسارات (المتغيرات) $= m \\times n = 3 \\times 4 = 12$.',
      'عدد قيود العرض ($3$) + قيود الطلب ($4$) $= m + n = 7$ قيود.',
    ],
    stepsEn: [
      'Number of decision variables $= m \\times n = 12$; number of supply + demand constraints $= m + n = 7$.',
    ],
    tags: ['lp-formulation'],
  },
  {
    id: 'ch5-442-t1-supply-cond',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 442 Q31',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة النقل 442 (مصادر بـ $40, 45, 45$ ووجهات بـ $35, 45, 25, 25$)، ما الشرط الكلي لتوازن الجدول؟',
    promptEn:
      'In Final 442 (supplies $40, 45, 45$ and demands $35, 45, 25, 25$), what is the balanced total flow $\\sum a_i = \\sum b_j$?',
    options: [
      { id: 'A', textAr: '$130 = 130$ (متوازنة)', textEn: '$130 = 130$ (Balanced)' },
      { id: 'B', textAr: '$120 \\neq 130$ (عجز عرض $10$)', textEn: '$120 \\neq 130$ (Shortage $10$)' },
      { id: 'C', textAr: '$140 \\neq 130$ (فائض عرض $10$)', textEn: '$140 \\neq 130$ (Surplus $10$)' },
      { id: 'D', textAr: '$125 = 125$', textEn: '$125 = 125$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'مجموع العرض $= 40+45+45=130$. ومجموع الطلب $= 35+45+25+25=130$. إذن متوازنة!',
    ],
    stepsEn: [
      'Total supply $= 40+45+45 = 130$ equals total demand $= 35+45+25+25 = 130$.',
    ],
    tags: ['balance'],
  },
  {
    id: 'ch5-infinity-avoid-route',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Transportation Infinity PDF',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند استخدام طريقة الركن الشمالي الغربي في جدول يحتوي مساراً محظوراً ($c_{ij} = \\infty$) وواجهتنا خلية محظورة كأول خلية متاحة، ماذا نفعل في مسألة نقل صحيحة؟',
    promptEn:
      'If a cell has prohibited cost $c_{ij} = \\infty$, what must its final optimal flow $x_{ij}^*$ equal whenever feasible routes exist?',
    options: [
      { id: 'A', textAr: '$x_{ij}^* = 0$ دائماً، ولا يدخل ضمن المسارات النشطة في الحل الأمثل', textEn: '$x_{ij}^* = 0$ always (must carry zero flow)' },
      { id: 'B', textAr: 'يأخذ أصغر شحنة موجبة ممكنة', textEn: 'Receives smallest positive shipment' },
      { id: 'C', textAr: 'يعادل نصف العرض', textEn: 'Half of supply' },
      { id: 'D', textAr: 'يتطلب تعظيم التكلفة', textEn: 'Requires maximizing cost' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أي تخصيص موجب على مسار تكلفته $\\infty$ يجعل $Z = \\infty$، لذا يجب استبداله وإبقاؤه عند $0$ في الحل الأمثل.',
    ],
    stepsEn: [
      'Any positive flow on an $\\infty$-cost route forces infinite total cost, so optimal allocations must keep $x_{ij}^*=0$.',
    ],
    tags: ['prohibited-route'],
  },
  {
    id: 'ch5-437-2-t3-u-v',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q9-10',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لمصفوفة $1437\\text{-}2$ الثالثة ($[1,2,1,2; 2,3,4,1; 3,2,2,5]$ وخلايا مملوءة $(1,1),(1,3),(2,2),(2,4),(3,2),(3,3)$) مع $u_1=0$، ما قيم $(u_1,u_2,u_3)$ و $(v_1,v_2,v_3,v_4)$؟',
    promptEn:
      'For costs $[1,2,1,2; 2,3,4,1; 3,2,2,5]$ and occupied cells $(1,1),(1,3),(2,2),(2,4),(3,2),(3,3)$, setting $u_1=0$ gives:',
    options: [
      { id: 'A', textAr: '$u=(0,2,1),\\; v=(1,1,1,-1)$', textEn: '$u=(0,2,1),\\; v=(1,1,1,-1)$' },
      { id: 'B', textAr: '$u=(0,-2,-1),\\; v=(1,1,1,1)$', textEn: '$u=(0,-2,-1),\\; v=(1,1,1,1)$' },
      { id: 'C', textAr: '$u=(0,2,3),\\; v=(1,2,1,-1)$', textEn: '$u=(0,2,3),\\; v=(1,2,1,-1)$' },
      { id: 'D', textAr: '$u=(0,2,-1),\\; v=(1,2,1,2)$', textEn: '$u=(0,2,-1),\\; v=(1,2,1,2)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$u_1=0 \\implies v_1=1, v_3=1$. من $(3,3)$: $u_3=2-1=1 \\implies v_2=2-1=1$.',
      'من $(2,2)$: $u_2=3-1=2 \\implies v_4=1-2=-1$.',
    ],
    stepsEn: [
      '$u_1=0 \\implies v_1=1, v_3=1 \\implies u_3=1 \\implies v_2=1 \\implies u_2=2 \\implies v_4=-1$.',
    ],
    tags: ['modi', 'uv-multipliers'],
  },
  {
    id: 'ch5-438-1-t2-optimal',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1438-1 Q6-8',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في الجدول الثاني من اختبار $1438\\text{-}1$ ($u=(0,-1,1),\\; v=(2,3,2,3)$، صف2 $[4,2,5,2]$)، ما قيمة $\\delta_{23}$ وما نوع الحل الناتج بعد تحوير $x_{32}$ بتكلفة $225$؟',
    promptEn:
      'In Final 1438-1 T2 with $u=(0,-1,1), v=(2,3,2,3)$, compute $\\delta_{23}$ and state whether the updated table ($Z=225$) is optimal:',
    options: [
      { id: 'A', textAr: '$\\delta_{23}=-4$، الحل بعد التحوير يصبح أمثل ($Z=225$)', textEn: '$\\delta_{23}=-4$, updated BFS ($Z=225$) is Optimal' },
      { id: 'B', textAr: '$\\delta_{23}=+4$، الحل بعد التحوير غير أمثل', textEn: '$\\delta_{23}=+4$, updated BFS is non-optimal' },
      { id: 'C', textAr: '$\\delta_{23}=-2$، يحتاج دورة إضافية', textEn: '$\\delta_{23}=-2$, needs another iteration' },
      { id: 'D', textAr: '$\\delta_{23}=0$، غير ممكن', textEn: '$\\delta_{23}=0$, infeasible' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$\\delta_{23} = u_2 + v_3 - c_{23} = -1 + 2 - 5 = -4$.',
      'بعد إدخال $x_{32}$ بتكلفة $225$ تصبح جميع $\\delta_{ij} \\le 0$ فيصبح الحل أمثل.',
    ],
    stepsEn: [
      '$\\delta_{23} = -1 + 2 - 5 = -4$. After pivoting $x_{32}$ to $Z=225$, all remaining $\\delta_{ij}\\le 0$ (optimal).',
    ],
    tags: ['modi', 'deltas'],
  },
  {
    id: 'ch5-or100-461-opt-alt',
    chapterId: 'ch5',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Q27-28',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عندما يكون كل $\\delta_{ij} \\le 0$ في مسألة نقل لتصغير التكلفة وتكون هناك خلية فارغة واحدة على الأقل لها $\\delta_{ij} = 0$، فماذا يدل ذلك؟',
    promptEn:
      'If all empty cells satisfy $\\delta_{ij} \\le 0$ in a minimization TP, and at least one empty cell has $\\delta_{ij} = 0$, what does this indicate?',
    options: [
      { id: 'A', textAr: 'الحل أمثل وتوجد حلول مثلى بديلة (متعددة) بنفس التكلفة', textEn: 'Optimal, with alternative (multiple) optimal solutions of equal cost' },
      { id: 'B', textAr: 'الحل غير أمثل ويجب مواصلة التكرار لخفض $Z$', textEn: 'Non-optimal, must iterate to lower $Z$' },
      { id: 'C', textAr: 'المسألة غير محدودة (Unbounded)', textEn: 'Unbounded problem' },
      { id: 'D', textAr: 'المسألة غير متوازنة', textEn: 'Unbalanced problem' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تحقق $\\delta_{ij} \\le 0$ يضمن الأمثلية؛ ووجود خلية فارغة بـ $\\delta_{ij}=0$ يعني إمكانية إدخالها في حلقة مع تغيّر التكلفة بمقدار $0 \\implies$ حل أمثل متعدد.',
    ],
    stepsEn: [
      '$\\delta_{ij} \\le 0$ confirms optimality, while an empty cell with $\\delta_{ij} = 0$ enters with $0$ cost change $\\implies$ alternative optima.',
    ],
    tags: ['modi', 'multiple-optima'],
  },
  {
    id: 'ch5-modi-loop-turns',
    chapterId: 'ch5',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.5 Loop Rules',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'في قاعدة بناء حلقة التحوير المغلقة (Closed Loop) عند استخدام MODI، أي العبارات التالية صحيحة؟',
    promptEn:
      'Which rule MUST hold for every valid MODI closed loop starting at the entering empty cell?',
    options: [
      { id: 'A', textAr: 'تتغير الاتجاهات 90° أفقياً وعمودياً عند خلايا أساسية مملوءة فقط بإشارات متناوبة $+,-,+,-$', textEn: 'Turns strictly 90° orthogonally on occupied cells only, alternating $+,-,+,-$' },
      { id: 'B', textAr: 'يسمح بالتحرك قطرياً عبر الجدول', textEn: 'Diagonal moves are permitted' },
      { id: 'C', textAr: 'تبدأ الحلقة بإشارة $(-)$ عند الخلية الداخلة', textEn: 'Entering cell gets $(-)$ sign' },
      { id: 'D', textAr: 'يمكن الانعطاف عند أي خلية فارغة أخرى', textEn: 'Turns can occur on other empty cells' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الخلية الداخلة تأخذ $(+)$، وزوايا الانعطاف الأخرى يجب أن تكون خلايا أساسية مملوءة فقط مع تناوب الإشارات أفقياً وعمودياً.',
    ],
    stepsEn: [
      'The loop starts with $(+)$ at the entering cell and only turns at occupied basic cells horizontally/vertically, alternating $+$ and $-$.',
    ],
    tags: ['modi', 'loop-rules'],
  },
];
