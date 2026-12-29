import React, { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Pause, Play, RotateCcw } from 'lucide-react';
import { ScienceSimulationId } from '../models/types';

interface VirtualLabProps {
  simulationId: ScienceSimulationId;
  safetyWarning?: string;
  onCompleteExperiment?: () => void;
  isCompleted?: boolean;
}

const ELEMENTS_1_TO_10 = [
  { z: 1, symbol: 'H', name: 'Hidrojen' },
  { z: 2, symbol: 'He', name: 'Helyum' },
  { z: 3, symbol: 'Li', name: 'Lityum' },
  { z: 4, symbol: 'Be', name: 'Berilyum' },
  { z: 5, symbol: 'B', name: 'Bor' },
  { z: 6, symbol: 'C', name: 'Karbon' },
  { z: 7, symbol: 'N', name: 'Azot' },
  { z: 8, symbol: 'O', name: 'Oksijen' },
  { z: 9, symbol: 'F', name: 'Flor' },
  { z: 10, symbol: 'Ne', name: 'Neon' },
];

export const VirtualScienceLab: React.FC<VirtualLabProps> = ({
  simulationId,
  safetyWarning,
  onCompleteExperiment,
  isCompleted = false,
}) => {
  // 1. Space Telescope state
  const [starMass, setStarMass] = useState(1.0); // Solar masses
  const [lightPollution, setLightPollution] = useState(20); // %

  // 2. Force & Energy Ramp state
  const [massKg, setMassKg] = useState(4);
  const [startHeight, setStartHeight] = useState(8); // meters
  const [friction, setFriction] = useState(0); // 0 to 0.4
  const [rampProgress, setRampProgress] = useState(0); // 0 top -> 1 bottom
  const [rampPlaying, setRampPlaying] = useState(false);

  // 3. Body Systems state
  const [activity, setActivity] = useState<'dinlenme' | 'yuruyus' | 'kosu'>('dinlenme');
  const [focusSystem, setFocusSystem] = useState<'sindirim' | 'dolasim' | 'solunum' | 'bosaltim'>('dolasim');

  // 4. Light Refraction & Lens state
  const [opticsMode, setOpticsMode] = useState<'kirilma' | 'ince_mercek' | 'kalin_mercek'>('kirilma');
  const [incidentAngle, setIncidentAngle] = useState(40);
  const [medium1, setMedium1] = useState<'hava' | 'su' | 'cam'>('hava');
  const [medium2, setMedium2] = useState<'hava' | 'su' | 'cam'>('cam');

  // 5. Atom Builder state
  const [protons, setProtons] = useState(6);
  const [neutrons, setNeutrons] = useState(6);
  const [electrons, setElectrons] = useState(6);

  // 6. Electric Circuit state
  const [batteryCount, setBatteryCount] = useState(2);
  const [bulbCount, setBulbCount] = useState(2);
  const [circuitType, setCircuitType] = useState<'seri' | 'paralel'>('seri');
  const [switchClosed, setSwitchClosed] = useState(true);

  useEffect(() => {
    if (!rampPlaying) return;
    const timer = setInterval(() => {
      setRampProgress((prev) => {
        if (prev >= 1) {
          setRampPlaying(false);
          return 1;
        }
        return Math.min(1, prev + 0.04);
      });
    }, 45);
    return () => clearInterval(timer);
  }, [rampPlaying]);

  // Derived physics calculations (scientifically accurate)
  const g = 10; // m/s^2 standard 7th grade MEB approximation
  const totalEnergy = massKg * g * startHeight;
  const currentHeight = startHeight * (1 - rampProgress);
  const ep = Math.round(massKg * g * currentHeight);
  const thermalLoss = Math.round(totalEnergy * friction * rampProgress);
  const ek = Math.max(0, Math.round(totalEnergy - ep - thermalLoss));

  // Snell's Law calculation
  const nMap = { hava: 1.0, su: 1.33, cam: 1.5 };
  const n1 = nMap[medium1];
  const n2 = nMap[medium2];
  const sinTheta2 = (n1 / n2) * Math.sin((incidentAngle * Math.PI) / 180);
  const totalInternalReflection = sinTheta2 > 1;
  const refractedAngle = totalInternalReflection
    ? incidentAngle
    : Math.round((Math.asin(sinTheta2) * 180) / Math.PI);

  // Circuit Ohm's Law calculation (each battery 1.5V, each bulb 3 Ohm)
  const voltage = batteryCount * 1.5;
  const rBulb = 3;
  const rEq = circuitType === 'seri' ? bulbCount * rBulb : rBulb / bulbCount;
  const totalCurrent = switchClosed ? voltage / rEq : 0;
  const bulbCurrent = switchClosed
    ? circuitType === 'seri'
      ? totalCurrent
      : voltage / rBulb
    : 0;
  const bulbBrightness = Math.min(1, bulbCurrent / 1.5);

  const elementInfo = ELEMENTS_1_TO_10[Math.min(9, Math.max(0, protons - 1))];
  const netCharge = protons - electrons;

  return (
    <div className="space-y-4">
      {safetyWarning && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 p-3.5 flex items-start gap-2.5 text-xs text-amber-950 dark:text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <span>
            <strong>Güvenlik Uyarısı:</strong> {safetyWarning}
          </span>
        </div>
      )}

      {/* 2-Zone Sandbox Layout: Stage + Control Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT/TOP ZONE: Interactive Visual Stage */}
        <div className="lg:col-span-7 rounded-2xl bg-[#0B1222] text-white border border-slate-800 p-4 flex flex-col justify-between min-h-[300px]">
          {simulationId === 'space_telescope' && (() => {
            const starColor =
              starMass < 0.8 ? '#F87171' : starMass < 8 ? '#FACC15' : '#60A5FA';
            const starTemp =
              starMass < 0.8 ? '3.500 K (Kırmızı)' : starMass < 8 ? '5.800 K (Sarı)' : '25.000 K (Mavi-Beyaz)';
            const finalStage =
              starMass < 8
                ? 'Kızıl Dev → Gezegenimsi Bulutsu → Beyaz Cüce'
                : starMass < 18
                ? 'Kızıl Süperdev → Süpernova → Nötron Yıldızı'
                : 'Kızıl Süperdev → Süpernova → Kara Delik';
            const visibleStars = Math.max(4, Math.round(40 * (1 - lightPollution / 100)));

            return (
              <>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                  <span>Gözlemevi Görünümü</span>
                  <span className="font-mono tabular-nums">Görünür Yıldız: {visibleStars}</span>
                </div>
                <svg viewBox="0 0 400 220" className="w-full h-52 rounded-xl bg-[#050A18]">
                  {/* Light pollution sky glow */}
                  <rect
                    width="400"
                    height="220"
                    fill={`rgba(245, 158, 11, ${(lightPollution / 100) * 0.42})`}
                  />
                  {/* Background stars */}
                  {Array.from({ length: visibleStars }).map((_, i) => (
                    <circle
                      key={i}
                      cx={(i * 67 + 23) % 380 + 10}
                      cy={(i * 43 + 17) % 190 + 12}
                      r={(i % 3) * 0.6 + 0.8}
                      fill="#E2E8F0"
                      opacity={Math.max(0.2, 1 - lightPollution / 110)}
                    />
                  ))}
                  {/* Main observed star */}
                  <circle
                    cx="200"
                    cy="110"
                    r={Math.min(58, 18 + starMass * 1.8)}
                    fill={starColor}
                    opacity="0.22"
                  />
                  <circle
                    cx="200"
                    cy="110"
                    r={Math.min(42, 12 + starMass * 1.3)}
                    fill={starColor}
                  />
                  {/* Crosshair */}
                  <circle cx="200" cy="110" r="78" fill="none" stroke="#14B8A6" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                </svg>
                <div className="mt-3 text-xs space-y-1 text-slate-200">
                  <div>
                    Yüzey Sıcaklığı: <strong className="text-teal-300">{starTemp}</strong>
                  </div>
                  <div>
                    Yaşam Döngüsü: <strong className="text-amber-300">{finalStage}</strong>
                  </div>
                </div>
              </>
            );
          })()}

          {simulationId === 'force_energy_ramp' && (
            <>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span>Eğik Düzlem Enerji Dönüşümü (g = 10 m/s²)</span>
                <span className="font-mono tabular-nums">Toplam: {totalEnergy} J</span>
              </div>
              <svg viewBox="0 0 400 185" className="w-full h-44 rounded-xl bg-slate-900">
                {/* Ground */}
                <line x1="20" y1="160" x2="380" y2="160" stroke="#475569" strokeWidth="3" />
                {/* Ramp */}
                <polygon
                  points={`40,160 40,${160 - startHeight * 11} 330,160`}
                  fill="#1E293B"
                  stroke="#14B8A6"
                  strokeWidth="2"
                />
                {/* Moving cart */}
                {(() => {
                  const x = 48 + rampProgress * 265;
                  const topY = 160 - startHeight * 11;
                  const y = topY + rampProgress * (160 - topY) - 14;
                  return (
                    <g transform={`translate(${x}, ${y})`}>
                      <rect x="-14" y="-12" width="28" height="18" rx="4" fill="#F59E0B" />
                      <text x="0" y="1" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="bold">
                        {massKg}kg
                      </text>
                    </g>
                  );
                })()}
                <text x="16" y={160 - startHeight * 5.5} fill="#94A3B8" fontSize="10">
                  h={startHeight}m
                </text>
              </svg>
              {/* Live Energy Bars */}
              <div className="grid grid-cols-3 gap-3 mt-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sky-300">Potansiyel</span>
                    <span className="font-mono tabular-nums">{ep} J</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-sky-500 transition-all"
                      style={{ width: `${totalEnergy ? (ep / totalEnergy) * 100 : 0}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-emerald-300">Kinetik</span>
                    <span className="font-mono tabular-nums">{ek} J</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all"
                      style={{ width: `${totalEnergy ? (ek / totalEnergy) * 100 : 0}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-amber-300">Isı (Sürtünme)</span>
                    <span className="font-mono tabular-nums">{thermalLoss} J</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-amber-500 transition-all"
                      style={{ width: `${totalEnergy ? (thermalLoss / totalEnergy) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          {simulationId === 'body_systems_explorer' && (() => {
            const bpm = activity === 'dinlenme' ? 72 : activity === 'yuruyus' ? 105 : 152;
            const breaths = activity === 'dinlenme' ? 14 : activity === 'yuruyus' ? 22 : 36;
            const infoMap = {
              sindirim: 'Besinler ağız, mide ve ince bağırsakta parçalanarak kana geçecek boyuta indirilir.',
              dolasim: 'Kalp oksijen ve besinleri tüm hücrelere pompalar; atıkları boşaltım organlarına taşır.',
              solunum: 'Akciğerlerdeki alveoller havadaki O₂ gazını kana geçirir, CO₂ gazını dışarı verir.',
              bosaltim: 'Böbrekler kanı süzerek zararlı atıkları ve fazla suyu idrar şeklinde uzaklaştırır.',
            };
            return (
              <>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                  <span>Vücut Sistemleri Etkileşim Modeli</span>
                  <span className="font-mono tabular-nums">
                    Nabız: {bpm} atım/dk · Solunum: {breaths}/dk
                  </span>
                </div>
                <svg viewBox="0 0 360 210" className="w-full h-52 rounded-xl bg-slate-900">
                  {/* Stylized torso outline */}
                  <rect x="115" y="18" width="130" height="176" rx="46" fill="#1E293B" stroke="#334155" strokeWidth="2" />
                  {/* Lungs (Solunum) */}
                  <ellipse
                    cx="154"
                    cy="74"
                    rx="22"
                    ry="30"
                    fill={focusSystem === 'solunum' ? '#14B8A6' : '#334155'}
                    opacity="0.85"
                  />
                  <ellipse
                    cx="206"
                    cy="74"
                    rx="22"
                    ry="30"
                    fill={focusSystem === 'solunum' ? '#14B8A6' : '#334155'}
                    opacity="0.85"
                  />
                  {/* Heart (Dolaşım) */}
                  <circle
                    cx="182"
                    cy="78"
                    r={activity === 'kosu' ? 15 : 13}
                    fill={focusSystem === 'dolasim' ? '#EF4444' : '#991B1B'}
                  />
                  {/* Stomach / Intestine (Sindirim) */}
                  <rect
                    x="150"
                    y="112"
                    width="60"
                    height="32"
                    rx="12"
                    fill={focusSystem === 'sindirim' ? '#F59E0B' : '#475569'}
                  />
                  {/* Kidneys (Boşaltım) */}
                  <ellipse
                    cx="152"
                    cy="160"
                    rx="10"
                    ry="14"
                    fill={focusSystem === 'bosaltim' ? '#8B5CF6' : '#475569'}
                  />
                  <ellipse
                    cx="208"
                    cy="160"
                    rx="10"
                    ry="14"
                    fill={focusSystem === 'bosaltim' ? '#8B5CF6' : '#475569'}
                  />
                  <text x="180" y="204" textAnchor="middle" fill="#94A3B8" fontSize="10">
                    Odak: {focusSystem.toUpperCase()} SİSTEMİ
                  </text>
                </svg>
                <p className="mt-2.5 text-xs text-slate-200 leading-relaxed">{infoMap[focusSystem]}</p>
              </>
            );
          })()}

          {simulationId === 'light_refraction_lens' && (
            <>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span>Optik Masası Simülasyonu</span>
                {opticsMode === 'kirilma' && (
                  <span className="font-mono tabular-nums">
                    Gelme: {incidentAngle}° → {totalInternalReflection ? 'Tam Yansıma' : `Kırılma: ${refractedAngle}°`}
                  </span>
                )}
              </div>
              <svg viewBox="0 0 400 210" className="w-full h-52 rounded-xl bg-slate-900">
                {opticsMode === 'kirilma' ? (
                  <>
                    {/* Top medium */}
                    <rect x="0" y="0" width="400" height="105" fill={medium1 === 'hava' ? '#0F172A' : medium1 === 'su' ? '#0C4A6E' : '#1E3A5F'} />
                    {/* Bottom medium */}
                    <rect x="0" y="105" width="400" height="105" fill={medium2 === 'hava' ? '#0F172A' : medium2 === 'su' ? '#0369A1' : '#1D4ED8'} opacity="0.65" />
                    {/* Normal dashed line */}
                    <line x1="200" y1="10" x2="200" y2="200" stroke="#94A3B8" strokeDasharray="5 5" strokeWidth="1.5" />
                    {/* Interface */}
                    <line x1="0" y1="105" x2="400" y2="105" stroke="#E2E8F0" strokeWidth="1.5" />
                    {/* Incident ray */}
                    {(() => {
                      const rad1 = (incidentAngle * Math.PI) / 180;
                      const x1 = 200 - Math.sin(rad1) * 95;
                      const y1 = 105 - Math.cos(rad1) * 95;
                      const rad2 = (refractedAngle * Math.PI) / 180;
                      const x2 = 200 + Math.sin(rad2) * 95;
                      const y2 = totalInternalReflection
                        ? 105 - Math.cos(rad2) * 95
                        : 105 + Math.cos(rad2) * 95;
                      return (
                        <>
                          <line x1={x1} y1={y1} x2="200" y2="105" stroke="#FACC15" strokeWidth="3" />
                          <line x1="200" y1="105" x2={x2} y2={y2} stroke="#2DD4BF" strokeWidth="3" />
                        </>
                      );
                    })()}
                    <text x="14" y="24" fill="#CBD5E1" fontSize="11">1. Ortam: {medium1.toUpperCase()} (n={n1})</text>
                    <text x="14" y="194" fill="#CBD5E1" fontSize="11">2. Ortam: {medium2.toUpperCase()} (n={n2})</text>
                  </>
                ) : (
                  <>
                    {/* Principal axis */}
                    <line x1="15" y1="105" x2="385" y2="105" stroke="#64748B" strokeDasharray="4 4" />
                    {opticsMode === 'ince_mercek' ? (
                      <>
                        {/* Convex lens */}
                        <path d="M200,30 Q222,105 200,180 Q178,105 200,30 Z" fill="#38BDF8" fillOpacity="0.35" stroke="#38BDF8" strokeWidth="2" />
                        {/* Parallel rays converging to F (x=310) */}
                        <line x1="30" y1="65" x2="200" y2="65" stroke="#FACC15" strokeWidth="2.5" />
                        <line x1="200" y1="65" x2="355" y2="123" stroke="#2DD4BF" strokeWidth="2.5" />
                        <line x1="30" y1="145" x2="200" y2="145" stroke="#FACC15" strokeWidth="2.5" />
                        <line x1="200" y1="145" x2="355" y2="87" stroke="#2DD4BF" strokeWidth="2.5" />
                        <circle cx="310" cy="105" r="5" fill="#F59E0B" />
                        <text x="306" y="124" fill="#F59E0B" fontSize="12" fontWeight="bold">F (Odak)</text>
                      </>
                    ) : (
                      <>
                        {/* Concave lens */}
                        <path d="M185,30 Q200,105 185,180 L215,180 Q200,105 215,30 Z" fill="#A78BFA" fillOpacity="0.35" stroke="#A78BFA" strokeWidth="2" />
                        <line x1="30" y1="65" x2="200" y2="65" stroke="#FACC15" strokeWidth="2.5" />
                        <line x1="200" y1="65" x2="365" y2="25" stroke="#2DD4BF" strokeWidth="2.5" />
                        <line x1="110" y1="105" x2="200" y2="65" stroke="#2DD4BF" strokeDasharray="3 3" strokeWidth="1.5" opacity="0.7" />
                        <line x1="30" y1="145" x2="200" y2="145" stroke="#FACC15" strokeWidth="2.5" />
                        <line x1="200" y1="145" x2="365" y2="185" stroke="#2DD4BF" strokeWidth="2.5" />
                        <line x1="110" y1="105" x2="200" y2="145" stroke="#2DD4BF" strokeDasharray="3 3" strokeWidth="1.5" opacity="0.7" />
                        <circle cx="110" cy="105" r="5" fill="#F59E0B" />
                        <text x="95" y="124" fill="#F59E0B" fontSize="12" fontWeight="bold">F (Sanal Odak)</text>
                      </>
                    )}
                  </>
                )}
              </svg>
              <p className="mt-2.5 text-xs text-slate-300">
                {opticsMode === 'kirilma'
                  ? n2 > n1
                    ? 'Işık daha yoğun ortama geçti: Yavaşladı ve normale yaklaştı.'
                    : n2 < n1
                    ? 'Işık daha az yoğun ortama geçti: Hızlandı ve normalden uzaklaştı.'
                    : 'Ortam yoğunlukları eşit olduğu için ışık kırılmadan doğrusal devam etti.'
                  : opticsMode === 'ince_mercek'
                  ? 'İnce kenarlı (yakınsak) mercek paralel gelen ışınları odak noktasında (F) toplar.'
                  : 'Kalın kenarlı (ıraksak) mercek paralel ışınları uzantısı odaktan geçecek biçimde dağıtır.'}
              </p>
            </>
          )}

          {simulationId === 'atom_builder' && (() => {
            const shell1 = Math.min(2, electrons);
            const shell2 = Math.max(0, electrons - 2);
            return (
              <>
                <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                  <span>
                    Element: <strong className="text-teal-300">{elementInfo.name} ({elementInfo.symbol})</strong>
                  </span>
                  <span className="font-mono">
                    Yük: {netCharge === 0 ? 'Nötr (0)' : netCharge > 0 ? `+${netCharge} (Katyon)` : `${netCharge} (Anyon)`}
                  </span>
                </div>
                <svg viewBox="0 0 360 210" className="w-full h-52 rounded-xl bg-slate-900">
                  {/* Electron shells */}
                  <circle cx="180" cy="105" r="48" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
                  <circle cx="180" cy="105" r="82" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
                  {/* Nucleus */}
                  <circle cx="180" cy="105" r="24" fill="#1E293B" stroke="#F59E0B" strokeWidth="2" />
                  <text x="180" y="102" textAnchor="middle" fill="#F87171" fontSize="10" fontWeight="bold">
                    {protons} p+
                  </text>
                  <text x="180" y="115" textAnchor="middle" fill="#CBD5E1" fontSize="10">
                    {neutrons} n0
                  </text>
                  {/* Shell 1 electrons */}
                  {Array.from({ length: shell1 }).map((_, idx) => {
                    const angle = idx * Math.PI;
                    return (
                      <circle
                        key={`s1-${idx}`}
                        cx={180 + Math.cos(angle) * 48}
                        cy={105 + Math.sin(angle) * 48}
                        r="6"
                        fill="#2DD4BF"
                      />
                    );
                  })}
                  {/* Shell 2 electrons */}
                  {Array.from({ length: shell2 }).map((_, idx) => {
                    const angle = (idx / Math.max(1, shell2)) * Math.PI * 2;
                    return (
                      <circle
                        key={`s2-${idx}`}
                        cx={180 + Math.cos(angle) * 82}
                        cy={105 + Math.sin(angle) * 82}
                        r="6"
                        fill="#38BDF8"
                      />
                    );
                  })}
                </svg>
                <p className="mt-2.5 text-xs text-slate-300">
                  Proton sayısı (Atom Numarası = {protons}) elementin kimliğini belirler. Nötr atom için proton ve elektron sayısı eşit olmalıdır.
                </p>
              </>
            );
          })()}

          {simulationId === 'electric_circuit_lab' && (
            <>
              <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
                <span>Elektrik Devresi ({circuitType === 'seri' ? 'Seri Bağlı' : 'Paralel Bağlı'})</span>
                <span className="font-mono tabular-nums">
                  Gerilim: {voltage.toFixed(1)} V · Akım: {totalCurrent.toFixed(2)} A
                </span>
              </div>
              <svg viewBox="0 0 400 205" className="w-full h-52 rounded-xl bg-slate-900">
                {/* Main wire loop */}
                <rect x="45" y="35" width="310" height="135" rx="16" fill="none" stroke={switchClosed ? '#14B8A6' : '#475569'} strokeWidth="3" />
                {/* Batteries on bottom */}
                <rect x="135" y="154" width="130" height="30" rx="6" fill="#1E293B" stroke="#F59E0B" strokeWidth="1.5" />
                <text x="200" y="173" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="bold">
                  {batteryCount} Pil ({voltage.toFixed(1)} V)
                </text>
                {/* Switch on left */}
                <circle cx="45" cy="100" r="6" fill={switchClosed ? '#10B981' : '#EF4444'} />
                <text x="58" y="104" fill="#CBD5E1" fontSize="10">
                  {switchClosed ? 'Kapalı (Açık Devre Yok)' : 'Açık (Akım Geçmez)'}
                </text>
                {/* Bulbs on top */}
                {Array.from({ length: bulbCount }).map((_, idx) => {
                  const bx = 115 + idx * (170 / Math.max(1, bulbCount - 1 || 1));
                  const cx = bulbCount === 1 ? 200 : bx;
                  return (
                    <g key={idx}>
                      {switchClosed && (
                        <circle
                          cx={cx}
                          cy="35"
                          r={18 + bulbBrightness * 14}
                          fill="#FACC15"
                          opacity={bulbBrightness * 0.35}
                        />
                      )}
                      <circle
                        cx={cx}
                        cy="35"
                        r="14"
                        fill={switchClosed ? '#FACC15' : '#334155'}
                        fillOpacity={switchClosed ? Math.max(0.35, bulbBrightness) : 1}
                        stroke="#FDE047"
                        strokeWidth="2"
                      />
                      <text x={cx} y="39" textAnchor="middle" fill="#0F172A" fontSize="10" fontWeight="bold">
                        L{idx + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <p className="mt-2.5 text-xs text-slate-300">
                Ampul başına akım: <strong className="font-mono text-amber-300">{bulbCurrent.toFixed(2)} A</strong> ·{' '}
                {circuitType === 'seri'
                  ? 'Seri devrede ampul ekledikçe toplam direnç artar ve parlaklık azalır.'
                  : 'Paralel devrede her ampul pil gerilimini doğrudan alır; parlaklık korunur.'}
              </p>
            </>
          )}
        </div>

        {/* RIGHT/BOTTOM ZONE: Parameter Control Deck */}
        <div className="lg:col-span-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              Deney Değişkenleri
            </h4>

            {simulationId === 'space_telescope' && (
              <>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-700 dark:text-slate-300">Yıldız Kütlesi</span>
                    <span className="font-mono tabular-nums text-teal-700 dark:text-teal-400">
                      {starMass.toFixed(1)} Güneş Kütlesi
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={25}
                    step={0.5}
                    value={starMass}
                    onChange={(e) => setStarMass(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-700 dark:text-slate-300">Şehir Işık Kirliliği</span>
                    <span className="font-mono tabular-nums text-amber-700 dark:text-amber-400">
                      %{lightPollution}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={95}
                    step={5}
                    value={lightPollution}
                    onChange={(e) => setLightPollution(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
              </>
            )}

            {simulationId === 'force_energy_ramp' && (
              <>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-700 dark:text-slate-300">Cismin Kütlesi</span>
                    <span className="font-mono tabular-nums">{massKg} kg</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={10}
                    step={1}
                    value={massKg}
                    onChange={(e) => setMassKg(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-700 dark:text-slate-300">Başlangıç Yüksekliği</span>
                    <span className="font-mono tabular-nums">{startHeight} m</span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={12}
                    step={1}
                    value={startHeight}
                    onChange={(e) => setStartHeight(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-700 dark:text-slate-300">Yüzey Sürtünmesi</span>
                    <span className="font-mono tabular-nums">%{Math.round(friction * 100)}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={0.4}
                    step={0.05}
                    value={friction}
                    onChange={(e) => setFriction(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (rampProgress >= 1) setRampProgress(0);
                      setRampPlaying((p) => !p);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F1D3A] dark:bg-teal-600 py-2.5 text-xs font-semibold text-white min-h-[42px]"
                  >
                    {rampPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {rampPlaying ? 'Duraklat' : 'Cismi Bırak'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRampPlaying(false);
                      setRampProgress(0);
                    }}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-700 px-3 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 min-h-[42px]"
                    aria-label="Sıfırla"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {simulationId === 'body_systems_explorer' && (
              <>
                <div>
                  <span className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Aktivite Düzeyi
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['dinlenme', 'yuruyus', 'kosu'] as const).map((a) => (
                      <button
                        key={a}
                        type="button"
                        onClick={() => setActivity(a)}
                        className={`rounded-lg py-2 text-xs font-semibold min-h-[40px] ${
                          activity === a
                            ? 'bg-teal-600 text-white'
                            : 'bg-surface dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {a === 'dinlenme' ? 'Dinlenme' : a === 'yuruyus' ? 'Yürüyüş' : 'Koşu'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    İncelenecek Sistem
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        ['sindirim', 'Sindirim'],
                        ['dolasim', 'Dolaşım'],
                        ['solunum', 'Solunum'],
                        ['bosaltim', 'Boşaltım'],
                      ] as const
                    ).map(([id, label]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setFocusSystem(id)}
                        className={`rounded-lg py-2 text-xs font-semibold min-h-[40px] ${
                          focusSystem === id
                            ? 'bg-[#0F1D3A] dark:bg-violet-600 text-white'
                            : 'bg-surface dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {simulationId === 'light_refraction_lens' && (
              <>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      ['kirilma', 'Kırılma'],
                      ['ince_mercek', 'İnce Mercek'],
                      ['kalin_mercek', 'Kalın Mercek'],
                    ] as const
                  ).map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setOpticsMode(m)}
                      className={`rounded-lg py-2 text-xs font-semibold min-h-[40px] ${
                        opticsMode === m
                          ? 'bg-teal-600 text-white'
                          : 'bg-surface dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {opticsMode === 'kirilma' && (
                  <>
                    <div>
                      <div className="flex justify-between text-xs font-medium mb-1">
                        <span>Gelme Açısı</span>
                        <span className="font-mono tabular-nums">{incidentAngle}°</span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={75}
                        step={5}
                        value={incidentAngle}
                        onChange={(e) => setIncidentAngle(Number(e.target.value))}
                        className="w-full accent-teal-600"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">
                          1. Ortam
                        </label>
                        <select
                          value={medium1}
                          onChange={(e) => setMedium1(e.target.value as 'hava' | 'su' | 'cam')}
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-surface dark:bg-slate-800 px-2.5 py-2 text-xs min-h-[40px]"
                        >
                          <option value="hava">Hava (n=1,00)</option>
                          <option value="su">Su (n=1,33)</option>
                          <option value="cam">Cam (n=1,50)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-slate-600 dark:text-slate-400 mb-1">
                          2. Ortam
                        </label>
                        <select
                          value={medium2}
                          onChange={(e) => setMedium2(e.target.value as 'hava' | 'su' | 'cam')}
                          className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-surface dark:bg-slate-800 px-2.5 py-2 text-xs min-h-[40px]"
                        >
                          <option value="hava">Hava (n=1,00)</option>
                          <option value="su">Su (n=1,33)</option>
                          <option value="cam">Cam (n=1,50)</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}

            {simulationId === 'atom_builder' && (
              <div className="space-y-3">
                {[
                  { label: 'Proton (+)', val: protons, set: setProtons, min: 1, max: 10 },
                  { label: 'Nötron (0)', val: neutrons, set: setNeutrons, min: 0, max: 12 },
                  { label: 'Elektron (-)', val: electrons, set: setElectrons, min: 1, max: 10 },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {row.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => row.set((v) => Math.max(row.min, v - 1))}
                        className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-surface dark:bg-slate-800 font-bold"
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-mono font-semibold tabular-nums">
                        {row.val}
                      </span>
                      <button
                        type="button"
                        onClick={() => row.set((v) => Math.min(row.max, v + 1))}
                        className="w-9 h-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-surface dark:bg-slate-800 font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {simulationId === 'electric_circuit_lab' && (
              <>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCircuitType('seri')}
                    className={`rounded-lg py-2 text-xs font-semibold min-h-[40px] ${
                      circuitType === 'seri'
                        ? 'bg-teal-600 text-white'
                        : 'bg-surface dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Seri Bağlantı
                  </button>
                  <button
                    type="button"
                    onClick={() => setCircuitType('paralel')}
                    className={`rounded-lg py-2 text-xs font-semibold min-h-[40px] ${
                      circuitType === 'paralel'
                        ? 'bg-teal-600 text-white'
                        : 'bg-surface dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    Paralel Bağlantı
                  </button>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span>Pil Sayısı (1,5 V)</span>
                    <span className="font-mono tabular-nums">{batteryCount} pil</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={batteryCount}
                    onChange={(e) => setBatteryCount(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span>Ampul Sayısı</span>
                    <span className="font-mono tabular-nums">{bulbCount} ampul</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={bulbCount}
                    onChange={(e) => setBulbCount(Number(e.target.value))}
                    className="w-full accent-teal-600"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setSwitchClosed((s) => !s)}
                  className={`w-full rounded-xl py-2.5 text-xs font-semibold min-h-[42px] ${
                    switchClosed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 text-white'
                  }`}
                >
                  Anahtar: {switchClosed ? 'Kapalı (Akım Akıyor)' : 'Açık (Devre Kesik)'}
                </button>
              </>
            )}
          </div>

          {onCompleteExperiment && (
            <button
              type="button"
              onClick={onCompleteExperiment}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-700 py-2.5 text-xs font-semibold text-white transition-colors min-h-[44px]"
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'Deney Tamamlandı (Tekrar Kaydet)' : 'Gözlemimi Kaydet & Deneyi Tamamla'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
