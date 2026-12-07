import React, { useEffect, useMemo, useState } from 'react';
import { Bookmark, ClipboardList, Flame, Search } from 'lucide-react';
import type { BlockFilter, ChapterId, McqQuestion } from '../types';
import { getText } from '../i18n';
import { CHAPTERS } from '../data/chapters';
import { getChaptersForFilter } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { QuestionCard } from '../components/QuestionCard';

interface PracticePageProps {
  questions: McqQuestion[];
  chapterFilter: ChapterId | 'all';
  onChangeChapterFilter: (c: ChapterId | 'all') => void;
  focusQuestionId?: string | null;
  onlyHighYieldInit?: boolean;
}

const PAGE_SIZE = 20;

export const PracticePage: React.FC<PracticePageProps> = ({
  questions,
  chapterFilter,
  onChangeChapterFilter,
  focusQuestionId,
  onlyHighYieldInit = false,
}) => {
  const { state, setActiveBlock } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const t = getText(state.settings.lang);

  const [onlyHighYield, setOnlyHighYield] = useState(onlyHighYieldInit);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    setOnlyHighYield(onlyHighYieldInit);
  }, [onlyHighYieldInit]);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [state.settings.activeBlock, chapterFilter, onlyHighYield, onlyBookmarked, searchQuery]);

  const blockChapters = getChaptersForFilter(state.settings.activeBlock);

  const filtered = useMemo(() => {
    const qLower = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (!blockChapters.includes(q.chapterId)) return false;
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (onlyHighYield && !q.isHighYield && q.repeatCount < 2) return false;
      if (onlyBookmarked && !state.questionProgress[q.id]?.bookmarked) return false;
      if (qLower) {
        const hay = `${q.sourceExam} ${q.promptAr} ${q.promptEn} ${q.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
  }, [
    questions,
    blockChapters,
    chapterFilter,
    onlyHighYield,
    onlyBookmarked,
    searchQuery,
    state.questionProgress,
  ]);

  useEffect(() => {
    if (focusQuestionId) {
      const idx = filtered.findIndex((q) => q.id === focusQuestionId);
      if (idx >= visibleLimit) setVisibleLimit(idx + 5);
      setTimeout(() => {
        document
          .getElementById(`q-${focusQuestionId}`)
          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }, [focusQuestionId, filtered, visibleLimit]);

  const displayed = filtered.slice(0, visibleLimit);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-lg font-extrabold text-slate-900 dark:text-white">
              <ClipboardList className="h-5 w-5 text-indigo-700 dark:text-indigo-400" />
              <span>{t.practice.title}</span>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-300">
                {filtered.length}
              </span>
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">{t.practice.subtitle}</p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-3 py-1.5 dark:border-slate-700 dark:bg-slate-800 sm:w-72">
            <Search className="h-3.5 w-3.5 text-slate-500" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.practice.searchPlaceholder}
              className="w-full bg-transparent text-xs outline-none dark:text-white"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {(['all', 'midterm1', 'midterm2', 'final'] as BlockFilter[]).map((blk) => (
            <button
              key={blk}
              type="button"
              onClick={() => {
                setActiveBlock(blk);
                onChangeChapterFilter('all');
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

          <select
            value={chapterFilter}
            onChange={(e) => onChangeChapterFilter(e.target.value as ChapterId | 'all')}
            aria-label={t.practice.filterChapter}
            className="rounded-lg border border-slate-300 bg-slate-50 px-2.5 py-1.5 font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="all">{t.practice.allChapters}</option>
            {CHAPTERS.filter((c) => blockChapters.includes(c.id)).map((c) => (
              <option key={c.id} value={c.id}>
                {c.code} — {isAr ? c.titleAr : c.titleEn}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyHighYield((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-bold transition ${
              onlyHighYield
                ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-200'
                : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>{t.practice.onlyHighYield}</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlyBookmarked((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-bold transition ${
              onlyBookmarked
                ? 'border-amber-400 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>{t.practice.onlyBookmarked}</span>
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700">
          {t.practice.emptyFilter}
        </div>
      ) : (
        <div className="space-y-4">
          {displayed.map((q, idx) => (
            <QuestionCard key={q.id} question={q} indexLabel={idx + 1} />
          ))}

          {visibleLimit < filtered.length && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setVisibleLimit((v) => v + PAGE_SIZE)}
                className="rounded-xl bg-indigo-700 px-5 py-2.5 text-xs font-extrabold text-white shadow hover:bg-indigo-800"
              >
                {t.practice.showMoreBtn} ({displayed.length}/{filtered.length})
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filtered.length)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {t.practice.showAllBtn} ({filtered.length})
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
