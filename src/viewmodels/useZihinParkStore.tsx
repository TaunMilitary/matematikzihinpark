import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  AppPersistedState,
  ContentStatus,
  ExamResult,
  EyeTheme,
  GradeLevel,
  MainTab,
  ParentSettings,
  QuestionItem,
  SubView,
  TopicUnit,
  ZekiMessage,
} from '../models/types';
import { EYE_THEMES, getEyeThemeMeta } from '../data/eyeThemes';
import { INITIAL_CURRICULUM } from '../data/curriculum';
import { INITIAL_QUESTIONS } from '../data/questionBank';
import { AVATAR_CATALOG, BADGES } from '../data/gamificationAndGames';
import {
  createInitialStudentState,
  getTodayKey,
  hashPinSecure,
  loadState,
  saveState,
} from '../services/storageService';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { apiUrl } from '../utils/apiUrl';

const REVIEW_INTERVAL_DAYS = [0, 1, 3, 7, 14];

export interface ToastNotice {
  id: string;
  title: string;
  subtitle?: string;
  tone: 'success' | 'info' | 'warning';
}

interface ZihinParkContextValue {
  state: AppPersistedState;
  allTopics: TopicUnit[];
  allQuestions: QuestionItem[];
  publishedTopics: TopicUnit[];
  publishedQuestions: QuestionItem[];
  isOnline: boolean;
  aiConfigured: boolean | null;
  activeTab: MainTab;
  subView: SubView;
  selectedTopicId: string | null;
  toast: ToastNotice | null;
  setActiveTab: (tab: MainTab) => void;
  openSubView: (view: SubView, topicId?: string) => void;
  closeSubView: () => void;
  dismissToast: () => void;
  showToast: (title: string, subtitle?: string, tone?: 'success' | 'info' | 'warning') => void;
  setTheme: (theme: EyeTheme) => void;
  toggleTheme: () => void;
  toggleEyeRestReminder: () => void;
  switchDataMode: (mode: 'student' | 'demo') => void;
  completeOnboarding: (params: {
    nickname: string;
    grade: GradeLevel;
    avatarId: string;
    dailyGoalMinutes: number;
    mathDiagPercent: number;
    fenDiagPercent: number;
  }) => void;
  recordQuestionAttempt: (params: {
    question: QuestionItem;
    userAnswer: string;
    isCorrect: boolean;
    secondsSpent?: number;
    isMistakeRetry?: boolean;
  }) => void;
  completeLessonStage: (topicId: string, stageNumber: number, totalStages: number) => void;
  completeVirtualExperiment: (simId: string, title: string) => void;
  resolveMistake: (mistakeId: string) => void;
  saveExamResult: (result: ExamResult) => void;
  claimMissionReward: (missionId: string, scope: 'daily' | 'weekly') => void;
  purchaseOrEquipAvatar: (itemId: string) => boolean;
  addZekiMessage: (msg: ZekiMessage) => void;
  clearZekiHistory: () => void;
  updateParentSettings: (patch: Partial<ParentSettings>) => void;
  setParentPin: (pin: string) => Promise<void>;
  verifyParentPin: (pin: string) => Promise<boolean>;
  addCustomQuestion: (question: QuestionItem) => void;
  updateQuestionStatus: (questionId: string, status: ContentStatus) => void;
  addCustomTopic: (topic: TopicUnit) => void;
  updateTopicStatus: (topicId: string, status: ContentStatus) => void;
  logStudyMinutes: (minutes: number) => void;
  resetStudentProgress: () => void;
  exportBackupJson: () => string;
  importBackupJson: (jsonStr: string) => boolean;
  weakTopics: TopicUnit[];
  dueReviewTopics: TopicUnit[];
  subjectAccuracy: { matematik: number; fen: number; overall: number };
  retentionScore: number;
  todayStudyMinutes: number;
}

const ZihinParkContext = createContext<ZihinParkContextValue | null>(null);

