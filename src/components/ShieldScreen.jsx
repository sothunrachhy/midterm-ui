import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellOff,
  Check,
  Gamepad2,
  Globe,
  MonitorOff,
  Plus,
  ShieldCheck,
  ShieldOff,
  Smartphone,
  Sparkles,
} from 'lucide-react';

function AppLogoBadge({ id, name }) {
  const key = (id || name || '').toLowerCase();

  if (key.includes('tiktok')) {
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-[#0b0d17] shadow-sm ring-1 ring-white/45">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <path
            d="M15.6 5.2c.8 1.1 2 1.8 3.4 1.9v2.7c-1.3-.1-2.5-.5-3.4-1.2v5.6a5.1 5.1 0 1 1-4.4-5v2.8a2.4 2.4 0 1 0 1.7 2.3V4.4h2.7v.8Z"
            fill="#25F4EE"
            transform="translate(-0.8 -0.6)"
          />
          <path
            d="M15.6 5.2c.8 1.1 2 1.8 3.4 1.9v2.7c-1.3-.1-2.5-.5-3.4-1.2v5.6a5.1 5.1 0 1 1-4.4-5v2.8a2.4 2.4 0 1 0 1.7 2.3V4.4h2.7v.8Z"
            fill="#FE2C55"
            transform="translate(0.7 0.6)"
          />
          <path
            d="M15.6 5.2c.8 1.1 2 1.8 3.4 1.9v2.7c-1.3-.1-2.5-.5-3.4-1.2v5.6a5.1 5.1 0 1 1-4.4-5v2.8a2.4 2.4 0 1 0 1.7 2.3V4.4h2.7v.8Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>
    );
  }

  if (key.includes('instagram') || key.includes('insta')) {
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] shadow-sm ring-1 ring-white/55">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="4.5" stroke="#FFFFFF" strokeWidth="2.1" />
          <circle cx="12" cy="12" r="3.6" stroke="#FFFFFF" strokeWidth="2.1" />
          <circle cx="16.8" cy="7.3" r="1.15" fill="#FFFFFF" />
        </svg>
      </span>
    );
  }

  if (key.includes('messenger') || key.includes('chat') || key.includes('telegram')) {
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#38bdf8] via-[#0ea5e9] to-[#2563eb] shadow-sm ring-1 ring-white/55">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <path
            d="M12 3.6c-4.7 0-8.4 3.4-8.4 7.7 0 2.4 1.2 4.6 3.1 6v3l2.9-1.6c.8.2 1.6.3 2.4.3 4.7 0 8.4-3.4 8.4-7.7S16.7 3.6 12 3.6Z"
            fill="#FFFFFF"
          />
          <path
            d="M7.8 13.5l2.7-2.9 1.9 1.6 3.7-2.9-2.7 3.1-1.9-1.6-3.7 2.7Z"
            fill="#0284C7"
          />
        </svg>
      </span>
    );
  }

  if (key.includes('youtube') || key.includes('shorts')) {
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#ff2e2e] to-[#dc2626] shadow-sm ring-1 ring-white/55">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
          <path
            d="M15.8 4.4c-1-.6-2.2-.5-3.1.1L7.3 7.7c-1.1.6-1.7 1.8-1.6 3 .1 1 .7 1.9 1.6 2.4l.8.5-.8.5c-1.1.6-1.7 1.8-1.6 3 .1 1.2.9 2.2 2 2.6.9.3 1.9.2 2.7-.3l5.4-3.2c1.1-.6 1.7-1.8 1.6-3-.1-1-.7-1.9-1.6-2.4l-.8-.5.8-.5c1.1-.6 1.7-1.8 1.6-3-.1-1-.7-1.9-1.6-2.4Z"
            fill="#FFFFFF"
          />
          <path d="M10.4 9.5v5l4.3-2.5-4.3-2.5Z" fill="#DC2626" />
        </svg>
      </span>
    );
  }

  if (key.includes('game')) {
    return (
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#8b5cf6] to-[#4f46e5] text-white shadow-sm ring-1 ring-white/55">
        <Gamepad2 className="h-4.5 w-4.5" strokeWidth={2.1} />
      </span>
    );
  }

  return (
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#3b82f6] to-[#1d4ed8] text-white shadow-sm ring-1 ring-white/55">
      <Globe className="h-4 w-4" strokeWidth={2.1} />
    </span>
  );
}

