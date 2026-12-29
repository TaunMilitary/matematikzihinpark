import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Bot,
  Gamepad2,
  Home,
  User,
  X,
} from 'lucide-react';
import { MainTab, ZekiMode } from './models/types';
import { ZihinParkProvider, useZihinPark } from './viewmodels/useZihinParkStore';
import { OnboardingFlow } from './components/OnboardingFlow';
import { HomeView } from './components/HomeView';
import { SubjectsView } from './components/SubjectsView';
import { LessonPlayerView } from './components/LessonPlayerView';
import { ZekiTutorView } from './components/ZekiTutorView';
import { GamesHubView } from './components/GamesHubView';
import {
  ExamCenterView,
  MistakesJournalView,
  StudyPlanView,
} from './components/ExamAndMistakesView';
import { ProgressAnalyticsView } from './components/ProgressAnalyticsView';
import {
  ContentCmsView,
  ParentPanelView,
  ProfileView,
} from './components/ProfileParentCmsView';
import { OfflineBanner } from './components/SharedUI';

const NAV_ITEMS: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'ana_sayfa', label: 'Ana Sayfa', icon: Home },
  { id: 'dersler', label: 'Dersler', icon: BookOpen },
  { id: 'oyunlar', label: 'Oyunlar', icon: Gamepad2 },
  { id: 'gelisim', label: 'Gelişim', icon: BarChart3 },
  { id: 'profil', label: 'Profil', icon: User },
];

const ZihinParkShell: React.FC = () => {
  const {
    state,
    publishedTopics,
    activeTab,
    subView,
    selectedTopicId,
    toast,
    setActiveTab,
    openSubView,
    closeSubView,
    dismissToast,
  } = useZihinPark();

  const [zekiDraftPrompt, setZekiDraftPrompt] = useState('');
  const [zekiInitialMode, setZekiInitialMode] = useState<ZekiMode>('birlikte_cozme');

  if (!state.profile.onboardingCompleted) {
    return <OnboardingFlow />;
  }

  const openZekiWith = (prompt = '', mode: ZekiMode = 'birlikte_cozme') => {
    setZekiDraftPrompt(prompt);
    setZekiInitialMode(mode);
    openSubView('zeki_ai');
  };

  const renderMainContent = () => {
    if (subView === 'lesson_detail') {
      const topic =
        publishedTopics.find((t) => t.id === selectedTopicId) ?? publishedTopics[0];
      if (topic) {
        return (
          <LessonPlayerView
            topic={topic}
            onBack={closeSubView}
            onAskZekiWithContext={(prompt) => openZekiWith(prompt, 'birlikte_cozme')}
          />
        );
      }
    }

    if (subView === 'math_world') return <SubjectsView initialSection="matematik" />;
    if (subView === 'science_lab') return <SubjectsView initialSection="fen" />;
    if (subView === 'learning_map') return <SubjectsView initialSection="matematik" />;

    if (subView === 'zeki_ai') {
      return (
        <ZekiTutorView
          initialPrompt={zekiDraftPrompt}
          initialMode={zekiInitialMode}
          onBack={closeSubView}
        />
      );
    }

    if (subView === 'daily_mini_test') {
      return (
        <ExamCenterView
          initialMode="gunluk_mini"
          onBack={closeSubView}
          onAskZeki={(p) => openZekiWith(p, 'ipucu')}
        />
      );
    }

    if (subView === 'exam_center') {
      return (
        <ExamCenterView
          initialMode="menu"
          onBack={closeSubView}
          onAskZeki={(p) => openZekiWith(p, 'sinav_hazirlik')}
        />
      );
    }

    if (subView === 'lgs_skills') {
      return (
        <ExamCenterView
          initialMode="lgs_beceri"
          onBack={closeSubView}
          onAskZeki={(p) => openZekiWith(p, 'ipucu')}
        />
      );
    }

    if (subView === 'mistakes_journal' || subView === 'weak_topics') {
      return (
        <MistakesJournalView
          onBack={closeSubView}
          onOpenTopic={(id) => openSubView('lesson_detail', id)}
          onAskZeki={(p) => openZekiWith(p, 'yanlislarimi_acikla')}
        />
      );
    }

    if (subView === 'study_plan') {
      return (
        <StudyPlanView
          onBack={closeSubView}
          onLaunchAction={(view) => openSubView(view)}
        />
      );
    }

    if (subView === 'game_arena') {
      return (
        <GamesHubView
          initialMode="arena"
          onStartZekiQuiz={() => openZekiWith('Bana 7. sınıf Matematik ve Fen konularından kısa bir sözlü sınav yap!', 'sinav_hazirlik')}
        />
      );
    }

    if (subView === 'achievements') return <ProfileView />;
    if (subView === 'parent_panel') return <ParentPanelView onBack={closeSubView} />;
    if (subView === 'cms_panel') return <ContentCmsView onBack={closeSubView} />;

    switch (activeTab) {
      case 'ana_sayfa':
        return <HomeView />;
      case 'dersler':
        return <SubjectsView initialSection="matematik" />;
      case 'oyunlar':
        return (
          <GamesHubView
            initialMode="menu"
            onStartZekiQuiz={() =>
              openZekiWith(
                'Beni 7. sınıf Matematik ve Fen konularından kısa bir sınava tabi tutar mısın?',
                'sinav_hazirlik'
              )
            }
          />
        );
      case 'gelisim':
        return <ProgressAnalyticsView />;
      case 'profil':
        return <ProfileView />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <OfflineBanner />

      {/* 3-ZONE TOP BAR CONTRACT (Single row: Brand — 5 Nav Links — 1 Primary Action) */}
      <header className="sticky top-0 z-30 h-14 bg-surface/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveTab('ana_sayfa')}
            className="font-display text-lg font-extrabold tracking-tight text-[#0F1D3A] dark:text-white whitespace-nowrap shrink-0"
          >
            ZihinPark
          </button>

          <nav className="hidden md:flex items-center gap-6" aria-label="Ana Navigasyon">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id && !subView;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                    isActive
                      ? 'border-teal-600 text-[#0F1D3A] dark:text-teal-400 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => openZekiWith('', 'birlikte_cozme')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 min-h-[38px]"
          >
            <Bot className="w-4 h-4" />
            Zeki AI
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-6 pb-24 md:pb-10">
        {renderMainContent()}
      </main>

      {/* Toast Celebration Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 right-4 left-4 md:left-auto md:max-w-sm z-50 rounded-2xl bg-[#0F1D3A] text-white border border-teal-500/40 p-4 shadow-xl flex items-start justify-between gap-3"
        >
          <div className="space-y-0.5">
            <div className="font-display text-sm font-bold text-teal-300">{toast.title}</div>
            {toast.subtitle && (
              <div className="text-xs text-slate-200 leading-relaxed">{toast.subtitle}</div>
            )}
          </div>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Kapat"
            className="p-1 text-slate-400 hover:text-white shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION (5 Primary Tabs — Thumb Zone) */}
      <nav
        aria-label="Mobil Alt Menü"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-surface/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 h-16">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id && !subView;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors min-h-[48px] ${
                  isActive
                    ? 'text-teal-700 dark:text-teal-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] leading-tight whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

export default function App() {
  return (
    <ZihinParkProvider>
      <ZihinParkShell />
    </ZihinParkProvider>
  );
}
