import React from 'react';
import { Menu, Moon, Search, Sun, Upload, User } from 'lucide-react';
import { getText } from '../i18n';
import { useProgressStore } from '../store/useProgressStore';

interface TopBarProps {
  onOpenSidebar: () => void;
  onOpenSearch: () => void;
  onOpenBackup: () => void;
  onOpenProfile: () => void;
  onGoDashboard: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenSidebar,
  onOpenSearch,
  onOpenBackup,
  onOpenProfile,
  onGoDashboard,
}) => {
  const { state, setTheme } = useProgressStore();
  const t = getText(state.settings.lang);
  const displayName = state.profile.name.trim();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-2.5">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Menu"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 md:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onGoDashboard}
            className="flex shrink-0 items-center gap-2 text-start transition hover:opacity-85"
          >
            <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-700 font-mono text-xs sm:text-sm font-extrabold text-white shadow-sm">
              OR
            </span>
            <div className="leading-tight">
              <div
                dir="ltr"
                className="math-ltr whitespace-nowrap text-sm sm:text-base font-bold tracking-tight text-indigo-900 dark:text-indigo-300"
              >
                {t.appName}
              </div>
              <div className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                {t.appSub}
              </div>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenSearch}
          aria-label={t.topbar.searchBtn}
          className="flex min-w-0 flex-1 max-w-md items-center justify-center sm:justify-start gap-2 rounded-xl border border-slate-200 bg-slate-50 px-2 sm:px-3 py-1.5 text-sm text-slate-500 transition hover:border-indigo-500 hover:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-800/80"
        >
          <Search className="h-4 w-4 shrink-0 text-indigo-700 dark:text-indigo-400" />
          <span className="hidden truncate sm:inline">{t.topbar.searchBtn}</span>
          <span
            dir="ltr"
            className="ms-auto hidden rounded bg-slate-200 px-1.5 py-0.5 text-[11px] font-mono text-slate-600 dark:bg-slate-700 dark:text-slate-300 md:inline"
          >
            Ctrl+K
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={onOpenProfile}
            title={t.topbar.profile}
            className="flex max-w-[120px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 sm:px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <User className="h-3.5 w-3.5 shrink-0 text-indigo-700 dark:text-indigo-400" />
            <span className="truncate">{displayName || t.topbar.profile}</span>
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            title={t.topbar.backup}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1.5 sm:px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <Upload className="h-4 w-4 text-indigo-700 dark:text-indigo-400" />
            <span className="hidden lg:inline">{t.topbar.backup}</span>
          </button>

          <button
            type="button"
            onClick={() => setTheme(state.settings.theme === 'dark' ? 'light' : 'dark')}
            title={state.settings.theme === 'dark' ? t.topbar.lightMode : t.topbar.darkMode}
            aria-label={t.topbar.darkMode}
            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-amber-300 dark:hover:bg-slate-700"
          >
            {state.settings.theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