function DeskIcon({ id }) {
  if (id === 'phone') return <Smartphone className="h-4 w-4" />;
  if (id === 'desk') return <Sparkles className="h-4 w-4" />;
  if (id === 'tabs') return <MonitorOff className="h-4 w-4" />;
  return <BellOff className="h-4 w-4" />;
}

export default function ShieldScreen({
  isMobile,
  isLandscape = false,
  isPhoneLandscape = false,
  lang,
  shieldEnabled,
  onToggleShield,
  envChecklist,
  onToggleEnvItem,
  blockedApps,
  onToggleAppBlock,
  onAddBlockedApp,
}) {
  const [customApp, setCustomApp] = useState('');
  const isKh = lang === 'kh';

  const envDone = envChecklist.filter((i) => i.checked).length;
  const blockedCount = blockedApps.filter((a) => a.blocked).length;
  const envPct = Math.round((envDone / envChecklist.length) * 100);

  const handleAddApp = (e) => {
    e.preventDefault();
    if (!customApp.trim()) return;
    onAddBlockedApp(customApp.trim());
    setCustomApp('');
  };

  const glassCard =
    'rounded-[26px] border-[1.5px] border-white/60 bg-gradient-to-br from-[#102e62]/46 via-[#1a407a]/38 to-[#253668]/46 text-white shadow-[0_16px_38px_rgba(10,28,72,0.24),inset_0_1.5px_1.5px_rgba(255,255,255,0.62)] backdrop-blur-2xl';

  return (
    <div className={isMobile ? 'space-y-2.5 pt-0.5 pb-1' : 'space-y-4 pt-1'}>
      {/* Floating Master Shield Capsule */}
      <div
        className={`flex items-center justify-between gap-3 ${glassCard} ${
          isMobile ? 'px-4 py-2.5' : 'px-5 py-4'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`grid shrink-0 place-items-center rounded-full border ${
              isMobile ? 'h-9 w-9' : 'h-11 w-11'
            } ${
              shieldEnabled
                ? 'border-emerald-300/80 bg-emerald-400/25 text-emerald-300 shadow-[0_0_14px_rgba(52,211,153,0.4)]'
                : 'border-white/35 bg-white/12 text-white/60'
            }`}
          >
            {shieldEnabled ? (
              <ShieldCheck className={isMobile ? 'h-4.5 w-4.5' : 'h-5 w-5'} />
            ) : (
              <ShieldOff className={isMobile ? 'h-4.5 w-4.5' : 'h-5 w-5'} />
            )}
          </div>
          <div className="flex items-center gap-2">
            <h3 className="text-[15px] font-extrabold text-white">
              {isKh ? 'ការពារ' : 'Shield'}
            </h3>
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums ${
                shieldEnabled
                  ? 'border-emerald-300/60 bg-emerald-400/20 text-emerald-200'
                  : 'border-white/30 bg-white/12 text-white/65'
              }`}
            >
              {shieldEnabled ? `${blockedCount}` : 'OFF'}
            </span>
          </div>
        </div>

        <button
          onClick={onToggleShield}
          role="switch"
          aria-checked={shieldEnabled}
          className={`relative h-7 w-12 shrink-0 rounded-full border border-white/50 p-0.5 transition-colors cursor-pointer ${
            shieldEnabled ? 'bg-emerald-400' : 'bg-white/20'
          }`}
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 520, damping: 32 }}
            className={`block h-5.5 w-5.5 rounded-full bg-white shadow-md ${
              shieldEnabled ? 'ml-auto' : 'ml-0'
            }`}
          />
        </button>
      </div>

      <div
        className={`grid gap-3 ${
          isMobile
            ? isLandscape
              ? 'grid-cols-2 gap-3'
              : 'grid-cols-1 md:grid-cols-2 md:gap-4'
            : 'grid-cols-2 gap-4'
        }`}
      >
        {/* Desk: 2x2 Interactive Liquid Glass Tiles */}
        <div className={`${glassCard} ${isMobile ? 'p-3.5' : 'p-5'}`}>
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white">
              {isKh ? 'តុសិក្សា' : 'Desk'}
            </h3>
            <span className="rounded-full border border-white/40 bg-white/16 px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums text-sky-100">
              {envDone}/{envChecklist.length}
            </span>
          </div>

          <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white/18">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#38bdf8] via-[#7dd3fc] to-[#fde68a]"
              initial={false}
              animate={{ width: `${envPct}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {envChecklist.map((item) => (
              <button
                key={item.id}
                onClick={() => onToggleEnvItem(item.id)}
                className={`flex items-center justify-between gap-2 rounded-2xl border text-left transition cursor-pointer ${
                  isMobile ? 'px-2.5 py-2.5' : 'px-3.5 py-3.5'
                } ${
                  item.checked
                    ? 'border-emerald-300/75 bg-emerald-400/22 text-white shadow-sm'
                    : 'border-white/35 bg-white/12 text-white/90 hover:bg-white/20'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${
                      item.checked
                        ? 'bg-emerald-400 text-slate-950'
                        : 'bg-white/15 text-sky-100'
                    }`}
                  >
                    {item.checked ? (
                      <Check className="h-3.5 w-3.5 stroke-[3]" />
                    ) : (
                      <DeskIcon id={item.id} />
                    )}
                  </span>
                  <span className="truncate text-[12px] font-bold">
                    {item.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Apps: Frosted Liquid Glass Card with Brand Logos */}
        <div className={`${glassCard} ${isMobile ? 'p-3.5' : 'p-5'}`}>
          <div className="mb-2.5 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-white">
              {isKh ? 'កម្មវិធី' : 'Apps'}
            </h3>
            <span className="rounded-full border border-emerald-300/60 bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums text-emerald-200">
              {blockedCount}
            </span>
          </div>

          <div className="divide-y divide-white/15">
            {blockedApps.map((app) => (
              <div
                key={app.id}
                className={`flex items-center justify-between gap-3 first:pt-0.5 ${
                  isMobile ? 'py-1.5' : 'py-2.5'
                }`}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <AppLogoBadge id={app.id} name={app.name} />
                  <span
                    className={`truncate font-bold text-white ${
                      isMobile ? 'text-[13px]' : 'text-sm'
                    }`}
                  >
                    {app.name}
                  </span>
                </div>

                <button
                  onClick={() => onToggleAppBlock(app.id)}
                  role="switch"
                  aria-checked={app.blocked}
                  className={`relative h-6 w-10 shrink-0 rounded-full border border-white/45 p-0.5 transition-colors cursor-pointer ${
                    app.blocked ? 'bg-gradient-to-r from-[#2563eb] to-[#38bdf8]' : 'bg-white/20'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className={`block h-4.5 w-4.5 rounded-full bg-white shadow-xs ${
                      app.blocked ? 'ml-auto' : 'ml-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {!isMobile && (
            <form
              onSubmit={handleAddApp}
              className="mt-3.5 flex gap-2 border-t border-white/15 pt-3.5"
            >
              <input
                type="text"
                value={customApp}
                onChange={(e) => setCustomApp(e.target.value)}
                placeholder={isKh ? 'បន្ថែម...' : 'Add app...'}
                className="flex-1 rounded-full border border-white/45 bg-white/14 px-3.5 py-2 text-xs font-semibold text-white outline-none placeholder:text-white/60 focus:border-white focus:bg-white/22"
              />
              <button
                type="submit"
                aria-label="Add app"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/75 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] text-white shadow-sm transition hover:brightness-110 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
