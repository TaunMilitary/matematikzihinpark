import React, { useState } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  ShieldAlert,
} from 'lucide-react';
import { ScienceSimulationId, TopicUnit } from '../models/types';
import { FUTURE_GRADES_ROADMAP, OFFICIAL_MEB_SOURCES } from '../data/curriculum';
import { useZihinPark } from '../viewmodels/useZihinParkStore';
import { ResilientImage } from './SharedUI';
import { VirtualScienceLab } from './VirtualScienceLab';

interface SubjectsViewProps {
  initialSection?: 'matematik' | 'fen' | 'sanal_lab';
}

const LAB_CATALOG: { id: ScienceSimulationId; title: string; unit: string; outcome: string }[] = [
  { id: 'space_telescope', title: 'Sanal Gözlemevi & Yıldız Evrimi', unit: '1. Ünite: Uzay Çağı', outcome: 'FB.7.1.4' },
  { id: 'force_energy_ramp', title: 'Eğik Düzlem & Enerji Dönüşümü', unit: '2. Ünite: Kuvvet ve Enerji', outcome: 'FB.7.2.2' },
  { id: 'body_systems_explorer', title: 'Vücut Sistemleri Etkileşim Modeli', unit: '3. Ünite: Vücudumuzdaki Sistemler', outcome: 'FB.7.3.2' },
  { id: 'light_refraction_lens', title: 'Optik Masası: Kırılma & Mercekler', unit: '4. Ünite: Işığın Kırılması', outcome: 'FB.7.4.1' },
  { id: 'atom_builder', title: 'Atom İnşa Laboratuvarı', unit: '5. Ünite: Maddenin Doğası', outcome: 'FB.7.5.1' },
  { id: 'electric_circuit_lab', title: 'Seri & Paralel Elektrik Devresi', unit: '6. Ünite: Elektriklenme ve Akım', outcome: 'FB.7.6.3' },
];

