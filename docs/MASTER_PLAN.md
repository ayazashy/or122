# OR 122 — Interactive Study Platform Master Plan (حجر الأساس)

> **Course:** OR 122 — Introduction to Operations Research (مقدمة في بحوث العمليات)  
> **Institution:** King Saud University (College of Science — Department of Statistics & Operations Research)  
> **Active Term Mapping:** **Term 481** (Non-Cumulative 3-Block Structure)  
> **Target Deployment:** `https://ayazashy.github.io/or122/`  

---

## 1. Core Architectural Principle: Non-Cumulative Blocks System

Unlike cumulative mathematics courses, **OR 122 at KSU operates on a non-cumulative "blocks" model**:
1. Each exam (**Midterm 1**, **Midterm 2**, **Final Exam**) tests completely distinct chapters with no overlap.
2. **The assignment of chapters to exams changes across academic terms.** Therefore:
   - Every chapter, concept card, formula, diagram, and MCQ in the codebase MUST be tagged strictly by its canonical `chapterId` (`ch1`..`ch7`), NEVER hardcoded to an exam label.
   - A single central configuration module (`src/data/termBlocks.ts`) maps `chapterId[]` -> Exam Block (`midterm1`, `midterm2`, `final`). Remapping the entire platform for a future semester (e.g., 482 or 491) requires editing **one file only**.

### Term 481 Official Block Mapping

| Exam Block | Scope Type | Chapters Included | Official Exam Target |
| :--- | :--- | :--- | :--- |
| **Block 1 — Midterm 1** | Non-Cumulative | **Ch. 1:** LP Modeling<br>**Ch. 2:** Graphical Approach (2 Variables) | Midterm 1 |
| **Block 2 — Midterm 2** | Non-Cumulative | **Ch. 3:** Sensitivity Analysis<br>**Ch. 4:** The Simplex Algorithm | Midterm 2 |
| **Block 3 — Final Exam ⭐** | **Non-Cumulative (Priority)** | **Ch. 5:** Transportation Model<br>**Ch. 6:** Assignment Model<br>**Ch. 7:** Nonlinear Optimality in 1D | **40 MCQ Questions** (Heavy Past-Exam Reuse) |

### Term 481 Scope Exclusion Gate
Older KSU OR 122 / OR 100 past finals and midterms frequently contain topics moved to other courses or dropped in Term 481:
- **Decision Theory** (Laplace, Maximin/Pessimistic, Maximax/Optimistic, Hurwicz, Savage Regret, Expected Payoff / EOL / Most Likely)
- **Markov Chains**
- **Queueing Theory**
- **Network Models** (Shortest Path / Bellman / Kruskal MST)

These topics are **strictly excluded** from active Term 481 drills and the 40-MCQ Final Exam Simulator so students do not waste revision time on out-of-scope questions.

---

## 2. Source Archive Audit Summary (73 Unique Source Documents)

A full SHA-256 deduplication and page-by-page inspection of all course lectures, tutorials, exercise sheets, and past exams (1433H–1446H / 2019–2025) revealed:
- **77 raw files -> 73 unique files by SHA-256**, plus 1 master compilation PDF (`OPER122 - Final.pdf`, 85 pages aggregating 15 past finals) and paired `.docx`/`.pdf` versions.
- **Cross-Semester Shifting Discovery:** Because KSU rotates chapter blocks between Mid 2 and Final across semesters:
  - Several recent Finals (`441`, `451`, `452`, `432`, `Sample`) contain mostly **out-of-scope** topics (Decision Theory, Markov, Queueing, Networks).
  - Meanwhile, **Term 481 Final questions (Transportation & Assignment)** are heavily concentrated inside **both** past Finals (`442`, `1444`, `2021`, `1438/39`, `1437/38`, `1436/37`) **AND** past Midterm 2 exams (`Mid2 452`, `Mid2 451`, `Mid2 432`, `OR100 Mid2 451`).
  - **Term 481 Midterm 2 questions (Simplex)** live primarily in `Mid2 462`, `Mid2 452`, `Mid2 44 3rd Sem`, `Mid2 432`, and `OR100 461 Mid 2`.
  - **Term 481 Final Ch.7 (Nonlinear 1D)** is covered by official Lecture 8 slides and `Exercise_7_0` (plus instructor exercises), requiring full extraction of every official slide example & exercise plus exam-style MCQ variants clearly tagged by provenance.

