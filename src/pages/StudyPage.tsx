import React from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckSquare,
  ClipboardList,
  Lightbulb,
  Square,
  StickyNote,
} from 'lucide-react';
import type { BlockFilter, ChapterId } from '../types';
import { getText } from '../i18n';
import { CHAPTERS, CHAPTER_BY_ID } from '../data/chapters';
import { TERM_BLOCKS, getChaptersForFilter } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { DisplayFormula, MathText } from '../components/MathText';
import { VisualRenderer } from '../components/or/VisualRenderer';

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
  const { state, setActiveBlock, toggleChecklistItem, setChapterNote } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const t = getText(state.settings.lang);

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

      {/* Chapter Tabs */}
      <div className="flex flex-wrap gap-2">
        {CHAPTERS.filter((item) => visibleChapterIds.includes(item.id)).map((item) => {
          const isCurrent = item.id === ch.id;
          const blk = TERM_BLOCKS.find((b) => b.chapters.includes(item.id));
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectChapter(item.id)}
              className={`rounded-xl border px-3 py-2 text-start text-xs transition ${
                isCurrent
                  ? 'border-indigo-600 bg-indigo-700 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <div className="flex items-center gap-1.5 font-extrabold">
                <span>{item.code}</span>
                {blk?.isPriority && <span>⭐</span>}
              </div>
              <div className="mt-0.5 max-w-[190px] truncate text-[11px] opacity-90">
                {isAr ? item.titleAr : item.titleEn}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Chapter Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-5 space-y-5">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="text-xs font-mono font-bold text-indigo-700 dark:text-indigo-400">
              {ch.code}
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              {isAr ? ch.titleAr : ch.titleEn}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {isAr ? ch.summaryAr : ch.summaryEn}
            </p>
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

        {/* Warning Banner (e.g., Ch.5 δ_ij vs Δ_ij sign convention!) */}
        {(ch.warningBannerAr || ch.warningBannerEn) && (
          <div className="flex items-start gap-2.5 rounded-xl border border-rose-300 bg-rose-50 p-3.5 text-xs leading-relaxed text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-100">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>{isAr ? ch.warningBannerAr : ch.warningBannerEn}</div>
          </div>
        )}

        {/* KSU Exam Tip */}
        <div className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <div>{isAr ? ch.ksuExamTipAr : ch.ksuExamTipEn}</div>
        </div>

        {/* Key Formulas */}
        <div className="space-y-2.5">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {t.study.formulasTitle}
          </h3>
          <div className="space-y-3">
            {ch.formulas.map((f, i) => (
              <div key={i} className="space-y-1">
                <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  {isAr ? f.labelAr : f.labelEn}
                </div>
                <DisplayFormula tex={f.tex} />
                {(f.noteAr || f.noteEn) && (
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    <MathText text={(isAr ? f.noteAr : f.noteEn) ?? ''} />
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
                {isAr ? sec.titleAr : sec.titleEn}
              </div>
              <MathText text={isAr ? sec.bodyAr : sec.bodyEn} block className="text-slate-700 dark:text-slate-300" />
            </div>
          ))}
        </div>

        {/* Canonical Worked Table/Tableau Visual */}
        {ch.workedVisual && (
          <div className="space-y-1.5">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
              {t.study.workedExampleTitle}
            </h3>
            <VisualRenderer visual={ch.workedVisual} />
          </div>
        )}

        {/* Checklist */}
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {t.study.checklistTitle}
          </h3>
          <div className="space-y-1.5">
            {(isAr ? ch.checklistAr : ch.checklistEn).map((item, idx) => {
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
                    {item}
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
