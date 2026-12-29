import { AppPersistedState, DailyMission, WeeklyMission } from '../models/types';

const STUDENT_STORAGE_KEY = 'zihinpark_student_state_v1';
const DEMO_STORAGE_KEY = 'zihinpark_demo_state_v1';

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getWeekKey(): string {
  const now = new Date();
  const oneJan = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now.getTime() - oneJan.getTime()) / 86400000);
  const weekNum = Math.ceil((days + oneJan.getDay() + 1) / 7);
  return `${now.getFullYear()}-W${weekNum}`;
}

export function createFreshDailyMissions(): DailyMission[] {
  return [
    {
      id: 'dm-math-10',
      title: '10 matematik sorusu çöz',
      target: 10,
      progress: 0,
      xpReward: 25,
      starReward: 10,
      type: 'math_questions',
      claimed: false,
    },
    {
      id: 'dm-fen-topic',
      title: 'Bir fen konusunu öğren',
      target: 1,
      progress: 0,
      xpReward: 25,
      starReward: 10,
      type: 'science_topic',
      claimed: false,
    },
    {
      id: 'dm-mistakes-5',
      title: '5 yanlışını tekrar çöz',
      target: 5,
      progress: 0,
      xpReward: 25,
      starReward: 12,
      type: 'retry_mistakes',
      claimed: false,
    },
    {
      id: 'dm-zeki',
      title: 'Zeki öğretmene bir soru sor',
      target: 1,
      progress: 0,
      xpReward: 25,
      starReward: 8,
      type: 'ask_zeki',
      claimed: false,
    },
    {
      id: 'dm-exp',
      title: 'Bir sanal mini deneyi tamamla',
      target: 1,
      progress: 0,
      xpReward: 25,
      starReward: 10,
      type: 'mini_experiment',
      claimed: false,
    },
  ];
}

export function createFreshWeeklyMissions(): WeeklyMission[] {
  return [
    {
      id: 'wm-topics-3',
      title: '3 konu tamamla',
      target: 3,
      progress: 0,
      xpReward: 100,
      starReward: 30,
      type: 'topics_completed',
      claimed: false,
    },
    {
      id: 'wm-questions-50',
      title: '50 soru çöz',
      target: 50,
      progress: 0,
      xpReward: 100,
      starReward: 35,
      type: 'total_questions',
      claimed: false,
    },
    {
      id: 'wm-weak-boost',
      title: 'Bir zayıf konuyu güçlendir',
      target: 1,
      progress: 0,
      xpReward: 100,
      starReward: 25,
      type: 'weak_topic_boost',
      claimed: false,
    },
    {
      id: 'wm-exam',
      title: 'Bir haftalık değerlendirme testini tamamla',
      target: 1,
      progress: 0,
      xpReward: 100,
      starReward: 30,
      type: 'weekly_exam',
      claimed: false,
    },
  ];
}

export function normalizeEyeTheme(raw: unknown): AppPersistedState['theme'] {
  if (raw === 'kagit' || raw === 'doga' || raw === 'gunduz' || raw === 'gece') {
    return raw;
  }
  if (raw === 'dark') return 'gece';
  return 'kagit';
}

export function createInitialStudentState(): AppPersistedState {
  const today = getTodayKey();
  return {
    version: 1,
    dataMode: 'student',
    theme: 'kagit',
    eyeRestReminderEnabled: true,
    profile: {
      nickname: '',
      grade: 7,
      onboardingCompleted: false,
      createdAt: new Date().toISOString(),
      lastActiveDate: today,
      xp: 0,
      stars: 20,
      streakDays: 1,
      longestStreak: 1,
      missedDayEncouragementShown: false,
      lastTopicId: 'mat-7-1-1',
      diagnosticScores: {
        matematik: null,
        fen: null,
      },
      avatar: {
        avatarId: 'av_astro',
        outfitId: 'out_classic',
        backdropId: 'bg_navy',
        frameId: 'fr_clean',
        unlockedItems: ['av_astro', 'av_bilim', 'av_mat', 'out_classic', 'bg_navy', 'fr_clean'],
      },
      unlockedBadges: [],
    },
    topicProgress: {},
    mistakes: [],
    dailyMissionsDate: today,
    dailyMissions: createFreshDailyMissions(),
    weeklyMissionsWeek: getWeekKey(),
    weeklyMissions: createFreshWeeklyMissions(),
    examHistory: [],
    dailyLogs: {
      [today]: {
        date: today,
        minutes: 0,
        mathQuestions: 0,
        mathCorrect: 0,
        scienceQuestions: 0,
        scienceCorrect: 0,
        xpEarned: 0,
      },
    },
    zekiHistory: [
      {
        id: 'zeki-welcome',
        role: 'assistant',
        mode: 'birlikte_cozme',
        timestamp: new Date().toISOString(),
        content:
          'Merhaba! Ben Zeki, senin Matematik ve Fen Bilimleri yol arkadaşınım. Takıldığın bir soru, merak ettiğin bir deney veya sınava hazırlık planı varsa birlikte adım adım keşfedelim!',
      },
    ],
    parentSettings: {
      pinHash: '',
      pinConfigured: false,
      dailyMinuteLimit: 60,
      dailyGoalMinutes: 40,
      preferredSessionMinutes: {
        mathLearn: 15,
        mathPractice: 10,
        breakMinutes: 5,
        scienceLab: 15,
        miniTest: 10,
        review: 5,
      },
      notificationsEnabled: true,
      reminderHour: '17:30',
    },
    customQuestions: [],
    customTopics: [],
    completedExperiments: [],
    answeredQuestionIds: [],
    adaptiveDifficultyLevel: 1,
    consecutiveCorrect: 0,
    consecutiveWrong: 0,
    syncQueueCount: 0,
  };
}