export const SubjectsView: React.FC<SubjectsViewProps> = ({ initialSection = 'matematik' }) => {
  const {
    state,
    publishedTopics,
    openSubView,
    completeVirtualExperiment,
  } = useZihinPark();

  const [section, setSection] = useState<'matematik' | 'fen' | 'sanal_lab'>(initialSection);
  const [activeLab, setActiveLab] = useState<ScienceSimulationId>('light_refraction_lens');

  const mathTopics = publishedTopics
    .filter((t) => t.subject === 'matematik')
    .sort((a, b) => a.unitOrder - b.unitOrder);
  const scienceTopics = publishedTopics
    .filter((t) => t.subject === 'fen')
    .sort((a, b) => a.unitOrder - b.unitOrder);

  const renderTopicMap = (topics: TopicUnit[]) => (
    <div className="space-y-3">
      {topics.map((topic, idx) => {
        const prog = state.topicProgress[topic.id];
        const totalStages = topic.subject === 'matematik' ? 5 : 7;
        const doneStages = prog?.completedStages.length ?? 0;
        const mastery = prog?.masteryScore ?? 0;
        const isMastered = Boolean(prog?.isMastered);
        const isDueReview =
          prog && new Date(prog.nextReviewAt).getTime() <= Date.now();

        return (
          <div
            key={topic.id}
            className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 hover:border-teal-500 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4 min-w-0">
                <div
                  className={`w-11 h-11 rounded-2xl font-display font-bold text-base flex items-center justify-center shrink-0 ${
                    isMastered
                      ? 'bg-emerald-600 text-white'
                      : doneStages > 0
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {isMastered ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span>{topic.themeOrUnit}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{topic.outcome.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.difficulty}</span>
                    <span aria-hidden="true">·</span>
                    <span>~{topic.estimatedMinutes} dk</span>
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {topic.topicTitle}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {topic.outcome.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    <span
                      className={
                        topic.outcome.verificationStatus === 'verified_tymm'
                          ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                          : 'text-amber-700 dark:text-amber-400 font-medium'
                      }
                    >
                      {topic.outcome.verificationStatus === 'verified_tymm'
                        ? 'TYMM Doğrulandı'
                        : 'Resmî PDF Teyidi İşaretli'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      Aşama: {doneStages}/{totalStages}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Ustalık: %{mastery}</span>
                    {isDueReview && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">
                          Tekrar Zamanı Geldi
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => openSubView('lesson_detail', topic.id)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1D3A] dark:bg-teal-600 hover:bg-slate-800 dark:hover:bg-teal-500 px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 min-h-[44px]"
              >
                {doneStages > 0 ? 'Devam Et' : 'Derse Başla'}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Top Segmented Controls + Quick Exam & LGS Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setSection('matematik')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] flex items-center gap-1.5 ${
              section === 'matematik'
                ? 'bg-surface dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Calculator className="w-4 h-4" />
            Matematik Dünyası
          </button>
          <button
            type="button"
            onClick={() => setSection('fen')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] flex items-center gap-1.5 ${
              section === 'fen'
                ? 'bg-surface dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            Fen Laboratuvarı
          </button>
          <button
            type="button"
            onClick={() => setSection('sanal_lab')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
              section === 'sanal_lab'
                ? 'bg-surface dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Sanal Deneyler
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openSubView('exam_center')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-surface dark:bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-teal-500 min-h-[42px]"
          >
            <Clock className="w-4 h-4 text-teal-600" />
            Yazılı & Denemeler
          </button>
          <button
            type="button"
            onClick={() => openSubView('lgs_skills')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-200 dark:border-violet-800 bg-violet-50/70 dark:bg-violet-950/40 px-3.5 py-2 text-xs font-semibold text-violet-800 dark:text-violet-300 min-h-[42px]"
          >
            <GraduationCap className="w-4 h-4" />
            LGS Beceri Alanı
          </button>
        </div>
      </div>

      {/* SECTION: MATEMATİK DÜNYASI */}
      {section === 'matematik' && (
        <div className="space-y-5">
          <div className="relative rounded-3xl overflow-hidden bg-[#0F1D3A] text-white border border-slate-800 min-h-[168px] flex items-end p-6">
            <ResilientImage
              src="/src/assets/images/math_world_banner_1796482589888.jpg"
              alt="Matematik Dünyası Öğrenme Haritası"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D3A] via-[#0F1D3A]/60 to-transparent" />
            <div className="relative z-10 max-w-2xl space-y-1">
              <p className="text-xs font-semibold text-teal-300">
                7. Sınıf · 5 Aşamalı Kavrayıcı Matematik
              </p>
              <h2 className="font-display text-2xl font-bold">Matematik Dünyası</h2>
              <p className="text-xs sm:text-sm text-slate-200">
                Keşfet → Öğren → Birlikte Çözelim → Ben Çözeyim → Ustalaş adımlarıyla ezbersiz ilerle.
              </p>
            </div>
          </div>
          {renderTopicMap(mathTopics)}
        </div>
      )}

      {/* SECTION: FEN BİLİMLERİ LABORATUVARI */}
      {section === 'fen' && (
        <div className="space-y-5">
          <div className="relative rounded-3xl overflow-hidden bg-[#0F1D3A] text-white border border-slate-800 min-h-[168px] flex items-end p-6">
            <ResilientImage
              src="/src/assets/images/science_lab_banner_1796482590732.jpg"
              alt="Fen Bilimleri Keşif Merkezi"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D3A] via-[#0F1D3A]/60 to-transparent" />
            <div className="relative z-10 max-w-2xl space-y-1">
              <p className="text-xs font-semibold text-teal-300">
                7. Sınıf · 7 Adımlı Bilimsel Sorgulama Akışı
              </p>
              <h2 className="font-display text-2xl font-bold">Fen Bilimleri Laboratuvarı</h2>
              <p className="text-xs sm:text-sm text-slate-200">
                Merak Et → Tahmin Et → Deneyimle → Gözlem Yap → Açıkla → Öğren → Test Et.
              </p>
            </div>
          </div>
          {renderTopicMap(scienceTopics)}
        </div>
      )}

      {/* SECTION: DIRECT VIRTUAL LAB SANDBOX */}
      {section === 'sanal_lab' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Sanal Fen Laboratuvarı
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                Değişkenleri değiştirerek sonuçları canlı gözlemle. Tüm simülasyonlar 7. sınıf TYMM öğrenme çıktılarıyla eşleştirilmiştir.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {LAB_CATALOG.map((lab) => {
                const done = state.completedExperiments.includes(lab.id);
                return (
                  <button
                    key={lab.id}
                    type="button"
                    onClick={() => setActiveLab(lab.id)}
                    className={`text-left rounded-xl border p-3.5 transition-colors min-h-[68px] ${
                      activeLab === lab.id
                        ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-mono">{lab.outcome}</span>
                      {done && <span className="text-emerald-600 font-semibold">Tamamlandı</span>}
                    </div>
                    <div className="font-semibold text-sm text-slate-900 dark:text-white mt-0.5">
                      {lab.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{lab.unit}</div>
                  </button>
                );
              })}
            </div>

            <VirtualScienceLab
              simulationId={activeLab}
              safetyWarning={
                activeLab === 'electric_circuit_lab'
                  ? 'Evdeki 220V prizlerle asla deney yapma! Gerçek devre deneyleri yalnızca 1,5V pille ve yetişkin gözetiminde yapılmalıdır.'
                  : activeLab === 'light_refraction_lens'
                  ? 'Gerçek merceklerle güneş ışığını gözüne veya kuru yapraklara odaklama; yetişkin gözetiminde çalış.'
                  : undefined
              }
              isCompleted={state.completedExperiments.includes(activeLab)}
              onCompleteExperiment={() => {
                const meta = LAB_CATALOG.find((l) => l.id === activeLab);
                completeVirtualExperiment(activeLab, meta?.title ?? 'Sanal Deney');
              }}
            />
          </div>
        </div>
      )}

      {/* CURRICULUM TRANSPARENCY & MULTI-GRADE ARCHITECTURE FOOTER */}
      <section className="rounded-2xl bg-surface dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Müfredat Doğruluk Şeffaflığı ve Resmî MEB Kaynakları
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              ZihinPark, 2026–2027 Türkiye Yüzyılı Maarif Modeli 7. sınıf öğretim programını esas alır. Resmî PDF metniyle birebir teyit edilmeyen alt kodlar açıkça “Resmî PDF Teyidi İşaretli” olarak belirtilir. 8. sınıf LGS konuları zorunlu ders olarak yüklenmez.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {OFFICIAL_MEB_SOURCES.map((src) => (
            <a
              key={src.url}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 hover:border-teal-500 transition-colors flex flex-col justify-between gap-1"
            >
              <div className="flex items-center justify-between gap-1 text-xs font-semibold text-slate-900 dark:text-white">
                <span className="truncate">{src.name}</span>
                <ExternalLink className="w-3.5 h-3.5 text-teal-600 shrink-0" />
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                {src.description}
              </span>
            </a>
          ))}
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">
            <BookOpen className="w-4 h-4 text-teal-600" />
            <span>Çok Sınıflı Mimari Yol Haritası (5–8. Sınıflar)</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
            {FUTURE_GRADES_ROADMAP.map((g) => (
              <div
                key={g.grade}
                className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800 p-2.5"
              >
                <div className="font-semibold text-slate-900 dark:text-white">
                  {g.grade}. Sınıf · <span className="text-teal-700 dark:text-teal-400">{g.status}</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {g.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
