import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Award, CheckCircle2, Flame, RefreshCw, Target, TrendingUp } from 'lucide-react';
import { useZihinPark } from '../viewmodels/useZihinParkStore';

export const ProgressAnalyticsView: React.FC = () => {
  const {
    state,
    publishedTopics,
    subjectAccuracy,
    retentionScore,
    dueReviewTopics,
    claimMissionReward,
    openSubView,
  } = useZihinPark();

  // Build last 7 days dataset from real dailyLogs
  const last7Days = Array.from({ length: 7 }).map((_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    const log = state.dailyLogs[key];
    const totalQ = (log?.mathQuestions ?? 0) + (log?.scienceQuestions ?? 0);
    const totalC = (log?.mathCorrect ?? 0) + (log?.scienceCorrect ?? 0);
    return {
      day: d.toLocaleDateString('tr-TR', { weekday: 'short' }),
      dakika: log?.minutes ?? 0,
      soru: totalQ,
      dogru: totalC,
      basari: totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 0,
    };
  });

  const masteredCount = publishedTopics.filter(
    (t) => state.topicProgress[t.id]?.isMastered
  ).length;
  const outcomeCompletionPct =
    publishedTopics.length > 0
      ? Math.round((masteredCount / publishedTopics.length) * 100)
      : 0;

  const weeklyMinutes = last7Days.reduce((s, d) => s + d.dakika, 0);
  const weeklyQuestions = last7Days.reduce((s, d) => s + d.soru, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          İlerleme ve Analiz Merkezi
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Yalnızca doğru sayını değil, öğrenme kalıcılığını ve öğrenme çıktısı tamamlama oranını da takip et.
        </p>
      </div>

      {/* KPI STRIP */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Genel Başarı</div>
          <div className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
            %{subjectAccuracy.overall}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
            Mat: %{subjectAccuracy.matematik} · Fen: %{subjectAccuracy.fen}
          </div>
        </div>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Öğrenme Kalıcılığı</div>
          <div className="font-display text-2xl font-bold text-teal-600 dark:text-teal-400 tabular-nums mt-1">
            %{retentionScore}
          </div>
          <div className="text-[11px] text-slate-500 mt-1">Aralıklı tekrar ağırlıklı</div>
        </div>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Çıktı Tamamlama</div>
          <div className="font-display text-2xl font-bold text-violet-600 dark:text-violet-400 tabular-nums mt-1">
            %{outcomeCompletionPct}
          </div>
          <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
            {masteredCount} / {publishedTopics.length} ünite/konu
          </div>
        </div>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">Son 7 Gün Çalışma</div>
          <div className="font-display text-2xl font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-1">
            {weeklyMinutes} dk
          </div>
          <div className="text-[11px] text-slate-500 mt-1 tabular-nums">
            {weeklyQuestions} çözülen soru
          </div>
        </div>
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-teal-600" />
              Haftalık Çözülen & Doğru Soru Grafiği
            </h3>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last7Days} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 12 }} stroke="#64748b" allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="soru" name="Toplam Soru" fill="#94A3B8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="dogru" name="Doğru" fill="#0D9488" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-500" />
            Günlük Çalışma Süresi (Dakika)
          </h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={last7Days} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 12 }} stroke="#64748b" allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="dakika" name="Dakika" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* TOPIC MASTERY HEATMAP */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
            Konu Bazlı Başarı Haritası
          </h3>
          {dueReviewTopics.length > 0 && (
            <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
              {dueReviewTopics.length} konu tekrar bekliyor
            </span>
          )}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {publishedTopics.map((topic) => {
            const tp = state.topicProgress[topic.id];
            const score = tp?.masteryScore ?? 0;
            const barColor =
              score >= 80 ? 'bg-emerald-500' : score >= 50 ? 'bg-amber-500' : 'bg-slate-400';
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => openSubView('lesson_detail', topic.id)}
                className="text-left rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 hover:border-teal-500 transition-colors space-y-2"
              >
                <div className="flex items-center justify-between text-xs gap-2">
                  <span className="font-semibold text-slate-900 dark:text-white truncate">
                    {topic.topicTitle}
                  </span>
                  <span className="font-mono font-bold tabular-nums text-slate-700 dark:text-slate-300">
                    %{score}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div className={`h-full rounded-full ${barColor}`} style={{ width: `${score}%` }} />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>
                    {topic.subject === 'matematik' ? 'Matematik' : 'Fen Bilimleri'} ·{' '}
                    {topic.outcome.code}
                  </span>
                  <span>{tp?.isMastered ? 'Ustalaşıldı' : 'Gelişiyor'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* WEEKLY MISSIONS */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
          <Target className="w-5 h-5 text-violet-600" />
          Haftalık Hedefler (+100 XP)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {state.weeklyMissions.map((wm) => {
            const done = wm.progress >= wm.target;
            return (
              <div
                key={wm.id}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-900 dark:text-white">{wm.title}</span>
                  <span className="font-mono tabular-nums text-slate-500">
                    {wm.progress}/{wm.target}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${done ? 'bg-emerald-500' : 'bg-violet-600'}`}
                    style={{ width: `${Math.min(100, (wm.progress / wm.target) * 100)}%` }}
                  />
                </div>
                {done && !wm.claimed ? (
                  <button
                    type="button"
                    onClick={() => claimMissionReward(wm.id, 'weekly')}
                    className="w-full rounded-lg bg-emerald-600 hover:bg-emerald-700 py-2 text-xs font-semibold text-white"
                  >
                    Ödülü Al (+{wm.xpReward} XP · +{wm.starReward} ★)
                  </button>
                ) : wm.claimed ? (
                  <div className="flex items-center gap-1 text-xs text-emerald-600 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    Haftalık ödül alındı
                  </div>
                ) : (
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    Ödül: +{wm.xpReward} XP ve +{wm.starReward} Yıldız
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {dueReviewTopics.length > 0 && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-amber-950 dark:text-amber-200">
            <strong>Tekrar Hatırlatması:</strong> {dueReviewTopics[0].topicTitle} konusunun unutma önleme tekrarı geldi.
          </div>
          <button
            type="button"
            onClick={() => openSubView('lesson_detail', dueReviewTopics[0].id)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 px-4 py-2 text-xs font-semibold text-white"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Şimdi Tekrar Et
          </button>
        </div>
      )}
    </div>
  );
};