### Proven Question Recycling Patterns
Historical comparison proves multiple exact or near-exact exam question families repeat across semesters:
1. **3×3 Cost Assignment (`8,7,10 / 7,11,6 / 10,13,5`):** Appears in Mid2 432, Final 442 variants, and Final 1444.
2. **6×6 Profit Assignment (`Workers 1–6 × Ave 1–6`):** Appears verbatim in Mid2 432, Final 442, and Final 1444.
3. **4-Variable Simplex Masked Tableau (`Max Z = 3x1 + 2x2 + 4x3 + 2.5x4`):** Appears in Mid2 451, Mid2 452, and Mid2 462.
4. **Transportation & Assignment LP Constraint Recognition:** Repeats structurally (`row supply sum`, `col demand sum`, binary `x_ij in {0,1}`, `sum_j x_ij = 1`) in nearly every past exam.
5. **MODI 1-Iteration Masked / Sequence Drill:** Given a table with supplies/demands, evaluate $u_i$, $v_j$, $\delta_{ij}$, closed loop update, and improved $Z$.

Every question in the bank therefore records `sourceTag`, `sourceExam`, `repeatCount`, `isHighYield`, and `mathVerified`.

---

## 3. Exact KSU OR 122 Conventions & Mandatory Mathematical Verification

All derivations and interactive renderers strictly follow KSU OR 122 lecture conventions:
1. **Sensitivity Analysis (`ch3`):**
   - KSU slides use **"Bending constraint"** (= binding constraint, associated with a **rare resource**) and **"Non-bending constraint"** (**available resource**). Platform teaches both standard spelling ("Binding") and exact KSU exam wording ("Bending / rare / available").
   - **Shadow Price** in KSU slides is **always non-negative**: $|Z_{\text{new}} - Z_{\text{old}}| / |b_{\text{new}} - b_{\text{old}}|$ for binding constraints, $0$ for non-binding constraints.
2. **Simplex Algorithm (`ch4`):**
   - Row-0 form $Z - c_1 x_1 - c_2 x_2 - \dots = 0$.
   - **Max:** Entering = most negative NBV coeff in Row 0; Optimal when all NBV coeffs $\ge 0$.
   - **Min:** Entering = most positive NBV coeff in Row 0; Optimal when all NBV coeffs $\le 0$.
   - Ratio test strictly requires positive pivot-column entry ($a_{ik} > 0$).
   - Degeneracy explicitly flagged when a BV has $\text{RHS} = 0$ or winning $\text{RT} = 0$ ($\Delta Z = 0$).
3. **Transportation Model (`ch5`):**
   - **Standard Exam MODI Convention:** $u_1 = 0$, $u_i + v_j = c_{ij}$ on basic cells, and **$\delta_{ij} = u_i + v_j - c_{ij}$** on empty cells. Minimization optimal iff **$\delta_{ij} \le 0$** for all empty cells; enter most positive $\delta_{ij} > 0$.
   - **Explicit Warning Callout:** Supplementary course notes occasionally use $\Delta_{ij} = c_{ij} - u_i - v_j = -\delta_{ij}$ (optimal iff $\Delta_{ij} \ge 0$). Highlighted prominently in Ch.5 Concept Guide so students never confuse signs.
   - Basic cell count must equal $m + n - 1$; allocate $\varepsilon$ if degenerate. Maximization converts profit $p_{ij}$ via loss matrix $P_{\max} - p_{ij}$ after balancing with 0-profit dummy rows/cols as needed, then evaluates $Z$ on original profits.
