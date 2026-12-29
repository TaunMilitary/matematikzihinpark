import React, { useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Database,
  Download,
  Lock,
  Moon,
  Plus,
  Shield,
  Sparkles,
  Star,
  Sun,
  Upload,
  UserCheck,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ContentStatus,
  DifficultyLevel,
  GradeLevel,
  QuestionItem,
  SubjectId,
} from '../models/types';
import { AVATAR_CATALOG, BADGES, getLevelForXp } from '../data/gamificationAndGames';
import { getEyeThemeMeta } from '../data/eyeThemes';
import { apiUrl } from '../utils/apiUrl';
import { auditQuestionMath } from '../utils/mathEngine';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { EyeThemePicker } from './EyeThemePicker';
import { PWAInstallButton, StudentAvatarBadge } from './SharedUI';

// ============================================================================
// 1. STUDENT PROFILE, AVATAR CUSTOMIZER & ACHIEVEMENTS
// ============================================================================
export const ProfileView: React.FC = () => {
  const {
    state,
    toggleTheme,
    switchDataMode,
    purchaseOrEquipAvatar,
    openSubView,
    exportBackupJson,
    importBackupJson,
    resetStudentProgress,
    showToast,
  } = useZihinPark();

  const [avatarTab, setAvatarTab] = useState<'avatar' | 'outfit' | 'backdrop' | 'frame'>('avatar');
  const [confirmReset, setConfirmReset] = useState(false);

  const levelInfo = getLevelForXp(state.profile.xp);
  const catalogItems = AVATAR_CATALOG.filter((i) => i.slot === avatarTab);

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zihinpark-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Yedek İndirildi', 'İlerleme dosyan güvenle kaydedildi.', 'info');
  };

  const handleUploadBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importBackupJson(String(reader.result ?? ''));
      if (!ok) showToast('Geçersiz Yedek Dosyası', 'Lütfen geçerli bir ZihinPark JSON yedeği seç.', 'warning');
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6">
      {/* Profile Hero */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <StudentAvatarBadge
            avatarId={state.profile.avatar.avatarId}
            backdropId={state.profile.avatar.backdropId}
            frameId={state.profile.avatar.frameId}
            size="lg"
          />
          <div>
            <div className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Seviye {levelInfo.current.level} · {levelInfo.current.title}
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              {state.profile.nickname}
            </h2>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2 tabular-nums">
              <span>{state.profile.xp} XP</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold">
                <Star className="w-3.5 h-3.5 fill-current" />
                {state.profile.stars} Yıldız
              </span>
              <span>·</span>
              <span>{state.profile.unlockedBadges.length}/9 Rozet</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-h-[42px]"
          >
            {state.theme === 'gece' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            )}
            Tema: {getEyeThemeMeta(state.theme).name}
          </button>
          <PWAInstallButton />
        </div>
      </div>

      {/* Scientific Eye-Health Theme Center & 20-20-20 Eye Rest */}
      <EyeThemePicker variant="full" />

      {/* Avatar Customizer (Stars Only — Zero Real Money) */}
      <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Avatar ve Profil Kişiselleştirme
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Yalnızca ders ve görevlerden kazandığın yıldızlarla açılır; gerçek para veya ücretli ödül yoktur.
            </p>
          </div>
          <div className="inline-flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            {(
              [
                ['avatar', 'Avatar'],
                ['outfit', 'Kıyafet'],
                ['backdrop', 'Arka Plan'],
                ['frame', 'Çerçeve'],
              ] as const
            ).map(([slot, label]) => (
              <button
                key={slot}
                type="button"
                onClick={() => setAvatarTab(slot)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                  avatarTab === slot
                    ? 'bg-surface dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {catalogItems.map((item) => {
            const unlocked = state.profile.avatar.unlockedItems.includes(item.id);
            const equipped =
              state.profile.avatar.avatarId === item.id ||
              state.profile.avatar.outfitId === item.id ||
              state.profile.avatar.backdropId === item.id ||
              state.profile.avatar.frameId === item.id;
            const canAfford = state.profile.stars >= item.starCost;

            return (
              <button
                key={item.id}
                type="button"
                disabled={!unlocked && !canAfford}
                onClick={() => purchaseOrEquipAvatar(item.id)}
                className={`rounded-2xl border p-3.5 flex flex-col items-center gap-2 transition-colors ${
                  equipped
                    ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 disabled:opacity-50'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                  style={{ backgroundColor: item.previewColor }}
                >
                  {item.symbol}
                </div>
                <span className="text-xs font-semibold text-slate-900 dark:text-white text-center">
                  {item.name}
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  {equipped
                    ? 'Kullanımda'
                    : unlocked
                    ? 'Seç'
                    : `${item.starCost} Yıldız`}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Badges Gallery */}
      <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
          <Award className="w-5 h-5 text-amber-500" />
          Başarı Rozetlerim ({state.profile.unlockedBadges.length}/{BADGES.length})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {BADGES.map((b) => {
            const has = state.profile.unlockedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`rounded-xl border p-4 space-y-1 ${
                  has
                    ? 'border-amber-300 dark:border-amber-700 bg-amber-50/60 dark:bg-amber-950/20'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900 dark:text-white">{b.title}</span>
                  <span className={has ? 'text-emerald-700 dark:text-emerald-400 font-semibold' : 'text-slate-400'}>
                    {has ? 'Kazanıldı' : b.criteriaText}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{b.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Parent Panel & CMS Entry + Backup/Data Separation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <Shield className="w-5 h-5 text-[#0F1D3A] dark:text-teal-400" />
            Veli ve İçerik Yönetimi
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Veli paneli PIN doğrulamasıyla korunur. Öğretmen ve yöneticiler yeni müfredat içeriklerini CMS üzerinden yönetebilir.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => openSubView('parent_panel')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-4 py-2.5 text-xs font-semibold text-white min-h-[42px]"
            >
              <Lock className="w-3.5 h-3.5" />
              Veli Panelini Aç
            </button>
            <button
              type="button"
              onClick={() => openSubView('cms_panel')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 min-h-[42px]"
            >
              <Database className="w-3.5 h-3.5" />
              İçerik Yönetimi (CMS)
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Veri Güvenliği ve Yedekleme
            </h3>
            <span className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              {state.dataMode === 'demo' ? 'Test Verisi Modu' : 'Gerçek Öğrenci Verisi'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => switchDataMode(state.dataMode === 'demo' ? 'student' : 'demo')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium min-h-[40px]"
            >
              <UserCheck className="w-3.5 h-3.5" />
              {state.dataMode === 'demo' ? 'Gerçek Profile Geç' : 'Örnek Test Verisine Geç'}
            </button>
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium min-h-[40px]"
            >
              <Download className="w-3.5 h-3.5" />
              Yedek İndir
            </button>
            <label className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium cursor-pointer min-h-[40px]">
              <Upload className="w-3.5 h-3.5" />
              Yedek Yükle
              <input type="file" accept=".json" onChange={handleUploadBackup} className="hidden" />
            </label>
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="text-xs text-rose-600 dark:text-rose-400 hover:underline"
            >
              Öğrenci ilerlemesini sıfırla
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-rose-700 dark:text-rose-400 font-semibold">Emin misin?</span>
              <button
                type="button"
                onClick={() => {
                  resetStudentProgress();
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1 text-white font-semibold"
              >
                Evet, Sıfırla
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1"
              >
                Vazgeç
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 2. PIN-PROTECTED PARENT PANEL
// ============================================================================
export const ParentPanelView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const {
    state,
    publishedTopics,
    subjectAccuracy,
    todayStudyMinutes,
    setParentPin,
    verifyParentPin,
    updateParentSettings,
  } = useZihinPark();

  const [unlocked, setUnlocked] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinConfirm, setPinConfirm] = useState('');
  const [pinError, setPinError] = useState<string | null>(null);

  const [limitMin, setLimitMin] = useState(state.parentSettings.dailyMinuteLimit);
  const [goalMin, setGoalMin] = useState(state.parentSettings.dailyGoalMinutes);
  const [notifs, setNotifs] = useState(state.parentSettings.notificationsEnabled);

  const handlePinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError(null);
    if (!/^\d{4,6}$/.test(pinInput)) {
      setPinError('PIN 4 ile 6 basamak arasında yalnızca rakamlardan oluşmalıdır.');
      return;
    }

    if (!state.parentSettings.pinConfigured) {
      if (pinInput !== pinConfirm) {
        setPinError('Girdiğiniz iki PIN birbiriyle eşleşmiyor.');
        return;
      }
      await setParentPin(pinInput);
      setUnlocked(true);
      setPinInput('');
      setPinConfirm('');
      return;
    }

    const ok = await verifyParentPin(pinInput);
    if (ok) {
      setUnlocked(true);
      setPinInput('');
    } else {
      setPinError('PIN hatalı. Lütfen tekrar deneyin.');
    }
  };

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto space-y-5 py-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Profile Dön
        </button>

        <form
          onSubmit={handlePinSubmit}
          className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-[#0F1D3A] text-teal-400 flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {state.parentSettings.pinConfigured ? 'Veli Paneli Girişi' : 'Veli PIN Kodu Oluştur'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              {state.parentSettings.pinConfigured
                ? 'Gelişim raporlarını ve çalışma süresi sınırlarını yönetmek için veli PIN kodunuzu girin.'
                : 'İlk kurulumda kendi 4–6 haneli güvenli veli PIN kodunuzu belirleyin (SHA-256 özet olarak saklanır).'}
            </p>
          </div>

          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value.replace(/\D/g, ''))}
            placeholder="4–6 haneli PIN"
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 font-mono text-lg tracking-widest text-center"
          />

          {!state.parentSettings.pinConfigured && (
            <input
              type="password"
              inputMode="numeric"
              maxLength={6}
              value={pinConfirm}
              onChange={(e) => setPinConfirm(e.target.value.replace(/\D/g, ''))}
              placeholder="PIN kodunu tekrar girin"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 font-mono text-lg tracking-widest text-center"
            />
          )}

          {pinError && <p className="text-xs text-rose-600 font-medium">{pinError}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0F1D3A] dark:bg-teal-600 py-3 text-sm font-semibold text-white min-h-[46px]"
          >
            {state.parentSettings.pinConfigured ? 'Giriş Yap' : 'PIN Kaydet ve Panele Gir'}
          </button>
        </form>
      </div>
    );
  }

  const last7 = Object.values(state.dailyLogs).slice(-7);
  const weeklyMin = last7.reduce((s, d) => s + d.minutes, 0);
  const totalSolved = Object.values(state.dailyLogs).reduce(
    (s, d) => s + d.mathQuestions + d.scienceQuestions,
    0
  );
  const strongTopics = publishedTopics.filter(
    (t) => (state.topicProgress[t.id]?.masteryScore ?? 0) >= 75
  );
  const growingTopics = publishedTopics.filter((t) => {
    const score = state.topicProgress[t.id]?.masteryScore ?? 0;
    return score > 0 && score < 75;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Profile Dön
        </button>
        <button
          type="button"
          onClick={() => setUnlocked(false)}
          className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white"
        >
          Oturumu Kilitle
        </button>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Veli Gelişim ve Rehberlik Paneli
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          {state.profile.nickname} için destekleyici günlük/haftalık gelişim özeti ve ekran dengesi kontrolleri.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500">Bugünkü Çalışma</div>
          <div className="font-display text-2xl font-bold tabular-nums mt-1">
            {todayStudyMinutes} dk
          </div>
          <div className="text-[11px] text-slate-500">Sınır: {state.parentSettings.dailyMinuteLimit} dk</div>
        </div>
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500">Haftalık Çalışma</div>
          <div className="font-display text-2xl font-bold tabular-nums mt-1">{weeklyMin} dk</div>
          <div className="text-[11px] text-slate-500">{totalSolved} toplam soru</div>
        </div>
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500">Matematik Başarısı</div>
          <div className="font-display text-2xl font-bold text-sky-600 tabular-nums mt-1">
            %{subjectAccuracy.matematik}
          </div>
        </div>
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4">
          <div className="text-xs text-slate-500">Fen Bilimleri Başarısı</div>
          <div className="font-display text-2xl font-bold text-emerald-600 tabular-nums mt-1">
            %{subjectAccuracy.fen}
          </div>
        </div>
      </div>

      {/* Supportive Qualitative Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-2">
          <h3 className="font-display text-base font-bold text-emerald-700 dark:text-emerald-400">
            Güçlü İlerlediği Konular
          </h3>
          {strongTopics.length === 0 ? (
            <p className="text-xs text-slate-500">
              Henüz yeni başladı; ilk konular tamamlandıkça güçlü alanlar burada öne çıkacaktır.
            </p>
          ) : (
            <ul className="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-1">
              {strongTopics.map((t) => (
                <li key={t.id}>
                  {t.topicTitle} (%{state.topicProgress[t.id]?.masteryScore})
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-2">
          <h3 className="font-display text-base font-bold text-teal-700 dark:text-teal-400">
            Birlikte Desteklenebilecek Gelişim Alanları
          </h3>
          {growingTopics.length === 0 ? (
            <p className="text-xs text-slate-500">
              Düzenli kısa tekrarlarla tüm konular dengeli ilerlemektedir.
            </p>
          ) : (
            <ul className="list-disc list-inside text-xs text-slate-700 dark:text-slate-300 space-y-1">
              {growingTopics.map((t) => (
                <li key={t.id}>
                  {t.topicTitle} — kısa uygulamalı tekrarlarla hızla pekişebilir.
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Weekly Chart */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Haftalık Öğrenme Gelişim Grafiği (XP ve Dakika)
        </h3>
        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7}>
              <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" opacity={0.2} />
              <XAxis dataKey="date" tick={{ fontSize: 11 }} stroke="#64748b" />
              <YAxis tick={{ fontSize: 11 }} stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="minutes" name="Süre (dk)" fill="#0D9488" radius={[6, 6, 0, 0]} />
              <Bar dataKey="xpEarned" name="Kazanılan XP" fill="#7C3AED" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Parent Controls */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Çalışma Hedefi ve Ekran Süresi Ayarları
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Günlük Çalışma Hedefi</span>
              <span className="font-mono tabular-nums">{goalMin} dk</span>
            </div>
            <input
              type="range"
              min={15}
              max={90}
              step={5}
              value={goalMin}
              onChange={(e) => setGoalMin(Number(e.target.value))}
              className="w-full accent-teal-600"
            />
          </div>
          <div>
            <div className="flex justify-between font-semibold mb-1">
              <span>Günlük Ekran Süresi Sınırı</span>
              <span className="font-mono tabular-nums">{limitMin} dk</span>
            </div>
            <input
              type="range"
              min={20}
              max={120}
              step={10}
              value={limitMin}
              onChange={(e) => setLimitMin(Number(e.target.value))}
              className="w-full accent-violet-600"
            />
          </div>
        </div>
        <label className="flex items-center gap-2.5 text-xs font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={notifs}
            onChange={(e) => setNotifs(e.target.checked)}
            className="w-4 h-4 accent-teal-600"
          />
          Günlük çalışma ve aralıklı tekrar hatırlatmaları açık
        </label>
        <button
          type="button"
          onClick={() =>
            updateParentSettings({
              dailyGoalMinutes: goalMin,
              dailyMinuteLimit: limitMin,
              notificationsEnabled: notifs,
            })
          }
          className="rounded-xl bg-teal-600 hover:bg-teal-700 px-5 py-2.5 text-xs font-semibold text-white min-h-[42px]"
        >
          Veli Ayarlarını Kaydet
        </button>
      </div>
    </div>
  );
};

// ============================================================================
// 3. CONTENT MANAGEMENT SYSTEM (CMS) — SEPARATING VERIFIED VS AI DRAFTS
// ============================================================================
export const ContentCmsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const {
    allTopics,
    allQuestions,
    addCustomQuestion,
    updateQuestionStatus,
    updateTopicStatus,
    showToast,
  } = useZihinPark();

  const [subject, setSubject] = useState<SubjectId>('matematik');
  const [grade, setGrade] = useState<GradeLevel>(7);
  const [topicId, setTopicId] = useState('mat-7-1-1');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('Orta');
  const [qText, setQText] = useState('');
  const [optA, setOptA] = useState('');
  const [optB, setOptB] = useState('');
  const [optC, setOptC] = useState('');
  const [optD, setOptD] = useState('');
  const [correctOpt, setCorrectOpt] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [solution, setSolution] = useState('');
  const [hint, setHint] = useState('');
  const [mathExpr, setMathExpr] = useState('');
  const [aiDraftLoading, setAiDraftLoading] = useState(false);

  const selectedTopic = allTopics.find((t) => t.id === topicId) ?? allTopics[0];

  const handleGenerateAiDraft = async () => {
    setAiDraftLoading(true);
    try {
      const res = await fetch(apiUrl('/api/zeki/generate-question'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: selectedTopic.subject,
          topicTitle: selectedTopic.topicTitle,
          outcomeCode: selectedTopic.outcome.code,
          difficulty,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast('Taslak Üretilemedi', data.error ?? 'Sunucu hatası.', 'warning');
        return;
      }
      const d = data.draft;
      const draftQ: QuestionItem = {
        id: `ai-q-${Date.now()}`,
        subject: selectedTopic.subject,
        grade: selectedTopic.grade,
        unit: selectedTopic.themeOrUnit,
        topicId: selectedTopic.id,
        topicTitle: selectedTopic.topicTitle,
        outcomeCode: selectedTopic.outcome.code,
        questionText: d.questionText,
        options: d.options,
        correctAnswer: d.correctAnswer,
        detailedSolution: d.detailedSolution,
        hint: d.hint,
        misconceptionReason: d.misconceptionReason,
        difficulty,
        estimatedSeconds: 60,
        questionType: 'coktan_secmeli',
        skillMeasured: d.skillMeasured,
        mathVerificationExpr: d.mathVerificationExpr || undefined,
        status: 'Taslak',
        origin: 'ai_draft',
      };
      addCustomQuestion(draftQ);
      showToast(
        'Yapay Zekâ Soru Taslağı Oluşturuldu',
        'Doğrulanmadan yayına alınmaz; aşağıdan kontrol edip Yayında durumuna geçirebilirsiniz.',
        'info'
      );
    } catch {
      showToast('Bağlantı Hatası', 'Taslak üretmek için internet ve sunucu bağlantısı gerekir.', 'warning');
    } finally {
      setAiDraftLoading(false);
    }
  };

  const handleAddManualQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const opts = [optA.trim(), optB.trim(), optC.trim(), optD.trim()];
    if (!qText.trim() || opts.some((o) => !o)) return;
    const idxMap = { A: 0, B: 1, C: 2, D: 3 };
    const correctAnswer = opts[idxMap[correctOpt]];
    const audit = auditQuestionMath(mathExpr.trim() || undefined, correctAnswer);
    if (audit.checked && !audit.passed) {
      showToast(
        'Matematik Doğrulama Uyarısı',
        `Hesaplama motoru sonucu (${audit.computed ?? 'hata'}) seçilen doğru cevapla uyuşmuyor!`,
        'warning'
      );
      return;
    }

    addCustomQuestion({
      id: `cms-q-${Date.now()}`,
      subject,
      grade,
      unit: selectedTopic.themeOrUnit,
      topicId: selectedTopic.id,
      topicTitle: selectedTopic.topicTitle,
      outcomeCode: selectedTopic.outcome.code,
      questionText: qText.trim(),
      options: opts,
      correctAnswer,
      detailedSolution: solution.trim() || 'Adım adım çözüm eklenecektir.',
      hint: hint.trim() || 'Önce soruda verilenleri belirle.',
      misconceptionReason: 'İşlem adımı hatası.',
      difficulty,
      estimatedSeconds: 50,
      questionType: 'coktan_secmeli',
      skillMeasured: 'Öğrenme çıktısı uygulaması',
      mathVerificationExpr: mathExpr.trim() || undefined,
      status: 'Kontrol Edildi',
      origin: 'admin_custom',
    });

    setQText('');
    setOptA('');
    setOptB('');
    setOptC('');
    setOptD('');
    setSolution('');
    setHint('');
    setMathExpr('');
  };

  const statuses: ContentStatus[] = ['Taslak', 'Kontrol Edildi', 'Yayında', 'Güncellenecek'];

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Profile Dön
      </button>

      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          İçerik ve Müfredat Yönetimi (CMS)
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Uygulama güncellemesi gerektirmeden yeni soru ekleyin, durumları yönetin ve yapay zekâ taslaklarını doğrulanmış içerikten ayrı denetleyin.
        </p>
      </div>

      {/* Add Question Form + AI Draft Button */}
      <form
        onSubmit={handleAddManualQuestion}
        className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-teal-600" />
            Yeni Soru Ekle / Yapay Zekâ Taslağı Üret
          </h3>
          <button
            type="button"
            disabled={aiDraftLoading}
            onClick={handleGenerateAiDraft}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-50 px-3.5 py-2 text-xs font-semibold text-white min-h-[40px]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {aiDraftLoading ? 'Taslak Üretiliyor...' : 'AI ile Soru Taslağı Üret (Taslak)'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <select
            value={grade}
            onChange={(e) => setGrade(Number(e.target.value) as GradeLevel)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5"
          >
            <option value={5}>5. Sınıf</option>
            <option value={6}>6. Sınıf</option>
            <option value={7}>7. Sınıf</option>
            <option value={8}>8. Sınıf</option>
          </select>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value as SubjectId)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5"
          >
            <option value="matematik">Matematik</option>
            <option value="fen">Fen Bilimleri</option>
          </select>
          <select
            value={topicId}
            onChange={(e) => setTopicId(e.target.value)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5"
          >
            {allTopics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.outcome.code} — {t.topicTitle}
              </option>
            ))}
          </select>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5"
          >
            {(['Başlangıç', 'Kolay', 'Orta', 'Zor', 'İleri', 'Yeni Nesil'] as DifficultyLevel[]).map(
              (d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              )
            )}
          </select>
        </div>

        <textarea
          required
          rows={2}
          value={qText}
          onChange={(e) => setQText(e.target.value)}
          placeholder="Özgün soru metnini yazın..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <input required value={optA} onChange={(e) => setOptA(e.target.value)} placeholder="A Seçeneği" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5" />
          <input required value={optB} onChange={(e) => setOptB(e.target.value)} placeholder="B Seçeneği" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5" />
          <input required value={optC} onChange={(e) => setOptC(e.target.value)} placeholder="C Seçeneği" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5" />
          <input required value={optD} onChange={(e) => setOptD(e.target.value)} placeholder="D Seçeneği" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <select
            value={correctOpt}
            onChange={(e) => setCorrectOpt(e.target.value as 'A' | 'B' | 'C' | 'D')}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5"
          >
            <option value="A">Doğru Cevap: A</option>
            <option value="B">Doğru Cevap: B</option>
            <option value="C">Doğru Cevap: C</option>
            <option value="D">Doğru Cevap: D</option>
          </select>
          <input
            value={mathExpr}
            onChange={(e) => setMathExpr(e.target.value)}
            placeholder="İsteğe bağlı doğrulama ifadesi (örn: 15*6)"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 font-mono"
          />
          <input
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            placeholder="İpucu metni"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5"
          />
        </div>

        <input
          value={solution}
          onChange={(e) => setSolution(e.target.value)}
          placeholder="Ayrıntılı adım adım çözüm..."
          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-2.5 text-xs"
        />

        <button
          type="submit"
          className="rounded-xl bg-teal-600 hover:bg-teal-700 px-5 py-2.5 text-xs font-semibold text-white min-h-[42px]"
        >
          Doğrula ve Soru Havuzuna Kaydet
        </button>
      </form>

      {/* Curriculum Topics Status Management */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Müfredat Konuları Durumu ({allTopics.length})
        </h3>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {allTopics.map((t) => (
            <div key={t.id} className="py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-mono text-slate-500 mr-2">{t.outcome.code}</span>
                <span className="font-semibold text-slate-900 dark:text-white">{t.topicTitle}</span>
              </div>
              <select
                value={t.status}
                onChange={(e) => updateTopicStatus(t.id, e.target.value as ContentStatus)}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs"
              >
                {statuses.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* Question Bank Governance Table */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Soru Havuzu Denetimi ({allQuestions.length} Soru)
        </h3>
        <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto">
          {allQuestions.map((q) => {
            const audit = auditQuestionMath(q.mathVerificationExpr, q.correctAnswer);
            return (
              <div key={q.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                    <span className="font-mono">{q.outcomeCode}</span>
                    <span>·</span>
                    <span
                      className={
                        q.origin === 'ai_draft'
                          ? 'text-violet-600 dark:text-violet-400 font-semibold'
                          : 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      }
                    >
                      {q.origin === 'ai_draft'
                        ? 'Yapay Zekâ Taslağı'
                        : q.origin === 'admin_custom'
                        ? 'Yönetici İçeriği'
                        : 'Doğrulanmış Müfredat'}
                    </span>
                    {audit.checked && (
                      <>
                        <span>·</span>
                        <span className="inline-flex items-center gap-0.5 text-teal-700 dark:text-teal-400">
                          <CheckCircle2 className="w-3 h-3" />
                          Motor Doğrulamalı
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-slate-900 dark:text-white font-medium truncate">
                    {q.questionText}
                  </p>
                </div>
                <select
                  value={q.status}
                  onChange={(e) => updateQuestionStatus(q.id, e.target.value as ContentStatus)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 text-xs shrink-0"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
