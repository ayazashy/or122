import type { ChapterId, ChapterMeta } from '../types';

export const ALSAUDI_PLAYLIST_URL =
  'https://www.youtube.com/playlist?list=PLiOsrzh6MHoMQzTcG4P2Pz76oIdntTYs9';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    code: 'Ch. 1',
    titleAr: 'النمذجة الخطية وبناء البرنامج الخطي',
    titleEn: 'LP Modeling & Formulation',
    summaryAr:
      'تحويل المسائل الواقعية (مزج المنتجات، استغلال الموارد، الإنتاج) إلى متغيرات قرار ودالة هدف خطية وقيود وعدم سلبية.',
    summaryEn:
      'Translate word problems into decision variables, a linear objective function (Max/Min), resource/demand constraints, and non-negativity conditions.',
    ksuExamTipAr:
      'انتبه لاتجاه الجدول أفقياً أم عمودياً: إذا كانت المصادر في الصفوف والمنتجات في الأعمدة فإن متغيرات القرار ($x_1, x_2$) تُضرب أفقياً عبر الأعمدة في كل صف قيد.',
    ksuExamTipEn:
      'Check row vs column orientation carefully: columns usually represent products ($x_1, x_2$) and each row gives one resource constraint ($\\le$) or minimum requirement ($\\ge$).',
    foundation: {
      contextAr:
        'تخيّل أنك تدير مصنعاً أو مشروعاً لديك فيه موارد محدودة (مثل ساعات العمل، الميزانية، أو المواد الخام) وأمامك عدة منتجات أو إعلانات، وتريد تحديد الكمية المثالية من كل نوع لتحقيق أكبر ربح أو أقل تكلفة.',
      parts: [
        {
          termEn: 'Decision Variables ($x_1, x_2, \\dots, x_n$)',
          meaningAr:
            'الكميات المجهولة التي نبحث عن قيمتها (مثل عدد الطاولات $x_1$ وعدد الكراسي $x_2$).',
        },
        {
          termEn: 'Objective Function ($\\max Z$ or $\\min Z$)',
          meaningAr:
            'الهدف النهائي للمسألة: تعظيم الأرباح/العوائد ($\\max$) أو تصغير التكاليف ($\\min$).',
        },
        {
          termEn: 'Constraints ($\\le, \\ge, =$)',
          meaningAr:
            'الحدود المفروضة عليك: الموارد المتاحة تكتب ($\\le$) والمتطلبات والحدود الدنيا تكتب ($\\ge$).',
        },
        {
          termEn: 'Non-Negativity ($x_j \\ge 0$)',
          meaningAr:
            'لا يمكن إنتاج كميات سالبة في الواقع، لذا نضع دائماً شرط عدم السلبية.',
        },
      ],
      whyAr:
        'بدلاً من التجربة العشوائية بين آلاف التوليفات، تحويل الكلام إلى نموذج خطي يسمح لنا برسمه أو حله بخوارزمية السمبلكس لإيجاد الحل الأفضل بدقة وبدون كسر أي قيد.',
      howStepsAr: [
        'اقرأ المطلوب في نهاية السؤال لتسمّي متغيرات القرار ($x_1, x_2, \\dots$).',
        'اكتب دالة الهدف $Z$ بضرب ربح أو تكلفة كل وحدة في متغيرها.',
        'حوّل كل مورد أو شرط إلى متباينة ($\\le$ للأقصى/المتاح، $\\ge$ للأدنى/على الأقل).',
        'أضف في النهاية شرط عدم السلبية $x_1, x_2, \\dots \\ge 0$.',
      ],
    },
    checklistAr: [
      'تعريف متغيرات القرار بدقة ($x_1, x_2, \\dots$)',
      'كتابة دالة الهدف (تعظيم ربح $\\max$ أو تصغير تكلفة $\\min$)',
      'تمييز قيود السعة والإمكانيات ($\\le$) عن قيود المتطلبات الدنيا ($\\ge$)',
      'التأكد من خطية جميع الدوال وشرط عدم السلبية ($x_i \\ge 0$)',
    ],
    checklistEn: [
      'Define decision variables $x_1, x_2$ unambiguously',
      'Formulate objective $Z$ (Maximize profit or Minimize cost)',
      'Distinguish resource limits ($\\le$) from minimum quotas ($\\ge$)',
      'Verify linearity and non-negativity $x_i \\ge 0$',
    ],
    formulas: [
      {
        labelAr: 'الصيغة العامة للبرنامج الخطي',
        labelEn: 'General LPP Form',
        tex: '\\text{Opt } Z = \\sum_{j=1}^{n} c_j x_j \\quad \\text{s.t.} \\quad \\sum_{j=1}^{n} a_{ij} x_j \\; (\\le, =, \\ge) \\; b_i, \\quad x_j \\ge 0',
      },
    ],
    concepts: [
      {
        titleAr: 'المكونات الأساسية الثلاثة للبرنامج الخطي',
        titleEn: 'Three Pillars of an LP Model',
        bodyAr:
          'يتكون كل نموذج برمجة خطية من: (1) متغيرات القرار غير السالبة ($x_j \\ge 0$)، (2) دالة هدف خطية مطلوبة تعظيمها أو تصغيرها، (3) قيود خطية تمثل الموارد المتاحة ($\\le$) أو متطلبات السوق ($\\ge$).',
        bodyEn:
          'Every LP model requires non-negative decision variables, a linear objective function, and linear constraints.',
      },
    ],
    walkthrough: [
      {
        titleAr: 'قراءة الجدول وتحديد متغيرات القرار',
        explanationAr:
          'نفرض مثلاً مصنعاً ينتج طاولات ($x_1$) وكراسي ($x_2$). نبدأ دائماً بتحديد الكميات المجهولة المراد حسابها وإضافة شرط عدم السلبية.',
        formulaTex: 'x_1 = \\text{Tables}, \\quad x_2 = \\text{Chairs}, \\qquad x_1, x_2 \\ge 0',
      },
      {
        titleAr: 'صياغة دالة الهدف (Objective Function)',
        explanationAr:
          'إذا كان ربح الطاولة $50$ وربح الكرسي $40$ والمطلوب تعظيم الربح الإجمالي، نكتب دالة الهدف خطياً:',
        formulaTex: '\\max Z = 50x_1 + 40x_2',
      },
      {
        titleAr: 'تحويل الموارد والمتطلبات إلى قيود خطية',
        explanationAr:
          'عبارة "لا يتجاوز" أو "المتاح" تعني $\\le$، وعبارة "على الأقل" تعني $\\ge$. مثال الساعات والمواد:',
        visual: {
          kind: 'table',
          captionAr: 'مثال قيود الإنتاج المتوازنة',
          headers: ['Resource / Rule', 'Linear Inequality'],
          rows: [
            ['Carpentry (max 240 hr)', '$6x_1 + 4x_2 \\le 240$'],
            ['Painting (max 100 hr)', '$x_1 + 2x_2 \\le 100$'],
            ['Min Chairs Quota (at least 10)', '$x_2 \\ge 10$'],
          ],
        },
      },
    ],
    videos: [
      { title: 'Lec 1 — Introduction', videoId: 'ZsG2d8Uo2b8' },
      { title: 'Lec 2 — Model Building', videoId: 'jvSZ2XPWhKU' },
      { title: 'Lec 3 — Model Building', videoId: 'XkdQw6i4Sk4' },
      { title: 'Lec 4 — Model Building', videoId: 'R0OprELnqFg' },
    ],
  },
  {
    id: 'ch2',
    code: 'Ch. 2',
    titleAr: 'الطريقة البيانية لمتغيرين',
    titleEn: 'Graphical Method (2 Variables)',
    summaryAr:
      'تمثيل القيود في المستوى $(x_1, x_2)$، تحديد منطقة الحلول الممكنة المحدبة، وحساب قيمة $Z$ عند رؤوس المنطقة.',
    summaryEn:
      'Plot linear boundaries in the $(x_1, x_2)$-plane, shade the convex feasible region, and find optimality via corner-point evaluation.',
    ksuExamTipAr:
      'الحالات الأربع الأساسية بالاختبار: حل وحيد، عدم وجود حل ممكن (منطقة فارغة)، حلول مثلى متعددة على ضلع كامل، أو حل غير محدود (Unbounded).',
    ksuExamTipEn:
      'Always test all 4 graphical outcomes: unique corner optimum, infeasible, multiple optimal solutions, and unbounded solution.',
    foundation: {
      contextAr:
        'عندما يكون لدينا متغيران فقط ($x_1, x_2$) يمكننا رسم كل قيد كخط مستقيم على ورقة رسم بياني لنرى بالعين أين تقع الحلول المسموحة وأين يقع أفضل حل.',
      parts: [
        {
          termEn: 'Feasible Region',
          meaningAr:
            'المنطقة المظللة المشتركة التي تحقق جميع القيود في وقت واحد (تقع غالباً في الربع الأول لأن $x_1, x_2 \\ge 0$).',
        },
        {
          termEn: 'Corner Points (Vertices)',
          meaningAr:
            'زوايا المنطقة المضلعة (رؤوس التلاقي بين مستقيمات القيود أو المحاور).',
        },
        {
          termEn: 'Iso-Profit / Iso-Cost Line',
          meaningAr:
            'خط دالة الهدف الوهمي الذي نحركه موازياً لنفسه نحو الزيادة أو النقصان لاختبار الرؤوس.',
        },
        {
          termEn: '4 Graphical Cases',
          meaningAr:
            'حل وحيد، منطقة فارغة (Infeasible)، تعدد حلول على ضلع، أو حل غير محدود (Unbounded).',
        },
      ],
      whyAr:
        'تضمن مبرهنة نقاط الزاوية أن الحل الأمثل (إن وُجد) يقع دائماً عند أحد رؤوس المنطقة الممكنة لأن دالة الهدف خطية؛ لذلك يكفي حساب قيمة $Z$ عند الزوايا فقط بدلاً من فحص جميع النقاط.',
      howStepsAr: [
        'حوّل كل متباينة قيد إلى معادلة خط مستقيم وأوجد تقاطعيه مع المحورين ($x_1=0$ ثم $x_2=0$).',
        'اختر نقطة اختبار مثل $(0,0)$ لتحديد جهة التظليل الصحيحة لكل قيد.',
        'أوجد إحداثيات رؤوس المنطقة المشتركة بحل معادلتي الخطين المتقاطعين عند كل زاوية.',
        'عوّض كل رأس في دالة الهدف $Z$: اختر الأكبر للتعظيم أو الأصغر للتصغير.',
      ],
    },
    checklistAr: [
      'إيجاد نقطتي التقاطع مع المحورين لكل قيد وتحديد اتجاه التظليل بنقطة اختبار مثل $(0,0)$',
      'إيجاد نقاط الزاوية (الركنية) بحل تقاطع المستقيمات جبرياً',
      'تقييم $Z$ عند كل رأس أو استخدام ميل خط تساوي الربح $-c_1/c_2$',
      'تشخيص حالات تعدد الحلول المثلى وعدم المحدودية وعدم الإمكانية',
    ],
    checklistEn: [
      'Find intercepts and test feasibility half-plane using $(0,0)$',
      'Solve active constraint intersections to locate all corner points',
      'Evaluate $Z$ at all corners',
      'Diagnose unique, infeasible, alternative optima, and unbounded cases',
    ],
    formulas: [
      {
        labelAr: 'مبرهنة نقاط الزاوية وحل التقاطع',
        labelEn: 'Corner-Point & Cramer Intersection',
        tex: 'a_{11}x_1 + a_{12}x_2 = b_1, \\; a_{21}x_1 + a_{22}x_2 = b_2 \\implies x_1 = \\frac{\\Delta x_1}{\\Delta}, \\; x_2 = \\frac{\\Delta x_2}{\\Delta}',
      },
      {
        labelAr: 'ميل دالة الهدف (Iso-Profit / Iso-Cost)',
        labelEn: 'Iso-Profit / Iso-Cost Slope',
        tex: 'Z = c_1 x_1 + c_2 x_2 \\implies \\text{slope} = -\\frac{c_1}{c_2}',
      },
    ],
    concepts: [
      {
        titleAr: 'الحالات الأربع لنتيجة الحل البياني',
        titleEn: 'Four Possible Graphical Outcomes',
        bodyAr:
          'في نموذج المتغيرين تكون النتيجة واحدة من أربع: حل أمثل وحيد عند رأس واحد، عدم وجود حل ممكن (تقاطع القيود فارغ)، عدد لا نهائي من الحلول المثلى (الهدف موازٍ لضلع أمثل)، أو حل غير محدود عندما ينمو $Z$ إلى ما لا نهاية داخل منطقة مفتوحة.',
        bodyEn:
          'A 2-variable LP yields: unique optimal corner, infeasible, multiple optima, or unbounded.',
      },
    ],
    walkthrough: [
      {
        titleAr: 'إيجاد تقاطعات المحاور وتحديد المنطقة الممكنة',
        explanationAr:
          'للمسألة $\\max Z = 5x_1 + 4x_2$ تحت القيدين $6x_1 + 4x_2 \\le 24$ و $x_1 + 2x_2 \\le 6$ ($x_1, x_2 \\ge 0$): نضع $x_1=0$ ثم $x_2=0$ لرسم كل مستقيم، والنقطة $(0,0)$ تحقق القيدين فيكون التظليل نحو الأصل.',
        formulaTex: 'L_1: (4, 0),\\; (0, 6) \\qquad L_2: (6, 0),\\; (0, 3)',
      },
      {
        titleAr: 'حساب رؤوس منطقة الحلول الممكنة',
        explanationAr:
          'نقاط الزاوية المحصورة داخل المنطقة الممكنة هي: $(0,0)$، $(4,0)$، $(0,3)$، وتقاطع $L_1$ مع $L_2$: بطرح معادلتيهما نحصل على $(3, 1.5)$.',
        formulaTex: '6x_1 + 4x_2 = 24, \\; 2x_1 + 4x_2 = 12 \\implies 4x_1 = 12 \\implies x_1 = 3,\\; x_2 = 1.5',
      },
      {
        titleAr: 'تقييم $Z$ عند جميع الرؤوس لاختيار الأمثل',
        explanationAr:
          'نعوّض إحداثيات كل رأس في $Z = 5x_1 + 4x_2$. أكبر قيمة هي $Z = 21$ عند النقطة $(3, 1.5)$.',
        visual: {
          kind: 'table',
          captionAr: 'مقارنة قيم دالة الهدف عند الرؤوس',
          headers: ['Corner Point $(x_1, x_2)$', 'Evaluation', '$Z$'],
          rows: [
            ['$(0, 0)$', '$5(0)+4(0)$', '$0$'],
            ['$(0, 3)$', '$5(0)+4(3)$', '$12$'],
            ['$(4, 0)$', '$5(4)+4(0)$', '$20$'],
            ['$(3, 1.5)$ ★ Optimal', '$5(3)+4(1.5)$', '$21$'],
          ],
        },
      },
    ],
    videos: [
      { title: 'Lec 5 — Graphical Method', videoId: '0dp4F8Bk1f8' },
      { title: 'Lec 6 — Graphical Method', videoId: '15Ix_T_n7kM' },
      { title: 'Lec 7 — Graphical Method', videoId: 'Tlx0XGeyKaE' },
      { title: 'Lec 8 — Exam I Review', videoId: 'g0al-N9News', isReview: true },
      { title: 'Lec 9 — Exam I Review', videoId: 'iQauB4hO_Ls', isReview: true },
    ],
  },
  {
    id: 'ch3',
    code: 'Ch. 3',
    titleAr: 'تحليل الحساسية (البياني)',
    titleEn: 'Sensitivity Analysis',
    summaryAr:
      'دراسة أثر تغيير الطرف الأيمن للقيود $b_i$ (أسعار الظل ومدى الصلاحية) وأثر تغيير معاملات دالة الهدف $c_j$ دون تغيّر نقطة الأساس المثلى.',
    summaryEn:
      'Analyze how changes in RHS values $b_i$ (shadow prices and validity intervals) and objective coefficients $c_j$ affect the optimal solution.',
    ksuExamTipAr:
      'مصطلحات شرائح المقرر: القيد المربوط يُكتب "Bending constraint" (مورد نادر rare resource)، وغير المربوط "Non-bending" (مورد متاح available resource). وسعر الظل في المقرر دائماً $\\ge 0$.',
    ksuExamTipEn:
      'Slides write "Bending constraint" (rare resource) and "Non-bending" (available resource). Shadow Price is always $\\ge 0$.',
    foundation: {
      contextAr:
        'بعد حل المسألة وإيجاد خطة الإنتاج المثالية، تتغير ظروف السوق غالباً: قد يرتفع سعر بيع منتج أو تزداد ساعات عمل متاحة. تحليل الحساسية يجيب: متى يبقى حلّنا السابق هو الأفضل دون إعادة حل المسألة؟ وكم يزيد ربحنا إذا أضفنا وحدة مورد؟',
      parts: [
        {
          termEn: 'Bending / Rare Resource',
          meaningAr:
            'قيد مربوط يمر خطه بالنقطة المثلى واستُهلك كاملاً (الفائض $\\text{Slack} = 0$).',
        },
        {
          termEn: 'Non-Bending / Available Resource',
          meaningAr:
            'قيد غير مربوط لا يمر بالنقطة المثلى وله فائض غير مستخدم ($\\text{Slack} > 0$).',
        },
        {
          termEn: 'Shadow Price ($\\ge 0$)',
          meaningAr:
            'مقدار التغير في $Z$ عند تغيير الطرف الأيمن $b_i$ بوحدة واحدة (ويساوي $0$ للمورد غير المربوط).',
        },
        {
          termEn: 'Range of Optimality / Feasibility',
          meaningAr:
            'المدى المسموح لتغيّر معاملات الهدف $c_j$ أو الموارد $b_i$ مع بقاء نفس الأساس.',
        },
      ],
      whyAr:
        'إضافة مورد متاح أصلاً وفيه فائض لا تفيد شيئاً (سعر ظله صفر)، بينما إضافة ساعة لمورد نادر مستنفد تفتح المنطقة الممكنة وترفع الربح بمقدار سعر الظل ما دام القيد المربوط لم يتجاوز الرأس المجاور.',
      howStepsAr: [
        'عوّض النقطة المثلى في كل قيد: المتساوي يُسمى Bending (مربوط) والباقي Non-bending.',
        'لمدى $c_1, c_2$: احصر ميل الهدف $-c_1/c_2$ بين ميلي القيدين المربوطين عند النقطة المثلى.',
        'لمدى $b_i$: حرّك القيد المربوط موازياً لنفسه حتى الرأسين المجاورين، واحسب أقل وأكبر قيمة $b_i$.',
        'احسب سعر الظل غير السالب: $\\frac{|Z_{\\text{new}} - Z_{\\text{old}}|}{|b_{\\text{new}} - b_{\\text{old}}|}$.',
      ],
    },
    checklistAr: [
      'التمييز بين القيد المربوط ($\\text{Bending},\\; \\text{slack} = 0$) والقيد غير المربوط ($\\text{Non-bending},\\; \\text{slack} > 0$)',
      'إزاحة القيد المربوط موازياً نحو الرأس المجاور لحساب $\\Delta$ والفترة $[b_{\\min}, b_{\\max}]$',
      'حساب سعر الظل غير السالب $|Z_{\\text{new}} - Z_{\\text{old}}| / |b_{\\text{new}} - b_{\\text{old}}|$ (وصفر لغير المربوط)',
      'حصر ميل دالة الهدف $-c_1/c_2$ بين ميلي القيدين المربوطين لإيجاد مجال $c_1$ و $c_2$',
    ],
    checklistEn: [
      'Classify tight constraints (Bending, $\\text{slack}=0$) vs inactive (Non-bending, $\\text{slack}>0$)',
      'Shift bending constraint parallel to adjacent corners for $[b_{\\min}, b_{\\max}]$',
      'Compute Shadow Price $= |Z_{\\text{new}} - Z_{\\text{old}}| / \\Delta$ ($0$ for non-bending)',
      'Bound $-c_1/c_2$ between the two binding constraint slopes',
    ],
    formulas: [
      {
        labelAr: 'سعر الظل (Shadow Price)',
        labelEn: 'Shadow Price (KSU Non-Negative Convention)',
        tex: '\\text{Shadow Price} = \\frac{|Z_{\\text{new}} - Z_{\\text{old}}|}{|b_{\\text{new}} - b_{\\text{old}}|} = \\frac{|\\Delta Z|}{\\Delta b} \\ge 0',
        noteAr: 'يساوي صفراً دائماً لأي قيد غير مربوط (Available / Non-bending).',
        noteEn: 'Always $0$ for any non-bending constraint.',
      },
      {
        labelAr: 'مدى صلاحية معاملات الهدف ($c_1, c_2$)',
        labelEn: 'Objective Coefficient Slope Bounds',
        tex: '\\text{slope}_{\\text{binding},1} \\le -\\frac{c_1}{c_2} \\le \\text{slope}_{\\text{binding},2}',
      },
    ],
    concepts: [
      {
        titleAr: 'سعر الظل للموارد النادرة مقابل المتاحة',
        titleEn: 'Binding (Rare) vs Non-Binding (Available) Resources',
        bodyAr:
          'إذا مرّ مستقيم القيد بالنقطة المثلى فهو قيد مربوط (Bending) ومورده نادر؛ زيادة وحدة واحدة تغيّر $Z$ بمقدار سعر الظل. أما القيد غير المار بالنقطة المثلى ففيه فائض ($\\text{slack} > 0$) وسعر ظله $= 0$.',
        bodyEn:
          'Binding constraints pass through the optimal corner; loose constraints have positive slack and zero shadow price.',
      },
    ],
    walkthrough: [
      {
        titleAr: 'تصنيف القيود عند النقطة المثلى $(3, 1.5)$',
        explanationAr:
          'نعوض النقطة المثلى $(3, 1.5)$ في القيود: كلا القيدين $6(3)+4(1.5)=24$ و $(3)+2(1.5)=6$ يتحقق بالمساواة التامة، إذن كلاهما قيد مربوط (Bending) ومورد نادر.',
        formulaTex: '\\text{Slack } s_1 = 0, \\quad s_2 = 0 \\implies \\text{Both Bending (Rare)}',
      },
      {
        titleAr: 'إيجاد مدى صلاحية $c_1$ (مع تثبيت $c_2 = 4$)',
        explanationAr:
          'نحصر ميل دالة الهدف بين ميلي القيدين المربوطين عند $(3, 1.5)$ وهما $-3/2$ و $-1/2$:',
        formulaTex: '-\\frac{3}{2} \\le -\\frac{c_1}{4} \\le -\\frac{1}{2} \\implies 2 \\le c_1 \\le 6',
      },
      {
        titleAr: 'حساب سعر الظل للقيد الأول ($b_1$)',
        explanationAr:
          'تتقاطع حدود $b_1$ الممكنة على القيد الثاني بين $(0,3)$ حيث $b_1=12$ و $(6,0)$ حيث $b_1=36$. إذا تغيّر $b_1$ إلى $25$ يصبح $x_1 = 3.25, x_2 = 1.375$ و $Z_{\\text{new}} = 21.75$:',
        formulaTex: 'b_1 \\in [12, 36], \\qquad \\text{Shadow Price}_1 = \\frac{|21.75 - 21|}{|25 - 24|} = 0.75',
      },
    ],
    videos: [
      { title: 'Lec 10 — Sensitivity Analysis', videoId: 'LHR-QpkrJVo' },
      { title: 'Lec 11 — Sensitivity Analysis', videoId: '50wLcFNmdSk' },
    ],
  },
  {
    id: 'ch4',
    code: 'Ch. 4',
    titleAr: 'خوارزمية السمبلكس',
    titleEn: 'The Simplex Algorithm',
    summaryAr:
      'تحويل البرنامج الخطي إلى الصيغة القياسية بإضافة متغيرات الفائض والعجز، وبناء جداول السمبلكس، واختبار النسبة، وتشخيص التلاشي وتعدد الحلول وعدم المحدودية.',
    summaryEn:
      'Convert LPPs to standard form with slack ($s_i$) and excess ($e_i$) variables, execute Simplex tableaus, ratio tests, and diagnose special cases.',
    ksuExamTipAr:
      'نمط الاختبار الأشهر في الميد الثاني (تكرر في 451 و 452 و 462): جدول سمبلكس وسيط مع خلايا رمزية ($A, B, C, D, E$) ويُطلب إجراء تكرار واحد ثم تحديد حالة التلاشي.',
    ksuExamTipEn:
      'Top Mid-2 Pattern: execute one pivot step on an intermediate tableau to determine masked cells and degeneracy.',
    foundation: {
      contextAr:
        'الطريقة البيانية تعجز عن الرسم إذا كان لدينا 3 منتجات أو أكثر! خوارزمية السمبلكس تحوّل المتباينات إلى معادلات وتحل المسائل الضخمة جبرياً عبر جدول منظّم.',
      parts: [
        {
          termEn: 'Slack ($+s_i$) & Excess ($-e_i$)',
          meaningAr:
            'متغيرات مساعدة لتحويل قيود ($\\le$) و ($\\ge$) إلى معادلات مساواة ($=$) في الصيغة القياسية.',
        },
        {
          termEn: 'Basic Variables (BV) & RHS',
          meaningAr:
            'المتغيرات النشطة في الحل الحالي وقيمها الموجودة في عمود الطرف الأيمن ($\\text{RHS}$).',
        },
        {
          termEn: 'Entering Variable (Row 0)',
          meaningAr:
            'المتغير الأفضل للدخول إلى الحل: الأكثر سالبية في صف $Z$ للتعظيم، والأكثر موجبية للتصغير.',
        },
        {
          termEn: 'Minimum Ratio Test (RT)',
          meaningAr:
            'قسمة $\\text{RHS} / a_{ik}$ للقيم الموجبة فقط ($a_{ik} > 0$) لتحديد المتغير الذي يخرج أولاً.',
        },
      ],
      whyAr:
        'بدلاً من فحص جميع الرؤوس عشوائياً، يبدأ السمبلكس من نقطة البداية $(0,0)$ ويتنقل من زاوية إلى زاوية مجاورة تحسّن قيمة $Z$ باستمرار حتى لا يبقى أي اتجاه يحسّنها.',
      howStepsAr: [
        'حوّل جميع القيود إلى معادلات بإضافة $+s_i$ لـ ($\\le$) أو طرح $-e_i$ لـ ($\\ge$).',
        'رتب صف الهدف بصيغة $Z - c_1 x_1 - \\dots = 0$ وافحص: هل هناك معامل سالب (في $\\max$) أو موجب (في $\\min$)؟',
        'اختر المتغير الداخل ثم طبّق اختبار النسبة $\\text{RHS}/a_{ik}$ ($a_{ik}>0$) لتحديد الصف الخارج والمحور.',
        'اقسم صف المحور على عنصر المحور، ثم صفّر باقي عموده، وكرر حتى تتحقق المثالية.',
      ],
    },
    checklistAr: [
      'إضافة $+s_i$ لقيود $\\le$ و $-e_i$ لقيود $\\ge$ وحساب عدد المتغيرات $n$ والأساسية $m$ والحلول $\\binom{n}{m}$',
      'اتفاقية صف الهدف: $Z - c_1 x_1 - c_2 x_2 - \\dots = 0$ (في $\\max$ يدخل الأكثر سالبية؛ في $\\min$ الأكثر موجبية)',
      'تطبيق اختبار النسبة $\\text{RHS} / a_{ik}$ على الأعداد الموجبة تماماً فقط ($a_{ik} > 0$)',
      'تمييز التلاشي ($\\text{RHS} = 0$ أو فائز $\\text{RT} = 0$)، عدم المحدودية ($\\forall a_{ik} \\le 0$)، وتعدد الحلول (معامل متغير غير أساسي $= 0$)',
    ],
    checklistEn: [
      'Add $+s_i$ or subtract $-e_i$; count BVs ($m$), NBVs ($n-m$), and $\\binom{n}{m}$ solutions',
      'Row-0 convention $Z - \\sum c_j x_j = 0$',
      'Minimum Ratio Test over $a_{ik} > 0$ only',
      'Diagnose Degeneracy, Unboundedness, and Multiple Optima',
    ],
    formulas: [
      {
        labelAr: 'عدد الحلول الأساسية الممكنة نظرياً',
        labelEn: 'Total Number of Basic Solutions',
        tex: '\\binom{n}{m} = \\frac{n!}{m!(n-m)!}, \\quad \\text{Basic} = m, \\quad \\text{Non-basic} = n - m',
      },
      {
        labelAr: 'اختبار النسبة وقاعدة التحديث الدوراني',
        labelEn: 'Minimum Ratio Test & Pivot Row Operation',
        tex: '\\text{RT}_i = \\frac{\\text{RHS}_i}{a_{ik}} \\; (a_{ik} > 0), \\qquad R_{\\text{new}} = R_{\\text{old}} - c_{\\text{pivot col}} \\cdot R_{\\text{pivot}}',
      },
    ],
    concepts: [
      {
        titleAr: 'شروط التوقف والحالات الخاصة في جدول السمبلكس',
        titleEn: 'Stopping Criteria & Special Cases in Simplex Tableaus',
        bodyAr:
          'في تعظيم $Z$ يتوقف التكرار عندما تكون جميع معاملات صف $Z$ غير سالبة ($\\ge 0$)، وفي التصغير عندما تكون كلها $\\le 0$. وعند تساوي $\\text{RT}=0$ أو وجود $\\text{RHS}=0$ تظهر حالة التلاشي (Degeneracy) ولا تتحسن $Z$ ($\\Delta Z = 0$).',
        bodyEn:
          'Max stops when all Row-0 NBV entries are $\\ge 0$; Min stops when all are $\\le 0$. Winning ratio $0$ implies degeneracy ($\\Delta Z = 0$).',
      },
    ],
    workedVisual: {
      kind: 'simplex',
      captionAr: 'جدول سمبلكس لاختبار اختيار المتغير الداخل والخارج والتلاشي',
      captionEn: 'Simplex Tableau Example ($X_4$ enters, $X_3$ leaves with $\\text{RT} = 0$)',
      headers: ['BV', 'X1', 'X2', 'X3', 'X4', 'S1', 'S2', 'S3', 'S4', 'RHS', 'RT'],
      pivotColIndex: 4,
      pivotCellCoord: { rowIndex: 1, colIndex: 4 },
      rows: [
        { bv: 'Z', cells: [0, 3.17, 0, -1.33, -0.33, 0, 0, 1.83, 15], ratio: '—', isZRow: true },
        { bv: 'X3', cells: [0, -1.33, 1, 0.67, 0.67, 0, 0, -0.67, 0], ratio: '$0/0.67 = 0$ ★', isPivotRow: true },
        { bv: 'S2', cells: [0, 0.17, 0, 1.67, -0.33, 1, 0, -0.17, 6], ratio: '$6/1.67 = 3.59$' },
        { bv: 'S3', cells: [0, -3.83, 0, 2.17, 1.67, 0, 1, -3.17, 2], ratio: '$2/2.17 = 0.92$' },
        { bv: 'X1', cells: [1, 3.5, 0, -0.5, -1.0, 0, 0, 1.5, 5], ratio: '— ($a_{ik} < 0$)' },
      ],
    },
    walkthrough: [
      {
        titleAr: 'التكرار 0: الجدول الابتدائي واختيار المحور الأول',
        explanationAr:
          'للمسألة $\\max Z = 5x_1 + 4x_2$ تحت $6x_1+4x_2 \\le 24$ و $x_1+2x_2 \\le 6$: نبدأ بالأساسيين $(s_1, s_2)$. أكبر سالب في صف $Z$ هو $-5$ لـ $x_1$ (يدخل)، وأصغر نسبة موجبة هي $24/6 = 4$ فيخرج $s_1$.',
        visual: {
          kind: 'simplex',
          captionAr: 'التكرار الابتدائي ($x_1$ يدخل، $s_1$ يخرج عند المحور $6$)',
          headers: ['BV', 'x1', 'x2', 's1', 's2', 'RHS', 'RT'],
          pivotColIndex: 1,
          pivotCellCoord: { rowIndex: 1, colIndex: 1 },
          rows: [
            { bv: 'Z', cells: [-5, -4, 0, 0, 0], ratio: '—', isZRow: true },
            { bv: 's1', cells: [6, 4, 1, 0, 24], ratio: '$24/6 = 4$ ★', isPivotRow: true },
            { bv: 's2', cells: [1, 2, 0, 1, 6], ratio: '$6/1 = 6$' },
          ],
        },
      },
      {
        titleAr: 'التكرار 1: تحديث الصفوف واختيار المحور الثاني',
        explanationAr:
          'بقسمة صف $s_1$ على $6$ وتصفير باقي عمود $x_1$ يصبح $Z = 20$. لا يزال معامل $x_2$ سالباً ($-2/3$)، فيدخل $x_2$ وأصغر نسبة هي $2/(4/3) = 3/2$ فيخرج $s_2$.',
        visual: {
          kind: 'simplex',
          captionAr: 'التكرار 1 ($x_2$ يدخل، $s_2$ يخرج عند المحور $4/3$)',
          headers: ['BV', 'x1', 'x2', 's1', 's2', 'RHS', 'RT'],
          pivotColIndex: 2,
          pivotCellCoord: { rowIndex: 2, colIndex: 2 },
          rows: [
            { bv: 'Z', cells: [0, '$-2/3$', '$5/6$', 0, 20], ratio: '—', isZRow: true },
            { bv: 'x1', cells: [1, '$2/3$', '$1/6$', 0, 4], ratio: '$4 / (2/3) = 6$' },
            { bv: 's2', cells: [0, '$4/3$', '$-1/6$', 1, 2], ratio: '$2 / (4/3) = 3/2$ ★', isPivotRow: true },
          ],
        },
      },
      {
        titleAr: 'التكرار 2: الوصول للجدول الأمثل',
        explanationAr:
          'بعد التدوير الثاني تصبح جميع معاملات صف $Z$ غير سالبة ($\\ge 0$). الحل الأمثل: $x_1 = 3,\\; x_2 = 1.5$ وأقصى ربح $Z = 21$.',
        visual: {
          kind: 'simplex',
          captionAr: 'الجدول الأمثل النهائي ($Z = 21$)',
          headers: ['BV', 'x1', 'x2', 's1', 's2', 'RHS'],
          rows: [
            { bv: 'Z', cells: [0, 0, '$3/4$', '$1/2$', 21], isZRow: true },
            { bv: 'x1', cells: [1, 0, '$1/4$', '$-1/2$', 3] },
            { bv: 'x2', cells: [0, 1, '$-1/8$', '$3/4$', '$3/2$'] },
          ],
        },
      },
    ],
    videos: [
      { title: 'Lec 12 — Simplex Method', videoId: 'wz9N4otBH8Q' },
      { title: 'Lec 13 — Simplex Method', videoId: 'TFBKjzJRJjE' },
      { title: 'Lec 14 — Simplex Method', videoId: 'T90r3UZWpO0' },
      { title: 'Lec 15 — Exam II Review', videoId: 'a2B9Xx_fn0s', isReview: true },
      { title: 'Lec 16 — Exam II Review', videoId: 'xBmq4MNrDg0', isReview: true },
    ],
  },
  {
    id: 'ch5',
    code: 'Ch. 5',
    titleAr: 'نموذج النقل وطريقة MODI',
    titleEn: 'Transportation Model & MODI (u-v)',
    summaryAr:
      'صياغة قيود العرض والطلب، موازنة الجدول بصف/عمود وهمي، إيجاد الحل الابتدائي بالركن الشمالي الغربي ($\\text{NWCM}$)، واختبار الأمثلية بطريقة $u$-$v$ وحلقات التحوير المغلقة.',
    summaryEn:
      'Formulate supply/demand constraints, balance surplus/shortage with dummy rows/columns, build an IBFS via North-West Corner Method (NWCM), and optimize via MODI $u$-$v$ multipliers and closed loops.',
    ksuExamTipAr:
      'تتكرر أسئلة النقل في الاختبار النهائي بصيغ ثابتة: تحديد قيد صف/عمود، قيمة $x_{ij}$ بالركن الشمالي الغربي، حساب $u_i$ و $v_j$ و $\\delta_{ij}$، وتنفيذ حلقة تحوير واحدة مع مقدار التحسن في $Z$.',
    ksuExamTipEn:
      'Transportation MCQs focus on LP row/col constraints, NWCM allocations, MODI $u_i/v_j/\\delta_{ij}$, and one closed-loop improvement.',
    warningBannerAr:
      'تنبيه إشارة مهم: الاختبارات الرسمية وشرائح المقرر تعتمد $\\delta_{ij} = u_i + v_j - c_{ij}$ (الأمثلية في التصغير عندما تكون كل $\\delta_{ij} \\le 0$، وتدخل أكبر $\\delta_{ij} > 0$). وتوجد مذكرة إضافية تستخدم الإشارة المعاكسة $\\Delta_{ij} = c_{ij} - u_i - v_j = -\\delta_{ij}$.',
    warningBannerEn:
      'SIGN CONVENTION ALERT: Official KSU exams use $\\delta_{ij} = u_i + v_j - c_{ij}$ (Min is optimal iff all $\\delta_{ij} \\le 0$).',
    foundation: {
      contextAr:
        'لديك عدة مستودعات أو مصانع (عرض $a_i$) وعدة أسواق أو عملاء (طلب $b_j$)، ولكل مسار تكلفة نقل محددة للوحدة $c_{ij}$. المطلوب توزيع البضائع بحيث نلبي كل الطلبات بأقل تكلفة نقل إجمالية.',
      parts: [
        {
          termEn: 'Supply ($a_i$) & Demand ($b_j$)',
          meaningAr:
            'كميات الإنتاج المتوفرة في الصفوف والكميات المطلوبة في الأعمدة؛ يجب أن يتساويا ($\\sum a_i = \\sum b_j$).',
        },
        {
          termEn: 'Unit Cost ($c_{ij}$) & Allocation ($x_{ij}$)',
          meaningAr:
            'المربع الصغير في ركن الخلية يمثل تكلفة نقل وحدة واحدة، والرقم داخل الخلية هو الكمية المشحونة.',
        },
        {
          termEn: 'Dummy Row / Column ($0$ Cost)',
          meaningAr:
            'صف أو عمود وهمي بتكلفة $0$ نضيفه عند عدم التوازن لتعويض العجز أو استيعاب الفائض.',
        },
        {
          termEn: 'Multipliers ($u_i, v_j$) & $\\delta_{ij}$',
          meaningAr:
            'مؤشرات الصفوف والأعمدة في طريقة $\\text{MODI}$ لاختبار هل هناك مسار فارغ يخفض التكلفة إذا استخدمناه.',
        },
      ],
      whyAr:
        'نموذج النقل يختصر جدول السمبلكس الضخم في مصفوفة بسيطة. ومؤشر $\\delta_{ij} = u_i + v_j - c_{ij}$ يحسب مقدار التوفير لكل وحدة عند فتح مسار فارغ؛ فإذا كان موجباً ننفذ حلقة مغلقة $(+,-)$ تحافظ على توازن العرض والطلب في كل صف وعمود.',
      howStepsAr: [
        'تحقق من توازن مجموع العرض والطلب، وأضف صفاً أو عموداً وهمياً بتكلفة $0$ إن اختلفا.',
        'أوجد الحل الابتدائي بالركن الشمالي الغربي ($\\text{NWCM}$) وتأكد أن عدد الخلايا المملوءة $= m+n-1$.',
        'ضع $u_1 = 0$ واحسب بقية $u_i, v_j$ من الخلايا المملوءة ($u_i + v_j = c_{ij}$).',
        'احسب $\\delta_{ij} = u_i + v_j - c_{ij}$ للفارغة: إن كانت كل $\\delta_{ij} \\le 0$ توقف، وإلا أدخل أكبر قيمة موجبة عبر حلقة $(+,-)$ بقيمة $\\theta = \\min(-)$.',
      ],
    },
    checklistAr: [
      'التحقق من التوازن $\\sum a_i = \\sum b_j$ (فائض عرض $\\to$ عمود وهمي؛ عجز عرض $\\to$ صف وهمي بتكلفة $0$)',
      'تطبيق الركن الشمالي الغربي والتحقق من عدد الخلايا المملوءة $= m + n - 1$ (مع إضافة $\\varepsilon$ عند التلاشي)',
      'حساب مضاعفات $u_i + v_j = c_{ij}$ للخلايا المملوءة بوضع $u_1 = 0$',
      'حساب $\\delta_{ij} = u_i + v_j - c_{ij}$ للفارغة ورسم الحلقة المغلقة $(+,-)$ وحساب $\\theta = \\min(-)$',
      'تحويل مسألة التعظيم عبر $c\'_{ij} = P_{\\max} - p_{ij}$ واستبعاد المسارات المحظورة ($c_{ij} = \\infty$)',
    ],
    checklistEn: [
      'Check balance $\\sum a_i = \\sum b_j$',
      'Apply NWCM and verify occupied cells $= m + n - 1$',
      'Solve $u_1 = 0$ and $u_i + v_j = c_{ij}$',
      'Evaluate $\\delta_{ij} = u_i + v_j - c_{ij}$ and trace $(+,-)$ loop',
      'Handle Maximization via $P_{\\max} - p_{ij}$ and $\\infty$ routes',
    ],
    formulas: [
      {
        labelAr: 'معادلات $u$-$v$ واختبار الأمثلية ($\\delta_{ij}$)',
        labelEn: 'MODI Multipliers & Optimality Test $\\delta_{ij}$',
        tex: 'u_1 = 0, \\quad u_i + v_j = c_{ij} \\; (\\text{occupied}), \\qquad \\delta_{ij} = u_i + v_j - c_{ij} \\; (\\text{empty})',
        noteAr: 'التصغير أمثل $\\iff$ كل $\\delta_{ij} \\le 0$. والتحسن في التكلفة بعد حلقة واحدة $= \\theta \\times \\delta^*$.',
        noteEn: 'Min optimal iff all $\\delta_{ij} \\le 0$. Reduction $= \\theta \\times \\delta^*$.',
      },
      {
        labelAr: 'شرط الخلايا الأساسية والتحويل للتعظيم',
        labelEn: 'Basic Cell Count & Max-to-Min Loss Matrix',
        tex: '\\#\\text{Basic Cells} = m + n - 1, \\qquad c\'_{ij} = P_{\\max} - p_{ij}',
      },
    ],
    concepts: [
      {
        titleAr: 'خطوات حلقة التحوير المغلقة (Closed Loop)',
        titleEn: 'Closed-Loop Pivoting Rules',
        bodyAr:
          'تبدأ الحلقة عند الخلية الفارغة الداخلة ($+$) وتنعطف $90^\\circ$ على خلايا أساسية مملوءة فقط مع تناوب الإشارات ($+, -, +, -$) حتى تغلق. وتكون $\\theta = \\min\\{\\text{allocations at } (-)\\}$.',
        bodyEn:
          'Start at entering cell $(+)$, turn $90^\\circ$ on occupied cells alternating $(+,-)$, set $\\theta = \\min(-)$.',
      },
    ],
    walkthrough: [
      {
        titleAr: 'الخطوة 1: إيجاد الحل الابتدائي بالركن الشمالي الغربي ($\\text{NWCM}$)',
        explanationAr:
          'في مثال اختبار 432 المتوازن ($\\sum a_i = \\sum b_j = 60$): نبدأ من أعلى اليسار $(S_1, D_1)$ ونوزع بالحد الأدنى بين العرض والطلب حتى نملأ $m+n-1 = 5$ خلايا بتكلفة مبدئية $Z = 155$.',
        formulaTex: 'Z_{\\text{NWCM}} = 15(3) + 5(2) + 10(3) + 10(3) + 20(2) = 155',
        visual: {
          kind: 'transportation',
          captionAr: 'الخطوة 1: التوزيع الابتدائي $\\text{NWCM}$ ($Z = 155$)',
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
      },
      {
        titleAr: 'الخطوة 2: حساب $u_i, v_j$ ومؤشرات $\\delta_{ij}$ ثم رسم الحلقة',
        explanationAr:
          'بوضع $u_1=0$ وحل $u_i+v_j=c_{ij}$ نحصل على $u=[0,-1,-2]$ و $v=[3,4,4]$. نجد $\\delta_{13} = 0+4-1 = +3 > 0$ فتدخل الخلية $(S_1, D_3)$ بإشارة ($+$)، وتتكون حلقة بأقل سالب $\\theta = \\min(15, 10) = 10$.',
        formulaTex: '\\delta_{13} = u_1 + v_3 - c_{13} = 0 + 4 - 1 = +3 \\implies \\theta = \\min(15, 10) = 10',
        visual: {
          kind: 'transportation',
          captionAr: 'الخطوة 2: اختبار MODI والحلقة المغلقة ($\\theta = 10$)',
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
          u: [0, -1, -2],
          v: [3, 4, 4],
          deltas: [
            [null, -1, 3],
            [null, null, null],
            [-4, -2, null],
          ],
          loopMarks: [
            ['-', null, '+'],
            ['+', null, '-'],
            [null, null, null],
          ],
        },
      },
      {
        titleAr: 'الخطوة 3: الجدول بعد الدورة الأولى وإعادة اختبار MODI',
        explanationAr:
          'تنخفض التكلفة بمقدار $\\theta \\times \\delta_{13} = 10 \\times 3 = 30$ لتصبح $Z = 125$. عند إعادة حساب $u=[0,-1,1],\\; v=[3,4,1]$ نجد $\\delta_{32} = 1+4-4 = +1 > 0$ فتدخل $(S_3,D_2)$ بحلقة $\\theta = 5$.',
        formulaTex: 'Z_1 = 155 - 30 = 125, \\qquad \\delta_{32} = +1 \\implies \\theta = \\min(10, 5, 20) = 5',
        visual: {
          kind: 'transportation',
          captionAr: 'الخطوة 3: بعد التحسين الأول ($Z = 125$) والحلقة الثانية',
          rowLabels: ['S1', 'S2', 'S3'],
          colLabels: ['D1', 'D2', 'D3'],
          costs: [
            [3, 5, 1],
            [2, 3, 3],
            [5, 4, 2],
          ],
          allocations: [
            [5, null, 10],
            [15, 10, null],
            [null, null, 20],
          ],
          supply: [15, 25, 20],
          demand: [20, 10, 30],
          u: [0, -1, 1],
          v: [3, 4, 1],
          deltas: [
            [null, -1, null],
            [null, null, -3],
            [-1, 1, null],
          ],
          loopMarks: [
            ['-', null, '+'],
            ['+', '-', null],
            [null, '+', '-'],
          ],
        },
      },
      {
        titleAr: 'الخطوة 4: الحل الأمثل النهائي (جميع $\\delta_{ij} \\le 0$)',
        explanationAr:
          'بتحويل $\\theta = 5$ تصبح التكلفة $Z^* = 125 - 5(1) = 120$ وتصبح جميع قيم $\\delta_{ij} \\le 0$، إذن الحل أمثل تماماً.',
        formulaTex: 'Z^* = 15(1) + 20(2) + 5(3) + 5(4) + 15(2) = 120',
        visual: {
          kind: 'transportation',
          captionAr: 'الخطوة 4: الحل الأمثل ($Z^* = 120$ وجميع $\\delta_{ij} \\le 0$)',
          rowLabels: ['S1', 'S2', 'S3'],
          colLabels: ['D1', 'D2', 'D3'],
          costs: [
            [3, 5, 1],
            [2, 3, 3],
            [5, 4, 2],
          ],
          allocations: [
            [null, null, 15],
            [20, 5, null],
            [null, 5, 15],
          ],
          supply: [15, 25, 20],
          demand: [20, 10, 30],
          u: [0, 0, 1],
          v: [2, 3, 1],
          deltas: [
            [-1, -2, null],
            [null, null, -2],
            [-2, null, null],
          ],
        },
      },
    ],
    videos: [
      { title: 'Lec 17 — Transportation Problem', videoId: 'WSKcFQ5AoMs' },
      { title: 'Lec 18 — Transportation Problem', videoId: 'XyXG_jTGJeI' },
      { title: 'Lec 19 — Transportation Problem', videoId: '5HWfryCAojI' },
      { title: 'Lec 20 — Transportation Problem', videoId: 'pE8AlKhbYW4' },
      { title: 'Lec 30 — Final Review: Transportation', videoId: 'Q_YsuiaN5d0', isReview: true },
    ],
  },
  {
    id: 'ch6',
    code: 'Ch. 6',
    titleAr: 'نموذج التخصيص والطريقة الهنغارية',
    titleEn: 'Assignment Model & Hungarian Method',
    summaryAr:
      'مسائل التخصيص المتوازنة وغير المتوازنة ($n \\times n$)، الصياغة الثنائية $x_{ij} \\in \\{0,1\\}$، وتحويل التعظيم، والطريقة الهنغارية خطوة بخطوة.',
    summaryEn:
      'Balanced and unbalanced ($n \\times n$) assignment models, binary LP formulation $x_{ij} \\in \\{0,1\\}$, Max-to-Min profit conversion, and the Hungarian Method.',
    ksuExamTipAr:
      'من أكثر المسائل تكراراً في النهائي: مصفوفة تكلفة $3 \\times 3$ و مصفوفة ربح $6 \\times 6$ (عمال 1–6 $\\times$ شوارع 1–6 = $159$). احسب دائماً القيمة النهائية من المصفوفة الأصلية.',
    ksuExamTipEn:
      'Frequently repeated stems: $3 \\times 3$ Cost Matrix and $6 \\times 6$ Profit Matrix ($159$). Always sum costs/profits from the ORIGINAL matrix.',
    foundation: {
      contextAr:
        'لديك مثلاً 4 عمال و 4 مهام، والشرط الصارم هو تخصيص عامل واحد لكل مهمة ومهمة واحدة لكل عامل ($1$-to-$1$) بحيث تكون التكلفة الإجمالية أقل ما يمكن (أو الربح الإجمالي أكبر ما يمكن).',
      parts: [
        {
          termEn: 'Binary Decision Variable $x_{ij} \\in \\{0, 1\\}$',
          meaningAr:
            'إما نعيّن العامل $i$ للمهمة $j$ ($x_{ij}=1$) أو لا نعيّنه ($x_{ij}=0$) بدون تجزئة.',
        },
        {
          termEn: 'One-to-One Constraints ($\\sum = 1$)',
          meaningAr:
            'مجموع كل صف $= 1$ ومجموع كل عمود $= 1$، والمصفوفة دائماً مربعة ($n \\times n$).',
        },
        {
          termEn: 'Maximization Conversion ($M - p_{ij}$)',
          meaningAr:
            'إذا كانت المصفوفة أرباحاً، نطرح جميع العناصر من أكبر رقم $M$ لتحويلها إلى تكلفة/خسارة فرصة.',
        },
        {
          termEn: 'Covering Lines & $h$-Step',
          meaningAr:
            'أقل عدد خطوط يغطي كل الأصفار: إذا ساوى $n$ انتهى الحل، وإلا نطرح أصغر رقم مكشوف $h$.',
        },
      ],
      whyAr:
        'طرح رقم ثابت من أي صف أو عمود ينقص تكلفة كل تعيين ممكن بنفس المقدار الثابت، وبالتالي لا يغيّر هوية التعيين الأفضل، لكنه يصنع أصفاراً تكشف لنا فوراً التعيين ذو التكلفة الأقل.',
      howStepsAr: [
        'تأكد أن المصفوفة مربعة (أضف صف/عمود أصفار إذا اختلفت)، وحوّل الربح بـ $M - p_{ij}$.',
        'اطرح أصغر رقم في كل صف، ثم اطرح أصغر رقم في كل عمود.',
        'غطِّ جميع الأصفار بأقل عدد من الخطوط المستقيمة: إذا كان $\\text{\\#Lines} = n$ خصّص الأصفار.',
        'إذا كان $\\text{\\#Lines} < n$: حدد $h = \\min(\\text{uncovered})$ واطرحه من غير المغطى واجمعه فقط عند التقاطعات ثم كرر التغطية.',
        'اجمع قيم التكلفة أو الربح النهائي دائماً من المصفوفة الأصلية قبل أي تحويل.',
      ],
    },
    checklistAr: [
      'كتابة قيود الصفوف والأعمدة $\\sum x_{ij} = 1$ وشرط $x_{ij} \\in \\{0,1\\}$',
      'توازن المصفوفة (إضافة صف/عمود أصفار) وتحويل التعظيم عبر $M - p_{ij}$',
      'طرح أصغر قيمة في كل صف ثم طرح أصغر قيمة في كل عمود',
      'تغطية الأصفار بأقل عدد خطوط مستقيمة: إذا كان $\\text{\\#Lines} = n$ انتهينا، وإلا نأخذ $h = \\min(\\text{uncovered})$',
      'تحديث $h$: طرح $h$ من غير المغطى، إضافة $h$ للتقاطعات فقط، وثبات المغطى بخط واحد',
    ],
    checklistEn: [
      'Write binary LP constraints: row sums $= 1$, col sums $= 1$, $x_{ij} \\in \\{0, 1\\}$',
      'Balance unequal matrices; convert Max profit via $M - p_{ij}$',
      'Row reduction followed by column reduction',
      'Cover zeros with min lines ($\\text{\\#Lines} = n \\implies$ optimal; else $h = \\min$ uncovered)',
      'Subtract $h$ from uncovered, add $h$ at intersections, keep single-covered unchanged',
    ],
    formulas: [
      {
        labelAr: 'الصياغة الخطية الثنائية لمسألة التخصيص',
        labelEn: 'Assignment Binary LP Constraints',
        tex: '\\sum_{j=1}^{n} x_{ij} = 1 \\; (\\forall i), \\qquad \\sum_{i=1}^{n} x_{ij} = 1 \\; (\\forall j), \\qquad x_{ij} \\in \\{0, 1\\}',
      },
      {
        labelAr: 'تحويل التعظيم وقاعدة تعديل القيمة $h$',
        labelEn: 'Maximization Transform & $h$-Adjustment',
        tex: 'c\'_{ij} = M - p_{ij}, \\qquad h = \\min_{\\text{uncovered}} c_{ij} > 0',
      },
    ],
    concepts: [
      {
        titleAr: 'فخ الاختبار في خطوة $h$ والتخصيص النهائي',
        titleEn: 'Classic Exam Traps: $h$-Step & Final Assignment',
        bodyAr:
          'عند التعديل بقيمة $h$ لا تنسَ جمع $h$ عند تقاطع خطين! وعند التخصيص النهائي ابدأ دائماً بالصف أو العمود الذي يحوي صفراً وحيداً ثم اشطب الأصفار المتعارضة.',
        bodyEn:
          'Remember to ADD $h$ at line intersections. Assign rows/columns with a single zero first.',
      },
    ],
    walkthrough: [
      {
        titleAr: 'الخطوة 1: المصفوفة الأصلية (نهائي 432)',
        explanationAr:
          'مصفوفة تكاليف متوازنة $3 \\times 3$ لتعيين 3 عمال على 3 مهام بأقل تكلفة.',
        visual: {
          kind: 'assignment',
          captionAr: 'المصفوفة الأصلية ($3 \\times 3$ Min Cost)',
          rowLabels: ['Worker 1', 'Worker 2', 'Worker 3'],
          colLabels: ['Job 1', 'Job 2', 'Job 3'],
          matrix: [
            [8, 7, 10],
            [7, 11, 6],
            [10, 13, 5],
          ],
        },
      },
      {
        titleAr: 'الخطوة 2: طرح أقل عنصر في كل صف (Row Reduction)',
        explanationAr:
          'أقل عنصر في الصف الأول $7$، والثاني $6$، والثالث $5$. نطرحها من كل صف لنحصل على صفر واحد على الأقل في كل صف.',
        formulaTex: '\\min(R_1)=7, \\quad \\min(R_2)=6, \\quad \\min(R_3)=5',
        visual: {
          kind: 'assignment',
          captionAr: 'بعد طرح أصغر قيمة من كل صف',
          rowLabels: ['Worker 1', 'Worker 2', 'Worker 3'],
          colLabels: ['Job 1', 'Job 2', 'Job 3'],
          matrix: [
            [1, 0, 3],
            [1, 5, 0],
            [5, 8, 0],
          ],
        },
      },
      {
        titleAr: 'الخطوة 3: طرح أقل عنصر في كل عمود وتغطية الأصفار',
        explanationAr:
          'أقل عنصر في العمود الأول $1$، والعمودين الثاني والثالث $0$. بتغطية الأصفار بأقل عدد من الخطوط نحتاج $3$ خطوط ($3 = n$) إذن الحل الأمثل جاهز!',
        visual: {
          kind: 'assignment',
          captionAr: 'بعد طرح العمود: يلزم $3$ خطوط للتغطية ($3 = n$)',
          rowLabels: ['Worker 1', 'Worker 2', 'Worker 3'],
          colLabels: ['Job 1', 'Job 2', 'Job 3'],
          matrix: [
            [0, 0, 3],
            [0, 5, 0],
            [4, 8, 0],
          ],
          coveredRows: [0, 1, 2],
        },
      },
      {
        titleAr: 'الخطوة 4: اختيار الأصفار وحساب التكلفة من الجدول الأصلي',
        explanationAr:
          'الصف 3 يحوي صفراً وحيداً في العمود 3 ($W_3 \\to J_3$)، فيبقى للعمود 1 ($W_2 \\to J_1$)، وللعمود 2 ($W_1 \\to J_2$). نجمع من المصفوفة الأصلية: $7 + 7 + 5 = 19$.',
        formulaTex: 'Z^* = c_{12} + c_{21} + c_{33} = 7 + 7 + 5 = 19',
        visual: {
          kind: 'assignment',
          captionAr: 'التخصيص الأمثل النهائي ($Z^* = 19$)',
          rowLabels: ['Worker 1', 'Worker 2', 'Worker 3'],
          colLabels: ['Job 1', 'Job 2', 'Job 3'],
          matrix: [
            [8, 7, 10],
            [7, 11, 6],
            [10, 13, 5],
          ],
          assignedCells: [
            [0, 1],
            [1, 0],
            [2, 2],
          ],
        },
      },
    ],
    videos: [
      { title: 'Lec 21 — Assignment Problem', videoId: 'C5ieioPrtJc' },
      { title: 'Lec 22 — Assignment Problem', videoId: 'r2C_YvsDKtQ' },
      { title: 'Lec 31 — Final Review: Assignment', videoId: 'hqAEdtVVwAQ', isReview: true },
    ],
  },
  {
    id: 'ch7',
    code: 'Ch. 7',
    titleAr: 'الأمثلية غير الخطية في بُعد واحد',
    titleEn: 'Nonlinear Optimality in One Dimension',
    summaryAr:
      'تصنيف النقاط الحرجة (جذر، ثابتة، ساكنة، عظمى/صغرى محلية ومطلقة، سرج، انقلاب)، اختبار المشتقات العليا، والحل المباشر والتنصيف ونيوتن-رافسون.',
    summaryEn:
      'Critical point taxonomy (root, fixed, stationary, local/global extrema, saddle, inflection), Higher-Order Derivative Test, Direct Method, Bisection, and Newton-Raphson.',
    ksuExamTipAr:
      'نطاق الفصل يشمل 3 طرق فقط في بُعد واحد: (1) الحل المباشر مع أطراف الفترة $[a,b]$، (2) التنصيف ($\\text{Bisection}$)، (3) نيوتن-رافسون ($\\text{Newton-Raphson}$).',
    ksuExamTipEn:
      'Covers 3 methods only: Direct Solution on $[a,b]$, Bisection, and Newton-Raphson.',
    foundation: {
      contextAr:
        'في كثير من التطبيقات تكون دالة الربح أو التكلفة منحنية مثل $f(x) = x^3 - 3x + 1$ على فترة $[a,b]$ وليست خطاً مستقيماً، لذا نستخدم التفاضل والطرق العددية لإيجاد القمة أو القاع.',
      parts: [
        {
          termEn: 'Root $f(x)=0$ vs Fixed Point $f(x)=x$',
          meaningAr:
            'الجذر يصفّـر الدالة، والنقطة الثابتة تحقق تساوي الدالة مع مدخلها، والنقطة الساكنة تصفّر المشتقة $f\'(x)=0$.',
        },
        {
          termEn: 'Stationary, Saddle & Inflection',
          meaningAr:
            'عند النقطة الساكنة يكون المماس أفقياً؛ وإذا لم تكن عظمى ولا صغرى تُسمى سرجاً وتكون نقطة انقلاب.',
        },
        {
          termEn: 'Bisection Tolerance ($|f\'(c)| \\le \\varepsilon$)',
          meaningAr:
            'التنصيف يقسم الفترة $[a,b]$ إلى نصفين ويعتمد على تغير الإشارة وتوقف الخطأ ضمن $\\varepsilon$.',
        },
        {
          termEn: 'Newton-Raphson ($x_n - f\'/f\'\'$)',
          meaningAr:
            'طريقة سريعة تنطلق من تخمين ابتدائي $x_0$ وتقفز عبر المماس نحو نقطة الصفر.',
        },
      ],
      whyAr:
        'على المنحنيات الملساء، تكون القمم والقيعان إما في الداخل حيث يصبح المماس أفقياً ($f\'(x)=0$) أو عند أطراف الفترة $[a,b]$. وعندما يصعب حل $f\'(x)=0$ جبرياً يقترب التنصيف ونيوتن من الحل بدقة عالية.',
      howStepsAr: [
        'الطريقة المباشرة على $[a,b]$: احسب $f\'(x)=0$، احتفظ بالجذور داخل $[a,b]$ فقط، وقارن قيم $f$ عندها وعند الطرفين $a, b$.',
        'لتصنيف أي نقطة ساكنة $x_0$: استمر بالاشتقاق حتى أول مشتقة لا تساوي الصفر $f^{(n)}(x_0)\\ne 0$ (فردي $\\implies$ سرج؛ زوجي موجب $\\implies$ صغرى؛ زوجي سالب $\\implies$ عظمى).',
        'في التنصيف: احسب $c=(a+b)/2$ واحفظ الطرفين اللذين يملكان إشارتين مختلفتين حتى $|f\'(c)| \\le \\varepsilon$.',
        'في نيوتن-رافسون للأمثلية: طبّق $x_{n+1} = x_n - \\frac{f\'(x_n)}{f\'\'(x_n)}$ حتى $|f\'(x_{n+1})| \\le \\varepsilon$.',
      ],
    },
    checklistAr: [
      'التمييز الدقيق: الجذر $f(x)=0$، النقطة الثابتة $f(x)=x$، الساكنة $f\'(x)=0$، ومقارنة السرج بالانقلاب',
      'تطبيق اختبار المشتقات العليا: أول مشتقة غير صفرية $n$ فردية $\\implies$ سرج/انقلاب؛ زوجية موجبة $\\implies$ صغرى؛ زوجية سالبة $\\implies$ عظمى',
      'الحل المباشر على $[a,b]$: حل $f\'(x)=0$، قبول الجذور داخل $[a,b]$ فقط، ومقارنة $f$ عندها وعند $a, b$',
      'التنصيف للجذر ($f=0, f(a)f(c)<0$) وللأمثلية ($f\'=0, |f\'(c)| \\le \\varepsilon$)',
      'نيوتن-رافسون للجذر $x - f/f\'$ وللأمثلية $x - f\'/f\'\'$ مع شرط التوقف $\\le \\varepsilon$',
    ],
    checklistEn: [
      'Distinguish Root $f(x)=0$, Fixed Point $f(x)=x$, Stationary $f\'(x)=0$, Saddle vs Inflection',
      'Higher-Order Derivative Test: odd $n$ vs even $n$ ($>0$ min, $<0$ max)',
      'Direct Method on $[a,b]$: interior $f\'(x)=0$ points AND endpoints $a, b$',
      'Bisection stopping rule $|f(c)|\\le\\varepsilon$ or $|f\'(c)|\\le\\varepsilon$',
      'Newton-Raphson $x_{n+1} = x_n - f/f\'$ or $x_n - f\'/f\'\'$',
    ],
    formulas: [
      {
        labelAr: 'اختبار المشتقات العليا عند $f\'(x_0) = 0$',
        labelEn: 'Higher-Order Derivative Test at $f\'(x_0) = 0$',
        tex: '\\text{First } f^{(n)}(x_0) \\neq 0:\\; \\begin{cases} n \\text{ odd} &\\implies \\text{Saddle / Inflection} \\\\ n \\text{ even},\\; f^{(n)}>0 &\\implies \\text{Local Min} \\\\ n \\text{ even},\\; f^{(n)}<0 &\\implies \\text{Local Max} \\end{cases}',
      },
      {
        labelAr: 'طريقة التنصيف للأمثلية ($f\'(x) = 0$)',
        labelEn: 'Bisection for 1D Optimization ($f\'(x) = 0$)',
        tex: 'c = \\frac{a+b}{2}, \\qquad \\text{stop if } |f\'(c)| \\le \\varepsilon, \\qquad f\'(a)f\'(c) < 0 \\implies b \\leftarrow c',
      },
      {
        labelAr: 'طريقة نيوتن-رافسون (للجذور والأمثلية)',
        labelEn: 'Newton-Raphson (Root vs Optimization)',
        tex: '\\text{Root: } x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}, \\qquad \\text{Opt: } x_{n+1} = x_n - \\frac{f\'(x_n)}{f\'\'(x_n)}',
      },
    ],
    concepts: [
      {
        titleAr: 'مبرهنة نقطة السرج مقابل نقطة الانقلاب',
        titleEn: 'Saddle Point vs Inflection Point Theorem',
        bodyAr:
          'كل نقطة سرج هي بالضرورة نقطة انقلاب، بينما العكس غير صحيح دائماً فقد توجد نقطة انقلاب لا تساوي فيها المشتقة الأولى صفراً مثل $f(x) = x^3 + x$ عند $x = 0$.',
        bodyEn:
          'Every saddle point is an inflection point, whereas the converse is false when $f\'(x_0) \\ne 0$ (e.g. $x^3+x$ at $0$).',
      },
    ],
    walkthrough: [
      {
        titleAr: 'إعداد المسألة: التنصيف على $f(x) = x^2 - 4x + 5$',
        explanationAr:
          'نريد إيجاد الصغرى على $[0, 3]$ بدقة $\\varepsilon = 0.25$. نشتق أولاً: $f\'(x) = 2x - 4$. نتحقق من إشارة الطرفين: $f\'(0)=-4 < 0$ و $f\'(3)=+2 > 0$.',
        formulaTex: 'f\'(x) = 2x - 4, \\qquad f\'(0) = -4 < 0, \\quad f\'(3) = 2 > 0',
      },
      {
        titleAr: 'التكرار 1: المنتصف $c_1 = 1.5$',
        explanationAr:
          'نحسب $c_1 = (0+3)/2 = 1.5$ فنجد $f\'(1.5) = -1$. وبما أن $|-1| > 0.25$ لا نتوقف؛ وإشارة $f\'(1.5) < 0$ تساوي إشارة $f\'(0)$ فننقل الطرف الأيسر $a \\leftarrow 1.5$.',
        visual: {
          kind: 'iteration',
          method: 'bisection',
          captionAr: 'جدول التنصيف بعد التكرار الأول',
          headers: ['Iter', '$a$', '$b$', '$c = \\frac{a+b}{2}$', "$f'(a)$", "$f'(c)$", '$|f\'(c)| \\le 0.25$?'],
          rows: [[1, 0, 3, 1.5, -4, -1, 'No ($|-1|=1$)']],
        },
      },
      {
        titleAr: 'التكرار 2: المنتصف $c_2 = 2.25$',
        explanationAr:
          'على الفترة $[1.5, 3]$ يكون $c_2 = 2.25$ و $f\'(2.25) = +0.5 > 0.25$. إشارته موجبة عكس $f\'(1.5)$ فننقل الطرف الأيمن $b \\leftarrow 2.25$.',
        visual: {
          kind: 'iteration',
          method: 'bisection',
          captionAr: 'جدول التنصيف بعد التكرار الثاني',
          headers: ['Iter', '$a$', '$b$', '$c = \\frac{a+b}{2}$', "$f'(a)$", "$f'(c)$", '$|f\'(c)| \\le 0.25$?'],
          rows: [
            [1, 0, 3, 1.5, -4, -1, 'No ($1$)'],
            [2, 1.5, 3, 2.25, -1, 0.5, 'No ($0.5$)'],
          ],
        },
      },
      {
        titleAr: 'التكرار 3: التوقف عند $c_3 = 1.875$',
        explanationAr:
          'على $[1.5, 2.25]$ نجد $c_3 = 1.875$ و $f\'(1.875) = -0.25$. تحقق الشرط $|f\'(1.875)| = 0.25 \\le 0.25$ فتتوقف الخوارزمية.',
        visual: {
          kind: 'iteration',
          method: 'bisection',
          captionAr: 'التوقف عند التكرار الثالث ($|f\'(1.875)| = 0.25 \\le 0.25$)',
          headers: ['Iter', '$a$', '$b$', '$c = \\frac{a+b}{2}$', "$f'(a)$", "$f'(c)$", '$|f\'(c)| \\le 0.25$?'],
          rows: [
            [1, 0, 3, 1.5, -4, -1, 'No ($1$)'],
            [2, 1.5, 3, 2.25, -1, 0.5, 'No ($0.5$)'],
            [3, 1.5, 2.25, 1.875, -1, -0.25, 'Yes (Stop!)'],
          ],
          stopRowIndex: 2,
        },
      },
    ],
    videos: [
      { title: 'Lec 23 — Nonlinear Programming', videoId: '81CkuyvrM6c' },
      { title: 'Lec 24 — Nonlinear Programming', videoId: '0q4zWDSGRCc' },
      { title: 'Lec 25 — Bisection Method', videoId: 'npTLqu6UGH8' },
      { title: 'Lec 26 — Newton-Raphson', videoId: 'zRHQC2C7Ldk' },
      { title: 'Lec 33 — Final Review: NLP', videoId: 'c4d1G_prqnM', isReview: true },
    ],
  },
  {
    id: 'ch8',
    code: 'Ch. 8',
    titleAr: 'نظرية القرار (اتخاذ القرار)',
    titleEn: 'Decision Theory',
    summaryAr:
      'اختيار البديل الأمثل عبر ثلاث بيئات: تحت التأكد، تحت المخاطرة ($\\text{EMV},\\; \\text{EOL},\\; \\text{EVPI},\\; \\text{Most Likelihood}$)، وتحت عدم التأكد ($\\text{Laplace},\\; \\text{Optimistic},\\; \\text{Pessimistic},\\; \\text{Hurwicz},\\; \\text{Savage}$).',
    summaryEn:
      'Select the optimal alternative under Certainty, Risk (EMV, EOL, EVPI, Maximum Likelihood), and Uncertainty (Laplace, Maximax/Minimin, Maximin/Minimax, Hurwicz, Savage).',
    ksuExamTipAr:
      'ابدأ كل جدول قرار بتحديد نوعه (ربح $\\text{Profit}$ أم تكلفة $\\text{Cost}$) وباتجاهه (هل البدائل صفوف أم أعمدة!). مسائل المحاضرة (مثل Ex4) واختبارات 452 و 451 و 432 و 2021 تتكرر كثيراً.',
    ksuExamTipEn:
      'Check Profit vs Cost and Rows vs Columns before computing.',
    warningBannerAr:
      'تنبيه 3 فخاخ مهمة: (1) في التكاليف تتبدل القواعد: المتفائل $\\text{Minimin}$، المتشائم $\\text{Minimax}$، والندم $c_{ij} - \\min_i c_{ij}$. (2) في اختبار 432 تكون البدائل أعمدة والحالات صفوفاً (اقرأ الرؤوس أولاً!). (3) عند وجود احتمالات فإن عبارة $\\text{regret criterion}$ تعني حساب $\\text{EOL}$، أما بدون احتمالات فتعني $\\text{Savage}$.',
    warningBannerEn:
      'Key pitfalls: (a) Cost reverses Optimistic/Pessimistic rules; (b) 432 puts Acts in columns; (c) Risk regret means EOL.',
    foundation: {
      contextAr:
        'أنت مدير يتوجب عليه اختيار استراتيجية واحدة من عدة بدائل (مثل إنتاج منتج أو استثمار)، لكن الربح أو التكلفة يعتمدان على ظروف مستقبلية خارجة عن سيطرتك تُسمى حالات الطبيعة (مثل ارتفاع الطلب أو انخفاضه).',
      parts: [
        {
          termEn: 'Alternatives / Strategies ($a_i$)',
          meaningAr:
            'الخيارات التي تقرر أنت بينها (تكون عادة في الصفوف، وأحياناً في الأعمدة كما في 432).',
        },
        {
          termEn: 'States of Nature ($S_j$)',
          meaningAr:
            'الأحداث المستقبلية التي لا تتحكم فيها (حالة السوق، المناخ، حجم الطلب).',
        },
        {
          termEn: 'Profit vs Cost Matrix',
          meaningAr:
            'تأكد أولاً هل الأرقام أرباح (الأكبر أفضل) أم تكاليف (الأصغر أفضل) لأن القواعد تنعكس!',
        },
        {
          termEn: 'Opportunity Loss / Regret ($L_{ij}$)',
          meaningAr:
            'مقدار الندم: الفرق بين أفضل نتيجة كانت ممكنة لو علمت بالمستقبل وبين نتيجتك الفعلية.',
        },
      ],
      whyAr:
        'تختلف الطريقة حسب معرفتك لاحتمالات المستقبل: إذا عُلمت حالة واحدة فهو التأكد، وإذا وُجدت احتمالات للمستقبل فهي المخاطرة ($\\text{EMV},\\; \\text{EOL}$)، وإذا لم تتوفر أي احتمالات نلجأ لمعايير عدم التأكد الخمسة حسب شخصية متخذ القرار (متفائل، متشائم، متوازن $\\alpha$).',
      howStepsAr: [
        'حدد نوع المصفوفة أولاً: ربح (Profit: نفضل الأكبر) أم تكلفة (Cost: نفضل الأصغر).',
        'تأكد من موقع البدائل: هل هي الصفوف أم الأعمدة حتى تحسب المتوسطات أو $\\min/\\max$ في الاتجاه الصحيح.',
        'إذا أُعطيت احتمالات $P(S_j)$ فنحن تحت المخاطرة: احسب $\\text{EMV}$ أو جدول الندم $\\text{EOL}$ أو عمود الاحتمال الأرجح.',
        'إذا لم تُعطَ احتمالات فنحن تحت عدم التأكد: طبّق المطلوب من Laplace أو Optimistic أو Pessimistic أو Hurwicz أو Savage.',
      ],
    },
    checklistAr: [
      'تمييز جداول الربح ($\\max$) عن جداول التكلفة ($\\min$) قبل البدء بالحساب',
      'التأكد من اتجاه الجدول (البدائل صفوف أم أعمدة)',
      'إتقان معايير عدم التأكد الخمسة: $\\text{Laplace},\\; \\text{Optimistic},\\; \\text{Pessimistic},\\; \\text{Hurwicz},\\; \\text{Savage}$',
      'إتقان معايير المخاطرة: $\\text{EMV},\\; \\text{EOL},\\; \\text{Most Likelihood},\\; \\text{EVPI} = \\min\\text{EOL}$',
      'حساب فترة معامل التفاؤل $\\alpha$ في هورويتز وفترة الاحتمال $p$ للأمثلية',
    ],
    checklistEn: [
      'Check Profit vs Cost orientation',
      'Verify Alternatives in rows vs columns',
      'Master all 5 Uncertainty criteria',
      'Master Risk criteria and $\\text{EVPI} = \\min\\text{EOL}$',
      'Solve Hurwicz $\\alpha$-range and $p$-range inequalities',
    ],
    formulas: [
      {
        labelAr: 'القيمة النقدية المتوقعة ($\\text{EMV}$ تحت المخاطرة)',
        labelEn: 'Expected Monetary Value / Expected Payoff (Risk)',
        tex: '\\text{EMV}(a_i) = E(a_i) = \\sum_{j=1}^{m} r_{ij}\\, p_j',
        noteAr: 'نختار أكبر $E(a_i)$ للربح، وأصغر $E(a_i)$ للتكلفة.',
        noteEn: 'Pick largest $E(a_i)$ for Profit tables; smallest for Cost tables.',
      },
      {
        labelAr: 'جدول الخسارة الضائعة $L_{ij}$ وخسارة الفرصة المتوقعة ($\\text{EOL}$)',
        labelEn: 'Opportunity Loss $L_{ij}$ & Expected Opportunity Loss (EOL)',
        tex: 'L_{ij} = \\begin{cases} \\max_i r_{ij} - r_{ij} & (\\text{Profit}) \\\\ c_{ij} - \\min_i c_{ij} & (\\text{Cost}) \\end{cases}, \\qquad \\text{EOL}(a_i) = \\sum_{j=1}^{m} L_{ij}\\, p_j',
        noteAr: 'نختار دائماً البديل صاحب أقل $\\text{EOL}$ سواء للربح أو للتكلفة.',
        noteEn: 'Always minimize $\\text{EOL}$ for both Profit and Cost matrices.',
      },
      {
        labelAr: 'القيمة المتوقعة للمعلومة الكاملة ($\\text{EVPI}$)',
        labelEn: 'Expected Value of Perfect Information (EVPI)',
        tex: '\\text{EVPI} = |\\text{EPPI} - \\text{Opt EMV}| = \\min_i \\text{EOL}(a_i), \\quad \\text{EPPI} = \\sum_{j=1}^m p_j \\,(\\text{best payoff in } S_j)',
      },
      {
        labelAr: 'معايير عدم التأكد ($\\text{Laplace},\\; \\text{Optimistic},\\; \\text{Pessimistic}$)',
        labelEn: 'Uncertainty: Laplace, Optimistic & Pessimistic',
        tex: '\\text{Laplace: } E(a_i) = \\frac{1}{m}\\sum_{j=1}^m r_{ij}, \\quad \\text{Opt: } \\begin{cases}\\max_i\\max_j & (\\text{Profit})\\\\\\min_i\\min_j & (\\text{Cost})\\end{cases}, \\quad \\text{Pess: } \\begin{cases}\\max_i\\min_j & (\\text{Profit})\\\\\\min_i\\max_j & (\\text{Cost})\\end{cases}',
      },
      {
        labelAr: 'معيار هورويتز ($\\text{Hurwicz}$) بمعامل التفاؤل $\\alpha \\in [0,1]$',
        labelEn: 'Hurwicz Criterion ($0 \\le \\alpha \\le 1$)',
        tex: 'V(a_i) = \\begin{cases} \\alpha(\\max_j r_{ij}) + (1-\\alpha)(\\min_j r_{ij}) & (\\text{Profit: choose Max}) \\\\ \\alpha(\\min_j c_{ij}) + (1-\\alpha)(\\max_j c_{ij}) & (\\text{Cost: choose Min}) \\end{cases}',
      },
      {
        labelAr: 'معيار سافاج للندم (تحت عدم التأكد)',
        labelEn: 'Savage Minimax Regret Criterion (Uncertainty)',
        tex: '\\min_i \\left\\{ \\max_j L_{ij} \\right\\}',
        noteAr: 'نكوّن جدول الندم $L_{ij}$، ثم نأخذ أكبر قيمة في كل بديل، ثم نختار أقلها.',
        noteEn: 'Build $L_{ij}$, take each alternative\'s max regret, and choose the minimum.',
      },
    ],
    concepts: [
      {
        titleAr: 'البيئات الثلاث لاتخاذ القرار ومعيار الاحتمال الأرجح',
        titleEn: 'Three Decision Environments & Maximum Likelihood',
        bodyAr:
          '(1) تحت التأكد: حالة طبيعة واحدة معلومة. (2) تحت المخاطرة: توجد احتمالات ونطبق $\\text{EMV}$ أو $\\text{EOL}$ أو $\\text{Most Likelihood}$ (نركز على العمود صاحب أكبر احتمال $p_j$ ونختار أفضل ربح أو أقل تكلفة ضمنه). (3) تحت عدم التأكد: بدون احتمالات ونطبق المعايير الخمسة.',
        bodyEn:
          'Certainty (single known state), Risk (probabilistic: EMV, EOL, ML), and Uncertainty (Laplace, Optimistic, Pessimistic, Hurwicz, Savage).',
      },
      {
        titleAr: 'فترة معامل التفاؤل $\\alpha$ وفترة الاحتمال $p$',
        titleEn: 'Sensitivity Intervals for $\\alpha$ & State Probability $p$',
        bodyAr:
          'نكتب $V(A_i)$ خطياً بدلالة $\\alpha$ (أو $p$)، ثم نحل متباينات تفوق البديل المطلوب $A^*$ على جميع منافسيه ($\\ge$ للربح أو $\\le$ للتكلفة) ونقاطعها مع $[0, 1]$.',
        bodyEn:
          'Express $V(A_i)$ linearly in $\\alpha$ or $p$, solve inequalities against every competing row, and intersect with $[0, 1]$.',
      },
    ],
    walkthrough: [
      {
        titleAr: 'الخطوة 1: حساب $\\text{EMV}$ على جدول أرباح المحاضرة ($\\text{Ex.2}$)',
        explanationAr:
          'نضرب كل قيمة ربح في احتمال عمودها: $E(a_1) = 9.8$، $E(a_2) = 15.1$ (أكبر عائد متوقع)، $E(a_3) = 12.1$. إذن البديل الأفضل هو $a_2$.',
        formulaTex: '\\text{EMV}(a_2) = 0.5(25) + 0.3(10) + 0.2(-2) = 15.1',
        visual: {
          kind: 'decision',
          tableType: 'profit',
          rowHeaderLabel: 'Alt.',
          colGroupLabel: 'State of nature',
          rowLabels: ['a1', 'a2', 'a3'],
          colLabels: ['S1', 'S2', 'S3'],
          probabilities: [0.5, 0.3, 0.2],
          values: [
            [12, 8, 7],
            [25, 10, -2],
            [16.5, 8.5, 6.5],
          ],
          summaryColLabel: '$\\text{EMV}$',
          summaryColValues: [9.8, 15.1, 12.1],
          highlightRowIndex: 1,
          captionAr: 'مثال المحاضرة (Ex2): تعظيم $\\text{EMV} = 15.1$ عند $a_2$',
        },
      },
      {
        titleAr: 'الخطوة 2: بناء جدول الخسارة الضائعة $L_{ij}$ وحساب $\\text{EOL}$ ($\\text{Ex.4}$)',
        explanationAr:
          'لأن الجدول أرباح، نطرح كل خلية من أكبر قيمة في عمودها ($25, 10, 7$): فتصبح $L_{a_1}=(13,2,0)$، $L_{a_2}=(0,0,9)$، $L_{a_3}=(8.5,1.5,0.5)$. وبالضرب في الاحتمالات يكون $\\text{EOL}(a_2) = 1.8$ هو الأصغر.',
        formulaTex: '\\text{EOL}(a_2) = 0.5(0) + 0.3(0) + 0.2(9) = 1.8 = \\text{EVPI}',
        visual: {
          kind: 'decision',
          tableType: 'regret',
          rowHeaderLabel: 'Alt.',
          colGroupLabel: 'State of nature',
          rowLabels: ['a1', 'a2', 'a3'],
          colLabels: ['S1', 'S2', 'S3'],
          probabilities: [0.5, 0.3, 0.2],
          values: [
            [13, 2, 0],
            [0, 0, 9],
            [8.5, 1.5, 0.5],
          ],
          summaryColLabel: '$\\text{EOL}$',
          summaryColValues: [7.1, 1.8, 4.8],
          highlightRowIndex: 1,
          captionAr: 'مثال المحاضرة (Ex4): تصغير $\\text{EOL} = 1.8$ عند $a_2$',
        },
      },
      {
        titleAr: 'الخطوة 3: التحقق عبر $\\text{EPPI}$ و $\\text{EVPI}$',
        explanationAr:
          'العائد المتوقع مع المعلومة الكاملة هو $\\text{EPPI} = 0.5(25)+0.3(10)+0.2(7) = 16.9$، وبذلك يكون $\\text{EVPI} = 16.9 - 15.1 = 1.8$ مطابقاً تماماً لأقل $\\text{EOL}$.',
        formulaTex: '\\text{EVPI} = 16.9 - 15.1 = 1.8 = \\min_i \\text{EOL}(a_i)',
      },
    ],
    videos: [
      { title: 'Lec 27 — Decision Theory', videoId: '3PsT86DyYiM' },
      { title: 'Lec 28 — Decision Theory', videoId: 'mGv17284Ghg' },
      { title: 'Lec 29 — Decision Theory', videoId: 'xXvOfEnwVR8' },
      { title: 'Lec 32 — Final Review: Decision Theory', videoId: '_xDHMeX0ZeA', isReview: true },
    ],
  },
];

export const CHAPTER_BY_ID: Record<ChapterId, ChapterMeta> = CHAPTERS.reduce(
  (acc, ch) => {
    acc[ch.id] = ch;
    return acc;
  },
  {} as Record<ChapterId, ChapterMeta>,
);
