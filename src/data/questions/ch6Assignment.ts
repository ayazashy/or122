import type { McqQuestion } from '../../types';

/**
 * Chapter 6: Assignment Model & Hungarian Method (Block 3 — Final Exam Priority)
 * 30 Python-verified MCQs across 3x3, 4x4, 5x5, 6x6, unbalanced, and h-step exams.
 */
export const CH6_ASSIGNMENT_QUESTIONS: McqQuestion[] = [
  // ---- Group 1: Repeated 3x3 Cost Matrix (Mid2 432 Q6 / Final 1444) ----
  {
    id: 'ch6-432-3x3-assign',
    chapterId: 'ch6',
    groupId: 'grp-432-3x3',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q6 / Final 1444',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'مصفوفة تكاليف لتخصيص 3 عمال على 3 وظائف (تكررت في اختبارات سابقة):',
    stemEn: 'Repeated 3x3 cost-minimization assignment matrix (Mid2 432 Q6 / Final 1444):',
    visual: {
      kind: 'assignment',
      rowLabels: ['Worker 1', 'Worker 2', 'Worker 3'],
      colLabels: ['Job 1', 'Job 2', 'Job 3'],
      matrix: [
        [8, 7, 10],
        [7, 11, 6],
        [10, 13, 5],
      ],
    },
    promptAr: 'ما التخصيص الأمثل وما أقل تكلفة كلية بالطريقة الهنغارية؟',
    promptEn: 'Using the Hungarian Method, find the optimal assignment and minimum total cost:',
    options: [
      { id: 'A', textAr: '$W_1\\to J_2,\\; W_2\\to J_1,\\; W_3\\to J_3$؛ التكلفة $= 19$', textEn: '$W_1\\to J_2,\\; W_2\\to J_1,\\; W_3\\to J_3$; Cost $= 19$' },
      { id: 'B', textAr: '$W_1\\to J_1,\\; W_2\\to J_3,\\; W_3\\to J_2$؛ التكلفة $= 27$', textEn: '$W_1\\to J_1,\\; W_2\\to J_3,\\; W_3\\to J_2$; Cost $= 27$' },
      { id: 'C', textAr: '$W_1\\to J_2,\\; W_2\\to J_3,\\; W_3\\to J_1$؛ التكلفة $= 23$', textEn: '$W_1\\to J_2,\\; W_2\\to J_3,\\; W_3\\to J_1$; Cost $= 23$' },
      { id: 'D', textAr: '$W_1\\to J_1,\\; W_2\\to J_2,\\; W_3\\to J_3$؛ التكلفة $= 24$', textEn: '$W_1\\to J_1,\\; W_2\\to J_2,\\; W_3\\to J_3$; Cost $= 24$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'طرح أصغر صف ($7,6,5$) ثم أصغر عمود ($1,0,0$) يعطي $[0,0,3; 0,5,0; 4,8,0]$.',
      'تغطي $3$ خطوط الأصفار: $W_3\\to J_3\\;(5)$، $W_2\\to J_1\\;(7)$، $W_1\\to J_2\\;(7) \\implies$ التكلفة $= 7+7+5 = 19$.',
    ],
    stepsEn: [
      'Row & col reductions yield $[0,0,3; 0,5,0; 4,8,0]$. Assigning unique zeros gives $W_3\\to J_3\\;(5), W_2\\to J_1\\;(7), W_1\\to J_2\\;(7)$ for total cost $19$.',
    ],
    tags: ['hungarian', 'high-repeat'],
  },
  // ---- Group 2: Repeated 6x6 Profit Matrix (Mid2 432 Q7 / Final 442 Q26-30 / Final 1444) ----
  {
    id: 'ch6-442-6x6-profit',
    chapterId: 'ch6',
    groupId: 'grp-442-6x6',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 / Final 442 / Final 1444',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'مصفوفة الأرباح ($6\\times 6$) لتخصيص 6 عمال على 6 شوارع تكررت نصياً في 3 اختبارات سابقة:',
    stemEn: 'Exact 6x6 profit-maximization matrix appearing across Mid2 432, Final 442, and Final 1444:',
    visual: {
      kind: 'assignment',
      isMaximization: true,
      rowLabels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
      colLabels: ['Ave 1', 'Ave 2', 'Ave 3', 'Ave 4', 'Ave 5', 'Ave 6'],
      matrix: [
        [17, 16, 22, 18, 19, 25],
        [20, 25, 18, 16, 22, 29],
        [25, 25, 14, 16, 18, 14],
        [16, 18, 12, 28, 20, 16],
        [25, 24, 18, 22, 18, 24],
        [23, 26, 19, 21, 30, 19],
      ],
    },
    promptAr: 'ما أقصى إجمالي ربح (Max Profit) وما التخصيص الصحيح للعمال $W_1, W_4, W_6$؟',
    promptEn: 'What is the maximum total profit and the optimal assignments for $W_1, W_4, W_6$?',
    options: [
      { id: 'A', textAr: 'الربح $= 159$؛ $W_1\\to 3,\\; W_4\\to 4,\\; W_6\\to 5$', textEn: 'Profit $= 159$; $W_1\\to 3,\\; W_4\\to 4,\\; W_6\\to 5$' },
      { id: 'B', textAr: 'الربح $= 167$؛ $W_1\\to 6,\\; W_4\\to 4,\\; W_6\\to 5$', textEn: 'Profit $= 167$; $W_1\\to 6,\\; W_4\\to 4,\\; W_6\\to 5$' },
      { id: 'C', textAr: 'الربح $= 139$؛ $W_1\\to 2,\\; W_4\\to 3,\\; W_6\\to 5$', textEn: 'Profit $= 139$; $W_1\\to 2,\\; W_4\\to 3,\\; W_6\\to 5$' },
      { id: 'D', textAr: 'الربح $= 201$؛ $W_1\\to 3,\\; W_4\\to 1,\\; W_6\\to 2$', textEn: 'Profit $= 201$; $W_1\\to 3,\\; W_4\\to 1,\\; W_6\\to 2$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'نطرح كل عنصر من أكبر قيمة في المصفوفة $M=30$، ثم نطبق الهنغارية.',
      'التخصيص الأمثل: $W_1\\to 3\\;(22)$, $W_2\\to 6\\;(29)$, $W_3\\to 2\\;(25)$, $W_4\\to 4\\;(28)$, $W_5\\to 1\\;(25)$, $W_6\\to 5\\;(30)$.',
      'الربح الكلي $= 22+29+25+28+25+30 = 159$.',
    ],
    stepsEn: [
      'Transform via $30 - p_{ij}$ and apply Hungarian Method.',
      'Optimal assignments: $W_1\\to 3\\;(22), W_2\\to 6\\;(29), W_3\\to 2\\;(25), W_4\\to 4\\;(28), W_5\\to 1\\;(25), W_6\\to 5\\;(30) \\implies 159$.',
    ],
    tags: ['maximization', 'high-repeat'],
  },
  // ---- Group 3: Final 1437-1 Q15-17 (h-step Stop) ----
  {
    id: 'ch6-1437-1-h-stop',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q15-17',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['R1', 'R2', 'R3', 'R4', 'R5'],
      colLabels: ['C1', 'C2', 'C3', 'C4', 'C5'],
      matrix: [
        [0, 30, 20, 60, 20],
        [30, 0, 0, 20, 35],
        [30, 20, 20, 0, 15],
        [15, 35, 25, 0, 0],
        [20, 10, 20, 0, 45],
      ],
      coveredRows: [0, 1],
      coveredCols: [3, 4],
      hValue: 10,
    },
    promptAr:
      'بعد التعديل بقيمة $h=10$ على الجدول أعلاه، ما قيم الخليتين $(1,4)$ و $(5,2)$ وهل تتوقف الخوارزمية؟',
    promptEn:
      'After applying $h=10$ to the table above, find cells $(1,4)$ and $(5,2)$ and whether the Hungarian algorithm stops:',
    options: [
      { id: 'A', textAr: '$(1,4)=50,\\; (5,2)=0$، $4$ خطوط (نكمل)', textEn: '$(1,4)=50,\\; (5,2)=0$, $4$ lines (Continue)' },
      { id: 'B', textAr: '$(1,4)=60,\\; (5,2)=0$، $4$ خطوط (نكمل)', textEn: '$(1,4)=60,\\; (5,2)=0$, $4$ lines (Continue)' },
      { id: 'C', textAr: '$(1,4)=70,\\; (5,2)=0$، $5$ خطوط (نتوقف — حل أمثل)', textEn: '$(1,4)=70,\\; (5,2)=0$, $5$ lines (Stop — Optimal)' },
      { id: 'D', textAr: '$(1,4)=70,\\; (5,2)=20$، $3$ خطوط', textEn: '$(1,4)=70,\\; (5,2)=20$, $3$ lines' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      'أصغر غير مغطى $h=10$؛ نطرحه من غير المغطاة: $(5,2)=10-10=0$.',
      'نضيف $h=10$ للتقاطعات: $(1,4)=60+10=70$. في المصفوفة الجديدة يلزم $5$ خطوط لتغطية الأصفار $= n$ فنتوقف!',
    ],
    stepsEn: [
      '$h=10$: $(5,2) \\to 10-10=0$ and intersection $(1,4) \\to 60+10=70$. Covering lines reach $5=n$, so stop!',
    ],
    tags: ['hungarian', 'h-step'],
  },
  // ---- Group 4: Final 1437-2 Q15-17 (h-step Continue!) ----
  {
    id: 'ch6-1437-2-h-continue',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q15-17',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['R1', 'R2', 'R3', 'R4', 'R5'],
      colLabels: ['C1', 'C2', 'C3', 'C4', 'C5'],
      matrix: [
        [0, 0, 25, 20, 15],
        [5, 0, 0, 5, 15],
        [5, 0, 10, 15, 10],
        [0, 20, 10, 15, 35],
        [0, 20, 5, 10, 0],
      ],
      coveredRows: [1],
      coveredCols: [0, 1, 4],
      hValue: 5,
    },
    promptAr:
      'بعد إيجاد $h=5$ وتحديث المصفوفة أعلاه، كم يصبح أقل عدد خطوط لتغطية الأصفار وما القرار الصحيح؟',
    promptEn:
      'After updating this table with $h=5$ (Row 2, Cols 1, 2, 5 covered), how many lines cover all zeros and do we stop?',
    options: [
      { id: 'A', textAr: '$4$ خطوط، لا نتوقف بل نكمل الخوارزمية', textEn: '$4$ lines; Do not stop, continue algorithm' },
      { id: 'B', textAr: '$5$ خطوط، نتوقف ولدينا حل أمثل وحيد', textEn: '$5$ lines; Stop, unique optimum' },
      { id: 'C', textAr: '$5$ خطوط، لدينا أكثر من حل أمثل', textEn: '$5$ lines; Multiple optima' },
      { id: 'D', textAr: '$3$ خطوط، لا نتوقف', textEn: '$3$ lines; Continue' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$h=5$: تصبح $(2,2)=5$، $(2,5)=15+5=20$، بينما تنقص $(3,3)=5, (3,4)=10, (4,3)=5, (4,4)=10, (5,3)=0, (5,4)=5$.',
      'لا يزال يمكن تغطية جميع الأصفار بـ $4$ خطوط فقط (صف 1، صف 2، عمود 1، عمود 5) أي $4 < 5 \\implies$ نكمل!',
    ],
    stepsEn: [
      'After $h=5$, zeros can still be covered by $4$ lines (R1, R2, C1, C5) $< 5$, so we must continue.',
    ],
    trapAr: 'انتبه: ليس دائماً بعد خطوة $h$ واحدة تتوقف الخوارزمية — تحقق دائماً من عدد الخطوط مقارنة بـ $n=5$!',
    trapEn: 'One $h$-step does not guarantee completion: check if min covering lines $= n$.',
    tags: ['hungarian', 'h-step'],
  },
  // ---- Group 5: Final 1436-1 Q20-25 (5x5 Optimal & h-step) ----
  {
    id: 'ch6-1436-1-opt-5x5',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q23-25',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4', 'W5'],
      colLabels: ['T1', 'T2', 'T3', 'T4', 'T5'],
      matrix: [
        [5, 3, 4, 7, 6],
        [8, 5, 9, 9, 8],
        [3, 2, 5, 2, 5],
        [5, 3, 4, 8, 5],
        [6, 7, 9, 8, 7],
      ],
      assignedCells: [
        [0, 2],
        [1, 1],
        [2, 3],
        [3, 4],
        [4, 0],
      ],
    },
    promptAr:
      'من مصفوفة التخصيص $5 \\times 5$ أعلاه، ما المهمة المخصصة للموظف الأول ($W_1$) والموظف الرابع ($W_4$) وما أقل تكلفة كلية؟',
    promptEn:
      'For the 5x5 cost matrix above, which tasks are assigned to $W_1$ and $W_4$, and what is the minimum total cost?',
    options: [
      { id: 'A', textAr: '$W_1\\to T_3,\\; W_4\\to T_5$؛ التكلفة $= 22$', textEn: '$W_1\\to T_3,\\; W_4\\to T_5$; Cost $= 22$' },
      { id: 'B', textAr: '$W_1\\to T_2,\\; W_4\\to T_3$؛ التكلفة $= 21$', textEn: '$W_1\\to T_2,\\; W_4\\to T_3$; Cost $= 21$' },
      { id: 'C', textAr: '$W_1\\to T_3,\\; W_4\\to T_2$؛ التكلفة $= 23$', textEn: '$W_1\\to T_3,\\; W_4\\to T_2$; Cost $= 23$' },
      { id: 'D', textAr: '$W_1\\to T_5,\\; W_4\\to T_1$؛ التكلفة $= 24$', textEn: '$W_1\\to T_5,\\; W_4\\to T_1$; Cost $= 24$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التخصيص الأمثل من الجدول النهائي: $W_1\\to T_3\\;(4)$، $W_2\\to T_2\\;(5)$، $W_3\\to T_4\\;(2)$، $W_4\\to T_5\\;(5)$، $W_5\\to T_1\\;(6)$.',
      'التكلفة الكلية $= 4 + 5 + 2 + 5 + 6 = 22$.',
    ],
    stepsEn: [
      'Optimal assignments: $W_1\\to T_3\\;(4), W_2\\to T_2\\;(5), W_3\\to T_4\\;(2), W_4\\to T_5\\;(5), W_5\\to T_1\\;(6)$. Total $= 22$.',
    ],
    tags: ['hungarian', '5x5'],
  },
  // ---- Group 6: Final 1437-1 5x5 (Cost = 80) & 4x4 (Cost = 44) ----
  {
    id: 'ch6-1437-1-5x5',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q18-20',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4', 'W5'],
      colLabels: ['T1', 'T2', 'T3', 'T4', 'T5'],
      matrix: [
        [15, 20, 30, 20, 30],
        [40, 20, 40, 20, 30],
        [10, 20, 30, 15, 30],
        [30, 15, 10, 20, 40],
        [20, 40, 30, 20, 20],
      ],
      assignedCells: [
        [0, 1],
        [1, 3],
        [2, 0],
        [3, 2],
        [4, 4],
      ],
    },
    promptAr:
      'للمصفوفة أعلاه، ما التخصيص الصحيح للموظف الرابع ($W_4$) والخامس ($W_5$) وما تكلفة التخصيص الأمثل؟',
    promptEn:
      'For the 5x5 matrix above, find the assignments of $W_4$ and $W_5$ and the optimal minimum cost:',
    options: [
      { id: 'A', textAr: '$W_4\\to T_3,\\; W_5\\to T_5$؛ التكلفة $= 80$', textEn: '$W_4\\to T_3,\\; W_5\\to T_5$; Cost $= 80$' },
      { id: 'B', textAr: '$W_4\\to T_2,\\; W_5\\to T_4$؛ التكلفة $= 90$', textEn: '$W_4\\to T_2,\\; W_5\\to T_4$; Cost $= 90$' },
      { id: 'C', textAr: '$W_4\\to T_3,\\; W_5\\to T_4$؛ التكلفة $= 75$', textEn: '$W_4\\to T_3,\\; W_5\\to T_4$; Cost $= 75$' },
      { id: 'D', textAr: '$W_4\\to T_1,\\; W_5\\to T_5$؛ التكلفة $= 85$', textEn: '$W_4\\to T_1,\\; W_5\\to T_5$; Cost $= 85$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أحد التخصيصات المثلى: $W_1\\to T_2\\;(20),\\; W_2\\to T_4\\;(20),\\; W_3\\to T_1\\;(10),\\; W_4\\to T_3\\;(10),\\; W_5\\to T_5\\;(20)$.',
      'التكلفة الكلية $= 20 + 20 + 10 + 10 + 20 = 80$.',
    ],
    stepsEn: [
      'Optimal assignment: $W_1\\to T_2\\;(20), W_2\\to T_4\\;(20), W_3\\to T_1\\;(10), W_4\\to T_3\\;(10), W_5\\to T_5\\;(20)$, sum $= 80$.',
    ],
    tags: ['hungarian', '5x5'],
  },
  {
    id: 'ch6-1437-1-4x4',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q21-25',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['T1', 'T2', 'T3', 'T4'],
      matrix: [
        [12, 12, 10, 16],
        [13, 10, 9, 17],
        [15, 13, 8, 15],
        [14, 9, 11, 14],
      ],
      assignedCells: [
        [0, 0],
        [1, 1],
        [2, 2],
        [3, 3],
      ],
    },
    promptAr:
      'باستخدام الطريقة الهنغارية على الجدول $4 \\times 4$ أعلاه، ما المهمة المخصصة للموظف الأول ($W_1$) والموظف الثالث ($W_3$) وما أقل تكلفة؟',
    promptEn:
      'Using the Hungarian Method on the 4x4 matrix above, find $W_1$’s and $W_3$’s tasks and minimum total cost:',
    options: [
      { id: 'A', textAr: '$W_1\\to T_1,\\; W_3\\to T_3$؛ التكلفة $= 44$', textEn: '$W_1\\to T_1,\\; W_3\\to T_3$; Cost $= 44$' },
      { id: 'B', textAr: '$W_1\\to T_3,\\; W_3\\to T_1$؛ التكلفة $= 46$', textEn: '$W_1\\to T_3,\\; W_3\\to T_1$; Cost $= 46$' },
      { id: 'C', textAr: '$W_1\\to T_2,\\; W_3\\to T_3$؛ التكلفة $= 42$', textEn: '$W_1\\to T_2,\\; W_3\\to T_3$; Cost $= 42$' },
      { id: 'D', textAr: '$W_1\\to T_1,\\; W_3\\to T_4$؛ التكلفة $= 43$', textEn: '$W_1\\to T_1,\\; W_3\\to T_4$; Cost $= 43$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التخصيص على القطر الرئيسي: $W_1\\to T_1\\;(12),\\; W_2\\to T_2\\;(10),\\; W_3\\to T_3\\;(8),\\; W_4\\to T_4\\;(14)$.',
      'التكلفة الكلية $= 12 + 10 + 8 + 14 = 44$.',
    ],
    stepsEn: [
      'Hungarian solution gives the diagonal: $12 + 10 + 8 + 14 = 44$.',
    ],
    tags: ['hungarian', '4x4'],
  },
  // ---- Group 7: Final 1437-2 5x5 (Cost = 85) & 4x4 (Cost = 42) ----
  {
    id: 'ch6-1437-2-5x5',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q18-20',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4', 'W5'],
      colLabels: ['T1', 'T2', 'T3', 'T4', 'T5'],
      matrix: [
        [10, 30, 15, 20, 25],
        [30, 25, 20, 20, 25],
        [10, 20, 30, 15, 30],
        [30, 20, 20, 30, 40],
        [40, 40, 30, 25, 20],
      ],
      assignedCells: [
        [0, 0],
        [1, 2],
        [2, 3],
        [3, 1],
        [4, 4],
      ],
    },
    promptAr:
      'للمصفوفة أعلاه، ما التخصيص الأمثل للموظف الرابع ($W_4$) والخامس ($W_5$) وما التكلفة الكلية؟',
    promptEn:
      'For this 5x5 assignment matrix, find $W_4$’s and $W_5$’s optimal assignments and minimum total cost:',
    options: [
      { id: 'A', textAr: '$W_4\\to T_2,\\; W_5\\to T_5$؛ التكلفة $= 85$', textEn: '$W_4\\to T_2,\\; W_5\\to T_5$; Cost $= 85$' },
      { id: 'B', textAr: '$W_4\\to T_3,\\; W_5\\to T_5$؛ التكلفة $= 90$', textEn: '$W_4\\to T_3,\\; W_5\\to T_5$; Cost $= 90$' },
      { id: 'C', textAr: '$W_4\\to T_4,\\; W_5\\to T_3$؛ التكلفة $= 75$', textEn: '$W_4\\to T_4,\\; W_5\\to T_3$; Cost $= 75$' },
      { id: 'D', textAr: '$W_4\\to T_5,\\; W_5\\to T_1$؛ التكلفة $= 80$', textEn: '$W_4\\to T_5,\\; W_5\\to T_1$; Cost $= 80$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التخصيص الأمثل: $W_1\\to T_1\\;(10),\\; W_2\\to T_3\\;(20),\\; W_3\\to T_4\\;(15),\\; W_4\\to T_2\\;(20),\\; W_5\\to T_5\\;(20)$.',
      'التكلفة الكلية $= 10+20+15+20+20 = 85$.',
    ],
    stepsEn: [
      'Optimal assignment: $10 + 20 + 15 + 20 + 20 = 85$.',
    ],
    tags: ['hungarian', '5x5'],
  },
  {
    id: 'ch6-1437-2-4x4',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-2 Q23-25',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['T1', 'T2', 'T3', 'T4'],
      matrix: [
        [15, 10, 14, 11],
        [12, 9, 8, 13],
        [14, 11, 15, 11],
        [13, 17, 9, 12],
      ],
      assignedCells: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
      ],
    },
    promptAr: 'لجدول $4 \\times 4$ أعلاه، ما التخصيص الصحيح للموظف الأول ($W_1$) والثالث ($W_3$) وما أقل تكلفة؟',
    promptEn: 'For the 4x4 table above, find $W_1$’s and $W_3$’s tasks and the minimum total cost:',
    options: [
      { id: 'A', textAr: '$W_1\\to T_2,\\; W_3\\to T_4$؛ التكلفة $= 42$', textEn: '$W_1\\to T_2,\\; W_3\\to T_4$; Cost $= 42$' },
      { id: 'B', textAr: '$W_1\\to T_1,\\; W_3\\to T_3$؛ التكلفة $= 43$', textEn: '$W_1\\to T_1,\\; W_3\\to T_3$; Cost $= 43$' },
      { id: 'C', textAr: '$W_1\\to T_4,\\; W_3\\to T_2$؛ التكلفة $= 40$', textEn: '$W_1\\to T_4,\\; W_3\\to T_2$; Cost $= 40$' },
      { id: 'D', textAr: '$W_1\\to T_2,\\; W_3\\to T_1$؛ التكلفة $= 38$', textEn: '$W_1\\to T_2,\\; W_3\\to T_1$; Cost $= 38$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التخصيص الأمثل: $W_1\\to T_2\\;(10),\\; W_2\\to T_3\\;(8),\\; W_3\\to T_4\\;(11),\\; W_4\\to T_1\\;(13)$.',
      'التكلفة الكلية $= 10+8+11+13 = 42$.',
    ],
    stepsEn: [
      'Optimal assignment: $W_1\\to T_2\\;(10), W_2\\to T_3\\;(8), W_3\\to T_4\\;(11), W_4\\to T_1\\;(13) \\implies 42$.',
    ],
    tags: ['hungarian', '4x4'],
  },
  // ---- Group 8: Final 1438-1 4x4 (Cost = 39) ----
  {
    id: 'ch6-1438-1-4x4',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1438-1 Q23-25',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['T1', 'T2', 'T3', 'T4'],
      matrix: [
        [10, 9, 11, 10],
        [9, 12, 10, 13],
        [8, 11, 15, 14],
        [12, 15, 10, 12],
      ],
      assignedCells: [
        [0, 1],
        [1, 3],
        [2, 0],
        [3, 2],
      ],
    },
    promptAr: 'لجدول $4\\times 4$ من اختبار 1438-1 أعلاه، ما مهمة الموظف الثاني ($W_2$) والرابع ($W_4$) وما أقل تكلفة؟',
    promptEn: 'In Final 1438-1 (table above), find the optimal tasks for $W_2$ and $W_4$ and the minimum total cost:',
    options: [
      { id: 'A', textAr: '$W_2\\to T_4,\\; W_4\\to T_3$؛ التكلفة $= 40$', textEn: '$W_2\\to T_4,\\; W_4\\to T_3$; Cost $= 40$' },
      { id: 'B', textAr: '$W_2\\to T_3,\\; W_4\\to T_4$؛ التكلفة $= 39$', textEn: '$W_2\\to T_3,\\; W_4\\to T_4$; Cost $= 39$' },
      { id: 'C', textAr: '$W_2\\to T_1,\\; W_4\\to T_4$؛ التكلفة $= 41$', textEn: '$W_2\\to T_1,\\; W_4\\to T_4$; Cost $= 41$' },
      { id: 'D', textAr: '$W_2\\to T_2,\\; W_4\\to T_1$؛ التكلفة $= 38$', textEn: '$W_2\\to T_2,\\; W_4\\to T_1$; Cost $= 38$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'بالتحقق بالطريقة الهنغارية: $W_1\\to T_2\\;(9),\\; W_2\\to T_3\\;(10),\\; W_3\\to T_1\\;(8),\\; W_4\\to T_4\\;(12)$.',
      'أقل تكلفة $= 9 + 10 + 8 + 12 = 39$ (مطابق للمفتاح الرسمي A=39 في 1438-1!).',
    ],
    stepsEn: [
      'Hungarian optimal assignment: $W_1\\to T_2\\;(9), W_2\\to T_3\\;(10), W_3\\to T_1\\;(8), W_4\\to T_4\\;(12)$, giving minimum cost $= 39$.',
    ],
    tags: ['hungarian', '4x4'],
  },
  // ---- Group 9: Mid2 451 & Mid2 452 (4x4 Devices Cost=8 & 5x5 Cost=15) ----
  {
    id: 'ch6-451-devices-8',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 451 Q16-20 / Mid2 452 Q23',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['TV', 'PC', 'Laptop', 'Printer'],
      matrix: [
        [4, 2, 4, 2],
        [3, 5, 7, 4],
        [1, 3, 2, 5],
        [2, 9, 3, 1],
      ],
      assignedCells: [
        [0, 1],
        [1, 0],
        [2, 2],
        [3, 3],
      ],
    },
    promptAr:
      'للمصفوفة المتكررة أعلاه (أجهزة TV/PC/Laptop/Printer)، ما التخصيص الصحيح لكل عامل وما أقل تكلفة؟',
    promptEn:
      'For the repeated 4x4 electronics assignment table above, find the optimal matching and minimum cost:',
    options: [
      { id: 'A', textAr: '$W_1\\to\\text{PC},\\; W_2\\to\\text{TV},\\; W_3\\to\\text{Laptop},\\; W_4\\to\\text{Printer}$؛ التكلفة $= 8$', textEn: '$W_1\\to\\text{PC},\\; W_2\\to\\text{TV},\\; W_3\\to\\text{Laptop},\\; W_4\\to\\text{Printer}$; Cost $= 8$' },
      { id: 'B', textAr: '$W_1\\to\\text{Printer},\\; W_2\\to\\text{TV},\\; W_3\\to\\text{Laptop},\\; W_4\\to\\text{PC}$؛ التكلفة $= 15$', textEn: '$W_1\\to\\text{Printer},\\; W_2\\to\\text{TV},\\; W_3\\to\\text{Laptop},\\; W_4\\to\\text{PC}$; Cost $= 15$' },
      { id: 'C', textAr: '$W_1\\to\\text{TV},\\; W_2\\to\\text{PC},\\; W_3\\to\\text{Printer},\\; W_4\\to\\text{Laptop}$؛ التكلفة $= 11$', textEn: '$W_1\\to\\text{TV},\\; W_2\\to\\text{PC},\\; W_3\\to\\text{Printer},\\; W_4\\to\\text{Laptop}$; Cost $= 11$' },
      { id: 'D', textAr: '$W_1\\to\\text{PC},\\; W_2\\to\\text{Printer},\\; W_3\\to\\text{TV},\\; W_4\\to\\text{Laptop}$؛ التكلفة $= 13$', textEn: '$W_1\\to\\text{PC},\\; W_2\\to\\text{Printer},\\; W_3\\to\\text{TV},\\; W_4\\to\\text{Laptop}$; Cost $= 13$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تُختار أدنى قيمة في كل عمود/صف بشكل مستقل تقريبًا: $W_1\\to\\text{PC}(2)$, $W_2\\to\\text{TV}(3)$, $W_3\\to\\text{Laptop}(2)$, $W_4\\to\\text{Printer}(1)$.',
      'المجموع $= 2 + 3 + 2 + 1 = 8$.',
    ],
    stepsEn: [
      'Hungarian Method yields $W_1\\to\\text{PC}(2), W_2\\to\\text{TV}(3), W_3\\to\\text{Laptop}(2), W_4\\to\\text{Printer}(1) = 8$.',
    ],
    tags: ['hungarian', 'high-repeat'],
  },
  {
    id: 'ch6-452-5x5-min15',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 452 Q15-20',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4', 'W5'],
      colLabels: ['A', 'B', 'C', 'D', 'E'],
      matrix: [
        [3, 5, 4, 3, 2],
        [4, 3, 5, 3, 6],
        [6, 2, 3, 6, 3],
        [4, 6, 7, 8, 5],
        [4, 5, 8, 3, 3],
      ],
      assignedCells: [
        [0, 4],
        [1, 1],
        [2, 2],
        [3, 0],
        [4, 3],
      ],
    },
    promptAr:
      'للمصفوفة $5\\times 5$ أعلاه من اختبار 452، ما المهمة المخصصة لكل من $W_1, W_2, W_3$ وما أقل زمن كلي ممكن؟',
    promptEn:
      'For the 5x5 time-minimization matrix above (Mid2 452), find tasks for $W_1, W_2, W_3$ and the minimum total time:',
    options: [
      { id: 'A', textAr: '$W_1\\to E,\\; W_2\\to B,\\; W_3\\to C$؛ الزمن الكلي $= 15$', textEn: '$W_1\\to E,\\; W_2\\to B,\\; W_3\\to C$; Total $= 15$' },
      { id: 'B', textAr: '$W_1\\to E,\\; W_2\\to D,\\; W_3\\to B$؛ الزمن الكلي $= 16$', textEn: '$W_1\\to E,\\; W_2\\to D,\\; W_3\\to B$; Total $= 16$' },
      { id: 'C', textAr: '$W_1\\to A,\\; W_2\\to B,\\; W_3\\to C$؛ الزمن الكلي $= 18$', textEn: '$W_1\\to A,\\; W_2\\to B,\\; W_3\\to C$; Total $= 18$' },
      { id: 'D', textAr: '$W_1\\to D,\\; W_2\\to B,\\; W_3\\to E$؛ الزمن الكلي $= 21$', textEn: '$W_1\\to D,\\; W_2\\to B,\\; W_3\\to E$; Total $= 21$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$W_4$ أقل عموده $A=4$؛ وبالمتابعة: $W_1\\to E(2),\\; W_2\\to B(3),\\; W_3\\to C(3),\\; W_4\\to A(4),\\; W_5\\to D(3)$.',
      'الإجمالي $= 2+3+3+4+3 = 15$.',
    ],
    stepsEn: [
      '$W_1\\to E(2), W_2\\to B(3), W_3\\to C(3), W_4\\to A(4), W_5\\to D(3) \\implies 15$.',
    ],
    tags: ['hungarian', '5x5'],
  },
  // ---- Group 10: Final 442 4x4 (Cost=41) ----
  {
    id: 'ch6-442-4x4-min41',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 442 Q22-25',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['Job 1', 'Job 2', 'Job 3', 'Job 4'],
      matrix: [
        [8, 15, 10, 20],
        [9, 17, 16, 8],
        [10, 13, 20, 15],
        [20, 14, 15, 9],
      ],
      assignedCells: [
        [0, 2],
        [1, 0],
        [2, 1],
        [3, 3],
      ],
    },
    promptAr: 'في مسألة $4\\times 4$ من نهائي 442 أعلاه، ما التخصيص الأمثل وما أقل تكلفة كلية؟',
    promptEn: 'In Final 442’s 4x4 problem above, what is the optimal assignment and minimum total cost?',
    options: [
      { id: 'A', textAr: '$W_1\\to J_3,\\; W_2\\to J_1,\\; W_3\\to J_2,\\; W_4\\to J_4$؛ التكلفة $= 41$', textEn: '$W_1\\to J_3,\\; W_2\\to J_1,\\; W_3\\to J_2,\\; W_4\\to J_4$; Cost $= 41$' },
      { id: 'B', textAr: '$W_1\\to J_1,\\; W_2\\to J_4,\\; W_3\\to J_2,\\; W_4\\to J_3$؛ التكلفة $= 44$', textEn: '$W_1\\to J_1,\\; W_2\\to J_4,\\; W_3\\to J_2,\\; W_4\\to J_3$; Cost $= 44$' },
      { id: 'C', textAr: '$W_1\\to J_2,\\; W_2\\to J_1,\\; W_3\\to J_3,\\; W_4\\to J_4$؛ التكلفة $= 53$', textEn: '$W_1\\to J_2,\\; W_2\\to J_1,\\; W_3\\to J_3,\\; W_4\\to J_4$; Cost $= 53$' },
      { id: 'D', textAr: '$W_1\\to J_1,\\; W_2\\to J_2,\\; W_3\\to J_3,\\; W_4\\to J_4$؛ التكلفة $= 54$', textEn: '$W_1\\to J_1,\\; W_2\\to J_2,\\; W_3\\to J_3,\\; W_4\\to J_4$; Cost $= 54$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'بالتحقق الهنغاري: $W_1\\to J_3(10),\\; W_2\\to J_1(9),\\; W_3\\to J_2(13),\\; W_4\\to J_4(9) \\implies 10+9+13+9 = 41$.',
    ],
    stepsEn: [
      'Hungarian matching: $10 + 9 + 13 + 9 = 41$ (beats greedy $8+8+13+15=44$!).',
    ],
    trapAr: 'انتبه: اختيار أصغر قيمة في كل صف جشعاً ($8, 8, 13, 15 = 44$) ليس الأمثل ($41$)!',
    trapEn: 'Greedy row picks give $8+8+13+15=44$, worse than the true Hungarian minimum $41$.',
    tags: ['hungarian', '4x4'],
  },
  // ---- Group 11: OR100 461 4x4 (21) + Unbalanced 4x5 (18) ----
  {
    id: 'ch6-or100-461-4x4',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q22',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['L1', 'L2', 'L3', 'L4'],
      matrix: [
        [7, 6, 4, 9],
        [5, 5, 8, 8],
        [4, 5, 4, 6],
        [7, 8, 5, 8],
      ],
      assignedCells: [
        [0, 2],
        [1, 1],
        [2, 0],
        [3, 3],
      ],
    },
    promptAr: 'ما أقل تكلفة إجمالية لتخصيص العمال الـ 4 على الآلات الـ 4 ($L_1..L_4$)؟',
    promptEn: 'What is the minimum total cost of assigning the 4 workers to the 4 machines $L_1..L_4$?',
    options: [
      { id: 'A', textAr: '$21$', textEn: '$21$' },
      { id: 'B', textAr: '$22$', textEn: '$22$' },
      { id: 'C', textAr: '$23$', textEn: '$23$' },
      { id: 'D', textAr: '$24$', textEn: '$24$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أمثل تخصيص: $W_1\\to L_3(4),\\; W_2\\to L_2(5),\\; W_3\\to L_1(4),\\; W_4\\to L_4(8) \\implies 4+5+4+8 = 21$.',
    ],
    stepsEn: [
      '$W_1\\to L_3(4), W_2\\to L_2(5), W_3\\to L_1(4), W_4\\to L_4(8) \\implies 21$.',
    ],
    tags: ['hungarian', '4x4'],
  },
  {
    id: 'ch6-or100-461-4x5-unbal',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q23-24',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4'],
      colLabels: ['L1', 'L2', 'L3', 'L4', 'L5'],
      matrix: [
        [7, 6, 4, 9, 4],
        [5, 5, 8, 8, 5],
        [4, 5, 4, 6, 6],
        [7, 8, 5, 8, 6],
      ],
      assignedCells: [
        [0, 4],
        [1, 1],
        [2, 0],
        [3, 2],
      ],
    },
    promptAr:
      'إذا أضفنا آلة خامسة $L_5$ بتكاليف $(4, 5, 6, 6)$ لتصبح المسألة غير متوازنة ($4 \\times 5$)، فما التخصيص الأمثل وما أقل تكلفة؟',
    promptEn:
      'Adding a 5th machine $L_5$ with times $(4, 5, 6, 6)$ creates a $4\\times 5$ unbalanced problem. What is the optimal assignment and minimum total time?',
    options: [
      { id: 'A', textAr: '$(W_1,L_5),(W_2,L_2),(W_3,L_1),(W_4,L_3)$؛ التكلفة $= 18$', textEn: '$(W_1,L_5),(W_2,L_2),(W_3,L_1),(W_4,L_3)$; Cost $= 18$' },
      { id: 'B', textAr: '$(W_1,L_4),(W_2,L_2),(W_3,L_1),(W_4,L_3)$؛ التكلفة $= 22$', textEn: '$(W_1,L_4),(W_2,L_2),(W_3,L_1),(W_4,L_3)$; Cost $= 22$' },
      { id: 'C', textAr: '$(W_1,L_2),(W_2,L_4),(W_3,L_3),(W_4,L_1)$؛ التكلفة $= 25$', textEn: '$(W_1,L_2),(W_2,L_4),(W_3,L_3),(W_4,L_1)$; Cost $= 25$' },
      { id: 'D', textAr: 'التكلفة $= 16$', textEn: 'Cost $= 16$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'للموازنة نضيف صفاً وهمياً خامساً $W_5$ بأصفار لتصبح $5 \\times 5$.',
      'بحل الطريقة الهنغارية تُترك $L_4$ للوهمي وتوزع الآلات على العمال: $W_1\\to L_5(4),\\; W_2\\to L_2(5),\\; W_3\\to L_1(4),\\; W_4\\to L_3(5) \\implies 18$.',
    ],
    stepsEn: [
      'Add a 0-cost dummy row $W_5$ to square to $5\\times 5$; Hungarian assigns $W_5\\to L_4$ and real pairs summing to $4+5+4+5 = 18$.',
    ],
    tags: ['hungarian', 'unbalanced'],
  },
  // ---- Group 12: LP Constraints, Binary Values, h-rules, Maximization Rules & Extra Past Drills ----
  {
    id: 'ch6-lp-row-constraint',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q21 / Mid2 452 Q21',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة تخصيص لـ $4$ عمال على $4$ مهام ($x_{ij} \\in \\{0, 1\\}$)، أي مما يلي يمثل قيداً صحيحاً يضمن أن العامل الأول يُسند لمهمة واحدة فقط؟',
    promptEn:
      'In a $4\\times 4$ assignment LP ($x_{ij}\\in\\{0,1\\}$), which constraint enforces that Worker 1 gets exactly one task?',
    options: [
      { id: 'A', textAr: '$x_{11}+x_{12}+x_{13}+x_{14} = 1$', textEn: '$x_{11}+x_{12}+x_{13}+x_{14} = 1$' },
      { id: 'B', textAr: '$x_{11}+x_{12}+x_{13}+x_{14} = 4$', textEn: '$x_{11}+x_{12}+x_{13}+x_{14} = 4$' },
      { id: 'C', textAr: '$x_{11}+x_{22}+x_{33}+x_{44} = 1$', textEn: '$x_{11}+x_{22}+x_{33}+x_{44} = 1$' },
      { id: 'D', textAr: '$x_{11}+x_{12}+x_{13}+x_{14} \\le 4$', textEn: '$x_{11}+x_{12}+x_{13}+x_{14} \\le 4$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'كل صف $i$ يساوي $1$ بالضبط: $\\sum_{j=1}^4 x_{1j} = 1$.',
    ],
    stepsEn: [
      'Each worker row sums strictly to $1$: $\\sum_{j=1}^4 x_{1j} = 1$.',
    ],
    tags: ['lp-constraints', 'high-repeat'],
  },
  {
    id: 'ch6-lp-col-constraint',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 432 Q21 / Final 1437-2 Q22',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة تخصيص $4 \\times 4$، أي مما يلي يمثّل قيد المهمة الثانية (العمود الثاني) بشكل صحيح؟',
    promptEn:
      'In a $4\\times 4$ assignment problem, which equation represents Column 2 (Task 2 assigned to one worker)?',
    options: [
      { id: 'A', textAr: '$x_{12}+x_{22}+x_{32}+x_{42} = 1$', textEn: '$x_{12}+x_{22}+x_{32}+x_{42} = 1$' },
      { id: 'B', textAr: '$x_{12}+x_{22}+x_{32}+x_{42} = 4$', textEn: '$x_{12}+x_{22}+x_{32}+x_{42} = 4$' },
      { id: 'C', textAr: '$x_{11}+x_{22}+x_{33}+x_{44} = 1$', textEn: '$x_{11}+x_{22}+x_{33}+x_{44} = 1$' },
      { id: 'D', textAr: '$x_{12}+x_{22}+x_{32}+x_{42} \\ge 4$', textEn: '$x_{12}+x_{22}+x_{32}+x_{42} \\ge 4$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'لضمان تنفيذ المهمة الثانية بواسطة عامل واحد فقط نجمع عبر الصفوف $i=1..4$ في العمود $2$: $\\sum_{i=1}^4 x_{i2} = 1$.',
    ],
    stepsEn: [
      'Column 2 sums across workers $1..4$: $x_{12}+x_{22}+x_{32}+x_{42}=1$.',
    ],
    tags: ['lp-constraints', 'high-repeat'],
  },
  {
    id: 'ch6-binary-values',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Mid2 Q21',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'في الصياغة الخطية لمسألة التخصيص، ما القيم التي تأخذها جميع متغيرات القرار $x_{ij}$؟',
    promptEn: 'In the LP formulation of an Assignment model, all decision variables $x_{ij}$ take values:',
    options: [
      { id: 'A', textAr: '$1$ أو $-1$', textEn: '$1$ or $-1$' },
      { id: 'B', textAr: '$0$ أو $1$', textEn: '$0$ or $1$' },
      { id: 'C', textAr: '$0$ أو $-1$', textEn: '$0$ or $-1$' },
      { id: 'D', textAr: 'أي عدد حقيقي موجب', textEn: 'Any positive real number' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'مسألة التخصيص ثنائية ($x_{ij} = 1$ إذا أسندنا العامل $i$ للمهمة $j$، و $0$ خلاف ذلك).',
    ],
    stepsEn: [
      '$x_{ij} \\in \\{0, 1\\}$: $1$ if worker $i$ performs task $j$, else $0$.',
    ],
    tags: ['binary', 'definitions'],
  },
  {
    id: 'ch6-h-step-rule',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Hungarian Rule',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند عدم تساوي أقل عدد خطوط تغطية الأصفار مع $n$، ليكن $h$ أصغر عنصر غير مغطى. ما العملية الصحيحة لتحديث المصفوفة؟',
    promptEn:
      'When minimum zero-covering lines $< n$ and $h$ is the smallest uncovered entry, how is the Hungarian matrix updated?',
    options: [
      { id: 'A', textAr: 'نطرح $h$ من غير المغطى، ونضيف $h$ عند تقاطع خطين، ولا نغير المغطى بخط واحد', textEn: 'Subtract $h$ from uncovered, add $h$ to intersections, leave single-covered unchanged' },
      { id: 'B', textAr: 'نضيف $h$ لجميع الخلايا غير المغطاة', textEn: 'Add $h$ to uncovered cells' },
      { id: 'C', textAr: 'نطرح $h$ من جميع عناصر المصفوفة', textEn: 'Subtract $h$ from the entire matrix' },
      { id: 'D', textAr: 'نطرح $h$ عند تقاطع خطين', textEn: 'Subtract $h$ at line intersections' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'غير المغطى $- h$، تقاطع خطين $+ h$، المغطى بخط واحد يظل كما هو.',
    ],
    stepsEn: [
      'Uncovered: $-h$; double-covered intersections: $+h$; single-covered: unchanged.',
    ],
    tags: ['hungarian', 'h-step'],
  },
  {
    id: 'ch6-max-conversion-rule',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Slides',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'كيف نحول مصفوفة **تعظيم أرباح** $p_{ij}$ إلى مصفوفة تصغير قبل تطبيق الطريقة الهنغارية؟',
    promptEn:
      'How do we convert a **Maximization** profit matrix $p_{ij}$ before running the Hungarian Method?',
    options: [
      { id: 'A', textAr: 'نطرح كل عنصر من أكبر عنصر في المصفوفة: $c\'_{ij} = \\max(p) - p_{ij}$', textEn: 'Subtract every entry from the largest entry $M$: $c\'_{ij} = M - p_{ij}$' },
      { id: 'B', textAr: 'نطرح كل عنصر من أكبر عنصر في صفه فقط', textEn: 'Subtract each entry from its row maximum only' },
      { id: 'C', textAr: 'نطبق طرح الصف والعمود مباشرة دون تحويل', textEn: 'Apply row/col reduction directly without conversion' },
      { id: 'D', textAr: 'نضرب جميع العناصر في $-2$', textEn: 'Multiply matrix by $-2$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'إيجاد أكبر عنصر في المصفوفة كلها $M$ وحساب $M - p_{ij}$ (أو ضرب المصفوفة في $-1$ ثم إضافة $M$) يحافظ على نفس الترتيب الأمثل.',
    ],
    stepsEn: [
      'Subtracting every entry from global max $M$ ($c\'_{ij} = M - p_{ij}$) produces non-negative opportunity losses.',
    ],
    tags: ['maximization'],
  },
  {
    id: 'ch6-special-case-tp',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Theory',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'مسألة التخصيص ذات البعد $n \\times n$ هي حالة خاصة من نموذج النقل بحيث يكون:',
    promptEn:
      'An $n\\times n$ Assignment problem is a special case of a Transportation problem where:',
    options: [
      { id: 'A', textAr: 'جميع قيم العرض $a_i = 1$ وجميع قيم الطلب $b_j = 1$', textEn: 'All supplies $a_i = 1$ and all demands $b_j = 1$' },
      { id: 'B', textAr: '$a_i = n$ و $b_j = n$', textEn: '$a_i = n$ and $b_j = n$' },
      { id: 'C', textAr: 'عدد الخلايا الأساسية $n + 1$', textEn: 'Basic cells $= n+1$' },
      { id: 'D', textAr: 'تكون دائماً غير متوازنة', textEn: 'Always unbalanced' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'كل مصدر يملك وحدة واحدة (عامل واحد) وكل وجهة تطلب وحدة واحدة (مهمة واحدة) $\\implies a_i = b_j = 1$.',
    ],
    stepsEn: [
      'Each worker has supply $1$ and each task has demand $1$, so all $a_i = b_j = 1$.',
    ],
    tags: ['definitions', 'lp-formulation'],
  },
  {
    id: 'ch6-tie-breaking-assign',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Algorithm',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'عند الوصول إلى المصفوفة النهائية ذات الأصفار الممكنة في الطريقة الهنغارية، من أين يُفضَّل أن نبدأ بالتخصيص؟',
    promptEn:
      'Once $n$ covering lines are reached in the Hungarian Method, where should final assignment begin?',
    options: [
      { id: 'A', textAr: 'الصف أو العمود الذي يحتوي على أقل عدد من الأصفار (صفر وحيد أولاً)', textEn: 'Rows or columns containing the fewest zeros (single-zero rows/cols first)' },
      { id: 'B', textAr: 'الصف الذي يحتوي على أكبر عدد من الأصفار', textEn: 'Row with the most zeros' },
      { id: 'C', textAr: 'أول خلية في الزاوية السفلية اليمنى دائماً', textEn: 'Bottom-right corner always' },
      { id: 'D', textAr: 'الخلايا ذات التكلفة الأصلية الكبرى', textEn: 'Largest original entries' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'البدء بالصف أو العمود ذي الصفر الوحيد يمنع حجز صفر مشترك قد يسبب تعارضاً في باقي الصفوف.',
    ],
    stepsEn: [
      'Starting with single-zero rows/cols guarantees unique forced selections and prevents dead ends.',
    ],
    tags: ['hungarian'],
  },
  // ---- Extra 442 6x6 sub-questions + verified drills to hit 30 ----
  {
    id: 'ch6-442-w2-w3-w5',
    chapterId: 'ch6',
    groupId: 'grp-442-6x6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 442 Q27,29 / Mid2 432 Q27-28',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'في مسألة الأرباح $6 \\times 6$ المتكررة، ما الشارع المخصص للعامل الثاني ($W_2$) والثالث ($W_3$) والخامس ($W_5$)؟',
    promptEn: 'In the repeated 6x6 Profit Assignment table, which avenues are assigned to $W_2, W_3,$ and $W_5$?',
    options: [
      { id: 'A', textAr: '$W_2\\to\\text{Ave 6},\\; W_3\\to\\text{Ave 2},\\; W_5\\to\\text{Ave 1}$', textEn: '$W_2\\to\\text{Ave 6},\\; W_3\\to\\text{Ave 2},\\; W_5\\to\\text{Ave 1}$' },
      { id: 'B', textAr: '$W_2\\to\\text{Ave 2},\\; W_3\\to\\text{Ave 1},\\; W_5\\to\\text{Ave 4}$', textEn: '$W_2\\to\\text{Ave 2},\\; W_3\\to\\text{Ave 1},\\; W_5\\to\\text{Ave 4}$' },
      { id: 'C', textAr: '$W_2\\to\\text{Ave 5},\\; W_3\\to\\text{Ave 3},\\; W_5\\to\\text{Ave 6}$', textEn: '$W_2\\to\\text{Ave 5},\\; W_3\\to\\text{Ave 3},\\; W_5\\to\\text{Ave 6}$' },
      { id: 'D', textAr: '$W_2\\to\\text{Ave 1},\\; W_3\\to\\text{Ave 2},\\; W_5\\to\\text{Ave 5}$', textEn: '$W_2\\to\\text{Ave 1},\\; W_3\\to\\text{Ave 2},\\; W_5\\to\\text{Ave 5}$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$W_2\\to \\text{Ave 6}\\;(29)$, $W_3\\to \\text{Ave 2}\\;(25)$, $W_5\\to \\text{Ave 1}\\;(25)$.',
    ],
    stepsEn: [
      'From the $6\\times 6$ optimal matching: $W_2\\to 6, W_3\\to 2, W_5\\to 1$.',
    ],
    tags: ['maximization', 'high-repeat'],
  },
  {
    id: 'ch6-436-1-abc-verify',
    chapterId: 'ch6',
    groupId: 'grp-1436-1-assign',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q20-21',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['W1', 'W2', 'W3', 'W4', 'W5'],
      colLabels: ['T1', 'T2', 'T3', 'T4', 'T5'],
      matrix: [
        [2, 0, 0, 4, 2],
        [3, 0, 2, 4, 2],
        [1, 0, 2, 0, 2],
        [2, 0, 0, 5, 1],
        [0, 1, 2, 2, 0],
      ],
      coveredRows: [2, 4],
      coveredCols: [1, 2],
      hValue: 1,
    },
    promptAr:
      'في المصفوفة المختزلة أعلاه (تغطية صف 3، صف 5، عمود 2، عمود 3 بـ 4 خطوط)، ما قيمة $h$ وما قيمة التقاطع $(3, 3)$ والخلية غير المغطاة $(4, 5)$ بعد التحديث؟',
    promptEn:
      'In this reduced 5x5 Hungarian matrix (4 lines: R3, R5, C2, C3), find $h$ and the updated values of intersection $(3,3)$ and uncovered cell $(4,5)$:',
    options: [
      { id: 'A', textAr: '$h=1$؛ $(3,3)=3$، $(4,5)=0$', textEn: '$h=1$; $(3,3)=3$, $(4,5)=0$' },
      { id: 'B', textAr: '$h=2$؛ $(3,3)=4$، $(4,5)=0$', textEn: '$h=2$; $(3,3)=4$, $(4,5)=0$' },
      { id: 'C', textAr: '$h=1$؛ $(3,3)=2$، $(4,5)=1$', textEn: '$h=1$; $(3,3)=2$, $(4,5)=1$' },
      { id: 'D', textAr: '$h=1$؛ $(3,3)=1$، $(4,5)=0$', textEn: '$h=1$; $(3,3)=1$, $(4,5)=0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أصغر غير مغطى هو $h = 1$ (مثلاً عند $(4,5)$ و $(2,2)$ المغطاة لا؛ $(4,5)=1$ و $(3,1)$ مغطى، $(4,1)=2$).',
      'نضيف $h=1$ للتقاطع $(3,3): 2 + 1 = 3$، ونطرح $1$ من $(4,5): 1 - 1 = 0$.',
    ],
    stepsEn: [
      'Smallest uncovered entry is $h=1$ at $(4,5)$. Double-covered $(3,3)$ rises from $2$ to $3$, while uncovered $(4,5)$ drops from $1$ to $0$.',
    ],
    tags: ['hungarian', 'h-step'],
  },
  {
    id: 'ch6-1436-1-abc-values',
    chapterId: 'ch6',
    groupId: 'grp-1436-1-assign',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1436-1 Q20',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'بعد طرح أصغر صفوف $(3,5,2,3,6)$ ثم أصغر أعمدة $(0,0,1,0,1)$ من مصفوفة التكاليف $1436\\text{-}1$ ($[5,3,4,7,6;\\; 8,5,9,9,8;\\; 3,2,5,2,5;\\; 5,3,4,8,5;\\; 6,7,9,8,7]$)، ما قيم العناصر $(1,2)$ و $(3,3)$ و $(2,5)$؟',
    promptEn:
      'Subtracting row mins $(3,5,2,3,6)$ and col mins $(0,0,1,0,1)$ from $[5,3,4,7,6; 8,5,9,9,8; 3,2,5,2,5; 5,3,4,8,5; 6,7,9,8,7]$, find entries $(1,2), (3,3), (2,5)$:',
    options: [
      { id: 'A', textAr: '$(0, 3, 1)$', textEn: '$(0, 3, 1)$' },
      { id: 'B', textAr: '$(3, 1, 2)$', textEn: '$(3, 1, 2)$' },
      { id: 'C', textAr: '$(0, 2, 2)$', textEn: '$(0, 2, 2)$' },
      { id: 'D', textAr: '$(2, 2, 0)$', textEn: '$(2, 2, 0)$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      '$(1,2) = 3 - 3 - 0 = 0$.',
      '$(3,3) = 5 - 2 - 1 = 2$.',
      '$(2,5) = 8 - 5 - 1 = 2$.',
    ],
    stepsEn: [
      '$(1,2)=3-3-0=0$, $(3,3)=5-2-1=2$, $(2,5)=8-5-1=2$.',
    ],
    tags: ['hungarian', 'reduction'],
  },
  {
    id: 'ch6-3x3-profit-convert',
    chapterId: 'ch6',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.6 Profit Drill',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      isMaximization: true,
      rowLabels: ['A1', 'A2', 'A3'],
      colLabels: ['C1', 'C2', 'C3'],
      matrix: [
        [10, 14, 12],
        [16, 15, 11],
        [13, 18, 17],
      ],
      assignedCells: [
        [0, 2],
        [1, 0],
        [2, 1],
      ],
    },
    promptAr: 'ما أقصى ربح إجمالي لمصفوفة الأرباح $3 \\times 3$ أعلاه عند حلها بالطريقة الهنغارية؟',
    promptEn: 'What is the maximum total profit for the 3x3 profit matrix above?',
    options: [
      { id: 'A', textAr: '$46$ ($A_1\\to C_3, A_2\\to C_1, A_3\\to C_2$)', textEn: '$46$ ($A_1\\to C_3, A_2\\to C_1, A_3\\to C_2$)' },
      { id: 'B', textAr: '$47$ ($A_1\\to C_2, A_2\\to C_1, A_3\\to C_3$)', textEn: '$47$ ($A_1\\to C_2, A_2\\to C_1, A_3\\to C_3$)' },
      { id: 'C', textAr: '$44$', textEn: '$44$' },
      { id: 'D', textAr: '$42$', textEn: '$42$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'لنفحص الاحتمالين: $12+16+18 = 46$، بينما $14+16+17 = 47$ (وهي أكبر!) لأن $M=18$ يعطي خسائر $[8,4,6; 2,3,7; 5,0,1] \\implies A_1\\to C_2(4), A_2\\to C_1(2), A_3\\to C_3(1)$ بخسارة دنيا $7 \\implies 54 - 7 = 47$.',
    ],
    stepsEn: [
      'Losses $18-p_{ij}$ give $[8,4,6; 2,3,7; 5,0,1]$; min loss $= 2+4+1 = 7$ via $A_1\\to C_2(14), A_2\\to C_1(16), A_3\\to C_3(17) = 47$.',
    ],
    tags: ['maximization', '3x3'],
  },
  {
    id: 'ch6-3x3-min-lines-meaning',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Concepts',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مصفوفة تخصيص $4 \\times 4$، تمكّنّا من تغطية كل الأصفار بـ $3$ خطوط مستقيمة فقط. ماذا يعني ذلك؟',
    promptEn:
      'In a $4\\times 4$ Hungarian matrix, all zeros can be covered by only $3$ lines. What does this imply?',
    options: [
      { id: 'A', textAr: 'لا يوجد تخصيص كامل الآن ويلزم إيجاد $h$ وتعديل المصفوفة', textEn: 'Not optimal yet; compute $h$ and adjust the matrix' },
      { id: 'B', textAr: 'الحل أمثل ولكن غير متوازن', textEn: 'Optimal but unbalanced' },
      { id: 'C', textAr: 'لا يوجد حل ممكن للمسألة', textEn: 'Infeasible problem' },
      { id: 'D', textAr: 'تكلفة التخصيص تساوي $3$', textEn: 'Total cost equals $3$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'شرط التوقف الهنغاري هو أقل عدد خطوط لتغطية الأصفار $= n$. بما أن $3 < 4$، نتابع بخطوة $h$.',
    ],
    stepsEn: [
      'Optimality holds iff minimum zero-covering lines $= n$. Since $3 < 4$, run an $h$-adjustment step.',
    ],
    tags: ['hungarian', 'concepts'],
  },
  {
    id: 'ch6-unbalanced-3x4-dummy',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Unbalanced',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لدينا $5$ متقدمين للتوظيف و $3$ وظائف متاحة فقط ($5 \\times 3$). لموازنة المصفوفة قبل تطبيق الطريقة الهنغارية نضيف:',
    promptEn:
      'With $5$ job applicants and only $3$ available positions ($5 \\times 3$), how do we balance the matrix before applying Hungarian Method?',
    options: [
      { id: 'A', textAr: 'عمودين وهميين بقيم $0$ لتصبح $5 \\times 5$', textEn: 'Two dummy columns filled with $0$s to form $5\\times 5$' },
      { id: 'B', textAr: 'صفين وهميين بقيم $0$', textEn: 'Two dummy rows of $0$s' },
      { id: 'C', textAr: 'حذف عاملين عشوائياً', textEn: 'Delete two applicants arbitrarily' },
      { id: 'D', textAr: 'إضافة عمود واحد بقيم $\\infty$', textEn: 'Add one column of $\\infty$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'عدد الصفوف $5 >$ عدد الأعمدة $3$ بمقدار $2$، فنضيف عمودين وهميين جميع قيمهما $0$ لتصبح المصفوفة مربعة $5 \\times 5$.',
    ],
    stepsEn: [
      'Pad the smaller dimension (columns: $3 \\to 5$) with two $0$-cost dummy columns to create a square $5\\times 5$ matrix.',
    ],
    tags: ['unbalanced', 'dummy'],
  },
  {
    id: 'ch6-total-vars-assign',
    chapterId: 'ch6',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.6 LP Model',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'في مسألة تخصيص مربعة من الدرجة $5 \\times 5$، كم عدد المتغيرات الثنائية وكم عدد القيود الكلي (صفوف + أعمدة)؟',
    promptEn:
      'In a $5\\times 5$ assignment LP, how many binary variables and total row+column constraints exist?',
    options: [
      { id: 'A', textAr: '$25$ متغيراً و $10$ قيود', textEn: '$25$ variables and $10$ constraints' },
      { id: 'B', textAr: '$10$ متغيرات و $25$ قيداً', textEn: '$10$ variables and $25$ constraints' },
      { id: 'C', textAr: '$25$ متغيراً و $9$ قيود', textEn: '$25$ variables and $9$ constraints' },
      { id: 'D', textAr: '$5$ متغيرات و $10$ قيود', textEn: '$5$ variables and $10$ constraints' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'عدد المتغيرات $n^2 = 5^2 = 25$، وعدد قيود الصفوف ($5$) + الأعمدة ($5$) $= 2n = 10$.',
    ],
    stepsEn: [
      'Variables $= n^2 = 25$; equality constraints $= 2n = 10$.',
    ],
    tags: ['lp-formulation'],
  },
  {
    id: 'ch6-original-matrix-eval',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Trap Alert',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'بعد إيجاد التخصيص الأمثل في الطريقة الهنغارية لمسألة تعظيم أرباح، من أي مصفوفة نحسب قيمة إجمالي الربح النهائي؟',
    promptEn:
      'After identifying the optimal pairing from the final Hungarian zero matrix in a maximization problem, which matrix gives the total profit?',
    options: [
      { id: 'A', textAr: 'مصفوفة الأرباح الأصلية قبل أي طرح أو تحويل', textEn: 'The ORIGINAL profit matrix before any transformation/reduction' },
      { id: 'B', textAr: 'مصفوفة الخسائر $M - p_{ij}$', textEn: 'The loss matrix $M - p_{ij}$' },
      { id: 'C', textAr: 'المصفوفة المختزلة النهائية (تساوي صفر دائماً)', textEn: 'The final reduced matrix' },
      { id: 'D', textAr: 'مجموع قيم الطرح في الصفوف والأعمدة فقط', textEn: 'Only the sum of row minimums' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'دائماً نعود إلى المصفوفة الأصلية لجمع التكاليف أو الأرباح عند الخلايا المخصَّصة.',
    ],
    stepsEn: [
      'Always evaluate the selected assignments on the ORIGINAL input matrix.',
    ],
    tags: ['hungarian', 'maximization'],
  },
  {
    id: 'ch6-4x4-greedy-vs-hungarian',
    chapterId: 'ch6',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.6 Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      rowLabels: ['M1', 'M2', 'M3'],
      colLabels: ['J1', 'J2', 'J3'],
      matrix: [
        [1, 4, 5],
        [2, 6, 9],
        [4, 8, 10],
      ],
      assignedCells: [
        [0, 2],
        [1, 1],
        [2, 0],
      ],
    },
    promptAr: 'ما أقل تكلفة إجمالية ممكنة للمصفوفة $3 \\times 3$ أعلاه؟',
    promptEn: 'Find the minimum total assignment cost for the 3x3 matrix above:',
    options: [
      { id: 'A', textAr: '$15$ ($M_1\\to J_3, M_2\\to J_2, M_3\\to J_1$)', textEn: '$15$ ($M_1\\to J_3, M_2\\to J_2, M_3\\to J_1$)' },
      { id: 'B', textAr: '$17$ ($M_1\\to J_1, M_2\\to J_2, M_3\\to J_3$)', textEn: '$17$ ($M_1\\to J_1, M_2\\to J_2, M_3\\to J_3$)' },
      { id: 'C', textAr: '$16$', textEn: '$16$' },
      { id: 'D', textAr: '$18$', textEn: '$18$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'طرح صفوف $[0,3,4; 0,4,7; 0,4,6]$ ثم عمود 2 ($-3$) وعمود 3 ($-4$): تصبح $[0,0,0; 0,1,3; 0,1,2]$.',
      'بعد تغطية ع1 وصف1 وتقليل بـ $h=1$ نحصل على $(M_1,J_3)=5,\\; (M_2,J_2)=6,\\; (M_3,J_1)=4 \\implies 5+6+4 = 15$.',
    ],
    stepsEn: [
      'Row mins $(1,2,4)$ and col mins $(0,3,4)$ followed by $h=1$ yield $M_1\\to J_3(5), M_2\\to J_2(6), M_3\\to J_1(4) = 15$.',
    ],
    tags: ['hungarian', '3x3'],
  },
  {
    id: 'ch6-multiple-assignment-opt',
    chapterId: 'ch6',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.6 Concepts',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'إذا وجدنا في الجدول النهائي للطريقة الهنغارية أنه لا يوجد أي صف أو عمود بصفر وحيد (كل الصفوف والأعمدة تحتوي على صفرين فأكثر)، فماذا يعني ذلك؟',
    promptEn:
      'If every row and column in a complete $n\\times n$ final zero matrix has at least two zeros, what happens?',
    options: [
      { id: 'A', textAr: 'توجد عدة تخصيصات مثلى بديلة لها نفس التكلفة الكلية', textEn: 'Multiple alternative optimal assignments exist with equal total cost' },
      { id: 'B', textAr: 'المسألة غير ممكنة الحل', textEn: 'The problem is infeasible' },
      { id: 'C', textAr: 'يلزم ضرب المصفوفة في $-1$', textEn: 'Multiply matrix by $-1$' },
      { id: 'D', textAr: 'التكلفة ستكون سالبة', textEn: 'Cost becomes negative' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تعدد الدورات الصفرية يعني وجود أكثر من اختيار أمثل يعطي نفس الحد الأدنى للتكلفة الكلية.',
    ],
    stepsEn: [
      'Multiple valid zero matchings yield alternative optimal solutions with identical cost.',
    ],
    tags: ['hungarian', 'multiple-optima'],
  },
  {
    id: 'ch6-1437-1-w1-check',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q18-19',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في المصفوفة $5\\times 5$ لاختبار $1437\\text{-}1$ (تكاليف $15,20,30,20,30 / 40,20,40,20,30 / 10,20,30,15,30 / 30,15,10,20,40 / 20,40,30,20,20$) ذات التكلفة المثلى $80$، ما مهمة $W_4$ وما مهمة $W_5$ في التخصيص المعتمد؟',
    promptEn:
      'In Final 1437-1’s 5x5 matrix (optimal cost $= 80$), which task goes to $W_4$ and $W_5$?',
    options: [
      { id: 'A', textAr: '$W_4 \\to T_3\\;(10)$ و $W_5 \\to T_5\\;(20)$', textEn: '$W_4 \\to T_3\\;(10)$ and $W_5 \\to T_5\\;(20)$' },
      { id: 'B', textAr: '$W_4 \\to T_4\\;(20)$ و $W_5 \\to T_1\\;(20)$', textEn: '$W_4 \\to T_4\\;(20)$ and $W_5 \\to T_1\\;(20)$' },
      { id: 'C', textAr: '$W_4 \\to T_2\\;(15)$ و $W_5 \\to T_4\\;(20)$', textEn: '$W_4 \\to T_2\\;(15)$ and $W_5 \\to T_4\\;(20)$' },
      { id: 'D', textAr: '$W_4 \\to T_1\\;(30)$ و $W_5 \\to T_3\\;(30)$', textEn: '$W_4 \\to T_1\\;(30)$ and $W_5 \\to T_3\\;(30)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في التخصيص الأمثل بتكلفة $80$ يأخذ $W_4$ المهمة الثالثة بتكلفة $10$ ويأخذ $W_5$ المهمة الخامسة بتكلفة $20$.',
    ],
    stepsEn: [
      '$W_4$ takes $T_3$ ($10$) and $W_5$ takes $T_5$ ($20$), giving sum $20+20+10+10+20=80$.',
    ],
    tags: ['hungarian', '5x5'],
  },
  {
    id: 'ch6-452-w4-w5',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Mid2 452 Q18-20',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة $5\\times 5$ من اختبار 452 ($W_1..W_5 \\times A..E$ بتكلفة مثلى $15$)، أي مهمة يأخذها العامل الرابع ($W_4$) والخامس ($W_5$)?',
    promptEn:
      'In Mid2 452’s 5x5 assignment matrix (min cost $= 15$), which tasks are assigned to Worker 4 and Worker 5?',
    options: [
      { id: 'A', textAr: '$W_4 \\to A\\;(4)$ و $W_5 \\to D\\;(3)$', textEn: '$W_4 \\to A\\;(4)$ and $W_5 \\to D\\;(3)$' },
      { id: 'B', textAr: '$W_4 \\to E\\;(5)$ و $W_5 \\to A\\;(4)$', textEn: '$W_4 \\to E\\;(5)$ and $W_5 \\to A\\;(4)$' },
      { id: 'C', textAr: '$W_4 \\to C\\;(7)$ و $W_5 \\to D\\;(3)$', textEn: '$W_4 \\to C\\;(7)$ and $W_5 \\to D\\;(3)$' },
      { id: 'D', textAr: '$W_4 \\to D\\;(8)$ و $W_5 \\to E\\;(3)$', textEn: '$W_4 \\to D\\;(8)$ and $W_5 \\to E\\;(3)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'العامل 4 يأخذ المهمة $A$ (الزمن $4$)، والعامل 5 يأخذ المهمة $D$ (الزمن $3$).',
    ],
    stepsEn: [
      '$W_4 \\to A\\;(4)$ and $W_5 \\to D\\;(3)$ complete the $15$-minute optimal matching.',
    ],
    tags: ['hungarian', '5x5'],
  },
  {
    id: 'ch6-or100-461-col-rule',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'OR100 461 Q20',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة التخصيص من اختبار 461 ($4$ عمال $W_1..W_4$ و $4$ آلات $L_1..L_4$)، أي الخيارين التاليين يمثل قيداً صحيحاً للمسألة؟',
    promptEn:
      'For the 4x4 assignment problem in OR100 461 ($W_1..W_4$ and $L_1..L_4$), which option states TWO valid constraints?',
    options: [
      { id: 'A', textAr: '$\\sum_{j=1}^4 x_{1j} = 1$ و $\\sum_{j=1}^4 x_{j1} = 1$', textEn: '$\\sum_{j=1}^4 x_{1j} = 1$ and $\\sum_{j=1}^4 x_{j1} = 1$' },
      { id: 'B', textAr: '$\\sum_{j=1}^5 x_{1j} = 1$', textEn: '$\\sum_{j=1}^5 x_{1j} = 1$' },
      { id: 'C', textAr: '$x_{11}+x_{22}+x_{33}+x_{44} = 1$', textEn: '$x_{11}+x_{22}+x_{33}+x_{44} = 1$' },
      { id: 'D', textAr: '$\\sum_{j=1}^4 x_{1j} = 4$', textEn: '$\\sum_{j=1}^4 x_{1j} = 4$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'القيد الأول للمصفوفة $4\\times 4$ يجمع صف $W_1$ ($j=1..4$) ليساوي $1$، والقيد الثاني يجمع عمود $L_1$ ليساوي $1$ (مطابق لخيار Both B, C في الاختبار!).',
    ],
    stepsEn: [
      'Row 1 sum $=1$ and Column 1 sum $=1$ are both valid $4\\times 4$ assignment constraints.',
    ],
    tags: ['lp-constraints'],
  },
  {
    id: 'ch6-1437-1-4x4-w2-w4',
    chapterId: 'ch6',
    sourceTag: 'past_exam',
    sourceExam: 'Final 1437-1 Q23-24',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة $4\\times 4$ (التكاليف $[12,12,10,16;\\; 13,10,9,17;\\; 15,13,8,15;\\; 14,9,11,14]$)، بعد طرح أصغر صف وأصغر عمود، ما قيمة أقل تكلفة وهل توجد عدة حلول مثلى أخرى تعطي $44$؟',
    promptEn:
      'For Final 1437-1’s 4x4 matrix ($[12,12,10,16; 13,10,9,17; 15,13,8,15; 14,9,11,14]$), check if $(1,1),(2,2),(3,3),(4,4)$ and $(1,4),(2,1)?$ — wait: what is the true optimal cost and one valid optimal matching?',
    options: [
      { id: 'A', textAr: 'التكلفة $= 44$، مثل $(W_1,T_1), (W_2,T_2), (W_3,T_3), (W_4,T_4)$', textEn: 'Cost $= 44$, e.g. $(W_1,T_1),(W_2,T_2),(W_3,T_3),(W_4,T_4)$' },
      { id: 'B', textAr: 'التكلفة $= 42$', textEn: 'Cost $= 42$' },
      { id: 'C', textAr: 'التكلفة $= 46$', textEn: 'Cost $= 46$' },
      { id: 'D', textAr: 'التكلفة $= 43$', textEn: 'Cost $= 43$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$12 + 10 + 8 + 14 = 44$ (وهو الحد الأدنى المطلق المُحقق بـ Python!).',
    ],
    stepsEn: [
      'Diagonal matching sums to $12+10+8+14 = 44$, verified optimal.',
    ],
    tags: ['hungarian', '4x4'],
  },
  {
    id: 'ch6-forbidden-assign',
    chapterId: 'ch6',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.6 Restricted Assignment',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا تعذّر إسناد العامل الثاني $W_2$ إلى المهمة الثالثة $T_3$ في مسألة تخصيص للتكاليف الصغرى، فماذا نضع في الخلية $(2,3)$ من مصفوفة التكاليف؟',
    promptEn:
      'If worker $W_2$ cannot perform job $T_3$ in a minimization assignment table, what cost is placed in cell $(2,3)$?',
    options: [
      { id: 'A', textAr: 'قيمة كبيرة جداً $M$ (أو $\\infty$) حتى لا يُختار أبداً في التخصيص الأمثل', textEn: 'A very large cost $M$ (or $\\infty$) so $(2,3)$ is never selected' },
      { id: 'B', textAr: 'صفر ($0$)', textEn: 'Zero ($0$)' },
      { id: 'C', textAr: 'سالب واحد ($-1$)', textEn: '$-1$' },
      { id: 'D', textAr: 'متوسط العمود', textEn: 'Column average' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'لو وضعنا $0$ لاختارته الخوارزمية فوراً! الصحيح وضع تكلفة عقابية كبيرة جداً $\\infty$ أو $M$.',
    ],
    stepsEn: [
      'Assigning $0$ would wrongly attract the Hungarian solver; prohibited entries take $M$ / $\\infty$.',
    ],
    tags: ['prohibited-route'],
  },
  {
    id: 'ch6-4x4-profit-drill',
    chapterId: 'ch6',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.6 Profit Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    visual: {
      kind: 'assignment',
      isMaximization: true,
      rowLabels: ['S1', 'S2', 'S3', 'S4'],
      colLabels: ['R1', 'R2', 'R3', 'R4'],
      matrix: [
        [20, 15, 18, 22],
        [17, 24, 19, 16],
        [21, 18, 25, 20],
        [23, 19, 17, 21],
      ],
      assignedCells: [
        [0, 3],
        [1, 1],
        [2, 2],
        [3, 0],
      ],
    },
    promptAr: 'ما أقصى إجمالي ربح (Max Profit) لمصفوفة المبيعات $4\\times 4$ أعلاه؟',
    promptEn: 'Find the maximum total profit for the 4x4 sales profit matrix above:',
    options: [
      { id: 'A', textAr: '$94$ ($S_1\\to R_4, S_2\\to R_2, S_3\\to R_3, S_4\\to R_1$)', textEn: '$94$ ($S_1\\to R_4, S_2\\to R_2, S_3\\to R_3, S_4\\to R_1$)' },
      { id: 'B', textAr: '$90$', textEn: '$90$' },
      { id: 'C', textAr: '$88$', textEn: '$88$' },
      { id: 'D', textAr: '$96$', textEn: '$96$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'بتحويل $25 - p_{ij}$: لدينا أصفار أو قيم صغرى عند $(1,4)=22,\\; (2,2)=24,\\; (3,3)=25,\\; (4,1)=23$.',
      'المجموع الكلي $= 22 + 24 + 25 + 23 = 94$.',
    ],
    stepsEn: [
      'Subtracting from $M=25$: $(1,4)\\to 22, (2,2)\\to 24, (3,3)\\to 25, (4,1)\\to 23$, summing to $94$.',
    ],
    tags: ['maximization', '4x4'],
  },
];
