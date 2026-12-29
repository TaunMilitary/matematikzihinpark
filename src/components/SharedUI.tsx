import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Download,
  HelpCircle,
  Lightbulb,
  RefreshCw,
  WifiOff,
  XCircle,
} from 'lucide-react';
import { QuestionItem } from '../models/types';
import { AVATAR_CATALOG } from '../data/gamificationAndGames';
import { verifyStudentMathAnswer } from '../utils/mathEngine';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const ResilientImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}> = ({ src, alt, className = '', fallbackTitle }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#0F1D3A] via-slate-800 to-teal-900 text-white p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-display text-sm font-semibold opacity-90">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

export const StudentAvatarBadge: React.FC<{
  avatarId: string;
  backdropId: string;
  frameId: string;
  size?: 'sm' | 'md' | 'lg';
}> = ({ avatarId, backdropId, frameId, size = 'md' }) => {
  const av = AVATAR_CATALOG.find((i) => i.id === avatarId) ?? AVATAR_CATALOG[0];
  const bg = AVATAR_CATALOG.find((i) => i.id === backdropId) ?? AVATAR_CATALOG.find((i) => i.slot === 'backdrop')!;
  const fr = AVATAR_CATALOG.find((i) => i.id === frameId) ?? AVATAR_CATALOG.find((i) => i.slot === 'frame')!;

  const dims =
    size === 'sm'
      ? 'w-10 h-10 text-lg'
      : size === 'lg'
      ? 'w-20 h-20 text-4xl'
      : 'w-12 h-12 text-2xl';

  return (
    <div
      className={`${dims} rounded-2xl flex items-center justify-center shrink-0 select-none transition-transform`}
      style={{
        backgroundColor: bg.previewColor,
        boxShadow: `0 0 0 2.5px ${fr.previewColor}`,
      }}
      aria-label={av.name}
    >
      <span role="img" aria-hidden="true">
        {av.symbol}
      </span>
    </div>
  );
};

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
      >
        <Download className="w-4 h-4" />
        {compact ? 'Yükle' : 'Uygulamayı Yükle'}
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <Download className="w-3.5 h-3.5" />
          Ana Ekrana Ekle
        </button>
        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
            <div className="w-full max-w-sm rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl">
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Ana Ekrana Kurulum
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                1. Tarayıcı alt çubuğundaki <strong>Paylaş</strong> simgesine dokun.
                <br />
                2. Aşağı kaydır ve <strong>Ana Ekrana Ekle</strong> seçeneğine dokun.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 w-full rounded-xl bg-[#0F1D3A] dark:bg-teal-600 py-2.5 text-sm font-semibold text-white min-h-[44px]"
              >
                Anladım
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="bg-amber-600 text-white px-4 py-2 text-xs font-medium flex items-center justify-center gap-2"
    >
      <WifiOff className="w-4 h-4 shrink-0" />
      <span>
        Çevrimdışı Moddasın — Dersler, soru bankası, deneyler ve ilerleme kaydın cihazında çalışmaya devam ediyor.
      </span>
    </div>
  );
};

interface QuestionCardProps {
  question: QuestionItem;
  onAnswered: (isCorrect: boolean, userAnswer: string) => void;
  onAskZeki?: (question: QuestionItem) => void;
  showNextButton?: boolean;
  onNext?: () => void;
  nextLabel?: string;
}

