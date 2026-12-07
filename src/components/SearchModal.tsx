import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpenCheck, ClipboardList, Search, X } from 'lucide-react';
import type { ChapterId, McqQuestion } from '../types';
import { getText } from '../i18n';
import { CHAPTERS } from '../data/chapters';
import { getBlockForChapter } from '../data/termBlocks';
import { useProgressStore } from '../store/useProgressStore';
import { MathText } from './MathText';

interface SearchModalProps {
  open: boolean;
  questions: McqQuestion[];
  onClose: () => void;
  onSelectChapter: (chapterId: ChapterId) => void;
  onSelectQuestion: (chapterId: ChapterId, questionId: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  questions,
  onClose,
  onSelectChapter,
  onSelectQuestion,
}) => {
  const { state } = useProgressStore();
  const isAr = state.settings.lang === 'ar';
  const t = getText(state.settings.lang);

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const chMatches = CHAPTERS.filter((ch) => {
      if (!q) return true;
      const hay = [
        ch.code,
        ch.titleAr,
        ch.titleEn,
        ch.summaryAr,
        ch.summaryEn,
        ...ch.formulas.map((f) => `${f.labelAr} ${f.labelEn} ${f.tex}`),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    const qMatches = questions
      .filter((item) => {
        if (!q) return true;
        const hay = [
          item.sourceExam,
          item.promptAr,
          item.promptEn,
          ...item.tags,
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 12);

    return { chMatches, qMatches };
  }, [query, questions]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-3 pt-12 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            className="w-full bg-transparent text-sm text-slate-900 outline-none dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-3">
          {results.chMatches.length === 0 && results.qMatches.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">{t.search.noResults}</div>
          ) : (
            <>
              {results.chMatches.length > 0 && (
                <div className="space-y-1.5">
                  {results.chMatches.map((ch) => {
                    const blk = getBlockForChapter(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => {
                          onSelectChapter(ch.id);
                          onClose();
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-start transition hover:border-indigo-400 hover:bg-indigo-50/60 dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <BookOpenCheck className="h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                          <span className="truncate text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                            {ch.code}: {isAr ? ch.titleAr : ch.titleEn}
                          </span>
                        </div>
                        <span className="shrink-0 rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                          {isAr ? blk.titleAr : blk.titleEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {results.qMatches.length > 0 && (
                <div className="space-y-1.5 border-t border-slate-200 pt-2 dark:border-slate-800">
                  {results.qMatches.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectQuestion(item.chapterId, item.id);
                        onClose();
                      }}
                      className="flex w-full items-start gap-2.5 rounded-xl border border-slate-200/80 px-3 py-2 text-start transition hover:border-indigo-400 hover:bg-indigo-50/50 dark:border-slate-800"
                    >
                      <ClipboardList className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                      <div className="min-w-0 flex-1">
                        <div className="mb-0.5 flex items-center gap-1.5 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-300">
                          <span>{item.chapterId.toUpperCase()}</span>
                          <span>·</span>
                          <span>{item.sourceExam}</span>
                        </div>
                        <div className="line-clamp-2 text-xs text-slate-700 dark:text-slate-300">
                          <MathText text={isAr ? item.promptAr : item.promptEn} />
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
