import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Flag,
  Flame,
  GraduationCap,
  Info,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { ChapterId, ExamAttemptRecord, McqQuestion, OptionLetter } from '../types';
import { getText } from '../i18n';
import { CHAPTER_BY_ID } from '../data/chapters';
import { useProgressStore } from '../store/useProgressStore';
import { MathText } from '../components/MathText';
import { VisualRenderer } from '../components/or/VisualRenderer';

type SimMode = 'final40' | 'finalHighYield' | 'midterm1' | 'midterm2';

interface FinalSimulatorPageProps {
  questions: McqQuestion[];
  initialMode?: SimMode;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawWeighted(questions: McqQuestion[], weights: Partial<Record<ChapterId, number>>, highYieldFirst = false): McqQuestion[] {
  const picked: McqQuestion[] = [];
  for (const [cid, count] of Object.entries(weights) as [ChapterId, number][]) {
    let pool = questions.filter((q) => q.chapterId === cid);
    if (highYieldFirst) {
      const hy = shuffleArray(pool.filter((q) => q.repeatCount >= 2 || q.isHighYield));
      const rest = shuffleArray(pool.filter((q) => q.repeatCount < 2 && !q.isHighYield));
      pool = [...hy, ...rest];
    } else {
      pool = shuffleArray(pool);
    }
    picked.push(...pool.slice(0, count));
  }
  return picked;
}

export const FinalSimulatorPage: React.FC<FinalSimulatorPageProps> = ({
  questions,
  initialMode = 'final40',
}) => {
  const { state, addExamAttempt } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const t = getText(state.settings.lang);

  const [mode, setMode] = useState<SimMode>(initialMode);
  const [phase, setPhase] = useState<'setup' | 'running' | 'review'>('setup');
  const [examQuestions, setExamQuestions] = useState<McqQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, OptionLetter>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [lastAttempt, setLastAttempt] = useState<ExamAttemptRecord | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  const targetCount = useMemo(() => {
    if (mode === 'final40') return 40;
    if (mode === 'finalHighYield') return 25;
    if (mode === 'midterm1') return 20;
    return 30;
  }, [mode]);

  const startSimulation = () => {
    let drawn: McqQuestion[] = [];
    let durationMin = 90;

    if (mode === 'final40') {
      drawn = drawWeighted(questions, { ch5: 10, ch6: 10, ch7: 8, ch8: 12 }, true);
      durationMin = 180;
    } else if (mode === 'finalHighYield') {
      const finalHy = questions.filter(
        (q) => ['ch5', 'ch6', 'ch7', 'ch8'].includes(q.chapterId) && (q.repeatCount >= 2 || q.isHighYield),
      );
      drawn = shuffleArray(finalHy).slice(0, 25);
      durationMin = 90;
    } else if (mode === 'midterm1') {
      drawn = drawWeighted(questions, { ch1: 10, ch2: 10 });
      durationMin = 90;
    } else {
      drawn = drawWeighted(questions, { ch3: 14, ch4: 16 });
      durationMin = 90;
    }

    setExamQuestions(drawn);
    setAnswers({});
    setFlaggedIds({});
    setSecondsLeft(durationMin * 60);
    setStartedAt(Date.now());
    setPhase('running');
  };

  const submitSimulation = () => {
    let correctCount = 0;
    const byChapter: Partial<Record<ChapterId, { correct: number; total: number }>> = {};

    for (const q of examQuestions) {
      const ok = answers[q.id] === q.correctOptionId;
      if (ok) correctCount++;
      const cur = byChapter[q.chapterId] ?? { correct: 0, total: 0 };
      byChapter[q.chapterId] = {
        correct: cur.correct + (ok ? 1 : 0),
        total: cur.total + 1,
      };
    }

    const attempt: ExamAttemptRecord = {
      id: `sim-${Date.now()}`,
      date: new Date().toISOString(),
      mode,
      totalQuestions: examQuestions.length,
      correctCount,
      durationSec: Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
      byChapter,
    };
    addExamAttempt(attempt);
    setLastAttempt(attempt);
    setPhase('review');
  };

  const formatTimer = (sec: number) => {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const answeredCount = examQuestions.filter((q) => Boolean(answers[q.id])).length;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-2">
        <h1 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
          <GraduationCap className="h-5 w-5 text-indigo-700 dark:text-indigo-400" />
          <span>{t.simulator.title}</span>
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400">{t.simulator.subtitle}</p>
        <div className="flex items-start gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs text-indigo-950 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-indigo-200">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
          <span>{t.simulator.phaseBanner}</span>
        </div>
      </div>

      {phase === 'setup' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                ['final40', t.simulator.modeFinal40, '10 Ch.5 + 10 Ch.6 + 8 Ch.7 + 12 Ch.8 · 180 min', true],
                ['finalHighYield', t.simulator.modeFinalHighYield, '25 Repeated Block-3 MCQs · 90 min', true],
                ['midterm1', t.simulator.modeMid1, '10 Ch.1 + 10 Ch.2 · 90 min', false],
                ['midterm2', t.simulator.modeMid2, '14 Ch.3 + 16 Ch.4 · 90 min', false],
              ] as const
            ).map(([mId, title, sub, isPriority]) => (
              <button
                key={mId}
                type="button"
                onClick={() => setMode(mId)}
                className={`rounded-2xl border p-4 text-start transition ${
                  mode === mId
                    ? isPriority
                      ? 'border-amber-500 bg-amber-50/80 ring-2 ring-amber-400 dark:bg-amber-950/30'
                      : 'border-indigo-600 bg-indigo-50/80 ring-2 ring-indigo-500 dark:bg-indigo-950/30'
                    : 'border-slate-200 bg-white hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                  {isPriority && <Flame className="h-4 w-4 text-amber-600" />}
                  <span>{title}</span>
                </div>
                <div dir="ltr" className="math-ltr mt-1 font-mono text-xs text-slate-500 dark:text-slate-400">
                  {sub}
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={startSimulation}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 px-5 py-3 text-sm font-extrabold text-white shadow hover:bg-indigo-800"
          >
            <Play className="h-4 w-4" />
            <span>
              {t.simulator.startBtn} ({targetCount} {isAr ? 'سؤالاً' : 'MCQs'})
            </span>
          </button>

          {state.examHistory.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 space-y-2">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.simulator.historyTitle}
              </h2>
              <div className="space-y-1.5 text-xs">
                {state.examHistory.slice(0, 8).map((h) => (
                  <div
                    key={h.id}
                    className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/50"
                  >
                    <span className="font-mono font-bold text-indigo-800 dark:text-indigo-300">
                      {h.mode} · {h.date.slice(0, 10)}
                    </span>
                    <span className="font-mono font-extrabold text-slate-900 dark:text-white">
                      {h.correctCount}/{h.totalQuestions}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {phase === 'running' && (
        <div className="space-y-4">
          {/* Sticky Timer + Submit Bar */}
          <div className="sticky top-14 z-20 rounded-xl border border-indigo-200 bg-white/95 px-4 py-2.5 shadow backdrop-blur dark:border-indigo-900 dark:bg-slate-900/95 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 font-mono text-xs sm:text-sm font-bold text-indigo-900 dark:text-indigo-300">
                <span className="flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-amber-600" />
                  <span>{formatTimer(secondsLeft)}</span>
                </span>
                <span className="rounded bg-indigo-100 px-2 py-0.5 text-xs dark:bg-indigo-950/70">
                  {answeredCount}/{examQuestions.length}
                </span>
              </div>
              <button
                type="button"
                onClick={submitSimulation}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700"
              >
                {t.simulator.submitBtn}
              </button>
            </div>

            {/* Question Navigator Grid */}
            <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 me-1.5">
                {t.simulator.navigatorTitle}:
              </span>
              {examQuestions.map((q, idx) => {
                const isAns = Boolean(answers[q.id]);
                const isFlag = Boolean(flaggedIds[q.id]);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() =>
                      document
                        .getElementById(`sim-q-${idx}`)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }
                    className={`h-6 w-7 rounded text-[11px] font-mono font-bold transition ${
                      isFlag
                        ? 'bg-amber-400 text-slate-950 ring-1 ring-amber-600'
                        : isAns
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-indigo-100 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {examQuestions.map((q, idx) => {
            const isFlag = Boolean(flaggedIds[q.id]);
            return (
              <div
                id={`sim-q-${idx}`}
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-300">
                  <span>
                    {t.simulator.questionProgress} {idx + 1} / {examQuestions.length} · {CHAPTER_BY_ID[q.chapterId].code} · {q.sourceExam}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlaggedIds((f) => ({ ...f, [q.id]: !f[q.id] }))}
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-sans font-bold transition ${
                      isFlag
                        ? 'border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                        : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    <Flag className="h-3 w-3" />
                    <span>{isFlag ? t.simulator.flaggedBtn : t.simulator.flagBtn}</span>
                  </button>
                </div>
                {(isAr ? q.stemAr : q.stemEn) && (
                  <MathText
                    text={(isAr ? q.stemAr : q.stemEn) ?? ''}
                    block
                    className="text-xs text-slate-600 dark:text-slate-300"
                  />
                )}
                {q.visual && <VisualRenderer visual={q.visual} />}
                <MathText
                  text={isAr ? q.promptAr : q.promptEn}
                  block
                  className="text-sm font-semibold text-slate-900 dark:text-white"
                />
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const picked = answers[q.id] === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: opt.id }))}
                        className={`flex items-start gap-2 rounded-xl border p-2.5 text-start text-xs transition ${
                          picked
                            ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600 dark:bg-indigo-950/50'
                            : 'border-slate-200 bg-slate-50/60 hover:border-indigo-400 dark:border-slate-700 dark:bg-slate-800/50'
                        }`}
                      >
                        <span
                          dir="ltr"
                          className="math-ltr font-mono font-extrabold text-indigo-700 dark:text-indigo-300"
                        >
                          {opt.id}
                        </span>
                        <MathText text={isAr ? opt.textAr : opt.textEn} />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {phase === 'review' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-300 bg-emerald-50/70 p-5 dark:border-emerald-900 dark:bg-emerald-950/30 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-emerald-950 dark:text-emerald-200">
                  {t.simulator.resultTitle}
                </h2>
                <div className="mt-1 text-2xl font-black text-emerald-800 dark:text-emerald-300 font-mono">
                  {examQuestions.filter((q) => answers[q.id] === q.correctOptionId).length} /{' '}
                  {examQuestions.length}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-indigo-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{t.simulator.resetBtn}</span>
              </button>
            </div>

            {/* Per-Chapter Breakdown */}
            {lastAttempt && (
              <div className="space-y-2 border-t border-emerald-200 pt-3 dark:border-emerald-900/60">
                <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200">
                  {t.simulator.breakdownTitle}
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    Object.entries(lastAttempt.byChapter) as [
                      ChapterId,
                      { correct: number; total: number },
                    ][]
                  ).map(([cid, stat]) => {
                    const ch = CHAPTER_BY_ID[cid];
                    const pct = Math.round((stat.correct / stat.total) * 100);
                    return (
                      <div
                        key={cid}
                        className="rounded-xl border border-emerald-200 bg-white p-2.5 text-xs dark:border-emerald-900 dark:bg-slate-900"
                      >
                        <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                          <span>{ch.code}</span>
                          <span dir="ltr" className="math-ltr font-mono">
                            {stat.correct}/{stat.total} ({pct}%)
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-[11px] text-slate-500 dark:text-slate-400">
                          {isAr ? ch.titleAr : ch.titleEn}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {examQuestions.map((q, idx) => {
            const picked = answers[q.id];
            const ok = picked === q.correctOptionId;
            return (
              <div
                key={q.id}
                className={`rounded-2xl border p-4 space-y-2 ${
                  ok
                    ? 'border-emerald-200 bg-white dark:border-emerald-900/50 dark:bg-slate-900'
                    : 'border-rose-300 bg-rose-50/40 dark:border-rose-900/60 dark:bg-rose-950/20'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5">
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                    <span>
                      Q{idx + 1} · {CHAPTER_BY_ID[q.chapterId].code} · {q.sourceExam}
                    </span>
                  </span>
                  <span className="font-mono">
                    {isAr ? 'إجابتك:' : 'Yours:'} {picked ?? '—'} | {isAr ? 'الصحيح:' : 'Key:'}{' '}
                    {q.correctOptionId}
                  </span>
                </div>
                <MathText
                  text={isAr ? q.promptAr : q.promptEn}
                  block
                  className="text-xs sm:text-sm font-medium"
                />
                <ol className="list-decimal list-inside space-y-1 text-xs text-slate-700 dark:text-slate-300">
                  {(isAr ? q.stepsAr : q.stepsEn).map((st, sIdx) => (
                    <li key={sIdx}>
                      <MathText text={st} />
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
