import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  Clock,
  GraduationCap,
  Play,
  RefreshCw,
  Timer,
} from 'lucide-react';
import { ExamResult, QuestionItem, SubjectId } from '../models/types';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { QuestionCardInteractive } from './SharedUI';

// ============================================================================
// 1. EXAM CENTER & LGS SKILLS VIEW
// ============================================================================
interface ExamCenterProps {
  initialMode?: 'menu' | 'gunluk_mini' | 'lgs_beceri';
  onBack: () => void;
  onAskZeki: (prompt: string) => void;
}

export const ExamCenterView: React.FC<ExamCenterProps> = ({
  initialMode = 'menu',
  onBack,
  onAskZeki,
}) => {
  const { state, publishedQuestions, recordQuestionAttempt, saveExamResult } = useZihinPark();

  const [activeExam, setActiveExam] = useState<{
    title: string;
    mode: ExamResult['mode'];
    subject: SubjectId | 'karma';
    questions: QuestionItem[];
    timeLimitSec: number;
  } | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [remainingSec, setRemainingSec] = useState(0);
  const [results, setResults] = useState<
    { question: QuestionItem; isCorrect: boolean; userAnswer: string }[]
  >([]);
  const [finishedResult, setFinishedResult] = useState<ExamResult | null>(null);

  const startExam = (
    title: string,
    mode: ExamResult['mode'],
    subject: SubjectId | 'karma',
    count: number,
    timeLimitSec: number,
    lgsOnly = false
  ) => {
    let pool = publishedQuestions.filter((q) => {
      if (lgsOnly) return Boolean(q.isLgsSkill || q.difficulty === 'Yeni Nesil');
      if (subject !== 'karma') return q.subject === subject;
      return true;
    });

    // Prioritize unseen questions so questions aren't repetitively recycled
    const unseen = pool.filter((q) => !state.answeredQuestionIds.includes(q.id));
    const seen = pool.filter((q) => state.answeredQuestionIds.includes(q.id));
    pool = [...unseen, ...seen].slice(0, Math.min(count, pool.length));

    setActiveExam({ title, mode, subject, questions: pool, timeLimitSec });
    setCurrentIdx(0);
    setRemainingSec(timeLimitSec);
    setResults([]);
    setFinishedResult(null);
  };

  useEffect(() => {
    if (initialMode === 'gunluk_mini') {
      startExam('Günlük Mini Test (Karma)', 'gunluk_mini', 'karma', 5, 300, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode]);

  useEffect(() => {
    if (!activeExam || finishedResult) return;
    if (remainingSec <= 0) {
      finalizeExam();
      return;
    }
    const timer = setInterval(() => setRemainingSec((s) => s - 1), 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeExam, remainingSec, finishedResult]);

  const finalizeExam = (
    overrideResults?: { question: QuestionItem; isCorrect: boolean; userAnswer: string }[]
  ) => {
    if (!activeExam) return;
    const finalList = overrideResults ?? results;
    const correctCount = finalList.filter((r) => r.isCorrect).length;
    const totalQuestions = activeExam.questions.length;
    const outcomeBreakdown: Record<string, { correct: number; total: number }> = {};

    for (const q of activeExam.questions) {
      if (!outcomeBreakdown[q.outcomeCode]) {
        outcomeBreakdown[q.outcomeCode] = { correct: 0, total: 0 };
      }
      outcomeBreakdown[q.outcomeCode].total += 1;
    }
    for (const r of finalList) {
      if (r.isCorrect && outcomeBreakdown[r.question.outcomeCode]) {
        outcomeBreakdown[r.question.outcomeCode].correct += 1;
      }
    }

    const examResult: ExamResult = {
      id: `exam-${Date.now()}`,
      title: activeExam.title,
      mode: activeExam.mode,
      subject: activeExam.subject,
      date: new Date().toISOString(),
      totalQuestions,
      correctCount,
      wrongCount: totalQuestions - correctCount,
      durationSeconds: Math.max(10, activeExam.timeLimitSec - remainingSec),
      scorePercent: totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0,
      outcomeBreakdown,
    };

    saveExamResult(examResult);
    setFinishedResult(examResult);
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (finishedResult) {
    return (
      <div className="space-y-5">
        <button
          type="button"
          onClick={() => {
            setActiveExam(null);
            setFinishedResult(null);
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
        >
          <ArrowLeft className="w-4 h-4" />
          Sınav Merkezine Dön
        </button>

        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Ayrıntılı Sınav Sonuç Analizi
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {finishedResult.title}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500">Başarı Oranı</div>
              <div className="font-display text-2xl font-bold text-teal-600 tabular-nums mt-1">
                %{finishedResult.scorePercent}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500">Doğru</div>
              <div className="font-display text-2xl font-bold text-emerald-600 tabular-nums mt-1">
                {finishedResult.correctCount}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500">Yanlış / Boş</div>
              <div className="font-display text-2xl font-bold text-amber-600 tabular-nums mt-1">
                {finishedResult.wrongCount}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
              <div className="text-xs text-slate-500">Kullanılan Süre</div>
              <div className="font-display text-2xl font-bold text-slate-900 dark:text-white tabular-nums mt-1">
                {formatClock(finishedResult.durationSeconds)}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Öğrenme Çıktısı Bazlı Analiz
            </h3>
            {Object.entries(finishedResult.outcomeBreakdown).map(([code, stat]) => {
              const pct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div
                  key={code}
                  className="flex items-center justify-between text-xs py-2 border-b border-slate-100 dark:border-slate-800"
                >
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-300">
                    {code}
                  </span>
                  <span className="tabular-nums text-slate-600 dark:text-slate-400">
                    {stat.correct}/{stat.total} doğru (%{pct})
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (activeExam) {
    const q = activeExam.questions[currentIdx];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0F1D3A] text-white px-5 py-3.5">
          <div>
            <p className="text-xs text-teal-300">{activeExam.title}</p>
            <p className="text-sm font-semibold tabular-nums">
              Soru {currentIdx + 1} / {activeExam.questions.length}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-amber-300 tabular-nums">
              <Timer className="w-4 h-4" />
              {formatClock(remainingSec)}
            </span>
            <button
              type="button"
              onClick={() => finalizeExam()}
              className="rounded-lg bg-white/15 hover:bg-white/25 px-3 py-1.5 text-xs font-semibold"
            >
              Sınavı Bitir
            </button>
          </div>
        </div>

        {q && (
          <QuestionCardInteractive
            key={q.id}
            question={q}
            onAnswered={(isCorrect, userAnswer) => {
              recordQuestionAttempt({ question: q, userAnswer, isCorrect });
              const updated = [...results, { question: q, isCorrect, userAnswer }];
              setResults(updated);
            }}
            onAskZeki={(item) =>
              onAskZeki(`Sınav hazırlık sorusunda ipucu verir misin? "${item.questionText}"`)
            }
            showNextButton
            onNext={() => {
              if (currentIdx + 1 < activeExam.questions.length) {
                setCurrentIdx((i) => i + 1);
              } else {
                finalizeExam();
              }
            }}
            nextLabel={
              currentIdx + 1 < activeExam.questions.length ? 'Sonraki Soru' : 'Sonuçları Gör'
            }
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Geri Dön
      </button>

      {initialMode === 'lgs_beceri' ? (
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-violet-200 dark:border-violet-900 p-6 space-y-5">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-950/60 text-violet-700 dark:text-violet-400 flex items-center justify-center shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-violet-700 dark:text-violet-400">
                Ayrı Gelişim Alanı · Zorunlu Değildir
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                7. Sınıflar İçin LGS Beceri Gelişimi
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                Bu bölümde 8. sınıf ileri konuları zorla yüklenmez! Yalnızca 7. sınıf bilgilerinle okuduğunu anlama, tablo-grafik yorumlama, çok adımlı problem çözme, bilimsel çıkarım ve zaman yönetimi becerilerini geliştirirsin.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            {[
              'Grafik ve Tablo Yorumlama',
              'Çok Adımlı Akıl Yürütme',
              'Kontrollü Deney ve Bilimsel Çıkarım',
            ].map((skill) => (
              <div
                key={skill}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3.5 font-semibold text-slate-800 dark:text-slate-200"
              >
                {skill}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() =>
              startExam('LGS Beceri Temelli Mini Deneme', 'lgs_beceri', 'karma', 6, 600, true)
            }
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 px-6 py-3 text-sm font-semibold text-white min-h-[46px]"
          >
            <Play className="w-4 h-4 fill-current" />
            Beceri Temelli Denemeyi Başlat (10 dk)
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              7. Sınıf Yazılı Hazırlık ve Deneme Sınavları
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Süreli denemelerle okul yazılılarına hazırlan, öğrenme çıktısı bazlı ayrıntılı analizini gör.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: '7. Sınıf Matematik Yazılı Provası',
                desc: 'Rasyonel sayılar, cebir, denklem ve orantı karma sınavı (8 soru · 12 dk).',
                action: () =>
                  startExam('7. Sınıf Matematik Yazılı Provası', 'yazili_hazirlik', 'matematik', 8, 720),
              },
              {
                title: '7. Sınıf Fen Bilimleri Yazılı Provası',
                desc: 'Uzay, kuvvet-enerji, sistemler, optik, atom ve elektrik (8 soru · 12 dk).',
                action: () =>
                  startExam('7. Sınıf Fen Bilimleri Yazılı Provası', 'yazili_hazirlik', 'fen', 8, 720),
              },
              {
                title: 'Dönemlik Karma Tekrar Denemesi',
                desc: 'Matematik ve Fen Bilimlerinden karışık 10 soruluk süreli deneme (15 dk).',
                action: () =>
                  startExam('Dönemlik Karma Tekrar Denemesi', 'donemlik_tekrar', 'karma', 10, 900),
              },
              {
                title: 'Günlük Hızlı Mini Test',
                desc: '5 soruluk kısa pekiştirme testi (+15 XP · 5 dk).',
                action: () =>
                  startExam('Günlük Mini Test', 'gunluk_mini', 'karma', 5, 300),
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{card.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={card.action}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F1D3A] dark:bg-teal-600 hover:bg-slate-800 dark:hover:bg-teal-500 py-2.5 px-4 text-xs font-semibold text-white min-h-[42px]"
                >
                  <Clock className="w-4 h-4" />
                  Sınavı Başlat
                </button>
              </div>
            ))}
          </div>

          {state.examHistory.length > 0 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Geçmiş Deneme Sonuçların
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {state.examHistory.slice(0, 6).map((ex) => (
                  <div
                    key={ex.id}
                    className="py-2.5 flex items-center justify-between text-xs gap-2"
                  >
                    <div>
                      <div className="font-semibold text-slate-900 dark:text-white">{ex.title}</div>
                      <div className="text-slate-500">
                        {new Date(ex.date).toLocaleDateString('tr-TR')} · {ex.correctCount}/
                        {ex.totalQuestions} doğru
                      </div>
                    </div>
                    <span className="font-mono font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                      %{ex.scorePercent}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// 2. MISTAKES JOURNAL & WEAK TOPICS VIEW
// ============================================================================
export const MistakesJournalView: React.FC<{
  onBack: () => void;
  onOpenTopic: (topicId: string) => void;
  onAskZeki: (prompt: string) => void;
}> = ({ onBack, onOpenTopic, onAskZeki }) => {
  const {
    state,
    allQuestions,
    weakTopics,
    recordQuestionAttempt,
    resolveMistake,
  } = useZihinPark();

  const [retryingMistakeId, setRetryingMistakeId] = useState<string | null>(null);

  const unresolved = state.mistakes.filter((m) => !m.resolved);
  const resolved = state.mistakes.filter((m) => m.resolved);

  const activeMistake = unresolved.find((m) => m.id === retryingMistakeId);
  const activeQuestion = activeMistake
    ? allQuestions.find((q) => q.id === activeMistake.questionId)
    : undefined;

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Geri Dön
      </button>

      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Yanlışlarımı Öğreniyorum ve Zayıf Konularım
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Her hata, öğrenmek için harika bir fırsattır. Yanlışlarını tekrar çözerek +15 Bonus XP kazan!
        </p>
      </div>

      {/* Inline Retrying Modal Card */}
      {activeMistake && activeQuestion && (
        <div className="space-y-3">
          {activeMistake.wrongCount >= 2 && (
            <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-4 text-xs text-amber-950 dark:text-amber-200 space-y-1">
              <div className="font-bold">
                Tekrarlanan Hata Tespiti ({activeMistake.wrongCount} kez) — Kısa Öğretici Hatırlatma:
              </div>
              <p>
                Bu soruda sık düşülen tuzak: <strong>{activeMistake.probableReason}</strong>. İpucu: {activeQuestion.hint}
              </p>
            </div>
          )}
          <QuestionCardInteractive
            key={`retry-${activeMistake.id}`}
            question={activeQuestion}
            onAnswered={(ok, ans) => {
              recordQuestionAttempt({
                question: activeQuestion,
                userAnswer: ans,
                isCorrect: ok,
                isMistakeRetry: true,
              });
              if (ok) {
                resolveMistake(activeMistake.id);
                setRetryingMistakeId(null);
              }
            }}
            onAskZeki={(q) =>
              onAskZeki(`Daha önce yanlış yaptığım bu soruyu anlamama yardım eder misin? "${q.questionText}"`)
            }
          />
          <button
            type="button"
            onClick={() => setRetryingMistakeId(null)}
            className="text-xs font-medium text-slate-500 hover:underline"
          >
            Tekrar çözmeyi kapat
          </button>
        </div>
      )}

      {/* Unresolved Mistakes */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
          Tekrar Çözülmeyi Bekleyen Hatalar ({unresolved.length})
        </h3>
        {unresolved.length === 0 ? (
          <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center text-sm text-slate-600 dark:text-slate-400">
            Harika! Şu an bekleyen yanlış kaydın bulunmuyor.
          </div>
        ) : (
          <div className="space-y-3">
            {unresolved.map((m) => {
              const q = allQuestions.find((item) => item.id === m.questionId);
              return (
                <div
                  key={m.id}
                  className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <span className="font-semibold text-amber-700 dark:text-amber-400">
                        {m.topicTitle}
                      </span>
                      <span>·</span>
                      <span className="font-mono">{m.outcomeCode}</span>
                      <span>·</span>
                      <span className="tabular-nums">{m.wrongCount} kez yanlış</span>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {q?.questionText ?? 'Soru metni'}
                  </p>
                  <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                    <p>
                      <strong>Muhtemel Hata Nedeni:</strong> {m.probableReason}
                    </p>
                    <p>
                      <strong>Öneri:</strong> {m.retryRecommendation}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setRetryingMistakeId(m.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 px-4 py-2 text-xs font-semibold text-white min-h-[40px]"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Yeniden Çöz (+15 Bonus XP)
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenTopic(m.topicId)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 min-h-[40px]"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      Konuyu Tekrar Et
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Weak Topics Summary */}
      {weakTopics.length > 0 && (
        <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
          <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Güçlendirilmesi Gereken Konular
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {weakTopics.map((t) => (
              <div
                key={t.id}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-mono text-slate-500">{t.outcome.code}</div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {t.topicTitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTopic(t.id)}
                  className="rounded-lg bg-[#0F1D3A] dark:bg-teal-600 px-3 py-2 text-xs font-semibold text-white shrink-0"
                >
                  Çalış
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {resolved.length > 0 && (
        <p className="text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          Şimdiye kadar {resolved.length} hatanı başarıyla düzelttin!
        </p>
      )}
    </div>
  );
};

// ============================================================================
// 3. DAILY STUDY PLAN & SPACED REPETITION SCHEDULE VIEW
// ============================================================================
export const StudyPlanView: React.FC<{
  onBack: () => void;
  onLaunchAction: (view: 'math_world' | 'science_lab' | 'daily_mini_test' | 'mistakes_journal') => void;
}> = ({ onBack, onLaunchAction }) => {
  const { state, dueReviewTopics, todayStudyMinutes, publishedTopics } = useZihinPark();
  const dur = state.parentSettings.preferredSessionMinutes;
  const totalPlanMin =
    dur.mathLearn + dur.mathPractice + dur.breakMinutes + dur.scienceLab + dur.miniTest + dur.review;

  const blocks = [
    { title: 'Matematik Konu Anlatımı', minutes: dur.mathLearn, action: () => onLaunchAction('math_world'), tag: 'Matematik' },
    { title: 'Matematik Soru Çözümü', minutes: dur.mathPractice, action: () => onLaunchAction('math_world'), tag: 'Uygulama' },
    { title: 'Göz ve Zihin Molası (Su iç, esne)', minutes: dur.breakMinutes, action: null, tag: 'Sağlıklı Mola' },
    { title: 'Fen Bilimleri & Sanal Laboratuvar', minutes: dur.scienceLab, action: () => onLaunchAction('science_lab'), tag: 'Fen Bilimleri' },
    { title: 'Günlük Mini Test', minutes: dur.miniTest, action: () => onLaunchAction('daily_mini_test'), tag: 'Ölçme' },
    { title: 'Aralıklı Tekrar & Hata Kontrolü', minutes: dur.review, action: () => onLaunchAction('mistakes_journal'), tag: 'Kalıcılık' },
  ];

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300"
      >
        <ArrowLeft className="w-4 h-4" />
        Geri Dön
      </button>

      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Esnek Günlük Program · Ekran Dostu
            </p>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Bugünün Çalışma Planı
            </h2>
          </div>
          <div className="text-right text-xs text-slate-500 tabular-nums">
            <div>Bugün: <strong>{todayStudyMinutes} dk</strong> / {state.parentSettings.dailyGoalMinutes} dk hedef</div>
            <div>Plan Toplamı: {totalPlanMin} dk (Veli panelinden düzenlenebilir)</div>
          </div>
        </div>

        <div className="space-y-2.5">
          {blocks.map((b, idx) => (
            <div
              key={b.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-slate-400 w-5">{idx + 1}.</span>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    {b.title}
                  </div>
                  <div className="text-xs text-slate-500">
                    {b.tag} · {b.minutes} dakika
                  </div>
                </div>
              </div>
              {b.action && (
                <button
                  type="button"
                  onClick={b.action}
                  className="rounded-lg bg-[#0F1D3A] dark:bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white shrink-0 min-h-[38px]"
                >
                  Başla
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Spaced Repetition Calendar */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3">
        <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
          <CalendarClock className="w-5 h-5 text-teal-600" />
          Akıllı Tekrar ve Unutma Önleme Takvimi
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          ZihinPark, çalıştığın konuları aynı gün → 1 gün → 3 gün → 7 gün → 14 gün aralıklarıyla başarısına göre dinamik olarak tekrar hatırlatır.
        </p>
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {publishedTopics.map((topic) => {
            const tp = state.topicProgress[topic.id];
            const isDue = dueReviewTopics.some((d) => d.id === topic.id);
            return (
              <div key={topic.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">
                    {topic.topicTitle}
                  </div>
                  <div className="text-slate-500">
                    {tp
                      ? `Tekrar Aşaması: ${tp.reviewStage + 1}/5 · Ustalık: %${tp.masteryScore}`
                      : 'Henüz başlanmadı'}
                  </div>
                </div>
                <span
                  className={`font-medium shrink-0 ${
                    isDue
                      ? 'text-amber-600 dark:text-amber-400'
                      : tp
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-400'
                  }`}
                >
                  {isDue
                    ? 'Bugün Tekrar Et'
                    : tp
                    ? new Date(tp.nextReviewAt).toLocaleDateString('tr-TR')
                    : '—'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