export const ZihinParkProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppPersistedState>(() => loadState('student'));
  const [activeTab, setActiveTabState] = useState<MainTab>('ana_sayfa');
  const [subView, setSubView] = useState<SubView>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const isOnline = useOnlineStatus();

  // Sync HTML data-theme, dark class, and browser theme-color meta with state.theme
  useEffect(() => {
    const root = document.documentElement;
    const meta = getEyeThemeMeta(state.theme);
    root.dataset.theme = meta.id;
    if (meta.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', meta.metaThemeColor);
    }
  }, [state.theme]);

  // Persist to localStorage on every state update
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Check backend health & flush sync queue when back online
  useEffect(() => {
    if (!isOnline) return;
    let cancelled = false;

    fetch(apiUrl('/api/health'))
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          setAiConfigured(Boolean(data.aiConfigured));
        }
      })
      .catch(() => {
        if (!cancelled) setAiConfigured(false);
      });

    if (state.syncQueueCount > 0) {
      fetch(apiUrl('/api/sync'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dataMode: state.dataMode,
          xp: state.profile.xp,
          updatedAt: new Date().toISOString(),
        }),
      })
        .then((r) => {
          if (r.ok && !cancelled) {
            setState((prev) => ({ ...prev, syncQueueCount: 0 }));
          }
        })
        .catch(() => {
          // Will retry on next online cycle
        });
    }

    return () => {
      cancelled = true;
    };
  }, [isOnline, state.syncQueueCount, state.dataMode, state.profile.xp]);

  const showToast = useCallback(
    (title: string, subtitle?: string, tone: 'success' | 'info' | 'warning' = 'success') => {
      const id = `toast-${Date.now()}`;
      setToast({ id, title, subtitle, tone });
      setTimeout(() => {
        setToast((curr) => (curr?.id === id ? null : curr));
      }, 3800);
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  const setActiveTab = useCallback((tab: MainTab) => {
    setActiveTabState(tab);
    setSubView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openSubView = useCallback((view: SubView, topicId?: string) => {
    if (topicId) setSelectedTopicId(topicId);
    setSubView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const closeSubView = useCallback(() => {
    setSubView(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const allTopics = useMemo(() => {
    const customIds = new Set(state.customTopics.map((t) => t.id));
    return [...INITIAL_CURRICULUM.filter((t) => !customIds.has(t.id)), ...state.customTopics];
  }, [state.customTopics]);

  const allQuestions = useMemo(() => {
    const customIds = new Set(state.customQuestions.map((q) => q.id));
    return [...INITIAL_QUESTIONS.filter((q) => !customIds.has(q.id)), ...state.customQuestions];
  }, [state.customQuestions]);

  const publishedTopics = useMemo(
    () => allTopics.filter((t) => t.status === 'Yayında'),
    [allTopics]
  );

  const publishedQuestions = useMemo(
    () => allQuestions.filter((q) => q.status === 'Yayında'),
    [allQuestions]
  );

  // Helper to evaluate and award new badges cleanly
  const evaluateBadges = useCallback(
    (draft: AppPersistedState): string[] => {
      const unlocked = new Set(draft.profile.unlockedBadges);
      const newlyUnlocked: string[] = [];

      const totalCorrect = Object.values(draft.dailyLogs).reduce(
        (sum, log) => sum + log.mathCorrect + log.scienceCorrect,
        0
      );
      const masteredMath = allTopics.filter(
        (t) => t.subject === 'matematik' && draft.topicProgress[t.id]?.isMastered
      ).length;
      const masteredFen = allTopics.filter(
        (t) => t.subject === 'fen' && draft.topicProgress[t.id]?.isMastered
      ).length;
      const resolvedMistakes = draft.mistakes.filter((m) => m.resolved).length;
      const anyWeeklyClaimed = draft.weeklyMissions.some((w) => w.claimed || w.progress >= w.target);

      const checks: [string, boolean][] = [
        ['ilk_10_soru', totalCorrect >= 10],
        ['ilk_konu', masteredMath + masteredFen >= 1],
        ['matematik_ustasi', masteredMath >= 3],
        ['bilim_kasifi', masteredFen >= 3],
        ['seri_7_gun', draft.profile.streakDays >= 7],
        ['hata_avcisi', resolvedMistakes >= 5],
        ['yeni_nesil_uzmani', draft.answeredQuestionIds.filter((id) => {
          const q = allQuestions.find((item) => item.id === id);
          return q?.difficulty === 'Yeni Nesil' || q?.isLgsSkill;
        }).length >= 3],
        ['deney_ustasi', draft.completedExperiments.length >= 3],
        ['haftanin_yildizi', anyWeeklyClaimed],
      ];

      for (const [badgeId, cond] of checks) {
        if (cond && !unlocked.has(badgeId)) {
          unlocked.add(badgeId);
          newlyUnlocked.push(badgeId);
        }
      }

      draft.profile.unlockedBadges = Array.from(unlocked);
      return newlyUnlocked;
    },
    [allTopics, allQuestions]
  );

  // Gentle 20-20-20 Ophthalmology Eye Rest Reminder (every 20 minutes of active study)
  useEffect(() => {
    if (state.eyeRestReminderEnabled === false) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        showToast(
          '20-20-20 Göz Molası Zamanı',
          'Göz kaslarını dinlendirmek için 20 saniye boyunca 6 metre uzağa bak ve gözlerini birkaç kez kırp.',
          'info'
        );
      }
    }, 20 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, [state.eyeRestReminderEnabled, showToast]);

  const setTheme = useCallback(
    (theme: EyeTheme) => {
      const meta = getEyeThemeMeta(theme);
      setState((prev) => ({
        ...prev,
        theme,
      }));
      showToast(`${meta.name} Teması Etkin`, meta.scientificTag, 'info');
    },
    [showToast]
  );

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const idx = EYE_THEMES.findIndex((t) => t.id === prev.theme);
      const next = EYE_THEMES[(idx + 1) % EYE_THEMES.length];
      return {
        ...prev,
        theme: next.id,
      };
    });
  }, []);

  const toggleEyeRestReminder = useCallback(() => {
    setState((prev) => ({
      ...prev,
      eyeRestReminderEnabled: prev.eyeRestReminderEnabled === false ? true : false,
    }));
  }, []);

  const switchDataMode = useCallback(
    (mode: 'student' | 'demo') => {
      const loaded = loadState(mode);
      setState(loaded);
      setSubView(null);
      setActiveTabState('ana_sayfa');
      showToast(
        mode === 'demo' ? 'Test / Örnek Veri Modu Açıldı' : 'Gerçek Öğrenci Profiline Dönüldü',
        mode === 'demo'
          ? 'Örnek veriler gerçek öğrenci kayıtlarından tamamen ayrı saklanır.'
          : 'Kendi ilerleme kayıtlarınla devam ediyorsun.',
        'info'
      );
    },
    [showToast]
  );

  const completeOnboarding = useCallback(
    ({
      nickname,
      grade,
      avatarId,
      dailyGoalMinutes,
      mathDiagPercent,
      fenDiagPercent,
    }: {
      nickname: string;
      grade: GradeLevel;
      avatarId: string;
      dailyGoalMinutes: number;
      mathDiagPercent: number;
      fenDiagPercent: number;
    }) => {
      const firstRecommendedTopic = mathDiagPercent <= fenDiagPercent ? 'mat-7-1-1' : 'fen-7-1-1';
      setState((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          nickname: nickname.trim() || 'Kaşif',
          grade,
          onboardingCompleted: true,
          lastTopicId: firstRecommendedTopic,
          diagnosticScores: {
            matematik: mathDiagPercent,
            fen: fenDiagPercent,
          },
          avatar: {
            ...prev.profile.avatar,
            avatarId,
          },
          xp: prev.profile.xp + 20,
          stars: prev.profile.stars + 15,
        },
        parentSettings: {
          ...prev.parentSettings,
          dailyGoalMinutes,
        },
        syncQueueCount: prev.syncQueueCount + 1,
      }));
      showToast('Kişisel Öğrenme Haritan Hazır!', '+20 XP ve +15 Yıldız başlangıç ödülü kazandın.');
    },
    [showToast]
  );

  const recordQuestionAttempt = useCallback(
    ({
      question,
      userAnswer,
      isCorrect,
      secondsSpent = 30,
      isMistakeRetry = false,
    }: {
      question: QuestionItem;
      userAnswer: string;
      isCorrect: boolean;
      secondsSpent?: number;
      isMistakeRetry?: boolean;
    }) => {
      let badgeCelebration: string | null = null;

      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        const today = getTodayKey();
        if (!next.dailyLogs[today]) {
          next.dailyLogs[today] = {
            date: today,
            minutes: 0,
            mathQuestions: 0,
            mathCorrect: 0,
            scienceQuestions: 0,
            scienceCorrect: 0,
            xpEarned: 0,
          };
        }

        const log = next.dailyLogs[today];
        log.minutes += Math.max(1, Math.round(secondsSpent / 60));

        if (question.subject === 'matematik') {
          log.mathQuestions += 1;
          if (isCorrect) log.mathCorrect += 1;
        } else {
          log.scienceQuestions += 1;
          if (isCorrect) log.scienceCorrect += 1;
        }

        // Real XP tied to genuine correct answers & difficulty
        let earnedXp = 0;
        let earnedStars = 0;
        if (isCorrect) {
          const isHard =
            question.difficulty === 'Zor' ||
            question.difficulty === 'İleri' ||
            question.difficulty === 'Yeni Nesil';
          earnedXp = isMistakeRetry ? 15 : isHard ? 10 : 6;
          earnedStars = isHard ? 4 : 2;
          next.consecutiveCorrect += 1;
          next.consecutiveWrong = 0;
          if (next.consecutiveCorrect >= 2 && next.adaptiveDifficultyLevel < 5) {
            next.adaptiveDifficultyLevel += 1;
            next.consecutiveCorrect = 0;
          }
          if (!next.answeredQuestionIds.includes(question.id)) {
            next.answeredQuestionIds.push(question.id);
          }
        } else {
          next.consecutiveWrong += 1;
          next.consecutiveCorrect = 0;
          if (next.consecutiveWrong >= 2 && next.adaptiveDifficultyLevel > 0) {
            next.adaptiveDifficultyLevel -= 1;
            next.consecutiveWrong = 0;
          }
          // Record into Mistakes Journal
          const existing = next.mistakes.find(
            (m) => m.questionId === question.id && !m.resolved
          );
          if (existing) {
            existing.wrongCount += 1;
            existing.wrongAnswer = userAnswer;
            existing.lastWrongAt = new Date().toISOString();
          } else {
            next.mistakes.unshift({
              id: `mistake-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              questionId: question.id,
              topicId: question.topicId,
              topicTitle: question.topicTitle,
              subject: question.subject,
              outcomeCode: question.outcomeCode,
              wrongAnswer: userAnswer,
              wrongCount: 1,
              lastWrongAt: new Date().toISOString(),
              probableReason: question.misconceptionReason,
              resolved: false,
              retryRecommendation: `${question.topicTitle} konusunun Öğren ve Birlikte Çözelim adımlarını kısaca gözden geçir.`,
            });
          }
        }

        next.profile.xp += earnedXp;
        next.profile.stars += earnedStars;
        log.xpEarned += earnedXp;
        next.profile.lastTopicId = question.topicId;

        // Update topic mastery & spaced repetition dynamically
        const tp = next.topicProgress[question.topicId] ?? {
          topicId: question.topicId,
          completedStages: [],
          masteryScore: 0,
          isMastered: false,
          lastStudiedAt: new Date().toISOString(),
          nextReviewAt: new Date().toISOString(),
          reviewStage: 0,
          attempts: 0,
        };
        tp.attempts += 1;
        tp.lastStudiedAt = new Date().toISOString();
        tp.masteryScore = isCorrect
          ? Math.min(100, Math.round(tp.masteryScore * 0.75 + 25))
          : Math.max(10, Math.round(tp.masteryScore * 0.85));

        if (isCorrect) {
          tp.reviewStage = Math.min(REVIEW_INTERVAL_DAYS.length - 1, tp.reviewStage + 1);
        } else {
          tp.reviewStage = 0; // Same-day spaced repetition triggered
          tp.isMastered = false;
        }
        const daysAhead = REVIEW_INTERVAL_DAYS[tp.reviewStage];
        tp.nextReviewAt = new Date(Date.now() + daysAhead * 86400000).toISOString();
        next.topicProgress[question.topicId] = tp;

        // Update Daily & Weekly missions
        for (const dm of next.dailyMissions) {
          if (dm.type === 'math_questions' && question.subject === 'matematik') {
            dm.progress = Math.min(dm.target, dm.progress + 1);
          }
          if (dm.type === 'retry_mistakes' && isMistakeRetry && isCorrect) {
            dm.progress = Math.min(dm.target, dm.progress + 1);
          }
        }
        for (const wm of next.weeklyMissions) {
          if (wm.type === 'total_questions') {
            wm.progress = Math.min(wm.target, wm.progress + 1);
          }
          if (wm.type === 'weak_topic_boost' && isCorrect && tp.masteryScore >= 75) {
            wm.progress = Math.min(wm.target, wm.progress + 1);
          }
        }

        const newBadges = evaluateBadges(next);
        if (newBadges.length > 0) {
          const b = BADGES.find((item) => item.id === newBadges[0]);
          if (b) badgeCelebration = b.title;
        }
        next.syncQueueCount += 1;
        return next;
      });

      if (badgeCelebration) {
        showToast(`Yeni Rozet Kazandın: ${badgeCelebration}!`, 'Başarılarım ekranında rozetini inceleyebilirsin.');
      }
    },
    [evaluateBadges, showToast]
  );

  const completeLessonStage = useCallback(
    (topicId: string, stageNumber: number, totalStages: number) => {
      let topicFinished = false;
      const topic = allTopics.find((t) => t.id === topicId);

      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        const today = getTodayKey();
        if (!next.dailyLogs[today]) {
          next.dailyLogs[today] = {
            date: today,
            minutes: 0,
            mathQuestions: 0,
            mathCorrect: 0,
            scienceQuestions: 0,
            scienceCorrect: 0,
            xpEarned: 0,
          };
        }

        const tp = next.topicProgress[topicId] ?? {
          topicId,
          completedStages: [],
          masteryScore: 0,
          isMastered: false,
          lastStudiedAt: new Date().toISOString(),
          nextReviewAt: new Date().toISOString(),
          reviewStage: 0,
          attempts: 0,
        };

        const alreadyHadStage = tp.completedStages.includes(stageNumber);
        if (!alreadyHadStage) {
          tp.completedStages = [...tp.completedStages, stageNumber].sort((a, b) => a - b);
          next.dailyLogs[today].minutes += 4;
        }

        tp.lastStudiedAt = new Date().toISOString();
        const ratio = Math.round((tp.completedStages.length / totalStages) * 100);
        tp.masteryScore = Math.max(tp.masteryScore, Math.min(85, ratio));

        // Complete topic only when all stages finished AND mastery >= 75
        if (tp.completedStages.length >= totalStages && !tp.isMastered) {
          tp.isMastered = true;
          tp.masteryScore = Math.max(tp.masteryScore, 85);
          tp.reviewStage = 1;
          tp.nextReviewAt = new Date(Date.now() + 86400000).toISOString();
          next.profile.xp += 20;
          next.profile.stars += 12;
          next.dailyLogs[today].xpEarned += 20;
          topicFinished = true;

          for (const dm of next.dailyMissions) {
            if (dm.type === 'science_topic' && topic?.subject === 'fen') {
              dm.progress = Math.min(dm.target, dm.progress + 1);
            }
          }
          for (const wm of next.weeklyMissions) {
            if (wm.type === 'topics_completed') {
              wm.progress = Math.min(wm.target, wm.progress + 1);
            }
          }
        }

        next.profile.lastTopicId = topicId;
        next.topicProgress[topicId] = tp;
        evaluateBadges(next);
        next.syncQueueCount += 1;
        return next;
      });

      if (topicFinished && topic) {
        showToast(
          `Konu Tamamlandı: ${topic.topicTitle}`,
          '+20 XP ve +12 Yıldız kazandın! Aralıklı tekrar takvimi başlatıldı.'
        );
      }
    },
    [allTopics, evaluateBadges, showToast]
  );

  const completeVirtualExperiment = useCallback(
    (simId: string, title: string) => {
      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        const isNew = !next.completedExperiments.includes(simId);
        if (isNew) {
          next.completedExperiments.push(simId);
          next.profile.xp += 15;
          next.profile.stars += 8;
        }
        for (const dm of next.dailyMissions) {
          if (dm.type === 'mini_experiment') {
            dm.progress = Math.min(dm.target, dm.progress + 1);
          }
        }
        evaluateBadges(next);
        next.syncQueueCount += 1;
        return next;
      });
      showToast(`Deney Kaydedildi: ${title}`, 'Gözlem verilerin ilerleme kaydına işlendi.');
    },
    [evaluateBadges, showToast]
  );

  const resolveMistake = useCallback(
    (mistakeId: string) => {
      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        const target = next.mistakes.find((m) => m.id === mistakeId);
        if (target && !target.resolved) {
          target.resolved = true;
          next.profile.xp += 15; // Bonus XP for relearning mistakes
          next.profile.stars += 6;
          for (const dm of next.dailyMissions) {
            if (dm.type === 'retry_mistakes') {
              dm.progress = Math.min(dm.target, dm.progress + 1);
            }
          }
          evaluateBadges(next);
          next.syncQueueCount += 1;
        }
        return next;
      });
      showToast('Hata Çözüldü!', 'Yanlış yaptığın konuyu yeniden öğrendiğin için +15 Bonus XP kazandın.');
    },
    [evaluateBadges, showToast]
  );

  const saveExamResult = useCallback(
    (result: ExamResult) => {
      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        next.examHistory.unshift(result);
        const xpGain = result.mode === 'gunluk_mini' ? 15 : 30;
        next.profile.xp += xpGain;
        next.profile.stars += Math.max(5, Math.round(result.scorePercent / 10));
        const today = getTodayKey();
        if (next.dailyLogs[today]) {
          next.dailyLogs[today].xpEarned += xpGain;
          next.dailyLogs[today].minutes += Math.max(2, Math.round(result.durationSeconds / 60));
        }
        for (const wm of next.weeklyMissions) {
          if (wm.type === 'weekly_exam') {
            wm.progress = Math.min(wm.target, wm.progress + 1);
          }
        }
        evaluateBadges(next);
        next.syncQueueCount += 1;
        return next;
      });
      showToast(
        `Sınav Tamamlandı (%${result.scorePercent})`,
        `${result.correctCount}/${result.totalQuestions} doğru ile sonuç analizin kaydedildi.`
      );
    },
    [evaluateBadges, showToast]
  );

  const claimMissionReward = useCallback(
    (missionId: string, scope: 'daily' | 'weekly') => {
      let claimedTitle = '';
      let claimedXp = 0;
      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        const list = scope === 'daily' ? next.dailyMissions : next.weeklyMissions;
        const m = list.find((item) => item.id === missionId);
        if (m && m.progress >= m.target && !m.claimed) {
          m.claimed = true;
          next.profile.xp += m.xpReward;
          next.profile.stars += m.starReward;
          claimedTitle = m.title;
          claimedXp = m.xpReward;
          evaluateBadges(next);
        }
        return next;
      });
      if (claimedTitle) {
        showToast(`Görev Ödülü Alındı: +${claimedXp} XP`, claimedTitle);
      }
    },
    [evaluateBadges, showToast]
  );

  const purchaseOrEquipAvatar = useCallback(
    (itemId: string): boolean => {
      const item = AVATAR_CATALOG.find((i) => i.id === itemId);
      if (!item) return false;
      let success = false;
      setState((prev) => {
        const next: AppPersistedState = structuredClone(prev);
        const alreadyUnlocked = next.profile.avatar.unlockedItems.includes(itemId);
        if (!alreadyUnlocked) {
          if (next.profile.stars < item.starCost) {
            return prev;
          }
          next.profile.stars -= item.starCost;
          next.profile.avatar.unlockedItems.push(itemId);
        }
        if (item.slot === 'avatar') next.profile.avatar.avatarId = itemId;
        if (item.slot === 'outfit') next.profile.avatar.outfitId = itemId;
        if (item.slot === 'backdrop') next.profile.avatar.backdropId = itemId;
        if (item.slot === 'frame') next.profile.avatar.frameId = itemId;
        success = true;
        return next;
      });
      if (success) {
        showToast(`${item.name} Kuşanıldı`, 'Profil görünümün güncellendi.');
      }
      return success;
    },
    [showToast]
  );

  const addZekiMessage = useCallback((msg: ZekiMessage) => {
    setState((prev) => {
      const next: AppPersistedState = structuredClone(prev);
      next.zekiHistory = [...next.zekiHistory.slice(-40), msg];
      if (msg.role === 'user') {
        for (const dm of next.dailyMissions) {
          if (dm.type === 'ask_zeki') {
            dm.progress = Math.min(dm.target, dm.progress + 1);
          }
        }
      }
      return next;
    });
  }, []);

  const clearZekiHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      zekiHistory: [
        {
          id: `zeki-reset-${Date.now()}`,
          role: 'assistant',
          mode: 'birlikte_cozme',
          timestamp: new Date().toISOString(),
          content: 'Yeni bir sayfa açtık! Bugün hangi Matematik veya Fen konusunu birlikte keşfetmek istersin?',
        },
      ],
    }));
  }, []);

  const updateParentSettings = useCallback(
    (patch: Partial<ParentSettings>) => {
      setState((prev) => ({
        ...prev,
        parentSettings: { ...prev.parentSettings, ...patch },
      }));
      showToast('Veli Ayarları Kaydedildi', 'Çalışma planı ve süre sınırları güncellendi.', 'info');
    },
    [showToast]
  );

  const setParentPin = useCallback(async (pin: string) => {
    const hash = await hashPinSecure(pin);
    setState((prev) => ({
      ...prev,
      parentSettings: {
        ...prev.parentSettings,
        pinHash: hash,
        pinConfigured: true,
      },
    }));
  }, []);

  const verifyParentPin = useCallback(
    async (pin: string): Promise<boolean> => {
      if (!state.parentSettings.pinConfigured) return false;
      const hash = await hashPinSecure(pin);
      return hash === state.parentSettings.pinHash;
    },
    [state.parentSettings.pinConfigured, state.parentSettings.pinHash]
  );

  const addCustomQuestion = useCallback(
    (question: QuestionItem) => {
      setState((prev) => ({
        ...prev,
        customQuestions: [question, ...prev.customQuestions],
      }));
      showToast('İçerik Kaydedildi', `"${question.status}" durumunda soru havuzuna eklendi.`, 'info');
    },
    [showToast]
  );

  const updateQuestionStatus = useCallback((questionId: string, status: ContentStatus) => {
    setState((prev) => {
      const existingCustom = prev.customQuestions.find((q) => q.id === questionId);
      if (existingCustom) {
        return {
          ...prev,
          customQuestions: prev.customQuestions.map((q) =>
            q.id === questionId ? { ...q, status } : q
          ),
        };
      }
      const baseQ = INITIAL_QUESTIONS.find((q) => q.id === questionId);
      if (!baseQ) return prev;
      return {
        ...prev,
        customQuestions: [{ ...baseQ, status }, ...prev.customQuestions],
      };
    });
  }, []);

  const addCustomTopic = useCallback(
    (topic: TopicUnit) => {
      setState((prev) => ({
        ...prev,
        customTopics: [...prev.customTopics, topic],
      }));
      showToast('Yeni Müfredat Konusu Eklendi', `${topic.grade}. Sınıf — ${topic.topicTitle}`, 'info');
    },
    [showToast]
  );

  const updateTopicStatus = useCallback((topicId: string, status: ContentStatus) => {
    setState((prev) => {
      const existingCustom = prev.customTopics.find((t) => t.id === topicId);
      if (existingCustom) {
        return {
          ...prev,
          customTopics: prev.customTopics.map((t) =>
            t.id === topicId ? { ...t, status } : t
          ),
        };
      }
      const baseT = INITIAL_CURRICULUM.find((t) => t.id === topicId);
      if (!baseT) return prev;
      return {
        ...prev,
        customTopics: [{ ...baseT, status }, ...prev.customTopics],
      };
    });
  }, []);

  const logStudyMinutes = useCallback((minutes: number) => {
    setState((prev) => {
      const today = getTodayKey();
      const curr = prev.dailyLogs[today] ?? {
        date: today,
        minutes: 0,
        mathQuestions: 0,
        mathCorrect: 0,
        scienceQuestions: 0,
        scienceCorrect: 0,
        xpEarned: 0,
      };
      return {
        ...prev,
        dailyLogs: {
          ...prev.dailyLogs,
          [today]: { ...curr, minutes: curr.minutes + minutes },
        },
      };
    });
  }, []);

  const resetStudentProgress = useCallback(() => {
    const fresh = createInitialStudentState();
    setState(fresh);
    setActiveTabState('ana_sayfa');
    setSubView(null);
    showToast('Öğrenci Verileri Sıfırlandı', 'Yeni başlangıç için hazır.', 'info');
  }, [showToast]);

  const exportBackupJson = useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importBackupJson = useCallback(
    (jsonStr: string): boolean => {
      try {
        const parsed = JSON.parse(jsonStr) as AppPersistedState;
        if (!parsed || !parsed.profile || typeof parsed.profile.xp !== 'number') {
          return false;
        }
        setState(parsed);
        showToast('Yedek Geri Yüklendi', 'Tüm ilerleme kayıtların başarıyla aktarıldı.');
        return true;
      } catch {
        return false;
      }
    },
    [showToast]
  );

  // Derived analytics selectors
  const weakTopics = useMemo(() => {
    return publishedTopics.filter((topic) => {
      const prog = state.topicProgress[topic.id];
      const hasUnresolvedMistake = state.mistakes.some(
        (m) => m.topicId === topic.id && !m.resolved
      );
      if (hasUnresolvedMistake) return true;
      if (prog && prog.attempts > 0 && prog.masteryScore < 70) return true;
      return false;
    });
  }, [publishedTopics, state.topicProgress, state.mistakes]);

  const dueReviewTopics = useMemo(() => {
    const now = Date.now();
    return publishedTopics.filter((topic) => {
      const prog = state.topicProgress[topic.id];
      if (!prog) return false;
      return new Date(prog.nextReviewAt).getTime() <= now;
    });
  }, [publishedTopics, state.topicProgress]);

  const subjectAccuracy = useMemo(() => {
    let mQ = 0,
      mC = 0,
      fQ = 0,
      fC = 0;
    for (const log of Object.values(state.dailyLogs)) {
      mQ += log.mathQuestions;
      mC += log.mathCorrect;
      fQ += log.scienceQuestions;
      fC += log.scienceCorrect;
    }
    const matematik = mQ > 0 ? Math.round((mC / mQ) * 100) : 0;
    const fen = fQ > 0 ? Math.round((fC / fQ) * 100) : 0;
    const totalQ = mQ + fQ;
    const overall = totalQ > 0 ? Math.round(((mC + fC) / totalQ) * 100) : 0;
    return { matematik, fen, overall };
  }, [state.dailyLogs]);

  const retentionScore = useMemo(() => {
    const entries = Object.values(state.topicProgress);
    if (entries.length === 0) return 0;
    const weighted = entries.reduce((sum, tp) => {
      const reviewBonus = Math.min(20, tp.reviewStage * 5);
      return sum + Math.min(100, tp.masteryScore * 0.8 + reviewBonus);
    }, 0);
    return Math.round(weighted / entries.length);
  }, [state.topicProgress]);

  const todayStudyMinutes = state.dailyLogs[getTodayKey()]?.minutes ?? 0;

  return (
    <ZihinParkContext.Provider
      value={{
        state,
        allTopics,
        allQuestions,
        publishedTopics,
        publishedQuestions,
        isOnline,
        aiConfigured,
        activeTab,
        subView,
        selectedTopicId,
        toast,
        setActiveTab,
        openSubView,
        closeSubView,
        dismissToast,
        showToast,
        setTheme,
        toggleTheme,
        toggleEyeRestReminder,
        switchDataMode,
        completeOnboarding,
        recordQuestionAttempt,
        completeLessonStage,
        completeVirtualExperiment,
        resolveMistake,
        saveExamResult,
        claimMissionReward,
        purchaseOrEquipAvatar,
        addZekiMessage,
        clearZekiHistory,
        updateParentSettings,
        setParentPin,
        verifyParentPin,
        addCustomQuestion,
        updateQuestionStatus,
        addCustomTopic,
        updateTopicStatus,
        logStudyMinutes,
        resetStudentProgress,
        exportBackupJson,
        importBackupJson,
        weakTopics,
        dueReviewTopics,
        subjectAccuracy,
        retentionScore,
        todayStudyMinutes,
      }}
    >
      {children}
    </ZihinParkContext.Provider>
  );
};

export function useZihinPark() {
  const ctx = useContext(ZihinParkContext);
  if (!ctx) throw new Error('useZihinPark must be used within ZihinParkProvider');
  return ctx;
}
