import React, { useEffect, useState } from 'react';
import { Check, Eye, Timer } from 'lucide-react';
import { EYE_THEMES } from '../data/eyeThemes';
import { useZihinPark } from '../viewmodels/useZihinParkStore';

interface EyeThemePickerProps {
  variant?: 'compact' | 'full';
}

export const EyeThemePicker: React.FC<EyeThemePickerProps> = ({ variant = 'full' }) => {
  const { state, setTheme, toggleEyeRestReminder, showToast } = useZihinPark();
  const [restSeconds, setRestSeconds] = useState<number | null>(null);

  useEffect(() => {
    if (restSeconds === null) return;
    if (restSeconds <= 0) {
      setRestSeconds(null);
      showToast(
        'Göz Molası Tamamlandı!',
        'Göz kasların dinlendi. Şimdi dersine taze bir odakla devam edebilirsin.',
        'success'
      );
      return;
    }
    const id = window.setTimeout(() => setRestSeconds((s) => (s !== null ? s - 1 : null)), 1000);
    return () => window.clearTimeout(id);
  }, [restSeconds, showToast]);

  if (variant === 'compact') {
    return (
      <div
        className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700"
        role="group"
        aria-label="Göz Dostu Tema Seçimi"
      >
        <span className="px-1.5 text-slate-500 dark:text-slate-400 flex items-center" title="Göz Sağlığı Temaları">
          <Eye className="w-3.5 h-3.5" />
        </span>
        {EYE_THEMES.map((t) => {
          const active = state.theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              title={`${t.name} — ${t.scientificTag}`}
              aria-pressed={active}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 min-h-[34px] ${
                active
                  ? 'bg-surface dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-sm ring-1 ring-teal-600/40'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full border border-slate-400/50 shrink-0"
                style={{ backgroundColor: t.canvasHex }}
              />
              <span>{t.shortLabel}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const eyeReminderOn = state.eyeRestReminderEnabled !== false;

  return (
    <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2 font-display text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
            <Eye className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
            Göz Sağlığı ve Bilimsel Okuma Temaları
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Saf beyaz ekranların oluşturduğu parlama ve mavi ışık yorgunluğunu önlemek için tüm temalar ISO 9241-303 ve okuma ergonomisi verilerine göre 7:1–13:1 dengeli kontrast aralığında hazırlanmıştır.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {EYE_THEMES.map((t) => {
          const active = state.theme === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTheme(t.id)}
              aria-pressed={active}
              className={`text-left rounded-2xl border-2 p-4 transition-all flex flex-col justify-between gap-3 ${
                active
                  ? 'border-teal-600 dark:border-teal-400 bg-slate-50 dark:bg-slate-950/70 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-teal-500/60'
              }`}
            >
              <div className="space-y-3">
                {/* Live Mini Surface Preview */}
                <div
                  className="rounded-xl p-3 border flex flex-col gap-2"
                  style={{
                    backgroundColor: t.canvasHex,
                    borderColor: t.isDark ? '#304160' : 'rgba(0,0,0,0.1)',
                  }}
                >
                  <div
                    className="rounded-lg p-2 flex items-center justify-between"
                    style={{ backgroundColor: t.surfaceHex }}
                  >
                    <div className="space-y-1">
                      <div
                        className="h-2 w-16 rounded-full"
                        style={{ backgroundColor: t.inkHex, opacity: 0.85 }}
                      />
                      <div
                        className="h-1.5 w-24 rounded-full"
                        style={{ backgroundColor: t.inkHex, opacity: 0.45 }}
                      />
                    </div>
                    <div
                      className="w-5 h-5 rounded-md flex items-center justify-center"
                      style={{ backgroundColor: t.accentHex }}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                      {t.name}
                    </span>
                    {active && (
                      <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                        Aktif
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] font-medium text-teal-700 dark:text-teal-400 mt-0.5">
                    {t.scientificTag}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-1.5">
                    {t.description}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                Önerilen: <span className="font-medium text-slate-700 dark:text-slate-300">{t.bestFor}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 20-20-20 Ophthalmology Eye Rest Rule Bar */}
      <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Timer className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
            20-20-20 Göz Dinlendirme Kuralı
          </div>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Göz hekimlerinin önerdiği bu kurala göre her 20 dakikada bir 20 saniye boyunca 6 metre uzağa bakmak göz odak kaslarını rahatlatır.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {restSeconds !== null ? (
            <div className="inline-flex items-center gap-2 rounded-xl bg-teal-600 text-white px-4 py-2 text-xs font-semibold tabular-nums min-h-[40px]">
              <span>Uzağa bak: {restSeconds} sn</span>
              <button
                type="button"
                onClick={() => setRestSeconds(null)}
                className="underline opacity-90 hover:opacity-100"
              >
                Bitir
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRestSeconds(20)}
              className="rounded-xl bg-teal-600 hover:bg-teal-700 px-3.5 py-2 text-xs font-semibold text-white min-h-[40px] whitespace-nowrap"
            >
              20 sn Göz Molası Başlat
            </button>
          )}
          <button
            type="button"
            onClick={toggleEyeRestReminder}
            className={`rounded-xl border px-3.5 py-2 text-xs font-semibold min-h-[40px] whitespace-nowrap transition-colors ${
              eyeReminderOn
                ? 'border-teal-600/50 bg-teal-50/70 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-400'
            }`}
          >
            Hatırlatıcı: {eyeReminderOn ? 'Açık' : 'Kapalı'}
          </button>
        </div>
      </div>
    </section>
  );
};
