import React from 'react';
import type { HungarianMatrixVisual } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';

export const HungarianMatrix: React.FC<{ visual: HungarianMatrixVisual }> = ({ visual }) => {
  const { state } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const caption = isAr ? visual.captionAr : visual.captionEn;

  const coveredRowSet = new Set(visual.coveredRows ?? []);
  const coveredColSet = new Set(visual.coveredCols ?? []);
  const assignedSet = new Set(
    (visual.assignedCells ?? []).map(([r, c]) => `${r}:${c}`),
  );

  return (
    <div className="my-3 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {caption && (
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">{caption}</div>
        )}
        <div className="flex items-center gap-1.5">
          {visual.hValue !== undefined && (
            <span dir="ltr" className="math-ltr rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-900 dark:bg-amber-950/70 dark:text-amber-300">
              h = {visual.hValue}
            </span>
          )}
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {visual.isMaximization
              ? isAr
                ? 'مصفوفة أرباح (Max)'
                : 'Profit Matrix (Max)'
              : isAr
                ? 'مصفوفة تكاليف (Min)'
                : 'Cost Matrix (Min)'}
          </span>
        </div>
      </div>

      <div dir="ltr" className="math-ltr w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <table className="w-full min-w-max border-collapse text-center font-mono text-xs sm:text-sm">
          <thead>
            <tr className="bg-indigo-900 text-white dark:bg-indigo-950">
              <th className="border border-indigo-800 px-3 py-2">Worker \ Job</th>
              {visual.colLabels.map((c, j) => (
                <th
                  key={j}
                  className={`border border-indigo-800 px-3 py-2 ${
                    coveredColSet.has(j) ? 'bg-amber-700' : ''
                  }`}
                >
                  {c}
                  {coveredColSet.has(j) ? ' ↓' : ''}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rowLabels.map((rLabel, i) => {
              const rowCov = coveredRowSet.has(i);
              return (
                <tr key={i}>
                  <th
                    className={`border border-slate-200 px-3 py-2 font-bold dark:border-slate-700 ${
                      rowCov
                        ? 'bg-amber-100 text-amber-950 dark:bg-amber-950/60 dark:text-amber-200'
                        : 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                    }`}
                  >
                    {rLabel}
                    {rowCov ? ' →' : ''}
                  </th>
                  {visual.matrix[i].map((val, j) => {
                    const colCov = coveredColSet.has(j);
                    const isIntersection = rowCov && colCov;
                    const isSingle = (rowCov || colCov) && !isIntersection;
                    const isAssigned = assignedSet.has(`${i}:${j}`);

                    return (
                      <td
                        key={j}
                        className={`border border-slate-200 px-3 py-2 font-semibold dark:border-slate-700 ${
                          isAssigned
                            ? 'bg-emerald-100 font-extrabold text-emerald-950 ring-2 ring-inset ring-emerald-500 dark:bg-emerald-900/60 dark:text-emerald-100'
                            : isIntersection
                              ? 'bg-rose-100/80 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200'
                              : isSingle
                                ? 'bg-amber-50/80 text-slate-800 dark:bg-amber-950/30 dark:text-slate-200'
                                : 'text-slate-900 dark:text-slate-100'
                        }`}
                      >
                        {isAssigned ? `[${val}]` : val}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
