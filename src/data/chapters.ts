import type { ChapterId, ChapterMeta } from '../types';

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
      'انتبه لصياغة الجدول أفقياً أم عمودياً: إذا كانت المصادر في الصفوف والمنتجات في الأعمدة فالمتغيرات x1, x2 تضرب عبر الأعمدة في كل صف قيد.',
    ksuExamTipEn:
      'Check row vs column orientation carefully: usually columns represent products (x1, x2) and each row gives one resource constraint (<= available) or requirement (>= at least).',
    checklistAr: [
      'تعريف متغيرات القرار بدقة (x1, x2, ...)',
      'كتابة دالة الهدف (تعظيم ربح Max أو تصغير تكلفة Min)',
      'تمييز قيود الإمكانيات (<= at most) عن قيود المتطلبات (>= at least)',
      'التأكد من خطية جميع الدوال وشرط عدم السلبية x_i >= 0',
    ],
    checklistEn: [
      'Define decision variables x1, x2 unambiguously',
      'Formulate objective Z (Maximize profit or Minimize cost)',
      'Distinguish resource limits (<=) from minimum quotas (>=)',
      'Verify linearity and non-negativity x_i >= 0',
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
          'يتكون كل نموذج برمجة خطية من: (1) متغيرات القرار غير السالبة، (2) دالة هدف خطية مطلوبة تعظيمها أو تصغيرها، (3) قيود خطية تمثل الموارد المتاحة أو متطلبات السوق.',
        bodyEn:
          'Every LP model requires: (1) non-negative decision variables, (2) a linear objective function to maximize or minimize, and (3) linear constraints modeling limited inputs or required outputs.',
      },
    ],
  },
  {
    id: 'ch2',
    code: 'Ch. 2',
    titleAr: 'الطريقة البيانية لمتغيرين',
    titleEn: 'Graphical Method (2 Variables)',
    summaryAr:
      'تمثيل القيود في المستوى (x1, x2)، تحديد منطقة الحلول الممكنة المحدبة، وحساب قيمة Z عند رؤوس المنطقة أو بخط تساوي الربح/التكلفة.',
    summaryEn:
      'Plot linear boundaries in the (x1, x2)-plane, shade the convex feasible region, and find optimality via corner-point evaluation or iso-profit/iso-cost lines.',
    ksuExamTipAr:
      'تُعد الحالات الأربع الأساسية في اختبارات الفصل الأول هدفاً دائماً: حل وحيد، لا يوجد حل ممكن (منطقة فارغة)، حلول مثلى متعددة على ضلع كامل، أو حل غير محدود (Unbounded).',
    ksuExamTipEn:
      'Always test all 4 graphical outcomes: unique corner optimum, infeasible (empty region), multiple optimal solutions along an edge AB, and unbounded solution.',
    checklistAr: [
      'إيجاد نقطتي التقاطع مع المحورين لكل قيد وتحديد اتجاه التظليل بنقطة اختبار مثل (0,0)',
      'إيجاد نقاط الزاوية (الركنية) بحل تقاطع المستقيمات جبرياً',
      'تقييم Z عند كل رأس أو استخدام ميل خط تساوي الربح -c1/c2',
      'تشخيص حالات تعدد الحلول المثلى وعدم المحدودية وعدم الإمكانية',
    ],
    checklistEn: [
      'Find intercepts and test feasibility half-plane using a test point like (0,0)',
      'Solve active constraint intersections to locate all corner points',
      'Evaluate Z at all corners (or slide iso-profit/iso-cost line)',
      'Diagnose unique, infeasible, alternative optima, and unbounded cases',
    ],
    formulas: [
      {
        labelAr: 'مبرهنة نقاط الزاوية وحل التقاطع',
        labelEn: 'Corner-Point & Cramer Intersection',
        tex: 'a_{11}x_1 + a_{12}x_2 = b_1, \\; a_{21}x_1 + a_{22}x_2 = b_2 \\implies x_1 = \\frac{\\Delta x_1}{\\Delta}, \\; x_2 = \\frac{\\Delta x_2}{\\Delta}',
      },
      {
        labelAr: 'ميل دالة الهدف (خط Iso-profit)',
        labelEn: 'Iso-Profit / Iso-Cost Slope',
        tex: 'Z = c_1 x_1 + c_2 x_2 \\implies \\text{slope} = -\\frac{c_1}{c_2}',
      },
    ],
    concepts: [
      {
        titleAr: 'الحالات الأربع لنتيجة الحل البياني',
        titleEn: 'Four Possible Graphical Outcomes',
        bodyAr:
          'في نموذج المتغيرين تكون النتيجة واحدة من أربع: حل أمثل وحيد عند رأس واحد، عدم وجود حل ممكن (تقاطع القيود فارغ)، عدد لا نهائي من الحلول المثلى (الهدف موازٍ لضلع أمثل)، أو حل غير محدود عندما ينمو Z إلى ما لا نهاية داخل منطقة مفتوحة.',
        bodyEn:
          'A 2-variable LP results in exactly one of four cases: (1) unique optimal corner, (2) infeasible (empty feasible set), (3) multiple optimal solutions (objective parallel to a binding edge), or (4) unbounded (Z improves indefinitely along an open direction).',
      },
    ],
  },
  {
    id: 'ch3',
    code: 'Ch. 3',
    titleAr: 'تحليل الحساسية (البياني)',
    titleEn: 'Sensitivity Analysis',
    summaryAr:
      'دراسة أثر تغيير الطرف الأيمن للقيود b_i (أسعار الظل ومدى الصلاحية) وأثر تغيير معاملات دالة الهدف c_j دون تغيّر نقطة الأساس المثلى.',
    summaryEn:
      'Analyze how changes in constraint RHS values b_i (shadow prices and validity intervals) and objective coefficients c_j affect the optimal solution.',
    ksuExamTipAr:
      'مصطلحات شرائح جامعة الملك سعود: القيد المربوط يُكتب أحياناً "Bending constraint" (مورد نادر rare resource)، وغير المربوط "Non-bending" (مورد متاح available resource). وسعر الظل في المقرر دائماً غير سالب (>= 0)!',
    ksuExamTipEn:
      'KSU Terminology Alert: Slides spell binding constraints as "Bending constraint" (rare resource) and non-binding as "Non-bending" (available resource). KSU Shadow Price is always >= 0!',
    checklistAr: [
      'التمييز بين القيد المربوط (Bending / slack = 0) والقيد غير المربوط (Non-bending / slack > 0)',
      'إزاحة القيد المربوط موازياً نحو الرأس المجاور لحساب Δ و b_min و b_max',
      'حساب سعر الظل غير السالب: |Z_new - Z_old| / |b_new - b_old| (ويساوي 0 لغير المربوط)',
      'حصر ميل دالة الهدف -c1/c2 بين ميلي القيدين المربوطين عند النقطة المثلى لإيجاد مجال c1 و c2',
    ],
    checklistEn: [
      'Classify constraints passing through optimum (Bending, slack=0) vs inactive (Non-bending, slack>0)',
      'Shift bending constraint parallel to adjacent corners to obtain Δ and [b_min, b_max]',
      'Compute non-negative Shadow Price = |Z_new - Z_old| / Δ (always 0 for non-bending)',
      'Bound -c1/c2 between the two binding constraint slopes to compute range of c1 or c2',
    ],
    formulas: [
      {
        labelAr: 'سعر الظل (اتفاقية OR 122 غير السالبة)',
        labelEn: 'Shadow Price (KSU Non-Negative Convention)',
        tex: '\\text{Shadow Price} = \\frac{|Z_{\\text{new}} - Z_{\\text{old}}|}{|b_{\\text{new}} - b_{\\text{old}}|} = \\frac{|\\Delta Z|}{\\Delta b} \\ge 0',
        noteAr: 'يساوي صفراً دائماً لأي قيد غير مربوط (Available / Non-bending).',
        noteEn: 'Always 0 for any non-bending (available) constraint.',
      },
      {
        labelAr: 'مدى صلاحية معامل الهدف c1 أو c2',
        labelEn: 'Objective Coefficient Slope Bounds',
        tex: '\\text{slope}_{\\text{binding},1} \\le -\\frac{c_1}{c_2} \\le \\text{slope}_{\\text{binding},2}',
      },
    ],
    concepts: [
      {
        titleAr: 'سعر الظل مقابل القيمة المخفضة للموارد المتاحة',
        titleEn: 'Binding (Rare) vs Non-Binding (Available) Resources',
        bodyAr:
          'إذا مرّ مستقيم القيد بالنقطة المثلى فهو قيد مربوط (Bending) ومورده نادر؛ أي زيادة بمقدار وحدة واحدة تغيّر Z بمقدار سعر الظل. أما القيد الذي لا يمر بالنقطة المثلى ففيه فائض غير مستخدم وسعر ظله صفر.',
        bodyEn:
          'Constraints tight at the optimal corner are binding ("bending") rare resources with positive or zero shadow price. Loose constraints have unused slack, zero shadow price, and yield minimum reduced/increased resource bounds by shifting them through the optimal vertex.',
      },
    ],
  },
  {
    id: 'ch4',
    code: 'Ch. 4',
    titleAr: 'خوارزمية السمبلكس',
    titleEn: 'The Simplex Algorithm',
    summaryAr:
      'تحويل البرنامج الخطي إلى الصيغة القياسية بإضافة متغيرات الفائض والعجز، وبناء جداول السمبلكس، واختبار النسبة، وتشخيص التلاشي وعدم المحدودية وتعدد الحلول.',
    summaryEn:
      'Convert LPPs to standard form with slack (s_i) and excess (e_i) variables, perform Simplex tableau iterations, ratio tests, and identify degeneracy, unboundedness, or multiple optima.',
    ksuExamTipAr:
      'أهم نمط اختبار في الميد الثاني (تكرر في 451 و 452 و 462): يعطيك جدول سمبلكس وسيط ويطلب منك إجراء تكرار واحد ثم تحديد قيم الخلايا المخفية A, B, C, D, E وما إذا كانت المسألة Degenerate.',
    ksuExamTipEn:
      'Top Mid-2 Exam Pattern (451, 452, 462): Given an intermediate tableau, perform ONE pivot iteration and find masked entries A, B, C, D, E, Z improvement, and degeneracy.',
    checklistAr: [
      'إضافة +s_i لقيود <= و -e_i لقيود >= لحساب عدد المتغيرات n والأساسية m والحلول C(n,m)',
      'اتفاقية صف Z: Z - c1 x1 - c2 x2 - ... = 0 (في Max يدخل أكثر قيمة سالبة؛ في Min أكثر قيمة موجبة)',
      'تطبيق اختبار النسبة RHS / a_ik للأعداد الموجبة تماماً فقط (a_ik > 0)',
      'التعرف على التلاشي (BV برقم RHS = 0 أو Ratio فائز = 0)، عدم المحدودية (لا يوجد موجب في عمود الدخول)، وتعدد الحلول (NBV في صف Z = 0 عند المثالية)',
    ],
    checklistEn: [
      'Add slack +s_i (<=) or subtract excess -e_i (>=); count BVs (m), NBVs (n-m), and C(n,m) basic solutions',
      'Row-0 convention Z - c_j x_j = 0: Max enters most negative & stops when all >= 0; Min enters most positive & stops when all <= 0',
      'Ratio Test RHS / a_ik only over strictly positive entries a_ik > 0',
      'Recognize Degeneracy (RHS=0 or winning RT=0 -> ΔZ=0), Unboundedness (all a_ik <= 0), and Multiple Optima (NBV coeff = 0 at optimum)',
    ],
    formulas: [
      {
        labelAr: 'عدد الحلول الأساسية الممكن نظرياً',
        labelEn: 'Total Number of Basic Solutions',
        tex: '\\binom{n}{m} = \\frac{n!}{m!(n-m)!}, \\quad \\text{Basic vars} = m, \\quad \\text{Non-basic vars} = n - m',
      },
      {
        labelAr: 'قاعدة اختبار النسبة والدوران',
        labelEn: 'Minimum Ratio Test & Pivot Row Operation',
        tex: '\\text{RT}_i = \\frac{\\text{RHS}_i}{a_{ik}} \\; (a_{ik} > 0), \\qquad R_{\\text{new}} = R_{\\text{old}} - c_{\\text{pivot col}} \\cdot R_{\\text{pivot}}',
      },
    ],
    concepts: [
      {
        titleAr: 'شروط التوقف والحالات الخاصة في جدول السمبلكس',
        titleEn: 'Stopping Criteria & Special Cases in Simplex Tableaus',
        bodyAr:
          'في تعظيم Z يتوقف التكرار عندما تكون جميع معاملات صف Z >= 0 (وفي التصغير <= 0). إذا تساوت أصغر نسبة أو كان الفائز RHS=0 ظهرت حالة التلاشي Degeneracy حيث تتغير المتغيرات الأساسية دون تحسن في قيمة Z.',
        bodyEn:
          'For Row 0 written as Z - Σ c_j x_j = 0: Max is optimal when all Row-0 coefficients are >= 0; Min is optimal when all Row-0 coefficients are <= 0. When the winning ratio is 0 (a current BV has RHS = 0), Z stays unchanged (ΔZ = 0) and the solution is degenerate.',
      },
    ],
    workedVisual: {
      kind: 'simplex',
      captionAr: 'مثال من اختبار فعلي متكرر (451 / 452 / 462): X4 يدخل و S2 و X3 يتنافسان على الخروج',
      captionEn: 'Repeated KSU Exam Tableau (451/452/462): X4 enters (Row 0 = -1.33)',
      headers: ['BV', 'X1', 'X2', 'X3', 'X4', 'S1', 'S2', 'S3', 'S4', 'Z', 'RT'],
      pivotColIndex: 4,
      pivotCellCoord: { rowIndex: 1, colIndex: 4 },
      rows: [
        { bv: 'Z', cells: [0, 3.17, 0, -1.33, -0.33, 0, 0, 1.83, 15], ratio: '—', isZRow: true },
        { bv: 'X3', cells: [0, -1.33, 1, 0.67, 0.67, 0, 0, -0.67, 0], ratio: '0 / 0.67 = 0 ★', isPivotRow: true },
        { bv: 'S2', cells: [0, 0.17, 0, 1.67, -0.33, 1, 0, -0.17, 6], ratio: '6 / 1.67 = 3.59' },
        { bv: 'S3', cells: [0, -3.83, 0, 2.17, 1.67, 0, 1, -3.17, 2], ratio: '2 / 2.17 = 0.92' },
        { bv: 'X1', cells: [1, 3.5, 0, -0.5, -1.0, 0, 0, 1.5, 5], ratio: '— (a_ik < 0)' },
      ],
    },
  },
  {
    id: 'ch5',
    code: 'Ch. 5',
    titleAr: 'نموذج النقل وطريقة MODI',
    titleEn: 'Transportation Model & MODI (u-v)',
    summaryAr:
      'صياغة قيود العرض والطلب، موازنة الجدول بصف/عمود وهمي، إيجاد الحل الابتدائي بالركن الشمالي الغربي (NWCM)، واختبار الأمثلية بطريقة u-v وحلقات التحوير المغلقة.',
    summaryEn:
      'Formulate supply/demand constraints, balance surplus/shortage with dummy rows/columns, build an IBFS via North-West Corner Method (NWCM), and optimize via MODI u-v multipliers and closed loops.',
    ksuExamTipAr:
      'تشكّل مسائل النقل نحو 35%–45% من الاختبار النهائي (40 سؤالاً) وتتكرر بصيغ ثابتة: قيد صف/عمود، قيمة x_ij بالركن الشمالي الغربي، حساب u_i و v_j و δ_ij، وتنفيذ حلقة تحوير واحدة مع مقدار التحسن في Z.',
    ksuExamTipEn:
      'Transportation accounts for ~35–45% of Final MCQs with recurring stems: identifying a row/col LP constraint, NWCM cell values, MODI u_i/v_j/δ_ij, and performing one closed-loop improvement.',
    warningBannerAr:
      'تنبيه إشارة مهم جداً! الاختبارات الرسمية وشرائح المقرر الأساسية تعتمد δ_ij = u_i + v_j - c_ij (الأمثلية في التصغير عندما تكون جميع δ_ij <= 0، ويدخل أكبر δ_ij > 0). انتبه: توجد مذكرة إضافية (Infinity Examples) تستخدم الإشارة المعاكسة Δ_ij = c_ij - u_i - v_j = -δ_ij!',
    warningBannerEn:
      'CRITICAL SIGN WARNING: Official KSU exams & Chapter 5 slides use δ_ij = u_i + v_j - c_ij (Min is optimal when all δ_ij <= 0; enter largest positive δ_ij). One supplementary PDF uses Δ_ij = c_ij - u_i - v_j = -δ_ij — this platform follows KSU’s official δ_ij exam convention!',
    checklistAr: [
      'التأكد من التوازن: Σ a_i = Σ b_j (فائض عرض -> عمود وهمي بتكلفة 0؛ عجز عرض -> صف وهمي بتكلفة 0)',
      'تطبيق الركن الشمالي الغربي NWCM والتحقق من عدد الخلايا المملوءة = m + n - 1 (وإضافة ε عند التلاشي)',
      'حساب مضاعفات الصفوف والأعمدة u_i + v_j = c_ij للخلايا المملوءة بوضع u_1 = 0',
      'حساب δ_ij = u_i + v_j - c_ij للفارغة، رسم الحلقة المغلقة (+/-) من أكبر قيمة موجبة δ*، وإيجاد θ = min(-)',
      'تحويل مسألة تعظيم الربح إلى خسارة c\'_ij = P_max - p_ij، والتعامل مع المسارات المحظورة c_ij = ∞',
    ],
    checklistEn: [
      'Check balance Σ a_i = Σ b_j (surplus -> 0-cost dummy column; shortage -> 0-cost dummy row)',
      'Apply North-West Corner Method (NWCM) and verify occupied cells = m + n - 1 (use ε if degenerate)',
      'Solve u_1 = 0 and u_i + v_j = c_ij on occupied cells',
      'Evaluate δ_ij = u_i + v_j - c_ij on empty cells; enter max δ_ij > 0, trace (+/-) loop with θ = min(-)',
      'Handle Maximization via P_max - p_ij Loss Matrix, and prohibited routes c_ij = ∞ (excluded from MODI)',
    ],
    formulas: [
      {
        labelAr: 'معادلات u-v واختبار الأمثلية الرسمي (δ_ij)',
        labelEn: 'MODI Multipliers & Official Exam Optimality δ_ij',
        tex: 'u_1 = 0, \\quad u_i + v_j = c_{ij} \\; (\\text{occupied}), \\qquad \\delta_{ij} = u_i + v_j - c_{ij} \\; (\\text{empty})',
        noteAr: 'التصغير أمثل ⟺ كل δ_ij <= 0. التحسن في التكلفة = θ × δ*.',
        noteEn: 'Min optimal iff all δ_ij <= 0. Cost reduction after 1 loop = θ × δ*.',
      },
      {
        labelAr: 'شرط عدم التلاشي والتحويل للتعظيم',
        labelEn: 'Basic Cell Count & Max-to-Min Loss Matrix',
        tex: '\\#\\text{Basic Cells} = m + n - 1, \\qquad c\'_{ij} = P_{\\max} - p_{ij}',
      },
    ],
    concepts: [
      {
        titleAr: 'خطوات حلقة التحوير المغلقة (Stepping-Stone / MODI Loop)',
        titleEn: 'Closed-Loop Pivoting Rules',
        bodyAr:
          'تبدأ الحلقة عند الخلية الداخلة (+) وتتنقل أفقياً وعمودياً عبر خلايا أساسية مملوءة فقط مع تناوب الإشارات (+، -، +، -) حتى العودة للبداية. القيمة القصوى للتحويل θ هي أصغر تخصيص في الخلايا ذات الإشارة (-).',
        bodyEn:
          'Start at the entering empty cell (+), make strictly 90-degree orthogonal turns on occupied cells only, alternating (+, -, +, -) until closing back to the entering cell. Choose θ = min{allocations marked (-)}, add θ to (+) cells and subtract θ from (-) cells.',
      },
    ],
    workedVisual: {
      kind: 'transportation',
      captionAr: 'مثال اختبار فعلي (432): حل ابتدائي قبل دورة التحوير الأولى (δ_ij = u_i + v_j - c_ij)',
      captionEn: 'Real KSU Exam (432 Q5): IBFS ready for 1 MODI iteration (δ_13 = +4 enters)',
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
    id: 'ch6',
    code: 'Ch. 6',
    titleAr: 'نموذج التخصيص والطريقة الهنغارية',
    titleEn: 'Assignment Model & Hungarian Method',
    summaryAr:
      'مسائل التخصيص المتوازنة وغير المتوازنة (n × n)، الصياغة الثنائية x_ij ∈ {0,1}، وتحويل التعظيم، والطريقة الهنغارية خطوة بخطوة.',
    summaryEn:
      'Balanced and unbalanced (n x n) assignment models, binary LP formulation x_ij in {0,1}, Max-to-Min profit conversion, and the Hungarian Method step by step.',
    ksuExamTipAr:
      'مصدران متكرران جداً في النهائي (ظهرا في 3 اختبارات سابقة على الأقل!): مصفوفة تكلفة 3×3 (8,7,10 / 7,11,6 / 10,13,5) ومصفوفة ربح 6×6 (عمال 1–6 × شوارع 1–6). تأكد من تطبيق المصفوفة الأصلية لحساب الربح/التكلفة النهائية!',
    ksuExamTipEn:
      'Guaranteed High-Yield Repeats (3+ past exams!): the 3x3 Cost Matrix (8,7,10 / 7,11,6 / 10,13,5) and the 6x6 Profit Matrix (Workers 1–6 x Ave 1–6). Always sum costs/profits from the ORIGINAL matrix!',
    checklistAr: [
      'كتابة قيود الصفوف والأعمدة Σ x_ij = 1 وشرط المتغيرات الثنائية 0 أو 1',
      'توازن المصفوفة (إضافة صف/عمود أصفار إذا اختلفت الأبعاد) وتحويل التعظيم بطرح كل عنصر من أكبر رقم M',
      'طرح أصغر قيمة في كل صف ثم طرح أصغر قيمة في كل عمود',
      'تغطية الأصفار بأقل عدد خطوط مستقيمة: إذا كان #Lines = n انتهينا، وإلا نحسب h = أصغر غير مغطى',
      'تحديث h: طرح h من غير المغطاة، إضافة h للتقاطعات فقط، وبقاء المغطاة بخط واحد دون تغيير',
    ],
    checklistEn: [
      'Write binary LP constraints: row sums = 1, col sums = 1, x_ij in {0, 1}',
      'Balance unequal matrices with a 0-dummy row/col; convert Max profit via M - p_ij',
      'Perform row reduction followed by column reduction',
      'Cover all zeros with minimum horizontal/vertical lines: if lines = n stop; else pick h = min uncovered',
      'Update matrix: subtract h from uncovered, add h to double-covered intersections, leave single-covered unchanged',
    ],
    formulas: [
      {
        labelAr: 'الصياغة الخطية الثنائية لمسألة التخصيص',
        labelEn: 'Assignment Binary LP Constraints',
        tex: '\\sum_{j=1}^{n} x_{ij} = 1 \\; (\\forall i), \\qquad \\sum_{i=1}^{n} x_{ij} = 1 \\; (\\forall j), \\qquad x_{ij} \\in \\{0, 1\\}',
      },
      {
        labelAr: 'تحويل التعظيم وقاعدة تعديل القيمة h',
        labelEn: 'Maximization Transform & h-Adjustment',
        tex: 'c\'_{ij} = M - p_{ij}, \\qquad h = \\min_{\\text{uncovered}} c_{ij} > 0',
      },
    ],
    concepts: [
      {
        titleAr: 'فخ الاختبار الشائع في خطوة h والتخصيص النهائي',
        titleEn: 'Classic Exam Traps: h-Step & Final Assignment',
        bodyAr:
          'عند التعديل بقيمة h غالباً ما يغفل الطالب عن جمع h عند تقاطع خط أفقي مع خط عمودي! وكذلك عند وجود عدة أصفار يبدأ التخصيص بالصف أو العمود الذي يحتوي على صفر واحد فقط لتفادي التخصيص الخاطئ.',
        bodyEn:
          'When adjusting by h, never forget to ADD h to cells lying at the intersection of two lines! For final assignment, always pick rows or columns with a single zero first, then cross out conflicting zeros.',
      },
    ],
    workedVisual: {
      kind: 'assignment',
      captionAr: 'مثال اختبار فعلي متكرر (432 و 1444): مصفوفة 3×3 للتكاليف الصغرى',
      captionEn: 'Repeated KSU Exam Matrix (432 Q6 / 1444): Optimal Min Cost = 19',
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
  {
    id: 'ch7',
    code: 'Ch. 7',
    titleAr: 'الأمثلية غير الخطية في بُعد واحد',
    titleEn: 'Nonlinear Optimality in One Dimension',
    summaryAr:
      'تصنيف النقاط الحرجة (جذر، ثابتة، ساكنة، عظمى/صغرى محلية ومطلقة، سرج، انقلاب)، اختبار المشتقات العليا، والحل المباشر والتنصيف ونيوتن-رافسون.',
    summaryEn:
      'Critical point taxonomy (root, fixed, stationary, local/global extrema, saddle, inflection), Higher-Order Derivative Test, Direct Method on [a,b], Bisection Method, and Newton-Raphson for roots and 1D optimization.',
    ksuExamTipAr:
      'ملاحظة نطاق حاسمة: المقرر يشمل 3 طرق رقمية/تحليلية فقط في بُعد واحد: [1] الحل المباشر (مع مقارنة أطراف الفترة [a,b]!)، [2] التنصيف Bisection، [3] نيوتن-رافسون Newton-Raphson. (لا توجد طريقة القسمة الذهبية ولا فيبوناتشي).',
    ksuExamTipEn:
      'Strict Scope Note: Ch.8 covers ONLY 3 methods: [1] Direct Solution (stationary points in [a,b] + endpoints a, b), [2] Bisection, and [3] Newton-Raphson. Golden Section and Fibonacci are NOT part of OR 122!',
    checklistAr: [
      'التمييز الدقيق: الجذر f(x)=0، النقطة الثابتة f(x)=x، الساكنة f\'(x)=0، ومقارنة نقطة السرج بنقطة الانقلاب',
      'تطبيق اختبار المشتقات العليا: أول مشتقة غير صفرية ذات رتبة n فردية => سرج/انقلاب؛ زوجية وموجبة => صغرى؛ زوجية وسالبة => عظمى',
      'الحل المباشر على فترة [a,b]: حل f\'(x)=0، إبقاء الجذور داخل [a,b] فقط، ومقارنة قيم f عندها وعند الطرفين a و b',
      'التنصيف للجذر (f=0, f(a)f(c)<0) وللأمثلية (f\'=0, |f\'(c)| <= ε)',
      'نيوتن-رافسون للجذر x - f/f\' وللأمثلية x - f\'/f\'\' مع شرط التوقف <= ε',
    ],
    checklistEn: [
      'Distinguish Root f(x)=0, Fixed Point f(x)=x, Stationary f\'(x)=0, Unimodal, Saddle vs Inflection (every saddle is inflection; converse false)',
      'Higher-Order Derivative Test: first non-zero f^(n)(x0) -> n odd means saddle/inflection; n even & >0 means local min; n even & <0 means local max',
      'Direct Method on [a,b]: find f\'(x)=0 inside [a,b], then evaluate f at interior stationary points AND endpoints a, b',
      'Bisection: c=(a+b)/2; apply to f(x)=0 for roots or f\'(x)=0 for optimization until |f(c)|<=ε or |f\'(c)|<=ε',
      'Newton-Raphson: x_{n+1} = x_n - f/f\' (roots) or x_n - f\'/f\'\' (optimization)',
    ],
    formulas: [
      {
        labelAr: 'اختبار المشتقات العليا (Higher-Order Derivative Test)',
        labelEn: 'Higher-Order Derivative Test at f\'(x0) = 0',
        tex: '\\text{First } f^{(n)}(x_0) \\neq 0:\\; \\begin{cases} n \\text{ odd} &\\implies \\text{Saddle / Inflection} \\\\ n \\text{ even}, f^{(n)}>0 &\\implies \\text{Local Min} \\\\ n \\text{ even}, f^{(n)}<0 &\\implies \\text{Local Max} \\end{cases}',
      },
      {
        labelAr: 'طريقة التنصيف (للأمثلية نطبقها على المشتقة f\')',
        labelEn: 'Bisection for 1D Optimization (f\'(x) = 0)',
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
          'كل نقطة سرج هي بالضرورة نقطة انقلاب (لأن f\'(x0)=0 وتتغير الإشارة أو يتغير التقعر حولها دون عظمى أو صغرى)، بينما العكس غير صحيح دائماً فقد توجد نقطة انقلاب لا تساوي فيها المشتقة الأولى صفراً مثل f(x) = x^3 + x عند الصفر.',
        bodyEn:
          'Theorem (Ch.8): Every saddle point is an inflection point, whereas the converse is not necessarily true (an inflection point where f\'(x0) != 0, e.g., f(x) = x^3 + x at x=0, is an inflection point but NOT a saddle point).',
      },
    ],
    workedVisual: {
      kind: 'iteration',
      method: 'bisection',
      captionAr: 'تطبيق طريقة التنصيف لإيجاد صغرى f(x) = x^2 - 4x + 5 على [0, 3] مع ε = 0.25',
      captionEn: 'Bisection on f\'(x) = 2x - 4 = 0 over [0, 3], tolerance ε = 0.25',
      headers: ['Iter', 'a', 'b', 'c = (a+b)/2', 'f\'(a)', 'f\'(c)', '|f\'(c)| <= 0.25?'],
      rows: [
        [1, 0, 3, 1.5, -4, -1, 'No (-1)'],
        [2, 1.5, 3, 2.25, -1, 0.5, 'No (0.5)'],
        [3, 1.5, 2.25, 1.875, -1, -0.25, 'Yes (Stop!)'],
      ],
      stopRowIndex: 2,
    },
  },
  {
    id: 'ch8',
    code: 'Ch. 8',
    titleAr: 'نظرية القرار (اتخاذ القرار)',
    titleEn: 'Decision Theory',
    summaryAr:
      'اختيار البديل الأمثل من مجموعة بدائل متاحة عبر ثلاث بيئات: تحت التأكد، تحت المخاطرة (EMV, EOL, EVPI, Most Likelihood)، وتحت عدم التأكد (Laplace, Optimistic, Pessimistic, Hurwicz, Savage).',
    summaryEn:
      'Select the optimal alternative under three environments: Certainty, Risk (EMV/Expected Payoff, EOL, EVPI, Maximum Likelihood), and Uncertainty (Laplace, Maximax/Minimin, Maximin/Minimax, Hurwicz, and Savage Regret).',
    ksuExamTipAr:
      'ابدأ كل جدول قرار بتحديد نوعه (ربح Profit أم تكلفة Cost) وباتجاهه (هل البدائل صفوف أم أعمدة!). مسائل المحاضرة (مثل Ex4) واختبارات 452 و451 و432 و2021 تتكرر بالأرقام نفسها، ويمثّل الفصل نصيباً ضخماً في النهائي.',
    ksuExamTipEn:
      'First check two things on every table: (1) Profit (Max) vs Cost (Min), and (2) whether Alternatives are Rows or Columns. Questions from the lecture notes and past finals (452, 451, 432, 2021) repeat verbatim or with probability parameters.',
    warningBannerAr:
      'تنبيه 3 فخاخ رسمية في KSU: (1) في التكاليف تتبدّل القواعد: المتفائل Minimin، المتشائم Minimax، وجدول الندم يطرح منه أقل عمود (c_ij - min c_ij) ثم نختار أقل EOL/أقل Max. (2) في اختبارات 432 وبعض التمارين تكون البدائل أعمدة والحالات صفوفاً (اقرأ الرؤوس دائماً قبل الحساب). (3) عند إعطاء احتمالات في قسم المخاطرة فإن عبارة regret criterion تعني EOL (احسب EOL بالاحتمالات)، أما بدون احتمالات فتعني Savage Minimax Regret.',
    warningBannerEn:
      'Three critical KSU traps: (a) Cost vs Profit rule-flipping: for Cost, Optimistic = Minimin, Pessimistic = Minimax, Opportunity Loss = c_ij - min_i c_ij, and Hurwicz minimizes alpha*min + (1-alpha)*max. (b) Table orientation: Final 452/451/2021 & Lectures put Alternatives in ROWS, whereas Final 432 & Tutorial Ex.1 put them in COLUMNS. (c) Terminology: under Risk (with probabilities given), "regret criterion" asks for minimum EOL; under Uncertainty (no probabilities), Savage minimizes the maximum regret.',
    checklistAr: [
      'تمييز جداول الربح (تعظيم Max) عن جداول التكلفة (تصغير Min) قبل أي عملية حسابية',
      'تحديد اتجاه الجدول (البدائل صفوف أم أعمدة) عند حساب المتوسطات والندم',
      'إتقان معايير عدم التأكد الخمسة: Laplace و Optimistic و Pessimistic و Hurwicz و Savage',
      'إتقان معايير المخاطرة: Expected Payoff (EMV) و جدول الخسارة الضائعة EOL و Most Likelihood و EVPI',
      'حساب فترة معامل التفاؤل alpha في Hurwicz وفترة الاحتمال p التي تُبقي بديلاً معيناً هو الأمثل',
    ],
    checklistEn: [
      'Check Profit (Max) vs Cost (Min) before applying any decision rule',
      'Verify table orientation (Alternatives as rows vs columns) when slicing states of nature',
      'Master all 5 Uncertainty criteria: Laplace, Optimistic, Pessimistic, Hurwicz, and Savage Regret',
      'Master Risk criteria: Expected Payoff (EMV), Opportunity Loss / EOL, Most Likelihood, and EVPI = min EOL',
      'Solve inequality intervals for Hurwicz alpha-ranges and state probability p-ranges',
    ],
    formulas: [
      {
        labelAr: 'القيمة النقدية المتوقعة (تحت المخاطرة)',
        labelEn: 'Expected Monetary Value / Expected Payoff (Risk)',
        tex: '\\text{EMV}(a_i) = E(a_i) = \\sum_{j=1}^{m} r_{ij}\\, p_j',
        noteAr: 'نختار أكبر E(a_i) للربح، وأصغر E(a_i) للتكلفة.',
        noteEn: 'Pick largest E(a_i) for Profit tables; smallest E(a_i) for Cost tables.',
      },
      {
        labelAr: 'جدول الخسارة الضائعة / الندم وخسارة الفرصة المتوقعة (EOL)',
        labelEn: 'Opportunity Loss L_{ij} & Expected Opportunity Loss (EOL)',
        tex: 'L_{ij} = \\begin{cases} \\max_i r_{ij} - r_{ij} & (\\text{Profit}) \\\\ c_{ij} - \\min_i c_{ij} & (\\text{Cost}) \\end{cases}, \\qquad \\text{EOL}(a_i) = \\sum_{j=1}^{m} L_{ij}\\, p_j',
        noteAr: 'نختار دائماً البديل صاحب أقل EOL سواء للربح أو للتكلفة.',
        noteEn: 'Always minimize EOL for both Profit and Cost matrices.',
      },
      {
        labelAr: 'القيمة المتوقعة للمعلومة الكاملة (EVPI)',
        labelEn: 'Expected Value of Perfect Information (EVPI)',
        tex: '\\text{EVPI} = |\\text{EPPI} - \\text{Opt EMV}| = \\min_i \\text{EOL}(a_i), \\quad \\text{EPPI} = \\sum_{j=1}^m p_j \\,(\\text{best payoff in } S_j)',
      },
      {
        labelAr: 'معايير عدم التأكد: Laplace و Optimistic و Pessimistic',
        labelEn: 'Uncertainty: Laplace, Optimistic & Pessimistic',
        tex: '\\text{Laplace: } E(a_i) = \\frac{1}{m}\\sum_{j=1}^m r_{ij}, \\quad \\text{Opt: } \\begin{cases}\\max_i\\max_j & (\\text{Profit})\\\\\\min_i\\min_j & (\\text{Cost})\\end{cases}, \\quad \\text{Pess: } \\begin{cases}\\max_i\\min_j & (\\text{Profit})\\\\\\min_i\\max_j & (\\text{Cost})\\end{cases}',
      },
      {
        labelAr: 'معيار هورويتز (Hurwicz) بمعامل التفاؤل alpha',
        labelEn: 'Hurwicz Criterion (0 <= alpha <= 1)',
        tex: 'V(a_i) = \\begin{cases} \\alpha(\\max_j r_{ij}) + (1-\\alpha)(\\min_j r_{ij}) & \\text{(Profit: choose Max)} \\\\ \\alpha(\\min_j c_{ij}) + (1-\\alpha)(\\max_j c_{ij}) & \\text{(Cost: choose Min)} \\end{cases}',
      },
      {
        labelAr: 'معيار سافاج للندم (تحت عدم التأكد)',
        labelEn: 'Savage Minimax Regret Criterion (Uncertainty)',
        tex: '\\min_i \\left\\{ \\max_j L_{ij} \\right\\}',
        noteAr: 'نكوّن جدول الخسارة الضائعة L_{ij} لكل حالة طبيعة، نأخذ أكبر ندم في كل بديل، ثم نختار البديل صاحب أصغر قيمة.',
        noteEn: 'Build the Opportunity Loss matrix L_{ij}, take each alternative\'s worst regret, and choose the alternative with the minimum maximum regret.',
      },
    ],
    concepts: [
      {
        titleAr: 'المكونات الخمسة لنظرية القرار',
        titleEn: 'Five Main Components of Decision Theory',
        bodyAr:
          'تتكوّن مسألة اتخاذ القرار من خمسة عناصر رئيسية: (1) متخذ القرار المسؤول عن اختيار البديل الأفضل، (2) البدائل أو الحلول الممكنة المتاحة، (3) الأحداث أو حالات الطبيعة الخارجة عن السيطرة، (4) عدم التأكد/الاحتمالات، و(5) جدول القرار أو مصفوفة العوائد.',
        bodyEn:
          'Per the lecture notes, Decision Theory selects the best alternative across five components: (1) Decision maker, (2) Alternatives (acts/strategies), (3) Events or states of nature, (4) Uncertainty, and (5) Decision table / payoff matrix.',
      },
      {
        titleAr: 'البيئات الثلاث لاتخاذ القرار ومعيار الاحتمال الأرجح',
        titleEn: 'Three Decision Environments & Maximum Likelihood',
        bodyAr:
          '(1) تحت التأكد: حالة طبيعة واحدة معلومة مسبقاً (مثال تعيين الفنيين الثلاثة في Ex1). (2) تحت المخاطرة: توجد احتمالات لحالات الطبيعة وتُحل بـ EMV أو EOL أو Most Likelihood (الذي يركّز على حالة الطبيعة ذات أعلى احتمال ثم يختار أفضل ربح أو أقل تكلفة ضمنها فقط). (3) تحت عدم التأكد: لا توجد احتمالات ونطبق Laplace أو المتفائل أو المتشائم أو Hurwicz أو Savage.',
        bodyEn:
          '(1) Under Certainty: full information, single known state (e.g., 3x3 technician repair assignment in Ex1). (2) Under Risk (probabilistic): solved using EMV, EOL, or Maximum Likelihood (which locates the single state of nature with the highest probability and picks the best payoff in that state alone). (3) Under Uncertainty: no probabilities known — solved with Laplace, Optimistic, Pessimistic, Hurwicz, or Savage.',
      },
      {
        titleAr: 'مدى أمثلية معامل التفاؤل alpha أو الاحتمال p',
        titleEn: 'Sensitivity Intervals for alpha (Hurwicz) & State Probability p',
        bodyAr:
          'لإيجاد مدى قيم alpha (أو احتمال السطر الأول p) الذي يُبقي البديل A* هو الأفضل: نكتب دالة V(A_i) خطياً بدلالة alpha لكل بديل، ثم نُكوّن المتباينات V(A*) >= V(A_j) للربح أو V(A*) <= V(A_j) للتكلفة، ونأخذ تقاطع الفترات مع [0, 1].',
        bodyEn:
          'To find the interval of alpha (Hurwicz) or probability p keeping alternative A* optimal: express V(A_i) linearly in alpha (or E(A_i) in p), solve V(A*) >= V(A_j) for Profit (or <= for Cost) against every competing alternative, and intersect with [0, 1].',
      },
    ],
    workedVisual: {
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
      summaryColLabel: 'EMV',
      summaryColValues: [9.8, 15.1, 12.1],
      highlightRowIndex: 1,
      captionAr: 'مثال المحاضرة المعتمد (Ex2 & Ex4): أرباح a2 تعطي أكبر EMV = 15.1 وأقل EOL = 1.8',
      captionEn: 'Lecture Ex2 & Ex4 Payoff Matrix: a2 maximizes EMV (15.1) and minimizes EOL (1.8)',
    },
  },
];

export const CHAPTER_BY_ID: Record<ChapterId, ChapterMeta> = CHAPTERS.reduce(
  (acc, ch) => {
    acc[ch.id] = ch;
    return acc;
  },
  {} as Record<ChapterId, ChapterMeta>,
);
