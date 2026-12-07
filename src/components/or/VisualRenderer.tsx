import React from 'react';
import type { QuestionVisual } from '../../types';
import { MathText } from '../MathText';
import { formatMathToken } from '../../utils/mathFormat';
import { SimplexTableau } from './SimplexTableau';
import { TransportationMatrix } from './TransportationMatrix';
import { HungarianMatrix } from './HungarianMatrix';
import { IterationTable } from './IterationTable';
import { DecisionMatrix } from './DecisionMatrix';

export const VisualRenderer: React.FC<{ visual?: QuestionVisual }> = ({ visual }) => {
  if (!visual) return null;

  switch (visual.kind) {
    case 'simplex':
      return <SimplexTableau visual={visual} />;
    case 'transportation':
      return <TransportationMatrix visual={visual} />;
    case 'assignment':
      return <HungarianMatrix visual={visual} />;
    case 'iteration':
      return <IterationTable visual={visual} />;
    case 'decision':
      return <DecisionMatrix visual={visual} />;
    case 'table': {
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
                  {visual.headers.map((h, i) => (
                    <th key={i} className="border border-indigo-800 px-3 py-2 font-bold">
                      <MathText text={formatMathToken(h)} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {visual.rows.map((r, ri) => (
                  <tr key={ri}>
                    {r.map((c, ci) => (
                      <td key={ci} className="border border-slate-200 px-3 py-2 dark:border-slate-700">
                        <MathText text={formatMathToken(c)} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }
  }
};
