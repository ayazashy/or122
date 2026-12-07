import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, ListOrdered, RotateCcw } from 'lucide-react';
import type { WalkthroughStep } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import { DisplayFormula, MathText } from '../MathText';
import { VisualRenderer } from './VisualRenderer';

interface InteractiveWalkthroughProps {
  steps: WalkthroughStep[];
  resetKey: string;
}

export const InteractiveWalkthrough: React.FC<InteractiveWalkthroughProps> = ({
  steps,
  resetKey,
}) => {
  const { state, setStepRevealMode } = useProgressStore();
  const mode = state.settings.stepRevealMode;
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    setCurrentIdx(0);
  }, [resetKey]);

  if (!steps.length) return null;
  const step = steps[Math.min(currentIdx, steps.length - 1)];

  return (
    <div className="space-y-3 rounded-2xl border border-indigo-200/80 bg-indigo-50/35 p-3.5 dark:border-indigo-900/60 dark:bg-indigo-950/20 sm:p-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1 shadow-sm dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setStepRevealMode('step')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === 'step'
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>خطوة بخطوة</span>
          </button>
          <button
            type="button"
            onClick={() => setStepRevealMode('all')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              mode === 'all'
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <ListOrdered className="h-3.5 w-3.5" />
            <span>عرض جميع الخطوات</span>
          </button>
        </div>

        {mode === 'step' && (
          <div className="flex flex-wrap items-center gap-1">
            {steps.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`h-7 min-w-[28px] rounded-lg px-2 font-mono text-xs font-bold transition ${
                  idx === currentIdx
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : idx < currentIdx
                      ? 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'bg-white text-slate-600 hover:bg-indigo-100 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {mode === 'step' ? (
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
            <div className="text-xs sm:text-sm font-extrabold text-indigo-900 dark:text-indigo-300">
              <span className="me-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-700 font-mono text-[11px] text-white">
                {currentIdx + 1}
              </span>
              <MathText text={step.titleAr} />
            </div>
            <span className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400">
              {currentIdx + 1} / {steps.length}
            </span>
          </div>

          <MathText
            text={step.explanationAr}
            block
            className="text-xs sm:text-sm text-slate-700 dark:text-slate-300"
          />

          {step.formulaTex && <DisplayFormula tex={step.formulaTex} />}
          {step.visual && <VisualRenderer visual={step.visual} />}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <ChevronRight className="h-3.5 w-3.5" />
              <span>السابق</span>
            </button>

            <div className="flex items-center gap-2">
              {currentIdx > 0 && (
                <button
                  type="button"
                  onClick={() => setCurrentIdx(0)}
                  className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>إعادة</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(steps.length - 1, i + 1))}
                disabled={currentIdx === steps.length - 1}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-700 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-indigo-800 disabled:opacity-40"
              >
                <span>التالي</span>
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="space-y-2 rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-xs sm:text-sm font-extrabold text-indigo-900 dark:text-indigo-300">
                <span className="me-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-700 font-mono text-[11px] text-white">
                  {idx + 1}
                </span>
                <MathText text={s.titleAr} />
              </div>
              <MathText
                text={s.explanationAr}
                block
                className="text-xs sm:text-sm text-slate-700 dark:text-slate-300"
              />
              {s.formulaTex && <DisplayFormula tex={s.formulaTex} />}
              {s.visual && <VisualRenderer visual={s.visual} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
