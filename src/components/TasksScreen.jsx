import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, Pin, Plus, Trash2 } from 'lucide-react';

export default function TasksScreen({
  isMobile,
  isLandscape = false,
  lang,
  tasks,
  onOpenAdd,
  onToggleTask,
  onPinTask,
  onDeleteTask,
}) {
  const [filter, setFilter] = useState('all');
  const isKh = lang === 'kh';

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const priorityDot = (p) => {
    if (p === 'High' || p === 'Must Do') return 'bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.8)]';
    if (p === 'Med' || p === 'Should Do') return 'bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.8)]';
    return 'bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.8)]';
  };

  const completedCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;
  const r = 13;
  const c = 2 * Math.PI * r;
  const off = c * (1 - pct / 100);

  return (
    <div className={isMobile ? 'space-y-3 pt-1 pb-2' : 'mx-auto max-w-4xl space-y-4 pt-2'}>
      {/* Floating Top Glass Controls Bar */}
      <div className="flex items-center justify-between gap-2.5">
        {/* Mini Circular Progress Ring Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border-[1.25px] border-white/65 bg-[#102e62]/42 py-1 pr-3.5 pl-1.5 text-white shadow-[0_8px_22px_rgba(10,28,72,0.22),inset_0_1px_1px_rgba(255,255,255,0.6)] backdrop-blur-xl">
          <div className="relative grid h-8 w-8 place-items-center">
            <svg viewBox="0 0 34 34" className="h-full w-full -rotate-90">
              <circle cx="17" cy="17" r={r} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="3.2" />
              <circle
                cx="17"
                cy="17"
                r={r}
                fill="none"
                stroke="#7dd3fc"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={off}
              />
            </svg>
            <span className="absolute text-[9px] font-extrabold tabular-nums">{pct}%</span>
          </div>
          <span className="text-xs font-extrabold tabular-nums">
            {completedCount}/{tasks.length}
          </span>
        </div>

        {/* Floating Segmented Filter Capsule */}
        <div className="inline-flex rounded-full border-[1.25px] border-white/65 bg-[#102e62]/36 p-1 shadow-[0_8px_22px_rgba(10,28,72,0.2),inset_0_1px_1px_rgba(255,255,255,0.6)] backdrop-blur-xl">
          {['all', 'active', 'done'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-full font-extrabold capitalize transition cursor-pointer ${
                isMobile ? 'px-3 py-1 text-[11px]' : 'px-4 py-1 text-xs'
              } ${
                filter === tab
                  ? 'bg-white/95 text-[#103875] shadow-xs'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Individual Frosted Liquid Glass Task Pills */}
      <div
        className={
          isMobile && isLandscape
            ? 'grid grid-cols-2 gap-2.5'
            : isMobile
              ? 'space-y-2.5'
              : 'space-y-3'
        }
      >
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <motion.div
              key="empty"
              initial={false}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center rounded-[26px] border-[1.5px] border-white/55 bg-[#102e62]/38 py-12 text-center backdrop-blur-2xl"
            >
              <button
                onClick={onOpenAdd}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] px-5 py-2.5 text-xs font-extrabold text-white shadow-lg cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                {isKh ? 'បន្ថែម' : 'Add'}
              </button>
            </motion.div>
          ) : (
            filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className={`flex items-center rounded-[22px] border-[1.35px] text-white backdrop-blur-2xl transition ${
                  isMobile ? 'gap-2.5 px-3.5 py-3' : 'gap-4 px-5 py-4'
                } ${
                  task.pinned && !task.done
                    ? 'border-sky-200/80 bg-gradient-to-r from-[#133b7c]/58 via-[#1e549e]/48 to-[#2468b8]/46 shadow-[0_14px_34px_rgba(14,42,96,0.28),inset_0_1.5px_1.5px_rgba(255,255,255,0.72)]'
                    : 'border-white/55 bg-gradient-to-r from-[#102e62]/46 via-[#1a3e76]/38 to-[#253668]/42 shadow-[0_12px_28px_rgba(10,28,72,0.22),inset_0_1.5px_1px_rgba(255,255,255,0.58)]'
                }`}
              >
                {/* Check Circle */}
                <button
                  onClick={() => onToggleTask(task.id)}
                  aria-label="Toggle task"
                  className={`grid shrink-0 place-items-center rounded-full border-2 transition cursor-pointer ${
                    isMobile ? 'h-6 w-6' : 'h-6.5 w-6.5'
                  } ${
                    task.done
                      ? 'border-emerald-300 bg-emerald-400 text-slate-950 shadow-[0_0_12px_rgba(52,211,153,0.65)]'
                      : 'border-white/60 bg-white/12 hover:border-white'
                  }`}
                >
                  {task.done && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                </button>

                {/* Priority Dot + Title */}
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${priorityDot(task.priority)}`} />
                  <span
                    className={`truncate font-extrabold tracking-tight ${
                      isMobile ? 'text-[14px]' : 'text-[15.5px]'
                    } ${task.done ? 'text-white/50 line-through' : 'text-white drop-shadow-xs'}`}
                  >
                    {task.title}
                  </span>
                </div>

                {/* Duration Glass Pill */}
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/40 bg-white/14 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white/95">
                  <Clock className="h-3 w-3 text-sky-200" />
                  {task.duration}
                </span>

                {/* Pin & Delete Circular Glass Orbs */}
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    onClick={() => onPinTask(task.id)}
                    aria-label="Pin task"
                    title="Pin"
                    className={`grid h-8 w-8 place-items-center rounded-full border transition cursor-pointer ${
                      task.pinned
                        ? 'border-white/85 bg-gradient-to-br from-[#38bdf8] to-[#2563eb] text-white shadow-[0_4px_14px_rgba(37,99,235,0.45)]'
                        : 'border-white/40 bg-white/14 text-white/85 hover:bg-white/26 hover:text-white'
                    }`}
                  >
                    <Pin className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    aria-label="Delete task"
                    title="Delete"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/35 bg-white/12 text-white/75 transition hover:border-rose-300/80 hover:bg-rose-500/35 hover:text-white cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
