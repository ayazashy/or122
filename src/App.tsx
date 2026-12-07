import { useEffect, useState } from 'react';
import type { ActiveTab, ChapterId, ExamBlockId } from './types';
import { ALL_QUESTIONS } from './data/questions';
import { useProgressStore } from './store/useProgressStore';
import { trackEvent } from './utils/analytics';
import { TopBar } from './components/TopBar';
import { NavShell } from './components/NavShell';
import { Footer } from './components/Footer';
import { BackupModal } from './components/BackupModal';
import { OnboardingModal } from './components/OnboardingModal';
import { SearchModal } from './components/SearchModal';
import { DashboardPage } from './pages/DashboardPage';
import { StudyPage } from './pages/StudyPage';
import { PracticePage } from './pages/PracticePage';
import { FinalSimulatorPage } from './pages/FinalSimulatorPage';
import { PlanPage } from './pages/PlanPage';

export default function App() {
  const { state, setActiveBlock } = useProgressStore();

  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [selectedChapter, setSelectedChapter] = useState<ChapterId>('ch5');
  const [practiceChapter, setPracticeChapter] = useState<ChapterId | 'all'>('all');
  const [focusQuestionId, setFocusQuestionId] = useState<string | null>(null);
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [simMode, setSimMode] = useState<'final40' | 'finalHighYield' | 'midterm1' | 'midterm2'>(
    'final40',
  );

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);
  const [onboardingOpen, setOnboardingOpen] = useState(!state.profile.onboarded);

  useEffect(() => {
    trackEvent('page_view', { tab: activeTab, course: 'or122' });
  }, [activeTab]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setBackupOpen(false);
        setMobileSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleGoStudyBlock = (blockId: ExamBlockId, chapterId?: ChapterId) => {
    setActiveBlock(blockId);
    if (chapterId) setSelectedChapter(chapterId);
    setActiveTab('study');
    trackEvent('navigate_study_block', { blockId, chapterId });
  };

  const handleGoPracticeBlock = (
    blockId: ExamBlockId,
    questionId?: string,
    onlyHighYield = false,
    chapterId?: ChapterId,
  ) => {
    setActiveBlock(blockId);
    setPracticeChapter(chapterId ?? 'all');
    setFocusQuestionId(questionId ?? null);
    setHighYieldOnly(onlyHighYield);
    setActiveTab('practice');
    trackEvent('navigate_practice_block', { blockId, onlyHighYield, chapterId });
  };

  const handleGoSimulator = (blockId: ExamBlockId) => {
    setSimMode(
      blockId === 'midterm1' ? 'midterm1' : blockId === 'midterm2' ? 'midterm2' : 'final40',
    );
    setActiveTab('simulator');
    trackEvent('navigate_simulator', { blockId });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <TopBar
        onOpenSidebar={() => setMobileSidebarOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBackup={() => setBackupOpen(true)}
        onOpenProfile={() => setOnboardingOpen(true)}
        onGoDashboard={() => setActiveTab('dashboard')}
      />

      <div className="flex-1">
        <NavShell
          activeTab={activeTab}
          onSelectTab={(tab) => {
            setActiveTab(tab);
            trackEvent('tab_selected', { tab });
          }}
          mobileSidebarOpen={mobileSidebarOpen}
          onCloseMobileSidebar={() => setMobileSidebarOpen(false)}
        >
          {activeTab === 'dashboard' && (
            <DashboardPage
              questions={ALL_QUESTIONS}
              onGoStudyBlock={handleGoStudyBlock}
              onGoPracticeBlock={handleGoPracticeBlock}
              onGoSimulator={handleGoSimulator}
              onOpenProfile={() => setOnboardingOpen(true)}
            />
          )}

          {activeTab === 'study' && (
            <StudyPage
              selectedChapter={selectedChapter}
              onSelectChapter={setSelectedChapter}
              onPracticeChapter={(cid) => {
                setPracticeChapter(cid);
                setFocusQuestionId(null);
                setHighYieldOnly(false);
                setActiveTab('practice');
              }}
            />
          )}

          {activeTab === 'practice' && (
            <PracticePage
              questions={ALL_QUESTIONS}
              chapterFilter={practiceChapter}
              onChangeChapterFilter={setPracticeChapter}
              focusQuestionId={focusQuestionId}
              onlyHighYieldInit={highYieldOnly}
            />
          )}

          {activeTab === 'simulator' && (
            <FinalSimulatorPage questions={ALL_QUESTIONS} initialMode={simMode} />
          )}

          {activeTab === 'plan' && <PlanPage />}
        </NavShell>
      </div>

      <Footer
        onStartPractice={() => {
          setActiveBlock('final');
          setPracticeChapter('all');
          setActiveTab('practice');
        }}
      />

      <SearchModal
        open={searchOpen}
        questions={ALL_QUESTIONS}
        onClose={() => setSearchOpen(false)}
        onSelectChapter={(cid) => {
          setSelectedChapter(cid);
          setActiveBlock('all');
          setActiveTab('study');
        }}
        onSelectQuestion={(cid, qid) => {
          setPracticeChapter(cid);
          setFocusQuestionId(qid);
          setActiveBlock('all');
          setActiveTab('practice');
        }}
      />

      <BackupModal open={backupOpen} onClose={() => setBackupOpen(false)} />

      <OnboardingModal open={onboardingOpen} onClose={() => setOnboardingOpen(false)} />
    </div>
  );
}
