export type GradeLevel = 5 | 6 | 7 | 8;
export type SubjectId = 'matematik' | 'fen';

export type ContentStatus = 'Taslak' | 'Kontrol Edildi' | 'Yayında' | 'Güncellenecek';
export type ContentOrigin = 'verified_curriculum' | 'ai_draft' | 'admin_custom';
export type OutcomeVerificationStatus = 'verified_tymm' | 'pending_official_pdf';

export type DifficultyLevel =
  | 'Başlangıç'
  | 'Kolay'
  | 'Orta'
  | 'Zor'
  | 'İleri'
  | 'Yeni Nesil';

export type QuestionType =
  | 'coktan_secmeli'
  | 'dogru_yanlis'
  | 'bosluk_doldurma'
  | 'islem_tamamlama'
  | 'eslestirme'
  | 'siralama'
  | 'gorsel_yorumlama'
  | 'deney_yorumlama'
  | 'beceri_temelli';

export interface LearningOutcome {
  code: string;
  title: string;
  processComponents: string[];
  verificationStatus: OutcomeVerificationStatus;
  sourceNote: string;
}

export interface MathGuidedStep {
  stepNumber: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  hintOnWrong: string;
}

export interface MathLessonStages {
  kesfet: {
    hookQuestion: string;
    dailyLifeExample: string;
    whyLearn: string;
    interactiveStarter: {
      question: string;
      options: string[];
      correctIndex: number;
      feedback: string;
    };
  };
  ogren: {
    chunks: {
      title: string;
      content: string;
      keyFormula?: string;
      visualNote?: string;
    }[];
    solutionMethods: {
      name: string;
      steps: string[];
    }[];
    commonMistakes: {
      mistake: string;
      correction: string;
    }[];
  };
  birlikteCozelim: {
    problemText: string;
    steps: MathGuidedStep[];
  };
  benCozeyimQuestionIds: string[];
  ustalasBadgeName: string;
}

export type ScienceSimulationId =
  | 'space_telescope'
  | 'force_energy_ramp'
  | 'body_systems_explorer'
  | 'light_refraction_lens'
  | 'atom_builder'
  | 'electric_circuit_lab';

export interface ScienceLessonStages {
  merakEt: {
    curiosityQuestion: string;
    dailyLifeConnection: string;
  };
  tahminEt: {
    prompt: string;
    choices: string[];
    scientificPreview: string;
  };
  deneyimle: {
    simulationId: ScienceSimulationId;
    title: string;
    experimentTask: string;
    safetyWarning?: string;
  };
  gozlemYap: {
    checkpoints: string[];
  };
  acikla: {
    coreConcept: string;
    keyFacts: string[];
    scientistSpotlight: {
      name: string;
      era: string;
      contribution: string;
    };
  };
  ogren: {
    summaryPoints: string[];
    realWorldApplications: string[];
  };
  testEtQuestionIds: string[];
}

export interface TopicUnit {
  id: string;
  subject: SubjectId;
  grade: GradeLevel;
  themeOrUnit: string;
  unitOrder: number;
  topicTitle: string;
  subtopics: string[];
  outcome: LearningOutcome;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  questionIds: string[];
  status: ContentStatus;
  origin: ContentOrigin;
  isLgsPrep?: boolean;
  mathStages?: MathLessonStages;
  scienceStages?: ScienceLessonStages;
}

export interface MatchingPair {
  left: string;
  right: string;
}

export interface QuestionItem {
  id: string;
  subject: SubjectId;
  grade: GradeLevel;
  unit: string;
  topicId: string;
  topicTitle: string;
  outcomeCode: string;
  questionText: string;
  visualData?: {
    type: 'bar_chart' | 'number_line' | 'prism_diagram' | 'circuit' | 'fraction_model' | 'table';
    title: string;
    items: { label: string; value: number; unit?: string }[];
  };
  options?: string[];
  correctAnswer: string;
  matchingPairs?: MatchingPair[];
  orderItems?: string[];
  detailedSolution: string;
  hint: string;
  misconceptionReason: string;
  difficulty: DifficultyLevel;
  estimatedSeconds: number;
  questionType: QuestionType;
  skillMeasured: string;
  mathVerificationExpr?: string;
  status: ContentStatus;
  origin: ContentOrigin;
  isLgsSkill?: boolean;
}

export interface TopicProgress {
  topicId: string;
  completedStages: number[]; // Math: 1..5, Science: 1..7
  masteryScore: number; // 0-100
  isMastered: boolean;
  lastStudiedAt: string;
  nextReviewAt: string;
  reviewStage: number; // 0: same day, 1: 1d, 2: 3d, 3: 7d, 4: 14d
  attempts: number;
}

