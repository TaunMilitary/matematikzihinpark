import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Calculator,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { ZekiMode } from '../models/types';
import { apiUrl } from '../utils/apiUrl';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { ResilientImage } from './SharedUI';

const ZEKI_MODES: { id: ZekiMode; label: string; starter: string }[] = [
  { id: 'konu_anlatma', label: 'Konu Anlatma', starter: 'Rasyonel sayıları sıralamayı günlük hayat örneğiyle anlatır mısın?' },
  { id: 'birlikte_cozme', label: 'Birlikte Çözme', starter: '3(x - 2) = 15 denklemini adım adım birlikte çözelim mi?' },
  { id: 'ipucu', label: 'İpucu Verme', starter: 'Cevabı söylemeden (-3/4) + (5/8) işlemi için küçük bir ipucu verir misin?' },
  { id: 'sinav_hazirlik', label: 'Sınav Hazırlık', starter: '7. sınıf yazılısına hazırlanıyorum, bana 1 kısa Matematik veya Fen sorusu sorar mısın?' },
  { id: 'yanlislarimi_acikla', label: 'Yanlışlarımı Açıkla', starter: 'Son yaptığım yanlışların nedenini açıklayıp benzer bir alıştırma verir misin?' },
  { id: 'bana_soru_sor', label: 'Bana Soru Sor', starter: '7. sınıf Fen Bilimleri Uzay Çağı konusundan bana özgün bir soru sor!' },
  { id: 'eglenceli_bilgi', label: 'Eğlenceli Bilgi', starter: 'Işığın kırılması veya yıldızlarla ilgili şaşırtıcı bir bilimsel bilgi paylaşır mısın?' },
  { id: 'eksiklerimi_bul', label: 'Eksiklerimi Bul', starter: 'Zayıf konularıma göre bu hafta nelere odaklanmalıyım?' },
];

interface ZekiTutorViewProps {
  initialPrompt?: string;
  initialMode?: ZekiMode;
  onBack?: () => void;
}

interface BrowserSpeechRecognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

