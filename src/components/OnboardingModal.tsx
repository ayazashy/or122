import React, { useEffect, useState } from 'react';
import { Award, BookOpenCheck, Calendar, GraduationCap, Sparkles, User } from 'lucide-react';
import type { ExamBlockId, ExplanationMode } from '../types';
import { TERM_BLOCKS } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { trackEvent } from '../utils/analytics';

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ open, onClose }) => {
  const { state, setProfile, setStudyPlanTarget, setExplanationMode } = useProgressStore();
  const [name, setName] = useState(state.profile.name);
  const [targetBlock, setTargetBlock] = useState<ExamBlockId>(state.studyPlan.targetBlock);
  const [days, setDays] = useState(state.studyPlan.daysUntilExam);
  const [expMode, setExpMode] = useState<ExplanationMode>(state.settings.explanationMode);

  useEffect(() => {
    if (open) {
      setName(state.profile.name);
      setTargetBlock(state.studyPlan.targetBlock);
      setDays(state.studyPlan.daysUntilExam);
      setExpMode(state.settings.explanationMode);
    }
  }, [
    open,
    state.profile.name,
    state.studyPlan.targetBlock,
    state.studyPlan.daysUntilExam,
    state.settings.explanationMode,
  ]);

  if (!open) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile({
      name: name.trim(),
      onboarded: true,
    });
    setStudyPlanTarget(targetBlock, days);
    setExplanationMode(expMode);
    trackEvent('onboarding_completed', {
      targetBlock,
      days,
      explanationMode: expMode,
      hasName: Boolean(name.trim()),
    });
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
              إعدادات المذاكرة — OR 122
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              يُحفظ اسمك وإعدادات خطتك وتقدمك تلقائياً على هذا الجهاز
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

        {/* Next Exam Block */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Award className="h-3.5 w-3.5 text-indigo-600" />
            <span>الاختبار القادم (لتجهيز خطة المذاكرة)</span>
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

        {/* Days Remaining */}
        <div className="space-y-1.5">
          <label
            htmlFor="onboarding-days-input"
            className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200"
          >
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-indigo-600" />
              <span>عدد الأيام المتبقية للاختبار</span>
            </span>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
              {days} {days === 1 ? 'يوم' : 'أيام'}
            </span>
          </label>
          <input
            id="onboarding-days-input"
            type="range"
            min={1}
            max={14}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-full accent-indigo-700"
          />
        </div>

        {/* Explanation Mode Preference */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <BookOpenCheck className="h-3.5 w-3.5 text-indigo-600" />
            <span>أسلوب الشرح المفضل في صفحة تعلم المفهوم</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setExpMode('scratch')}
              className={`rounded-xl border p-2.5 text-start transition ${
                expMode === 'scratch'
                  ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:bg-indigo-950/50'
                  : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/50'
              }`}
            >
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                تأسيس من الصفر
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                فهم القصة الواقعية، المتغيرات، ولماذا وكيف تعمل الطريقة قبل القوانين
              </div>
            </button>

            <button
              type="button"
              onClick={() => setExpMode('summary')}
              className={`rounded-xl border p-2.5 text-start transition ${
                expMode === 'summary'
                  ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:bg-indigo-950/50'
                  : 'border-slate-200 bg-slate-50/70 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-800/50'
              }`}
            >
              <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                مراجعة سريعة
              </div>
              <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                الدخول مباشرة للقوانين وتنبيهات الاختبار والأمثلة المحلولة
              </div>
            </button>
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
