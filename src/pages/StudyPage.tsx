import React from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckSquare,
  ClipboardList,
  Compass,
  ExternalLink,
  HelpCircle,
  Lightbulb,
  ListChecks,
  PlayCircle,
  Puzzle,
  Sparkles,
  Square,
  StickyNote,
  Youtube,
  Zap,
} from 'lucide-react';
import type { BlockFilter, ChapterId } from '../types';
import { getText } from '../i18n';
import { ALSAUDI_PLAYLIST_URL, CHAPTERS, CHAPTER_BY_ID } from '../data/chapters';
import { TERM_BLOCKS, getChaptersForFilter } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { DisplayFormula, MathText } from '../components/MathText';
import { VisualRenderer } from '../components/or/VisualRenderer';
import { InteractiveWalkthrough } from '../components/or/InteractiveWalkthrough';

interface StudyPageProps {
  selectedChapter: ChapterId;
  onSelectChapter: (cid: ChapterId) => void;
  onPracticeChapter: (cid: ChapterId) => void;
}

export const StudyPage: React.FC<StudyPageProps> = ({
  selectedChapter,
  onSelectChapter,
  onPracticeChapter,
}) => {
  const { state, setActiveBlock, toggleChecklistItem, setChapterNote, setExplanationMode } =
    useProgressStore();
  const t = getText(state.settings.lang);
  const expMode = state.settings.explanationMode;

  const visibleChapterIds = getChaptersForFilter(state.settings.activeBlock);
  const activeChId = visibleChapterIds.includes(selectedChapter)
    ? selectedChapter
    : visibleChapterIds[0];
  const ch = CHAPTER_BY_ID[activeChId];
  const checkedIndices = state.chapterChecklist[ch.id] ?? [];

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
            <BookOpenCheck className="h-5 w-5 text-indigo-700 dark:text-indigo-400" />
            <span>{t.study.title}</span>
          </h1>
          <p className="text-xs text-slate-600 dark:text-slate-400">{t.study.subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs">
          {(['all', 'midterm1', 'midterm2', 'final'] as BlockFilter[]).map((blk) => (
            <button
              key={blk}
              type="button"
              onClick={() => {
                setActiveBlock(blk);
                const nextChs = getChaptersForFilter(blk);
                if (!nextChs.includes(activeChId)) onSelectChapter(nextChs[0]);
              }}
              dir={blk === 'all' ? 'rtl' : 'ltr'}
              className={`rounded-lg px-2.5 py-1.5 font-bold transition ${
                state.settings.activeBlock === blk
                  ? blk === 'final'
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-indigo-700 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {t.blocks[blk]}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Tabs (English titles for course terminology) */}
      <div className="flex flex-wrap gap-2">
        {CHAPTERS.filter((item) => visibleChapterIds.includes(item.id)).map((item) => {
          const isCurrent = item.id === ch.id;
          const blk = TERM_BLOCKS.find((b) => b.chapters.includes(item.id));
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectChapter(item.id)}
              dir="ltr"
              className={`math-ltr rounded-xl border px-3 py-2 text-left text-xs transition ${
                isCurrent
                  ? 'border-indigo-600 bg-indigo-700 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-1.5 font-extrabold">
                <span>{item.code}</span>
                {blk?.isPriority && <span>⭐</span>}
              </div>
              <div className="mt-0.5 max-w-[210px] truncate text-[11px] opacity-90">
                {item.titleEn}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 space-y-5">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div dir="ltr" className="math-ltr text-left text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400">
              {ch.code}
            </div>
            <h2 dir="ltr" className="math-ltr text-left text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              {ch.titleEn}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <MathText text={ch.summaryAr} />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setExplanationMode('scratch')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  expMode === 'scratch'
                    ? 'bg-indigo-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.study.modeScratch}</span>
              </button>
              <button
                type="button"
                onClick={() => setExplanationMode('summary')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  expMode === 'summary'
                    ? 'bg-indigo-700 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                <Zap className="h-3.5 w-3.5" />
                <span>{t.study.modeSummary}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => onPracticeChapter(ch.id)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-indigo-700 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-800"
            >
              <ClipboardList className="h-4 w-4" />
              <span>{t.study.practiceChapterBtn}</span>
            </button>
          </div>
        </div>

        {/* From-Scratch Foundation Mode */}
        {expMode === 'scratch' && (
          <div id="from-scratch-guide" className="space-y-4 rounded-2xl border border-indigo-200 bg-gradient-to-b from-indigo-50/60 to-white p-4 dark:border-indigo-900/60 dark:from-indigo-950/30 dark:to-slate-900 sm:p-5">
            {/* 1. Real-world Context */}
            <div className="space-y-1.5">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                <Compass className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span>{t.study.contextTitle}</span>
              </h3>
              <MathText
                text={ch.foundation.contextAr}
                block
                className="text-xs sm:text-sm text-slate-700 dark:text-slate-300"
              />
            </div>

            {/* 2. Problem Parts (Variables, Objective, Constraints) */}
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                <Puzzle className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <span>{t.study.partsTitle}</span>
              </h3>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ch.foundation.parts.map((part, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-slate-200/90 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900/90 space-y-1"
                  >
                    <div
                      dir="ltr"
                      className="math-ltr text-left text-xs font-extrabold text-indigo-800 dark:text-indigo-300"
                    >
                      <MathText text={part.termEn} />
                    </div>
                    <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <MathText text={part.meaningAr} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Why it works */}
            <div className="space-y-1.5 rounded-xl border border-amber-200/80 bg-amber-50/50 p-3.5 dark:border-amber-900/50 dark:bg-amber-950/20">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-amber-950 dark:text-amber-200">
                <HelpCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>{t.study.whyTitle}</span>
              </h3>
              <MathText
                text={ch.foundation.whyAr}
                block
                className="text-xs sm:text-sm text-amber-950/90 dark:text-amber-100/90"
              />
            </div>

            {/* 4. How to solve step by step */}
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-indigo-950 dark:text-indigo-200">
                <ListChecks className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span>{t.study.howTitle}</span>
              </h3>
              <ol className="space-y-1.5">
                {ch.foundation.howStepsAr.map((stepTxt, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-700 font-mono text-[11px] font-bold text-white">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <MathText text={stepTxt} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* Warning Banner (KaTeX-enabled) */}
        {ch.warningBannerAr && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <MathText text={ch.warningBannerAr} />
            </div>
          </div>
        )}

        {/* Exam Tip (KaTeX-enabled) */}
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>
            <MathText text={ch.ksuExamTipAr} />
          </div>
        </div>

        {/* Al-Saudi YouTube Video Lectures */}
        {ch.videos && ch.videos.length > 0 && (
          <div className="space-y-2.5 rounded-2xl border border-rose-200/70 bg-rose-50/30 p-3.5 dark:border-rose-900/50 dark:bg-rose-950/15">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-slate-900 dark:text-white">
                <Youtube className="h-4 w-4 text-rose-600" />
                <span>{t.study.videosTitle}</span>
              </h3>
              <a
                href={ALSAUDI_PLAYLIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:bg-slate-900 dark:text-rose-300"
              >
                <span>{t.study.videosPlaylistBtn}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ch.videos.map((v) => (
                <a
                  key={v.videoId}
                  href={`https://www.youtube.com/watch?v=${v.videoId}&list=PLiOsrzh6MHoMQzTcG4P2Pz76oIdntTYs9`}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="math-ltr flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs font-semibold text-slate-800 shadow-sm transition hover:border-rose-400 hover:bg-rose-50/40 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <PlayCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    <span className="truncate">{v.title}</span>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {v.isReview && (
                      <span
                        dir="rtl"
                        className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
                      >
                        {t.study.videosReviewBadge}
                      </span>
                    )}
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Key Formulas */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {t.study.formulasTitle}
          </h3>
          <div className="space-y-3">
            {ch.formulas.map((f, i) => (
              <div key={i} className="space-y-1">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  <MathText text={f.labelAr} />
                </div>
                <DisplayFormula tex={f.tex} />
                {f.noteAr && (
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    <MathText text={f.noteAr} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Concepts */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {t.study.conceptsTitle}
          </h3>
          {ch.concepts.map((sec, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm dark:border-slate-800 dark:bg-slate-800/40 space-y-1"
            >
              <div className="font-bold text-indigo-900 dark:text-indigo-300">
                <MathText text={sec.titleAr} />
              </div>
              <MathText text={sec.bodyAr} block className="text-slate-700 dark:text-slate-300" />
            </div>
          ))}
        </div>

        {/* Interactive Walkthrough (Step-by-Step vs All Steps) */}
        {(ch.walkthrough?.length || ch.workedVisual) && (
          <div className="space-y-2">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {t.study.workedExampleTitle}
            </h3>
            {ch.walkthrough && ch.walkthrough.length > 0 ? (
              <InteractiveWalkthrough steps={ch.walkthrough} resetKey={ch.id} />
            ) : (
              <VisualRenderer visual={ch.workedVisual} />
            )}
          </div>
        )}

        {/* Checklist */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {t.study.checklistTitle}
          </h3>
          <div className="space-y-1.5">
            {ch.checklistAr.map((item, idx) => {
              const checked = checkedIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleChecklistItem(ch.id, idx)}
                  className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 px-3 py-2 text-start text-xs transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
                >
                  {checked ? (
                    <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Square className="h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <span className={checked ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}>
                    <MathText text={item} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chapter Personal Note */}
        <div className="space-y-1.5 border-t border-slate-200 pt-4 dark:border-slate-800">
          <label className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <StickyNote className="h-4 w-4 text-amber-600" />
            <span>{t.study.chapterNoteLabel}</span>
          </label>
          <textarea
            dir="auto"
            rows={3}
            value={state.chapterNotes[ch.id] ?? ''}
            onChange={(e) => setChapterNote(ch.id, e.target.value)}
            placeholder={t.study.chapterNotePlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-slate-50 p-3 text-xs sm:text-sm outline-none focus:border-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>
    </div>
  );
};