export const ZekiTutorView: React.FC<ZekiTutorViewProps> = ({
  initialPrompt = '',
  initialMode = 'birlikte_cozme',
  onBack,
}) => {
  const {
    state,
    weakTopics,
    isOnline,
    aiConfigured,
    addZekiMessage,
    clearZekiHistory,
  } = useZihinPark();

  const [mode, setMode] = useState<ZekiMode>(initialMode);
  const [input, setInput] = useState(initialPrompt);
  const [loading, setLoading] = useState(false);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [voiceOutputEnabled, setVoiceOutputEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.zekiHistory, loading]);

  const speakTurkish = (text: string) => {
    if (!voiceOutputEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'tr-TR';
      utter.rate = 0.98;
      const voices = window.speechSynthesis.getVoices();
      const trVoice = voices.find((v) => v.lang.toLowerCase().startsWith('tr'));
      if (trVoice) utter.voice = trVoice;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis errors on unsupported mobile WebViews
    }
  };

  const toggleVoiceInput = () => {
    setSpeechNotice(null);
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }
    const w = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRec = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechNotice('Tarayıcın sesli yazmayı desteklemiyor; sorunu yazarak sorabilirsin.');
      return;
    }
    try {
      const rec = new SpeechRec();
      rec.lang = 'tr-TR';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? '';
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      rec.onerror = () => {
        setIsListening(false);
        setSpeechNotice('Mikrofon izni verilmedi veya ses algılanamadı.');
      };
      rec.onend = () => setIsListening(false);
      recognitionRef.current = rec;
      rec.start();
      setIsListening(true);
    } catch {
      setSpeechNotice('Mikrofon başlatılamadı.');
    }
  };

  const sendMessage = async (customText?: string) => {
    const text = (customText ?? input).trim();
    if (!text || loading) return;

    setErrorBanner(null);
    if (!customText) setInput('');

    addZekiMessage({
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      mode,
      timestamp: new Date().toISOString(),
    });

    if (!isOnline) {
      setErrorBanner(
        'Şu an çevrimdışısın. Yapay zekâ öğretmeni Zeki internet bağlantısı gerektirir; bağlantı geldiğinde sorularını yanıtlamaya devam edecektir.'
      );
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(apiUrl('/api/zeki/chat'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          mode,
          history: state.zekiHistory.slice(-8).map((m) => ({
            role: m.role,
            content: m.content,
          })),
          studentContext: {
            nickname: state.profile.nickname,
            weakTopics: weakTopics.map((t) => `${t.topicTitle} (${t.outcome.code})`),
            recentMistakes: state.mistakes
              .filter((m) => !m.resolved)
              .slice(0, 4)
              .map((m) => `${m.topicTitle}: ${m.probableReason}`),
          },
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorBanner(data.error ?? 'Zeki şu an yanıt veremiyor.');
        return;
      }

      const replyText: string = data.reply;
      addZekiMessage({
        id: `zeki-${Date.now()}`,
        role: 'assistant',
        content: replyText,
        mode,
        timestamp: new Date().toISOString(),
        verifiedMathNote: data.verifiedMathNote,
      });
      speakTurkish(replyText);
    } catch {
      setErrorBanner('Sunucuya ulaşılamadı. İnternet bağlantını kontrol edip tekrar dene.');
    } finally {
      setLoading(false);
    }
  };

  const activeModeObj = ZEKI_MODES.find((m) => m.id === mode) ?? ZEKI_MODES[0];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 min-w-[42px] min-h-[42px] flex items-center justify-center"
              aria-label="Geri"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <ResilientImage
            src="/src/assets/images/zeki_ai_mascot_1796482589299.jpg"
            alt="Zeki Yapay Zekâ Öğretmeni"
            className="w-12 h-12 rounded-2xl object-cover border border-violet-200 dark:border-violet-800"
          />
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Zeki — Yapay Zekâ Öğretmenim
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              7. Sınıf TYMM Matematik & Fen · Sokratik Öğretim · Hesaplama Doğrulamalı
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const next = !voiceOutputEnabled;
              setVoiceOutputEnabled(next);
              if (!next && 'speechSynthesis' in window) window.speechSynthesis.cancel();
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold min-h-[40px] ${
              voiceOutputEnabled
                ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            {voiceOutputEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            Sesli Yanıt
          </button>
          <button
            type="button"
            onClick={clearZekiHistory}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 min-h-[40px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Temizle
          </button>
        </div>
      </div>

      {/* 8 Mode Selector */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {ZEKI_MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 min-h-[40px] transition-colors ${
              mode === m.id
                ? 'bg-violet-600 text-white'
                : 'bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-violet-400'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Offline / Key Notice */}
      {(!isOnline || aiConfigured === false) && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 p-3.5 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200">
          <WifiOff className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            {!isOnline
              ? 'Çevrimdışı moddasın. Zeki sohbeti internet gerektirir; diğer tüm ders, soru bankası ve deney modüllerini çevrimdışı kullanabilirsin.'
              : 'Sunucu tarafında Gemini API anahtarı henüz tanımlı değil. Zeki dışındaki tüm ders, soru bankası ve deney özellikleri tam kapasite çalışır.'}
          </span>
        </div>
      )}

      {/* Chat Stage */}
      <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col h-[470px]">
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {state.zekiHistory.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={msg.id}
                className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-2 ${
                    isUser
                      ? 'bg-[#0F1D3A] dark:bg-teal-600 text-white rounded-br-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-bl-sm'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  {msg.verifiedMathNote && (
                    <div className="pt-1.5 border-t border-slate-300/40 dark:border-slate-700 flex items-center gap-1.5 text-[11px] font-mono text-teal-800 dark:text-teal-300">
                      <Calculator className="w-3.5 h-3.5 shrink-0" />
                      <span>{msg.verifiedMathNote}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {loading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-slate-100 dark:bg-slate-800 px-4 py-3 text-xs text-slate-600 dark:text-slate-300">
                Zeki düşünüyor ve adımları hazırlıyor...
              </div>
            </div>
          )}

          {errorBanner && (
            <div className="rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 p-3 text-xs text-rose-800 dark:text-rose-200">
              {errorBanner}
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Starter Suggestion for Active Mode */}
        <div className="px-4 py-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 bg-slate-50/70 dark:bg-slate-950/60">
          <button
            type="button"
            onClick={() => sendMessage(activeModeObj.starter)}
            className="text-left text-xs text-violet-700 dark:text-violet-300 hover:underline truncate"
          >
            Örnek başlatıcı ({activeModeObj.label}): “{activeModeObj.starter}”
          </button>
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
        >
          <button
            type="button"
            onClick={toggleVoiceInput}
            aria-label={isListening ? 'Dinlemeyi durdur' : 'Mikrofonla Türkçe soru sor'}
            className={`rounded-xl p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center transition-colors ${
              isListening
                ? 'bg-rose-600 text-white'
                : 'border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Sorunu yaz veya mikrofona bas (örn: Bu soruyu anlamadım)..."
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-violet-500 min-h-[44px]"
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 px-4 py-2.5 text-sm font-semibold text-white inline-flex items-center gap-1.5 min-h-[44px]"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Gönder</span>
          </button>
        </form>
        {speechNotice && (
          <p className="px-4 pb-2 text-[11px] text-amber-700 dark:text-amber-400">
            {speechNotice}
          </p>
        )}
      </div>
    </div>
  );
};
