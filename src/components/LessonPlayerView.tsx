import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  Bot,
  CheckCircle2,
  FlaskConical,
  Lightbulb,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { QuestionItem, TopicUnit } from '../models/types';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { QuestionCardInteractive } from './SharedUI';
import { VirtualScienceLab } from './VirtualScienceLab';

interface LessonPlayerProps {
  topic: TopicUnit;
  onBack: () => void;
  onAskZekiWithContext: (prompt: string) => void;
}

const MATH_STAGE_NAMES = [
  '1. Keşfet',
  '2. Öğren',
  '3. Birlikte Çözelim',
  '4. Ben Çözeyim',
  '5. Ustalaş',
];

const SCIENCE_STAGE_NAMES = [
  '1. Merak Et',
  '2. Tahmin Et',
  '3. Deneyimle',
  '4. Gözlem Yap',
  '5. Açıkla',
  '6. Öğren',
  '7. Test Et',
];

export const LessonPlayerView: React.FC<LessonPlayerProps> = ({
  topic,
  onBack,
  onAskZekiWithContext,
}) => {
  const {
    state,
    publishedQuestions,
    completeLessonStage,
    recordQuestionAttempt,
    completeVirtualExperiment,
  } = useZihinPark();

  const isMath = topic.subject === 'matematik';
  const stageNames = isMath ? MATH_STAGE_NAMES : SCIENCE_STAGE_NAMES;
  const totalStages = stageNames.length;
  const progress = state.topicProgress[topic.id];
  const completedStages = progress?.completedStages ?? [];

  const [currentStage, setCurrentStage] = useState(1);

  // Math Stage 1 starter state
  const [starterChoice, setStarterChoice] = useState<number | null>(null);
  // Math Stage 3 guided step state
  const [guidedIndex, setGuidedIndex] = useState(0);
  const [guidedChoice, setGuidedChoice] = useState<number | null>(null);
  const [guidedWrongCount, setGuidedWrongCount] = useState(0);
  // Practice question index
  const [qIdx, setQIdx] = useState(0);
  const [masteryCorrect, setMasteryCorrect] = useState(0);
  const [masteryAnswered, setMasteryAnswered] = useState(0);

  // Science Stage 2 prediction
  const [predictionChoice, setPredictionChoice] = useState<number | null>(null);
  // Science Stage 4 checklist
  const [checkedObs, setCheckedObs] = useState<Record<number, boolean>>({});

  const topicQuestions: QuestionItem[] = publishedQuestions.filter(
    (q) => q.topicId === topic.id
  );

  const advanceStage = (stageDone: number) => {
    completeLessonStage(topic.id, stageDone, totalStages);
    if (stageDone < totalStages) {
      setCurrentStage(stageDone + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white min-h-[40px]"
        >
          <ArrowLeft className="w-4 h-4" />
          Konu Haritasına Dön
        </button>
        <button
          type="button"
          onClick={() =>
            onAskZekiWithContext(
              `7. sınıf ${isMath ? 'Matematik' : 'Fen Bilimleri'} "${topic.topicTitle}" (${topic.outcome.code}) konusunda bana yardımcı olur musun?`
            )
          }
          className="inline-flex items-center gap-2 rounded-xl bg-violet-600 hover:bg-violet-700 px-3.5 py-2 text-xs font-semibold text-white min-h-[40px]"
        >
          <Bot className="w-4 h-4" />
          Zeki Öğretmene Sor
        </button>
      </div>

      {/* Topic Metadata Header */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="font-semibold text-teal-700 dark:text-teal-400">
            {topic.themeOrUnit}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{topic.outcome.code}</span>
          <span aria-hidden="true">·</span>
          <span>~{topic.estimatedMinutes} dk</span>
          <span aria-hidden="true">·</span>
          <span>
            {topic.outcome.verificationStatus === 'verified_tymm'
              ? 'MEB TYMM Doğrulandı'
              : 'Resmî PDF Teyidi Önerilir'}
          </span>
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
          {topic.topicTitle}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
          <strong>Öğrenme Çıktısı:</strong> {topic.outcome.title}
        </p>

        {/* Stage Stepper */}
        <div className="mt-5 flex items-center gap-1.5 overflow-x-auto pb-1">
          {stageNames.map((label, idx) => {
            const stageNum = idx + 1;
            const isActive = currentStage === stageNum;
            const isDone = completedStages.includes(stageNum);
            return (
              <button
                key={label}
                type="button"
                onClick={() => setCurrentStage(stageNum)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#0F1D3A] dark:bg-teal-600 text-white'
                    : isDone
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ================================================================= */}
      {/* 5-STAGE MATH CONTENT                                              */}
      {/* ================================================================= */}
      {isMath && topic.mathStages && (
        <>
          {/* STAGE 1: KEŞFET */}
          {currentStage === 1 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  Aşama 1 · Keşfet
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {topic.mathStages.kesfet.hookQuestion}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Günlük Hayattan Örnek
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {topic.mathStages.kesfet.dailyLifeExample}
                  </p>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Neden Öğreniyoruz?
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {topic.mathStages.kesfet.whyLearn}
                  </p>
                </div>
              </div>

              {/* Interactive Starter Question */}
              <div className="rounded-xl border border-teal-200 dark:border-teal-900 bg-teal-50/40 dark:bg-teal-950/20 p-4 space-y-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Keşif Sorusu: {topic.mathStages.kesfet.interactiveStarter.question}
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {topic.mathStages.kesfet.interactiveStarter.options.map((opt, idx) => {
                    const picked = starterChoice === idx;
                    const isRight = idx === topic.mathStages!.kesfet.interactiveStarter.correctIndex;
                    const showGreen = starterChoice !== null && isRight;
                    const showRed = picked && !isRight;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setStarterChoice(idx)}
                        className={`rounded-xl border-2 py-2.5 px-3 text-sm font-semibold min-h-[44px] transition-all flex items-center justify-between gap-2 ${
                          showGreen
                            ? 'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                            : showRed
                            ? 'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100'
                            : 'border-slate-200 dark:border-slate-700 bg-surface dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                        }`}
                      >
                        <span>{opt}</span>
                        {showGreen && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                        {showRed && <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
                {starterChoice !== null && (
                  <p className="text-sm text-slate-700 dark:text-slate-300 pt-1">
                    {topic.mathStages.kesfet.interactiveStarter.feedback}
                  </p>
                )}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => advanceStage(1)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  2. Aşamaya Geç (Öğren)
                </button>
              </div>
            </div>
          )}

          {/* STAGE 2: ÖĞREN */}
          {currentStage === 2 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topic.mathStages.ogren.chunks.map((chunk) => (
                  <div
                    key={chunk.title}
                    className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-2.5"
                  >
                    <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      {chunk.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {chunk.content}
                    </p>
                    {chunk.keyFormula && (
                      <div className="rounded-xl bg-slate-900 text-teal-300 font-mono text-xs sm:text-sm px-3.5 py-2.5">
                        {chunk.keyFormula}
                      </div>
                    )}
                    {chunk.visualNote && (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {chunk.visualNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Multiple Solution Methods */}
              <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Farklı Çözüm Yolları
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {topic.mathStages.ogren.solutionMethods.map((method) => (
                    <div
                      key={method.name}
                      className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4"
                    >
                      <p className="text-sm font-semibold text-teal-700 dark:text-teal-400 mb-2">
                        {method.name}
                      </p>
                      <ol className="list-decimal list-inside space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                        {method.steps.map((st) => (
                          <li key={st}>{st}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Mistakes */}
              <div className="rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 p-5 space-y-3">
                <div className="flex items-center gap-2 font-display text-base font-bold text-amber-950 dark:text-amber-200">
                  <AlertCircle className="w-5 h-5 text-amber-600" />
                  Sık Yapılan Hatalara Dikkat
                </div>
                <div className="space-y-2.5">
                  {topic.mathStages.ogren.commonMistakes.map((cm) => (
                    <div key={cm.mistake} className="text-sm space-y-0.5">
                      <p className="text-rose-800 dark:text-rose-300 font-medium">
                        Yanılgı: {cm.mistake}
                      </p>
                      <p className="text-slate-700 dark:text-slate-300">
                        Doğrusu: {cm.correction}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => advanceStage(2)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  3. Aşamaya Geç (Birlikte Çözelim)
                </button>
              </div>
            </div>
          )}

          {/* STAGE 3: BİRLİKTE ÇÖZELİM */}
          {currentStage === 3 && (() => {
            const steps = topic.mathStages.birlikteCozelim.steps;
            const activeStep = steps[guidedIndex];
            const isCorrectStep = guidedChoice === activeStep.correctIndex;

            return (
              <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    Aşama 3 · Birlikte Çözelim (Adım {guidedIndex + 1} / {steps.length})
                  </p>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1">
                    {topic.mathStages.birlikteCozelim.problemText}
                  </h3>
                </div>

                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    {activeStep.prompt}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeStep.options.map((opt, idx) => {
                      const showGreen = guidedChoice === idx && isCorrectStep;
                      const showRed = guidedChoice === idx && !isCorrectStep;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setGuidedChoice(idx);
                            if (idx !== activeStep.correctIndex) {
                              setGuidedWrongCount((c) => c + 1);
                            }
                          }}
                          className={`rounded-xl border-2 p-3 text-left text-sm font-semibold min-h-[44px] transition-all flex items-center justify-between gap-2 ${
                            showGreen
                              ? 'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                              : showRed
                              ? 'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100'
                              : 'border-slate-200 dark:border-slate-700 bg-surface dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-teal-500'
                          }`}
                        >
                          <span>{opt}</span>
                          {showGreen && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                          {showRed && <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {guidedChoice !== null && !isCorrectStep && (
                    <div className="rounded-lg bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2">
                      <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>İpucu ({guidedWrongCount}. deneme):</strong> {activeStep.hintOnWrong}
                      </span>
                    </div>
                  )}

                  {isCorrectStep && (
                    <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/40 p-3 text-sm text-emerald-900 dark:text-emerald-200">
                      <strong>Doğru Adım!</strong> {activeStep.explanation}
                    </div>
                  )}
                </div>

                <div className="flex justify-end">
                  {isCorrectStep && guidedIndex < steps.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setGuidedIndex((i) => i + 1);
                        setGuidedChoice(null);
                        setGuidedWrongCount(0);
                      }}
                      className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                    >
                      Sonraki İşlem Adımı
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!isCorrectStep}
                      onClick={() => advanceStage(3)}
                      className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40 min-h-[44px]"
                    >
                      4. Aşamaya Geç (Ben Çözeyim)
                    </button>
                  )}
                </div>
              </div>
            );
          })()}

          {/* STAGE 4: BEN ÇÖZEYİM */}
          {currentStage === 4 && (
            <div className="space-y-4">
              {topicQuestions.length > 0 ? (
                <>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      Alıştırma Sorusu {Math.min(qIdx + 1, topicQuestions.length)} / {topicQuestions.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => advanceStage(4)}
                      className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      5. Aşamaya (Ustalaş) Geç →
                    </button>
                  </div>
                  <QuestionCardInteractive
                    key={topicQuestions[qIdx % topicQuestions.length].id}
                    question={topicQuestions[qIdx % topicQuestions.length]}
                    onAnswered={(ok, ans) =>
                      recordQuestionAttempt({
                        question: topicQuestions[qIdx % topicQuestions.length],
                        userAnswer: ans,
                        isCorrect: ok,
                      })
                    }
                    onAskZeki={(q) =>
                      onAskZekiWithContext(`Bu soruyu birlikte çözelim mi? Soru: "${q.questionText}"`)
                    }
                    showNextButton
                    onNext={() => {
                      if (qIdx + 1 < topicQuestions.length) {
                        setQIdx((i) => i + 1);
                      } else {
                        advanceStage(4);
                      }
                    }}
                    nextLabel={
                      qIdx + 1 < topicQuestions.length ? 'Sonraki Alıştırma' : 'Ustalaş Aşamasına Geç'
                    }
                  />
                </>
              ) : (
                <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 text-center space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Bu konu için alıştırma soruları tamamlandı.
                  </p>
                  <button
                    type="button"
                    onClick={() => advanceStage(4)}
                    className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    Ustalaş Aşamasına Geç
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STAGE 5: USTALAŞ */}
          {currentStage === 5 && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                      Aşama 5 · Ustalaş & Öğrenme Çıktısı Değerlendirmesi
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Konu Rozeti: {topic.mathStages.ustalasBadgeName}
                    </h3>
                  </div>
                </div>

                {topicQuestions.length > 0 && masteryAnswered < Math.min(2, topicQuestions.length) ? (
                  <QuestionCardInteractive
                    key={`mastery-${topicQuestions[topicQuestions.length - 1 - masteryAnswered]?.id}`}
                    question={topicQuestions[topicQuestions.length - 1 - masteryAnswered]}
                    onAnswered={(ok, ans) => {
                      recordQuestionAttempt({
                        question: topicQuestions[topicQuestions.length - 1 - masteryAnswered],
                        userAnswer: ans,
                        isCorrect: ok,
                      });
                      if (ok) setMasteryCorrect((c) => c + 1);
                      setMasteryAnswered((a) => a + 1);
                    }}
                    onAskZeki={(q) =>
                      onAskZekiWithContext(`Ustalaş sorusunda ipucu verir misin? "${q.questionText}"`)
                    }
                  />
                ) : (
                  <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-5 space-y-3">
                    <div className="flex items-center gap-2 font-display text-lg font-bold text-emerald-900 dark:text-emerald-200">
                      <Sparkles className="w-5 h-5" />
                      Ustalık Değerlendirmesi Tamamlandı!
                    </div>
                    <p className="text-sm text-emerald-800 dark:text-emerald-300">
                      Son değerlendirme doğruluğun: {masteryCorrect} / {Math.max(1, masteryAnswered)}. Konuyu tamamlayarak +20 XP ve aralıklı tekrar takvimini başlatabilirsin.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        completeLessonStage(topic.id, 5, totalStages);
                        onBack();
                      }}
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                    >
                      Konuyu Tamamla & Rozeti Al (+20 XP)
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* ================================================================= */}
      {/* 7-STAGE SCIENCE INQUIRY CONTENT                                   */}
      {/* ================================================================= */}
      {!isMath && topic.scienceStages && (
        <>
          {currentStage === 1 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                1. Adım · Merak Et
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {topic.scienceStages.merakEt.curiosityQuestion}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Günlük Hayat Bağlantısı:</strong> {topic.scienceStages.merakEt.dailyLifeConnection}
              </p>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => advanceStage(1)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  Tahmin Et Aşamasına Geç
                </button>
              </div>
            </div>
          )}

          {currentStage === 2 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                2. Adım · Bilimsel Tahminde Bulun
              </p>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {topic.scienceStages.tahminEt.prompt}
              </h3>
              <div className="space-y-2.5">
                {topic.scienceStages.tahminEt.choices.map((ch, idx) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setPredictionChoice(idx)}
                    className={`w-full text-left rounded-xl border p-3.5 text-sm font-medium min-h-[46px] transition-colors ${
                      predictionChoice === idx
                        ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-900 dark:text-teal-200'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950'
                    }`}
                  >
                    {ch}
                  </button>
                ))}
              </div>
              {predictionChoice !== null && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-700 dark:text-slate-300">
                  <strong>Bilimsel İpucu:</strong> {topic.scienceStages.tahminEt.scientificPreview} Şimdi bunu sanal laboratuvarda bizzat test edelim!
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={predictionChoice === null}
                  onClick={() => advanceStage(2)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-40 min-h-[44px]"
                >
                  Sanal Laboratuvarda Deneyimle
                </button>
              </div>
            </div>
          )}

          {currentStage === 3 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2 text-teal-700 dark:text-teal-400 text-xs font-semibold">
                <FlaskConical className="w-4 h-4" />
                3. Adım · Deneyimle — {topic.scienceStages.deneyimle.title}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <strong>Deney Görevin:</strong> {topic.scienceStages.deneyimle.experimentTask}
              </p>
              <VirtualScienceLab
                simulationId={topic.scienceStages.deneyimle.simulationId}
                safetyWarning={topic.scienceStages.deneyimle.safetyWarning}
                isCompleted={state.completedExperiments.includes(
                  topic.scienceStages.deneyimle.simulationId
                )}
                onCompleteExperiment={() => {
                  completeVirtualExperiment(
                    topic.scienceStages!.deneyimle.simulationId,
                    topic.scienceStages!.deneyimle.title
                  );
                  advanceStage(3);
                }}
              />
            </div>
          )}

          {currentStage === 4 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                4. Adım · Bilimsel Gözlem Kontrol Listesi
              </p>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Deneyde gözlemlediğin sonuçları işaretle:
              </h3>
              <div className="space-y-2.5">
                {topic.scienceStages.gozlemYap.checkpoints.map((cp, idx) => (
                  <label
                    key={cp}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3.5 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedObs[idx])}
                      onChange={(e) =>
                        setCheckedObs((prev) => ({ ...prev, [idx]: e.target.checked }))
                      }
                      className="mt-1 w-4 h-4 accent-teal-600"
                    />
                    <span className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      {cp}
                    </span>
                  </label>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => advanceStage(4)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  5. Adıma Geç (Açıkla)
                </button>
              </div>
            </div>
          )}

          {currentStage === 5 && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  5. Adım · Bilimsel Açıklama
                </p>
                <p className="text-base text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                  {topic.scienceStages.acikla.coreConcept}
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-300">
                  {topic.scienceStages.acikla.keyFacts.map((fact) => (
                    <li key={fact}>{fact}</li>
                  ))}
                </ul>
              </div>

              {/* Scientist Spotlight */}
              <div className="rounded-2xl bg-[#0F1D3A] text-white p-5 space-y-1.5">
                <p className="text-xs font-semibold text-amber-300">Bilim İnsanlarını Tanıyalım</p>
                <h4 className="font-display text-lg font-bold">
                  {topic.scienceStages.acikla.scientistSpotlight.name} ·{' '}
                  <span className="text-sm font-normal text-slate-300">
                    {topic.scienceStages.acikla.scientistSpotlight.era}
                  </span>
                </h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {topic.scienceStages.acikla.scientistSpotlight.contribution}
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => advanceStage(5)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  6. Adıma Geç (Öğren ve Pekiştir)
                </button>
              </div>
            </div>
          )}

          {currentStage === 6 && (
            <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                6. Adım · Öğrenme Çıktısı Özeti ve Gerçek Dünya
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Unutmaman Gerekenler
                  </h4>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {topic.scienceStages.ogren.summaryPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    Günlük Yaşam Uygulamaları
                  </h4>
                  <ul className="list-disc list-inside space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                    {topic.scienceStages.ogren.realWorldApplications.map((app) => (
                      <li key={app}>{app}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => advanceStage(6)}
                  className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                >
                  7. Adıma Geç (Test Et)
                </button>
              </div>
            </div>
          )}

          {currentStage === 7 && (
            <div className="space-y-4">
              {topicQuestions.length > 0 && qIdx < topicQuestions.length ? (
                <QuestionCardInteractive
                  key={topicQuestions[qIdx].id}
                  question={topicQuestions[qIdx]}
                  onAnswered={(ok, ans) =>
                    recordQuestionAttempt({
                      question: topicQuestions[qIdx],
                      userAnswer: ans,
                      isCorrect: ok,
                    })
                  }
                  onAskZeki={(q) =>
                    onAskZekiWithContext(`Bu fen sorusunu birlikte yorumlayalım mı? "${q.questionText}"`)
                  }
                  showNextButton
                  onNext={() => setQIdx((i) => i + 1)}
                  nextLabel={
                    qIdx + 1 < topicQuestions.length ? 'Sonraki Soru' : 'Üniteyi Tamamla'
                  }
                />
              ) : (
                <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-6 space-y-3">
                  <h3 className="font-display text-lg font-bold text-emerald-900 dark:text-emerald-200">
                    Harika Bilim Kaşifi! Tüm 7 Adımı Tamamladın
                  </h3>
                  <p className="text-sm text-emerald-800 dark:text-emerald-300">
                    Bu üniteyi tamamlayarak +20 XP kazanabilir ve aralıklı tekrar programına ekleyebilirsin.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      completeLessonStage(topic.id, 7, totalStages);
                      onBack();
                    }}
                    className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
                  >
                    Üniteyi Tamamla (+20 XP)
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};
