import React from 'react';
import type { TransportationMatrixVisual } from '../../types';
import { MathText } from '../MathText';

export const TransportationMatrix: React.FC<{ visual: TransportationMatrixVisual }> = ({
  visual,
}) => {
  const caption = visual.captionAr ?? visual.captionEn;
  const totalSupply = visual.supply.reduce((a, b) => a + b, 0);

  return (
    <div className="my-3 space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        {caption && (
          <div className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">
            <MathText text={caption} />
          </div>
        )}
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
          {visual.isMaximization ? 'تعظيم الربح (Max Profit)' : 'تصغير التكلفة (Min Cost)'}
        </span>
      </div>

      <div dir="ltr" className="math-ltr w-full overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <table className="w-full min-w-max border-collapse font-mono text-xs sm:text-sm">
          <thead>
            {visual.v && (
              <tr className="bg-amber-50/70 text-[11px] font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
                <th className="border border-slate-200 px-2 py-1 dark:border-slate-700">
                  <MathText text="$u_i \setminus v_j$" />
                </th>
                {visual.v.map((vj, idx) => (
                  <th key={idx} className="border border-slate-200 px-2 py-1 dark:border-slate-700">
                    <MathText text={`$v_{${idx + 1}} = ${vj ?? '?'}$`} />
                  </th>
                ))}
                <th className="border border-slate-200 px-2 py-1 dark:border-slate-700">—</th>
              </tr>
            )}
            <tr className="bg-indigo-900 text-white dark:bg-indigo-950">
              <th className="border border-indigo-800 px-3 py-2 text-center">From \ To</th>
              {visual.colLabels.map((c, j) => (
                <th key={j} className="border border-indigo-800 px-3 py-2 text-center">
                  <MathText text={c} />
                </th>
              ))}
              <th className="border border-indigo-800 bg-indigo-950 px-3 py-2 text-center">
                <MathText text="Supply ($a_i$)" />
              </th>
            </tr>
          </thead>
          <tbody>
            {visual.rowLabels.map((rLabel, i) => (
              <tr key={i}>
                <th className="border border-slate-200 bg-slate-100 px-3 py-2 text-center font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white">
                  <div>
                    <MathText text={rLabel} />
                  </div>
                  {visual.u && visual.u[i] !== undefined && (
                    <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                      <MathText text={`$u_{${i + 1}} = ${visual.u[i]}$`} />
                    </div>
                  )}
                </th>
                {visual.colLabels.map((_, j) => {
                  const cost = visual.costs[i]?.[j];
                  const alloc = visual.allocations?.[i]?.[j] ?? null;
                  const delta = visual.deltas?.[i]?.[j] ?? null;
                  const loop = visual.loopMarks?.[i]?.[j] ?? null;
                  const isProhibited = cost === 'inf';

                  return (
                    <td
                      key={j}
                      className={`relative h-14 min-w-[78px] border border-slate-300 p-1.5 dark:border-slate-700 ${
                        isProhibited
                          ? 'bg-rose-50/70 dark:bg-rose-950/30'
                          : loop === '+'
                            ? 'bg-emerald-50 ring-2 ring-inset ring-emerald-500 dark:bg-emerald-950/40'
                            : loop === '-'
                              ? 'bg-rose-50 ring-2 ring-inset ring-rose-400 dark:bg-rose-950/30'
                              : alloc !== null
                                ? 'bg-indigo-50/50 dark:bg-indigo-950/30'
                                : ''
                      }`}
                    >
                      {/* Cost inset top-right */}
                      <span className="absolute right-0 top-0 border-b border-l border-slate-300 bg-slate-50 px-1.5 py-0.5 text-[11px] font-bold text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200">
                        {isProhibited ? <MathText text="$\infty$" /> : cost}
                      </span>

                      {/* Loop marker top-left */}
                      {loop && (
                        <span
                          className={`absolute left-1 top-0.5 text-xs font-black ${
                            loop === '+' ? 'text-emerald-700 dark:text-emerald-300' : 'text-rose-700 dark:text-rose-300'
                          }`}
                        >
                          ({loop})
                        </span>
                      )}

                      {/* Allocation or $\delta_{ij}$ */}
                      <div className="flex h-full items-end justify-start pt-3">
                        {alloc !== null ? (
                          <span className="text-sm font-extrabold text-indigo-900 dark:text-indigo-200">
                            {alloc === 'eps' ? <MathText text="$\varepsilon$" /> : alloc}
                          </span>
                        ) : delta !== null ? (
                          <span
                            className={`rounded px-1 text-[11px] font-bold ${
                              delta > 0
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            <MathText text={`$\\delta = ${delta > 0 ? `+${delta}` : delta}$`} />
                          </span>
                        ) : (
                          <span className="text-xs text-slate-300 dark:text-slate-700">·</span>
                        )}
                      </div>
                    </td>
                  );
                })}
                <td className="border border-slate-200 bg-slate-50 px-3 py-2 text-center font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-white">
                  {visual.supply[i]}
                </td>
              </tr>
            ))}
            <tr className="bg-slate-100 font-bold dark:bg-slate-800">
              <th className="border border-slate-200 px-3 py-2 text-center text-slate-800 dark:border-slate-700 dark:text-slate-200">
                <MathText text="Demand ($b_j$)" />
              </th>
              {visual.demand.map((d, j) => (
                <td
                  key={j}
                  className="border border-slate-200 px-3 py-2 text-center text-slate-900 dark:border-slate-700 dark:text-white"
                >
                  {d}
                </td>
              ))}
              <td className="border border-slate-200 bg-indigo-100 px-3 py-2 text-center text-indigo-900 dark:border-slate-700 dark:bg-indigo-950/60 dark:text-indigo-200">
                <MathText text={`$\\Sigma = ${totalSupply}$`} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};
