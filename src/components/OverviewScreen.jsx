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
  Pencil,
  ShieldCheck,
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
}) {
  const [range, setRange] = useState('7D');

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

  /* ==================== MOBILE-FIRST LAYOUT ==================== */
  if (isMobile) {
    const mobileKpis = [
      {
        label: isKh ? 'ភាពរួចរាល់' : 'Readiness',
        value: `${readinessPct}%`,
        sub: isKh ? `តុ ${envDone}/${envChecklist.length}` : `Desk ${envDone}/${envChecklist.length}`,
        icon: Target,
        bg: 'bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300',
      },
      {
        label: isKh ? 'កិច្ចការ' : 'Tasks Done',
        value: `${doneCount}/${tasks.length}`,
        sub: isKh ? `នៅសល់ ${tasks.length - doneCount}` : `${tasks.length - doneCount} left`,
        icon: CheckCircle2,
        bg: 'bg-sky-100 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300',
      },
      {
        label: isKh ? 'ការពារការរំខាន' : 'Blocked',
        value: shieldEnabled ? `${blockedCount}` : '0',
        sub: shieldEnabled ? (isKh ? 'ការពារបើក' : 'Shield active') : 'Shield off',
        icon: ShieldCheck,
        bg: 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300',
      },
      {
        label: isKh ? 'ផ្ដោតអារម្មណ៍' : 'Focused',
        value: `${focusMinutesToday}m`,
        sub: isKh ? 'គោលដៅ 90m' : 'Goal 90m',
        icon: Clock,
        bg: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300',
      },
    ];

    return (
      <div className="space-y-4 pb-2">
        {/* Mobile Hero Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#0e175c] via-[#21369e] to-[#3a63ee] p-4 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
              {isKh ? `ភាពរួចរាល់ ${readinessPct}%` : `${readinessPct}% Focus Ready`}
            </span>
            <span className="text-[11px] font-semibold text-indigo-100">
              {shieldEnabled
                ? isKh
                  ? `បិទ ${blockedCount} កម្មវិធី`
                  : `${blockedCount} apps blocked`
                : 'Shield off'}
            </span>
          </div>

          <div className="mt-3 text-base font-extrabold leading-snug">
            {pinnedTask ? pinnedTask.title : 'Start a Study Session'}
          </div>
          {pinnedTask && (
            <p className="mt-1 text-xs leading-relaxed text-indigo-100/90">
              {pinnedTask.quality}
            </p>
          )}

          <button
            onClick={() => onNavigate('studio')}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-white py-2.5 text-xs font-extrabold text-[#162169] shadow-sm transition active:scale-[0.98] cursor-pointer"
          >
            {isKh ? 'ចាប់ផ្ដើមផ្ដោតអារម្មណ៍' : 'Start Focus Session'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* 2x2 Mobile KPI Grid */}
        <div className="grid grid-cols-2 gap-3">
          {mobileKpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div
                key={kpi.label}
                className="fn-glass-card p-3.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#364173] dark:text-slate-300">
                    {kpi.label}
                  </span>
                  <div className={`grid h-7 w-7 place-items-center rounded-lg ${kpi.bg}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-2 text-2xl font-extrabold leading-none tabular-nums text-[#121844] dark:text-white">
                  {kpi.value}
                </div>
                <div className="mt-1.5 text-[11px] font-medium text-[#5c6798] dark:text-slate-400">
                  {kpi.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile 7-Day Chart */}
        <div className="fn-glass-card p-4">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div>
              <h3 className="text-sm font-extrabold text-[#141b4b] dark:text-white">
                {isKh ? 'សកម្មភាព ៧ ថ្ងៃ' : 'Weekly Focus'}
              </h3>
              <p className="text-[11px] font-medium text-[#5c6798] dark:text-slate-400">
                {isKh ? 'នាទីសិក្សា និងផ្ដោតអារម្មណ៍' : 'Focus & study minutes'}
              </p>
            </div>
            <button
              onClick={() => onNavigate('studio')}
              className="shrink-0 whitespace-nowrap rounded-full bg-indigo-100/80 px-2.5 py-1 text-[11px] font-bold text-[#2848be] dark:bg-indigo-500/20 dark:text-indigo-300 cursor-pointer"
            >
              {isKh ? 'បន្ទប់ផ្ដោត →' : 'Studio →'}
            </button>
          </div>

          <div className="relative pt-1">
            <div className="pointer-events-none absolute inset-x-0 top-1 bottom-6 flex flex-col justify-between">
              {[100, 50, 0].map((val) => (
                <div key={val} className="flex items-center gap-1.5">
                  <span className="w-6 text-right text-[10px] font-semibold tabular-nums text-[#546094] dark:text-slate-400">
                    {val}
                  </span>
                  <div className="h-px flex-1 bg-indigo-200/40 dark:bg-slate-800" />
                </div>
              ))}
            </div>

            <div className="relative z-10 grid h-36 grid-cols-7 items-end gap-1.5 pl-7 pt-2">
              {CHART_SETS['7D'].map((d) => (
                <div key={d.day} className="flex flex-col items-center gap-1.5">
                  <div className="flex h-28 w-full items-end justify-center gap-0.5">
                    <div
                      style={{ height: `${Math.max(10, d.focus)}%` }}
                      className="w-2.5 rounded-t bg-gradient-to-b from-[#2266f5] to-[#4e81fa]"
                    />
                    <div
                      style={{ height: `${Math.max(8, d.study)}%` }}
                      className="w-2.5 rounded-t bg-gradient-to-b from-[#8b5cf6] to-[#a77bff]"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[#4e5a8f] dark:text-slate-400">
                    {d.shortDay}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Quick Distraction Checklist */}
        <div className="fn-glass-card p-4">
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#141b4b] dark:text-white">
              {isKh ? 'ជៀសវាងការរំខាន' : 'Avoid Distractions'}
            </h3>
            <button
              onClick={() => onNavigate('shield')}
              className="text-xs font-bold text-[#2d4ed8] dark:text-indigo-400 cursor-pointer"
            >
              {isKh ? 'ទាំងអស់' : 'Manage'}
            </button>
          </div>
          <div className="divide-y divide-indigo-200/35 dark:divide-slate-800">
            {envChecklist.map((item) => (
              <button
                key={item.id}
                onClick={() => onToggleEnvItem(item.id)}
                className="flex w-full items-center justify-between gap-2.5 py-2.5 text-left cursor-pointer"
              >
                <span className="text-xs font-semibold leading-snug text-[#1d2558] dark:text-slate-100">
                  {item.title}
                </span>
                <span
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${
                    item.checked
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-[#c6cee9] dark:border-slate-600'
                  }`}
                >
                  {item.checked && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ==================== PIXEL-FAITHFUL DESKTOP FOCUSNEST DASHBOARD ==================== */
  const getPriorityBadge = (task) => {
    if (task.done) {
      return {
        label: isKh ? 'រួចរាល់' : 'Done',
        cls: 'bg-[#dcfce7] text-[#059669] dark:bg-emerald-500/20 dark:text-emerald-300',
      };
    }
    if (task.priority === 'Must Do' || task.priority === 'High') {
      return {
        label: isKh ? 'ខ្ពស់' : 'High',
        cls: 'bg-[#ffe5eb] text-[#e11d48] dark:bg-rose-500/20 dark:text-rose-300',
      };
    }
    if (task.priority === 'Should Do' || task.priority === 'Medium') {
      return {
        label: isKh ? 'មធ្យម' : 'Medium',
        cls: 'bg-[#fef3c7] text-[#d97706] dark:bg-amber-500/20 dark:text-amber-300',
      };
    }
    return {
      label: isKh ? 'បន្ថែម' : 'Bonus',
      cls: 'bg-[#ede9fe] text-[#7c3aed] dark:bg-violet-500/20 dark:text-violet-300',
    };
  };

  return (
    <div className="flex flex-col gap-3.5">
      {/* ==================== ROW 1: 6 PASTEL KPI CARDS ==================== */}
      <section className="grid grid-cols-2 gap-2.5 md:grid-cols-3 xl:grid-cols-6" aria-label="Key Study Metrics">
        {/* KPI 1: Study Readiness */}
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="fn-kpi-card fn-kpi-purple"
        >
          <div className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center self-start rounded-full bg-violet-500/15 shadow-[0_4px_12px_rgba(124,58,237,0.22)]">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <circle cx="16" cy="16" r="14" fill="url(#fnKpiPurpleBg)" />
              <circle cx="16" cy="16" r="9.5" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.95" />
              <circle cx="16" cy="16" r="5" stroke="#FFFFFF" strokeWidth="2.1" />
              <circle cx="16" cy="16" r="2" fill="#FFFFFF" />
              <path d="M21 11L25.5 6.5M25.5 6.5H22.2M25.5 6.5V9.8" stroke="#E0E7FF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="fnKpiPurpleBg" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#5B3FE4" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[10.5px] font-bold tracking-[-0.015em] text-[#364173] dark:text-slate-300">
              {isKh ? 'ភាពរួចរាល់សិក្សា' : 'Study Readiness'}
            </div>
            <div className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-tight tabular-nums text-[#121844] dark:text-white">
              {readinessPct}%
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-semibold text-[#364173] dark:text-slate-300">
              <span className="font-extrabold text-emerald-500">↑</span> +5%
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-11 w-[78px]" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fnSparkPurple" x1="44" y1="8" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9368FF" stopOpacity="0.34" />
                <stop offset="1" stopColor="#9368FF" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M4 42 C16 40, 22 30, 34 32 C46 34, 52 24, 62 24 C72 24, 77 10, 86 10 L86 46 L4 46 Z" fill="url(#fnSparkPurple)" />
            <path d="M4 42 C16 40, 22 30, 34 32 C46 34, 52 24, 62 24 C72 24, 77 10, 86 10" stroke="#7C4DFF" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 2: Tasks Done Well */}
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.03 }}
          className="fn-kpi-card fn-kpi-blue"
        >
          <div className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center self-start rounded-full bg-blue-500/12">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <circle cx="16" cy="16" r="14" fill="#DCE8FF" />
              <circle cx="16" cy="16" r="10.2" stroke="#2554C7" strokeWidth="2.2" fill="#EEF4FF" />
              <path d="M16 10.5V16.2L19.8 18.4" stroke="#1E40AF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[10.5px] font-bold tracking-[-0.015em] text-[#364173] dark:text-slate-300">
              {isKh ? 'កិច្ចការបានបញ្ចប់' : 'Tasks Done Well'}
            </div>
            <div className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-tight tabular-nums text-[#121844] dark:text-white">
              {doneCount}/{tasks.length}
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-semibold text-[#364173] dark:text-slate-300">
              <span className="font-extrabold text-emerald-500">↑</span> +{Math.max(0, Math.round(((doneCount - 1) / Math.max(1, tasks.length)) * 100))}%
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-11 w-[78px]" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fnSparkBlue" x1="44" y1="10" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                <stop stopColor="#60A5FA" stopOpacity="0.32" />
                <stop offset="1" stopColor="#60A5FA" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M4 40 C16 39, 25 32, 38 34 C51 36, 58 28, 68 27 C76 26, 80 18, 86 17 L86 46 L4 46 Z" fill="url(#fnSparkBlue)" />
            <path d="M4 40 C16 39, 25 32, 38 34 C51 36, 58 28, 68 27 C76 26, 80 18, 86 17" stroke="#608DF8" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 3: Apps Blocked */}
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          className="fn-kpi-card fn-kpi-green"
        >
          <div className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center self-start rounded-full bg-emerald-500/12">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <circle cx="16" cy="16" r="14" fill="#D5F7EA" />
              <path d="M16 6.2L8.5 9.4V15.3C8.5 20.1 11.7 24.1 16 25.6C20.3 24.1 23.5 20.1 23.5 15.3V9.4L16 6.2Z" fill="#10B981" />
              <path d="M12.6 15.8L15 18.2L19.6 13.4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[10.5px] font-bold tracking-[-0.015em] text-[#364173] dark:text-slate-300">
              {isKh ? 'កម្មវិធីត្រូវបានបិទ' : 'Apps Blocked'}
            </div>
            <div className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-tight tabular-nums text-[#121844] dark:text-white">
              {shieldEnabled ? blockedCount : 0}
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-semibold text-[#364173] dark:text-slate-300">
              <span className="font-extrabold text-emerald-500">↑</span> +1
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-11 w-[78px]" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fnSparkGreen" x1="44" y1="10" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                <stop stopColor="#34D399" stopOpacity="0.3" />
                <stop offset="1" stopColor="#34D399" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M4 41 C18 40, 26 30, 38 33 C50 36, 62 24, 72 24 C79 24, 82 14, 86 13 L86 46 L4 46 Z" fill="url(#fnSparkGreen)" />
            <path d="M4 41 C18 40, 26 30, 38 33 C50 36, 62 24, 72 24 C79 24, 82 14, 86 13" stroke="#34D399" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 4: Focused Today */}
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.09 }}
          className="fn-kpi-card fn-kpi-amber"
        >
          <div className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center self-start rounded-full bg-amber-500/12">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <circle cx="16" cy="16" r="14" fill="#FEEFD8" />
              <path d="M10.5 7.5H21.5M10.5 24.5H21.5" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M11.8 8.2C11.8 11.8 14.3 14.2 16 15.6C17.7 14.2 20.2 11.8 20.2 8.2H11.8Z" fill="#FBBF24" stroke="#D97706" strokeWidth="1.5" />
              <path d="M11.8 23.8C11.8 20.2 14.3 17.8 16 16.4C17.7 17.8 20.2 20.2 20.2 23.8H11.8Z" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[10.5px] font-bold tracking-[-0.015em] text-[#364173] dark:text-slate-300">
              {isKh ? 'នាទីផ្ដោតអារម្មណ៍' : 'Focused Today'}
            </div>
            <div className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-tight tabular-nums text-[#121844] dark:text-white">
              {focusMinutesToday}m
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-semibold text-[#364173] dark:text-slate-300">
              <span className="font-extrabold text-emerald-500">↑</span> +10min
            </div>
          </div>
          <svg className="pointer-events-none absolute -right-0.5 bottom-0 z-0 h-11 w-[78px]" viewBox="0 0 88 46" fill="none" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="fnSparkAmber" x1="44" y1="10" x2="44" y2="46" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FBBF24" stopOpacity="0.32" />
                <stop offset="1" stopColor="#FBBF24" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d="M4 42 C18 38, 28 28, 42 32 C55 36, 66 25, 76 22 C81 20, 84 13, 86 12 L86 46 L4 46 Z" fill="url(#fnSparkAmber)" />
            <path d="M4 42 C18 38, 28 28, 42 32 C55 36, 66 25, 76 22 C81 20, 84 13, 86 12" stroke="#F59E0B" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </motion.article>

        {/* KPI 5: Focus Music */}
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          className="fn-kpi-card fn-kpi-pink"
        >
          <div className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center self-start rounded-full bg-fuchsia-500/12">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <circle cx="16" cy="16" r="14" fill="#F4DDFF" />
              <path d="M13 21V11.2L22 9.2V19" stroke="#C026D3" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10.8" cy="21" r="2.6" fill="#C026D3" />
              <circle cx="19.8" cy="19" r="2.6" fill="#9333EA" />
            </svg>
          </div>
          <div className="relative z-10 min-w-0 pr-5">
            <div className="truncate text-[10.5px] font-bold tracking-[-0.015em] text-[#364173] dark:text-slate-300">
              {isKh ? 'តន្ត្រីជំនួយសិក្សា' : 'Focus Music'}
            </div>
            <div className="mt-0.5 text-[18px] font-extrabold leading-tight tracking-tight text-[#121844] dark:text-white">
              {isPlayingMusic ? (isKh ? 'កំពុងចាក់' : 'Playing') : isKh ? 'រួចរាល់' : 'Ready'}
            </div>
            <div className="mt-0.5 truncate text-[10.5px] font-medium text-[#5c6798] dark:text-slate-400">
              {isPlayingMusic ? currentTrack.name : isKh ? 'តោះផ្ដោត!' : "Let's focus!"}
            </div>
          </div>
          <button
            onClick={onToggleMusic}
            aria-label="Toggle Focus Music"
            className="absolute right-2 bottom-2 z-20 grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#6d4aff] text-white shadow-[0_5px_14px_rgba(109,74,255,0.42)] transition hover:scale-105 cursor-pointer"
          >
            {isPlayingMusic ? (
              <svg viewBox="0 0 16 16" width="12" height="12" fill="#FFFFFF">
                <rect x="3.5" y="3" width="3" height="10" rx="1" />
                <rect x="9.5" y="3" width="3" height="10" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="13" height="13" fill="#FFFFFF">
                <path d="M5 3.2L12.6 8L5 12.8V3.2Z" />
              </svg>
            )}
          </button>
        </motion.article>

        {/* KPI 6: Study Streak */}
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="fn-kpi-card fn-kpi-coral"
        >
          <div className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center self-start rounded-full bg-orange-500/12">
            <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
              <circle cx="16" cy="16" r="14" fill="#FFE0DA" />
              <path d="M16.5 6.8C16.5 6.8 21.8 11 21.8 16.5C21.8 20.1 19.2 23 15.8 23C12.4 23 10 20.4 10 17.1C10 14.5 11.4 12.5 12.8 11.1C12.7 12.9 13.7 13.8 14.3 14.1C13.9 11.2 15.2 8.4 16.5 6.8Z" fill="url(#fnFlameMain)" />
              <path d="M16 15C16 15 18.6 17 18.6 19.3C18.6 21 17.4 22.2 15.9 22.2C14.4 22.2 13.4 21.1 13.4 19.6C13.4 18.2 14.5 16.4 16 15Z" fill="#FDE047" />
              <defs>
                <linearGradient id="fnFlameMain" x1="16" y1="6.8" x2="16" y2="23" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FB7185" />
                  <stop offset="0.5" stopColor="#F97316" />
                  <stop offset="1" stopColor="#EF4444" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="relative z-10 min-w-0">
            <div className="truncate text-[10.5px] font-bold tracking-[-0.015em] text-[#364173] dark:text-slate-300">
              {isKh ? 'ថ្ងៃសិក្សាជាប់គ្នា' : 'Study Streak'}
            </div>
            <div className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-tight tabular-nums text-[#121844] dark:text-white">
              5
            </div>
            <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-semibold text-[#364173] dark:text-slate-300">
              <span className="font-extrabold text-emerald-500">↑</span> +1 day
            </div>
          </div>
          <svg className="pointer-events-none absolute right-0 bottom-0 z-0 h-[60px] w-[62px]" viewBox="0 0 70 68" fill="none" aria-hidden="true">
            <path d="M36 68 C22 58, 20 42, 34 32 C30 42, 38 45, 42 36 C42 22, 54 12, 60 4 C66 18, 70 30, 70 68 Z" fill="url(#fnCornerFlame1)" opacity="0.45" />
            <path d="M46 68 C38 60, 40 48, 50 40 C50 48, 56 49, 59 42 C60 32, 66 24, 70 18 L70 68 Z" fill="url(#fnCornerFlame2)" opacity="0.55" />
            <defs>
              <linearGradient id="fnCornerFlame1" x1="50" y1="4" x2="50" y2="68" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FB923C" />
                <stop offset="1" stopColor="#F43F5E" />
              </linearGradient>
              <linearGradient id="fnCornerFlame2" x1="55" y1="18" x2="55" y2="68" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE047" />
                <stop offset="1" stopColor="#FB7185" />
              </linearGradient>
            </defs>
          </svg>
        </motion.article>
      </section>

      {/* ==================== ROW 2: MIDDLE ANALYTICS ==================== */}
      <section className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.72fr_1fr]">
        {/* LEFT: Focus Activity Bar Chart */}
        <article className="fn-glass-card flex flex-col p-5">
          <div className="mb-3.5 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 22 22" width="20" height="20" fill="none" className="shrink-0">
                  <rect x="2.5" y="10.5" width="4" height="8.5" rx="1.5" fill="#2563EB" />
                  <rect x="9" y="4.5" width="4" height="14.5" rx="1.5" fill="#3B82F6" />
                  <rect x="15.5" y="8" width="4" height="11" rx="1.5" fill="#6366F1" />
                </svg>
                <h2 className="text-[16px] font-extrabold tracking-tight text-[#141b4b] dark:text-white">
                  {isKh
                    ? `សកម្មភាពផ្ដោតអារម្មណ៍ – ${range}`
                    : `Focus Activity – Last ${range === '7D' ? '7 Days' : range === '30D' ? '30 Days' : '90 Days'}`}
                </h2>
              </div>
              <p className="mt-0.5 ml-7 text-[11.5px] font-medium text-[#5c6799] dark:text-slate-400">
                {isKh
                  ? 'នាទីផ្ដោតអារម្មណ៍ និងនាទីសិក្សាពេញមួយសប្ដាហ៍'
                  : 'Your focus minutes & study minutes across the week'}
              </p>
            </div>

            <div className="inline-flex items-center gap-0.5 rounded-full bg-[#eceff9] p-1 dark:bg-slate-800/80">
              {['7D', '30D', '90D'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setRange(tab)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                    range === tab
                      ? 'bg-gradient-to-r from-[#2c4cd3] to-[#3e59e3] text-white shadow-[0_4px_12px_rgba(44,76,211,0.35)]'
                      : 'text-[#4e5a8f] hover:text-[#141b4b] dark:text-slate-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid min-h-[168px] flex-1 grid-cols-[30px_1fr] gap-2.5 pt-1">
            <div className="flex flex-col justify-between pb-6 text-right text-[11px] font-semibold tabular-nums text-[#546094] dark:text-slate-400">
              <span>100</span>
              <span>75</span>
              <span>50</span>
              <span>25</span>
              <span>0</span>
            </div>

            <div className="relative flex flex-col">
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-px w-full bg-[#a4b2e0]/25 dark:bg-slate-700/40" />
                ))}
              </div>

              <div className="relative z-10 flex flex-1 items-end justify-around px-2">
                {activeChartData.map((d, i) => (
                  <div key={d.day} className="flex h-full flex-col items-center justify-end">
                    <div className="flex h-[calc(100%-24px)] items-end gap-1.5">
                      <motion.div
                        key={`${range}-f-${d.day}`}
                        initial={{ height: 0 }}
                        animate={{ height: `${Math.max(8, d.focus)}%` }}
                        transition={{ duration: 0.42, delay: i * 0.03 }}
                        title={`Focus: ${d.focus}m`}
                        className="w-4 rounded-t-[7px] rounded-b-[2px] bg-gradient-to-b from-[#2266f5] to-[#4e81fa] shadow-[0_4px_12px_rgba(37,99,235,0.22)] transition hover:brightness-110"
                      />
                      <motion.div
                        key={`${range}-s-${d.day}`}
                        initial={{ height: 0 }}
                        animate={{ height: `${Math.max(6, d.study)}%` }}
                        transition={{ duration: 0.42, delay: i * 0.03 + 0.04 }}
                        title={`Study: ${d.study}m`}
                        className="w-4 rounded-t-[7px] rounded-b-[2px] bg-gradient-to-b from-[#8b5cf6] to-[#a77bff] shadow-[0_4px_12px_rgba(124,58,237,0.2)] transition hover:brightness-110"
                      />
                    </div>
                    <span className="flex h-6 items-end pt-1.5 text-[11px] font-semibold tabular-nums text-[#4e5a8f] dark:text-slate-400">
                      {d.day}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-6 text-[11.5px] font-semibold text-[#3b467c] dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563eb]" />
              {isKh ? 'នាទីផ្ដោតអារម្មណ៍' : 'Focus Minutes'}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#8b5cf6]" />
              {isKh ? 'នាទីសិក្សា' : 'Study Minutes'}
            </span>
          </div>
        </article>

        {/* RIGHT: Study Habit Status */}
        <article className="fn-glass-card flex flex-col p-5">
          <img
            src="/assets/angkor-watermark.png"
            alt=""
            className="fn-angkor-watermark"
            aria-hidden="true"
          />

          <div className="relative z-10 mb-3.5 flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 22 22" width="20" height="20" fill="none" className="shrink-0">
                  <path d="M11 2.2L4.2 5.1V10.6C4.2 15.1 7.1 18.8 11 20.2C14.9 18.8 17.8 15.1 17.8 10.6V5.1L11 2.2Z" fill="url(#fnHabitShield)" />
                  <path d="M8.1 11.1L10.1 13.1L14.2 8.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="fnHabitShield" x1="4" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#3B6CF6" />
                      <stop offset="1" stopColor="#1D3EBA" />
                    </linearGradient>
                  </defs>
                </svg>
                <h2 className="text-[16px] font-extrabold tracking-tight text-[#141b4b] dark:text-white">
                  {isKh ? 'ស្ថានភាពទម្លាប់សិក្សា' : 'Study Habit Status'}
                </h2>
              </div>
              <p className="mt-0.5 ml-7 text-[11.5px] font-medium text-[#5c6799] dark:text-slate-400">
                {isKh ? 'សម្រេចគោលដៅផ្ដោតអារម្មណ៍របស់អ្នក' : 'Complete your focus goals'}
              </p>
            </div>

            <button
              onClick={() => onNavigate('shield')}
              aria-label="Open Shield"
              className="grid h-7 w-7 place-items-center rounded-full bg-[#ebf0ff]/80 text-[#3c4982] transition hover:bg-[#dfe6ff] dark:bg-slate-800 dark:text-slate-300 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative z-10 grid flex-1 grid-cols-[140px_1fr] items-center gap-4 pt-1">
            {/* Circular Donut Ring + Purple Lotus */}
            <div className="relative flex h-[140px] w-[140px] items-center justify-center">
              <svg className="h-[140px] w-[140px] drop-shadow-[0_6px_14px_rgba(91,63,246,0.16)]" viewBox="0 0 140 140">
                <defs>
                  <linearGradient id="fnDonutGrad" x1="20" y1="10" x2="120" y2="130" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#5B3FF6" />
                    <stop offset="50%" stopColor="#5378FA" />
                    <stop offset="100%" stopColor="#9BB6FF" />
                  </linearGradient>
                </defs>
                <circle cx="70" cy="70" r="54" strokeWidth="11" fill="none" className="stroke-[#e4e8f7] dark:stroke-slate-800" />
                <circle
                  cx="70"
                  cy="70"
                  r="54"
                  stroke="url(#fnDonutGrad)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={donutCircumference}
                  strokeDashoffset={donutOffset}
                  transform="rotate(-90 70 70)"
                  style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
              </svg>
              <div className="absolute -translate-y-1 text-center">
                <div className="text-[29px] font-extrabold leading-none tracking-tight tabular-nums text-[#131b4b] dark:text-white">
                  {overallPct}%
                </div>
                <div className="mt-1 text-[12px] font-semibold text-[#4f5b8e] dark:text-slate-400">
                  {isKh ? 'សរុប' : 'Overall'}
                </div>
              </div>
              <svg
                className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 drop-shadow-[0_2px_6px_rgba(124,92,255,0.32)]"
                viewBox="0 0 64 38"
                width="44"
                height="26"
                fill="none"
                aria-hidden="true"
              >
                <path d="M32 4 C27 14, 27 24, 32 32 C37 24, 37 14, 32 4Z" fill="#7C5CFF" />
                <path d="M32 32 C22 25, 18 16, 22 9 C27 13, 30 22, 32 32Z" fill="#9A7BFF" />
                <path d="M32 32 C42 25, 46 16, 42 9 C37 13, 34 22, 32 32Z" fill="#9A7BFF" />
                <path d="M32 33 C18 32, 10 25, 11 18 C18 19, 26 25, 32 33Z" fill="#B69CFF" />
                <path d="M32 33 C46 32, 54 25, 53 18 C46 19, 38 25, 32 33Z" fill="#B69CFF" />
                <path d="M32 34 C16 36, 7 32, 6 27 C14 27, 24 30, 32 34Z" fill="#D2C2FF" />
                <path d="M32 34 C48 36, 57 32, 58 27 C50 27, 40 30, 32 34Z" fill="#D2C2FF" />
              </svg>
            </div>

            {/* 3 Gradient Progress Bars */}
            <div className="flex flex-col gap-4">
              {[
                {
                  label: isKh ? 'បិទការរំខាន' : 'Distraction Shield',
                  pct: shieldPct,
                  grad: 'from-[#5641f6] to-[#8347f7]',
                },
                {
                  label: isKh ? 'រៀបចំតុសិក្សា' : 'Desk Preparation',
                  pct: envPct,
                  grad: 'from-[#3b7af6] to-[#6da3fa]',
                },
                {
                  label: isKh ? 'សម្រេចផែនការ' : 'Plan Completed',
                  pct: taskPct,
                  grad: 'from-[#f59e0b] to-[#fbb040]',
                },
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[12px] font-semibold text-[#242e63] dark:text-slate-200">
                    <span>{bar.label}</span>
                    <strong className="font-extrabold tabular-nums text-[#141b4b] dark:text-white">
                      {bar.pct}%
                    </strong>
                  </div>
                  <div className="h-[9px] w-full overflow-hidden rounded-full bg-[#e7ecf9] dark:bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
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

      {/* ==================== ROW 3: BOTTOM 3 ACTION CARDS ==================== */}
      <section className="grid grid-cols-1 gap-3.5 lg:grid-cols-[1.04fr_0.9fr_1.14fr]">
        {/* CARD 1: Pinned Focus Goal */}
        <article className="fn-glass-card fn-goal-card flex flex-col justify-between p-5">
          <img src="/assets/lotus-stem.png" alt="" className="fn-lotus-left" aria-hidden="true" />
          <img src="/assets/lotus-stem.png" alt="" className="fn-lotus-right" aria-hidden="true" />

          <div className="relative z-10 mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 22 22" width="20" height="20" fill="none" className="shrink-0">
                <path
                  d="M11 2.2L13.65 7.6L19.6 8.45L15.3 12.65L16.32 18.55L11 15.75L5.68 18.55L6.7 12.65L2.4 8.45L8.35 7.6L11 2.2Z"
                  fill="url(#fnGoldStar)"
                />
                <defs>
                  <linearGradient id="fnGoldStar" x1="5" y1="2" x2="17" y2="19" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#FDE047" />
                    <stop offset="1" stopColor="#F59E0B" />
                  </linearGradient>
                </defs>
              </svg>
              <h2 className="text-[15.5px] font-extrabold tracking-tight text-[#141b4b] dark:text-white">
                {isKh ? 'គោលដៅផ្ដោតអារម្មណ៍' : 'Pinned Focus Goal'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('tasks')}
              className="inline-flex items-center gap-1 rounded-full border border-[#8e9cf0]/45 bg-[#e2e7ff]/90 px-3 py-1 text-[11.5px] font-bold text-[#2b3b96] transition hover:bg-[#d5ddff] dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-200 cursor-pointer"
            >
              <Pencil className="h-3 w-3" />
              <span>{isKh ? 'កែ' : 'Edit'}</span>
            </button>
          </div>

          <div className="relative z-10 my-2 flex items-center gap-3.5">
            <svg viewBox="0 0 84 84" width="72" height="72" fill="none" className="shrink-0" aria-hidden="true">
              <defs>
                <radialGradient id="fnTargetShadow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6366F1" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="fnTargetRing1" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#8B5CF6" />
                  <stop offset="1" stopColor="#4F46E5" />
                </linearGradient>
                <linearGradient id="fnTargetRing2" x1="20" y1="20" x2="60" y2="60" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#7C3AED" />
                  <stop offset="1" stopColor="#4338CA" />
                </linearGradient>
              </defs>
              <ellipse cx="40" cy="72" rx="26" ry="6" fill="url(#fnTargetShadow)" />
              <circle cx="38" cy="45" r="27" fill="url(#fnTargetRing1)" />
              <circle cx="38" cy="45" r="21" fill="#F6F5FF" />
              <circle cx="38" cy="45" r="15.5" fill="url(#fnTargetRing2)" />
              <circle cx="38" cy="45" r="9.5" fill="#F6F5FF" />
              <circle cx="38" cy="45" r="5" fill="#4338CA" />
              <path d="M38 45L67 16" stroke="#2E2A8A" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M58 14L68 15L62 21L56 20L58 14Z" fill="#6366F1" />
              <path d="M63 22L70 22L73 16L66 16L63 22Z" fill="#8B5CF6" />
              <circle cx="38" cy="45" r="2.2" fill="#FFFFFF" />
            </svg>

            <div className="min-w-0">
              <h3 className="text-[13.5px] font-extrabold leading-snug text-[#141b4b] dark:text-white">
                {pinnedTask ? pinnedTask.title : 'Start a Study Session'}
              </h3>
              <p className="mt-0.5 text-[11.5px] leading-snug text-[#4e5a8d] dark:text-slate-300">
                {pinnedTask ? pinnedTask.quality : 'Pick a task from your study plan.'}
              </p>
              {pinnedTask && (
                <div className="mt-2 flex items-center gap-2.5">
                  <span className="rounded-full bg-[#e6e3ff] px-2.5 py-0.5 text-[11px] font-bold text-[#4f3fe2] dark:bg-indigo-500/25 dark:text-indigo-200">
                    {pinnedTask.priority}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#3a467d] dark:text-slate-300">
                    <Clock className="h-3.5 w-3.5" />
                    {pinnedTask.duration}
                  </span>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => onNavigate('studio')}
            className="relative z-20 mx-auto mt-2 inline-flex h-10 w-[86%] items-center justify-center gap-2 rounded-full border border-[#9ab9ff]/40 bg-gradient-to-r from-[#2445b9] to-[#3458da] text-[13px] font-bold text-white shadow-[0_8px_20px_rgba(36,69,185,0.36)] transition hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#2848be]">
              <svg viewBox="0 0 12 12" width="10" height="10" fill="currentColor">
                <path d="M3.5 2.2L9.8 6L3.5 9.8V2.2Z" />
              </svg>
            </span>
            <span>{isKh ? 'ចាប់ផ្ដើមផ្ដោតអារម្មណ៍' : 'Start Focus Session'}</span>
            <span>→</span>
          </button>
        </article>

        {/* CARD 2: Avoid Distractions Near You */}
        <article className="fn-glass-card fn-distractions-card flex flex-col p-4">
          <img
            src="/assets/angkor-watermark.png"
            alt=""
            className="fn-angkor-watermark"
            aria-hidden="true"
          />

          <div className="relative z-10 mb-2 flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <svg viewBox="0 0 22 22" width="18" height="18" fill="none" className="shrink-0">
                <path d="M11 2.2L4.2 5.1V10.6C4.2 15.1 7.1 18.8 11 20.2C14.9 18.8 17.8 15.1 17.8 10.6V5.1L11 2.2Z" fill="url(#fnDistShield)" />
                <path d="M8.1 11.1L10.1 13.1L14.2 8.8" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <defs>
                  <linearGradient id="fnDistShield" x1="4" y1="2" x2="18" y2="20" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3B6CF6" />
                    <stop offset="1" stopColor="#1E3FBD" />
                  </linearGradient>
                </defs>
              </svg>
              <h2 className="truncate text-[13.5px] font-extrabold tracking-tight text-[#141b4b] dark:text-white">
                {isKh ? 'ជៀសវាងការរំខានជុំវិញខ្លួន' : 'Avoid Distractions Near You'}
              </h2>
            </div>

            <button
              onClick={() => onNavigate('shield')}
              className="shrink-0 text-xs font-bold text-[#2d4ed8] hover:underline dark:text-indigo-400 cursor-pointer"
            >
              {isKh ? 'គ្រប់គ្រង' : 'Manage'}
            </button>
          </div>

          <div className="relative z-10 flex flex-col divide-y divide-[#b6c3ea]/30 dark:divide-slate-800">
            {envChecklist.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => onToggleEnvItem(item.id)}
                className="flex w-full items-center gap-2.5 py-2.5 text-left transition hover:opacity-85 cursor-pointer"
              >
                <span className="text-[#22306e] dark:text-indigo-300">
                  <DistractionItemIcon index={idx} />
                </span>
                <span className="flex-1 truncate text-[12.5px] font-semibold text-[#1d2558] dark:text-slate-100">
                  {item.title}
                </span>
                <span
                  className={`grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-[1.6px] transition ${
                    item.checked
                      ? 'border-emerald-500 bg-emerald-500 text-white shadow-[0_3px_10px_rgba(16,185,129,0.35)]'
                      : 'border-[#c6cee9] bg-white/80 dark:border-slate-600 dark:bg-slate-800'
                  }`}
                >
                  {item.checked && <Check className="h-3 w-3 stroke-[3]" />}
                </span>
              </button>
            ))}
          </div>
        </article>

        {/* CARD 3: What To Do Well */}
        <article className="fn-glass-card flex flex-col p-5">
          <div className="mb-2.5 flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <svg viewBox="0 0 22 22" width="20" height="20" fill="none" className="shrink-0">
                  <rect x="3" y="3" width="16" height="16" rx="4" fill="url(#fnTodoAmber)" />
                  <path d="M7.2 11.4L9.8 14L15 8.2" stroke="#1E2A63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <defs>
                    <linearGradient id="fnTodoAmber" x1="3" y1="3" x2="19" y2="19" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#FDE08D" />
                      <stop offset="1" stopColor="#F5A631" />
                    </linearGradient>
                  </defs>
                </svg>
                <h2 className="text-[15.5px] font-extrabold tracking-tight text-[#141b4b] dark:text-white">
                  {isKh ? 'ផែនការត្រូវធ្វើឱ្យបានល្អ' : 'What To Do Well'}
                </h2>
              </div>
              <p className="mt-0.5 ml-7 text-[11.5px] font-medium text-[#5c6799] dark:text-slate-400">
                {isKh ? 'បញ្ជីកិច្ចការសិក្សាថ្ងៃនេះ' : "Today's planned tasks"}
              </p>
            </div>

            <button
              onClick={() => onNavigate('tasks')}
              className="shrink-0 text-xs font-bold text-[#2d4ed8] hover:underline dark:text-indigo-400 cursor-pointer"
            >
              {isKh ? 'មើលទាំងអស់ →' : 'View all →'}
            </button>
          </div>

          <div className="mb-1 grid grid-cols-[1fr_56px_50px] items-center rounded-[7px] bg-[#e8eeff]/60 px-2 py-1.5 text-[10px] font-bold tracking-wider uppercase text-[#6b77a8] dark:bg-slate-800/80 dark:text-slate-400">
            <span>{isKh ? 'កិច្ចការ' : 'TASK'}</span>
            <span className="text-center">{isKh ? 'អាទិភាព' : 'PRIORITY'}</span>
            <span className="pr-4 text-right">{isKh ? 'ពេល' : 'TIME'}</span>
          </div>

          <div className="flex flex-col divide-y divide-[#b6c1e8]/25 dark:divide-slate-800">
            {tasks.slice(0, 4).map((task) => {
              const badge = getPriorityBadge(task);
              return (
                <button
                  key={task.id}
                  onClick={() => onToggleTask && onToggleTask(task.id)}
                  className="grid w-full grid-cols-[1fr_56px_50px] items-center gap-1 rounded-md px-2 py-2 text-left transition hover:bg-[#ebf0ff]/55 dark:hover:bg-slate-800/40 cursor-pointer"
                >
                  <span className="truncate text-[11.5px] font-semibold text-[#192152] dark:text-slate-100">
                    {task.title}
                  </span>
                  <span
                    className={`justify-self-center rounded-full px-2 py-0.5 text-center text-[10.5px] font-bold ${badge.cls}`}
                  >
                    {badge.label}
                  </span>
                  <span className="flex items-center justify-end gap-1.5">
                    <span className="text-[11.5px] font-semibold tabular-nums text-[#465387] dark:text-slate-300">
                      {task.duration}
                    </span>
                    <span
                      className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border-[1.5px] transition ${
                        task.done
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-[#cfd6ee] bg-white dark:border-slate-600 dark:bg-slate-800'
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
