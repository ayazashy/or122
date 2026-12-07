import React from 'react';
import { CalendarCheck2, CheckSquare, Flame, Square } from 'lucide-react';
import type { ExamBlockId } from '../types';
import { getText } from '../i18n';
import { CHAPTER_BY_ID } from '../data/chapters';
import { TERM_BLOCKS, getBlockById } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';

export const PlanPage: React.FC = () => {
  const { state, setStudyPlanTarget, toggleStudyPlanTask } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const t = getText(state.settings.lang);

  const block = getBlockById(state.studyPlan.targetBlock);
  const days = state.studyPlan.daysUntilExam;

  const schedule = React.useMemo(() => {
    const tasks: { id: string; titleAr: string; titleEn: string }[] = block.chapters.flatMap((cid) => {
      const ch = CHAPTER_BY_ID[cid];
      return [
        {
          id: `${block.id}-${cid}-concepts`,
          titleAr: `مراجعة المفاهيم والقوانين: ${ch.code} (${ch.titleAr})`,
          titleEn: `Review concepts & formulas: ${ch.code} (${ch.titleEn})`,
        },
        {
          id: `${block.id}-${cid}-drills`,
          titleAr: `حل جميع أسئلة ${ch.code} مع التركيز على الأسئلة المتكررة`,
          titleEn: `Solve all ${ch.code} MCQs & repeated exam drills`,
        },
      ];
    });

    tasks.push({
      id: `${block.id}-mock`,
      titleAr: `إجراء محاكاة موقوتة كاملة لـ ${block.titleAr} ومراجعة الأخطاء`,
      titleEn: `Take full timed mock for ${block.titleEn} & review mistakes`,
    });

    const buckets: { day: number; items: typeof tasks }[] = Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      items: [],
    }));
    tasks.forEach((task, idx) => {
      buckets[idx % days].items.push(task);
    });
    return buckets.filter((b) => b.items.length > 0);
  }, [block, days]);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
        <div>
          <h1 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
            <CalendarCheck2 className="h-5 w-5 text-indigo-700 dark:text-indigo-400" />
            <span>{t.plan.title}</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">{t.plan.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
              {t.plan.targetBlockLabel}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TERM_BLOCKS.map((blk) => (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => setStudyPlanTarget(blk.id as ExamBlockId, days)}
                  className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                    state.studyPlan.targetBlock === blk.id
                      ? blk.isPriority
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-indigo-700 text-white'
                      : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {isAr ? blk.titleAr : blk.titleEn}
                  {blk.isPriority ? ' ⭐' : ''}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-slate-700 dark:text-slate-300">
              {t.plan.daysLabel}: <span className="font-mono">{days}</span>
            </label>
            <input
              type="range"
              min={1}
              max={14}
              value={days}
              onChange={(e) => setStudyPlanTarget(block.id, Number(e.target.value))}
              className="w-full accent-indigo-700"
            />
          </div>
        </div>

        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-3 text-xs text-amber-950 dark:border-amber-900/50 dark:bg-amber-950/20 dark:text-amber-200">
          <Flame className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong>{t.plan.priorityNote}:</strong>{' '}
            {isAr
              ? `${block.titleAr} كتلة غير تراكمية تشمل فقط (${block.chapters.map((c) => CHAPTER_BY_ID[c].code).join(' + ')}).`
              : `${block.titleEn} is non-cumulative and covers strictly (${block.chapters.map((c) => CHAPTER_BY_ID[c].code).join(' + ')}).`}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {schedule.map((bucket) => (
          <div
            key={bucket.day}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-2.5"
          >
            <div className="text-sm font-extrabold text-indigo-800 dark:text-indigo-300">
              {t.plan.dayPrefix} {bucket.day}
            </div>
            <div className="space-y-1.5">
              {bucket.items.map((task) => {
                const done = state.studyPlan.completedTasks.includes(task.id);
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => toggleStudyPlanTask(task.id)}
                    className="flex w-full items-start gap-2 rounded-xl border border-slate-200/80 px-3 py-2 text-start text-xs transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
                  >
                    {done ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <span className={done ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}>
                      {isAr ? task.titleAr : task.titleEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
