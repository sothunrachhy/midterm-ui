import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Flag, Plus, Sparkles, X } from 'lucide-react';

const PRIORITIES = [
  {
    value: 'Must Do',
    dot: 'bg-indigo-600',
    activeClass:
      'border-[#27328a] bg-indigo-50 text-[#1e2770] ring-2 ring-[#27328a]/15 dark:border-indigo-400 dark:bg-indigo-500/20 dark:text-indigo-200',
  },
  {
    value: 'Should Do',
    dot: 'bg-amber-500',
    activeClass:
      'border-amber-500 bg-amber-50 text-amber-800 ring-2 ring-amber-500/15 dark:border-amber-400 dark:bg-amber-500/20 dark:text-amber-200',
  },
  {
    value: 'Bonus',
    dot: 'bg-emerald-500',
    activeClass:
      'border-emerald-500 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-500/15 dark:border-emerald-400 dark:bg-emerald-500/20 dark:text-emerald-200',
  },
];

const DURATIONS = [
  { value: '15m', label: '15m' },
  { value: '25m', label: '25m' },
  { value: '45m', label: '45m' },
  { value: '60m', label: '60m' },
];

export default function AddTaskModal({ open, isMobile, onClose, onAddTask }) {
  const [title, setTitle] = useState('');
  const [quality, setQuality] = useState('');
  const [priority, setPriority] = useState('Must Do');
  const [duration, setDuration] = useState('25m');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      quality: quality.trim() || 'Complete with calm, undivided focus',
      priority,
      duration,
    });
    setTitle('');
    setQuality('');
    setPriority('Must Do');
    setDuration('25m');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className={`${
            isMobile
              ? 'absolute inset-0 z-40 flex items-end bg-slate-950/50 backdrop-blur-[2px]'
              : 'fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4 backdrop-blur-xs'
          }`}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95, y: 10 }}
            animate={isMobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0 }}
            exit={isMobile ? { y: '100%' } : { opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className={`w-full bg-white/88 backdrop-blur-2xl dark:bg-slate-900/90 ${
              isMobile
                ? 'rounded-t-[30px] border-t border-white/85 px-5 pt-3 pb-6 shadow-2xl dark:border-slate-700'
                : 'max-w-md rounded-3xl border border-white/85 p-6 shadow-2xl dark:border-slate-700'
            }`}
          >
            {isMobile && (
              <div className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
            )}

            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Add to Study Plan
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  Define what to do and what doing it well looks like.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close add plan"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {/* Task Title */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700 dark:text-slate-300">
                  Task
                </label>
                <input
                  type="text"
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Review Chapter 5 notes"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#27328a] focus:bg-white focus:ring-2 focus:ring-[#27328a]/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-400"
                />
              </div>

              {/* Doing It Well Goal */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
                  What does doing it well mean?
                </label>
                <input
                  type="text"
                  value={quality}
                  onChange={(e) => setQuality(e.target.value)}
                  placeholder="e.g., Write 5 takeaways in my own words"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#27328a] focus:bg-white focus:ring-2 focus:ring-[#27328a]/15 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-indigo-400"
                />
              </div>

              {/* Priority Pill Selector (Replaces native dropdown) */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Flag className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                  Priority
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PRIORITIES.map((item) => {
                    const selected = priority === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setPriority(item.value)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2.5 py-2.5 text-xs font-bold transition active:scale-[0.97] cursor-pointer ${
                          selected
                            ? item.activeClass
                            : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                        }`}
                      >
                        <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                        <span className="truncate">{item.value}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Pill Selector (Replaces native dropdown) */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                  <Clock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                  Focus Time
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {DURATIONS.map((item) => {
                    const selected = duration === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setDuration(item.value)}
                        className={`rounded-xl border py-2 text-xs font-bold tabular-nums transition active:scale-[0.97] cursor-pointer ${
                          selected
                            ? 'border-[#27328a] bg-[#27328a] text-white shadow-sm shadow-indigo-900/20'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8] px-4 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  Add to Plan
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
