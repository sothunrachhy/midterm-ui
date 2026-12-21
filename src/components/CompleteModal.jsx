import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

export default function CompleteModal({
  open,
  minutesEarned,
  blockedCount,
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
          onClick={onClose}
          className="fixed inset-0 z-50 grid place-items-center bg-slate-950/48 p-4 backdrop-blur-xs"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 6 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="w-full max-w-[340px] rounded-[28px] border-[1.5px] border-white/60 bg-gradient-to-br from-[#102e62]/90 via-[#1a407a]/84 to-[#253668]/90 p-6 text-center text-white shadow-[0_24px_60px_rgba(8,20,54,0.48),inset_0_1.5px_1.5px_rgba(255,255,255,0.68)] backdrop-blur-2xl"
          >
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-emerald-300/80 bg-emerald-400/25 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.4)]">
              <Check className="h-6 w-6 stroke-[2.8]" />
            </div>

            <h2 className="mt-3.5 text-lg font-extrabold tracking-tight text-white">
              Session Done
            </h2>
            <p className="mt-1 truncate text-xs font-bold text-sky-100/85">
              {taskTitle}
            </p>

            <div className="mt-5 grid grid-cols-2 divide-x divide-white/15 rounded-2xl border border-white/25 bg-white/10 py-3">
              <div>
                <div className="text-lg font-extrabold tabular-nums text-white">
                  +{minutesEarned}m
                </div>
                <div className="text-[10.5px] font-bold text-white/70">Focus</div>
              </div>
              <div>
                <div className="text-lg font-extrabold tabular-nums text-white">
                  {blockedCount}
                </div>
                <div className="text-[10.5px] font-bold text-white/70">Shield</div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="mt-5 w-full rounded-full border border-white/85 bg-white/95 px-4 py-2.5 text-xs font-extrabold text-[#103875] shadow-md transition hover:bg-white active:scale-[0.98] cursor-pointer"
            >
              Done
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