4. **Assignment Model (`ch6`):**
   - Square $n \times n$ matrix (add 0 dummy row/col if unbalanced). Maximization via $M - p_{ij}$.
   - Hungarian steps: row reduction -> col reduction -> minimum covering lines of zeros -> if $\#\text{lines} < n$, subtract smallest uncovered $h$ from uncovered, add $h$ to intersections, keep single-covered unchanged -> assign from rows/cols with fewest zeros -> evaluate on original matrix.
5. **Nonlinear Optimality in 1D (`ch7`):**
   - Covers Unimodal, Root ($f(x)=0$), Fixed point ($f(x)=x$), Stationary ($f'(x)=0$), Local/Global Extrema on $[a,b]$, Saddle vs Inflection point + theorem, Higher-Order Derivative Test, **[1] Direct Solution Method** (check stationary points in $[a,b]$ + endpoints $a,b$), **[2] Bisection Method** (on $f=0$ for roots or $f'=0$ for optimization, $|f(c)|\le\epsilon$ or $|f'(c)|\le\epsilon$), **[3] Newton–Raphson** ($x_{n+1}=x_n-f/f'$ or $x_{n+1}=x_n-f'/f''$).
   - *(Golden Section Search and Fibonacci Search are NOT in OR 122 Chapter 8 and remain excluded.)*
6. **100% Python Math Audit:** Official slides contain occasional minor arithmetic typos (e.g., $g(3)=12$ misprinted as $11$ in Ch.8 slide 7). Every platform example and MCQ is verified via Python (`sympy` / `scipy`) before inclusion.

---

## 4. Phased Delivery Roadmap

### Phase 1 — Foundation ("حجر الأساس") [Current Milestone]
- Create directory, git repo (`git@github.com:ayazashy/or122.git`), and `MASTER_PLAN.md`.
- Build complete Vite + React 18 + TypeScript + Tailwind + bundled KaTeX + Arabic IBM Plex Sans shell (mobile + desktop sidebar, no text-zoom button, dark/light mode, AR/EN toggle, `Ctrl+K` search, JSON/Sync backup, Combined User Notes on Dashboard, GTM `GTM-MJSQSJ38`, Yazan Ashy footer, GitHub Pages deploy workflow with `base: '/or122/'`).
- Build Term-481 3-Block configuration (`termBlocks.ts`) & OR specialized matrix/tableau renderers (`SimplexTableau`, `TransportationMatrix`, `HungarianMatrix`, `IterationTable`).
- Seed 21 Python-verified KSU questions (3 per chapter across `ch1`–`ch7`), interactive Concept Guides, 40-MCQ Exam Simulator shell, and Non-Cumulative Block Study Planner.
- Verify clean `tsc --noEmit`, `vite build`, and headless Playwright Desktop & Mobile smoke tests.

### Phase 2 — Full Past-Exam Extraction & Python Verification
- Systematically extract ALL in-scope Term-481 MCQs and essay-to-MCQ problems from every unique file in the archive (~220–280 questions total), starting with **Block 3 (Final Exam)** across all Finals + Mid 2s + Exercise 7, followed by **Block 2 (Midterm 2)** and **Block 1 (Midterm 1)**.
- Verify every single calculation with Python (`sympy` / `scipy` / exact `Fraction`) and compute exact cross-exam repeat clusters (`repeatCount`).

### Phase 3 — Deep Guides, SVG Plots & Blind Method Drills
- Generate crisp Python/Matplotlib SVG plots for Ch.2 Graphical LP regions, Ch.3 Sensitivity parallel RHS shifts, and Ch.7 Nonlinear 1D curves.
- Add Blind Formula/Method Identification Drills (recognize Simplex Min/Max stopping condition, MODI optimality, Hungarian $h$-step, Direct/Bisection/Newton criterion without hints).

### Phase 4 — Full QA & Production Deployment
- Full Playwright desktop + mobile audit across all 250+ questions and 40-MCQ simulator runs.
- Clean single-commit squash/publish and live verification at `https://ayazashy.github.io/or122/`.
