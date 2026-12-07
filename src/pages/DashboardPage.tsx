import React, { useMemo } from 'react';
import {
  AlertOctagon,
  Award,
  BookOpenCheck,
  CheckCircle2,
  ClipboardList,
  Flame,
  GraduationCap,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import type { ChapterId, ExamBlockId, McqQuestion } from '../types';
import { getText } from '../i18n';
import { CHAPTER_BY_ID } from '../data/chapters';
import { OUT_OF_SCOPE_TOPICS, TERM_BLOCKS } from '../data/termBlocks';
import { REPEAT_CLUSTERS } from '../data/questions';
import { useProgressStore } from '../store/useProgressStore';
import { CombinedNotesCard } from '../components/CombinedNotesCard';

interface DashboardPageProps {
  questions: McqQuestion[];
  onGoStudyBlock: (blockId: ExamBlockId, chapterId?: ChapterId) => void;
  onGoPracticeBlock: (
    blockId: ExamBlockId,
    questionId?: string,
    highYieldOnly?: boolean,
    chapterId?: ChapterId,
  ) => void;
  onGoSimulator: (blockId: ExamBlockId) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  questions,
  onGoStudyBlock,
  onGoPracticeBlock,
  onGoSimulator,
}) => {
  const { state } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const t = getText(state.settings.lang);

  const stats = useMemo(() => {
    const mastered = questions.filter(
      (q) => state.questionProgress[q.id]?.status === 'mastered',
    ).length;
    const repeated = questions.filter((q) => q.repeatCount >= 2).length;
    return {
      mastered,
      total: questions.length,
      repeated,
      exams: state.examHistory.length,
    };
  }, [questions, state.questionProgress, state.examHistory.length]);

  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 p-5 text-white shadow-md sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-300">
              <Layers className="h-3.5 w-3.5" />
              <span>{t.termBadge}</span>
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              {t.dashboard.heroTitle}
            </h1>
            <p className="text-xs sm:text-sm leading-relaxed text-indigo-100">
              {t.dashboard.heroDesc}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onGoSimulator('final')}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 shadow transition hover:bg-amber-400"
            >
              <GraduationCap className="h-4 w-4" />
              <span>{t.blocks.priorityFinalPill}</span>
            </button>
            <button
              type="button"
              onClick={() => onGoPracticeBlock('final', undefined, true)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-white/20"
            >
              <Flame className="h-4 w-4 text-amber-300" />
              <span>{isAr ? 'الأسئلة المتكررة للنهائي' : 'Repeated Final MCQs'}</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Tiles */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {[
            { icon: <CheckCircle2 className="h-4 w-4 text-emerald-300" />, val: `${stats.mastered}/${stats.total}`, label: t.dashboard.statsSolved },
            { icon: <ClipboardList className="h-4 w-4 text-sky-300" />, val: stats.total, label: t.dashboard.statsTotal },
            { icon: <Flame className="h-4 w-4 text-amber-300" />, val: stats.repeated, label: t.dashboard.statsRepeats },
            { icon: <Award className="h-4 w-4 text-indigo-200" />, val: stats.exams, label: t.dashboard.statsExams },
          ].map((tile, idx) => (
            <div key={idx} className="rounded-xl bg-white/10 px-3 py-2.5 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 text-lg font-extrabold">
                {tile.icon}
                <span dir="ltr" className="math-ltr font-mono">{tile.val}</span>
              </div>
              <div className="mt-0.5 text-[11px] text-indigo-100">{tile.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Non-Cumulative 3-Block Cards */}
      <section className="space-y-3">
        <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
          <Layers className="h-5 w-5 text-indigo-700 dark:text-indigo-400" />
          <span>{t.dashboard.blockSectionTitle}</span>
        </h2>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {TERM_BLOCKS.map((blk) => {
            const blkQuestions = questions.filter((q) => blk.chapters.includes(q.chapterId));
            const blkMastered = blkQuestions.filter(
              (q) => state.questionProgress[q.id]?.status === 'mastered',
            ).length;
            const pct = blkQuestions.length ? Math.round((blkMastered / blkQuestions.length) * 100) : 0;

            return (
              <div
                key={blk.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 shadow-sm transition ${
                  blk.isPriority
                    ? 'border-amber-400 bg-gradient-to-b from-amber-50/70 to-white ring-1 ring-amber-300/70 dark:border-amber-700 dark:from-amber-950/30 dark:to-slate-900'
                    : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          blk.isPriority
                            ? 'bg-amber-200 text-amber-950 dark:bg-amber-900/70 dark:text-amber-200'
                            : 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-300'
                        }`}
                      >
                        {blk.isPriority ? t.blocks.priorityFinalPill : t.blocks.nonCumulativePill}
                      </span>
                      <h3 className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-white">
                        {isAr ? blk.titleAr : blk.titleEn}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {isAr ? blk.examFormatAr : blk.examFormatEn}
                      </p>
                    </div>
                    <span dir="ltr" className="math-ltr rounded-lg bg-slate-100 px-2 py-1 font-mono text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {blkMastered}/{blkQuestions.length}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {blk.chapters.map((cid) => {
                      const ch = CHAPTER_BY_ID[cid];
                      const chCount = questions.filter((q) => q.chapterId === cid).length;
                      return (
                        <li key={cid}>
                          <button
                            type="button"
                            onClick={() => onGoStudyBlock(blk.id, cid)}
                            className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-start text-xs font-semibold text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200"
                          >
                            <span className="truncate">
                              <strong className="text-indigo-700 dark:text-indigo-300">{ch.code}:</strong>{' '}
                              {isAr ? ch.titleAr : ch.titleEn}
                            </span>
                            <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-slate-500">
                              <span>{chCount}</span>
                              <BookOpenCheck className="h-3.5 w-3.5 text-slate-400" />
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="space-y-1">
                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all ${
                          blk.isPriority ? 'bg-amber-500' : 'bg-indigo-600'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-1.5 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => onGoStudyBlock(blk.id, blk.chapters[0])}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-2 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {t.dashboard.studyBlockBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoPracticeBlock(blk.id)}
                    className="rounded-lg bg-indigo-700 px-2 py-2 text-white hover:bg-indigo-800"
                  >
                    {t.dashboard.practiceBlockBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => onGoSimulator(blk.id)}
                    className={`rounded-lg px-2 py-2 ${
                      blk.isPriority
                        ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                        : 'border border-indigo-200 bg-indigo-50 text-indigo-800 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-200'
                    }`}
                  >
                    {t.dashboard.simulateBlockBtn}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Final 40-MCQ Strategy + Term 481 Scope Exclusion Gate */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-amber-300 bg-amber-50/50 p-4 shadow-sm dark:border-amber-900/60 dark:bg-amber-950/20 sm:p-5 space-y-2.5">
          <h2 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-amber-950 dark:text-amber-200">
            <Flame className="h-5 w-5 shrink-0 text-amber-600" />
            <span>{t.dashboard.finalIntelligenceTitle}</span>
          </h2>
          <p className="text-xs leading-relaxed text-amber-950/90 dark:text-amber-100/90">
            {t.dashboard.finalIntelligenceDesc}
          </p>
          <div className="grid grid-cols-2 gap-2 pt-1 text-center text-xs sm:grid-cols-4">
            {[
              { ch: 'Ch. 5', cid: 'ch5' as ChapterId, nameAr: 'نموذج النقل', nameEn: 'Transportation', share: '10 / 40' },
              { ch: 'Ch. 6', cid: 'ch6' as ChapterId, nameAr: 'التخصيص الهنغاري', nameEn: 'Assignment', share: '10 / 40' },
              { ch: 'Ch. 7', cid: 'ch7' as ChapterId, nameAr: 'غير الخطية 1D', nameEn: 'Nonlinear 1D', share: '8 / 40' },
              { ch: 'Ch. 8', cid: 'ch8' as ChapterId, nameAr: 'نظرية القرار', nameEn: 'Decision Theory', share: '12 / 40' },
            ].map((b) => (
              <div key={b.ch} className="rounded-xl border border-amber-200 bg-white p-2 dark:border-amber-900/50 dark:bg-slate-900">
                <div dir="ltr" className="math-ltr font-mono text-sm font-extrabold text-amber-700 dark:text-amber-400">
                  {b.share}
                </div>
                <div className="font-bold text-slate-900 dark:text-white">{b.ch}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? b.nameAr : b.nameEn}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 shadow-sm dark:border-rose-900/60 dark:bg-rose-950/20 sm:p-5 space-y-2.5">
          <h2 className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-rose-950 dark:text-rose-200">
            <ShieldAlert className="h-5 w-5 shrink-0 text-rose-600" />
            <span>{t.dashboard.scopeAlertTitle}</span>
          </h2>
          <p className="text-xs leading-relaxed text-rose-950/90 dark:text-rose-100/90">
            {t.dashboard.scopeAlertDesc}
          </p>
          <ul className="space-y-1 text-xs text-rose-900 dark:text-rose-200">
            {(isAr ? OUT_OF_SCOPE_TOPICS.ar : OUT_OF_SCOPE_TOPICS.en).map((item, idx) => (
              <li key={idx} className="flex items-start gap-1.5">
                <AlertOctagon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* High-Repeat Final Clusters Priority Matrix */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 space-y-3">
        <div>
          <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-900 dark:text-white">
            <Flame className="h-5 w-5 shrink-0 text-rose-600" />
            <span>{t.dashboard.repeatTableTitle}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.dashboard.repeatTableSub}</p>
        </div>

        <div className="w-full overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full min-w-[540px] border-collapse text-start text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                <th className="px-3 py-2.5 text-start font-bold">{t.dashboard.repeatColProblem}</th>
                <th className="px-3 py-2.5 text-center font-bold">{t.dashboard.repeatColChapter}</th>
                <th className="px-3 py-2.5 text-start font-bold">{t.dashboard.repeatColExams}</th>
                <th className="px-3 py-2.5 text-center font-bold">{t.dashboard.repeatColCount}</th>
                <th className="px-3 py-2.5 text-center font-bold"></th>
              </tr>
            </thead>
            <tbody>
              {REPEAT_CLUSTERS.map((cl) => (
                <tr key={cl.id} className="border-t border-slate-200 dark:border-slate-800">
                  <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    {isAr ? cl.titleAr : cl.titleEn}
                  </td>
                  <td className="px-3 py-2.5 text-center font-mono font-bold text-indigo-700 dark:text-indigo-300">
                    {CHAPTER_BY_ID[cl.chapterId].code}
                  </td>
                  <td dir="ltr" className="math-ltr px-3 py-2.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                    {cl.exams}
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <span className="rounded-full bg-rose-100 px-2 py-0.5 font-mono font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
                      {cl.repeats}×
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-center">
                    <button
                      type="button"
                      onClick={() => onGoPracticeBlock('final', undefined, false, cl.chapterId)}
                      className="rounded-lg bg-indigo-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-indigo-800"
                    >
                      {t.dashboard.repeatPracticeBtn}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Combined User Notes on Dashboard */}
      <CombinedNotesCard
        questions={questions}
        onJumpToChapter={(cid) =>
          onGoStudyBlock(
            cid === 'ch1' || cid === 'ch2'
              ? 'midterm1'
              : cid === 'ch3' || cid === 'ch4'
                ? 'midterm2'
                : 'final',
            cid,
          )
        }
        onJumpToQuestion={(cid, qid) => {
          const blk =
            cid === 'ch1' || cid === 'ch2'
              ? 'midterm1'
              : cid === 'ch3' || cid === 'ch4'
                ? 'midterm2'
                : 'final';
          onGoPracticeBlock(blk, qid);
        }}
      />
    </div>
  );
};
