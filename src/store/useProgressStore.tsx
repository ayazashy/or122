import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type {
  BlockFilter,
  ExamAttemptRecord,
  ExamBlockId,
  ExplanationMode,
  Lang,
  OptionLetter,
  QuestionStatus,
  ThemeMode,
  UserProfile,
  UserProgressState,
} from '../types';

const STORAGE_KEY = 'or122_study_state_v1';

export function createInitialProgressState(): UserProgressState {
  return {
    version: 1,
    profile: {
      name: '',
      onboarded: false,
    },
    settings: {
      lang: 'ar',
      theme: 'light',
      activeBlock: 'all',
      stepRevealMode: 'step',
      explanationMode: 'scratch',
    },
    questionProgress: {},
    chapterChecklist: {},
    chapterNotes: {},
    examHistory: [],
    studyPlan: {
      targetBlock: 'final',
      daysUntilExam: 7,
      completedTasks: [],
    },
  };
}

function loadState(): UserProgressState {
  const base = createInitialProgressState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    if (!parsed || parsed.version !== 1) return base;
    const rawProfile = parsed.profile as Partial<UserProfile> | undefined;
    return {
      ...base,
      ...parsed,
      profile: {
        name: typeof rawProfile?.name === 'string' ? rawProfile.name : base.profile.name,
        onboarded: Boolean(rawProfile?.onboarded),
      },
      settings: {
        ...base.settings,
        ...(parsed.settings ?? {}),
        lang: 'ar',
        stepRevealMode:
          parsed.settings?.stepRevealMode === 'all' ? 'all' : 'step',
        explanationMode:
          parsed.settings?.explanationMode === 'summary' ? 'summary' : 'scratch',
      },
      questionProgress: parsed.questionProgress ?? {},
      chapterChecklist: parsed.chapterChecklist ?? {},
      chapterNotes: parsed.chapterNotes ?? {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      studyPlan: {
        ...base.studyPlan,
        ...(parsed.studyPlan ?? {}),
        completedTasks: Array.isArray(parsed.studyPlan?.completedTasks)
          ? parsed.studyPlan.completedTasks
          : [],
      },
    };
  } catch {
    return base;
  }
}

const STATUS_RANK: Record<QuestionStatus, number> = {
  unseen: 0,
  wrong: 1,
  review: 2,
  mastered: 3,
};

function mergeStates(curr: UserProgressState, inc: UserProgressState): UserProgressState {
  const qp = { ...curr.questionProgress };
  for (const [qid, entry] of Object.entries(inc.questionProgress ?? {})) {
    const prev = qp[qid];
    if (!prev) {
      qp[qid] = entry;
    } else {
      qp[qid] = {
        status: STATUS_RANK[entry.status] >= STATUS_RANK[prev.status] ? entry.status : prev.status,
        selectedOptionId: entry.selectedOptionId ?? prev.selectedOptionId,
        attempts: Math.max(prev.attempts ?? 0, entry.attempts ?? 0),
        bookmarked: Boolean(prev.bookmarked || entry.bookmarked),
        note: entry.note?.trim() ? entry.note : prev.note,
        updatedAt: entry.updatedAt > prev.updatedAt ? entry.updatedAt : prev.updatedAt,
      };
    }
  }

  const cc: Record<string, number[]> = { ...curr.chapterChecklist };
  for (const [cid, arr] of Object.entries(inc.chapterChecklist ?? {})) {
    cc[cid] = Array.from(new Set([...(cc[cid] ?? []), ...arr])).sort((a, b) => a - b);
  }

  const cn: Record<string, string> = { ...curr.chapterNotes };
  for (const [cid, txt] of Object.entries(inc.chapterNotes ?? {})) {
    if (txt && txt.trim()) {
      cn[cid] = cn[cid] && cn[cid] !== txt ? `${cn[cid]}\n${txt}` : txt;
    }
  }

  const examMap = new Map<string, ExamAttemptRecord>();
  for (const ex of [...curr.examHistory, ...(inc.examHistory ?? [])]) {
    examMap.set(ex.id, ex);
  }

  return {
    ...curr,
    profile: curr.profile.name ? curr.profile : (inc.profile ?? curr.profile),
    questionProgress: qp,
    chapterChecklist: cc,
    chapterNotes: cn,
    examHistory: Array.from(examMap.values()).sort((a, b) => b.date.localeCompare(a.date)),
    studyPlan: {
      ...curr.studyPlan,
      completedTasks: Array.from(
        new Set([
          ...curr.studyPlan.completedTasks,
          ...(inc.studyPlan?.completedTasks ?? []),
        ]),
      ),
    },
  };
}

