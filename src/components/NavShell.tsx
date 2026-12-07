import React from 'react';
import {
  BookOpenCheck,
  CalendarCheck2,
  ClipboardList,
  GraduationCap,
  Layers,
  LayoutDashboard,
  X,
} from 'lucide-react';
import type { ActiveTab } from '../types';
import { getText } from '../i18n';
import { useProgressStore } from '../store/useProgressStore';
import { TERM_BLOCKS } from '../data/termBlocks';
import { CHAPTERS } from '../data/chapters';

interface NavShellProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  mobileSidebarOpen: boolean;
  onCloseMobileSidebar: () => void;
  children: React.ReactNode;
}

export const NavShell: React.FC<NavShellProps> = ({
  activeTab,
  onSelectTab,
  mobileSidebarOpen,
  onCloseMobileSidebar,
  children,
}) => {
  const { state, setActiveBlock } = useProgressStore();
  const t = getText(state.settings.lang);

  const items: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="h-5 w-5" /> },
    { id: 'study', label: t.nav.study, icon: <BookOpenCheck className="h-5 w-5" /> },
    { id: 'practice', label: t.nav.practice, icon: <ClipboardList className="h-5 w-5" /> },
    { id: 'simulator', label: t.nav.simulator, icon: <GraduationCap className="h-5 w-5" /> },
    { id: 'plan', label: t.nav.plan, icon: <CalendarCheck2 className="h-5 w-5" /> },
  ];

  const renderNavButtons = (closeAfter = false) => (
    <div className="space-y-1.5">
      {items.map((item) => {
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onSelectTab(item.id);
              if (closeAfter) onCloseMobileSidebar();
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
              active
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {item.icon}
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}

      {/* Quick Exam Filter inside Sidebar */}
      <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-800">
        <div className="mb-2 flex items-center gap-1.5 px-2 text-[11px] font-bold tracking-wide text-slate-500 dark:text-slate-400">
          <Layers className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
          <span>{t.termBadge}</span>
        </div>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => {
              setActiveBlock('all');
              if (closeAfter) onCloseMobileSidebar();
            }}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              state.settings.activeBlock === 'all'
                ? 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
            }`}
          >
            <span>{t.blocks.all}</span>
            <span dir="ltr" className="math-ltr font-mono text-[11px]">{CHAPTERS.length} Ch</span>
          </button>
          {TERM_BLOCKS.map((blk) => {
            const selected = state.settings.activeBlock === blk.id;
            return (
              <button
                key={blk.id}
                type="button"
                onClick={() => {
                  setActiveBlock(blk.id);
                  if (closeAfter) onCloseMobileSidebar();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  selected
                    ? blk.isPriority
                      ? 'bg-amber-100 text-amber-950 dark:bg-amber-950/70 dark:text-amber-200'
                      : 'bg-indigo-50 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-200'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                }`}
              >
                <span className="truncate">
                  <span dir="ltr" className="math-ltr">{blk.titleEn}</span>
                  {blk.isPriority ? ' ⭐' : ''}
                </span>
                <span dir="ltr" className="math-ltr shrink-0 font-mono text-[10px] opacity-80">
                  {blk.chapters.length} Ch
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex max-w-7xl flex-col md:flex-row md:gap-5 md:px-5 md:py-5">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 md:block">
        <nav className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          {renderNavButtons(false)}
        </nav>
      </aside>

      {/* Mobile Slide-Out Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm"
            onClick={onCloseMobileSidebar}
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[84vw] flex-col overflow-y-auto border-e border-slate-200 bg-white p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-700 font-mono text-xs font-extrabold text-white">
                  OR
                </span>
                <div>
                  <div dir="ltr" className="math-ltr text-sm font-bold text-indigo-900 dark:text-indigo-300">
                    {t.appName}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{t.appSub}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={onCloseMobileSidebar}
                aria-label="Close"
                className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav>{renderNavButtons(true)}</nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="min-w-0 flex-1 px-3 py-4 pb-6 md:px-0 md:py-0 md:pb-8">{children}</main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 inset-x-0 z-30 grid grid-cols-5 border-t border-slate-200 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 md:hidden">
        {items.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold transition ${
                active ? 'text-indigo-700 dark:text-indigo-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {item.icon}
              <span className="max-w-full truncate px-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
