import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Flag, Plus, X } from 'lucide-react';

const PRIORITIES = [
  {
    value: 'High',
    dot: 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.9)]',
    activeClass:
      'border-rose-300/85 bg-rose-400/24 text-white shadow-[0_6px_18px_rgba(244,63,94,0.28)]',
  },
  {
    value: 'Med',
    dot: 'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)]',
    activeClass:
      'border-amber-300/85 bg-amber-400/24 text-white shadow-[0_6px_18px_rgba(245,158,11,0.28)]',
  },
  {
    value: 'Low',
    dot: 'bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.9)]',
    activeClass:
      'border-sky-300/85 bg-sky-400/24 text-white shadow-[0_6px_18px_rgba(56,189,248,0.28)]',
  },
];

const DURATIONS = ['15m', '25m', '45m', '60m'];

export default function AddTaskModal({ open, isMobile, onClose, onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('High');
  const [duration, setDuration] = useState('25m');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      quality: '',
      priority,
      duration,
    });
    setTitle('');
    setPriority('High');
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
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className={`${
            isMobile
              ? 'absolute inset-0 z-40 flex items-end justify-center bg-slate-950/42 p-3 pb-6 backdrop-blur-[3px]'
              : 'fixed inset-0 z-50 grid place-items-center bg-slate-950/45 p-4 backdrop-blur-xs'
          }`}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={isMobile ? { y: 36, opacity: 0, scale: 0.97 } : { opacity: 0, scale: 0.94, y: 10 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={isMobile ? { y: 32, opacity: 0, scale: 0.97 } : { opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className={`w-full overflow-hidden rounded-[28px] border-[1.5px] border-white/60 bg-gradient-to-br from-[#102e62]/88 via-[#1a407a]/82 to-[#253668]/88 text-white shadow-[0_24px_60px_rgba(8,20,54,0.48),inset_0_1.5px_1.5px_rgba(255,255,255,0.68)] backdrop-blur-2xl ${
              isMobile ? 'max-w-[420px] px-4 pt-3 pb-4' : 'max-w-[420px] p-6'
            }`}
          >
            {isMobile && (
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/35" />
            )}

            {/* Minimal Header */}
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[17px] font-extrabold tracking-tight text-white">
                New Task
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/35 bg-white/14 text-white/85 transition hover:bg-white/25 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              {/* Task Input */}
              <div>
                <input
                  type="text"
                  autoFocus
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Task name..."
                  required
                  className="w-full rounded-2xl border border-white/40 bg-white/14 px-4 py-3 text-sm font-bold text-white outline-none transition placeholder:text-white/55 focus:border-white/85 focus:bg-white/20"
                />
              </div>

              {/* Priority Glass Pills */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white/75">
                  <Flag className="h-3 w-3 text-sky-200" />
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
                        className={`flex items-center justify-center gap-1.5 rounded-full border py-2 text-xs font-extrabold transition active:scale-[0.97] cursor-pointer ${
                          selected
                            ? item.activeClass
                            : 'border-white/30 bg-white/10 text-white/80 hover:border-white/55 hover:bg-white/18'
                        }`}
                      >
                        <span className={`h-2 w-2 shrink-0 rounded-full ${item.dot}`} />
                        <span>{item.value}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Focus Time Glass Pills */}
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white/75">
                  <Clock className="h-3 w-3 text-sky-200" />
                  Focus
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {DURATIONS.map((val) => {
                    const selected = duration === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setDuration(val)}
                        className={`rounded-full border py-2 text-xs font-extrabold tabular-nums transition active:scale-[0.97] cursor-pointer ${
                          selected
                            ? 'border-white/90 bg-white/95 text-[#103875] shadow-md'
                            : 'border-white/30 bg-white/10 text-white/85 hover:border-white/55 hover:bg-white/18'
                        }`}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-full border border-white/35 bg-white/12 px-4 py-2.5 text-xs font-extrabold text-white/85 transition hover:bg-white/22 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/75 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_10px_24px_rgba(37,99,235,0.4)] transition hover:brightness-110 active:scale-[0.99] cursor-pointer"
                >
                  <Plus className="h-4 w-4 stroke-[2.6]" />
                  Add
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