export const QuestionCardInteractive: React.FC<QuestionCardProps> = ({
  question,
  onAnswered,
  onAskZeki,
  showNextButton = false,
  onNext,
  nextLabel = 'Sonraki Soru',
}) => {
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [wrongTriedOptions, setWrongTriedOptions] = useState<string[]>([]);
  const [textInput, setTextInput] = useState<string>('');
  const [orderState, setOrderState] = useState<string[]>(() => {
    if (!question.orderItems) return [];
    // Deterministic non-sorted shuffle for ordering questions
    const copy = [...question.orderItems];
    if (copy.length > 1) {
      const first = copy.shift()!;
      copy.push(first);
    }
    return copy;
  });
  const [matchSelections, setMatchSelections] = useState<Record<string, string>>({});

  // Pedagogical multi-step error loop:
  // attemptPhase: 'idle' | 'hint_retry' | 'resolved_correct' | 'resolved_solution'
  const [phase, setPhase] = useState<'idle' | 'hint_retry' | 'resolved_correct' | 'resolved_solution'>('idle');
  const [showManualHint, setShowManualHint] = useState(false);

  const hasChoiceOptions = Boolean(question.options && question.options.length > 0);

  const rightPool = React.useMemo(() => {
    if (!question.matchingPairs) return [];
    const rights = question.matchingPairs.map((p) => p.right);
    return [...rights].reverse();
  }, [question.matchingPairs]);

  const moveOrderItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= orderState.length) return;
    const next = [...orderState];
    [next[index], next[target]] = [next[target], next[index]];
    setOrderState(next);
  };

  const evaluateCurrentAnswer = (): { isCorrect: boolean; formatted: string } => {
    if (question.questionType === 'bosluk_doldurma' || question.questionType === 'islem_tamamlama') {
      const ok = verifyStudentMathAnswer(textInput, question.correctAnswer);
      return { isCorrect: ok, formatted: textInput.trim() || '(Boş)' };
    }
    if (question.questionType === 'siralama' && question.orderItems) {
      const ok = orderState.every((val, i) => val === question.orderItems![i]);
      return { isCorrect: ok, formatted: orderState.join(' < ') };
    }
    if (question.questionType === 'eslestirme' && question.matchingPairs) {
      const ok = question.matchingPairs.every((pair) => matchSelections[pair.left] === pair.right);
      const formatted = question.matchingPairs
        .map((p) => `${p.left}=${matchSelections[p.left] ?? '?'}`)
        .join('; ');
      return { isCorrect: ok, formatted };
    }
    const ok = selectedOption === question.correctAnswer;
    return { isCorrect: ok, formatted: selectedOption };
  };

  const canSubmit = () => {
    if (question.questionType === 'bosluk_doldurma' || question.questionType === 'islem_tamamlama') {
      return textInput.trim().length > 0;
    }
    if (question.questionType === 'siralama') return orderState.length > 0;
    if (question.questionType === 'eslestirme' && question.matchingPairs) {
      return question.matchingPairs.every((p) => Boolean(matchSelections[p.left]));
    }
    return selectedOption.length > 0;
  };

  const handleOptionClick = (opt: string) => {
    if (isLocked || wrongTriedOptions.includes(opt)) return;
    setSelectedOption(opt);

    const isCorrect = opt === question.correctAnswer;
    if (isCorrect) {
      setPhase('resolved_correct');
      onAnswered(true, opt);
      return;
    }

    setWrongTriedOptions((prev) => (prev.includes(opt) ? prev : [...prev, opt]));

    // If only 2 options (e.g. Doğru/Yanlış), resolve immediately so student sees red + green clearly
    if (phase === 'idle' && (question.options?.length ?? 0) > 2) {
      setPhase('hint_retry');
      return;
    }

    setPhase('resolved_solution');
    onAnswered(false, opt);
  };

  const handleSubmit = () => {
    const { isCorrect, formatted } = evaluateCurrentAnswer();
    if (isCorrect) {
      setPhase('resolved_correct');
      onAnswered(true, formatted);
      return;
    }

    if (phase === 'idle') {
      // First wrong attempt: diagnose likely misconception + give hint + invite retry!
      setPhase('hint_retry');
      return;
    }

    // Second wrong attempt: record mistake and show full step-by-step solution
    setPhase('resolved_solution');
    onAnswered(false, formatted);
  };

  const isLocked = phase === 'resolved_correct' || phase === 'resolved_solution';

  return (
    <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm">
      {/* Clean unboxed metadata row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 mb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {question.subject === 'matematik' ? 'Matematik' : 'Fen Bilimleri'}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">{question.outcomeCode}</span>
          {question.isLgsSkill && (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-violet-700 dark:text-violet-400 font-medium">Beceri Temelli</span>
            </>
          )}
        </div>
        <span className="tabular-nums">~{question.estimatedSeconds} sn</span>
      </div>

      {/* Question Text */}
      <h4 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed mb-4">
        {question.questionText}
      </h4>

      {/* Optional Visual Data (Chart or Table) */}
      {question.visualData && (
        <div className="mb-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-3">
            {question.visualData.title}
          </p>
          {question.visualData.type === 'bar_chart' ? (
            <div className="space-y-2.5">
              {question.visualData.items.map((item) => {
                const maxAbs = Math.max(
                  ...question.visualData!.items.map((x) => Math.abs(x.value)),
                  1
                );
                const pct = Math.round((Math.abs(item.value) / maxAbs) * 100);
                return (
                  <div key={item.label} className="grid grid-cols-[90px_1fr_72px] items-center gap-3 text-xs">
                    <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                      {item.label}
                    </span>
                    <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-teal-600 dark:bg-teal-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="font-mono text-right text-slate-800 dark:text-slate-200 tabular-nums">
                      {String(item.value).replace('.', ',')} {item.unit ?? ''}
                    </span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                    <th className="py-2 pr-3 font-medium">Özellik / Bölge</th>
                    <th className="py-2 text-right font-medium">Ölçüm Değeri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                  {question.visualData.items.map((item) => (
                    <tr key={item.label}>
                      <td className="py-2 pr-3 text-slate-800 dark:text-slate-200">{item.label}</td>
                      <td className="py-2 text-right font-mono text-slate-900 dark:text-white tabular-nums">
                        {item.value} {item.unit ?? ''}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Interactive Answer Input Area */}
      {(question.questionType === 'bosluk_doldurma' ||
        question.questionType === 'islem_tamamlama') && (
        <div className="mb-4">
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
            Cevabını yaz (kesirler için -3/2, ondalık için 0,75 kullanabilirsin)
          </label>
          <input
            type="text"
            disabled={isLocked}
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !isLocked && canSubmit()) handleSubmit();
            }}
            placeholder="Cevabını buraya yaz..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 text-base font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
      )}

      {question.questionType === 'siralama' && (
        <div className="space-y-2 mb-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Okları kullanarak öğeleri istenen sıraya göre yukarı veya aşağı taşı:
          </p>
          {orderState.map((item, idx) => (
            <div
              key={item}
              className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5"
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold text-slate-400">{idx + 1}.</span>
                <span className="font-medium text-sm text-slate-900 dark:text-white">{item}</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={isLocked || idx === 0}
                  onClick={() => moveOrderItem(idx, -1)}
                  aria-label="Yukarı taşı"
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={isLocked || idx === orderState.length - 1}
                  onClick={() => moveOrderItem(idx, 1)}
                  aria-label="Aşağı taşı"
                  className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 min-w-[40px] min-h-[40px] flex items-center justify-center"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {question.questionType === 'eslestirme' && question.matchingPairs && (
        <div className="space-y-3 mb-4">
          {question.matchingPairs.map((pair) => (
            <div
              key={pair.left}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3"
            >
              <span className="font-semibold text-sm text-slate-900 dark:text-white">
                {pair.left}
              </span>
              <select
                disabled={isLocked}
                value={matchSelections[pair.left] ?? ''}
                onChange={(e) =>
                  setMatchSelections((prev) => ({ ...prev, [pair.left]: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-surface dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white min-h-[42px]"
              >
                <option value="">Eşleştirme seç...</option>
                {rightPool.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {question.options && question.options.length > 0 && (
        <div className="space-y-2.5 mb-4">
          {question.options.map((opt, idx) => {
            const letter = ['A', 'B', 'C', 'D'][idx] ?? String(idx + 1);
            const isSelected = selectedOption === opt;
            const isCorrectOpt = opt === question.correctAnswer;
            const wasTriedWrong = wrongTriedOptions.includes(opt);
            const showGreen = isLocked && isCorrectOpt;
            const showRed = wasTriedWrong || (isLocked && isSelected && !isCorrectOpt);

            let btnStyle =
              'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-teal-500 text-slate-800 dark:text-slate-100';
            let badgeStyle =
              'bg-surface dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200';

            if (showGreen) {
              btnStyle =
                'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/25';
              badgeStyle =
                'bg-emerald-600 border-emerald-600 text-white';
            } else if (showRed) {
              btnStyle =
                'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100 ring-2 ring-red-500/20';
              badgeStyle =
                'bg-red-600 border-red-600 text-white';
            } else if (isSelected) {
              btnStyle =
                'border-[#0F1D3A] dark:border-teal-400 bg-[#0F1D3A]/5 dark:bg-teal-500/10 text-slate-950 dark:text-white';
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={isLocked || wasTriedWrong}
                onClick={() => handleOptionClick(opt)}
                className={`w-full text-left rounded-xl border-2 p-3.5 transition-all flex items-center justify-between gap-3 min-h-[48px] ${btnStyle}`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`font-mono text-xs font-bold w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
                  >
                    {letter}
                  </span>
                  <span className="text-sm sm:text-base font-medium leading-snug">{opt}</span>
                </div>
                {showGreen && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                )}
                {showRed && (
                  <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Hint Drawer (before or during retry) */}
      {(showManualHint || phase === 'hint_retry') && !isLocked && (
        <div className="mb-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 p-4">
          <div className="flex items-start gap-2.5">
            <Lightbulb className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-950 dark:text-amber-200 space-y-1">
              {phase === 'hint_retry' && (
                <p className="font-semibold">
                  Hemen pes etme! Sık yapılan bir noktaya takılmış olabilirsin:
                </p>
              )}
              {phase === 'hint_retry' && (
                <p className="text-xs text-amber-800 dark:text-amber-300">
                  Muhtemel neden: {question.misconceptionReason}
                </p>
              )}
              <p>
                <strong>İpucu:</strong> {question.hint}
              </p>
              {phase === 'hint_retry' && (
                <p className="text-xs font-medium pt-1">
                  Cevabını düzenleyip bir kez daha deneyebilirsin!
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Resolved Feedback: Correct */}
      {phase === 'resolved_correct' && (
        <div className="mb-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 p-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="text-sm text-emerald-950 dark:text-emerald-200 space-y-1">
              <p className="font-bold">Harika çözüm! Doğru cevapladın.</p>
              <p className="text-emerald-900 dark:text-emerald-300 leading-relaxed">
                {question.detailedSolution}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Resolved Feedback: Step-by-Step Solution after retry */}
      {phase === 'resolved_solution' && (
        <div className="mb-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
          <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-semibold text-sm">
            <XCircle className="w-5 h-5 shrink-0" />
            <span>Doğru Cevap: {question.correctAnswer}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>Adım Adım Çözüm:</strong> {question.detailedSolution}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bu soru “Yanlışlarımı Öğreniyorum” defterine kaydedildi; daha sonra tekrar çözerek bonus XP kazanabilirsin.
          </p>
        </div>
      )}

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center gap-2">
          {!isLocked && (
            <button
              type="button"
              onClick={() => setShowManualHint((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 min-h-[40px]"
            >
              <HelpCircle className="w-4 h-4 text-amber-500" />
              İpucu Al
            </button>
          )}
          {onAskZeki && (
            <button
              type="button"
              onClick={() => onAskZeki(question)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 dark:border-violet-800 px-3.5 py-2 text-xs font-medium text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 min-h-[40px]"
            >
              Zeki’ye Sor
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!isLocked ? (
            !hasChoiceOptions ? (
              <button
                type="button"
                disabled={!canSubmit()}
                onClick={handleSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:hover:bg-teal-500 disabled:opacity-40 transition-colors min-h-[44px]"
              >
                {phase === 'hint_retry' ? (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    Tekrar Kontrol Et
                  </>
                ) : (
                  'Cevabı Kontrol Et'
                )}
              </button>
            ) : (
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {phase === 'hint_retry'
                  ? 'Doğru olduğunu düşündüğün diğer şıkka dokun'
                  : 'Cevaplamak için bir şıkka dokun'}
              </span>
            )
          ) : (
            showNextButton &&
            onNext && (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors min-h-[44px]"
              >
                {nextLabel}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};
