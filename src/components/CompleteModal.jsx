import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

export default function CompleteModal({
  open,
  minutesEarned,
  blockedCount,
  trackName,
  taskTitle,
  onClose,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-zinc-950/50 p-4 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 6 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-sm rounded-3xl border border-zinc-200 bg-white p-7 text-center shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
              <Check className="h-6 w-6 stroke-[2.5]" />
            </div>

            <h2 className="mt-4 text-lg font-bold text-zinc-900 dark:text-zinc-50">
              Session Complete
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              You stayed focused with {trackName} and made progress on "{taskTitle}".
            </p>

            <div className="mt-5 grid grid-cols-2 divide-x divide-zinc-100 rounded-2xl border border-zinc-100 py-3 dark:divide-zinc-800 dark:border-zinc-800">
              <div>
                <div className="text-base font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
                  +{minutesEarned}m
                </div>
                <div className="text-[11px] text-zinc-400">Focus time</div>
              </div>
              <div>
                <div className="text-base font-bold tabular-nums text-zinc-900 dark:text-zinc-100">
                  {blockedCount}
                </div>
                <div className="text-[11px] text-zinc-400">Apps blocked</div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="mt-5 w-full rounded-full bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200 cursor-pointer"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
