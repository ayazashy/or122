import React, { useEffect, useState } from 'react';
import { Award, CheckCircle2, GraduationCap, Sparkles, Target, User } from 'lucide-react';
import type { ExamBlockId, UserGoalId } from '../types';
import { GOAL_OPTIONS } from '../i18n';
import { TERM_BLOCKS } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { trackEvent } from '../utils/analytics';

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ open, onClose }) => {
  const { state, setProfile, setStudyPlanTarget } = useProgressStore();
  const [name, setName] = useState(state.profile.name);
  const [goal, setGoal] = useState<UserGoalId>(state.profile.goal);
  const [targetBlock, setTargetBlock] = useState<ExamBlockId>(state.studyPlan.targetBlock);

  useEffect(() => {
    if (open) {
      setName(state.profile.name);
      setGoal(state.profile.goal);
      setTargetBlock(state.studyPlan.targetBlock);
    }
  }, [open, state.profile.name, state.profile.goal, state.studyPlan.targetBlock]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({
      name: name.trim(),
      goal,
      onboarded: true,
    });
    setStudyPlanTarget(targetBlock, state.studyPlan.daysUntilExam);
    trackEvent('onboarding_completed', { goal, targetBlock, hasName: Boolean(name.trim()) });
    onClose();
  };

  const handleSkip = () => {
    setProfile({ onboarded: true });
    trackEvent('onboarding_skipped');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
    >
      <form
        onSubmit={handleSave}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900 space-y-4"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h2 id="onboarding-title" className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              أهلاً بك في منصة OR 122
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              حدّد اسمك وهدفك لحفظ تقدمك وتخصيص لوحة المذاكرة على جهازك
            </p>
          </div>
        </div>

        {/* Name */}
        <div className="space-y-1.5">
          <label
            htmlFor="student-name-input"
            className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200"
          >
            <User className="h-3.5 w-3.5 text-indigo-600" />
            <span>الاسم (اختياري)</span>
          </label>
          <input
            id="student-name-input"
            type="text"
            dir="auto"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="مثال: أحمد، سارة..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        {/* Goal */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Target className="h-3.5 w-3.5 text-amber-600" />
            <span>هدفك في المقرر</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {GOAL_OPTIONS.map((opt) => {
              const selected = goal === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGoal(opt.id)}
                  className={`flex items-start gap-2 rounded-xl border p-2.5 text-start transition ${
                    selected
                      ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:bg-indigo-950/50'
                      : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/50'
                  }`}
                >
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      selected ? 'text-indigo-700 dark:text-indigo-400' : 'text-slate-300 dark:text-slate-600'
                    }`}
                  />
                  <div>
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {opt.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {opt.sub}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Next Exam Block */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Award className="h-3.5 w-3.5 text-indigo-600" />
            <span>الاختبار القادم</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {TERM_BLOCKS.map((blk) => {
              const active = targetBlock === blk.id;
              return (
                <button
                  key={blk.id}
                  type="button"
                  onClick={() => setTargetBlock(blk.id)}
                  className={`rounded-xl border px-2 py-2 text-center text-xs font-bold transition ${
                    active
                      ? blk.isPriority
                        ? 'border-amber-500 bg-amber-50 text-amber-950 ring-1 ring-amber-500 dark:bg-amber-950/50 dark:text-amber-200'
                        : 'border-indigo-600 bg-indigo-50 text-indigo-900 ring-1 ring-indigo-600 dark:bg-indigo-950/50 dark:text-indigo-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <div>{blk.titleAr}</div>
                  <div dir="ltr" className="math-ltr text-[10px] font-mono opacity-75">
                    {blk.titleEn}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
          <button
            type="button"
            onClick={handleSkip}
            className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            تخطي الآن
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow hover:bg-indigo-800"
          >
            <Sparkles className="h-4 w-4" />
            <span>ابدأ المذاكرة</span>
          </button>
        </div>
      </form>
    </div>
  );
};