/**
 * Separate Demo/Test Dataset — strictly isolated from real student records.
 */
export function createDemoState(): AppPersistedState {
  const base = createInitialStudentState();
  const today = new Date();
  const formatDay = (offset: number) => {
    const d = new Date(today);
    d.setDate(d.getDate() - offset);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  const todayStr = formatDay(0);
  return {
    ...base,
    dataMode: 'demo',
    profile: {
      ...base.profile,
      nickname: 'Örnek Kaşif (Test)',
      onboardingCompleted: true,
      xp: 385,
      stars: 115,
      streakDays: 5,
      longestStreak: 7,
      lastTopicId: 'mat-7-2-2',
      diagnosticScores: { matematik: 67, fen: 100 },
      unlockedBadges: ['ilk_10_soru', 'ilk_konu', 'deney_ustasi'],
    },
    topicProgress: {
      'mat-7-1-1': {
        topicId: 'mat-7-1-1',
        completedStages: [1, 2, 3, 4, 5],
        masteryScore: 92,
        isMastered: true,
        lastStudiedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        nextReviewAt: new Date(Date.now() + 86400000 * 1).toISOString(),
        reviewStage: 2,
        attempts: 8,
      },
      'mat-7-1-4': {
        topicId: 'mat-7-1-4',
        completedStages: [1, 2, 3],
        masteryScore: 54,
        isMastered: false,
        lastStudiedAt: new Date(Date.now() - 86400000).toISOString(),
        nextReviewAt: new Date().toISOString(),
        reviewStage: 0,
        attempts: 5,
      },
      'fen-7-1-1': {
        topicId: 'fen-7-1-1',
        completedStages: [1, 2, 3, 4, 5, 6, 7],
        masteryScore: 88,
        isMastered: true,
        lastStudiedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        nextReviewAt: new Date().toISOString(),
        reviewStage: 2,
        attempts: 6,
      },
      'fen-7-2-1': {
        topicId: 'fen-7-2-1',
        completedStages: [1, 2, 3, 4],
        masteryScore: 60,
        isMastered: false,
        lastStudiedAt: new Date().toISOString(),
        nextReviewAt: new Date().toISOString(),
        reviewStage: 1,
        attempts: 4,
      },
    },
    mistakes: [
      {
        id: 'demo-err-1',
        questionId: 'q-mat-7',
        topicId: 'mat-7-1-4',
        topicTitle: 'Rasyonel Sayılarla İşlemler ve Çok Adımlı Problemler',
        subject: 'matematik',
        outcomeCode: 'MAT.7.1.4',
        wrongAnswer: '25 km',
        wrongCount: 2,
        lastWrongAt: new Date().toISOString(),
        probableReason: '1/3 ile 1/4’ü doğrudan toplayıp tüm yoldan çıkarma hatası.',
        resolved: false,
        retryRecommendation: 'Kalan yol kavramını kesir kutusu çizerek tekrar çöz.',
      },
      {
        id: 'demo-err-2',
        questionId: 'q-fen-10',
        topicId: 'fen-7-4-1',
        topicTitle: 'Işığın Kırılması, İnce ve Kalın Kenarlı Mercekler',
        subject: 'fen',
        outcomeCode: 'FB.7.4.1',
        wrongAnswer: '55°',
        wrongCount: 1,
        lastWrongAt: new Date().toISOString(),
        probableReason: 'Çok yoğun ortamda ışığın normalden uzaklaştığını düşünme.',
        resolved: false,
        retryRecommendation: 'Optik masası simülasyonunda Hava → Cam geçişini gözlemle.',
      },
    ],
    dailyLogs: {
      [formatDay(6)]: { date: formatDay(6), minutes: 28, mathQuestions: 8, mathCorrect: 6, scienceQuestions: 5, scienceCorrect: 4, xpEarned: 60 },
      [formatDay(5)]: { date: formatDay(5), minutes: 35, mathQuestions: 10, mathCorrect: 8, scienceQuestions: 6, scienceCorrect: 5, xpEarned: 80 },
      [formatDay(4)]: { date: formatDay(4), minutes: 22, mathQuestions: 6, mathCorrect: 5, scienceQuestions: 4, scienceCorrect: 4, xpEarned: 55 },
      [formatDay(3)]: { date: formatDay(3), minutes: 42, mathQuestions: 12, mathCorrect: 10, scienceQuestions: 8, scienceCorrect: 7, xpEarned: 95 },
      [formatDay(2)]: { date: formatDay(2), minutes: 30, mathQuestions: 9, mathCorrect: 7, scienceQuestions: 5, scienceCorrect: 4, xpEarned: 70 },
      [formatDay(1)]: { date: formatDay(1), minutes: 38, mathQuestions: 11, mathCorrect: 9, scienceQuestions: 7, scienceCorrect: 6, xpEarned: 85 },
      [todayStr]: { date: todayStr, minutes: 18, mathQuestions: 5, mathCorrect: 4, scienceQuestions: 3, scienceCorrect: 3, xpEarned: 45 },
    },
    completedExperiments: ['space_telescope', 'force_energy_ramp', 'light_refraction_lens'],
  };
}

export function loadState(mode: 'student' | 'demo'): AppPersistedState {
  try {
    const key = mode === 'demo' ? DEMO_STORAGE_KEY : STUDENT_STORAGE_KEY;
    const raw = localStorage.getItem(key);
    if (!raw) {
      return mode === 'demo' ? createDemoState() : createInitialStudentState();
    }
    const parsed = JSON.parse(raw) as AppPersistedState;
    if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
      return mode === 'demo' ? createDemoState() : createInitialStudentState();
    }
    // Daily & weekly mission roll-over check without punishing streaks harshly
    const today = getTodayKey();
    const week = getWeekKey();
    if (parsed.dailyMissionsDate !== today) {
      parsed.dailyMissionsDate = today;
      parsed.dailyMissions = createFreshDailyMissions();
      if (!parsed.dailyLogs[today]) {
        parsed.dailyLogs[today] = {
          date: today,
          minutes: 0,
          mathQuestions: 0,
          mathCorrect: 0,
          scienceQuestions: 0,
          scienceCorrect: 0,
          xpEarned: 0,
        };
      }
      // Gentle streak handling: if missed days, don't aggressively punish—encourage restart
      if (parsed.profile.lastActiveDate && parsed.profile.lastActiveDate !== today) {
        const last = new Date(parsed.profile.lastActiveDate);
        const now = new Date(today);
        const diffDays = Math.round((now.getTime() - last.getTime()) / 86400000);
        if (diffDays === 1) {
          parsed.profile.streakDays += 1;
          parsed.profile.longestStreak = Math.max(parsed.profile.longestStreak, parsed.profile.streakDays);
        } else if (diffDays > 1) {
          parsed.profile.missedDayEncouragementShown = true;
          // Preserve motivational momentum by keeping streak at least 1 upon return
          parsed.profile.streakDays = Math.max(1, parsed.profile.streakDays);
        }
        parsed.profile.lastActiveDate = today;
      }
    }
    if (parsed.weeklyMissionsWeek !== week) {
      parsed.weeklyMissionsWeek = week;
      parsed.weeklyMissions = createFreshWeeklyMissions();
    }
    parsed.theme = normalizeEyeTheme(parsed.theme);
    if (typeof parsed.eyeRestReminderEnabled !== 'boolean') {
      parsed.eyeRestReminderEnabled = true;
    }
    return parsed;
  } catch {
    return mode === 'demo' ? createDemoState() : createInitialStudentState();
  }
}

export function saveState(state: AppPersistedState): void {
  try {
    const key = state.dataMode === 'demo' ? DEMO_STORAGE_KEY : STUDENT_STORAGE_KEY;
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Storage quota fallback silently handled without crash
  }
}

export async function hashPinSecure(pin: string): Promise<string> {
  const salted = `zihinpark_parent_v1:${pin.trim()}`;
  const enc = new TextEncoder().encode(salted);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hash for non-secure HTTP contexts
  let hash = 2166136261;
  for (let i = 0; i < salted.length; i++) {
    hash ^= salted.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fnv_${(hash >>> 0).toString(16)}`;
}
