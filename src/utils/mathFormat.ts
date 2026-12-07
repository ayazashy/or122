/**
 * Converts bare mathematical variable/parameter tokens in table headers and cells
 * into proper inline KaTeX strings (`$...$`) when not already wrapped.
 */
export function formatMathToken(val: string | number): string {
  if (typeof val === 'number') return String(val);
  const s = val.trim();
  if (!s) return s;
  if (s.includes('$')) return s;

  if (s === 'α') return '$\\alpha$';
  if (s === '1-α' || s === '1 - α') return '$1-\\alpha$';
  if (s === 'β') return '$\\beta$';
  if (s === 'γ') return '$\\gamma$';
  if (s === 'ε') return '$\\varepsilon$';
  if (s === '∞') return '$\\infty$';
  if (s === 'Z') return '$Z$';

  // Exact indexed variable or state tokens like x1, s2, a1, A3, S4, N1, E2, D1, P3, R1
  const subMatch = s.match(/^([xXsSaASNnEeDdPpRr])(\d+)$/);
  if (subMatch) {
    return `$${subMatch[1]}_{${subMatch[2]}}$`;
  }

  // Exact tokens with underscore like u_i, v_j, a_i, b_j
  if (/^[a-zA-ZδΔ]_[a-zA-Z0-9]+$/.test(s)) {
    const [base, sub] = s.split('_');
    const latexBase = base === 'δ' ? '\\delta' : base === 'Δ' ? '\\Delta' : base;
    return `$${latexBase}_{${sub}}$`;
  }

  return s;
}