export interface MistakeRecord {
  id: string;
  questionId: string;
  topicId: string;
  topicTitle: string;
  subject: SubjectId;
  outcomeCode: string;
  wrongAnswer: string;
  wrongCount: number;
  lastWrongAt: string;
  probableReason: string;
  resolved: boolean;
  retryRecommendation: string;
}

export interface DailyMission {
  id: string;
  title: string;
  target: number;
  progress: number;
  xpReward: number;
  starReward: number;
  type: 'math_questions' | 'science_topic' | 'retry_mistakes' | 'ask_zeki' | 'mini_experiment';
  claimed: boolean;
}

export interface WeeklyMission {
  id: string;
  title: string;
  target: number;
  progress: number;
  xpReward: number;
  starReward: number;
  type: 'topics_completed' | 'total_questions' | 'weak_topic_boost' | 'weekly_exam';
  claimed: boolean;
}

export interface ExamResult {
  id: string;
  title: string;
  mode: 'yazili_hazirlik' | 'unite_degerlendirme' | 'donemlik_tekrar' | 'gunluk_mini' | 'lgs_beceri';
  subject: SubjectId | 'karma';
  date: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  durationSeconds: number;
  scorePercent: number;
  outcomeBreakdown: Record<string, { correct: number; total: number }>;
}

export interface StudySessionLog {
  date: string; // YYYY-MM-DD
  minutes: number;
  mathQuestions: number;
  mathCorrect: number;
  scienceQuestions: number;
  scienceCorrect: number;
  xpEarned: number;
}

export interface StudentAvatarConfig {
  avatarId: string;
  outfitId: string;
  backdropId: string;
  frameId: string;
  unlockedItems: string[];
}

export interface ParentSettings {
  pinHash: string; // Salted SHA-256 hex (never plaintext)
  pinConfigured: boolean;
  dailyMinuteLimit: number;
  dailyGoalMinutes: number;
  preferredSessionMinutes: {
    mathLearn: number;
    mathPractice: number;
    breakMinutes: number;
    scienceLab: number;
    miniTest: number;
    review: number;
  };
  notificationsEnabled: boolean;
  reminderHour: string;
}

export interface StudentProfile {
  nickname: string;
  grade: GradeLevel;
  onboardingCompleted: boolean;
  createdAt: string;
  lastActiveDate: string;
  xp: number;
  stars: number;
  streakDays: number;
  longestStreak: number;
  missedDayEncouragementShown: boolean;
  lastTopicId: string | null;
  diagnosticScores: {
    matematik: number | null;
    fen: number | null;
  };
  avatar: StudentAvatarConfig;
  unlockedBadges: string[];
}

export interface ZekiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  mode: ZekiMode;
  timestamp: string;
  verifiedMathNote?: string;
}

export type ZekiMode =
  | 'konu_anlatma'
  | 'birlikte_cozme'
  | 'ipucu'
  | 'sinav_hazirlik'
  | 'yanlislarimi_acikla'
  | 'bana_soru_sor'
  | 'eglenceli_bilgi'
  | 'eksiklerimi_bul';

export type MainTab = 'ana_sayfa' | 'dersler' | 'oyunlar' | 'gelisim' | 'profil';

export type SubView =
  | null
  | 'math_world'
  | 'science_lab'
  | 'lesson_detail'
  | 'zeki_ai'
  | 'daily_mini_test'
  | 'weak_topics'
  | 'mistakes_journal'
  | 'exam_center'
  | 'lgs_skills'
  | 'study_plan'
  | 'learning_map'
  | 'achievements'
  | 'parent_panel'
  | 'cms_panel'
  | 'flashcards'
  | 'game_arena'
  | 'game_escape'
  | 'game_mystery'
  | 'game_speed_math'
  | 'game_visual_puzzle'
  | 'game_experiment_designer'
  | 'game_daily_science';

export type EyeTheme = 'kagit' | 'doga' | 'gunduz' | 'gece';

export interface AppPersistedState {
  version: number;
  dataMode: 'student' | 'demo';
  theme: EyeTheme;
  eyeRestReminderEnabled?: boolean;
  profile: StudentProfile;
  topicProgress: Record<string, TopicProgress>;
  mistakes: MistakeRecord[];
  dailyMissionsDate: string;
  dailyMissions: DailyMission[];
  weeklyMissionsWeek: string;
  weeklyMissions: WeeklyMission[];
  examHistory: ExamResult[];
  dailyLogs: Record<string, StudySessionLog>;
  zekiHistory: ZekiMessage[];
  parentSettings: ParentSettings;
  customQuestions: QuestionItem[];
  customTopics: TopicUnit[];
  completedExperiments: string[];
  answeredQuestionIds: string[];
  adaptiveDifficultyLevel: number; // 0..5
  consecutiveCorrect: number;
  consecutiveWrong: number;
  syncQueueCount: number;
}
