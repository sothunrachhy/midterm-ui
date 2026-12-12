import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, ShieldCheck, ShieldOff } from 'lucide-react';

export default function ShieldScreen({
  isMobile,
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

  return (
    <div className={isMobile ? 'space-y-3.5' : 'space-y-5'}>
      {/* Master Shield Card */}
      <div
        className={`flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900 ${
          isMobile ? 'p-3.5' : 'p-5'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`grid shrink-0 place-items-center rounded-xl ${
              isMobile ? 'h-9 w-9' : 'h-11 w-11'
            } ${
              shieldEnabled
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                : 'bg-slate-100 text-slate-400 dark:bg-slate-800'
            }`}
          >
            {shieldEnabled ? (
              <ShieldCheck className={isMobile ? 'h-4.5 w-4.5' : 'h-5 w-5'} />
            ) : (
              <ShieldOff className={isMobile ? 'h-4.5 w-4.5' : 'h-5 w-5'} />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3
                className={`font-bold text-slate-900 dark:text-white ${
                  isMobile ? 'text-[13px]' : 'text-sm'
                }`}
              >
                {isKh ? 'ប្រព័ន្ធការពារការរំខាន' : 'Distraction Shield'}
              </h3>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  shieldEnabled
                    ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                }`}
              >
                {shieldEnabled ? (isKh ? 'កំពុងបើក' : 'Active') : isKh ? 'បិទ' : 'Off'}
              </span>
            </div>
            <p
              className={`mt-0.5 text-slate-500 dark:text-slate-400 ${
                isMobile ? 'text-[11px] leading-snug' : 'text-xs'
              }`}
            >
              {shieldEnabled
                ? isKh
                  ? `កំពុងបិទសំឡេងរំខាន និងរារាំងកម្មវិធី ${blockedCount}`
                  : `Silencing notifications & blocking ${blockedCount} distracting apps while studying.`
                : isKh
                ? 'បើកដើម្បីបិទការរំខានពេលកំពុងសិក្សា'
                : 'Turn on to mute alerts and keep distracting apps away.'}
            </p>
          </div>
        </div>

        <button
          onClick={onToggleShield}
          role="switch"
          aria-checked={shieldEnabled}
          className={`relative h-7 w-12 shrink-0 rounded-full p-1 transition-colors cursor-pointer ${
            shieldEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'
          }`}
        >
          <motion.span
            layout
            transition={{ type: 'spring', stiffness: 520, damping: 32 }}
            className={`block h-5 w-5 rounded-full bg-white shadow-xs ${
              shieldEnabled ? 'ml-auto' : 'ml-0'
            }`}
          />
        </button>
      </div>

      <div className={`grid gap-5 ${isMobile ? 'grid-cols-1' : 'grid-cols-2'}`}>
        {/* Physical Environment Checklist */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {isKh ? 'បរិស្ថានតុសិក្សា' : 'Physical Environment'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isKh ? 'ដករបស់រំខានចេញពីជិតខ្លួន' : 'Remove distracting things near you'}
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#27328a] dark:bg-indigo-500/15 dark:text-indigo-300">
              {envDone}/{envChecklist.length}
            </span>
          </div>

          <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <motion.div
              className="h-full rounded-full bg-[#27328a]"
              initial={{ width: 0 }}
              animate={{ width: `${envPct}%` }}
              transition={{ duration: 0.35 }}
            />
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {envChecklist.map((item) => (
              <button
                key={item.id}
                onClick={() => onToggleEnvItem(item.id)}
                className="flex w-full items-start gap-3 py-3.5 text-left transition first:pt-1 last:pb-0 hover:opacity-80 cursor-pointer"
              >
                <span
                  className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
                    item.checked
                      ? 'border-emerald-500 bg-emerald-500 text-white'
                      : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-900'
                  }`}
                >
                  {item.checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </span>
                <div>
                  <div
                    className={`font-bold ${isMobile ? 'text-[13px]' : 'text-sm'} ${
                      item.checked
                        ? 'text-slate-400 line-through dark:text-slate-500'
                        : 'text-slate-900 dark:text-slate-100'
                    }`}
                  >
                    {item.title}
                  </div>
                  <div
                    className={`mt-0.5 font-medium text-slate-600 dark:text-slate-300 ${
                      isMobile ? 'text-[11px] leading-snug' : 'text-xs'
                    }`}
                  >
                    {item.desc}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Digital App Blocker */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {isKh ? 'កម្មវិធី និងការជូនដំណឹងដែលត្រូវបិទ' : 'Blocked Apps & Notifications'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isKh ? 'បិទដោយស្វ័យប្រវត្តិពេលសិក្សា' : 'Silenced automatically during focus sessions'}
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold tabular-nums text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400">
              {blockedCount} {isKh ? 'បានបិទ' : 'blocked'}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {blockedApps.map((app) => (
              <div
                key={app.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-1"
              >
                <div className="min-w-0">
                  <div
                    className={`truncate font-bold text-slate-900 dark:text-slate-100 ${
                      isMobile ? 'text-[13px]' : 'text-sm'
                    }`}
                  >
                    {app.name}
                  </div>
                  <div
                    className={`truncate font-medium text-slate-600 dark:text-slate-300 ${
                      isMobile ? 'text-[11px]' : 'text-xs'
                    }`}
                  >
                    {app.category}
                  </div>
                </div>

                <button
                  onClick={() => onToggleAppBlock(app.id)}
                  role="switch"
                  aria-checked={app.blocked}
                  className={`relative h-6 w-10 shrink-0 rounded-full p-0.5 transition-colors cursor-pointer ${
                    app.blocked ? 'bg-[#27328a]' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                    className={`block h-5 w-5 rounded-full bg-white shadow-xs ${
                      app.blocked ? 'ml-auto' : 'ml-0'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          <form
            onSubmit={handleAddApp}
            className="mt-4 flex gap-2 border-t border-slate-100 pt-4 dark:border-slate-800"
          >
            <input
              type="text"
              value={customApp}
              onChange={(e) => setCustomApp(e.target.value)}
              placeholder={isKh ? 'បន្ថែមកម្មវិធី ឬគេហទំព័រ...' : 'Add app or site to block...'}
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#27328a] focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-[#27328a] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1f2870] cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              {isKh ? 'បន្ថែម' : 'Add'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
