import type { McqQuestion } from '../../types';

/**
 * Chapter 7: Nonlinear Optimality in One Dimension (Block 3 — Final Exam Priority)
 * Covers 100% of KSU Lecture 8 slides, Exercise_7_0 (Q1, Q2, Q3, Q4, HW), & verified exam drills.
 * Note: Golden Section Search & Fibonacci Search are NOT in OR 122 scope.
 */
export const CH7_NONLINEAR_QUESTIONS: McqQuestion[] = [
  // ---- Exercise_7_0 Q4 (Official KSU MCQs!) ----
  {
    id: 'ch7-ex7-q4-1',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q4.1',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'للدالة $f(x) = -4x^3 + 5x^2$، النقطة $x = 1$ تُصنَّف على أنها:',
    promptEn: 'For the function $f(x) = -4x^3 + 5x^2$, the point $x = 1$ is a:',
    options: [
      { id: 'A', textAr: 'نقطة صغرى (Minimum point)', textEn: 'Minimum point' },
      { id: 'B', textAr: 'جذر للدالة (Root point)', textEn: 'Root point' },
      { id: 'C', textAr: 'نقطة عظمى (Maximum point)', textEn: 'Maximum point' },
      { id: 'D', textAr: 'نقطة ثابتة (Fixed point)', textEn: 'Fixed point' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      'نحسب قيمة الدالة عند $x=1$: $f(1) = -4(1)^3 + 5(1)^2 = 1 = x$.',
      'إذن $f(1) = 1$، وهو التعريف الدقيق للنقطة الثابتة ($f(x) = x$).',
      '(التحقق من المشتقة: $f\'(1) = -12 + 10 = -2 \\neq 0$، فليست ساكنة ولا عظمى ولا صغرى).',
    ],
    stepsEn: [
      'Evaluate $f(1) = -4(1)^3 + 5(1)^2 = 1 = x$, so $x=1$ satisfies $f(x)=x$ (Fixed point).',
      'Meanwhile $f\'(1) = -12 + 10 = -2 \\neq 0$ and $f(1) \\neq 0$.',
    ],
    trapAr: 'لا تفترض أن كل نقطة تُسأل عنها هي صغرى أو عظمى — اختبر $f(x)=0$ و $f(x)=x$ و $f\'(x)=0$ بالترتيب!',
    trapEn: 'Always test $f(x)=0$ (root), $f(x)=x$ (fixed), and $f\'(x)=0$ (stationary) before classifying!',
    tags: ['fixed-point', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-q4-2',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q4.2',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'للدالة $f(x) = -4x^3 + 5x^2$، النقطة $x = \\frac{5}{6}$ تُصنَّف على أنها:',
    promptEn: 'For the function $f(x) = -4x^3 + 5x^2$, the point $x = \\frac{5}{6}$ is a:',
    options: [
      { id: 'A', textAr: 'نقطة انقلاب (Inflection point)', textEn: 'Inflection point' },
      { id: 'B', textAr: 'نقطة عظمى (Maximum point)', textEn: 'Maximum point' },
      { id: 'C', textAr: 'نقطة سرج (Saddle point)', textEn: 'Saddle point' },
      { id: 'D', textAr: 'نقطة صغرى (Minimum point)', textEn: 'Minimum point' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f\'(x) = -12x^2 + 10x = 2x(-6x + 5) \\implies f\'(5/6) = 0$ (نقطة ساكنة).',
      'المشتقة الثانية: $f\'\'(x) = -24x + 10 \\implies f\'\'(5/6) = -24(\\frac{5}{6}) + 10 = -20 + 10 = -10 < 0$.',
      'بما أن $f\'=0$ و $f\'\'<0$، فهي نقطة عظمى محلية (Maximum point).',
    ],
    stepsEn: [
      '$f\'(x) = -12x^2 + 10x = 0$ gives $x = 5/6$.',
      'Since $f\'\'(5/6) = -24(5/6) + 10 = -10 < 0$, $x=5/6$ is a local Maximum point.',
    ],
    tags: ['maximum', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-q4-3',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q4.3',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'للدالة $f(x) = -4x^3 + 5x^2$، النقطة $x = 0$ تُصنَّف على أنها:',
    promptEn: 'For the function $f(x) = -4x^3 + 5x^2$, the point $x = 0$ is a:',
    options: [
      { id: 'A', textAr: 'نقطة صغرى فقط', textEn: 'Minimum point only' },
      { id: 'B', textAr: 'جذر فقط', textEn: 'Root point only' },
      { id: 'C', textAr: 'نقطة ثابتة فقط', textEn: 'Fixed point only' },
      { id: 'D', textAr: 'جميع ما سبق (All of the above)', textEn: 'All of the above' },
    ],
    correctOptionId: 'D',
    stepsAr: [
      '$f(0) = 0 \\implies$ جذر للدالة ($f(0)=0$) **وكذلك** نقطة ثابتة ($f(0)=0$).',
      '$f\'(0) = 0$ و $f\'\'(0) = 10 > 0 \\implies$ نقطة صغرى محلية أيضاً!',
      'إذن تتحقق الخيارات الثلاثة معاً $\\implies$ جميع ما سبق (D).',
    ],
    stepsEn: [
      'At $x=0$: $f(0)=0$ (both Root and Fixed point!), AND $f\'(0)=0, f\'\'(0)=10>0$ (Minimum point). Thus "All of the above"!',
    ],
    trapAr: 'سؤال خبيث ومتكرر: عندما ترى $x=0$ في دالة حدودية بدون حد ثابت، تحقق دائماً من "جميع ما سبق"!',
    trapEn: 'Classic Exercise 7 trick: check all properties at $x=0$ before picking just one!',
    tags: ['root', 'fixed-point', 'minimum', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-q4-4',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q4.4',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كان البرنامج غير الخطي هو $\\max f(x) = 4x^3 - 3x^2 + 2$ بشرط $-1 \\le x \\le 1$، فإن الحل الأمثل يتحقق عند:',
    promptEn:
      'For the 1D nonlinear program $\\max f(x) = 4x^3 - 3x^2 + 2$ subject to $-1 \\le x \\le 1$, the optimal solution is at:',
    options: [
      { id: 'A', textAr: '$x = 2$', textEn: '$x = 2$' },
      { id: 'B', textAr: '$x = 1$', textEn: '$x = 1$' },
      { id: 'C', textAr: '$x = 0$', textEn: '$x = 0$' },
      { id: 'D', textAr: '$x = 0.5$', textEn: '$x = 0.5$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f\'(x) = 12x^2 - 6x = 6x(2x - 1) = 0 \\implies$ نقاط ساكنة $x = 0, 0.5 \\in [-1, 1]$.',
      'نقارن النقاط الساكنة مع أطراف الفترة $[-1, 1]$: $f(-1) = -5$، $f(0) = 2$، $f(0.5) = 1.75$، $f(1) = 4 - 3 + 2 = 3$.',
      'أكبر قيمة هي $f(1) = 3$ عند الطرف $x = 1$!',
    ],
    stepsEn: [
      'Stationary points: $x=0, 0.5 \\in [-1, 1]$. Evaluate including endpoints: $f(-1)=-5, f(0)=2, f(0.5)=1.75, f(1)=3$. Maximum occurs at $x=1$.',
    ],
    trapAr: 'الخيار $x=0$ يعطي عظمى محلية ($2$) لكنها ليست المطلقة على $[-1,1]$ لأن الطرف $x=1$ يعطي $3$!',
    trapEn: 'Endpoint check is mandatory: $f(1)=3 > f(0)=2$.',
    tags: ['direct-method', 'endpoints', 'exercise-7'],
  },
  // ---- Exercise_7_0 Q1, Q2, Q3, HW ----
  {
    id: 'ch7-ex7-q1-bisection',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q1',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'جدول التنصيف التالي لتصغير $f(x) = x^3 - 3x + 1$ على $[0, 3]$ بدقة $\\varepsilon = 0.02$ (المشتقة $f\'(x)=3x^2-3$):',
    stemEn: 'Bisection Optimization for $\\min f(x) = x^3 - 3x + 1$ on $[0, 3]$ with $\\varepsilon = 0.02$ ($f\'(x)=3x^2-3$):',
    visual: {
      kind: 'iteration',
      method: 'bisection',
      headers: ['n', 'a', 'b', 'c=(a+b)/2', "f'(a)", "f'(b)", "f'(c)"],
      rows: [
        [1, 0, 3, 1.5, -3, 24, 3.75],
        [2, 0, 1.5, 0.75, -3, 3.75, -1.3125],
        [3, 0.75, 1.5, 1.125, -1.3125, 3.75, 0.7969],
      ],
    },
    promptAr:
      'في التكرار الرابع (التالي مباشرة في الجدول أعلاه)، ما الفترة الجديدة $[a_4, b_4]$ وما نقطة المنتصف $c_4$؟',
    promptEn:
      'In Iteration 4 (the next step of the Bisection table above), what are $[a_4, b_4]$ and $c_4$?',
    options: [
      { id: 'A', textAr: '$[0.75, 1.125],\\; c_4 = 0.9375$', textEn: '$[0.75, 1.125],\\; c_4 = 0.9375$' },
      { id: 'B', textAr: '$[1.125, 1.5],\\; c_4 = 1.3125$', textEn: '$[1.125, 1.5],\\; c_4 = 1.3125$' },
      { id: 'C', textAr: '$[0, 1.125],\\; c_4 = 0.5625$', textEn: '$[0, 1.125],\\; c_4 = 0.5625$' },
      { id: 'D', textAr: '$[0.75, 1.5],\\; c_4 = 1.125$', textEn: '$[0.75, 1.5],\\; c_4 = 1.125$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في التكرار 3 كانت $f\'(a_3) = -1.3125 < 0$ و $f\'(c_3) = +0.7969 > 0$.',
      'بما أن $f\'(a_3)\\cdot f\'(c_3) < 0$ (تغيير إشارة على $[a_3, c_3]$)، يكون الحد العلوي الجديد $b_4 = c_3 = 1.125$.',
      'إذن $[0.75, 1.125]$ و $c_4 = \\frac{0.75 + 1.125}{2} = 0.9375$.',
    ],
    stepsEn: [
      'At $n=3$: $f\'(0.75) < 0$ and $f\'(1.125) > 0$, so the root stays in $[0.75, 1.125]$ with midpoint $c_4 = 0.9375$.',
    ],
    tags: ['bisection', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-q2-newton',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q2',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    stemAr: 'جدول نيوتن-رافسون لتصغير $f(x) = x^3 - 3x + 1$ بدءاً من $x_0 = 1.5$ بدقة $\\varepsilon = 0.01$:',
    stemEn: 'Newton-Raphson Optimization for $\\min f(x) = x^3 - 3x + 1$ with $x_0 = 1.5, \\varepsilon = 0.01$:',
    visual: {
      kind: 'iteration',
      method: 'newton',
      headers: ['$n$', '$x_n$', "$f'(x_n)$", "$f''(x_n)$", '$x_{n+1}$', "$|f'(x_{n+1})|$"],
      rows: [
        [0, 1.5, 3.75, 9, 1.0833, 0.5206],
        [1, 1.0833, 0.5206, 6.4998, 1.0032, 0.0192],
      ],
    },
    promptAr:
      'باستخدام $x_{n+1} = x_n - \\frac{3x_n^2 - 3}{6x_n}$ في الخطوة $n=2$ ($x_2 = 1.0032$)، لماذا تتوقف الخوارزمية بعد حساب $x_3 \\approx 1.00001$؟',
    promptEn:
      'At $n=2$ ($x_2 = 1.0032$), why does Newton-Raphson terminate after computing $x_3 \\approx 1.00001$?',
    options: [
      { id: 'A', textAr: 'لأن $|f\'(x_3)| \\le \\varepsilon = 0.01$ يتحقق لأول مرة', textEn: 'Because $|f\'(x_3)| \\le \\varepsilon = 0.01$ holds for the first time' },
      { id: 'B', textAr: 'لأن $|f\'(x_2)| = 0.0192 \\le 0.01$', textEn: 'Because $|f\'(x_2)| = 0.0192 \\le 0.01$' },
      { id: 'C', textAr: 'لأن $f\'\'(x_2) = 0$', textEn: 'Because $f\'\'(x_2) = 0$' },
      { id: 'D', textAr: 'لأن $x_3$ خرج عن الفترة $[0, 3]$', textEn: 'Because $x_3$ leaves $[0, 3]$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'عند $x_2 = 1.0032$ كان $|f\'(1.0032)| = 0.0192 > 0.01$ فلم تتوقف.',
      'بعد حساب $x_3 = 1.0032 - \\frac{0.0192}{6.0192} \\approx 1.00001$ يصبح $|f\'(x_3)| \\approx 0.00006 \\le 0.01$ فنتوقف!',
    ],
    stepsEn: [
      'At $n=1$, $|f\'(x_2)|=0.0192 > 0.01$; after $n=2$, $|f\'(x_3)| \\approx 0.00006 \\le 0.01$, triggering stop criterion.',
    ],
    tags: ['newton-raphson', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-q3-direct',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 Q3',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'بالطريقة المباشرة [1] للدالة $f(x) = 12x^5 - 45x^4 + 40x^3 + 5$ على $[-0.44, 2]$ ($f\'(x) = 60x^2(x-2)(x-1)$)، ما القيمة العظمى المطلقة وما القيمة الصغرى المطلقة على الفترة؟',
    promptEn:
      'Using Direct Method for $f(x) = 12x^5 - 45x^4 + 40x^3 + 5$ on $[-0.44, 2]$, find Global Max and Global Min:',
    options: [
      { id: 'A', textAr: '$f_{\\max} = 12$ عند $x=1$، و $f_{\\min} = -11$ عند $x=2$', textEn: '$f_{\\max} = 12$ at $x=1$, $f_{\\min} = -11$ at $x=2$' },
      { id: 'B', textAr: '$f_{\\max} = 5$ عند $x=0$، و $f_{\\min} = -0.29$ عند $x=-0.44$', textEn: '$f_{\\max} = 5$ at $x=0$, $f_{\\min} = -0.29$ at $x=-0.44$' },
      { id: 'C', textAr: '$f_{\\max} = 12$ عند $x=1$، و $f_{\\min} = 5$ عند $x=0$', textEn: '$f_{\\max} = 12$ at $x=1$, $f_{\\min} = 5$ at $x=0$' },
      { id: 'D', textAr: 'جميع النقاط الساكنة نقاط سرج', textEn: 'All stationary points are saddle points' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'النقاط الساكنة في $[-0.44, 2]$ هي $x = 0, 1, 2$.',
      'التقييم مع الأطراف: $f(-0.44) \\approx -0.29$، $f(0) = 5$ (سرج!)، $f(1) = 12$، $f(2) = -11$.',
      'إذن $f_{\\max} = 12$ عند $x^*=1$، و $f_{\\min} = -11$ عند $x^*=2$.',
    ],
    stepsEn: [
      'Stationary points inside $[-0.44, 2]$: $x=0,1,2$. $f(-0.44)\\approx -0.29, f(0)=5, f(1)=12, f(2)=-11$. Thus Max $=12$ at $x=1$, Min $=-11$ at $x=2$.',
    ],
    tags: ['direct-method', 'saddle', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-hw-direct',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 H.W.',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة الواجب من التمرين 7: $\\max f(x) = \\frac{4}{3}x^3 - 5x^2 + 4x$ على الفترة $0 \\le x \\le 1.5$، ما الحل الأمثل بالطريقة المباشرة؟',
    promptEn:
      'From Exercise 7 Homework: find the optimal solution for $\\max f(x) = \\frac{4}{3}x^3 - 5x^2 + 4x$ on $0 \\le x \\le 1.5$:',
    options: [
      { id: 'A', textAr: '$x^* = 0.5$ مع $f_{\\max} = \\frac{11}{12} \\approx 0.9167$', textEn: '$x^* = 0.5$ with $f_{\\max} = \\frac{11}{12} \\approx 0.9167$' },
      { id: 'B', textAr: '$x^* = 2$ مع $f_{\\max} = \\frac{4}{3}$', textEn: '$x^* = 2$ with $f_{\\max} = 4/3$' },
      { id: 'C', textAr: '$x^* = 1.5$ مع $f_{\\max} = 0$', textEn: '$x^* = 1.5$ with $f_{\\max} = 0$' },
      { id: 'D', textAr: '$x^* = 0$ مع $f_{\\max} = 0$', textEn: '$x^* = 0$ with $f_{\\max} = 0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(x) = 4x^2 - 10x + 4 = 2(2x - 1)(x - 2) = 0 \\implies x = 0.5$ أو $x = 2$.',
      'نرفض $x = 2$ لأنه خارج الفترة $[0, 1.5]$!',
      'نقارن $x=0.5$ مع الأطراف: $f(0) = 0$، $f(1.5) = -0.75$، $f(0.5) = \\frac{11}{12} \\approx 0.9167$. إذن العظمى عند $x^* = 0.5$.',
    ],
    stepsEn: [
      '$f\'(x) = 4x^2 - 10x + 4 = 0 \\implies x = 0.5 \\in [0, 1.5]$ (reject $x=2$).',
      'Values: $f(0)=0, f(1.5)=-0.75, f(0.5)=11/12 \\approx 0.9167$. Global Max is at $x^*=0.5$.',
    ],
    trapAr: 'انتبه: $x=2$ نقطة ساكنة لـ $f\'(x)=0$ لكنها مرفوضة لأنها خارج الفترة المحددة $[0, 1.5]$!',
    trapEn: 'Always reject roots of $f\'(x)=0$ lying outside the domain $[a, b]$ (here $x=2 \\notin [0, 1.5]$).',
    tags: ['direct-method', 'exercise-7'],
  },
  // ---- Official Lecture 8 Concepts, Theorems & Verified Numerical Drills ----
  {
    id: 'ch7-higher-order-test-x2',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Ch.8 Slides / Seed',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'باستخدام اختبار المشتقات العليا (Higher-Order Derivative Test)، صنّف النقطة الساكنة $x_0 = 2$ للدالة $f(x) = (x - 2)^4 + 5$:',
    promptEn:
      'Using the Higher-Order Derivative Test, classify the stationary point $x_0 = 2$ of $f(x) = (x - 2)^4 + 5$:',
    options: [
      { id: 'A', textAr: 'نقطة سرج لأن $f\'\'(2) = 0$', textEn: 'Saddle point because $f\'\'(2) = 0$' },
      { id: 'B', textAr: 'نقطة صغرى محلية ($f^{(4)}(2) = 24 > 0$, رتبة زوجية موجبة)', textEn: 'Local minimum ($f^{(4)}(2)=24>0$, even & positive)' },
      { id: 'C', textAr: 'نقطة عظمى محلية لأن $n = 4$', textEn: 'Local maximum since $n = 4$' },
      { id: 'D', textAr: 'نقطة ثابتة', textEn: 'Fixed point' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f\'(2)=f\'\'(2)=f\'\'\'(2)=0$ وأول مشتقة غير صفرية هي $f^{(4)}(2) = 24 > 0$ (رتبة زوجية موجبة) $\\implies$ صغرى محلية.',
    ],
    stepsEn: [
      'First non-zero derivative is $f^{(4)}(2)=24>0$ ($n=4$ even and positive) $\\implies$ local minimum.',
    ],
    tags: ['higher-order-test'],
  },
  {
    id: 'ch7-direct-closed-endpoints',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Ch.8 Direct Method',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'باستخدام الحل المباشر [1] للدالة $f(x) = 2x^3 - 9x^2 + 12x + 1$ على $[0, 4]$، ما القيمتان الصغرى والعظمى المطلقتان؟',
    promptEn:
      'Using Direct Method for $f(x) = 2x^3 - 9x^2 + 12x + 1$ on $[0, 4]$, find global min and global max:',
    options: [
      { id: 'A', textAr: 'صغرى $f(2)=5$، عظمى $f(1)=6$', textEn: 'Global min $f(2)=5$, max $f(1)=6$' },
      { id: 'B', textAr: 'صغرى $f(0)=1$، عظمى $f(4)=33$', textEn: 'Global min $f(0)=1$, max $f(4)=33$' },
      { id: 'C', textAr: 'صغرى $f(0)=1$، عظمى $f(1)=6$', textEn: 'Global min $f(0)=1$, max $f(1)=6$' },
      { id: 'D', textAr: 'صغرى $f(2)=5$، عظمى $f(4)=33$', textEn: 'Global min $f(2)=5$, max $f(4)=33$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'النقاط الساكنة $x=1,2$: $f(1)=6, f(2)=5$؛ وعند الأطراف: $f(0)=1$ و $f(4)=33 \\implies$ المطلقتان عند الطرفين $0$ و $4$.',
    ],
    stepsEn: [
      '$f(0)=1 < f(2)=5 < f(1)=6 < f(4)=33$, so global extrema occur at endpoints $x=0, 4$.',
    ],
    tags: ['direct-method', 'endpoints'],
  },
  {
    id: 'ch7-newton-opt-quartic',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Ch.8 Newton Opt',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'بتطبيق طريقة نيوتن-رافسون **للأمثلية** لتصغير $f(x) = x^4 - 4x + 1$ بدءاً من $x_0 = 2$، ما قيمة التقريب الأول $x_1$؟',
    promptEn:
      'Using Newton-Raphson **Optimization** to minimize $f(x) = x^4 - 4x + 1$ starting at $x_0 = 2$, find $x_1$:',
    options: [
      { id: 'A', textAr: '$x_1 = \\frac{47}{28}$', textEn: '$x_1 = 47/28$' },
      { id: 'B', textAr: '$x_1 = \\frac{17}{12} \\approx 1.4167$', textEn: '$x_1 = 17/12 \\approx 1.4167$' },
      { id: 'C', textAr: '$x_1 = \\frac{2}{7}$', textEn: '$x_1 = 2/7$' },
      { id: 'D', textAr: '$x_1 = 1$', textEn: '$x_1 = 1$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f\'(x)=4x^3-4,\\; f\'\'(x)=12x^2$. عند $x_0=2$: $f\'(2)=28,\\; f\'\'(2)=48$.',
      '$x_1 = 2 - \\frac{28}{48} = \\frac{17}{12} \\approx 1.4167$.',
    ],
    stepsEn: [
      '$x_1 = x_0 - \\frac{f\'(x_0)}{f\'\'(x_0)} = 2 - \\frac{28}{48} = \\frac{17}{12} \\approx 1.4167$.',
    ],
    tags: ['newton-raphson'],
  },
  {
    id: 'ch7-saddle-vs-inflection-thm',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Theorem',
    repeatCount: 3,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'حسب مبرهنة المحاضرة الثامنة عن العلاقة بين نقطة السرج (Saddle) ونقطة الانقلاب (Inflection)، أي العبارات التالية صحيحة علمياً؟',
    promptEn:
      'According to the Ch.8 theorem relating Saddle and Inflection points, which statement is ALWAYS true?',
    options: [
      { id: 'A', textAr: 'كل نقطة سرج هي نقطة انقلاب، بينما العكس غير صحيح بالضرورة', textEn: 'Every saddle point is an inflection point, whereas the converse is NOT necessarily true' },
      { id: 'B', textAr: 'كل نقطة انقلاب هي نقطة سرج دائماً', textEn: 'Every inflection point is necessarily a saddle point' },
      { id: 'C', textAr: 'نقطة السرج لا تحقق $f\'(x_0) = 0$', textEn: 'A saddle point never satisfies $f\'(x_0)=0$' },
      { id: 'D', textAr: 'لا توجد أي علاقة بينهما', textEn: 'They are completely unrelated' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'تتحقق نقطة السرج عندما $f\'(x_0)=0$ ويتغير التقعر حول $x_0$ فهي دائماً نقطة انقلاب.',
      'أما نقطة الانقلاب مثل $f(x)=x^3+x$ عند $x=0$ ففيها $f\'\'(0)=0$ مع تغير التقعر، لكن $f\'(0)=1 \\neq 0$ فليست سرجاً!',
    ],
    stepsEn: [
      'A saddle point has $f\'(x_0)=0$ and switches concavity, so it is always an inflection point. Counterexample to converse: $f(x)=x^3+x$ at $x=0$ ($f\'(0)=1 \\neq 0$).',
    ],
    tags: ['saddle', 'inflection', 'theorem'],
  },
  {
    id: 'ch7-counterexample-x3-plus-x',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Example',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'للدالة $f(x) = x^3 + x$، النقطة $x = 0$ هي:',
    promptEn: 'For $f(x) = x^3 + x$, the point $x = 0$ is:',
    options: [
      { id: 'A', textAr: 'نقطة سرج ونقطة انقلاب معاً', textEn: 'Both a saddle and an inflection point' },
      { id: 'B', textAr: 'نقطة انقلاب وجذر للدالة، وليست نقطة سرج (لأن $f\'(0)=1 \\neq 0$)', textEn: 'An inflection point and root, NOT a saddle point ($f\'(0)=1 \\neq 0$)' },
      { id: 'C', textAr: 'نقطة صغرى محلية', textEn: 'Local minimum' },
      { id: 'D', textAr: 'نقطة عظمى محلية', textEn: 'Local maximum' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f(0) = 0$ (جذر)، و $f\'\'(x) = 6x$ تتغير إشارتها حول الصفر (انقلاب).',
      'ولكن $f\'(x) = 3x^2 + 1 \\implies f\'(0) = 1 \\neq 0$ فلا تصنف ساكنة ولا سرجاً.',
    ],
    stepsEn: [
      '$f\'\'(x)=6x$ changes sign at $0$ (inflection) and $f(0)=0$ (root), yet $f\'(0)=1 \\neq 0$, so not stationary/saddle.',
    ],
    tags: ['inflection', 'saddle'],
  },
  {
    id: 'ch7-higher-order-odd-test',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Derivative Test',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا كانت $x_0$ نقطة ساكنة ($f\'(x_0)=0$) للدالة $f(x) = 1 - x^5$ عند $x_0 = 0$، فما نوع هذه النقطة؟',
    promptEn:
      'Classify the stationary point $x_0 = 0$ for $f(x) = 1 - x^5$:',
    options: [
      { id: 'A', textAr: 'نقطة سرج / انقلاب لأن أول مشتقة غير صفرية ذات رتبة فردية ($f^{(5)}(0) = -120$, $n=5$ فردي)', textEn: 'Saddle / inflection point because first non-zero derivative has odd order ($n=5$)' },
      { id: 'B', textAr: 'نقطة عظمى محلية لأن $f^{(5)}(0) < 0$', textEn: 'Local maximum because $f^{(5)}(0) < 0$' },
      { id: 'C', textAr: 'نقطة صغرى محلية', textEn: 'Local minimum' },
      { id: 'D', textAr: 'نقطة ثابتة', textEn: 'Fixed point' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'أول مشتقة لا تساوي الصفر عند $x=0$ هي $f^{(5)}(0) = -120$ ذات الرتبة الفردية $n=5 \\implies$ نقطة سرج (وليست عظمى ولا صغرى، بغض النظر عن كون $-120 < 0$!).',
    ],
    stepsEn: [
      'First non-zero derivative is $f^{(5)}(0) = -120$: since $n=5$ is ODD, it is a saddle/inflection point regardless of sign!',
    ],
    trapAr: 'الخطأ الشهير هو النظر لإشارة $-120 < 0$ واختيار "عظمى"! الرتبة الفردية $n=5$ تعني سرج/انقلاب دائماً.',
    trapEn: 'Do not look at the sign when $n$ is ODD! Odd order ALWAYS means saddle/inflection.',
    tags: ['higher-order-test', 'saddle'],
  },
  {
    id: 'ch7-unimodal-definition',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Definitions',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'أي العبارات التالية صحيحة تماماً حول الدالة وحيدة المنوال (Unimodal Function) على فترة $[a,b]$؟',
    promptEn: 'Which statement is strictly TRUE about a Unimodal function on $[a, b]$?',
    options: [
      { id: 'A', textAr: 'تملك نقطة مثلى وحيدة (صغرى أو عظمى) وقد تكون غير متصلة أو غير قابلة للاشتقاق', textEn: 'Has a single extremum on $[a,b]$ and need NOT be continuous or differentiable' },
      { id: 'B', textAr: 'يجب أن تكون متصلة وقابلة للاشتقاق إلى ما لا نهاية', textEn: 'Must be continuous and infinitely differentiable' },
      { id: 'C', textAr: 'لا بد أن تكون دالة خطية', textEn: 'Must be linear' },
      { id: 'D', textAr: 'تملك أكثر من قمة عظمى محلية', textEn: 'Contains multiple local maxima' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'حسب شرائح Ch.8، الدالة وحيدة المنوال تملك مثلى وحيدة في الفترة ويمكن أن تحتوي انقطاعاً أو ركناً غير قابل للاشتقاق.',
    ],
    stepsEn: [
      'Ch.8 explicitly notes a unimodal function has only one minimum or maximum on the interval and CAN be discontinuous or non-differentiable.',
    ],
    tags: ['unimodal', 'definitions'],
  },
  {
    id: 'ch7-direct-substitution-lnx',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Direct Sub Ex',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'باستخدام التعويض $y = \\ln x$ لحل $\\max f(x) = -2(\\ln x)^2 + 8(\\ln x) + 3$ ($x \\ge 1$)، عند أي قيمة لـ $x$ تتحقق القيمة العظمى وما قيمتها؟',
    promptEn:
      'Using substitution $y = \\ln x$ to maximize $f(x) = -2(\\ln x)^2 + 8\\ln x + 3$ ($x \\ge 1$), what are $x^*$ and $f_{\\max}$?',
    options: [
      { id: 'A', textAr: '$x^* = e^2$، و $f_{\\max} = 11$', textEn: '$x^* = e^2$, $f_{\\max} = 11$' },
      { id: 'B', textAr: '$x^* = 2$، و $f_{\\max} = 11$', textEn: '$x^* = 2$, $f_{\\max} = 11$' },
      { id: 'C', textAr: '$x^* = e^{-2}$، و $f_{\\max} = -21$', textEn: '$x^* = e^{-2}$, $f_{\\max} = -21$' },
      { id: 'D', textAr: '$x^* = 1$، و $f_{\\max} = 3$', textEn: '$x^* = 1$, $f_{\\max} = 3$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'بوضع $y = \\ln x$: $g(y) = -2y^2 + 8y + 3 \\implies g\'(y) = -4y + 8 = 0 \\implies y = 2$، و $g\'\'(2) = -4 < 0$ (عظمى).',
      'نرجع للمتغير الأصلي: $\\ln x = 2 \\implies x^* = e^2$ و $f(e^2) = -2(4) + 8(2) + 3 = 11$.',
    ],
    stepsEn: [
      'Let $y=\\ln x \\implies g(y)=-2y^2+8y+3 \\implies g\'(y)=-4y+8=0 \\implies y=2$, so $x^*=e^2$ and $f(e^2)=11$.',
    ],
    trapAr: 'لا تنسَ إرجاع $y=2$ إلى $x = e^y = e^2$!',
    trapEn: 'Do not stop at $y=2$; solve back for $x^* = e^2$.',
    tags: ['direct-method', 'substitution'],
  },
  {
    id: 'ch7-direct-slide-g3-fix',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Ex. p.7 (Verified)',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للدالة $g(x) = x^3 - 2x^2 + x$ على الفترة المغلقة $[0, 3]$، أين تقع القيمة العظمى المطلقة $g_{\\max}$ وما قيمتها الدقيقة؟',
    promptEn:
      'For $g(x) = x^3 - 2x^2 + x$ on the closed interval $[0, 3]$, find the true global maximum $g_{\\max}$:',
    options: [
      { id: 'A', textAr: '$g(3) = 12$', textEn: '$g(3) = 12$' },
      { id: 'B', textAr: '$g(1) = 0$', textEn: '$g(1) = 0$' },
      { id: 'C', textAr: '$g(1/3) = \\frac{4}{27}$', textEn: '$g(1/3) = 4/27$' },
      { id: 'D', textAr: '$g(3) = 11$', textEn: '$g(3) = 11$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$g\'(x) = 3x^2 - 4x + 1 = (3x - 1)(x - 1) = 0 \\implies x = 1/3, 1$.',
      'التقييم: $g(0)=0, g(1/3)=4/27, g(1)=0, g(3) = 27 - 18 + 3 = 12$.',
      '(تنبيه مراجعة: طُبع الرقم $11$ سهواً في جدول الشريحة 7، والقيمة الحسابية الصحيحة هي $12$).',
    ],
    stepsEn: [
      '$g(3) = 3^3 - 2(3)^2 + 3 = 27 - 18 + 3 = 12 > g(1/3)=4/27$. (Note: Ch.8 slide 7 had a minor $11$ print typo).',
    ],
    tags: ['direct-method', 'endpoints'],
  },
  {
    id: 'ch7-bisection-opt-rule',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Bisection',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'عند استخدام طريقة التنصيف (Bisection) **لتصغير أو تعظيم** دالة قابلة للاشتقاق $f(x)$ على $[a,b]$ بدقة $\\varepsilon$، ما الذي نختبر إشارته في المنتصف $c = (a+b)/2$ ومتى نتوقف؟',
    promptEn:
      'When using the Bisection Method to **optimize** a differentiable function $f(x)$ on $[a,b]$, which function is evaluated at $c=(a+b)/2$ and what is the stop criterion?',
    options: [
      { id: 'A', textAr: 'نطبقه على المشتقة الأولى $f\'(x)=0$، ونتوقف عند $|f\'(c)| \\le \\varepsilon$', textEn: 'Apply to $f\'(x)=0$, stop when $|f\'(c)| \\le \\varepsilon$' },
      { id: 'B', textAr: 'نطبقه على $f(x)=0$، ونتوقف عند $|f(c)| \\le \\varepsilon$', textEn: 'Apply to $f(x)=0$, stop when $|f(c)| \\le \\varepsilon$' },
      { id: 'C', textAr: 'نطبقه على $f\'\'(x)=0$', textEn: 'Apply to $f\'\'(x)=0$' },
      { id: 'D', textAr: 'نستخدم النسبة الذهبية $0.618$', textEn: 'Use golden ratio $0.618$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'لإيجاد الجذر نطبق التنصيف على $f(x)=0$؛ أما للأمثلية فنبحث عن جذر المشتقة الأولى $f\'(x)=0$ مع شرط التوقف $|f\'(c)| \\le \\varepsilon$.',
    ],
    stepsEn: [
      'Root-finding runs Bisection on $f(x)=0$; Optimization runs Bisection on $f\'(x)=0$ until $|f\'(c)| \\le \\varepsilon$.',
    ],
    tags: ['bisection', 'stopping-criterion'],
  },
  {
    id: 'ch7-bisection-root-sign',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Bisection Root',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لإيجاد جذر $f(x) = x^2 - 3 = 0$ على $[1, 2]$ بالتنصيف: في الخطوة الأولى $c_1 = 1.5$ حيث $f(1)=-2$ و $f(1.5)=-0.75$ و $f(2)=1$. ما الفترة الجديدة؟',
    promptEn:
      'For Bisection root-finding of $f(x)=x^2-3=0$ on $[1,2]$: $c_1=1.5$, $f(1)=-2$, $f(1.5)=-0.75$, $f(2)=1$. What is the next bracket?',
    options: [
      { id: 'A', textAr: '$[1, 1.5]$', textEn: '$[1, 1.5]$' },
      { id: 'B', textAr: '$[1.5, 2]$', textEn: '$[1.5, 2]$' },
      { id: 'C', textAr: '$[1.25, 1.5]$', textEn: '$[1.25, 1.5]$' },
      { id: 'D', textAr: '$[1, 2]$', textEn: '$[1, 2]$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f(1.5)\\cdot f(2) = (-0.75)(1) < 0$ (تغيير إشارة على النصف الأيمن)، بينما $f(1)\\cdot f(1.5) > 0$. إذن $a_{\\text{new}} = 1.5 \\implies [1.5, 2]$.',
    ],
    stepsEn: [
      'Sign change occurs where $f(1.5)f(2) < 0$, so the new bracket is $[1.5, 2]$.',
    ],
    tags: ['bisection', 'root'],
  },
  {
    id: 'ch7-bisection-iterations-count',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Bisection Step',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'إذا بدأنا طريقة التنصيف لتصغير $f(x) = x^2 - 4x + 5$ ($f\'(x)=2x-4$) على $[0, 3]$ بدقة $\\varepsilon = 0.25$، عند أي نقطة منتصف $c$ يتوقف التكرار ولأول مرة يتحقق $|f\'(c)| \\le 0.25$؟',
    promptEn:
      'Running Bisection optimization on $f(x)=x^2-4x+5$ ($f\'(x)=2x-4$) over $[0,3]$ with $\\varepsilon=0.25$, at which midpoint $c$ does $|f\'(c)| \\le 0.25$ stop?',
    options: [
      { id: 'A', textAr: 'التكرار 1: $c_1 = 1.5$', textEn: 'Iteration 1: $c_1 = 1.5$' },
      { id: 'B', textAr: 'التكرار 2: $c_2 = 2.25$', textEn: 'Iteration 2: $c_2 = 2.25$' },
      { id: 'C', textAr: 'التكرار 3: $c_3 = 1.875$', textEn: 'Iteration 3: $c_3 = 1.875$' },
      { id: 'D', textAr: 'التكرار 4: $c_4 = 2.0625$', textEn: 'Iteration 4: $c_4 = 2.0625$' },
    ],
    correctOptionId: 'C',
    stepsAr: [
      '1) $c_1=1.5 \\implies |f\'(1.5)|=|-1|=1 > 0.25$، نأخذ $[1.5, 3]$.',
      '2) $c_2=2.25 \\implies |f\'(2.25)|=|0.5|=0.5 > 0.25$، نأخذ $[1.5, 2.25]$.',
      '3) $c_3=1.875 \\implies f\'(1.875)=2(1.875)-4=-0.25 \\implies |-0.25| = 0.25 \\le \\varepsilon$ (يتوقف!).',
    ],
    stepsEn: [
      '$c_1=1.5 (|f\'|=1)$, $c_2=2.25 (|f\'|=0.5)$, $c_3=1.875 (|f\'|=0.25 \\le \\varepsilon) \\implies$ Stop at $n=3$!',
    ],
    tags: ['bisection', 'stopping-criterion'],
  },
  {
    id: 'ch7-newton-root-lecture',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Newton Root Ex.',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'باستخدام طريقة نيوتن-رافسون **لإيجاد جذر المعادلة** $f(x) = x^3 - 2x - 5 = 0$ بدءاً من $x_0 = 2$، ما قيمة التقريب الأول $x_1$؟',
    promptEn:
      'Applying Newton-Raphson **root-finding** to $f(x) = x^3 - 2x - 5 = 0$ with $x_0 = 2$, find $x_1$:',
    options: [
      { id: 'A', textAr: '$x_1 = 2.1$', textEn: '$x_1 = 2.1$' },
      { id: 'B', textAr: '$x_1 = 1.9$', textEn: '$x_1 = 1.9$' },
      { id: 'C', textAr: '$x_1 = 1.1667$', textEn: '$x_1 = 1.1667$' },
      { id: 'D', textAr: '$x_1 = 2.25$', textEn: '$x_1 = 2.25$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f(2) = 8 - 4 - 5 = -1$، و $f\'(x) = 3x^2 - 2 \\implies f\'(2) = 10$.',
      '$x_1 = x_0 - \\frac{f(x_0)}{f\'(x_0)} = 2 - \\frac{-1}{10} = 2.1$.',
    ],
    stepsEn: [
      '$f(2) = -1, f\'(2) = 10 \\implies x_1 = 2 - \\frac{-1}{10} = 2.1$.',
    ],
    tags: ['newton-raphson', 'root'],
  },
  {
    id: 'ch7-newton-division-zero-trap',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Pitfalls',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'متى تفشل طريقة نيوتن-رافسون للأمثلية $x_{n+1} = x_n - \\frac{f\'(x_n)}{f\'\'(x_n)}$ حسابياً عند خطوة $n$؟',
    promptEn:
      'When does Newton-Raphson Optimization $x_{n+1} = x_n - \\frac{f\'(x_n)}{f\'\'(x_n)}$ break down at iterate $x_n$?',
    options: [
      { id: 'A', textAr: 'عندما يكون $f\'\'(x_n) = 0$ (القسمة على صفر)', textEn: 'When $f\'\'(x_n) = 0$ (division by zero)' },
      { id: 'B', textAr: 'عندما يكون $f(x_n) = 0$', textEn: 'When $f(x_n) = 0$' },
      { id: 'C', textAr: 'عندما يكون $f\'(x_n) = 0$ (نكون قد وصلنا للحل أصلاً)', textEn: 'When $f\'(x_n) = 0$' },
      { id: 'D', textAr: 'عندما تكون الدالة حدودية من الدرجة الثانية', textEn: 'When $f$ is quadratic' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'في المقام توجد المشتقة الثانية $f\'\'(x_n)$؛ إذا ساوت صفراً تتوقف الطريقة بالقسمة على صفر أو تنحرف عن نقطة الحل.',
    ],
    stepsEn: [
      'Dividing by $f\'\'(x_n) = 0$ fails arithmetically.',
    ],
    tags: ['newton-raphson', 'pitfalls'],
  },
  {
    id: 'ch7-newton-quadratic-1-step',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Concept',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'للدالة التربيعية $f(x) = 3x^2 - 12x + 7$، إذا بدأنا نيوتن-رافسون للأمثلية من **أي** نقطة ابتدائية مثل $x_0 = 5$، فما قيمة $x_1$؟',
    promptEn:
      'For the quadratic $f(x) = 3x^2 - 12x + 7$, starting Newton-Raphson Optimization from $x_0 = 5$ produces $x_1 =$',
    options: [
      { id: 'A', textAr: '$x_1 = 2$ (تصل للنقطة المثلى في خطوة واحدة فقط)', textEn: '$x_1 = 2$ (converges to exact optimum in 1 step)' },
      { id: 'B', textAr: '$x_1 = 3.5$', textEn: '$x_1 = 3.5$' },
      { id: 'C', textAr: '$x_1 = 4$', textEn: '$x_1 = 4$' },
      { id: 'D', textAr: '$x_1 = 1$', textEn: '$x_1 = 1$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(x)=6x-12,\\; f\'\'(x)=6$. عند $x_0=5$: $x_1 = 5 - \\frac{30-12}{6} = 5 - 3 = 2$ (القيمة المثلى الدقيقة فوراً!).',
    ],
    stepsEn: [
      '$x_1 = 5 - \\frac{6(5)-12}{6} = 5 - 3 = 2$. Quadratics converge in exactly 1 Newton step!',
    ],
    tags: ['newton-raphson'],
  },
  {
    id: 'ch7-bisection-drawbacks',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Lecture Notes',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'ما أحد العيوب الرئيسية لطريقة التنصيف (Bisection) مقارنة بطريقة نيوتن-رافسون؟',
    promptEn: 'What is a key drawback of the Bisection Method compared to Newton-Raphson?',
    options: [
      { id: 'A', textAr: 'بطء التقارب، وقد تفوت بعض الجذور عند عدم تغير الإشارة', textEn: 'Slow convergence, and roots can be missed if no sign change occurs' },
      { id: 'B', textAr: 'تحتاج حساب المشتقة الثانية دائماً', textEn: 'Requires computing the second derivative' },
      { id: 'C', textAr: 'لا تصلح للعمل على فترة مغلقة $[a,b]$', textEn: 'Cannot operate on closed $[a,b]$' },
      { id: 'D', textAr: 'تنحصر فقط على الدوال الخطية', textEn: 'Applies only to linear functions' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'شرائح Ch.8 تلخص عيوب التنصيف في: بطء التقارب (تقلص خطي بمقدار النصف كل خطوة) وإمكانية فوات الجذر إذا لم تتغير الإشارة (مثل الجذور الزوجية).',
    ],
    stepsEn: [
      'Ch.8 lists slow convergence and potential missed roots (when sign does not flip) as Bisection drawbacks.',
    ],
    tags: ['bisection', 'comparison'],
  },
  {
    id: 'ch7-direct-drawbacks',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Lecture Notes',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'متى تفشل طريقة الحل المباشر [1] ($f\'(x)=0$) ونضطر للجوء لطرق التنصيف أو نيوتن؟',
    promptEn: 'When does Direct Solution Method [1] ($f\'(x)=0$) fail, forcing numerical methods?',
    options: [
      { id: 'A', textAr: 'إذا كانت الدالة غير متصلة، أو غير قابلة للاشتقاق، أو تعذّر حل $f\'(x)=0$ جبرياً', textEn: 'When $f$ is discontinuous, non-differentiable, or $f\'(x)=0$ cannot be solved analytically' },
      { id: 'B', textAr: 'عندما تكون الدالة كثيرة حدود من الدرجة الثانية', textEn: 'When $f$ is quadratic' },
      { id: 'C', textAr: 'عندما تكون الفترة مغلقة محدودة $[a,b]$', textEn: 'When $[a,b]$ is closed' },
      { id: 'D', textAr: 'عندما يكون للدالة جذر عند الصفر', textEn: 'When $f(0)=0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الطرق التحليلية المباشرة تتطلب اتصالاً واشتقاقاً وحلاً مغلقاً لمعادلة $f\'(x)=0$.',
    ],
    stepsEn: [
      'Ch.8 lists three Direct Method limitations: discontinuity, non-differentiability, and analytically unsolvable $f\'(x)=0$.',
    ],
    tags: ['direct-method', 'comparison'],
  },
  {
    id: 'ch7-scope-check-excluded-methods',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'OR 122 Scope Check',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'أي الثلاثية التالية هي الطرق المعتمدة فعلياً لحل مسائل الأمثلية غير الخطية في بُعد واحد ضمن مقرر OR 122؟',
    promptEn:
      'Which trio lists the ONLY 1D Nonlinear Optimization methods covered in OR 122 Chapter 8?',
    options: [
      { id: 'A', textAr: 'الحل المباشر [1]، التنصيف (Bisection) [2]، نيوتن-رافسون [3]', textEn: 'Direct Solution [1], Bisection [2], Newton-Raphson [3]' },
      { id: 'B', textAr: 'المقطع الذهبي، فيبوناتشي، سمبلكس', textEn: 'Golden Section, Fibonacci, Simplex' },
      { id: 'C', textAr: 'هورتس، سافيج، لا بلاس', textEn: 'Hurwicz, Savage, Laplace' },
      { id: 'D', textAr: 'بيلمان، كروسكال، مونت كارلو', textEn: 'Bellman, Kruskal, Monte Carlo' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الشرائح الرسمية للفصل 8 تقتصر على 3 طرق فقط: Direct Method و Bisection و Newton-Raphson.',
    ],
    stepsEn: [
      'OR 122 Chapter 8 covers exclusively Direct Method, Bisection Method, and Newton-Raphson Method.',
    ],
    tags: ['scope'],
  },
  // ---- Additional Verified Numerical Drills for Ch.7 (reach 26 total!) ----
  {
    id: 'ch7-drill-poly-extrema',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Direct Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'أوجد القيمة العظمى المطلقة للدالة $f(x) = -x^3 + 3x + 2$ على الفترة $[0, 2]$:',
    promptEn: 'Find the global maximum of $f(x) = -x^3 + 3x + 2$ on $[0, 2]$:',
    options: [
      { id: 'A', textAr: '$f(1) = 4$', textEn: '$f(1) = 4$' },
      { id: 'B', textAr: '$f(0) = 2$', textEn: '$f(0) = 2$' },
      { id: 'C', textAr: '$f(2) = 0$', textEn: '$f(2) = 0$' },
      { id: 'D', textAr: '$f(-1) = 0$', textEn: '$f(-1) = 0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(x)=-3x^2+3=0 \\implies x=1 \\in [0,2]$ (نرفض $-1$). $f(0)=2, f(1)=4, f(2)=0 \\implies$ العظمى $4$.',
    ],
    stepsEn: [
      '$f\'(x)=-3x^2+3=0 \\implies x=1 \\in [0,2]$. $f(0)=2, f(1)=4, f(2)=0 \\implies \\max=4$.',
    ],
    tags: ['direct-method'],
  },
  {
    id: 'ch7-drill-reject-outside-root',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Direct Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لتصغير $f(x) = x^3 - 12x + 10$ على الفترة $[0, 1]$ بالطريقة المباشرة، أين تقع القيمة الصغرى المطلقة وما قيمتها؟',
    promptEn:
      'Minimize $f(x) = x^3 - 12x + 10$ on $[0, 1]$ using Direct Method. Where does the global minimum occur?',
    options: [
      { id: 'A', textAr: '$f(2) = -6$', textEn: '$f(2) = -6$' },
      { id: 'B', textAr: '$f(1) = -1$', textEn: '$f(1) = -1$' },
      { id: 'C', textAr: '$f(0) = 10$', textEn: '$f(0) = 10$' },
      { id: 'D', textAr: '$f(-2) = 26$', textEn: '$f(-2) = 26$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      '$f\'(x)=3x^2-12=0 \\implies x = \\pm 2$، وكلتاهما **خارج** الفترة $[0, 1]$ فنرفضهما!',
      'إذن نقارن طرفي الفترة فقط: $f(0)=10$ و $f(1)=1-12+10=-1 \\implies$ الصغرى عند $x^*=1$ بقيمة $-1$.',
    ],
    stepsEn: [
      'Stationary points $x = \\pm 2$ lie outside $[0, 1]$ and must be rejected. Endpoints: $f(0)=10, f(1)=-1 \\implies$ Min $-1$ at $x=1$.',
    ],
    trapAr: 'اختيار $x=2$ خطأ فادح لأنه خارج النطاق المحدد $[0, 1]$!',
    trapEn: 'Never pick $x=2$ when domain is $[0, 1]$!',
    tags: ['direct-method', 'endpoints'],
  },
  {
    id: 'ch7-drill-higher-order-max',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Higher-Order',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'صنّف النقطة الساكنة $x_0 = 1$ للدالة $f(x) = 10 - (x - 1)^6$ باستخدام اختبار المشتقات العليا:',
    promptEn:
      'Classify $x_0 = 1$ for $f(x) = 10 - (x - 1)^6$ via the Higher-Order Derivative Test:',
    options: [
      { id: 'A', textAr: 'نقطة عظمى محلية ($n=6$ زوجي و $f^{(6)}(1) = -720 < 0$)', textEn: 'Local maximum ($n=6$ even and $f^{(6)}(1)=-720 < 0$)' },
      { id: 'B', textAr: 'نقطة صغرى محلية', textEn: 'Local minimum' },
      { id: 'C', textAr: 'نقطة سرج لأن $f\'\'(1) = 0$', textEn: 'Saddle point because $f\'\'(1)=0$' },
      { id: 'D', textAr: 'جذر للدالة', textEn: 'Root point' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'المشتقات من الأولى إلى الخامسة تساوي $0$ عند $x=1$، وأول مشتقة غير صفرية هي $f^{(6)}(1) = -6! = -720 < 0$.',
      'بما أن الرتبة زوجية والـقيمة سالبة فهي نقطة عظمى محلية.',
    ],
    stepsEn: [
      'First non-zero derivative is $f^{(6)}(1) = -720 < 0$ ($n=6$ even, negative) $\\implies$ local maximum.',
    ],
    tags: ['higher-order-test'],
  },
  {
    id: 'ch7-drill-fixed-vs-root',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Taxonomy',
    repeatCount: 2,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'للدالة $f(x) = x^2 - 2$، أي النقطتين تمثّل جذراً (Root) وأيهما تمثل نقطة ثابتة (Fixed point)؟',
    promptEn: 'For $f(x) = x^2 - 2$, identify its positive Root and positive Fixed point:',
    options: [
      { id: 'A', textAr: 'الجذر $x = \\sqrt{2}$ (لأن $f(\\sqrt{2})=0$)، والنقطة الثابتة $x = 2$ (لأن $f(2)=2$)', textEn: 'Root $x=\\sqrt{2}$ ($f(\\sqrt{2})=0$); Fixed point $x=2$ ($f(2)=2$)' },
      { id: 'B', textAr: 'الجذر $x = 2$، والنقطة الثابتة $x = \\sqrt{2}$', textEn: 'Root $x=2$, Fixed $x=\\sqrt{2}$' },
      { id: 'C', textAr: 'كلاهما عند $x = 0$', textEn: 'Both at $x=0$' },
      { id: 'D', textAr: 'الجذر $x = 1$، والنقطة الثابتة $x = -2$', textEn: 'Root $x=1$, Fixed $x=-2$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'الجذر يحقق $f(x)=0 \\implies x^2-2=0 \\implies x=\\sqrt{2}$.',
      'النقطة الثابتة تحقق $f(x)=x \\implies x^2-2=x \\implies (x-2)(x+1)=0 \\implies x=2$ (أو $-1$).',
    ],
    stepsEn: [
      'Root: $f(x)=0 \\implies x=\\sqrt{2}$. Fixed point: $f(x)=x \\implies x^2-x-2=0 \\implies x=2$ (or $-1$).',
    ],
    tags: ['definitions', 'fixed-point', 'root'],
  },
  {
    id: 'ch7-drill-newton-opt-exp',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Newton Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لتصغير $f(x) = e^x - 2x$ باستخدام نيوتن-رافسون للأمثلية بدءاً من $x_0 = 0$، ما قيمة التقريب الأول $x_1$؟',
    promptEn:
      'Minimizing $f(x) = e^x - 2x$ with Newton-Raphson Optimization from $x_0 = 0$, compute $x_1$:',
    options: [
      { id: 'A', textAr: '$x_1 = 1$', textEn: '$x_1 = 1$' },
      { id: 'B', textAr: '$x_1 = -1$', textEn: '$x_1 = -1$' },
      { id: 'C', textAr: '$x_1 = 0.5$', textEn: '$x_1 = 0.5$' },
      { id: 'D', textAr: '$x_1 = 2$', textEn: '$x_1 = 2$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(x) = e^x - 2,\\; f\'\'(x) = e^x$. عند $x_0 = 0$: $f\'(0) = 1 - 2 = -1$، و $f\'\'(0) = 1$.',
      '$x_1 = 0 - \\frac{-1}{1} = 1$.',
    ],
    stepsEn: [
      '$f\'(0) = e^0 - 2 = -1$ and $f\'\'(0) = e^0 = 1 \\implies x_1 = 0 - (-1)/1 = 1$.',
    ],
    tags: ['newton-raphson'],
  },
  {
    id: 'ch7-drill-bisection-2step',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Bisection Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'لتصغير $f(x) = x^2 - 6x + 11$ ($f\'(x) = 2x - 6$) على $[0, 5]$ بالتنصيف: $c_1 = 2.5$ حيث $f\'(0)=-6$ و $f\'(2.5)=-1$ و $f\'(5)=4$. ما قيمة $c_2$؟',
    promptEn:
      'Bisection Optimization of $f(x)=x^2-6x+11$ ($f\'(x)=2x-6$) on $[0, 5]$: $c_1=2.5$ ($f\'(2.5)=-1$). Find $c_2$:',
    options: [
      { id: 'A', textAr: '$c_2 = 1.25$', textEn: '$c_2 = 1.25$' },
      { id: 'B', textAr: '$c_2 = 3.75$', textEn: '$c_2 = 3.75$' },
      { id: 'C', textAr: '$c_2 = 3.0$', textEn: '$c_2 = 3.0$' },
      { id: 'D', textAr: '$c_2 = 2.0$', textEn: '$c_2 = 2.0$' },
    ],
    correctOptionId: 'B',
    stepsAr: [
      'بما أن $f\'(2.5)=-1<0$ و $f\'(5)=4>0$ (عكس الإشارة في النصف الأيمن)، تصبح الفترة الجديدة $[2.5, 5]$.',
      '$c_2 = \\frac{2.5 + 5}{2} = 3.75$.',
    ],
    stepsEn: [
      '$f\'(2.5)f\'(5) < 0 \\implies$ new interval is $[2.5, 5]$, midpoint $c_2 = 3.75$.',
    ],
    tags: ['bisection'],
  },
  {
    id: 'ch7-drill-inflection-strict',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Critical Pts',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr: 'ما الشرط الكافي لتكون $x_0$ نقطة انقلاب (Inflection point)؟',
    promptEn: 'What defines an Inflection point at $x_0$?',
    options: [
      { id: 'A', textAr: 'تغير إشارة المشتقة الثانية $f\'\'(x)$ حول $x_0$ (تغير التقعر من أعلى لأسفل أو العكس)', textEn: '$f\'\'(x)$ changes sign across $x_0$ (concavity flips around $x_0$)' },
      { id: 'B', textAr: '$f\'\'(x_0) = 0$ دائماً دون النظر لتغير الإشارة', textEn: '$f\'\'(x_0) = 0$ regardless of sign change' },
      { id: 'C', textAr: '$f\'(x_0) = 0$ فقط', textEn: '$f\'(x_0) = 0$ only' },
      { id: 'D', textAr: '$f(x_0) = 0$', textEn: '$f(x_0) = 0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'نقطة الانقلاب تعني تغير تقعر المنحنى حول $x_0$: $f\'\'(x_0 - \\epsilon)\\cdot f\'\'(x_0 + \\epsilon) < 0$. (ففي $x^4$ مثلاً $f\'\'(0)=0$ لكن الإشارة لا تتغير!).',
    ],
    stepsEn: [
      'Concavity must flip: $f\'\'(x_0-\\epsilon)f\'\'(x_0+\\epsilon) < 0$. Note that $f\'\'(0)=0$ for $x^4$ is NOT an inflection point because $f\'\'(x)=12x^2\\ge 0$ does not change sign!',
    ],
    tags: ['inflection'],
  },
  {
    id: 'ch7-drill-x4-not-inflection',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Trap Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr: 'للدالة $f(x) = x^4$، صحيح أن $f\'\'(0) = 0$، فهل $x = 0$ نقطة انقلاب؟',
    promptEn: 'For $f(x) = x^4$, $f\'\'(0) = 0$. Is $x = 0$ an inflection point?',
    options: [
      { id: 'A', textAr: 'لا، لأن $f\'\'(x) = 12x^2 \\ge 0$ لا تغير إشارتها (إنما $x=0$ صغرى محلية ومطلقة)', textEn: 'No — $f\'\'(x)=12x^2 \\ge 0$ never changes sign; $x=0$ is a minimum' },
      { id: 'B', textAr: 'نعم، لأن كل نقطة عندها $f\'\'(x_0)=0$ نقطة انقلاب', textEn: 'Yes, any point with $f\'\'(x_0)=0$ is an inflection point' },
      { id: 'C', textAr: 'نعم، وهي نقطة سرج', textEn: 'Yes, and a saddle point' },
      { id: 'D', textAr: 'هي نقطة عظمى محلية', textEn: 'Local maximum' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f^{(4)}(0) = 24 > 0$ (رتبة زوجية موجبة)، و $f\'\'(x) = 12x^2$ موجبة قبل الصفر وبعده؛ إذن هي صغرى محلية ومطلقة وليست نقطة انقلاب.',
    ],
    stepsEn: [
      '$f\'\'(x)=12x^2 \\ge 0$ stays positive on both sides, and $f^{(4)}(0)=24>0$, so $x=0$ is a minimum, not inflection.',
    ],
    tags: ['higher-order-test', 'inflection'],
  },
  {
    id: 'ch7-drill-local-vs-global',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Extrema',
    repeatCount: 1,
    isHighYield: false,
    mathVerified: true,
    promptAr:
      'إذا كانت للدالة المتصلة $f(x)$ على فترة مغلقة $[a,b]$ نقطتان صغريان محليتان: $f(c_1) = -3$ و $f(c_2) = -7$، وطرفاها $f(a) = 2$ و $f(b) = -1$، فما هي الصغرى المطلقة (Global Minimum)؟',
    promptEn:
      'A continuous function on $[a,b]$ has local minima $f(c_1)=-3, f(c_2)=-7$, and endpoints $f(a)=2, f(b)=-1$. What is the Global Minimum?',
    options: [
      { id: 'A', textAr: '$-7$ عند $c_2$', textEn: '$-7$ at $c_2$' },
      { id: 'B', textAr: '$-3$ عند $c_1$', textEn: '$-3$ at $c_1$' },
      { id: 'C', textAr: '$-1$ عند $b$', textEn: '$-1$ at $b$' },
      { id: 'D', textAr: '$2$ عند $a$', textEn: '$2$ at $a$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'القيمة الصغرى المطلقة هي أصغر قيمة للدالة على كامل النطاق، وهنا $\\min\\{-3,-7,2,-1\\} = -7$.',
    ],
    stepsEn: [
      'Global minimum is the smallest value over the entire interval $[a,b]$, namely $-7$ at $c_2$.',
    ],
    tags: ['local-global'],
  },
  {
    id: 'ch7-ex7-hw-newton',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 H.W. (c)',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'من واجب التمرين 7: لتعظيم $f(x) = \\frac{4}{3}x^3 - 5x^2 + 4x$ بطريقة نيوتن-رافسون للأمثلية بدءاً من $x_0 = 0$ ($f\'(x)=4x^2-10x+4$, $f\'\'(x)=8x-10$)، ما قيمة التقريب الأول $x_1$؟',
    promptEn:
      'From Exercise 7 HW (c): maximizing $f(x) = \\frac{4}{3}x^3 - 5x^2 + 4x$ via Newton-Raphson starting at $x_0 = 0$, compute $x_1$:',
    options: [
      { id: 'A', textAr: '$x_1 = 0.4$', textEn: '$x_1 = 0.4$' },
      { id: 'B', textAr: '$x_1 = 0.5$', textEn: '$x_1 = 0.5$' },
      { id: 'C', textAr: '$x_1 = 0.25$', textEn: '$x_1 = 0.25$' },
      { id: 'D', textAr: '$x_1 = -0.4$', textEn: '$x_1 = -0.4$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(0) = 4$ و $f\'\'(0) = -10$.',
      '$x_1 = x_0 - \\frac{f\'(x_0)}{f\'\'(x_0)} = 0 - \\frac{4}{-10} = 0.4$.',
    ],
    stepsEn: [
      '$f\'(0)=4, f\'\'(0)=-10 \\implies x_1 = 0 - \\frac{4}{-10} = 0.4$.',
    ],
    tags: ['newton-raphson', 'exercise-7'],
  },
  {
    id: 'ch7-ex7-hw-bisection-bracket',
    chapterId: 'ch7',
    sourceTag: 'official_exercise',
    sourceExam: 'Exercise 7 H.W. (b)',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'في مسألة الواجب $\\max f(x) = \\frac{4}{3}x^3 - 5x^2 + 4x$ على $[0, 1.5]$ ($f\'(x)=4x^2-10x+4$) بالتنصيف، ما قيمة $f\'(0)$ و $f\'(c_1)$ عند المنتصف الأول $c_1 = 0.75$ وما الفترة الثانية؟',
    promptEn:
      'In Exercise 7 HW (b) on $[0, 1.5]$ ($f\'(x)=4x^2-10x+4$), find $f\'(0)$, $f\'(0.75)$, and the second bracket:',
    options: [
      { id: 'A', textAr: '$f\'(0)=4,\\; f\'(0.75)=-1.25$؛ الفترة الجديدة $[0, 0.75]$', textEn: '$f\'(0)=4,\\; f\'(0.75)=-1.25$; next bracket $[0, 0.75]$' },
      { id: 'B', textAr: '$f\'(0)=4,\\; f\'(0.75)=1.25$؛ الفترة الجديدة $[0.75, 1.5]$', textEn: '$f\'(0)=4,\\; f\'(0.75)=1.25$; next bracket $[0.75, 1.5]$' },
      { id: 'C', textAr: '$f\'(0)=0,\\; f\'(0.75)=-1.25$', textEn: '$f\'(0)=0,\\; f\'(0.75)=-1.25$' },
      { id: 'D', textAr: '$f\'(0)=4,\\; f\'(0.75)=-1.25$؛ الفترة الجديدة $[0.75, 1.5]$', textEn: '$f\'(0)=4,\\; f\'(0.75)=-1.25$; next bracket $[0.75, 1.5]$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(0) = 4 > 0$، و $f\'(0.75) = 4(0.5625) - 7.5 + 4 = 2.25 - 3.5 = -1.25 < 0$.',
      'بما أن $f\'(0) \\cdot f\'(0.75) < 0$، تنحصر النقطة الساكنة $x^*=0.5$ في النصف الأيسر $[0, 0.75]$.',
    ],
    stepsEn: [
      '$f\'(0)=4>0$ and $f\'(0.75)=4(0.5625)-7.5+4=-1.25<0$. Opposite signs trap the root in $[0, 0.75]$.',
    ],
    tags: ['bisection', 'exercise-7'],
  },
  {
    id: 'ch7-newton-stopping-criterion',
    chapterId: 'ch7',
    sourceTag: 'lecture_example',
    sourceExam: 'Ch.8 Newton Rule',
    repeatCount: 2,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'ما شرط التوقف المعتمد في خوارزمية نيوتن-رافسون للأمثلية (Optimization) بعد حساب التقريب الجديد $x_{n+1}$ بدقة $\\varepsilon$؟',
    promptEn:
      'What is the official Ch.8 stopping criterion in Newton-Raphson **Optimization** after computing $x_{n+1}$?',
    options: [
      { id: 'A', textAr: '$|f\'(x_{n+1})| \\le \\varepsilon$', textEn: '$|f\'(x_{n+1})| \\le \\varepsilon$' },
      { id: 'B', textAr: '$|f(x_{n+1})| \\le \\varepsilon$', textEn: '$|f(x_{n+1})| \\le \\varepsilon$' },
      { id: 'C', textAr: '$|f\'\'(x_{n+1})| \\le \\varepsilon$', textEn: '$|f\'\'(x_{n+1})| \\le \\varepsilon$' },
      { id: 'D', textAr: '$x_{n+1} = 0$', textEn: '$x_{n+1} = 0$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      'لأننا نحل $f\'(x)=0$ وليس $f(x)=0$، نتوقف فور تحقق $|f\'(x_{n+1})| \\le \\varepsilon$.',
    ],
    stepsEn: [
      'Optimization solves $f\'(x)=0$, so stop when $|f\'(x_{n+1})| \\le \\varepsilon$.',
    ],
    tags: ['newton-raphson', 'stopping-criterion'],
  },
  {
    id: 'ch7-critical-rational-root',
    chapterId: 'ch7',
    sourceTag: 'exam_drill',
    sourceExam: 'Ch.8 Derivative Drill',
    repeatCount: 1,
    isHighYield: true,
    mathVerified: true,
    promptAr:
      'للدالة $f(x) = x + \\frac{9}{x}$ على الفترة $[1, 6]$، ما النقطة الصغرى وأقل قيمة للدالة؟',
    promptEn: 'Find the minimum point and minimum value of $f(x) = x + \\frac{9}{x}$ on $[1, 6]$:',
    options: [
      { id: 'A', textAr: '$x^* = 3,\\; f_{\\min} = 6$', textEn: '$x^* = 3,\\; f_{\\min} = 6$' },
      { id: 'B', textAr: '$x^* = 1,\\; f_{\\min} = 10$', textEn: '$x^* = 1,\\; f_{\\min} = 10$' },
      { id: 'C', textAr: '$x^* = 6,\\; f_{\\min} = 7.5$', textEn: '$x^* = 6,\\; f_{\\min} = 7.5$' },
      { id: 'D', textAr: '$x^* = -3,\\; f_{\\min} = -6$', textEn: '$x^* = -3,\\; f_{\\min} = -6$' },
    ],
    correctOptionId: 'A',
    stepsAr: [
      '$f\'(x) = 1 - \\frac{9}{x^2} = 0 \\implies x = 3 \\in [1, 6]$ (نرفض $-3$).',
      '$f(1)=10,\\; f(3)=6,\\; f(6)=7.5 \\implies$ الصغرى $6$ عند $x^*=3$ (و $f\'\'(3)=18/27 > 0$).',
    ],
    stepsEn: [
      '$f\'(x)=1-9/x^2=0 \\implies x=3 \\in [1,6]$. Comparing $f(1)=10, f(3)=6, f(6)=7.5$ gives min $6$ at $x^*=3$.',
    ],
    tags: ['direct-method'],
  },
];
