import React from 'react';
import type { DecisionMatrixVisual } from '../../types';
import { MathText } from '../MathText';
import { formatMathToken } from '../../utils/mathFormat';

const BADGE_STYLES: Record<
  DecisionMatrixVisual['tableType'],
  { label: string; cls: string }
> = {
  profit: {
    label: 'مصفوفة أرباح · Profit (Max)',
    cls: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300',
  },
  cost: {
    label: 'مصفوفة تكاليف · Cost (Min)',
    cls: 'bg-rose-100 text-rose-900 dark:bg-rose-950/70 dark:text-rose-300',
  },
  regret: {
    label: 'جدول الندم · Opportunity Loss (Min)',
    cls: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300',
  },
};

export const DecisionMatrix: React.FC<{ visual: DecisionMatrixVisual }> = ({ visual }) => {
  const caption = visual.captionAr ?? visual.captionEn;
  const badge = BADGE_STYLES[visual.tableType];

  const rowHeader = visual.rowHeaderLabel ?? 'Alternatives';
  const hasProbs = Array.isArray(visual.probabilities) && visual.probabilities.length === visual.colLabels.length;
  const hasSummary = Boolean(visual.summaryColLabel && visual.summaryColValues);

  return (
    <div className="my-3 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {caption && (
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            <MathText text={caption} />
          </div>
        )}
        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${badge.cls}`}>
          {badge.label}
        </span>
      </div>

      <div
        dir="ltr"
        className="math-ltr w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
      >
        <table className="w-full min-w-max border-collapse text-center font-mono text-xs sm:text-sm">
          <thead>
            {visual.colGroupLabel && (
              <tr className="bg-indigo-950 text-indigo-100">
                <th className="border border-indigo-800 px-3 py-1.5 font-bold" rowSpan={2}>
                  {rowHeader}
                </th>
                <th
                  className="border border-indigo-800 px-3 py-1.5 font-bold"
                  colSpan={visual.colLabels.length}
                >
                  {visual.colGroupLabel}
                </th>
                {hasSummary && (
                  <th
                    className="border border-indigo-800 bg-amber-900/70 px-3 py-1.5 font-bold text-amber-200"
                    rowSpan={hasProbs ? 3 : 2}
                  >
                    <MathText text={visual.summaryColLabel!} />
                  </th>
                )}
              </tr>
            )}
            <tr className="bg-indigo-900 text-white dark:bg-indigo-950">
              {!visual.colGroupLabel && (
                <th className="border border-indigo-800 px-3 py-2 font-bold">{rowHeader}</th>
              )}
              {visual.colLabels.map((c, j) => (
                <th key={j} className="border border-indigo-800 px-3 py-2 font-bold">
                  <MathText text={formatMathToken(c)} />
                </th>
              ))}
              {!visual.colGroupLabel && hasSummary && (
                <th
                  className="border border-indigo-800 bg-amber-900/70 px-3 py-2 font-bold text-amber-200"
                  rowSpan={hasProbs ? 2 : 1}
                >
                  <MathText text={visual.summaryColLabel!} />
                </th>
              )}
            </tr>
            {hasProbs && (
              <tr className="bg-indigo-50 text-indigo-950 dark:bg-indigo-950/40 dark:text-indigo-200">
                <th className="border border-slate-200 px-3 py-1 text-[11px] font-bold dark:border-slate-700">
                  <MathText text="$P(S)$" />
                </th>
                {visual.probabilities!.map((p, j) => (
                  <td
                    key={j}
                    className="border border-slate-200 px-3 py-1 text-[11px] font-bold dark:border-slate-700"
                  >
                    <MathText text={formatMathToken(p)} />
                  </td>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {visual.rowLabels.map((rLabel, i) => {
              const isHighlighted = visual.highlightRowIndex === i;
              return (
                <tr
                  key={i}
                  className={
                    isHighlighted
                      ? 'bg-amber-50/90 font-bold text-slate-950 dark:bg-amber-950/35 dark:text-amber-100'
                      : 'text-slate-800 dark:text-slate-200'
                  }
                >
                  <th className="border border-slate-200 bg-slate-50 px-3 py-2 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800/80 dark:text-white">
                    <MathText text={formatMathToken(rLabel)} />
                  </th>
                  {visual.values[i]?.map((val, j) => (
                    <td
                      key={j}
                      className="border border-slate-200 px-3 py-2 dark:border-slate-700"
                    >
                      {typeof val === 'string' && val.includes('$') ? (
                        <MathText text={val} />
                      ) : (
                        val
                      )}
                    </td>
                  ))}
                  {hasSummary && (
                    <td className="border border-slate-200 bg-amber-50/60 px-3 py-2 font-extrabold text-amber-900 dark:border-slate-700 dark:bg-amber-950/30 dark:text-amber-300">
                      {visual.summaryColValues![i]}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
