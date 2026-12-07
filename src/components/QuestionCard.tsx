import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Flame,
  Layers,
  ListOrdered,
  RotateCcw,
  StickyNote,
  XCircle,
} from 'lucide-react';
import type { McqQuestion, OptionLetter } from '../types';
import { getText } from '../i18n';
import { CHAPTER_BY_ID } from '../data/chapters';
import { getBlockForChapter } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { MathText } from './MathText';
import { VisualRenderer } from './or/VisualRenderer';

interface QuestionCardProps {
  question: McqQuestion;
  indexLabel?: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, indexLabel }) => {
  const { state, recordAnswer, toggleBookmark, setQuestionNote, setStepRevealMode } =
    useProgressStore();
  const t = getText(state.settings.lang);

  const prog = state.questionProgress[question.id];
  const selected = prog?.selectedOptionId;
  const isAnswered = Boolean(selected);
  const isCorrect = selected === question.correctOptionId;

  const [showSteps, setShowSteps] = useState(false);
  const [revealedCount, setRevealedCount] = useState(1);

  const ch = CHAPTER_BY_ID[question.chapterId];
  const block = getBlockForChapter(question.chapterId);

  const steps = question.stepsAr;
  const stepMode = state.settings.stepRevealMode;

  useEffect(() => {
    setRevealedCount(1);
  }, [question.id]);

  const handleChoose = (optId: OptionLetter) => {
    const ok = optId === question.correctOptionId;
    recordAnswer(question.id, optId, ok);
    setShowSteps(true);
    setRevealedCount(stepMode === 'all' ? steps.length : 1);
  };

  // Course stems, prompts, and options are shown in English (official exam language), while UI/explanations remain Arabic.
  const stem = question.stemEn || question.stemAr;
  const prompt = question.promptEn;
  const trap = question.trapAr;

  const displayedSteps =
    stepMode === 'all' ? steps : steps.slice(0, Math.min(revealedCount, steps.length));

  return (
    <article
      id={`q-${question.id}`}
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 space-y-3"
    >
      {/* Header Metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-1.5">
          {indexLabel !== undefined && (
            <span dir="ltr" className="math-ltr rounded-lg bg-indigo-700 px-2 py-0.5 font-mono font-bold text-white">
              Q{indexLabel}
            </span>
          )}
          <span
            dir="ltr"
            className={`math-ltr rounded-full px-2.5 py-0.5 font-bold ${
              block.id === 'final'
                ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                : 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-300'
            }`}
          >
            {block.titleEn} · {ch.code}
          </span>
          <span dir="ltr" className="math-ltr rounded-full bg-slate-100 px-2.5 py-0.5 font-mono font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {question.sourceExam}
          </span>
          {question.repeatCount >= 2 && (
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 font-bold text-rose-800 dark:bg-rose-950/70 dark:text-rose-300">
              <Flame className="h-3 w-3" />
              <span>
                {t.practice.repeatBadge} {question.repeatCount}×
              </span>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleBookmark(question.id)}
          className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold transition ${
            prog?.bookmarked
              ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
              : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span>{prog?.bookmarked ? t.practice.bookmarkedBtn : t.practice.bookmarkBtn}</span>
        </button>
      </div>

      {/* Stem & Visual (Tableau / Matrix / Iteration Table) */}
      {stem && (
        <div
          dir="ltr"
          className="math-ltr rounded-xl bg-slate-50 px-3 py-2 text-start text-xs sm:text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300"
        >
          <MathText text={stem} block />
        </div>
      )}

      {question.visual && <VisualRenderer visual={question.visual} />}

      {/* Question Prompt (English, LTR) */}
      <div
        dir="ltr"
        className="math-ltr text-start text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100"
      >
        <MathText text={prompt} block />
      </div>

      {/* MCQ Options (English, LTR) */}
      <div dir="ltr" className="math-ltr grid grid-cols-1 gap-2 sm:grid-cols-2">
        {question.options.map((opt) => {
          const isPicked = selected === opt.id;
          const isRightOption = opt.id === question.correctOptionId;

          let cardClass =
            'border-slate-200 bg-slate-50/70 hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-indigo-500';
          if (isAnswered) {
            if (isRightOption) {
              cardClass =
                'border-emerald-500 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-100';
            } else if (isPicked) {
              cardClass =
                'border-rose-500 bg-rose-50 text-rose-950 ring-1 ring-rose-500 dark:bg-rose-950/50 dark:text-rose-100';
            }
          }

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleChoose(opt.id)}
              className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm transition ${cardClass}`}
            >
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-extrabold ${
                  isAnswered && isRightOption
                    ? 'bg-emerald-600 text-white'
                    : isAnswered && isPicked
                      ? 'bg-rose-600 text-white'
                      : 'bg-white text-indigo-800 shadow-sm dark:bg-slate-900 dark:text-indigo-300'
                }`}
              >
                {opt.id}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <MathText text={opt.textEn} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {isAnswered && (
        <div
          className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold ${
            isCorrect
              ? 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300'
              : 'bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-300'
          }`}
        >
          {isCorrect ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
          )}
          <span>{isCorrect ? t.practice.correctFeedback : t.practice.wrongFeedback}</span>
        </div>
      )}

      {/* Steps Toggle */}
      <button
        type="button"
        onClick={() => setShowSteps((v) => !v)}
        className="flex w-full items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50/60 px-3.5 py-2 text-xs font-bold text-indigo-900 transition hover:bg-indigo-100/70 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-200"
      >
        <span>{showSteps ? t.practice.hideSteps : t.practice.showSteps}</span>
        {showSteps ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
      </button>

      {showSteps && (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs sm:text-sm dark:border-slate-700 dark:bg-slate-800/50">
          {steps.length > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-700">
              <div className="flex items-center gap-1 rounded-lg bg-white p-0.5 shadow-sm dark:bg-slate-900">
                <button
                  type="button"
                  onClick={() => {
                    setStepRevealMode('step');
                    setRevealedCount(1);
                  }}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                    stepMode === 'step'
                      ? 'bg-indigo-700 text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300'
                  }`}
                >
                  <Layers className="h-3 w-3" />
                  <span>{t.practice.stepByStepBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStepRevealMode('all')}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-bold transition ${
                    stepMode === 'all'
                      ? 'bg-indigo-700 text-white'
                      : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300'
                  }`}
                >
                  <ListOrdered className="h-3 w-3" />
                  <span>{t.practice.showAllStepsBtn}</span>
                </button>
              </div>

              {stepMode === 'step' && (
                <div className="flex items-center gap-1.5">
                  {revealedCount > 1 && (
                    <button
                      type="button"
                      onClick={() => setRevealedCount(1)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-500 hover:bg-slate-200/70 dark:text-slate-400"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{t.practice.resetStepsBtn}</span>
                    </button>
                  )}
                  {revealedCount < steps.length && (
                    <button
                      type="button"
                      onClick={() => setRevealedCount((c) => Math.min(steps.length, c + 1))}
                      className="inline-flex items-center gap-1 rounded-lg bg-indigo-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-800"
                    >
                      <span>
                        {t.practice.nextStepBtn} ({revealedCount}/{steps.length})
                      </span>
                      <ChevronLeft className="h-3 w-3" />
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          <ol className="list-decimal list-inside space-y-1.5 text-slate-800 dark:text-slate-200">
            {displayedSteps.map((st, idx) => (
              <li key={idx}>
                <MathText text={st} />
              </li>
            ))}
          </ol>

          {trap && (stepMode === 'all' || revealedCount >= steps.length) && (
            <div className="mt-2 flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <span className="font-bold">{t.practice.examTrapLabel} </span>
                <MathText text={trap} />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Personal Note */}
      <div className="flex items-start gap-2 rounded-xl border border-slate-200/80 bg-slate-50/50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/30">
        <StickyNote className="mt-1.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
        <input
          type="text"
          dir="auto"
          value={prog?.note ?? ''}
          onChange={(e) => setQuestionNote(question.id, e.target.value)}
          placeholder={t.practice.qNotePlaceholder}
          className="w-full bg-transparent text-xs text-slate-800 placeholder-slate-400 outline-none dark:text-slate-200"
        />
      </div>
    </article>
  );
};
