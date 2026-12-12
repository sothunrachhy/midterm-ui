import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Clock, Pin, Plus, Trash2 } from 'lucide-react';

export default function TasksScreen({
  isMobile,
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

  const priorityBadge = (p) => {
    if (p === 'Must Do') {
      return 'border border-indigo-200 bg-indigo-100 text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/20 dark:text-indigo-200';
    }
    if (p === 'Should Do') {
      return 'border border-amber-200 bg-amber-100 text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/20 dark:text-amber-200';
    }
    return 'border border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
  };

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900 ${
        isMobile ? 'p-3.5' : 'p-6'
      }`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-2.5 ${
          isMobile ? 'mb-3' : 'mb-5'
        }`}
      >
        <div>
          <h3
            className={`font-extrabold text-slate-900 dark:text-white ${
              isMobile ? 'text-sm' : 'text-base'
            }`}
          >
            {isKh ? 'ផែនការសិក្សាថ្ងៃនេះ' : "Today's Study Plan"}
          </h3>
          <p
            className={`mt-0.5 font-medium text-slate-600 dark:text-slate-300 ${
              isMobile ? 'text-[11px]' : 'text-sm'
            }`}
          >
            {completedCount} / {tasks.length}{' '}
            {isKh
              ? 'បានបញ្ចប់ • ចុច Pin ដើម្បីផ្ដោតអារម្មណ៍'
              : 'completed • Pin a task to focus on it'}
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-800">
          {['all', 'active', 'done'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`rounded-lg font-bold capitalize transition cursor-pointer ${
                isMobile ? 'px-2.5 py-1 text-[11px]' : 'px-3.5 py-1.5 text-xs'
              } ${
                filter === tab
                  ? 'bg-[#27328a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-slate-200/80 dark:divide-slate-800">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center py-10 text-center"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {isKh ? 'មិនមានកិច្ចការទេ' : 'No tasks in this view yet.'}
              </p>
              <button
                onClick={onOpenAdd}
                className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-[#27328a] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#1f2870] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                {isKh ? 'បន្ថែមផែនការ' : 'Add Plan'}
              </button>
            </motion.div>
          ) : (
            filteredTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                className={`flex items-start first:pt-1.5 last:pb-0.5 ${
                  isMobile ? 'gap-2.5 py-3' : 'gap-4 py-4.5'
                }`}
              >
                <button
                  onClick={() => onToggleTask(task.id)}
                  aria-label="Toggle task complete"
                  className={`mt-0.5 grid shrink-0 place-items-center rounded-md border-2 transition cursor-pointer ${
                    isMobile ? 'h-5 w-5' : 'h-6 w-6 rounded-lg'
                  } ${
                    task.done
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-400 bg-white hover:border-[#27328a] dark:border-slate-500 dark:bg-slate-900'
                  }`}
                >
                  {task.done && (
                    <Check
                      className={isMobile ? 'h-3 w-3 stroke-[3]' : 'h-4 w-4 stroke-[3]'}
                    />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`font-bold leading-snug ${
                        isMobile ? 'text-[13px]' : 'text-base'
                      } ${
                        task.done
                          ? 'text-slate-400 line-through dark:text-slate-500'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {task.title}
                    </span>
                    {task.pinned && !task.done && (
                      <span
                        className={`rounded-full bg-[#27328a] font-bold text-white ${
                          isMobile ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-0.5 text-xs'
                        }`}
                      >
                        Pinned
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-0.5 font-medium leading-snug text-slate-600 dark:text-slate-300 ${
                      isMobile ? 'text-[11px]' : 'mt-1 text-sm text-slate-700'
                    }`}
                  >
                    {task.quality}
                  </p>

                  <div
                    className={`flex flex-wrap items-center gap-1.5 ${
                      isMobile ? 'mt-2' : 'mt-3 gap-2'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center rounded-full font-bold ${
                        isMobile ? 'px-2 py-0.5 text-[10px]' : 'px-3 py-1 text-xs'
                      } ${priorityBadge(task.priority)}`}
                    >
                      {task.priority}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100 font-bold tabular-nums text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 ${
                        isMobile ? 'px-2 py-0.5 text-[10px]' : 'gap-1.5 px-3 py-1 text-xs'
                      }`}
                    >
                      <Clock
                        className={`text-slate-600 dark:text-slate-300 ${
                          isMobile ? 'h-3 w-3' : 'h-3.5 w-3.5'
                        }`}
                      />
                      {task.duration}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    onClick={() => onPinTask(task.id)}
                    title="Pin to Focus Studio"
                    className={`inline-flex items-center gap-1.5 rounded-lg border font-bold transition cursor-pointer ${
                      isMobile ? 'p-1.5 text-[11px]' : 'rounded-xl px-3 py-2 text-xs'
                    } ${
                      task.pinned
                        ? 'border-[#27328a] bg-[#27328a] text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:border-[#27328a] hover:text-[#27328a] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <Pin className={isMobile ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
                    {!isMobile && (
                      <span className="hidden sm:inline">{task.pinned ? 'Focused' : 'Pin'}</span>
                    )}
                  </button>
                  <button
                    onClick={() => onDeleteTask(task.id)}
                    aria-label="Delete task"
                    className={`rounded-lg border border-slate-300 bg-white text-slate-600 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 cursor-pointer ${
                      isMobile ? 'p-1.5' : 'rounded-xl p-2'
                    }`}
                  >
                    <Trash2 className={isMobile ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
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
