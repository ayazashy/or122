import React from 'react';
import type { IterationTableVisual } from '../../types';
import { MathText } from '../MathText';
import { formatMathToken } from '../../utils/mathFormat';

export const IterationTable: React.FC<{ visual: IterationTableVisual }> = ({ visual }) => {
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
              {visual.headers.map((h, idx) => (
                <th key={idx} className="border border-indigo-800 px-3 py-2 font-bold">
                  <MathText text={formatMathToken(h)} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {visual.rows.map((row, rIdx) => {
              const isStop = visual.stopRowIndex === rIdx;
              return (
                <tr
                  key={rIdx}
                  className={
                    isStop
                      ? 'bg-emerald-50 font-bold text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200'
                      : 'text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/50'
                  }
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="border border-slate-200 px-3 py-2 dark:border-slate-700">
                      {typeof cell === 'string' && cell.includes('$') ? (
                        <MathText text={cell} />
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