interface ProgressContextValue {
  state: UserProgressState;
  setLang: (lang: Lang) => void;
  setTheme: (theme: ThemeMode) => void;
  setActiveBlock: (block: BlockFilter) => void;
  setProfile: (profile: Partial<UserProfile>) => void;
  setStepRevealMode: (mode: 'step' | 'all') => void;
  setExplanationMode: (mode: ExplanationMode) => void;
  recordAnswer: (qid: string, selected: OptionLetter, isCorrect: boolean) => void;
  toggleBookmark: (qid: string) => void;
  setQuestionNote: (qid: string, note: string) => void;
  setChapterNote: (chapterId: string, note: string) => void;
  toggleChecklistItem: (chapterId: string, idx: number) => void;
  addExamAttempt: (attempt: ExamAttemptRecord) => void;
  setStudyPlanTarget: (block: ExamBlockId, days: number) => void;
  toggleStudyPlanTask: (taskId: string) => void;
  exportJson: () => string;
  importJson: (json: string, mode: 'merge' | 'replace') => boolean;
  exportSyncCode: () => string;
  importSyncCode: (code: string, mode: 'merge' | 'replace') => boolean;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(() => loadState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = 'ar';
    html.dir = 'rtl';
    html.classList.toggle('dark', state.settings.theme === 'dark');
  }, [state.settings.theme]);

  const setLang = useCallback((lang: Lang) => {
    setState((s) => ({ ...s, settings: { ...s.settings, lang } }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((s) => ({ ...s, settings: { ...s.settings, theme } }));
  }, []);

  const setActiveBlock = useCallback((activeBlock: BlockFilter) => {
    setState((s) => ({ ...s, settings: { ...s.settings, activeBlock } }));
  }, []);

  const setProfile = useCallback((profile: Partial<UserProfile>) => {
    setState((s) => ({
      ...s,
      profile: { ...s.profile, ...profile },
    }));
  }, []);

  const setStepRevealMode = useCallback((stepRevealMode: 'step' | 'all') => {
    setState((s) => ({
      ...s,
      settings: { ...s.settings, stepRevealMode },
    }));
  }, []);

  const setExplanationMode = useCallback((explanationMode: ExplanationMode) => {
    setState((s) => ({
      ...s,
      settings: { ...s.settings, explanationMode },
    }));
  }, []);

  const recordAnswer = useCallback(
    (qid: string, selected: OptionLetter, isCorrect: boolean) => {
      const now = new Date().toISOString();
      setState((s) => {
        const prev = s.questionProgress[qid];
        return {
          ...s,
          questionProgress: {
            ...s.questionProgress,
            [qid]: {
              status: isCorrect ? 'mastered' : 'wrong',
              selectedOptionId: selected,
              attempts: (prev?.attempts ?? 0) + 1,
              bookmarked: prev?.bookmarked ?? false,
              note: prev?.note,
              updatedAt: now,
            },
          },
        };
      });
    },
    [],
  );

  const toggleBookmark = useCallback((qid: string) => {
    const now = new Date().toISOString();
    setState((s) => {
      const prev = s.questionProgress[qid];
      return {
        ...s,
        questionProgress: {
          ...s.questionProgress,
          [qid]: {
            status: prev?.status ?? 'unseen',
            selectedOptionId: prev?.selectedOptionId,
            attempts: prev?.attempts ?? 0,
            bookmarked: !(prev?.bookmarked ?? false),
            note: prev?.note,
            updatedAt: now,
          },
        },
      };
    });
  }, []);

  const setQuestionNote = useCallback((qid: string, note: string) => {
    const now = new Date().toISOString();
    setState((s) => {
      const prev = s.questionProgress[qid];
      return {
        ...s,
        questionProgress: {
          ...s.questionProgress,
          [qid]: {
            status: prev?.status ?? 'unseen',
            selectedOptionId: prev?.selectedOptionId,
            attempts: prev?.attempts ?? 0,
            bookmarked: prev?.bookmarked ?? false,
            note,
            updatedAt: now,
          },
        },
      };
    });
  }, []);

  const setChapterNote = useCallback((chapterId: string, note: string) => {
    setState((s) => ({
      ...s,
      chapterNotes: { ...s.chapterNotes, [chapterId]: note },
    }));
  }, []);

  const toggleChecklistItem = useCallback((chapterId: string, idx: number) => {
    setState((s) => {
      const prev = s.chapterChecklist[chapterId] ?? [];
      const next = prev.includes(idx)
        ? prev.filter((x) => x !== idx)
        : [...prev, idx].sort((a, b) => a - b);
      return {
        ...s,
        chapterChecklist: { ...s.chapterChecklist, [chapterId]: next },
      };
    });
  }, []);

  const addExamAttempt = useCallback((attempt: ExamAttemptRecord) => {
    setState((s) => ({
      ...s,
      examHistory: [attempt, ...s.examHistory].slice(0, 30),
    }));
  }, []);

  const setStudyPlanTarget = useCallback((targetBlock: ExamBlockId, daysUntilExam: number) => {
    setState((s) => ({
      ...s,
      studyPlan: {
        ...s.studyPlan,
        targetBlock,
        daysUntilExam: Math.max(1, Math.min(30, daysUntilExam)),
      },
    }));
  }, []);

  const toggleStudyPlanTask = useCallback((taskId: string) => {
    setState((s) => {
      const prev = s.studyPlan.completedTasks;
      const next = prev.includes(taskId) ? prev.filter((t) => t !== taskId) : [...prev, taskId];
      return {
        ...s,
        studyPlan: { ...s.studyPlan, completedTasks: next },
      };
    });
  }, []);

  const exportJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importJson = useCallback((json: string, mode: 'merge' | 'replace') => {
    try {
      const parsed = JSON.parse(json) as UserProgressState;
      if (!parsed || parsed.version !== 1) return false;
      setState((curr) =>
        mode === 'replace' ? { ...createInitialProgressState(), ...parsed } : mergeStates(curr, parsed),
      );
      return true;
    } catch {
      return false;
    }
  }, []);

  const exportSyncCode = useCallback(() => {
    const json = JSON.stringify(state);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin);
  }, [state]);

  const importSyncCode = useCallback(
    (code: string, mode: 'merge' | 'replace') => {
      try {
        const bin = atob(code.trim());
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) {
          bytes[i] = bin.charCodeAt(i);
        }
        const json = new TextDecoder().decode(bytes);
        return importJson(json, mode);
      } catch {
        return false;
      }
    },
    [importJson],
  );

  const resetAll = useCallback(() => {
    setState(createInitialProgressState());
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        state,
        setLang,
        setTheme,
        setActiveBlock,
        setProfile,
        setStepRevealMode,
        setExplanationMode,
        recordAnswer,
        toggleBookmark,
        setQuestionNote,
        setChapterNote,
        toggleChecklistItem,
        addExamAttempt,
        setStudyPlanTarget,
        toggleStudyPlanTask,
        exportJson,
        importJson,
        exportSyncCode,
        importSyncCode,
        resetAll,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export function useProgressStore(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgressStore must be used inside ProgressProvider');
  return ctx;
}
