import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BatteryCharging,
  Bell,
  ChevronDown,
  ChevronRight,
  Headphones,
  LayoutDashboard,
  ListChecks,
  Monitor,
  Moon,
  Pause,
  Play,
  Plus,
  Shield,
  Smartphone,
  Sun,
  Wifi,
} from 'lucide-react';
import {
  FOCUS_TRACKS,
  INITIAL_BLOCKED_APPS,
  INITIAL_ENV_CHECKLIST,
  INITIAL_TASKS,
} from './data/initialData';
import { focusAudio } from './utils/focusAudio';
import OverviewScreen from './components/OverviewScreen';
import TasksScreen from './components/TasksScreen';
import ShieldScreen from './components/ShieldScreen';
import StudioScreen from './components/StudioScreen';
import CompleteModal from './components/CompleteModal';
import AddTaskModal from './components/AddTaskModal';

const NAV_ITEMS = [
  { id: 'dashboard', en: 'Dashboard', kh: 'ផ្ទាំងគ្រប់គ្រង', short: 'Home', icon: LayoutDashboard },
  { id: 'tasks', en: 'Study Plan', kh: 'ផែនការសិក្សា', short: 'Plan', icon: ListChecks },
  { id: 'shield', en: 'Distraction Shield', kh: 'ការពារការរំខាន', short: 'Shield', icon: Shield },
  { id: 'studio', en: 'Focus Studio', kh: 'បន្ទប់ផ្ដោតអារម្មណ៍', short: 'Focus', icon: Headphones },
];

const VIEW_HEADERS = {
  dashboard: {
    en: { title: 'Welcome back, Rachhy!', sub: 'Study smart, focus more, achieve more.' },
    kh: { title: 'សូមស្វាគមន៍ត្រឡប់មកវិញ, Rachhy!', sub: 'សិក្សាដោយឆ្លាតវៃ ផ្ដោតអារម្មណ៍កាន់តែច្រើន សម្រេចបានកាន់តែច្រើន។' },
  },
  tasks: {
    en: { title: 'What To Do Well', sub: 'List clear study tasks and define what doing them well looks like.' },
    kh: { title: 'កិច្ចការត្រូវធ្វើឱ្យបានល្អ', sub: 'កត់ត្រាផែនការសិក្សា និងគោលដៅឱ្យបានច្បាស់លាស់' },
  },
  shield: {
    en: { title: 'Avoid Distractions', sub: 'Clear distractions near you and silence apps while studying.' },
    kh: { title: 'ជៀសវាងការរំខានជុំវិញខ្លួន', sub: 'រៀបចំតុសិក្សា និងបិទការជូនដំណឹងរំខាន' },
  },
  studio: {
    en: { title: 'Focus & Music Studio', sub: 'Play focus soundscapes and stay locked into your study timer.' },
    kh: { title: 'ផ្ដោតអារម្មណ៍ និងតន្ត្រីសិក្សា', sub: 'ចាក់តន្ត្រីជំនួយ និងកំណត់ម៉ោងសិក្សា' },
  },
};

