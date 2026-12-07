import React from 'react';
import type { SimplexTableauVisual } from '../../types';
import { MathText } from '../MathText';
import { formatMathToken } from '../../utils/mathFormat';

export const SimplexTableau: React.FC<{ visual: SimplexTableauVisual }> = ({ visual }) => {
  const caption = visual.captionAr ?? visual.captionEn;

  return (
    <div className="my-3 space-y-1.5">
      {caption && (
        <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
          <MathText text={caption} />
        </div>
      )}
      <div dir="ltr" className="math-ltr w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <table className="w-full min-w-max border-collapse text-center font-mono text-xs sm:text-sm">
          <thead>
            <tr className="bg-indigo-900 text-white dark:bg-indigo-950">
              {visual.headers.map((h, idx) => {
                const isPivotCol = visual.pivotColIndex === idx;
                return (
                  <th
                    key={idx}
                    className={`border border-indigo-800 px-2.5 py-2 font-bold ${
                      isPivotCol ? 'bg-amber-600 text-white' : ''
                    }`}
                  >
                    <MathText text={formatMathToken(h)} />
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, rIdx) => {
              const hasRatio = visual.headers[visual.headers.length - 1]?.toUpperCase() === 'RT';
              return (
                <tr
                  key={rIdx}
                  className={
                    row.isZRow
                      ? 'border-b-2 border-indigo-400 bg-indigo-50/80 font-bold dark:border-indigo-700 dark:bg-indigo-950/40'
                      : row.isPivotRow
                        ? 'bg-amber-50/80 dark:bg-amber-950/30'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }
                >
                  <td className="border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                    <MathText text={formatMathToken(row.bv)} />
                  </td>
                  {row.cells.map((val, cOffset) => {
                    const colIdx = cOffset + 1;
                    const isPivotCell =
                      visual.pivotCellCoord?.rowIndex === rIdx &&
                      visual.pivotCellCoord?.colIndex === colIdx;
                    const isPivotCol = visual.pivotColIndex === colIdx;
                    return (
                      <td
                        key={cOffset}
                        className={`border border-slate-200 px-2.5 py-1.5 dark:border-slate-700 ${
                          isPivotCell
                            ? 'bg-amber-200 font-extrabold text-amber-950 ring-2 ring-inset ring-amber-500 dark:bg-amber-700/60 dark:text-white'
                            : isPivotCol
                              ? 'bg-amber-50/40 dark:bg-amber-950/20'
                              : 'text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        {typeof val === 'string' && val.includes('$') ? (
                          <MathText text={val} />
                        ) : (
                          val
                        )}
                      </td>
                    );
                  })}
                  {hasRatio && (
                    <td className="border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
                      {row.ratio ? <MathText text={row.ratio} /> : '—'}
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
