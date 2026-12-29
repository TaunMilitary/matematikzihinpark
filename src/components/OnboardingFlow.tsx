import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Compass, ShieldCheck, Sparkles, XCircle } from 'lucide-react';
import { GradeLevel } from '../models/types';
import { AVATAR_CATALOG } from '../data/gamificationAndGames';
import { DIAGNOSTIC_QUESTIONS } from '../data/questionBank';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { EyeThemePicker } from './EyeThemePicker';
import { ResilientImage } from './SharedUI';

export const OnboardingFlow: React.FC = () => {
  const { completeOnboarding, switchDataMode } = useZihinPark();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [nickname, setNickname] = useState('');
  const [grade, setGrade] = useState<GradeLevel>(7);
  const [avatarId, setAvatarId] = useState('av_astro');
  const [dailyGoal, setDailyGoal] = useState(35);

  const [mathAnswers, setMathAnswers] = useState<Record<string, number>>({});
  const [fenAnswers, setFenAnswers] = useState<Record<string, number>>({});

  const starterAvatars = AVATAR_CATALOG.filter((a) => a.slot === 'avatar' && a.starCost === 0);

  const computeScore = (
    list: { id: string; correctIndex: number }[],
    answers: Record<string, number>
  ) => {
    const correct = list.filter((q) => answers[q.id] === q.correctIndex).length;
    return Math.round((correct / list.length) * 100);
  };

  const handleFinish = () => {
    const mathDiagPercent = computeScore(DIAGNOSTIC_QUESTIONS.matematik, mathAnswers);
    const fenDiagPercent = computeScore(DIAGNOSTIC_QUESTIONS.fen, fenAnswers);
    completeOnboarding({
      nickname: nickname.trim() || 'Kaşif',
      grade,
      avatarId,
      dailyGoalMinutes: dailyGoal,
      mathDiagPercent,
      fenDiagPercent,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-8 px-4">
      <div className="mx-auto w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Visual Editorial Welcome Panel */}
        <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-[#0F1D3A] text-white flex flex-col justify-between border border-slate-800">
          <div className="relative h-52 lg:h-60">
            <ResilientImage
              src="/src/assets/images/hero_zihinpark_discovery_1796482587674.jpg"
              alt="ZihinPark Keşif Stüdyosu"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D3A] via-[#0F1D3A]/40 to-transparent" />
            <div className="absolute bottom-4 left-5 right-5">
              <p className="text-xs font-medium text-teal-300">
                2026–2027 Türkiye Yüzyılı Maarif Modeli
              </p>
              <h1 className="font-display text-2xl font-bold tracking-tight mt-0.5">
                ZihinPark’a Hoş Geldin
              </h1>
            </div>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              Ezber yok: Matematiği kavrayarak, Fen Bilimlerini sanal laboratuvarda deneyerek ve yapay zekâ öğretmenin Zeki ile adım adım keşfederek öğren!
            </p>
            <div className="flex items-start gap-2.5 text-xs text-slate-300 pt-2 border-t border-white/10">
              <ShieldCheck className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <span>
                Gizliliğin önceliğimizdir: Gerçek adın, telefon numaran veya adresin istenmez. Verilerin cihazında güvenle saklanır.
              </span>
            </div>
            <button
              type="button"
              onClick={() => switchDataMode('demo')}
              className="w-full rounded-xl border border-white/20 py-2.5 text-xs font-medium text-slate-200 hover:bg-white/10 transition-colors min-h-[42px]"
            >
              Örnek Test Profiliyle Hemen İncele
            </button>
          </div>
        </div>

        {/* Multi-Step Interactive Setup Card */}
        <div className="lg:col-span-7 rounded-3xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 flex flex-col justify-between shadow-sm">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">
                  Adım {step} / 4
                </span>
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span>
                  {step === 1 && 'Seni Tanıyalım'}
                  {step === 2 && 'Matematik Başlangıç Keşfi'}
                  {step === 3 && 'Fen Bilimleri Başlangıç Keşfi'}
                  {step === 4 && 'Günlük Hedef & Haritan'}
                </span>
              </div>
              <EyeThemePicker variant="compact" />
            </div>
            <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-6">
              <div
                className="h-full rounded-full bg-teal-600 transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>

            {/* STEP 1: Profile */}
            {step === 1 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Öğrenme profilini oluşturalım
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Yalnızca bir takma ad ve avatar seçmen yeterli.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="nickname-input"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Takma Adın
                  </label>
                  <input
                    id="nickname-input"
                    type="text"
                    maxLength={24}
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    placeholder="Örn: YıldızKaşifi, Deniz7B, Mert..."
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-base text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Sınıf Seviyen
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {([5, 6, 7, 8] as GradeLevel[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGrade(g)}
                        className={`rounded-xl border py-2.5 text-sm font-semibold transition-colors min-h-[44px] ${
                          grade === g
                            ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {g}. Sınıf
                      </button>
                    ))}
                  </div>
                  {grade !== 7 && (
                    <p className="text-xs text-amber-700 dark:text-amber-400 mt-2">
                      İlk sürümde 7. sınıf Matematik ve Fen Bilimleri içeriği tam aktif. 5, 6 ve 8. sınıf yapıları hazır mimaride yer alır ve şu an 7. sınıf keşif haritası üzerinden deneyimleyebilirsin.
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
                    Avatarını Seç
                  </span>
                  <div className="grid grid-cols-3 gap-3">
                    {starterAvatars.map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setAvatarId(av.id)}
                        className={`rounded-2xl border p-3 flex flex-col items-center gap-2 transition-all min-h-[92px] ${
                          avatarId === av.id
                            ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40'
                            : 'border-slate-200 dark:border-slate-800 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-3xl" role="img" aria-hidden="true">
                          {av.symbol}
                        </span>
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200 text-center">
                          {av.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Math Diagnostic */}
            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Matematik Başlangıç Keşfi (3 Kısa Soru)
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Not verilmez! Yalnızca sana en uygun başlangıç noktasını belirlemek için.
                  </p>
                </div>
                {DIAGNOSTIC_QUESTIONS.matematik.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {idx + 1}. {q.text}
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const answered = mathAnswers[q.id] !== undefined;
                        const isPicked = mathAnswers[q.id] === oIdx;
                        const isRight = oIdx === q.correctIndex;
                        const showSolidGreen = isPicked && isRight;
                        const showSolidRed = isPicked && !isRight;
                        const showHintGreen = answered && !isPicked && isRight;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={answered}
                            onClick={() => setMathAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`rounded-lg border-2 py-2 px-3 text-sm font-semibold min-h-[42px] transition-all flex items-center justify-center gap-1.5 ${
                              showSolidGreen
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : showSolidRed
                                ? 'border-red-600 bg-red-600 text-white'
                                : showHintGreen
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                                : 'border-slate-200 dark:border-slate-700 bg-surface dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                            }`}
                          >
                            <span>{opt}</span>
                            {showSolidGreen && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                            {showSolidRed && <XCircle className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* STEP 3: Science Diagnostic */}
            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Fen Bilimleri Başlangıç Keşfi (3 Kısa Soru)
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Tahmin etmekten çekinme, her cevap öğrenme haritanı akıllıca şekillendirir.
                  </p>
                </div>
                {DIAGNOSTIC_QUESTIONS.fen.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 space-y-2.5"
                  >
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {idx + 1}. {q.text}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const answered = fenAnswers[q.id] !== undefined;
                        const isPicked = fenAnswers[q.id] === oIdx;
                        const isRight = oIdx === q.correctIndex;
                        const showSolidGreen = isPicked && isRight;
                        const showSolidRed = isPicked && !isRight;
                        const showHintGreen = answered && !isPicked && isRight;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={answered}
                            onClick={() => setFenAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`rounded-lg border-2 py-2 px-3 text-sm text-left font-semibold min-h-[42px] transition-all flex items-center justify-between gap-2 ${
                              showSolidGreen
                                ? 'border-emerald-600 bg-emerald-600 text-white'
                                : showSolidRed
                                ? 'border-red-600 bg-red-600 text-white'
                                : showHintGreen
                                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                                : 'border-slate-200 dark:border-slate-700 bg-surface dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                            }`}
                          >
                            <span>{opt}</span>
                            {showSolidGreen && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                            {showSolidRed && <XCircle className="w-4 h-4 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* STEP 4: Daily Goal & Personalized Map Preview */}
            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Günlük Çalışma Hedefin
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Kısa ve düzenli çalışma, uzun ve yorucu çalışmadan çok daha kalıcıdır.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[20, 35, 45, 60].map((min) => (
                    <button
                      key={min}
                      type="button"
                      onClick={() => setDailyGoal(min)}
                      className={`rounded-2xl border p-3.5 text-center transition-all min-h-[76px] ${
                        dailyGoal === min
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="font-display text-xl font-bold tabular-nums">{min} dk</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {min === 20 ? 'Hafif' : min === 35 ? 'Dengeli' : min === 45 ? 'Güçlü' : 'Derin'}
                      </div>
                    </button>
                  ))}
                </div>

                <div className="rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                    <Compass className="w-4 h-4 text-teal-600" />
                    <span>Kişiselleştirilmiş Öğrenme Haritan Hazırlandı</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Matematik başlangıç keşfin:{' '}
                    <strong className="text-slate-900 dark:text-white tabular-nums">
                      %{computeScore(DIAGNOSTIC_QUESTIONS.matematik, mathAnswers)}
                    </strong>{' '}
                    · Fen Bilimleri başlangıç keşfin:{' '}
                    <strong className="text-slate-900 dark:text-white tabular-nums">
                      %{computeScore(DIAGNOSTIC_QUESTIONS.fen, fenAnswers)}
                    </strong>
                    . İlk önerilen başlangıç durağın haritanda işaretlendi!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-3 pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 min-h-[44px]"
              >
                Geri
              </button>
            ) : (
              <span />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-teal-500 transition-colors min-h-[44px]"
              >
                Devam Et
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors min-h-[44px]"
              >
                <Sparkles className="w-4 h-4" />
                ZihinPark’a Başla
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