function SidebarNavIcon({ id, active }) {
  if (id === 'dashboard') {
    return (
      <LayoutDashboard
        className="h-[19px] w-[19px] shrink-0"
        strokeWidth={active ? 2.1 : 1.75}
      />
    );
  }
  if (id === 'tasks') {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" className="shrink-0">
        <rect x="3.5" y="4.5" width="17" height="6" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
        <rect x="3.5" y="13.5" width="17" height="6" rx="1.8" stroke="currentColor" strokeWidth="1.75" />
        <circle cx="7.2" cy="7.5" r="1.1" fill="currentColor" />
        <circle cx="7.2" cy="16.5" r="1.1" fill="currentColor" />
        <path d="M10.5 7.5H17M10.5 16.5H17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'shield') {
    return (
      <svg viewBox="0 0 24 24" width="19" height="19" fill="none" className="shrink-0">
        <path
          d="M12 3L4.5 6.2V11.8C4.5 16.6 7.7 20.6 12 22C16.3 20.6 19.5 16.6 19.5 11.8V6.2L12 3Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.2L11.2 14.4L15.4 9.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="19" height="19" fill="none" className="shrink-0">
      <path
        d="M4.5 14V12C4.5 7.86 7.86 4.5 12 4.5C16.14 4.5 19.5 7.86 19.5 12V14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="3.5" y="13" width="3.8" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
      <rect x="16.7" y="13" width="3.8" height="6.5" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
    </svg>
  );
}

export default function App() {
  const initialParams = useMemo(() => new URLSearchParams(window.location.search), []);
  const captureMode = initialParams.get('capture') === '1';

  const [view, setView] = useState(() => {
    const v = new URLSearchParams(window.location.search).get('view');
    return ['dashboard', 'tasks', 'shield', 'studio'].includes(v) ? v : 'dashboard';
  });
  const [deviceMode, setDeviceMode] = useState(() => {
    const m = new URLSearchParams(window.location.search).get('mode');
    return m === 'mobile' ? 'mobile' : 'desktop';
  });
  const [darkMode, setDarkMode] = useState(false);
  const [lang, setLang] = useState('en'); // 'en' | 'kh'

  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [envChecklist, setEnvChecklist] = useState(INITIAL_ENV_CHECKLIST);
  const [blockedApps, setBlockedApps] = useState(INITIAL_BLOCKED_APPS);
  const [shieldEnabled, setShieldEnabled] = useState(true);
  const [focusMinutesToday, setFocusMinutesToday] = useState(45);

  const [selectedTrackId, setSelectedTrackId] = useState(FOCUS_TRACKS[0].id);
  const [customTracks, setCustomTracks] = useState([]);
  const [youtubeTracks, setYoutubeTracks] = useState([]);
  const [activeYouTubeId, setActiveYouTubeId] = useState(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [volume, setVolume] = useState(0.55);

  const [timerPresetMins, setTimerPresetMins] = useState(25);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [completeModalData, setCompleteModalData] = useState(null);
  const [isAddPlanOpen, setIsAddPlanOpen] = useState(false);
  const [toast, setToast] = useState('');

  const isKh = lang === 'kh';
  const showToast = (msg) => setToast(msg);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleCompleteSession();
          return timerPresetMins * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timerRunning]);

  useEffect(() => () => focusAudio.stop(), []);

  const allTracks = useMemo(
    () => [...FOCUS_TRACKS, ...customTracks],
    [customTracks]
  );

  const currentTrack = useMemo(
    () => allTracks.find((t) => t.id === selectedTrackId) || FOCUS_TRACKS[0],
    [allTracks, selectedTrackId]
  );

  const pinnedTask = useMemo(
    () => tasks.find((t) => t.pinned && !t.done) || tasks.find((t) => !t.done) || tasks[0],
    [tasks]
  );

  const activeTaskCount = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);
  const blockedCount = useMemo(
    () => blockedApps.filter((a) => a.blocked).length,
    [blockedApps]
  );

  const readinessPct = useMemo(() => {
    const envDone = envChecklist.filter((i) => i.checked).length;
    const envScore = (envDone / envChecklist.length) * 50;
    const shieldScore = shieldEnabled ? 30 : 0;
    const taskScore = tasks.some((t) => !t.done) ? 20 : 10;
    return Math.round(envScore + shieldScore + taskScore);
  }, [envChecklist, shieldEnabled, tasks]);

  const handleAddTask = (newTask) => {
    setTasks((prev) => [
      { id: Date.now(), ...newTask, done: false, pinned: false },
      ...prev,
    ]);
    showToast(`Added "${newTask.title}"`);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const handlePinTask = (id) => {
    setTasks((prev) => prev.map((t) => ({ ...t, pinned: t.id === id })));
    showToast(isKh ? 'បានជ្រើសរើសសម្រាប់ផ្ដោតអារម្មណ៍' : 'Pinned to Focus Studio');
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    showToast(isKh ? 'បានលុបកិច្ចការ' : 'Task removed');
  };

  const handleToggleShield = () => {
    setShieldEnabled((prev) => {
      const next = !prev;
      showToast(next ? 'Distraction Shield active' : 'Distraction Shield paused');
      return next;
    });
  };

  const handleToggleEnvItem = (id) => {
    setEnvChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  const handleToggleAppBlock = (id) => {
    setBlockedApps((prev) =>
      prev.map((app) => (app.id === id ? { ...app, blocked: !app.blocked } : app))
    );
  };

  const handleAddBlockedApp = (name) => {
    setBlockedApps((prev) => [
      ...prev,
      { id: `${Date.now()}`, name, category: 'Custom block', blocked: true },
    ]);
    showToast(`Blocked ${name}`);
  };

  const handleToggleMusic = () => {
    if (isPlayingMusic) {
      focusAudio.pause();
      setIsPlayingMusic(false);
    } else {
      setActiveYouTubeId(null);
      focusAudio.start(currentTrack, volume);
      setIsPlayingMusic(true);
      showToast(`Playing ${currentTrack.name}`);
    }
  };

  const handleSelectTrack = (id, autoPlay = false) => {
    setSelectedTrackId(id);
    const nextTrack = allTracks.find((t) => t.id === id);
    if ((isPlayingMusic || autoPlay) && nextTrack) {
      setActiveYouTubeId(null);
      focusAudio.start(nextTrack, volume);
      setIsPlayingMusic(true);
      if (autoPlay) showToast(`Playing ${nextTrack.name}`);
    }
  };

  const handleUploadFiles = (files) => {
    const added = files.map((file, idx) => {
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      return {
        id: `mp3-${Date.now()}-${idx}`,
        name: cleanName,
        mood: 'Uploaded MP3 • Offline',
        desc: `Local audio file (${(file.size / (1024 * 1024)).toFixed(1)} MB)`,
        type: 'file',
        url: URL.createObjectURL(file),
      };
    });
    setCustomTracks((prev) => [...added, ...prev]);
    const first = added[0];
    if (first) {
      setSelectedTrackId(first.id);
      setActiveYouTubeId(null);
      focusAudio.start(first, volume);
      setIsPlayingMusic(true);
      showToast(`Playing ${first.name}`);
    }
  };

  const handleDeleteCustomTrack = (id) => {
    const target = customTracks.find((t) => t.id === id);
    if (target?.url) {
      URL.revokeObjectURL(target.url);
    }
    setCustomTracks((prev) => prev.filter((t) => t.id !== id));
    if (selectedTrackId === id) {
      focusAudio.stop();
      setIsPlayingMusic(false);
      setSelectedTrackId(FOCUS_TRACKS[0].id);
    }
    showToast('Song removed');
  };

  const handleAddYouTubeTrack = (track) => {
    focusAudio.pause();
    setIsPlayingMusic(false);
    setYoutubeTracks((prev) => {
      const exists = prev.some((t) => t.id === track.id);
      return exists ? prev : [track, ...prev];
    });
    setActiveYouTubeId(track.id);
    showToast(`Loaded "${track.title}"`);
  };

  const handleSelectYouTubeTrack = (id) => {
    focusAudio.pause();
    setIsPlayingMusic(false);
    setActiveYouTubeId(id);
  };

  const handleDeleteYouTubeTrack = (id) => {
    setYoutubeTracks((prev) => prev.filter((t) => t.id !== id));
    if (activeYouTubeId === id) {
      setActiveYouTubeId(null);
    }
  };

  const handleChangeVolume = (v) => {
    setVolume(v);
    focusAudio.setVolume(v);
  };

  const handleSelectPreset = (mins) => {
    setTimerRunning(false);
    setTimerPresetMins(mins);
    setTimerSecondsLeft(mins * 60);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerSecondsLeft(timerPresetMins * 60);
  };

  const handleCompleteSession = () => {
    setTimerRunning(false);
    setTimerSecondsLeft(timerPresetMins * 60);
    setFocusMinutesToday((m) => m + timerPresetMins);
    focusAudio.playSuccessChime();

    if (pinnedTask && !pinnedTask.done) {
      setTasks((prev) =>
        prev.map((t) => (t.id === pinnedTask.id ? { ...t, done: true } : t))
      );
    }

    setCompleteModalData({
      minutesEarned: timerPresetMins,
      blockedCount: shieldEnabled ? blockedCount : 0,
      trackName: currentTrack.name,
      taskTitle: pinnedTask ? pinnedTask.title : 'Study Session',
    });
  };

  const renderActiveScreen = (isMobileLayout) => {
    switch (view) {
      case 'dashboard':
        return (
          <OverviewScreen
            isMobile={isMobileLayout}
            lang={lang}
            readinessPct={readinessPct}
            tasks={tasks}
            pinnedTask={pinnedTask}
            envChecklist={envChecklist}
            blockedCount={blockedCount}
            shieldEnabled={shieldEnabled}
            currentTrack={currentTrack}
            isPlayingMusic={isPlayingMusic}
            focusMinutesToday={focusMinutesToday}
            onNavigate={setView}
            onToggleEnvItem={handleToggleEnvItem}
            onToggleMusic={handleToggleMusic}
            onToggleTask={handleToggleTask}
            onOpenAdd={() => setIsAddPlanOpen(true)}
          />
        );
      case 'tasks':
        return (
          <TasksScreen
            isMobile={isMobileLayout}
            lang={lang}
            tasks={tasks}
            onOpenAdd={() => setIsAddPlanOpen(true)}
            onToggleTask={handleToggleTask}
            onPinTask={handlePinTask}
            onDeleteTask={handleDeleteTask}
          />
        );
      case 'shield':
        return (
          <ShieldScreen
            isMobile={isMobileLayout}
            lang={lang}
            shieldEnabled={shieldEnabled}
            onToggleShield={handleToggleShield}
            envChecklist={envChecklist}
            onToggleEnvItem={handleToggleEnvItem}
            blockedApps={blockedApps}
            onToggleAppBlock={handleToggleAppBlock}
            onAddBlockedApp={handleAddBlockedApp}
          />
        );
      case 'studio':
        return (
          <StudioScreen
            isMobile={isMobileLayout}
            lang={lang}
            pinnedTask={pinnedTask}
            shieldEnabled={shieldEnabled}
            timerPresetMins={timerPresetMins}
            timerSecondsLeft={timerSecondsLeft}
            timerRunning={timerRunning}
            onSelectPreset={handleSelectPreset}
            onToggleTimer={() => setTimerRunning((r) => !r)}
            onResetTimer={handleResetTimer}
            onCompleteSession={handleCompleteSession}
            allTracks={allTracks}
            customTracks={customTracks}
            selectedTrackId={selectedTrackId}
            isPlayingMusic={isPlayingMusic}
            volume={volume}
            onSelectTrack={handleSelectTrack}
            onToggleMusic={handleToggleMusic}
            onChangeVolume={handleChangeVolume}
            onUploadFiles={handleUploadFiles}
            onDeleteCustomTrack={handleDeleteCustomTrack}
            youtubeTracks={youtubeTracks}
            activeYouTubeId={activeYouTubeId}
            onAddYouTubeTrack={handleAddYouTubeTrack}
            onSelectYouTubeTrack={handleSelectYouTubeTrack}
            onDeleteYouTubeTrack={handleDeleteYouTubeTrack}
          />
        );
      default:
        return null;
    }
  };

  const DeviceSwitcher = () => (
    <div className="fn-device-toggle" role="group" aria-label="View mode">
      <button
        onClick={() => setDeviceMode('desktop')}
        className={`fn-device-btn ${deviceMode === 'desktop' ? 'active' : ''}`}
      >
        <Monitor className="h-3.5 w-3.5" />
        <span>Desktop</span>
      </button>
      <button
        onClick={() => setDeviceMode('mobile')}
        className={`fn-device-btn ${deviceMode === 'mobile' ? 'active' : ''}`}
      >
        <Smartphone className="h-3.5 w-3.5" />
        <span>Mobile</span>
      </button>
    </div>
  );

  const headerCopy = VIEW_HEADERS[view][lang];

  return (
    <div className="min-h-screen text-[#141b4b] transition-colors duration-200 dark:text-slate-100">
      {deviceMode === 'desktop' ? (
        /* ==================== FOCUSNEST DESKTOP SHELL ==================== */
        <div className="fn-shell">
          {/* Deep Royal-Indigo Khmer Medallion Sidebar (350px) */}
          <aside className="fn-sidebar">
            {/* Angkor Wat Architectural Emblem + FocusNest Brand */}
            <div className="fn-brand-block">
              <div className="fn-brand-temple-wrap">
                <img
                  src="/assets/angkor-logo.png"
                  alt="FocusNest Angkor Wat Emblem"
                  className="fn-brand-temple-img"
                />
              </div>
              <div className="fn-brand-name">
                <span className="text-white">Focus</span>
                <span className="text-[#7798ff]">Nest</span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="fn-nav" aria-label="Primary Navigation">
              {NAV_ITEMS.map((item) => {
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    className={`fn-nav-item ${active ? 'active' : ''}`}
                  >
                    <SidebarNavIcon id={item.id} active={active} />
                    <span className="flex-1 truncate">{isKh ? item.kh : item.en}</span>
                    {active && <ChevronRight className="h-4 w-4 shrink-0 opacity-85" />}
                    {!active && item.id === 'tasks' && activeTaskCount > 0 && (
                      <span className="fn-nav-badge tabular-nums">{activeTaskCount}</span>
                    )}
                    {!active && item.id === 'shield' && (
                      <span
                        className={`fn-nav-dot ${shieldEnabled ? '' : 'off'}`}
                        title={shieldEnabled ? 'Active' : 'Paused'}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Raised Chibi Mascot + Edge-to-Edge Glowing Curved Hill */}
            <div className="fn-mascot hidden lg:flex">
              <div className="fn-mascot-art">
                <img
                  src="/assets/chibi-student.jpg"
                  alt="Studying character"
                  className="fn-mascot-img"
                />
              </div>
              <div className="fn-mascot-hill">
                <div className="fn-mascot-title">
                  {isKh ? 'បន្តខិតខំទៀត!' : 'Keep Going!'}
                </div>
                <div className="fn-mascot-sub">
                  {isKh ? 'អ្នកកំពុងធ្វើបានល្អណាស់ ' : "You're doing great "}
                  <span className="text-[11px]">💙</span>
                </div>
              </div>
            </div>

            {/* Elevated Translucent Lo-Fi Audio Card */}
            <div className="fn-mini-player hidden lg:block">
              <div className="flex items-center justify-between gap-2.5">
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-bold text-white">
                    {currentTrack.name}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#96a9ee]">
                    {isPlayingMusic
                      ? isKh
                        ? 'កំពុងចាក់...'
                        : 'Playing...'
                      : isKh
                      ? 'បានផ្អាក'
                      : 'Paused'}
                  </div>
                </div>
                <button
                  onClick={handleToggleMusic}
                  aria-label="Play or pause focus music"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[#162169] shadow-md transition hover:scale-105 cursor-pointer"
                >
                  {isPlayingMusic ? (
                    <Pause className="h-3.5 w-3.5 fill-current" />
                  ) : (
                    <Play className="h-3.5 w-3.5 translate-x-[0.5px] fill-current" />
                  )}
                </button>
              </div>
              <div
                className={`fn-mini-waveform ${isPlayingMusic ? 'playing' : ''}`}
                aria-hidden="true"
              >
                {Array.from({ length: 24 }).map((_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>
          </aside>

          {/* Right Column: Angkor Wat Pastel Sky Canvas */}
          <main className="fn-main-canvas">
            <div className="fn-hero-backdrop" aria-hidden="true" />
            <div className="fn-bottom-wave" aria-hidden="true" />

            {/* Floating Glassy Header Bar */}
            <header className="relative z-10 flex flex-wrap items-start justify-between gap-4 pt-3 pb-2">
              <div className="pt-1.5">
                <h1 className="flex items-center gap-2 text-[30px] font-extrabold tracking-[-0.025em] text-[#131b4d] drop-shadow-[0_2px_14px_rgba(255,255,255,0.72)] dark:text-white dark:drop-shadow-none">
                  <span>{headerCopy.title}</span>
                  {view === 'dashboard' && (
                    <span className="fn-wave-emoji text-[26px]" aria-hidden="true">
                      👋
                    </span>
                  )}
                </h1>
                <p className="mt-1 text-[14px] font-medium text-[#323e78] drop-shadow-[0_1px_10px_rgba(255,255,255,0.7)] dark:text-indigo-200 dark:drop-shadow-none">
                  {headerCopy.sub}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {view === 'tasks' && (
                  <button
                    onClick={() => setIsAddPlanOpen(true)}
                    className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-gradient-to-r from-[#2445b9] to-[#3458da] px-4 text-xs font-bold text-white shadow-md transition hover:brightness-110 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {isKh ? 'បន្ថែមផែនការ' : 'Add Plan'}
                  </button>
                )}

                <DeviceSwitcher />

                {/* EN / KH Switcher Pill */}
                <button
                  onClick={() => setLang((l) => (l === 'en' ? 'kh' : 'en'))}
                  className="fn-pill-control"
                  title="Switch English / Khmer"
                >
                  <span>{lang === 'en' ? 'EN' : 'ខ្មែរ'}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-75" />
                </button>

                {/* Notification Bell */}
                <button
                  onClick={() =>
                    showToast(
                      isKh
                        ? 'អ្នកមានការរំលឹកសិក្សា ១៖ រំលឹកមេរៀនស្នូល'
                        : `Reminder: ${pinnedTask ? pinnedTask.title : 'Start a focus session'}`
                    )
                  }
                  aria-label="Notifications"
                  className="fn-circle-control"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-[5px] right-[6px] h-[7px] w-[7px] rounded-full border-[1.5px] border-white bg-red-500" />
                </button>

                {/* Dark Mode Button */}
                <button
                  onClick={() => setDarkMode((d) => !d)}
                  aria-label="Toggle theme"
                  className="fn-circle-control"
                  title="Toggle Light / Dark Theme"
                >
                  {darkMode ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </button>

                {/* User Avatar */}
                <button
                  onClick={() =>
                    showToast(
                      isKh
                        ? 'គណនី Rachhy • ថ្ងៃសិក្សាជាប់គ្នា ៥ ថ្ងៃ'
                        : 'Signed in as Rachhy • 5-day study streak'
                    )
                  }
                  className="grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-white/90 bg-gradient-to-br from-[#1a2464] to-[#0e1544] text-[13px] font-bold text-white shadow-md cursor-pointer"
                  title="Rachhy"
                >
                  R
                </button>
              </div>
            </header>

            {/* Active Screen Content */}
            <div className="relative z-10 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={view}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="h-full"
                >
                  {renderActiveScreen(false)}
                </motion.div>
              </AnimatePresence>
            </div>
          </main>
        </div>
      ) : (
        /* ==================== MOBILE APP PREVIEW ==================== */
        <div
          className={`flex min-h-screen flex-col items-center justify-start ${
            captureMode
              ? 'bg-white p-4'
              : 'bg-gradient-to-br from-[#0a1044] via-[#152068] to-[#1e2c82] px-4 py-6'
          }`}
        >
          {!captureMode && (
            <div className="mb-5 flex items-center gap-2.5">
              <DeviceSwitcher />
              <button
                onClick={() => setLang((l) => (l === 'en' ? 'kh' : 'en'))}
                className="fn-pill-control"
              >
                <span>{lang === 'en' ? 'EN' : 'ខ្មែរ'}</span>
                <ChevronDown className="h-3.5 w-3.5 opacity-75" />
              </button>
              <button
                onClick={() => setDarkMode((d) => !d)}
                aria-label="Toggle theme"
                className="fn-circle-control"
              >
                {darkMode ? (
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          )}

          {/* Phone Frame */}
          <motion.div
            initial={captureMode ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative flex h-[790px] w-full max-w-[398px] flex-col overflow-hidden rounded-[46px] border-[8px] border-[#0c134a] bg-[#dbe3ff] shadow-2xl shadow-slate-950/50 dark:border-slate-800 dark:bg-slate-950"
          >
            {/* Airy Frosted Glass iOS Status Bar + Mobile Header */}
            <div className="relative z-20 shrink-0 border-b border-indigo-200/60 bg-white/85 text-[#131b4d] backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/85 dark:text-white">
              {/* Status Bar */}
              <div className="flex items-center justify-between px-6 pt-3 pb-1.5">
                <span className="text-[12px] font-bold tracking-tight">9:41</span>
                <div className="h-[22px] w-[96px] rounded-full bg-slate-950 ring-1 ring-black/10 dark:bg-black dark:ring-white/10" />
                <div className="flex items-center gap-1.5 opacity-90">
                  <Wifi className="h-3.5 w-3.5" />
                  <BatteryCharging className="h-4 w-4" />
                </div>
              </div>

              {/* Clean iOS Navigation Row */}
              <div className="flex items-center justify-between gap-2.5 px-4 pt-1.5 pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  {view === 'dashboard' && (
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#121a59] to-[#2940b5] p-1.5 shadow-sm shadow-indigo-900/25">
                      <img
                        src="/assets/angkor-logo.png"
                        alt="FocusNest"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-[17px] font-extrabold leading-tight tracking-tight text-[#131b4d] dark:text-white">
                      {view === 'dashboard' ? (
                        <>
                          Focus<span className="text-[#2b49c9] dark:text-[#8cb0ff]">Nest</span>
                        </>
                      ) : (
                        headerCopy.title
                      )}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      {view === 'dashboard'
                        ? isKh
                          ? 'សួស្ដី Rachhy • រួចរាល់សិក្សា'
                          : 'Hi Rachhy • Ready to focus'
                        : view === 'tasks'
                        ? isKh
                          ? `កិច្ចការសកម្ម ${activeTaskCount}`
                          : `${activeTaskCount} active tasks`
                        : view === 'shield'
                        ? shieldEnabled
                          ? isKh
                            ? `បិទកម្មវិធី ${blockedCount}`
                            : `${blockedCount} apps shielded`
                          : isKh
                          ? 'ការពារបានបិទ'
                          : 'Shield paused'
                        : isPlayingMusic
                        ? currentTrack.name
                        : isKh
                        ? 'ម៉ោងផ្ដោតអារម្មណ៍ និងតន្ត្រី'
                        : 'Timer & soundscapes'}
                    </div>
                  </div>
                </div>

                {/* Right Action Cluster */}
                <div className="flex shrink-0 items-center gap-1.5">
                  {view === 'tasks' ? (
                    <button
                      onClick={() => setIsAddPlanOpen(true)}
                      className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#2445b9] to-[#3458da] px-3.5 py-1.5 text-[11px] font-bold text-white shadow-sm shadow-indigo-900/20 transition hover:brightness-110 active:scale-95 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
                      {isKh ? 'បន្ថែម' : 'Add Plan'}
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleToggleMusic}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold transition active:scale-95 cursor-pointer ${
                          isPlayingMusic
                            ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm shadow-emerald-500/25'
                            : 'border-indigo-200/80 bg-indigo-50/90 text-[#1e2d7d] hover:bg-indigo-100/80 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        {isPlayingMusic ? (
                          <Pause className="h-3 w-3 fill-current" />
                        ) : (
                          <Play className="h-3 w-3 translate-x-[0.5px] fill-current" />
                        )}
                        <span>
                          {isPlayingMusic
                            ? isKh
                              ? 'កំពុងចាក់'
                              : 'Playing'
                            : isKh
                            ? 'តន្ត្រី'
                            : 'Sound'}
                        </span>
                      </button>

                      <button
                        onClick={() =>
                          showToast(
                            isKh
                              ? 'អ្នកមានការរំលឹកសិក្សា ១'
                              : `Next focus: ${pinnedTask ? pinnedTask.title : 'Study session'}`
                          )
                        }
                        aria-label="Notifications"
                        className="relative grid h-8 w-8 place-items-center rounded-full border border-indigo-200/80 bg-white text-[#1e2d7d] shadow-2xs transition hover:bg-indigo-50 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 ring-1 ring-white dark:ring-slate-800" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Scrollable Mobile Content */}
            <div className="mobile-viewport flex-1 overflow-y-auto bg-gradient-to-b from-[#d8e1ff] via-[#e9eeff] to-[#dce4ff] px-4 py-4 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`mobile-${view}`}
                  initial={captureMode ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                >
                  {renderActiveScreen(true)}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Tab Bar */}
            <nav className="grid shrink-0 grid-cols-4 border-t border-indigo-200/70 bg-white/95 px-2 pt-2 pb-5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setView(item.id)}
                    className={`flex flex-col items-center gap-1 py-1 text-[10px] font-bold transition cursor-pointer ${
                      active
                        ? 'text-[#2848be] dark:text-indigo-400'
                        : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{item.short}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile Bottom Sheet for Add Plan */}
            <AddTaskModal
              open={isAddPlanOpen}
              isMobile={true}
              onClose={() => setIsAddPlanOpen(false)}
              onAddTask={handleAddTask}
            />
          </motion.div>
        </div>
      )}

      {/* Desktop Modal for Add Plan */}
      {deviceMode === 'desktop' && (
        <AddTaskModal
          open={isAddPlanOpen}
          isMobile={false}
          onClose={() => setIsAddPlanOpen(false)}
          onAddTask={handleAddTask}
        />
      )}

      {/* Session Complete Modal */}
      <CompleteModal
        open={Boolean(completeModalData)}
        minutesEarned={completeModalData?.minutesEarned || 25}
        blockedCount={completeModalData?.blockedCount || 0}
        trackName={completeModalData?.trackName || currentTrack.name}
        taskTitle={completeModalData?.taskTitle || 'Study Goal'}
        onClose={() => {
          setCompleteModalData(null);
          setView('tasks');
        }}
      />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed right-5 bottom-5 z-50 rounded-xl bg-[#131b4d] px-4 py-2.5 text-xs font-semibold text-white shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
