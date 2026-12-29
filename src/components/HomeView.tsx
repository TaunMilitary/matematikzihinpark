import React, { useState } from 'react';
import {
  AlertTriangle,
  Award,
  Bell,
  Bot,
  Calculator,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Flame,
  FlaskConical,
  Gamepad2,
  Play,
  Sparkles,
  Star,
  Target,
  Zap,
} from 'lucide-react';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { getLevelForXp } from '../data/gamificationAndGames';
import { ResilientImage, StudentAvatarBadge } from './SharedUI';
import { EyeThemePicker } from './EyeThemePicker';

export const HomeView: React.FC = () => {
  const {
    state,
    publishedTopics,
    weakTopics,
    dueReviewTopics,
    todayStudyMinutes,
    openSubView,
    setActiveTab,
    claimMissionReward,
  } = useZihinPark();

  const [showNotifDrawer, setShowNotifDrawer] = useState(false);

  const levelInfo = getLevelForXp(state.profile.xp);
  const lastTopic =
    publishedTopics.find((t) => t.id === state.profile.lastTopicId) ?? publishedTopics[0];
  const lastTopicProgress = lastTopic ? state.topicProgress[lastTopic.id] : undefined;
  const lastTopicTotalStages = lastTopic?.subject === 'matematik' ? 5 : 7;
  const lastTopicDoneStages = lastTopicProgress?.completedStages.length ?? 0;

  const dailyDoneCount = state.dailyMissions.filter((m) => m.progress >= m.target).length;
  const weeklyDoneCount = state.weeklyMissions.filter((m) => m.progress >= m.target).length;
  const unclaimedDaily = state.dailyMissions.filter((m) => m.progress >= m.target && !m.claimed);
  const unresolvedMistakes = state.mistakes.filter((m) => !m.resolved);

  const notificationCount =
    dueReviewTopics.length + unclaimedDaily.length + (unresolvedMistakes.length > 0 ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* TOP STUDENT STATUS STRIP */}
      <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <StudentAvatarBadge
              avatarId={state.profile.avatar.avatarId}
              backdropId={state.profile.avatar.backdropId}
              frameId={state.profile.avatar.frameId}
              size="md"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  Seviye {levelInfo.current.level} · {levelInfo.current.title}
                </span>
                <span aria-hidden="true">·</span>
                <span>{state.profile.grade}. Sınıf</span>
              </div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
                {state.profile.nickname}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                Merhaba! Bugün yeni şeyler keşfetmeye hazır mısın?
              </p>
            </div>
          </div>

          {/* Numeric stats + Notification button */}
          <div className="flex items-center gap-3 sm:gap-5 ml-auto">
            <div className="flex items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-1.5" title="Günlük Çalışma Serisi">
                <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                  {state.profile.streakDays}
                </span>
                <span className="text-slate-500 dark:text-slate-400 hidden sm:inline">gün</span>
              </div>
              <div className="flex items-center gap-1.5" title="Toplam XP Puanı">
                <Zap className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                  {state.profile.xp}
                </span>
                <span className="text-slate-500 dark:text-slate-400">XP</span>
              </div>
              <div className="flex items-center gap-1.5" title="Kazanılan Yıldızlar">
                <Star className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-bold text-slate-900 dark:text-white tabular-nums">
                  {state.profile.stars}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowNotifDrawer((v) => !v)}
              aria-label="Bildirimler"
              className="relative rounded-xl border border-slate-200 dark:border-slate-700 p-2.5 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-[10px] font-bold text-white flex items-center justify-center tabular-nums">
                  {notificationCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Level Progress Bar + Quick Eye-Comfort Theme Switcher */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-[200px]">
            <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-violet-500 transition-all duration-300"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
              {levelInfo.next
                ? `${levelInfo.next.title} için ${levelInfo.next.minXp - state.profile.xp} XP`
                : 'En Yüksek Seviye'}
            </span>
          </div>
          <EyeThemePicker variant="compact" />
        </div>

        {/* Inline Notifications Panel */}
        {showNotifDrawer && (
          <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                Öğrenme Bildirimleri
              </h3>
              <button
                type="button"
                onClick={() => setShowNotifDrawer(false)}
                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                Kapat
              </button>
            </div>
            {dueReviewTopics.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setShowNotifDrawer(false);
                  openSubView('lesson_detail', dueReviewTopics[0].id);
                }}
                className="w-full text-left text-xs p-2.5 rounded-lg bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
              >
                <span>
                  Aralıklı tekrar zamanı geldi: <strong>{dueReviewTopics[0].topicTitle}</strong>
                </span>
                <ChevronRight className="w-4 h-4 shrink-0 text-teal-600" />
              </button>
            )}
            {unresolvedMistakes.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setShowNotifDrawer(false);
                  openSubView('mistakes_journal');
                }}
                className="w-full text-left text-xs p-2.5 rounded-lg bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
              >
                <span>
                  Tekrar çözülmeyi bekleyen <strong>{unresolvedMistakes.length} hata kaydın</strong> var (+15 Bonus XP).
                </span>
                <ChevronRight className="w-4 h-4 shrink-0 text-amber-600" />
              </button>
            )}
            {unclaimedDaily.map((dm) => (
              <div
                key={dm.id}
                className="text-xs p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between gap-2"
              >
                <span>
                  Görev tamamlandı: <strong>{dm.title}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => claimMissionReward(dm.id, 'daily')}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white font-semibold"
                >
                  +{dm.xpReward} XP Al
                </button>
              </div>
            ))}
            {notificationCount === 0 && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Şu an bekleyen bildirimin yok. Harika gidiyorsun!
              </p>
            )}
          </div>
        )}
      </section>

      {/* FOCAL HERO: CONTINUE LAST TOPIC + STUDY TIME */}
      {lastTopic && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 rounded-3xl overflow-hidden bg-[#0F1D3A] text-white border border-slate-800 grid grid-cols-1 sm:grid-cols-12 items-stretch">
            <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-teal-300 flex items-center gap-1.5">
                  <span>Son Kaldığın Konu</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {lastTopic.subject === 'matematik' ? 'Matematik' : 'Fen Bilimleri'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{lastTopic.outcome.code}</span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug">
                  {lastTopic.topicTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {lastTopic.themeOrUnit} · {lastTopicDoneStages}/{lastTopicTotalStages} aşama tamamlandı
                </p>
              </div>

              <div className="space-y-3">
                <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-teal-400 transition-all"
                    style={{
                      width: `${Math.round((lastTopicDoneStages / lastTopicTotalStages) * 100)}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openSubView('lesson_detail', lastTopic.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm px-5 py-2.5 transition-colors min-h-[44px]"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Devam Et
                  </button>
                  <button
                    type="button"
                    onClick={() => openSubView('study_plan')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 hover:bg-white/10 text-white text-xs font-semibold px-4 py-2.5 transition-colors min-h-[44px]"
                  >
                    <CalendarClock className="w-4 h-4" />
                    Günlük Plan ({todayStudyMinutes}/{state.parentSettings.dailyGoalMinutes} dk)
                  </button>
                </div>
              </div>
            </div>

            <div className="sm:col-span-5 relative min-h-[160px]">
              <ResilientImage
                src="/src/assets/images/hero_zihinpark_discovery_1796482587674.jpg"
                alt="ZihinPark Keşif Alanı"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-[#0F1D3A] via-transparent to-transparent" />
            </div>
          </div>

          {/* ZEKI AI TEACHER QUICK LAUNCH CARD (Card #4 Featured) */}
          <div className="lg:col-span-4 rounded-3xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <ResilientImage
                src="/src/assets/images/zeki_ai_mascot_1796482589299.jpg"
                alt="Zeki Yapay Zekâ Öğretmeni"
                className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-violet-200 dark:border-violet-800"
              />
              <div>
                <p className="text-xs font-semibold text-violet-700 dark:text-violet-400">
                  Yapay Zekâ Öğretmenim
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  Zeki ile Konuş
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                  8 özel öğrenme modu, adım adım ipuçları ve sesli Türkçe destek.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => openSubView('zeki_ai')}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 py-2.5 text-sm font-semibold text-white transition-colors min-h-[44px]"
            >
              <Bot className="w-4 h-4" />
              Zeki’ye Soru Sor
            </button>
          </div>
        </section>
      )}

      {/* 10 CORE HOME CARDS GRID */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Öğrenme Merkezin
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            7. Sınıf · TYMM 2026–2027
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. Bugünün Görevi */}
          <button
            type="button"
            onClick={() => openSubView('study_plan')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {dailyDoneCount}/{state.dailyMissions.length} tamamlandı
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Bugünün Görevi
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Kişisel günlük çalışma planın ve +25 XP görevlerin seni bekliyor.
              </p>
            </div>
          </button>

          {/* 2. Matematik Dünyası */}
          <button
            type="button"
            onClick={() => openSubView('math_world')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-[#0F1D3A] dark:hover:border-sky-400 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-400 flex items-center justify-center">
                <Calculator className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                5 Aşamalı Sistem
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Matematik Dünyası
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Rasyonel sayılar, cebir, denklemler, dönüşüm ve orantı haritası.
              </p>
            </div>
          </button>

          {/* 3. Fen Bilimleri Laboratuvarı */}
          <button
            type="button"
            onClick={() => openSubView('science_lab')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                <FlaskConical className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                6 Sanal Deney
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Fen Bilimleri Laboratuvarı
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Uzay, kuvvet-enerji, mercekler, atom ve devre simülasyonlarıyla keşfet.
              </p>
            </div>
          </button>

          {/* 5. Günlük Mini Test */}
          <button
            type="button"
            onClick={() => openSubView('daily_mini_test')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-400 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                +15 XP · 5 Soru
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Günlük Mini Test
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Seviyene göre otomatik zorluk ayarlı hızlı karma pekiştirme testi.
              </p>
            </div>
          </button>

          {/* 6. Zayıf Konularım & Yanlışlarım */}
          <button
            type="button"
            onClick={() => openSubView('mistakes_journal')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-amber-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                {weakTopics.length} konu · {unresolvedMistakes.length} hata
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Zayıf Konularım & Yanlışlarım
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Hata nedenlerini gör, benzer sorularla eksiklerini tamamen kapat.
              </p>
            </div>
          </button>

          {/* 7. Bilgi Yarışması */}
          <button
            type="button"
            onClick={() => openSubView('game_arena')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-violet-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-400 flex items-center justify-center">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Bilgi Arenası
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Bilgi Yarışması
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Zamana karşı Matematik ve Fen soruları çözerek skorunu yükselt.
              </p>
            </div>
          </button>

          {/* 8. Haftalık Hedefim */}
          <button
            type="button"
            onClick={() => setActiveTab('gelisim')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-emerald-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                {weeklyDoneCount}/{state.weeklyMissions.length} · +100 XP
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Haftalık Hedefim
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Haftalık 3 konu, 50 soru ve değerlendirme sınavı ilerlemeni takip et.
              </p>
            </div>
          </button>

          {/* 9. Başarılarım */}
          <button
            type="button"
            onClick={() => openSubView('achievements')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-amber-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                {state.profile.unlockedBadges.length}/9 rozet
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Başarılarım
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Kazandığın rozetleri incele ve yıldızlarınla avatarını özelleştir.
              </p>
            </div>
          </button>

          {/* 10. Öğrenme Haritam */}
          <button
            type="button"
            onClick={() => openSubView('learning_map')}
            className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500 transition-colors flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center justify-center">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                TYMM Çıktı Takibi
              </span>
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Öğrenme Haritam
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                Tüm 7. sınıf öğrenme çıktıları, ustalık oranları ve tekrar tarihleri.
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* QUICK DAILY MISSIONS STRIP */}
      <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Günlük Görev İlerlemesi
          </h3>
          <button
            type="button"
            onClick={() => openSubView('study_plan')}
            className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
          >
            Çalışma Planını Aç
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {state.dailyMissions.map((dm) => {
            const done = dm.progress >= dm.target;
            return (
              <div
                key={dm.id}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 p-3.5 flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {dm.title}
                  </span>
                  <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
                    {dm.progress}/{dm.target}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${done ? 'bg-emerald-500' : 'bg-teal-600'}`}
                    style={{ width: `${Math.min(100, (dm.progress / dm.target) * 100)}%` }}
                  />
                </div>
                {done && !dm.claimed ? (
                  <button
                    type="button"
                    onClick={() => claimMissionReward(dm.id, 'daily')}
                    className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 py-1.5 text-xs font-semibold text-white min-h-[36px]"
                  >
                    Ödülü Al (+{dm.xpReward} XP · +{dm.starReward} ★)
                  </button>
                ) : dm.claimed ? (
                  <div className="flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Ödül Alındı
                  </div>
                ) : (
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    Ödül: +{dm.xpReward} XP · +{dm.starReward} Yıldız
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
