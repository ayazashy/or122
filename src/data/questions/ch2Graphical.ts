import type { McqQuestion } from '../../types';

/**
 * Chapter 2: Graphical Approach in Two Variables (Block 1 — Midterm 1)
 * Extracted from Mid1 451, Mid1 452, & official Ch.1 Lecture Slides (Examples 1-8).
 */
export const CH2_GRAPHICAL_QUESTIONS: McqQuestion[] = [
  {
    id: 'ch2-mid1-451-vars-limit',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q2',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'تقتصر الطريقة البيانية (Graphical Method) على حل مسائل البرمجة الخطية التي تحتوي على:',
    promptEn: 'Graphical solutions are limited to linear programming problems with ...... variables only:',
    options: [
      { id: 'A', textAr: 'متغيرين اثنين فقط (Two)', textEn: 'Two variables' },
      { id: 'B', textAr: 'ثلاثة متغيرات (Three)', textEn: 'Three variables' },
      { id: 'C', textAr: 'أكثر من ثلاثة متغيرات', textEn: 'More than three' },
      { id: 'D', textAr: 'لا توجد إجابة', textEn: 'No answer' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'التمثيل البياني في المستوى $(x_1, x_2)$ مقتصر على متغيرين اثنين فقط.',
    ],
    stepsEn: [
      'Graphical solution in the $(x_1, x_2)$ plane applies strictly to two decision variables.',
    ],
    tags: ['graphical', 'high-repeat'],
  },
  {
    id: 'ch2-mid1-451-redundant-def',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q3',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'القيد الذي لا يؤثر أبداً على شكل منطقة الحلول الممكنة لبرنامج خطي يُسمى قيداً:',
    promptEn: 'A constraint that has NO effect on the feasible region of an LPP is called a ...... constraint:',
    options: [
      { id: 'A', textAr: 'متباينة أصغر من', textEn: 'Less than inequality' },
      { id: 'B', textAr: 'متباينة أكبر من', textEn: 'Greater than inequality' },
      { id: 'C', textAr: 'عدم السلبية', textEn: 'Non-negative' },
      { id: 'D', textAr: 'زائداً / فائضاً عن الحاجة (Redundant)', textEn: 'Redundant' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'القيد الزائد (Redundant constraint) محقَّق تلقائياً داخل منطقة القيود الأخرى ولا يغيّر حدودها.',
    ],
    stepsEn: [
      'A redundant constraint does not alter or shrink the feasible region formed by the other constraints.',
    ],
    tags: ['definitions', 'redundant'],
  },
  {
    id: 'ch2-mid1-451-multiple-opt-slope',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q9',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لدالة الهدف $Z = 500x + 300y$، أي قيد من القيود التالية يملك نفس الميل ويمكن أن يُنتج **حلولاً مثلى متعددة** (Multiple solutions)؟',
    promptEn:
      'For the objective function $Z = 500x + 300y$, which constraint line can yield **multiple optimal solutions**?',
    options: [
      { id: 'A', textAr: '$1170x + 1110y$', textEn: '$1170x + 1110y$' },
      { id: 'B', textAr: '$1000x + 600y$', textEn: '$1000x + 600y$' },
      { id: 'C', textAr: '$700x + 900y$', textEn: '$700x + 900y$' },
      { id: 'D', textAr: '$1000x + 2000y$', textEn: '$1000x + 2000y$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'تحدث الحلول المثلى المتعددة عندما يتوازى خط الهدف مع أحد القيود المربوطة، أي تساوي النسبة: $\\frac{1000}{600} = \\frac{500}{300} = \\frac{5}{3}$ (مضاعف للهدف $\\times 2$).',
    ],
    stepsEn: [
      'Objective and constraint are parallel iff coefficients are proportional: $1000/500 = 600/300 = 2$.',
    ],
    tags: ['multiple-optima', 'high-repeat'],
  },
  {
    id: 'ch2-mid1-451-q5-unique',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q5',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'ما نوع الحل للمسألة: $\\max Z = 10x + 6y$ بشرط $5x + 3y \\le 30$ و $x + 2y \\le 18$ ($x, y \\ge 0$)؟',
    promptEn:
      'Classify the solution of $\\max Z = 10x + 6y$ subject to $5x + 3y \\le 30$ and $x + 2y \\le 18$ ($x, y \\ge 0$):',
    options: [
      { id: 'A', textAr: 'حل أمثل وحيد (Unique)', textEn: 'Unique optimal' },
      { id: 'B', textAr: 'لا يوجد حل ممكن (Infeasible)', textEn: 'Infeasible' },
      { id: 'C', textAr: 'حلول مثلى متعددة (Multiple optimal)', textEn: 'Multiple optimal' },
      { id: 'D', textAr: 'حل غير محدود (Unbounded)', textEn: 'Unbounded' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      'انتبه لنسبة المعاملات! الهدف $10x + 6y$ يساوي ضعف القيد الأول $2 \\times (5x + 3y)$، لذا خط الهدف موازٍ للقيد الأول المربوط $\\implies$ حلول مثلى متعددة على ضلعه المحدَّد بين $(6,0)$ و $(6/7, 60/7)$ بقيمة $Z = 60$!',
    ],
    stepsEn: [
      'Notice $(10, 6) = 2(5, 3)$, so the objective line is strictly parallel to binding constraint $5x+3y \\le 30$, giving Multiple Optimal Solutions with $Z = 60$!',
    ],
    trapAr: 'يفوت كثير من الطلاب مضاعفة $(10, 6) = 2(5, 3)$ ويظنونه وحيداً! افحص نسبة $c_1/a_1$ و $c_2/a_2$ دائماً.',
    trapEn: 'Always check if $(c_1, c_2)$ is a scalar multiple of a binding constraint!',
    tags: ['multiple-optima'],
  },
  {
    id: 'ch2-mid1-452-q4-5-unbounded-inf',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q4-5',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في المسألة $\\max Z = x_1 + x_2$ بشرط $2x_1 + x_2 \\ge 2$ و $x_1 + x_2 \\ge 3$ ($x_1, x_2 \\ge 0$): ما نوع الحل؟ وماذا لو قُلب القيد الأول إلى $2x_1 + x_2 \\le 2$؟',
    promptEn:
      'For $\\max Z = x_1 + x_2$ s.t. $2x_1+x_2 \\ge 2$ and $x_1+x_2 \\ge 3$ ($x_1,x_2 \\ge 0$), what is the solution? And what if the 1st constraint flips to $2x_1+x_2 \\le 2$?',
    options: [
      { id: 'A', textAr: 'أولاً غير محدود (Unbounded)؛ وثانياً غير ممكن (Infeasible)', textEn: 'First Unbounded; second Infeasible' },
      { id: 'B', textAr: 'أولاً وحيد؛ وثانياً غير محدود', textEn: 'First Unique; second Unbounded' },
      { id: 'C', textAr: 'أولاً غير ممكن؛ وثانياً متعدد', textEn: 'First Infeasible; second Multiple' },
      { id: 'D', textAr: 'كلاهما حل وحيد', textEn: 'Both Unique' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الحالة 1: كلا القيدين $\\ge$ فتفتح المنطقة إلى $+\\infty$ ونحن نعظم $x_1+x_2 \\implies$ حل غير محدود (Unbounded).',
      'الحالة 2: إذا أصبح القيد $2x_1+x_2 \\le 2$ فإن أقصى مجموع ممكن له عند $(0,2)$ أو $(1,0)$ هو $x_1+x_2 \\le 2$، وهو يناقض $x_1+x_2 \\ge 3 \\implies$ منطقة فارغة (Infeasible)!',
    ],
    stepsEn: [
      'With both $\\ge$, maximizing $x_1+x_2$ grows to $+\\infty$ (Unbounded). Flipping to $2x_1+x_2 \\le 2$ forces $x_1+x_2 \\le 2$, contradicting $x_1+x_2 \\ge 3$ (Infeasible).',
    ],
    tags: ['unbounded', 'infeasible', 'high-repeat'],
  },
  {
    id: 'ch2-mid1-452-q12-17',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q12-17',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لمسألة $\\min Z = 2x_1 - 7x_2$ بشرط $x_1 + 3x_2 \\le 9$ و $x_1 - x_2 \\le 2$ و $x_1 \\le 6$ ($x_1, x_2 \\ge 0$): ما القيمة الصغرى لـ $Z$، وما الرأس الأمثل لو تحولت المسألة إلى $\\max Z = 2x_1 - 7x_2$؟',
    promptEn:
      'For $\\min Z = 2x_1 - 7x_2$ s.t. $x_1+3x_2\\le 9$, $x_1-x_2\\le 2$, $x_1\\le 6$ ($x_1,x_2\\ge 0$), find $\\min Z$ AND the optimal corner if converted to $\\max Z$:',
    options: [
      { id: 'A', textAr: '$\\min Z = -21$ عند $(0,3)$؛ ولو كانت $\\max Z$ فالأمثل عند $(2,0)$ بـ $Z=4$', textEn: '$\\min Z = -21$ at $(0,3)$; for $\\max Z$, optimal is $(2,0)$ giving $Z=4$' },
      { id: 'B', textAr: '$\\min Z = 4$ عند $(2,0)$؛ ولو $\\max$ عند $(0,3)$', textEn: '$\\min Z=4$ at $(2,0)$; max at $(0,3)$' },
      { id: 'C', textAr: '$\\min Z = -4.75$؛ ولو $\\max$ عند $(6,0)$', textEn: '$\\min Z=-4.75$; max at $(6,0)$' },
      { id: 'D', textAr: '$\\min Z = 0$؛ ولو $\\max$ عند $(3.75, 1.75)$', textEn: '$\\min Z=0$; max at $(3.75, 1.75)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'رؤوس المنطقة الممكنة: $(0,0)\\to Z=0$، $(2,0)\\to Z=4$، تقاطع (1) و(2) عند $(3.75, 1.75)\\to Z=-4.75$، و $(0,3)\\to Z=-21$.',
      'لاحظ أن $x_1 \\le 6$ قيد زائد! أصغر قيمة $-21$ عند $(0,3)$، وأكبر قيمة $4$ عند $(2,0)$.',
    ],
    stepsEn: [
      'Corners: $(0,0) \\to 0$, $(2,0) \\to 4$, $(3.75,1.75) \\to -4.75$, $(0,3) \\to -21$ ($x_1\\le 6$ is redundant). Min $= -21$ at $(0,3)$; Max $= 4$ at $(2,0)$.',
    ],
    tags: ['graphical', 'corner-point'],
  },
  {
    id: 'ch2-lec-ex1-corner',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Ex.1',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'باستخدام الطريقة البيانية لـ $\\max Z = 20x_1 + 30x_2$ بشرط $3x_1+3x_2\\le 36$، $5x_1+2x_2\\le 50$، $2x_1+6x_2\\le 60$ ($x_i\\ge 0$)، ما النقطة المثلى والقيمة العظمى؟',
    promptEn:
      'Solve graphically: $\\max Z = 20x_1 + 30x_2$ s.t. $3x_1+3x_2\\le 36$, $5x_1+2x_2\\le 50$, $2x_1+6x_2\\le 60$, $x_1,x_2\\ge 0$:',
    options: [
      { id: 'A', textAr: '$(3, 9),\\; Z = 330$', textEn: '$(3, 9),\\; Z = 330$' },
      { id: 'B', textAr: '$(10, 0),\\; Z = 200$', textEn: '$(10, 0),\\; Z = 200$' },
      { id: 'C', textAr: '$(0, 10),\\; Z = 300$', textEn: '$(0, 10),\\; Z = 300$' },
      { id: 'D', textAr: '$(26/3, 10/3),\\; Z = 273.33$', textEn: '$(26/3, 10/3),\\; Z = 273.33$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الرأس $C=(3,9)$ من تقاطع (1) و(3) يحقق $Z = 20(3)+30(9)=330$ وهي الأعلى.',
    ],
    stepsEn: [
      'Corner $C=(3,9)$ yields $\\max Z = 20(3)+30(9)=330$.',
    ],
    tags: ['graphical', 'corner-point'],
  },
  {
    id: 'ch2-lec-ex7-multiple',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Ex.7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للمسألة $\\max Z = 3x_1 + 2x_2$ بشرط $\\frac{1}{40}x_1 + \\frac{1}{60}x_2 \\le 1$ و $\\frac{1}{50}x_1 + \\frac{1}{50}x_2 \\le 1$ ($x_i \\ge 0$)، تساوي القيمة العظمى $120$ عند $(40,0)$ و $(20,30)$، مما يعني:',
    promptEn:
      'If $\\max Z = 3x_1 + 2x_2$ reaches $Z=120$ at adjacent corners $A=(40,0)$ and $B=(20,30)$, then the LP has:',
    options: [
      { id: 'A', textAr: 'عدد لا نهائي من الحلول المثلى على القطعة $AB$', textEn: 'Infinite (multiple) optimal solutions along line segment $AB$' },
      { id: 'B', textAr: 'حل غير محدود', textEn: 'Unbounded solution' },
      { id: 'C', textAr: 'حل وحيد فقط', textEn: 'Unique solution only' },
      { id: 'D', textAr: 'منطقة فارغة', textEn: 'Empty feasible region' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تساوي الهدف عند رأسين متجاورين يثبت توازي خط الهدف مع الضلع $AB$ فيكون كل جزء من القطعة حلاً أمثل بـ $Z=120$.',
    ],
    stepsEn: [
      'Adjacent tying corners imply the entire connecting segment $AB$ achieves $Z=120$.',
    ],
    tags: ['multiple-optima'],
  },
  {
    id: 'ch2-mid1-451-essay-combo',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Essay Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'بقيود $x - y \\le 1$ و $x + y \\ge 3$ ($x, y \\ge 0$)، إذا كانت دالة الهدف $\\min Z = 2x + 3y$ فما الحل الأمثل؟ وماذا لو كانت $\\min Z = 3x + 3y$؟',
    promptEn:
      'Given $x - y \\le 1$ and $x + y \\ge 3$ ($x, y \\ge 0$), find the optimum for (i) $\\min Z = 2x + 3y$ and (ii) $\\min Z = 3x + 3y$:',
    options: [
      { id: 'A', textAr: '(i) وحيد عند $(2,1)$ بـ $Z=7$؛ (ii) حلول متعددة بين $(2,1)$ و $(0,3)$ بـ $Z=9$', textEn: '(i) Unique $(2,1), Z=7$; (ii) Multiple optima along segment $(2,1)$-$(0,3), Z=9$' },
      { id: 'B', textAr: '(i) غير محدود؛ (ii) وحيد عند $(0,3)$', textEn: '(i) Unbounded; (ii) Unique $(0,3)$' },
      { id: 'C', textAr: 'كلاهما غير ممكن', textEn: 'Both infeasible' },
      { id: 'D', textAr: '(i) عند $(0,3)$ بـ $Z=9$؛ (ii) وحيد عند $(2,1)$', textEn: '(i) $(0,3), Z=9$; (ii) Unique $(2,1)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تقاطع المستقيمين $x-y=1$ و $x+y=3$ هو $A=(2,1)$ والمنطقة تتجه لأعلى إلى $(0,3)$ مفتوحة.',
      'عند $A=(2,1)$: $2(2)+3(1)=7 < 2(0)+3(3)=9$ فهي صغرى وحيدة. أما لـ $3x+3y$ فالقيمتان متساويتان $9$ على كامل الضلع $AB$!',
    ],
    stepsEn: [
      'Unbounded region has corners $A=(2,1)$ and $B=(0,3)$. For $2x+3y$, $Z(A)=7 < Z(B)=9$ (unique). For $3x+3y$, both give $9$ (multiple optima!).',
    ],
    tags: ['graphical', 'unbounded', 'multiple-optima'],
  },
  {
    id: 'ch2-mid1-451-essay4-infeasible',
    chapterId: 'ch2',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Essay Q4',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'ما حالة الحل للمسألة: $\\max Z = x + y$ بشرط $x - y \\ge 0$ و $2x - y \\le -2$ و $x, y \\ge 0$؟',
    promptEn:
      'What is the solution status of $\\max Z = x + y$ s.t. $x - y \\ge 0$, $2x - y \\le -2$, $x, y \\ge 0$?',
    options: [
      { id: 'A', textAr: 'حل غير محدود', textEn: 'Unbounded' },
      { id: 'B', textAr: 'لا يوجد حل ممكن (Infeasible) لتعارض القيود مع عدم السلبية $x, y \\ge 0$', textEn: 'Infeasible — intersection violates $x, y \\ge 0$' },
      { id: 'C', textAr: 'حل وحيد عند $(0, 2)$', textEn: 'Unique at $(0, 2)$' },
      { id: 'D', textAr: 'حلول متعددة', textEn: 'Multiple optima' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$x - y \\ge 0 \\implies y \\le x$، و $2x - y \\le -2 \\implies y \\ge 2x + 2$.',
      'إذن $2x + 2 \\le y \\le x \\implies x \\le -2 < 0$، وهو مستحيل مع $x \\ge 0 \\implies$ لا يوجد حل ممكن!',
    ],
    stepsEn: [
      '$2x + 2 \\le y \\le x$ implies $x \\le -2$, violating $x \\ge 0$, hence Infeasible!',
    ],
    tags: ['infeasible'],
  },
  {
    id: 'ch2-lec-ex3-unbounded-min',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Ex.3',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كانت منطقة الحلول الممكنة **غير محدودة** لأعلى (كما في مسائل $\\ge$) وكنا نبحث عن **أقل تكلفة** $\\min Z = 600x_1 + 400x_2$ ($x_i \\ge 0$) عند الرؤوس $(24,0), (12,4), (4,12), (0,24)$، فهل تملك المسألة حلاً أمثل؟',
    promptEn:
      'When an LPP feasible region is unbounded above ($\\ge$ constraints) and we **minimize** positive cost $Z = 600x_1 + 400x_2$ over boundary corners $(24,0), (12,4), (4,12), (0,24)$, what occurs?',
    options: [
      { id: 'A', textAr: 'نعم، يوجد حل أمثل عند أحد الرؤوس الحدودية وهو $(4, 12)$ بقيمة $\\min Z = 7200$', textEn: 'Yes — finite minimum exists at boundary corner $(4, 12)$ with $\\min Z = 7200$' },
      { id: 'B', textAr: 'دائماً تكون المسألة غير محدودة إذا كانت المنطقة مفتوحة', textEn: 'Unbounded region always makes optimum unbounded' },
      { id: 'C', textAr: 'الأمثل عند $(0,0)$', textEn: 'Optimal at $(0,0)$' },
      { id: 'D', textAr: 'لا يوجد حل ممكن', textEn: 'Infeasible' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'المنطقة غير محدودة لأعلى ولكننا نصغر ($\\min Z$) بمعاملات موجبة، فتتحدد الصغرى بالرؤوس السفلية: $Z(24,0)=14400,\\; Z(12,4)=8800,\\; Z(4,12)=7200,\\; Z(0,24)=9600$.',
    ],
    stepsEn: [
      'Unboundedness upward does not stop minimization: evaluating boundary vertices gives minimum $7200$ at $(4, 12)$.',
    ],
    trapAr: 'لا تخلط بين "منطقة غير محدودة" و"حل غير محدود"! منطقة مفتوحة لأعلى مع Min Z تعطي حلاً منتهياً عادياً.',
    trapEn: 'Unbounded region $\\ne$ unbounded solution when minimizing positive costs.',
    tags: ['graphical', 'unbounded'],
  },
  {
    id: 'ch2-convex-set-property',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Convexity',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'أي خاصية هندسية تتحقق دائماً لمنطقة الحلول الممكنة في أي مسألة برمجة خطية؟',
    promptEn: 'Which geometric property ALWAYS holds for the feasible region of any LPP?',
    options: [
      { id: 'A', textAr: 'تشكل مجموعة محدبة (Convex Set)', textEn: 'It forms a Convex Set' },
      { id: 'B', textAr: 'تشكل مجموعة غير محدبة', textEn: 'Non-convex set' },
      { id: 'C', textAr: 'تكون مغلقة ومحدودة دائماً', textEn: 'Always compact/bounded' },
      { id: 'D', textAr: 'تحوي دائماً نقطة الأصل $(0,0)$', textEn: 'Always contains $(0,0)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'القطعة المستقيمة الواصلة بين أي نقطتين ممكنتين تقع بالكامل داخل المنطقة الممكنة (مجموعة محدبة).',
    ],
    stepsEn: [
      'Line segments joining any two feasible points remain inside the feasible region (convex set).',
    ],
    tags: ['convexity'],
  },
  {
    id: 'ch2-lec-ex6-unbounded',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Ex.6',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في المثال $\\max Z = 2x_1 - x_2$ بشرط $x_1 - x_2 \\le 1$ و $2x_1 + x_2 \\ge 6$ ($x_1, x_2 \\ge 0$)، لماذا الحل غير محدود (Unbounded)؟',
    promptEn:
      'In $\\max Z = 2x_1 - x_2$ s.t. $x_1 - x_2 \\le 1$, $2x_1 + x_2 \\ge 6$, $x_1, x_2 \\ge 0$, why is the solution Unbounded?',
    options: [
      { id: 'A', textAr: 'لأن المنطقة مفتوحة إلى $+\\infty$ و $Z$ يزداد بلا حد كلما زادت $x_1$ ضمن المنطقة', textEn: 'Feasible region is unbounded and $Z$ grows indefinitely as $x_1$ increases' },
      { id: 'B', textAr: 'لأن $x_2$ معاملها سالب فقط', textEn: 'Because $x_2$ coeff is negative only' },
      { id: 'C', textAr: 'لأن القيود متناقضة', textEn: 'Constraints contradict' },
      { id: 'D', textAr: 'لوجود رأسين متساويين', textEn: 'Two corners tie' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'من $(3,3)$ فصاعداً على الشعاع $x_1=x_2 \\to \\infty$ تتحقق كل القيود وتتزايد $Z = x_1 \\to +\\infty$.',
    ],
    stepsEn: [
      'Moving along $x_1=x_2 \\to +\\infty$ preserves feasibility while $Z=2x_1-x_2=x_1 \\to +\\infty$.',
    ],
    tags: ['unbounded'],
  },
  {
    id: 'ch2-equality-constraint-line',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Exer. 1',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'في المسألة البيانية $\\min Z = 3x_1 + 2x_2$ بشرط $x_1 + x_2 = 5$، $x_1 \\le 4$، $x_2 \\ge 2$ ($x_1, x_2 \\ge 0$): ما الحل الأمثل؟',
    promptEn:
      'Solve graphically: $\\min Z = 3x_1 + 2x_2$ s.t. $x_1 + x_2 = 5$, $x_1 \\le 4$, $x_2 \\ge 2$, $x_1, x_2 \\ge 0$:',
    options: [
      { id: 'A', textAr: '$(0, 5),\\; Z = 10$', textEn: '$(0, 5),\\; Z = 10$' },
      { id: 'B', textAr: '$(3, 2),\\; Z = 13$', textEn: '$(3, 2),\\; Z = 13$' },
      { id: 'C', textAr: '$(4, 1),\\; Z = 14$', textEn: '$(4, 1),\\; Z = 14$' },
      { id: 'D', textAr: 'لا يوجد حل ممكن', textEn: 'Infeasible' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'القيد $= 5$ يحصر الحل على القطعة المستقيمة $x_1+x_2=5$ بين $x_2=2 \\implies (3,2)$ و $x_1=0 \\implies (0,5)$ (حيث $x_1\\le 4$ محققة عندهما، و $(4,1)$ مرفوض لأن $x_2<2$).',
      '$Z(0,5) = 10 < Z(3,2) = 13 \\implies$ الصغرى عند $(0,5)$.',
    ],
    stepsEn: [
      'Equality restricts feasibility to segment from $(0,5)$ to $(3,2)$ ($(4,1)$ violates $x_2\\ge 2$). $Z(0,5)=10 < Z(3,2)=13$.',
    ],
    tags: ['graphical', 'equality-constraint'],
  },
  {
    id: 'ch2-iso-profit-direction',
    chapterId: 'ch2',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Iso-profit Method',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'في طريقة خط تساوي الربح (Iso-profit line) لتعظيم $Z = c_1 x_1 + c_2 x_2$ ($c_1, c_2 > 0$)، كيف نحدد النقطة المثلى هندسياً؟',
    promptEn:
      'In the iso-profit line method for maximizing $Z = c_1 x_1 + c_2 x_2$ ($c_1, c_2 > 0$), how is the optimum identified?',
    options: [
      { id: 'A', textAr: 'تحريك خط $Z$ موازياً في اتجاه التزايد حتى يمس آخر نقطة ممكنة قبل مغادرة المنطقة', textEn: 'Shift the line parallel in the increasing-$Z$ direction until the last feasible corner touched' },
      { id: 'B', textAr: 'تحريك خط $Z$ نحو نقطة الأصل $(0,0)$', textEn: 'Shift toward $(0,0)$' },
      { id: 'C', textAr: 'اختيار أول نقطة تقاطع عشوائية', textEn: 'Pick any interior point' },
      { id: 'D', textAr: 'جعل الخط عمودياً على محور $x_1$', textEn: 'Make line perpendicular to $x_1$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في التعظيم نزيح الخط موازياً في اتجاه زيادة $Z$ (بعيداً عن الأصل إذا $c_1, c_2 > 0$) حتى آخر نقطة يلمسها في المنطقة المظللة.',
    ],
    stepsEn: [
      'Move parallel in increasing $Z$ direction; the last corner point touched in the feasible polygon is optimal.',
    ],
    tags: ['iso-profit'],
  },
];
