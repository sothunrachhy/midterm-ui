import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flame,
  Headphones,
  ListChecks,
  Pause,
  Pencil,
  Play,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';

const CHART_SETS = {
  '7D': [
    { day: '06/12', shortDay: 'M', focus: 50, study: 39 },
    { day: '07/12', shortDay: 'T', focus: 66, study: 58 },
    { day: '08/12', shortDay: 'W', focus: 42, study: 33 },
    { day: '09/12', shortDay: 'T', focus: 83, study: 72 },
    { day: '10/12', shortDay: 'F', focus: 72, study: 61 },
    { day: '11/12', shortDay: 'S', focus: 90, study: 81 },
    { day: '12/12', shortDay: 'S', focus: 60, study: 52 },
  ],
  '30D': [
    { day: 'Wk 1', shortDay: 'W1', focus: 62, study: 54 },
    { day: 'Wk 2', shortDay: 'W2', focus: 74, study: 66 },
    { day: 'Wk 3', shortDay: 'W3', focus: 58, study: 49 },
    { day: 'Wk 4', shortDay: 'W4', focus: 88, study: 79 },
    { day: 'Wk 5', shortDay: 'W5', focus: 76, study: 68 },
  ],
  '90D': [
    { day: 'Oct', shortDay: 'Oct', focus: 64, study: 55 },
    { day: 'Nov', shortDay: 'Nov', focus: 79, study: 71 },
    { day: 'Dec', shortDay: 'Dec', focus: 86, study: 77 },
  ],
};

