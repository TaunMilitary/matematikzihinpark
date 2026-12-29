import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  FlaskConical,
  KeyRound,
  Layers,
  Puzzle,
  Search,
  Sparkles,
  Timer,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  DAILY_SCIENCE_QUESTIONS,
  ESCAPE_ROOM_LEVELS,
  FLASHCARDS,
  SCIENCE_MYSTERIES,
  VISUAL_PUZZLES,
} from '../data/gamificationAndGames';
import { verifyStudentMathAnswer } from '../utils/mathEngine';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { ResilientImage } from './SharedUI';

type GameMode =
  | 'menu'
  | 'arena'
  | 'daily_science'
  | 'escape_room'
  | 'science_mystery'
  | 'speed_math'
  | 'visual_puzzle'
  | 'experiment_designer'
  | 'flashcards';

interface GamesHubProps {
  initialMode?: GameMode;
  onStartZekiQuiz: () => void;
}

export const GamesHubView: React.FC<GamesHubProps> = ({
  initialMode = 'menu',
  onStartZekiQuiz,
}) => {
  const { publishedQuestions, recordQuestionAttempt, showToast, completeVirtualExperiment } =
    useZihinPark();

  const [mode, setMode] = useState<GameMode>(initialMode);

  // A) Bilgi Arenası
  const mcQuestions = publishedQuestions.filter((q) => q.options && q.options.length >= 2);
  const [arenaIdx, setArenaIdx] = useState(0);
  const [arenaScore, setArenaScore] = useState(0);
  const [arenaTime, setArenaTime] = useState(60);
  const [arenaActive, setArenaActive] = useState(false);
  const [arenaFeedback, setArenaFeedback] = useState<{
    selected: string;
    isCorrect: boolean;
  } | null>(null);

  // B) Günün Bilimsel Sorusu
  const dayIdx = new Date().getDate() % DAILY_SCIENCE_QUESTIONS.length;
  const dailyQ = DAILY_SCIENCE_QUESTIONS[dayIdx];
  const [dailyPicked, setDailyPicked] = useState<number | null>(null);

  // C) Matematik Kaçış Odası
  const [roomIdx, setRoomIdx] = useState(0);
  const [roomInput, setRoomInput] = useState('');
  const [roomFeedback, setRoomFeedback] = useState<string | null>(null);
  const [escapedAll, setEscapedAll] = useState(false);

  // D) Bilimsel Gizemler
  const [mysIdx, setMysIdx] = useState(0);
  const [revealedClues, setRevealedClues] = useState(1);
  const [mysChoice, setMysChoice] = useState<number | null>(null);

  // E) Hızlı Hesaplama
  const [speedRunning, setSpeedRunning] = useState(false);
  const [speedTime, setSpeedTime] = useState(45);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedProblem, setSpeedProblem] = useState({ a: 8, b: 7, op: '+', ans: 15 });
  const [speedAnswer, setSpeedAnswer] = useState('');

  // F) Görsel Bulmacalar
  const [vpIdx, setVpIdx] = useState(0);
  const [vpChoice, setVpChoice] = useState<number | null>(null);

  // G) Deney Tasarla
  const [expGoal, setExpGoal] = useState<'potansiyel_yukseklik' | 'ampul_pil'>('potansiyel_yukseklik');
  const [expIndep, setExpIndep] = useState('');
  const [expControl, setExpControl] = useState('');
  const [expResult, setExpResult] = useState<string | null>(null);

  // I) Bilgi Kartları
  const [fcFilter, setFcFilter] = useState<'hepsi' | 'matematik' | 'fen'>('hepsi');
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // Arena countdown
  useEffect(() => {
    if (!arenaActive) return;
    if (arenaTime <= 0) {
      setArenaActive(false);
      showToast(`Bilgi Arenası Bitti!`, `Toplam skorun: ${arenaScore} puan`);
      return;
    }
    const t = setInterval(() => setArenaTime((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [arenaActive, arenaTime, arenaScore, showToast]);

  // Speed math countdown
  useEffect(() => {
    if (!speedRunning) return;
    if (speedTime <= 0) {
      setSpeedRunning(false);
      showToast('Hızlı Hesaplama Süresi Doldu!', `${speedScore} doğru işlem yaptın.`);
      return;
    }
    const t = setInterval(() => setSpeedTime((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [speedRunning, speedTime, speedScore, showToast]);

  const generateNextSpeedMath = () => {
    const ops = ['+', '-', '×'] as const;
    const op = ops[Math.floor(Math.random() * ops.length)];
    let a = Math.floor(Math.random() * 19) - 5; // includes integers for 7th grade!
    let b = Math.floor(Math.random() * 15) + 2;
    if (op === '×') {
      a = Math.floor(Math.random() * 11) - 3;
      b = Math.floor(Math.random() * 9) + 2;
    }
    const ans = op === '+' ? a + b : op === '-' ? a - b : a * b;
    setSpeedProblem({ a, b, op, ans });
    setSpeedAnswer('');
  };

  if (mode === 'menu') {
    const tiles = [
      {
        id: 'arena' as const,
        title: 'Bilgi Arenası',
        desc: '60 saniyede Matematik ve Fen sorularıyla hızlı yarışma.',
        icon: Trophy,
        tone: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50',
      },
      {
        id: 'daily_science' as const,
        title: 'Günün Bilimsel Sorusu',
        desc: 'Her gün merak uyandıran bir doğa olayı ve bilimsel açıklaması.',
        icon: Sparkles,
        tone: 'text-teal-600 bg-teal-50 dark:bg-teal-950/50',
      },
      {
        id: 'escape_room' as const,
        title: 'Matematik Kaçış Odası',
        desc: '3 kilitli odanın cebir ve rasyonel şifrelerini çözerek çıkışa ulaş.',
        icon: KeyRound,
        tone: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50',
      },
      {
        id: 'science_mystery' as const,
        title: 'Bilimsel Gizemler',
        desc: 'İpuçlarını sırayla incele, bilimsel dedektif gibi vakayı çöz.',
        icon: Search,
        tone: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50',
      },
      {
        id: 'speed_math' as const,
        title: 'Hızlı Hesaplama',
        desc: 'Tam sayılarla zihinden işlem hızını geliştiren süreli oyun.',
        icon: Zap,
        tone: 'text-rose-600 bg-rose-50 dark:bg-rose-950/50',
      },
      {
        id: 'visual_puzzle' as const,
        title: 'Görsel Bulmacalar',
        desc: 'Örüntü, simetri ve sayı piramitleriyle mantık egzersizleri.',
        icon: Puzzle,
        tone: 'text-violet-600 bg-violet-50 dark:bg-violet-950/50',
      },
      {
        id: 'experiment_designer' as const,
        title: 'Deney Tasarla',
        desc: 'Bağımsız ve kontrol değişkenlerini seçerek geçerli deney kur.',
        icon: FlaskConical,
        tone: 'text-sky-600 bg-sky-50 dark:bg-sky-950/50',
      },
      {
        id: 'flashcards' as const,
        title: 'Bilgi Kartları',
        desc: 'Formüller, temel kavramlar ve hızlı hatırlatma kartları.',
        icon: Layers,
        tone: 'text-teal-700 bg-teal-50 dark:bg-teal-950/50',
      },
    ];

    return (
      <div className="space-y-6">
        <div className="relative rounded-3xl overflow-hidden bg-[#0F1D3A] text-white border border-slate-800 min-h-[168px] flex items-end p-6">
          <ResilientImage
            src="/src/assets/images/games_arena_banner_1796482591717.jpg"
            alt="ZihinPark Oyun ve Keşif Arenası"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D3A] via-[#0F1D3A]/60 to-transparent" />
          <div className="relative z-10 max-w-2xl space-y-1">
            <p className="text-xs font-semibold text-amber-300">Oynayarak Öğren · 9 Etkileşimli Mod</p>
            <h2 className="font-display text-2xl font-bold">ZihinPark Oyunlar ve Keşifler</h2>
            <p className="text-xs sm:text-sm text-slate-200">
              Kaçış odaları, bilimsel gizemler, bilgi arenası ve hızlı hesaplama oyunlarıyla bilgin kalıcı hâle gelsin.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiles.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setMode(t.id)}
                className="text-left rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500 transition-colors space-y-3"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${t.tone}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {t.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {t.desc}
                  </p>
                </div>
              </button>
            );
          })}

          {/* H) Beni Sınav Yap (Zeki AI Mode) */}
          <button
            type="button"
            onClick={onStartZekiQuiz}
            className="text-left rounded-2xl bg-violet-600 text-white p-5 hover:bg-violet-700 transition-colors space-y-3"
          >
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold">Beni Sınav Yap (Zeki)</h3>
              <p className="text-xs text-violet-100 mt-1 leading-relaxed">
                Yapay zekâ öğretmenin Zeki sana özel sözlü veya yazılı mini sınav uygulasın.
              </p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => {
          setArenaActive(false);
          setSpeedRunning(false);
          setMode('menu');
        }}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white min-h-[40px]"
      >
        <ArrowLeft className="w-4 h-4" />
        Oyunlara Dön
      </button>

      {/* A) BİLGİ ARENASI */}
      {mode === 'arena' && (
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Bilgi Arenası
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Her doğru cevap +10 puan! 60 saniyede en yüksek skoru yap.
              </p>
            </div>
            <div className="flex items-center gap-4 font-mono text-sm font-bold tabular-nums">
              <span className="text-amber-600 dark:text-amber-400">Skor: {arenaScore}</span>
              <span className="inline-flex items-center gap-1 text-teal-700 dark:text-teal-400">
                <Timer className="w-4 h-4" />
                {arenaTime} sn
              </span>
            </div>
          </div>

          {!arenaActive ? (
            <div className="text-center py-6 space-y-4">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                {arenaTime === 0
                  ? `Süre doldu! Toplam ${arenaScore} puan topladın.`
                  : 'Matematik ve Fen Bilimleri sorularıyla hızlı yarışmaya hazır mısın?'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setArenaScore(0);
                  setArenaTime(60);
                  setArenaIdx(0);
                  setArenaFeedback(null);
                  setArenaActive(true);
                }}
                className="rounded-xl bg-[#0F1D3A] dark:bg-teal-600 px-6 py-3 text-sm font-semibold text-white min-h-[44px]"
              >
                {arenaTime === 0 ? 'Tekrar Yarış' : 'Yarışmayı Başlat'}
              </button>
            </div>
          ) : (() => {
            const q = mcQuestions[arenaIdx % mcQuestions.length];
            return (
              <div className="space-y-4">
                <p className="text-base font-semibold text-slate-900 dark:text-white leading-relaxed">
                  {q.questionText}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options?.map((opt) => {
                    const isPicked = arenaFeedback?.selected === opt;
                    const isRightOpt = opt === q.correctAnswer;
                    const showGreen = Boolean(arenaFeedback) && isRightOpt;
                    const showRed = Boolean(arenaFeedback) && isPicked && !isRightOpt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={Boolean(arenaFeedback)}
                        onClick={() => {
                          const ok = opt === q.correctAnswer;
                          setArenaFeedback({ selected: opt, isCorrect: ok });
                          recordQuestionAttempt({ question: q, userAnswer: opt, isCorrect: ok, secondsSpent: 10 });
                          if (ok) setArenaScore((s) => s + 10);
                          window.setTimeout(() => {
                            setArenaFeedback(null);
                            setArenaIdx((i) => i + 1);
                          }, 650);
                        }}
                        className={`rounded-xl border-2 p-3.5 text-left text-sm font-semibold min-h-[48px] transition-all flex items-center justify-between gap-2 ${
                          showGreen
                            ? 'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                            : showRed
                            ? 'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100'
                            : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 hover:border-teal-500'
                        }`}
                      >
                        <span>{opt}</span>
                        {showGreen && <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                        {showRed && <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* B) GÜNÜN BİLİMSEL SORUSU */}
      {mode === 'daily_science' && (
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            Günün Bilimsel Sorusu
          </p>
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {dailyQ.question}
          </h3>
          <div className="space-y-2.5">
            {dailyQ.options.map((opt, idx) => {
              const showGreen = dailyPicked !== null && idx === dailyQ.correctIndex;
              const showRed = dailyPicked === idx && idx !== dailyQ.correctIndex;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDailyPicked(idx)}
                  className={`w-full text-left rounded-xl border-2 p-3.5 text-sm font-semibold min-h-[46px] transition-all flex items-center justify-between gap-2 ${
                    showGreen
                      ? 'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                      : showRed
                      ? 'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 hover:border-teal-500'
                  }`}
                >
                  <span>{opt}</span>
                  {showGreen && <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                  {showRed && <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />}
                </button>
              );
            })}
          </div>
          {dailyPicked !== null && (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>Bilimsel Açıklama:</strong> {dailyQ.explanation}
            </div>
          )}
        </div>
      )}

      {/* C) MATEMATİK KAÇIŞ ODASI */}
      {mode === 'escape_room' && (() => {
        const room = ESCAPE_ROOM_LEVELS[roomIdx];
        return (
          <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            {escapedAll ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Tüm Odalardan Başarıyla Çıktın!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Rasyonel, cebir ve orantı şifrelerini eksiksiz çözdün.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setRoomIdx(0);
                    setEscapedAll(false);
                    setRoomInput('');
                    setRoomFeedback(null);
                  }}
                  className="rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Tekrar Oyna
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                    Oda {room.roomNumber} / {ESCAPE_ROOM_LEVELS.length} · {room.title}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">{room.story}</p>
                <div className="rounded-xl bg-[#0F1D3A] text-white p-5 font-medium text-base">
                  {room.puzzle}
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={roomInput}
                    onChange={(e) => setRoomInput(e.target.value)}
                    placeholder="Kilit şifresini (sayıyı) gir..."
                    className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 font-mono text-base"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (verifyStudentMathAnswer(roomInput, room.answer)) {
                        setRoomFeedback(null);
                        setRoomInput('');
                        if (roomIdx + 1 < ESCAPE_ROOM_LEVELS.length) {
                          setRoomIdx((i) => i + 1);
                          showToast(`Oda ${room.roomNumber} Açıldı!`, 'Bir sonraki odaya geçtin.');
                        } else {
                          setEscapedAll(true);
                          showToast('Kaçış Odası Tamamlandı!', 'Harika problem çözme becerisi.');
                        }
                      } else {
                        setRoomFeedback(`Kilit açılmadı. İpucu: ${room.hint}`);
                      }
                    }}
                    className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-6 py-3 text-sm font-semibold text-white min-h-[46px]"
                  >
                    Kilidi Aç
                  </button>
                </div>
                {roomFeedback && (
                  <p className="text-xs text-amber-700 dark:text-amber-400">{roomFeedback}</p>
                )}
              </>
            )}
          </div>
        );
      })()}

      {/* D) BİLİMSEL GİZEMLER */}
      {mode === 'science_mystery' && (() => {
        const mys = SCIENCE_MYSTERIES[mysIdx];
        return (
          <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                Vaka {mysIdx + 1} / {SCIENCE_MYSTERIES.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMysIdx((i) => (i + 1) % SCIENCE_MYSTERIES.length);
                  setRevealedClues(1);
                  setMysChoice(null);
                }}
                className="text-teal-700 dark:text-teal-400 font-semibold"
              >
                Sonraki Vaka →
              </button>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {mys.title}
            </h3>
            <div className="space-y-2">
              {mys.clues.slice(0, revealedClues).map((c) => (
                <div
                  key={c}
                  className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 text-sm text-slate-700 dark:text-slate-300"
                >
                  {c}
                </div>
              ))}
              {revealedClues < mys.clues.length && (
                <button
                  type="button"
                  onClick={() => setRevealedClues((r) => r + 1)}
                  className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  + Bir İpucu Daha Aç ({revealedClues}/{mys.clues.length})
                </button>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white pt-2">
              {mys.question}
            </p>
            <div className="space-y-2">
              {mys.options.map((opt, idx) => {
                const showGreen = mysChoice !== null && idx === mys.correctIndex;
                const showRed = mysChoice === idx && idx !== mys.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMysChoice(idx)}
                    className={`w-full text-left rounded-xl border-2 p-3.5 text-sm font-semibold min-h-[46px] transition-all flex items-center justify-between gap-2 ${
                      showGreen
                        ? 'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                        : showRed
                        ? 'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 hover:border-teal-500'
                    }`}
                  >
                    <span>{opt}</span>
                    {showGreen && <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                    {showRed && <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {mysChoice !== null && (
              <p className="text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 p-3.5 rounded-xl">
                {mys.resolution}
              </p>
            )}
          </div>
        );
      })()}

      {/* E) HIZLI HESAPLAMA */}
      {mode === 'speed_math' && (
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5 text-center">
          <div className="flex items-center justify-between text-sm font-mono font-bold tabular-nums">
            <span className="text-emerald-600">Doğru: {speedScore}</span>
            <span className="text-rose-600">{speedTime} sn</span>
          </div>
          {!speedRunning ? (
            <div className="py-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Zihinden Tam Sayı Hesaplama
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                45 saniyede mümkün olduğunca çok tam sayı işlemini zihinden çöz!
              </p>
              <button
                type="button"
                onClick={() => {
                  setSpeedScore(0);
                  setSpeedTime(45);
                  generateNextSpeedMath();
                  setSpeedRunning(true);
                }}
                className="rounded-xl bg-rose-600 hover:bg-rose-700 px-6 py-3 text-sm font-semibold text-white min-h-[44px]"
              >
                Başlat
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (verifyStudentMathAnswer(speedAnswer, String(speedProblem.ans))) {
                  setSpeedScore((s) => s + 1);
                  generateNextSpeedMath();
                } else {
                  setSpeedAnswer('');
                }
              }}
              className="space-y-4 max-w-sm mx-auto"
            >
              <div className="font-mono text-4xl font-bold text-slate-900 dark:text-white py-4 tabular-nums">
                ({speedProblem.a}) {speedProblem.op} ({speedProblem.b}) = ?
              </div>
              <input
                type="text"
                autoFocus
                value={speedAnswer}
                onChange={(e) => setSpeedAnswer(e.target.value)}
                placeholder="Sonucu yaz ve Enter'a bas"
                className="w-full text-center rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-3 font-mono text-xl"
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0F1D3A] dark:bg-teal-600 py-3 text-sm font-semibold text-white min-h-[44px]"
              >
                Gönder
              </button>
            </form>
          )}
        </div>
      )}

      {/* F) GÖRSEL BULMACALAR */}
      {mode === 'visual_puzzle' && (() => {
        const vp = VISUAL_PUZZLES[vpIdx];
        return (
          <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Bulmaca {vpIdx + 1} / {VISUAL_PUZZLES.length}</span>
              <button
                type="button"
                onClick={() => {
                  setVpIdx((i) => (i + 1) % VISUAL_PUZZLES.length);
                  setVpChoice(null);
                }}
                className="font-semibold text-violet-600 dark:text-violet-400"
              >
                Sonraki Bulmaca →
              </button>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {vp.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">{vp.description}</p>
            <div className="flex items-center justify-center gap-3 py-3">
              {vp.patternNumbers.map((num, idx) => (
                <div
                  key={idx}
                  className="w-14 h-14 rounded-2xl bg-[#0F1D3A] text-teal-300 font-mono text-xl font-bold flex items-center justify-center tabular-nums"
                >
                  {num}
                </div>
              ))}
              <div className="w-14 h-14 rounded-2xl border-2 border-dashed border-violet-500 text-violet-600 dark:text-violet-400 font-mono text-xl font-bold flex items-center justify-center">
                ?
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {vp.options.map((opt, idx) => {
                const showGreen = vpChoice !== null && idx === vp.correctIndex;
                const showRed = vpChoice === idx && idx !== vp.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setVpChoice(idx)}
                    className={`rounded-xl border-2 py-3 px-3 font-mono font-bold text-base min-h-[48px] transition-all flex items-center justify-center gap-1.5 ${
                      showGreen
                        ? 'border-emerald-600 bg-emerald-100/90 dark:bg-emerald-950/60 text-emerald-950 dark:text-emerald-100'
                        : showRed
                        ? 'border-red-500 bg-red-100/85 dark:bg-red-950/55 text-red-950 dark:text-red-100'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 hover:border-teal-500'
                    }`}
                  >
                    <span>{opt}</span>
                    {showGreen && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                    {showRed && <XCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0" />}
                  </button>
                );
              })}
            </div>
            {vpChoice !== null && (
              <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl">
                {vp.explanation}
              </p>
            )}
          </div>
        );
      })()}

      {/* G) DENEY TASARLA */}
      {mode === 'experiment_designer' && (
        <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Kontrollü Deney Tasarla
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Bilimsel bir deneyde test etmek istediğin etkeni (bağımsız değişken) değiştirirken diğer şartları (kontrol değişkeni) sabit tutmalısın!
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setExpGoal('potansiyel_yukseklik');
                setExpIndep('');
                setExpControl('');
                setExpResult(null);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold min-h-[40px] ${
                expGoal === 'potansiyel_yukseklik'
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              Hipotez 1: Yükseklik ↔ Potansiyel Enerji
            </button>
            <button
              type="button"
              onClick={() => {
                setExpGoal('ampul_pil');
                setExpIndep('');
                setExpControl('');
                setExpResult(null);
              }}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold min-h-[40px] ${
                expGoal === 'ampul_pil'
                  ? 'bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              Hipotez 2: Pil Sayısı ↔ Ampul Parlaklığı
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Bağımsız Değişken (Farklı Tutacağın Şey)
              </label>
              <select
                value={expIndep}
                onChange={(e) => setExpIndep(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
              >
                <option value="">Seçiniz...</option>
                {expGoal === 'potansiyel_yukseklik' ? (
                  <>
                    <option value="yukseklik">Bırakılma Yüksekliği</option>
                    <option value="kutle">Cismin Kütlesi</option>
                    <option value="renk">Cismin Rengi</option>
                  </>
                ) : (
                  <>
                    <option value="pil">Pil Sayısı</option>
                    <option value="ampul">Ampul Sayısı</option>
                    <option value="kablo">Kablo Rengi</option>
                  </>
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Kontrol Değişkeni (Sabit Tutacağın Şey)
              </label>
              <select
                value={expControl}
                onChange={(e) => setExpControl(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
              >
                <option value="">Seçiniz...</option>
                {expGoal === 'potansiyel_yukseklik' ? (
                  <>
                    <option value="kutle">Cismin Kütlesi ve Yüzey</option>
                    <option value="yukseklik">Bırakılma Yüksekliği</option>
                  </>
                ) : (
                  <>
                    <option value="ampul">Ampul Sayısı ve Bağlantı Türü</option>
                    <option value="pil">Pil Sayısı</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              const ok =
                (expGoal === 'potansiyel_yukseklik' &&
                  expIndep === 'yukseklik' &&
                  expControl === 'kutle') ||
                (expGoal === 'ampul_pil' && expIndep === 'pil' && expControl === 'ampul');
              if (ok) {
                setExpResult(
                  'Kusursuz bilimsel tasarım! Yalnızca test etmek istediğin etkeni değiştirdin ve diğer tüm koşulları sabit tutarak geçerli bir deney kurdun.'
                );
                completeVirtualExperiment(`custom_${expGoal}`, 'Kontrollü Deney Tasarımı');
              } else {
                setExpResult(
                  'Dikkat! Hipotezini doğru test etmek için bağımsız değişken olarak merak ettiğin etkeni değiştirmeli, diğer değişkenleri sabit tutmalısın. Tekrar dene!'
                );
              }
            }}
            className="rounded-xl bg-teal-600 hover:bg-teal-700 px-5 py-2.5 text-sm font-semibold text-white min-h-[44px]"
          >
            Deney Tasarımını Test Et
          </button>

          {expResult && (
            <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-sm text-slate-800 dark:text-slate-200">
              {expResult}
            </div>
          )}
        </div>
      )}

      {/* I) BİLGİ KARTLARI */}
      {mode === 'flashcards' && (() => {
        const list =
          fcFilter === 'hepsi'
            ? FLASHCARDS
            : FLASHCARDS.filter((f) => f.subject === fcFilter);
        const card = list[fcIdx % list.length];
        return (
          <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                {(['hepsi', 'matematik', 'fen'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => {
                      setFcFilter(f);
                      setFcIdx(0);
                      setFcFlipped(false);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                      fcFilter === f
                        ? 'bg-surface dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {f === 'hepsi' ? 'Tümü' : f === 'matematik' ? 'Matematik' : 'Fen Bilimleri'}
                  </button>
                ))}
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {(fcIdx % list.length) + 1} / {list.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFcFlipped((fl) => !fl)}
              className="w-full min-h-[210px] rounded-2xl border border-slate-200 dark:border-slate-700 bg-gradient-to-br from-[#0F1D3A] to-slate-900 text-white p-6 flex flex-col items-center justify-center text-center gap-3 transition-transform active:scale-[0.99]"
            >
              <span className="text-xs text-teal-300 font-medium">
                {card.topic} · {fcFlipped ? 'Cevap & Özet' : 'Soru (Çevirmek için dokun)'}
              </span>
              <p className="font-display text-lg sm:text-xl font-bold max-w-lg leading-snug">
                {fcFlipped ? card.back : card.front}
              </p>
              {fcFlipped && card.formula && (
                <div className="rounded-lg bg-white/10 px-3.5 py-1.5 font-mono text-sm text-amber-300">
                  {card.formula}
                </div>
              )}
            </button>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  setFcIdx((i) => (i - 1 + list.length) % list.length);
                  setFcFlipped(false);
                }}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold min-h-[42px]"
              >
                ← Önceki Kart
              </button>
              <button
                type="button"
                onClick={() => {
                  setFcIdx((i) => (i + 1) % list.length);
                  setFcFlipped(false);
                }}
                className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white min-h-[42px]"
              >
                Sonraki Kart →
              </button>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
