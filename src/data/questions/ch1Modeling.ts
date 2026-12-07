import type { McqQuestion } from '../../types';

/**
 * Chapter 1: LP Modeling & Formulation (Block 1 — Midterm 1)
 * Extracted from Mid1 451, Mid1 452, Mid1 Comp 451, & official Ch.1 lectures.
 */
export const CH1_MODELING_QUESTIONS: McqQuestion[] = [
  {
    id: 'ch1-mid1-452-ww2',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'ظهر علم بحوث العمليات (Operations Research) كتخصص منظم لأول مرة خلال:',
    promptEn: 'The science of Operations Research first emerged as a formal discipline during:',
    options: [
      { id: 'A', textAr: 'الحرب العالمية الأولى (World War I)', textEn: 'World War I' },
      { id: 'B', textAr: 'الحرب العالمية الثانية (World War II)', textEn: 'World War II' },
      { id: 'C', textAr: 'الحرب العالمية الثالثة', textEn: 'World War III' },
      { id: 'D', textAr: 'لا توجد إجابة صحيحة', textEn: 'No answer' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'نشأت بحوث العمليات علمياً خلال الحرب العالمية الثانية عند تشكيل فرق علمية لتحليل العمليات العسكرية وتوزيع الموارد.',
    ],
    stepsEn: [
      'Operations Research originated during World War II to optimize military logistics and resource allocation.',
    ],
    tags: ['history', 'mid1'],
  },
  {
    id: 'ch1-mid1-452-infeasible-def',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q2',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'الحل الذي لا يحقق قيداً واحداً على الأقل من قيود مسألة البرمجة الخطية يُسمى:',
    promptEn: 'A solution that violates at least one constraint in a linear programming problem is called:',
    options: [
      { id: 'A', textAr: 'حلاً سالباً (Negative solution)', textEn: 'A negative solution' },
      { id: 'B', textAr: 'حلاً ممكناً (Feasible solution)', textEn: 'A feasible solution' },
      { id: 'C', textAr: 'حلاً أمثل (Optimal solution)', textEn: 'An optimal solution' },
      { id: 'D', textAr: 'حلاً غير ممكن (Infeasible solution)', textEn: 'An infeasible solution' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'بالتعريف: أي متجه يحقق جميع القيود وعدم السلبية هو حل ممكن؛ وإذا أخلّ بقيد واحد على الأقل فهو غير ممكن (Infeasible).',
    ],
    stepsEn: [
      'Violating even a single constraint disqualifies a vector from feasibility (Infeasible solution).',
    ],
    tags: ['definitions'],
  },
  {
    id: 'ch1-mid1-451-min-costs',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q4 / Mid1 452 Q3',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'في أيٍّ من الحالات التالية نقوم **بتصغير** (Minimize) دالة الهدف بدلاً من تعظيمها؟',
    promptEn: 'In which of the following cases do we **minimize** (not maximize) the objective function of an LPP?',
    options: [
      { id: 'A', textAr: 'الأرباح (Profits)', textEn: 'Profits' },
      { id: 'B', textAr: 'التكاليف (Costs)', textEn: 'Costs' },
      { id: 'C', textAr: 'المبيعات (Sales)', textEn: 'Sales' },
      { id: 'D', textAr: 'المساهمة الحدية (Contribution)', textEn: 'Contribution' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'المبيعات والأرباح والمساهمات يُراد تعظيمها (Maximize)، بينما التكاليف والوقت الضائع والخسائر يُراد تصغيرها (Minimize).',
    ],
    stepsEn: [
      'Sales, profits, and contribution margins are maximized, whereas Costs are minimized.',
    ],
    tags: ['objective', 'high-repeat'],
  },
  {
    id: 'ch1-mid1-451-optimal-def',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'يُقال للحل إنه حل ........ إذا حقق الشروط والقيود **وحسّن دالة الهدف لأفضل قيمة ممكنة**:',
    promptEn: 'A solution is said to be a(n) ........ solution if it satisfies all constraints AND optimizes the objective function:',
    options: [
      { id: 'A', textAr: 'أمثل (Optimal)', textEn: 'Optimal' },
      { id: 'B', textAr: 'أساسي فقط (Basic)', textEn: 'Basic' },
      { id: 'C', textAr: 'غير أساسي (Non-basic)', textEn: 'Non-basic' },
      { id: 'D', textAr: 'غير ممكن (Infeasible)', textEn: 'Infeasible' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الجمع بين الإمكانية (تحقيق القيود) وأمثلية الهدف يعرّف الحل الأمثل (Optimal solution).',
    ],
    stepsEn: [
      'Feasibility + optimizing the objective defines an Optimal solution.',
    ],
    tags: ['definitions'],
  },
  {
    id: 'ch1-mid1-451-pens-pencils',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q6',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'سعر $5$ أقلام حبر يساوي تكلفة متاحة بحيث كل قلم يكلف $5$ ريال وكل قلم رصاص يكلف $8$ ريال، أو بتعبير الاختبار: «إذا كان لدي $100$ ريال وأردت تعظيم مجموع عدد الأقلام ($x$) وأقلام الرصاص ($y$) بشرط عدم تجاوز الميزانية بحيث معامل $x$ هو $5$ ومعامل $y$ هو $8$» فالصياغة هي:',
    promptEn:
      'Pens ($x$) cost SR 5 each and pencils ($y$) cost SR 8 each. To maximize total number of pens and pencils bought with a budget of SR 100, the model is:',
    options: [
      { id: 'A', textAr: '$\\max (x+y)$ بشرط $5x+8y \\le 100$', textEn: '$\\max (x+y)$ s.t. $5x+8y \\le 100$' },
      { id: 'B', textAr: '$\\max (x+y)$ بشرط $5x+8y \\ge 100$', textEn: '$\\max (x+y)$ s.t. $5x+8y \\ge 100$' },
      { id: 'C', textAr: '$\\max (5x+8y)$ بشرط $x+y = 100$', textEn: '$\\max (5x+8y)$ s.t. $x+y = 100$' },
      { id: 'D', textAr: '$\\max (x+y)$ بشرط $x/5 + y/8 \\le 100$', textEn: '$\\max (x+y)$ s.t. $x/5 + y/8 \\le 100$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'المطلوب تعظيم عدد الوحدات $x + y$ ضمن ميزانية لا تتجاوز $100$: $5x + 8y \\le 100$.',
    ],
    stepsEn: [
      'Maximize item count $x+y$ subject to budget limit $5x+8y \\le 100$.',
    ],
    tags: ['formulation'],
  },
  {
    id: 'ch1-mid1-451-shifts-hours',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q10',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'يتطلب المنتج $A$ ($x$) ساعتين، والمنتج $B$ ($y$) $3$ ساعات، والمنتج $C$ ($z$) $4$ ساعات. يعمل المصنع $6$ أيام في الأسبوع بوردية واحدة مدتها $8$ ساعات يومياً. ما قيد ساعات العمل الأسبوعي؟',
    promptEn:
      'Products A ($x$), B ($y$), C ($z$) need $2, 3, 4$ hrs respectively. A factory operates $6$ days/week for one $8$-hr shift/day. Which constraint models weekly labor hours?',
    options: [
      { id: 'A', textAr: '$2x + 3y + 4z \\le 56$', textEn: '$2x + 3y + 4z \\le 56$' },
      { id: 'B', textAr: '$2x + 3y + 4z \\ge 4/3$', textEn: '$2x + 3y + 4z \\ge 4/3$' },
      { id: 'C', textAr: '$2x + 3y + 4z \\ge 48$', textEn: '$2x + 3y + 4z \\ge 48$' },
      { id: 'D', textAr: '$2x + 3y + 4z \\le 48$', textEn: '$2x + 3y + 4z \\le 48$' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'إجمالي الساعات المتاحة أسبوعياً $= 6 \\times 8 = 48$ ساعة، والمستهلك لا يتجاوزها: $2x + 3y + 4z \\le 48$.',
    ],
    stepsEn: [
      'Weekly capacity $= 6 \\times 8 = 48$ hours, so $2x + 3y + 4z \\le 48$.',
    ],
    tags: ['formulation', 'constraints'],
  },
  {
    id: 'ch1-mid1-451-medicine',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q11-14',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'تحتاج مريضة يومياً على الأقل $100\\text{ mg}$ حديد و $150\\text{ mg}$ زنك. كل قرص ($x$) يحتوي $30\\text{ mg}$ حديد و $45\\text{ mg}$ زنك بسعر $3$ ريال، وكل كبسولة ($y$) تحتوي $20\\text{ mg}$ حديد و $15\\text{ mg}$ زنك بسعر $2$ ريال. ما دالة الهدف وقيد الحديد المختصر؟',
    promptEn:
      'A patient needs at least $100\\text{ mg}$ Iron daily. Each tablet ($x$, SR 3) provides $30\\text{ mg}$ Iron and each capsule ($y$, SR 2) provides $20\\text{ mg}$ Iron. Pick the objective and simplified Iron constraint:',
    options: [
      { id: 'A', textAr: '$\\min Z = 3x + 2y,\\; 3x + 2y \\ge 10$', textEn: '$\\min Z = 3x + 2y,\\; 3x + 2y \\ge 10$' },
      { id: 'B', textAr: '$\\min Z = 3x + 2y,\\; 3x + 2y \\le 10$', textEn: '$\\min Z = 3x + 2y,\\; 3x + 2y \\le 10$' },
      { id: 'C', textAr: '$\\max Z = 3x + 2y,\\; 3x + y \\ge 10$', textEn: '$\\max Z = 3x + 2y,\\; 3x + y \\ge 10$' },
      { id: 'D', textAr: '$\\min Z = 2x + 3y,\\; 8x + 5y \\ge 20$', textEn: '$\\min Z = 2x + 3y,\\; 8x + 5y \\ge 20$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'نريد تصغير التكلفة: $\\min Z = 3x + 2y$.',
      'قيد الحديد: $30x + 20y \\ge 100$ وبقسمة الطرفين على $10$ يصبح $3x + 2y \\ge 10$.',
    ],
    stepsEn: [
      'Minimize cost: $\\min Z = 3x + 2y$. Iron constraint $30x+20y \\ge 100$ simplifies by dividing by $10$ to $3x + 2y \\ge 10$.',
    ],
    tags: ['formulation', 'diet-problem'],
  },
  {
    id: 'ch1-mid1-452-watches',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 452 Q6-11',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'تنتج شركة 3 أنواع ساعات ($x_1, x_2, x_3$) بأرباح $(800, 1350, 1115)$ ريال. إجمالي الإنتاج لا يقل عن $900$ ساعة، ونسبة النوع الثاني $x_2$ يجب ألا تتجاوز $15\\%$ من مجموع إنتاج النوعين الآخرين. ما هذان القيدان؟',
    promptEn:
      'A watch firm produces 3 types ($x_1, x_2, x_3$). Total output must be at least $900$, and $x_2$ must not exceed $15\\%$ of the total production of the OTHER two types. Write these two constraints:',
    options: [
      { id: 'A', textAr: '$x_1+x_2+x_3 \\ge 900$ و $x_2 \\le 0.15(x_1 + x_3)$', textEn: '$x_1+x_2+x_3 \\ge 900$ and $x_2 \\le 0.15(x_1 + x_3)$' },
      { id: 'B', textAr: '$x_1+x_2+x_3 \\le 900$ و $x_2 \\le 0.15(x_1+x_2+x_3)$', textEn: '$x_1+x_2+x_3 \\le 900$ and $x_2 \\le 0.15(x_1+x_2+x_3)$' },
      { id: 'C', textAr: '$x_1+x_2+x_3 \\ge 900$ و $x_2 \\ge 0.15(x_1+x_3)$', textEn: '$x_1+x_2+x_3 \\ge 900$ and $x_2 \\ge 0.15(x_1+x_3)$' },
      { id: 'D', textAr: '$x_2 \\le 0.15(x_1 + x_2 + x_3)$', textEn: '$x_2 \\le 0.15(x_1 + x_2 + x_3)$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '"على الأقل $900$" $\\implies x_1+x_2+x_3 \\ge 900$.',
      '"لا تتجاوز $15\\%$ من مجموع النوعين الآخرين" $\\implies x_2 \\le 0.15(x_1 + x_3)$ (انتبه: النوعين الآخرين لا يشمل $x_2$!).',
    ],
    stepsEn: [
      'At least 900 gives $x_1+x_2+x_3 \\ge 900$; "15% of the other two types" excludes $x_2$, giving $x_2 \\le 0.15(x_1+x_3)$.',
    ],
    trapAr: 'انتبه لعبارة "من النوعين الآخرين" (the other types) مقابل "من الإجمالي الكلي"!',
    trapEn: 'Read "other two types" carefully — do not include $x_2$ on the RHS!',
    tags: ['formulation', 'ratio-constraint'],
  },
  {
    id: 'ch1-comp-451-pct',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 Comp 451 Q5-6',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كان عدد الوحدات المصنوعة من المنتج $A$ ($x_1$) على الأقل مساوياً لمجموع المنتجين $B$ و $C$ ($x_2+x_3$)، فإن هذا القيد يُكتب على الصورة:',
    promptEn:
      'If the number of units made of product $A$ ($x_1$) is at least the same as products $B$ ($x_2$) and $C$ ($x_3$) combined, how can this constraint be written?',
    options: [
      { id: 'A', textAr: '$x_1 + x_2 \\le x_3$', textEn: '$x_1 + x_2 \\le x_3$' },
      { id: 'B', textAr: '$x_1 - x_2 \\ge x_3$ (أي $x_1 \\ge x_2 + x_3$)', textEn: '$x_1 - x_2 \\ge x_3$ (i.e. $x_1 \\ge x_2 + x_3$)' },
      { id: 'C', textAr: '$x_1 - x_2 \\le x_3$', textEn: '$x_1 - x_2 \\le x_3$' },
      { id: 'D', textAr: '$x_1 + x_2 \\ge x_3$', textEn: '$x_1 + x_2 \\ge x_3$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$x_1 \\ge x_2 + x_3 \\iff x_1 - x_2 \\ge x_3$ (مطابق لسؤال 5 في التعويضي!).',
    ],
    stepsEn: [
      '$x_1 \\ge x_2 + x_3$ rearranges directly to $x_1 - x_2 \\ge x_3$.',
    ],
    tags: ['formulation', 'algebra'],
  },
  {
    id: 'ch1-comp-451-steel-cost',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 Comp 451 Q2-4',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'تنتج شركة 3 منتجات ($x_1, x_2, x_3$) بأزمنة $(7, 10, 5)$ دقيقة وتكاليف $(8, 12, 7)$ ريال. الوقت اليومي المتاح $960$ دقيقة والميزانية $45{,}000$ ريال لتصغير التكلفة الكلية. ما دالة الهدف وقيد الوقت؟',
    promptEn:
      'Three products take $(7, 10, 5)$ minutes and cost SR $(8, 12, 7)$ each. Daily available time is $960$ min and budget SR $45,000$. Pick the Min Cost objective and time constraint:',
    options: [
      { id: 'A', textAr: '$\\min Z = 8x_1+12x_2+7x_3,\\; 7x_1+10x_2+5x_3 \\le 960$', textEn: '$\\min Z = 8x_1+12x_2+7x_3,\\; 7x_1+10x_2+5x_3 \\le 960$' },
      { id: 'B', textAr: '$\\min Z = 7x_1+10x_2+5x_3,\\; 8x_1+12x_2+7x_3 \\ge 45000$', textEn: '$\\min Z = 7x_1+10x_2+5x_3,\\; 8x_1+12x_2+7x_3 \\ge 45000$' },
      { id: 'C', textAr: '$\\max Z = 8x_1+12x_2+7x_3,\\; 7x_1+10x_2+5x_3 \\le 960$', textEn: '$\\max Z = 8x_1+12x_2+7x_3,\\; 7x_1+10x_2+5x_3 \\le 960$' },
      { id: 'D', textAr: '$\\min Z = 15x_1+22x_2+12x_3$', textEn: '$\\min Z = 15x_1+22x_2+12x_3$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'دالة الهدف للتكاليف $\\min Z = 8x_1+12x_2+7x_3$، وقيد الزمن المتاح $7x_1+10x_2+5x_3 \\le 960$.',
    ],
    stepsEn: [
      'Minimize cost $8x_1+12x_2+7x_3$ subject to time $7x_1+10x_2+5x_3 \\le 960$.',
    ],
    tags: ['formulation'],
  },
  {
    id: 'ch1-mid1-451-profit-cost-obj',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q8',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا حقق المنتج $A$ ($x$) ربحاً قدره $75$ ريالاً للوحدة، بينما **يكلف** المنتج $B$ ($y$) $50$ ريالاً للوحدة، فما الصيغة الصحيحة لدالة تعظيم صافي الربح؟',
    promptEn:
      'If product $A$ ($x$) contributes SR 75 **profit** per unit while product $B$ ($y$) **costs** SR 50 per unit, how is net objective $Z$ written?',
    options: [
      { id: 'A', textAr: '$\\min Z = -75x - 50y$', textEn: '$\\min Z = -75x - 50y$' },
      { id: 'B', textAr: '$\\max Z = 75x + 50y$', textEn: '$\\max Z = 75x + 50y$' },
      { id: 'C', textAr: '$\\max Z = 75x - 50y$', textEn: '$\\max Z = 75x - 50y$' },
      { id: 'D', textAr: '$\\max Z = 25x + 25y$', textEn: '$\\max Z = 25x + 25y$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      'صافي الربح = الإيراد/الربح ($+75x$) مطروحاً منه التكلفة ($-50y$): $\\max Z = 75x - 50y$.',
    ],
    stepsEn: [
      'Net profit subtracts cost from contribution: $\\max Z = 75x - 50y$.',
    ],
    tags: ['objective'],
  },
  {
    id: 'ch1-mid1-451-pocket-money',
    chapterId: 'ch1',
    sourceTag: 'past_exam',
    sourceExam: 'Mid1 451 Q7',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'إذا كان مصروفك اليومي المتاح هو $100$ ريال، وأنك تنفق $x$ ريال يومياً، فإن هذا القيد يُصاغ كالتالي:',
    promptEn: 'Your maximum daily pocket money is SR 100, and you spend SR $x$ per day. How is this formulated?',
    options: [
      { id: 'A', textAr: '$\\max 100x$', textEn: '$\\max 100x$' },
      { id: 'B', textAr: '$\\min 100x$', textEn: '$\\min 100x$' },
      { id: 'C', textAr: '$x \\ge 100$', textEn: '$x \\ge 100$' },
      { id: 'D', textAr: '$x \\le 100$', textEn: '$x \\le 100$' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'الإنفاق $x$ لا يتعدى الحد المتاح $100$ ريال $\\implies x \\le 100$.',
    ],
    stepsEn: [
      'Daily spending $x$ cannot exceed SR 100: $x \\le 100$.',
    ],
    tags: ['constraints'],
  },
  {
    id: 'ch1-basic-sol-ex',
    chapterId: 'ch1',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Slides p.7',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للنظام $x_1 + 2x_2 - x_3 = 1$ و $2x_1 - x_2 + x_3 = -1$: إذا وضعنا $x_3 = 0$ كمتغير غير أساسي، فهل الحل الأساسي الناتج حل أساسي **ممكن** (BFS)؟',
    promptEn:
      'For $x_1 + 2x_2 - x_3 = 1$ and $2x_1 - x_2 + x_3 = -1$, setting $x_3 = 0$ solves for $(x_1, x_2, x_3) = (-1/5, 3/5, 0)$. Is this a Basic Feasible Solution (BFS)?',
    options: [
      { id: 'A', textAr: 'نعم، لأنه حل أساسي', textEn: 'Yes, because it is basic' },
      { id: 'B', textAr: 'لا، هو حل أساسي غير ممكن لأن $x_1 = -1/5 < 0$ يخل بعدم السلبية', textEn: 'No — it is an infeasible basic solution because $x_1 = -1/5 < 0$' },
      { id: 'C', textAr: 'لا، لأن $x_3 = 0$', textEn: 'No, because $x_3=0$' },
      { id: 'D', textAr: 'نعم وهو حل أمثل', textEn: 'Yes, and optimal' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'بجمع المعادلتين عند $x_3=0$ نحصل على $3x_1+x_2=0$ أو بحلها: $x_1=-1/5, x_2=3/5$. بما أن $x_1 < 0$ فالحل لا يحقق $x_i \\ge 0$ فهو غير ممكن.',
    ],
    stepsEn: [
      '$x_1 = -1/5 < 0$ violates non-negativity $x_i \\ge 0$, so it is a Basic Solution but NOT a Basic Feasible Solution.',
    ],
    tags: ['basic-solution', 'feasibility'],
  },
  {
    id: 'ch1-lec-ex4-sol',
    chapterId: 'ch1',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Ex.4',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في نموذج $\\max Z = 5x_1 + 4x_2$ بشرط $1.5x_1 + 2.5x_2 \\le 80$ و $2x_1 + 1.5x_2 \\le 70$ ($x_i \\ge 0$)، ما عدد وحدات $A$ و $B$ التي تعظّم الربح الأسبوعي؟',
    promptEn:
      'Solving $\\max Z = 5x_1 + 4x_2$ s.t. $1.5x_1+2.5x_2 \\le 80$ and $2x_1+1.5x_2 \\le 70$ ($x_i\\ge 0$), find optimal $(x_1, x_2)$ and max $Z$:',
    options: [
      { id: 'A', textAr: '$(20, 20),\\; Z = 180$', textEn: '$(20, 20),\\; Z = 180$' },
      { id: 'B', textAr: '$(35, 0),\\; Z = 175$', textEn: '$(35, 0),\\; Z = 175$' },
      { id: 'C', textAr: '$(0, 32),\\; Z = 128$', textEn: '$(0, 32),\\; Z = 128$' },
      { id: 'D', textAr: '$(25, 15),\\; Z = 185$', textEn: '$(25, 15),\\; Z = 185$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تقاطع القيدين: $1.5(20)+2.5(20)=80$ و $2(20)+1.5(20)=70 \\implies (20,20)$ مع $Z = 5(20)+4(20) = 180$.',
    ],
    stepsEn: [
      'Intersection of both constraints occurs at $(20, 20)$, giving $Z = 5(20)+4(20)=180 > 175 > 128$.',
    ],
    tags: ['formulation', 'corner-point'],
  },
  {
    id: 'ch1-nonneg-requirement',
    chapterId: 'ch1',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.1 Standard LPP',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'ما الشرط الأساسي لكي يُعد النموذج برنامجاً خطياً (LPP) قياسياً صحيحاً؟',
    promptEn: 'Which condition is essential for a mathematical optimization problem to be a Linear Programming Problem (LPP)?',
    options: [
      { id: 'A', textAr: 'أن تكون دالة الهدف وجميع القيود دوال خطية من الدرجة الأولى في متغيرات القرار', textEn: 'Both objective function and all constraints must be linear functions of decision variables' },
      { id: 'B', textAr: 'أن تحتوي دالة الهدف على حدود تربيعية $x_1^2$', textEn: 'Objective contains quadratic terms $x_1^2$' },
      { id: 'C', textAr: 'أن يكون عدد المتغيرات $2$ فقط دائماً', textEn: 'Only 2 variables always allowed' },
      { id: 'D', textAr: 'أن تكون جميع القيود من نوع $=$ فقط', textEn: 'All constraints must be equalities' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'ملاحظة الشرائح الأساسية: $Z$ وجميع دوال القيود $g_j(x_1,\\dots,x_n)$ يجب أن تكون دوال خطية.',
    ],
    stepsEn: [
      'All objective and constraint expressions must be strictly linear in the decision variables.',
    ],
    tags: ['definitions'],
  },
];