function DistractionItemIcon({ index }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" className="shrink-0">
        <path
          d="M4.2 15.8L15.8 4.2M4.2 4.2L15.8 15.8"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M5.5 3.2L8.2 5.9M14.5 3.2L11.8 5.9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="10" cy="10" r="2.2" fill="#EEF2FF" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" className="shrink-0">
        <rect x="2.8" y="3.8" width="14.4" height="12.4" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M2.8 7.6H17.2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="5.4" cy="5.7" r="0.8" fill="currentColor" />
        <circle cx="7.8" cy="5.7" r="0.8" fill="currentColor" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 20 20" width="16" height="16" fill="none" className="shrink-0">
        <path
          d="M14.8 12.6C13.9 13 12.9 13.1 11.8 12.9C9.1 12.3 7.2 9.7 7.6 7C7.8 5.9 8.3 4.9 9.1 4.2C6 4.6 3.7 7.3 4 10.6C4.3 13.9 7.2 16.4 10.6 16.1C12.4 15.9 13.9 14.6 14.8 12.6Z"
          fill="currentColor"
        />
        <path
          d="M14.2 4.5L14.7 6L16.2 6.5L14.7 7L14.2 8.5L13.7 7L12.2 6.5L13.7 6L14.2 4.5Z"
          fill="#5B6CD8"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" className="shrink-0">
      <circle cx="10" cy="10" r="5.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="2.2" fill="currentColor" />
      <path
        d="M10 2.5V4.5M10 15.5V17.5M2.5 10H4.5M15.5 10H17.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function OverviewScreen({
  isMobile,
  isLandscape = false,
  isPhoneLandscape = false,
  lang,
  readinessPct,
  tasks,
  pinnedTask,
  envChecklist,
  blockedCount,
  shieldEnabled,
  currentTrack,
  isPlayingMusic,
  focusMinutesToday,
  onNavigate,
  onToggleEnvItem,
  onToggleMusic,
  onToggleTask,
  onOpenAdd,
}) {
  const [range, setRange] = useState('7D');
  const [mobilePage, setMobilePage] = useState(0); // 0 = Radial Icon Hub, 1 = Minimal Stats
  const isCapture = typeof window !== 'undefined' && window.location.search.includes('capture=1');

  const doneCount = tasks.filter((t) => t.done).length;
  const envDone = envChecklist.filter((i) => i.checked).length;
  const envPct = Math.round((envDone / Math.max(1, envChecklist.length)) * 100);
  const taskPct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  const shieldPct = shieldEnabled ? Math.min(100, blockedCount * 20) : 0;

  // Overall ring defaults to 80% on initial data (80% shield, 50% desk, 25% plan) and updates live
  const overallPct = Math.min(
    100,
    Math.round(shieldPct * 0.65 + envPct * 0.4 + taskPct * 0.32)
  );
  const donutCircumference = 2 * Math.PI * 54;
  const donutOffset = donutCircumference * (1 - overallPct / 100);

  const isKh = lang === 'kh';

  const activeChartData = CHART_SETS[range].map((item, idx, arr) =>
    range === '7D' && idx === arr.length - 1 && focusMinutesToday !== 45
      ? { ...item, focus: Math.min(100, focusMinutesToday) }
      : item
  );

  /* ==================== ULTRA-MINIMAL MOBILE RADIAL LIQUID GLASS HOME ==================== */
  if (isMobile) {
    const mobileKpis = [
      {
        label: isKh ? 'ផ្ដោត' : 'Focus',
        value: `${focusMinutesToday}m`,
        icon: Clock,
        bg: 'border-sky-300/60 bg-sky-400/22 text-sky-200',
        action: () => onNavigate('studio'),
      },
      {
        label: isKh ? 'ផែនការ' : 'Plan',
        value: `${doneCount}/${tasks.length}`,
        icon: CheckCircle2,
        bg: 'border-indigo-300/60 bg-indigo-400/22 text-indigo-200',
        action: () => onNavigate('tasks'),
      },
      {
        label: isKh ? 'ការពារ' : 'Shield',
        value: shieldEnabled ? `${blockedCount}` : '0',
        icon: ShieldCheck,
        bg: 'border-emerald-300/60 bg-emerald-400/22 text-emerald-200',
        action: () => onNavigate('shield'),
      },
      {
        label: isKh ? 'តុ' : 'Desk',
        value: `${envDone}/${envChecklist.length}`,
        icon: Target,
        bg: 'border-amber-300/60 bg-amber-400/22 text-amber-200',
        action: () => onNavigate('shield'),
      },
    ];

    const orbitalItems = [
      {
        id: 'focus',
        title: 'Focus',
        icon: Play,
        style: 'lg-orb-sky',
        coords: { top: '2%', left: '50%', transform: 'translateX(-50%)' },
        action: () => onNavigate('studio'),
      },
      {
        id: 'plan',
        title: 'Plan',
        icon: ListChecks,
        style: 'lg-orb-sky',
        coords: { top: '22%', left: '5%' },
        badge: tasks.filter((t) => !t.done).length,
        action: () => onNavigate('tasks'),
      },
      {
        id: 'add',
        title: 'Add',
        icon: Plus,
        style: 'lg-orb-pearl',
        coords: { top: '22%', right: '5%' },
        action: () => onOpenAdd && onOpenAdd(),
      },
      {
        id: 'shield',
        title: 'Shield',
        icon: ShieldCheck,
        style: 'lg-orb-smoke',
        coords: { bottom: '22%', left: '5%' },
        dot: shieldEnabled,
        action: () => onNavigate('shield'),
      },
      {
        id: 'music',
        title: 'Sound',
        icon: isPlayingMusic ? Pause : Headphones,
        style: 'lg-orb-bronze',
        coords: { bottom: '22%', right: '5%' },
        action: () => onToggleMusic(),
      },
      {
        id: 'stats',
        title: 'Stats',
        icon: Clock,
        style: 'lg-orb-blush',
        coords: { bottom: '2%', left: '50%', transform: 'translateX(-50%)' },
        action: () => setMobilePage(1),
      },
    ];

    if (mobilePage === 0) {
      if (isPhoneLandscape) {
        return (
          <div className="relative flex flex-1 min-h-full items-center justify-center gap-6 px-2">
            {/* Compact Landscape Hexagonal Liquid Glass Constellation */}
            <div className="relative h-[256px] w-[264px] shrink-0">
              <button
                onClick={() => setMobilePage(1)}
                aria-label="Readiness overview"
                title="Tap for stats"
                className="lg-center-ring absolute top-1/2 left-1/2 grid h-[92px] w-[92px] -translate-x-1/2 -translate-y-1/2 place-items-center transition hover:scale-[1.04] active:scale-95 cursor-pointer"
              >
                <div className="relative grid h-[70px] w-[70px] place-items-center rounded-full bg-slate-900/22 shadow-inner ring-1.5 ring-white/75 backdrop-blur-[2px]">
                  <svg viewBox="0 0 86 86" className="h-full w-full -rotate-90">
                    <circle cx="43" cy="43" r="35" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="5" />
                    <circle
                      cx="43"
                      cy="43"
                      r="35"
                      fill="none"
                      stroke="url(#mobCenterOrbRingLand)"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 35}
                      strokeDashoffset={2 * Math.PI * 35 * (1 - readinessPct / 100)}
                    />
                    <defs>
                      <linearGradient id="mobCenterOrbRingLand" x1="0" y1="0" x2="86" y2="86" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#7dd3fc" />
                        <stop offset="55%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#fde68a" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute text-[16px] font-extrabold leading-none tabular-nums text-white drop-shadow-[0_2px_8px_rgba(12,28,64,0.7)]">
                    {readinessPct}%
                  </span>
                </div>
              </button>

              {orbitalItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.id} className="absolute" style={item.coords}>
                    <button
                      onClick={item.action}
                      aria-label={item.title}
                      title={item.title}
                      className={`lg-orb ${item.style} relative grid h-[52px] w-[52px] place-items-center text-white cursor-pointer`}
                    >
                      <Icon className="h-5 w-5 drop-shadow-[0_2px_6px_rgba(12,32,76,0.35)]" strokeWidth={1.95} />
                      {item.badge > 0 && (
                        <span className="absolute -top-0.5 -right-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full border border-white/80 bg-[#0ea5e9] px-1 text-[9px] font-extrabold text-white shadow-sm">
                          {item.badge}
                        </span>
                      )}
                      {item.dot && (
                        <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-white/85 shadow-[0_0_8px_#34d399]" />
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Quick Controls: Page Dots + Play Halo FAB */}
            <div className="flex flex-col items-center gap-3.5">
              <div className="inline-flex flex-col items-center gap-2 rounded-full border-[1.25px] border-white/85 bg-[#7aa4d4]/28 px-2 py-3 shadow-[0_6px_18px_rgba(14,42,88,0.14),inset_0_1px_1px_rgba(255,255,255,0.75)] backdrop-blur-xl">
                {[0, 1, 2].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => (idx === 2 ? onNavigate('studio') : setMobilePage(idx))}
                    aria-label={idx === 0 ? 'Hub' : idx === 1 ? 'Stats' : 'Focus'}
                    className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
                      (idx === 0 && mobilePage === 0) || (idx === 1 && mobilePage === 1)
                        ? 'scale-110 bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]'
                        : 'bg-white/55 hover:bg-white/85'
                    }`}
                  />
                ))}
              </div>
              <div className="lg-fab-halo">
                <button
                  onClick={() => onNavigate('studio')}
                  aria-label="Start Focus"
                  title="Start Focus"
                  className="lg-fab-blue grid h-10 w-10 place-items-center text-white transition hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Play className="h-4.5 w-4.5 translate-x-[1px] fill-current drop-shadow-xs" />
                </button>
              </div>
            </div>
          </div>
        );
      }

      return (
        <div className="relative flex flex-1 min-h-full flex-col justify-between pt-0 pb-2">
          {/* Pure Icon-Only Radial Liquid Glass Constellation — Fluid Across Phones & Tablets */}
          <div className="relative mx-auto my-auto aspect-[336/356] w-full max-w-[300px] min-[390px]:max-w-[336px] md:max-w-[420px]">
            {/* Central Crystal-Clear Glass Focus Ring */}
            <button
              onClick={() => setMobilePage(1)}
              aria-label="Readiness overview"
              title="Tap for stats"
              className="lg-center-ring absolute top-1/2 left-1/2 grid h-[104px] w-[104px] min-[390px]:h-[116px] min-[390px]:w-[116px] md:h-[144px] md:w-[144px] -translate-x-1/2 -translate-y-1/2 place-items-center transition hover:scale-[1.04] active:scale-95 cursor-pointer"
            >
              <div className="relative grid h-[78px] w-[78px] min-[390px]:h-[86px] min-[390px]:w-[86px] md:h-[108px] md:w-[108px] place-items-center rounded-full bg-slate-900/22 shadow-inner ring-1.5 ring-white/75 backdrop-blur-[2px]">
                <svg viewBox="0 0 86 86" className="h-full w-full -rotate-90">
                  <circle cx="43" cy="43" r="35" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="5" />
                  <circle
                    cx="43"
                    cy="43"
                    r="35"
                    fill="none"
                    stroke="url(#mobCenterOrbRing)"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 35}
                    strokeDashoffset={2 * Math.PI * 35 * (1 - readinessPct / 100)}
                  />
                  <defs>
                    <linearGradient id="mobCenterOrbRing" x1="0" y1="0" x2="86" y2="86" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#7dd3fc" />
                      <stop offset="55%" stopColor="#ffffff" />
                      <stop offset="100%" stopColor="#fde68a" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute text-[18px] min-[390px]:text-[20px] md:text-[26px] font-extrabold leading-none tabular-nums text-white drop-shadow-[0_2px_8px_rgba(12,28,64,0.7)]">
                  {readinessPct}%
                </span>
              </div>
            </button>

            {/* 6 Icon-Only Orbital Liquid Glass Orbs */}
            {orbitalItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id} className="absolute" style={item.coords}>
                  <button
                    onClick={item.action}
                    aria-label={item.title}
                    title={item.title}
                    className={`lg-orb ${item.style} relative grid h-[60px] w-[60px] min-[390px]:h-[70px] min-[390px]:w-[70px] md:h-[86px] md:w-[86px] place-items-center text-white cursor-pointer`}
                  >
                    <Icon className="h-6 w-6 min-[390px]:h-7 min-[390px]:w-7 md:h-8 md:w-8 drop-shadow-[0_2px_6px_rgba(12,32,76,0.35)]" strokeWidth={1.9} />
                    {item.badge > 0 && (
                      <span className="absolute -top-0.5 -right-0.5 grid h-5 min-w-5 place-items-center rounded-full border border-white/80 bg-[#0ea5e9] px-1 text-[10px] font-extrabold text-white shadow-sm">
                        {item.badge}
                      </span>
                    )}
                    {item.dot && (
                      <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white/85 shadow-[0_0_8px_#34d399]" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Bottom Control Row: Floating Glass 3-Dot Pill + Concentric Halo Blue Focus Orb */}
          <div className="relative mx-auto flex w-full max-w-[390px] items-center justify-center pt-1 pb-2">
            <div className="inline-flex items-center gap-2.5 rounded-full border-[1.25px] border-white/85 bg-[#7aa4d4]/28 px-4 py-2 shadow-[0_6px_18px_rgba(14,42,88,0.14),inset_0_1px_1px_rgba(255,255,255,0.75)] backdrop-blur-xl">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  onClick={() => (idx === 2 ? onNavigate('studio') : setMobilePage(idx))}
                  aria-label={idx === 0 ? 'Hub' : idx === 1 ? 'Stats' : 'Focus'}
                  className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
                    (idx === 0 && mobilePage === 0) || (idx === 1 && mobilePage === 1)
                      ? 'scale-110 bg-white shadow-[0_0_6px_rgba(255,255,255,0.9)]'
                      : 'bg-white/55 hover:bg-white/85'
                  }`}
                />
              ))}
            </div>

            <div className="lg-fab-halo absolute right-0.5 bottom-0">
              <button
                onClick={() => onNavigate('studio')}
                aria-label="Start Focus"
                title="Start Focus"
                className="lg-fab-blue grid h-10 w-10 place-items-center text-white transition hover:scale-105 active:scale-95 cursor-pointer"
              >
                <Play className="h-4.5 w-4.5 translate-x-[1px] fill-current drop-shadow-xs" />
              </button>
            </div>
          </div>
        </div>
      );
    }

    /* Page 2: Unified Smoked-Twilight Liquid Glass Stats & 7D Chart */
    return (
      <div className="my-auto w-full space-y-2.5 pt-1 pb-2">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setMobilePage(0)}
            aria-label="Back to hub"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/60 bg-[#102e62]/42 text-xs font-extrabold text-white shadow-sm backdrop-blur-xl transition hover:bg-[#102e62]/60 cursor-pointer"
          >
            ←
          </button>
          <span className="rounded-full border border-white/50 bg-[#102e62]/36 px-3 py-1 text-[11px] font-extrabold tabular-nums text-sky-100 backdrop-blur-xl">
            {readinessPct}%
          </span>
        </div>

        <div className={`grid gap-3 ${isLandscape ? 'grid-cols-2 items-stretch' : 'grid-cols-1'}`}>
          <div className="grid grid-cols-2 gap-2.5">
            {mobileKpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <button
                  key={kpi.label}
                  onClick={kpi.action}
                  className={`lg-mobile-panel flex items-center justify-between text-left transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                    isPhoneLandscape ? 'p-3' : 'p-4'
                  }`}
                >
                  <div>
                    <div
                      className={`font-extrabold leading-none tabular-nums text-white drop-shadow-xs ${
                        isPhoneLandscape ? 'text-[20px]' : 'text-[24px]'
                      }`}
                    >
                      {kpi.value}
                    </div>
                    <div className="mt-1.5 text-[11px] font-bold text-white/75">
                      {kpi.label}
                    </div>
                  </div>
                  <div className={`grid h-9 w-9 place-items-center rounded-full border ${kpi.bg}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className={`lg-mobile-panel flex flex-col justify-between ${isPhoneLandscape ? 'p-3' : 'p-4'}`}>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-extrabold tracking-wide text-white">
                7D
              </span>
              <button
                onClick={() => onNavigate('studio')}
                aria-label="Open Studio"
                className="grid h-7 w-7 place-items-center rounded-full border border-white/55 bg-white/18 text-white shadow-2xs transition hover:bg-white/30 cursor-pointer"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className={`grid grid-cols-7 items-end gap-2 pt-1 ${isPhoneLandscape ? 'h-24' : 'h-28'}`}>
              {CHART_SETS['7D'].map((d) => (
                <div key={d.day} className="flex flex-col items-center gap-1.5">
                  <div className={`flex w-full items-end justify-center gap-1 ${isPhoneLandscape ? 'h-[68px]' : 'h-[84px]'}`}>
                    <div
                      style={{ height: `${Math.max(14, d.focus)}%` }}
                      className="w-2.5 rounded-t-full bg-gradient-to-b from-[#7dd3fc] to-[#2563eb] shadow-[0_0_10px_rgba(56,189,248,0.45)]"
                    />
                    <div
                      style={{ height: `${Math.max(10, d.study)}%` }}
                      className="w-2.5 rounded-t-full bg-gradient-to-b from-[#ddd6fe] to-[#8b5cf6] shadow-[0_0_10px_rgba(167,139,250,0.35)]"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-white/75">
                    {d.shortDay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ==================== UNIFIED SMOKED-TWILIGHT DESKTOP DASHBOARD ==================== */
  const getPriorityBadge = (task) => {
    if (task.done) {
      return {
        label: isKh ? 'រួចរាល់' : 'Done',
        cls: 'border border-emerald-300/50 bg-emerald-400/20 text-emerald-200',
      };
    }
    if (task.priority === 'Must Do' || task.priority === 'High') {
      return {
        label: isKh ? 'ខ្ពស់' : 'High',
        cls: 'border border-rose-300/50 bg-rose-400/20 text-rose-200',
      };
    }
    if (task.priority === 'Should Do' || task.priority === 'Med' || task.priority === 'Medium') {
      return {
        label: isKh ? 'មធ្យម' : 'Med',
        cls: 'border border-amber-300/50 bg-amber-400/20 text-amber-200',
      };
    }
    return {
      label: isKh ? 'ទាប' : 'Low',
      cls: 'border border-sky-300/50 bg-sky-400/20 text-sky-200',
    };
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* ==================== ROW 1: 6 SMOKED LIQUID-GLASS KPI CARDS ==================== */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6" aria-label="Key Study Metrics">
        {/* KPI 1: Ready */}
        <motion.article
          initial={isCapture ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fn-kpi-card fn-kpi-purple"
        >
          <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-violet-300/55 bg-violet-400/22 text-violet-200">
            <Target className="h-5 w-5" />
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[11px] font-bold text-white/75">
              {isKh ? 'រួចរាល់' : 'Ready'}
            </div>
            <div className="mt-1 text-[22px] font-extrabold leading-none tabular-nums text-white drop-shadow-xs">
              {readinessPct}%
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-10 w-[72px] opacity-80" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 42 C16 40, 22 30, 34 32 C46 34, 52 24, 62 24 C72 24, 77 10, 86 10" stroke="#c4b5fd" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 2: Plan */}
        <motion.article
          initial={isCapture ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.03 }}
          className="fn-kpi-card fn-kpi-blue"
        >
          <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sky-300/55 bg-sky-400/22 text-sky-200">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[11px] font-bold text-white/75">
              {isKh ? 'ផែនការ' : 'Plan'}
            </div>
            <div className="mt-1 text-[22px] font-extrabold leading-none tabular-nums text-white drop-shadow-xs">
              {doneCount}/{tasks.length}
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-10 w-[72px] opacity-80" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 40 C16 39, 25 32, 38 34 C51 36, 58 28, 68 27 C76 26, 80 18, 86 17" stroke="#7dd3fc" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 3: Shield */}
        <motion.article
          initial={isCapture ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="fn-kpi-card fn-kpi-green"
        >
          <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-emerald-300/55 bg-emerald-400/22 text-emerald-200">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[11px] font-bold text-white/75">
              {isKh ? 'ការពារ' : 'Shield'}
            </div>
            <div className="mt-1 text-[22px] font-extrabold leading-none tabular-nums text-white drop-shadow-xs">
              {shieldEnabled ? blockedCount : 0}
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-10 w-[72px] opacity-80" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 41 C18 40, 26 30, 38 33 C50 36, 62 24, 72 24 C79 24, 82 14, 86 13" stroke="#6ee7b7" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 4: Focus */}
        <motion.article
          initial={isCapture ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.09 }}
          className="fn-kpi-card fn-kpi-amber"
        >
          <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-amber-300/55 bg-amber-400/22 text-amber-200">
            <Clock className="h-5 w-5" />
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[11px] font-bold text-white/75">
              {isKh ? 'ផ្ដោត' : 'Focus'}
            </div>
            <div className="mt-1 text-[22px] font-extrabold leading-none tabular-nums text-white drop-shadow-xs">
              {focusMinutesToday}m
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-10 w-[72px] opacity-80" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <path d="M4 42 C18 38, 28 28, 42 32 C55 36, 66 25, 76 22 C81 20, 84 13, 86 12" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 5: Sound */}
        <motion.article
          initial={isCapture ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="fn-kpi-card fn-kpi-pink"
        >
          <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-fuchsia-300/55 bg-fuchsia-400/22 text-fuchsia-200">
            <Headphones className="h-5 w-5" />
          </div>
          <div className="relative z-10 min-w-0 pr-6">
            <div className="truncate text-[11px] font-bold text-white/75">
              {isKh ? 'តន្ត្រី' : 'Sound'}
            </div>
            <div className="mt-1 text-[17px] font-extrabold leading-none text-white drop-shadow-xs">
              {isPlayingMusic ? (isKh ? 'កំពុងចាក់' : 'On') : 'Lo-Fi'}
            </div>
          </div>
          <button
            onClick={onToggleMusic}
            aria-label="Toggle Focus Music"
            className="absolute right-2.5 bottom-2.5 z-20 grid h-7 w-7 place-items-center rounded-full border border-white/75 bg-white/90 text-[#1d4ed8] shadow-md transition hover:scale-105 cursor-pointer"
          >
            {isPlayingMusic ? (
              <Pause className="h-3 w-3 fill-current" />
            ) : (
              <Play className="h-3 w-3 translate-x-[0.5px] fill-current" />
            )}
          </button>
        </motion.article>

        {/* KPI 6: Streak */}
        <motion.article
          initial={isCapture ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="fn-kpi-card fn-kpi-coral"
        >
          <div className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-orange-300/55 bg-orange-400/22 text-orange-200">
            <Flame className="h-5 w-5" />
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[11px] font-bold text-white/75">
              {isKh ? 'ជាប់គ្នា' : 'Streak'}
            </div>
            <div className="mt-1 text-[22px] font-extrabold leading-none tabular-nums text-white drop-shadow-xs">
              5d
            </div>
          </div>
        </motion.article>
      </section>

      {/* ==================== ROW 2: MIDDLE ANALYTICS ==================== */}
      <section className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.72fr_1fr]">
        {/* LEFT: Focus Activity Bar Chart */}
        <article className="fn-glass-card flex flex-col p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 22 22" width="19" height="19" fill="none" className="shrink-0">
                <rect x="2.5" y="10.5" width="4" height="8.5" rx="1.5" fill="#7DD3FC" />
                <rect x="9" y="4.5" width="4" height="14.5" rx="1.5" fill="#38BDF8" />
                <rect x="15.5" y="8" width="4" height="11" rx="1.5" fill="#C4B5FD" />
              </svg>
              <h2 className="text-[15.5px] font-extrabold tracking-tight text-white">
                {isKh ? 'សកម្មភាព' : 'Activity'}
              </h2>
            </div>

            <div className="inline-flex items-center gap-0.5 rounded-full border border-white/50 bg-white/12 p-0.5 backdrop-blur-md">
              {['7D', '30D', '90D'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setRange(tab)}
                  className={`rounded-full px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
                    range === tab
                      ? 'bg-white/95 text-[#103875] shadow-xs'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid min-h-[168px] flex-1 grid-cols-[30px_1fr] gap-2.5 pt-1">
            <div className="flex flex-col justify-between pb-6 text-right text-[11px] font-semibold tabular-nums text-white/65">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="relative flex flex-col">
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-px w-full bg-white/14" />
                ))}
              </div>

              <div className="relative z-10 flex flex-1 items-end justify-around px-2">
                {activeChartData.map((d, i) => (
                  <div key={d.day} className="flex h-full flex-col items-center justify-end">
                    <div className="flex h-[calc(100%-24px)] items-end gap-1.5">
                      <motion.div
                        key={`${range}-f-${d.day}`}
                        initial={isCapture ? false : { height: 0 }}
                        animate={{ height: `${Math.max(8, d.focus)}%` }}
                        transition={{ duration: 0.42, delay: i * 0.03 }}
                        title={`Focus: ${d.focus}m`}
                        className="w-4 rounded-t-full rounded-b-[3px] bg-gradient-to-b from-[#7dd3fc] to-[#2563eb] shadow-[0_0_14px_rgba(56,189,248,0.4)] transition hover:brightness-110"
                      />
                      <motion.div
                        key={`${range}-s-${d.day}`}
                        initial={isCapture ? false : { height: 0 }}
                        animate={{ height: `${Math.max(6, d.study)}%` }}
                        transition={{ duration: 0.42, delay: i * 0.03 + 0.04 }}
                        title={`Study: ${d.study}m`}
                        className="w-4 rounded-t-full rounded-b-[3px] bg-gradient-to-b from-[#ddd6fe] to-[#8b5cf6] shadow-[0_0_14px_rgba(167,139,250,0.35)] transition hover:brightness-110"
                      />
                    </div>
                    <span className="flex h-6 items-end pt-1.5 text-[11px] font-semibold tabular-nums text-white/75">
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-6 text-[11.5px] font-bold text-white/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]" />
              {isKh ? 'ផ្ដោត' : 'Focus'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c4b5fd]" />
              {isKh ? 'សិក្សា' : 'Study'}
            </span>
          </div>
        </article>

        {/* RIGHT: Study Habit Status */}
        <article className="fn-glass-card flex flex-col p-5">
          <div className="relative z-10 mb-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-sky-300" />
              <h2 className="text-[15.5px] font-extrabold tracking-tight text-white">
                {isKh ? 'ស្ថានភាព' : 'Status'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('shield')}
              aria-label="Open Shield"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/45 bg-white/14 text-white transition hover:bg-white/26 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative z-10 grid flex-1 grid-cols-[136px_1fr] items-center gap-4 pt-1">
            {/* Crystal Donut Ring */}
            <div className="relative flex h-[136px] w-[136px] items-center justify-center">
              <svg className="h-[136px] w-[136px] drop-shadow-[0_6px_18px_rgba(56,189,248,0.28)]" viewBox="0 0 140 140">
                <defs>
                  <linearGradient id="fnDonutGrad" x1="20" y1="10" x2="120" y2="130" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7DD3FC" />
                    <stop offset="52%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#FDE68A" />
                  </linearGradient>
                </defs>
                <circle cx="70" cy="70" r="54" strokeWidth="10" fill="none" stroke="rgba(255,255,255,0.18)" />
                <circle
                  cx="70"
                  cy="70"
                  r="54"
                  stroke="url(#fnDonutGrad)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={donutCircumference}
                  strokeDashoffset={donutOffset}
                  transform="rotate(-90 70 70)"
                  style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
              </svg>
              <div className="absolute text-center">
                <div className="text-[28px] font-extrabold leading-none tracking-tight tabular-nums text-white drop-shadow-xs">
                  {overallPct}%
                </div>
              </div>
            </div>

            {/* 3 Glowing Glass Progress Bars */}
            <div className="flex flex-col gap-4">
              {[
                {
                  label: isKh ? 'ការពារ' : 'Shield',
                  pct: shieldPct,
                  grad: 'from-[#38bdf8] to-[#818cf8]',
                },
                {
                  label: isKh ? 'តុ' : 'Desk',
                  pct: envPct,
                  grad: 'from-[#34d399] to-[#67e8f9]',
                },
                {
                  label: isKh ? 'ផែនការ' : 'Plan',
                  pct: taskPct,
                  grad: 'from-[#fbbf24] to-[#fde68a]',
                },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[12px] font-bold text-white/85">
                    <span>{bar.label}</span>
                    <strong className="font-extrabold tabular-nums text-white">
                      {bar.pct}%
                    </strong>
                  </div>
                  <div className="h-[8px] w-full overflow-hidden rounded-full bg-white/18">
                    <motion.div
                      initial={isCapture ? false : { width: 0 }}
                      animate={{ width: `${bar.pct}%` }}
                      transition={{ duration: 0.45 }}
                      className={`h-full rounded-full bg-gradient-to-r ${bar.grad}`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </section>

      {/* ==================== ROW 3: BOTTOM 3 SMOKED GLASS CARDS ==================== */}
      <section className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.04fr_0.9fr_1.14fr]">
        {/* CARD 1: Pinned Goal */}
        <article className="fn-glass-card fn-goal-card flex flex-col justify-between p-5">
          <div className="relative z-10 mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-[#fde68a]" />
              <h2 className="text-[15.5px] font-extrabold tracking-tight text-white">
                {isKh ? 'គោលដៅ' : 'Goal'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('tasks')}
              aria-label="Edit goal"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/45 bg-white/14 text-white transition hover:bg-white/26 cursor-pointer"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative z-10 my-2.5 flex items-center gap-3.5">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-white/55 bg-gradient-to-br from-sky-400/35 to-indigo-500/35 text-white shadow-inner">
              <Target className="h-7 w-7 text-sky-200" />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-[16px] font-extrabold leading-snug text-white">
                {pinnedTask ? pinnedTask.title : 'Focus'}
              </h3>
              {pinnedTask && (
                <div className="mt-2 flex items-center gap-2">
                  <span className="rounded-full border border-rose-300/50 bg-rose-400/20 px-2.5 py-0.5 text-[11px] font-bold text-rose-200">
                    {pinnedTask.priority}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-white/12 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-white/90">
                    <Clock className="h-3 w-3 text-sky-200" />
                    {pinnedTask.duration}
                  </span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => onNavigate('studio')}
            className="relative z-20 mx-auto mt-2 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full border border-white/80 bg-white/92 text-[13px] font-extrabold text-[#103875] shadow-[0_8px_22px_rgba(10,28,72,0.28)] transition hover:-translate-y-0.5 hover:bg-white cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            <span>{isKh ? 'ផ្ដើម' : 'Focus'}</span>
          </button>
        </article>

        {/* CARD 2: Desk */}
        <article className="fn-glass-card fn-distractions-card flex flex-col p-5">
          <div className="relative z-10 mb-2.5 flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 items-center gap-2">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-300" />
              <h2 className="truncate text-[15px] font-extrabold tracking-tight text-white">
                {isKh ? 'តុ' : 'Desk'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('shield')}
              aria-label="Manage shield"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/45 bg-white/14 text-white transition hover:bg-white/26 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative z-10 flex flex-col divide-y divide-white/14">
            {envChecklist.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onToggleEnvItem(item.id)}
                className="flex w-full items-center gap-2.5 py-2.5 text-left transition hover:opacity-85 cursor-pointer"
              >
                <span className="text-sky-200/90">
                  <DistractionItemIcon index={idx} />
                </span>
                <span
                  className={`flex-1 truncate text-[12.5px] font-bold ${
                    item.checked ? 'text-white/55 line-through' : 'text-white'
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-[1.6px] transition ${
                    item.checked
                      ? 'border-emerald-300 bg-emerald-400 text-slate-950 shadow-[0_0_10px_rgba(52,211,153,0.55)]'
                      : 'border-white/50 bg-white/12'
                  }`}
                >
                  {item.checked && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </button>
            ))}
          </div>
        </article>

        {/* CARD 3: Plan */}
        <article className="fn-glass-card flex flex-col p-5">
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ListChecks className="h-4.5 w-4.5 text-[#fde68a]" />
              <h2 className="text-[15.5px] font-extrabold tracking-tight text-white">
                {isKh ? 'ផែនការ' : 'Plan'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('tasks')}
              aria-label="Open plan"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/45 bg-white/14 text-white transition hover:bg-white/26 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="flex flex-col divide-y divide-white/14">
            {tasks.slice(0, 4).map((task) => {
              const badge = getPriorityBadge(task);
              return (
                <button
                  key={task.id}
                  onClick={() => onToggleTask && onToggleTask(task.id)}
                  className="grid w-full grid-cols-[1fr_52px_54px] items-center gap-1 rounded-lg px-1.5 py-2.5 text-left transition hover:bg-white/10 cursor-pointer"
                >
                  <span
                    className={`truncate text-[12.5px] font-bold ${
                      task.done ? 'text-white/50 line-through' : 'text-white'
                    }`}
                  >
                    {task.title}
                  </span>
                  <span
                    className={`justify-self-center rounded-full px-2 py-0.5 text-center text-[10px] font-bold ${badge.cls}`}
                  >
                    {badge.label}
                  </span>
                  <span className="flex items-center justify-end gap-1.5">
                    <span className="text-[11.5px] font-bold tabular-nums text-white/80">
                      {task.duration}
                    </span>
                    <span
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border-[1.5px] transition ${
                        task.done
                          ? 'border-emerald-300 bg-emerald-400 text-slate-950'
                          : 'border-white/50 bg-white/12'
                      }`}
                    >
                      {task.done && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </article>
      </section>
    </div>
  );
}
