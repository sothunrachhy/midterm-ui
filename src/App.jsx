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
import FocusNestLogo from './components/FocusNestLogo';
import ThemeDrawer, { FOCUSNEST_THEMES } from './components/ThemeDrawer';

const NAV_ITEMS = [
  { id: 'dashboard', en: 'Home', kh: 'ផ្ដើម', short: 'Home', icon: LayoutDashboard },
  { id: 'tasks', en: 'Plan', kh: 'ផែនការ', short: 'Plan', icon: ListChecks },
  { id: 'shield', en: 'Shield', kh: 'ការពារ', short: 'Shield', icon: Shield },
  { id: 'studio', en: 'Focus', kh: 'ផ្ដោត', short: 'Focus', icon: Headphones },
];

const VIEW_HEADERS = {
  dashboard: {
    en: { title: 'Hi, Rachhy', sub: '' },
    kh: { title: 'សួស្ដី Rachhy', sub: '' },
  },
  tasks: {
    en: { title: 'Plan', sub: '' },
    kh: { title: 'ផែនការ', sub: '' },
  },
  shield: {
    en: { title: 'Shield', sub: '' },
    kh: { title: 'ការពារ', sub: '' },
  },
  studio: {
    en: { title: 'Focus', sub: '' },
    kh: { title: 'ផ្ដោត', sub: '' },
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
  const embedMode = initialParams.get('embed') === '1';

  const [view, setView] = useState(() => {
    const v = new URLSearchParams(window.location.search).get('view');
    return ['dashboard', 'tasks', 'shield', 'studio'].includes(v) ? v : 'dashboard';
  });
  const [deviceMode, setDeviceMode] = useState(() => {
    const m = new URLSearchParams(window.location.search).get('mode');
    return m === 'mobile' || initialParams.get('embed') === '1' ? 'mobile' : 'desktop';
  });
  const [darkMode, setDarkMode] = useState(() => initialParams.get('dark') === '1');
  const [lang, setLang] = useState(() => (initialParams.get('lang') === 'kh' ? 'kh' : 'en')); // 'en' | 'kh'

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

  const [timerMode, setTimerMode] = useState('focus'); // 'focus' (25m) | 'short' (5m) | 'long' (15m)
  const [pomodoroCount, setPomodoroCount] = useState(1);
  const [timerPresetMins, setTimerPresetMins] = useState(25);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState(25 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const [completeModalData, setCompleteModalData] = useState(null);
  const [isAddPlanOpen, setIsAddPlanOpen] = useState(
    () => initialParams.get('add') === '1'
  );
  const [isThemeDrawerOpen, setIsThemeDrawerOpen] = useState(
    () => initialParams.get('themes') === '1'
  );
  const [activeThemeId, setActiveThemeId] = useState(() => {
    const qTheme = initialParams.get('theme');
    if (qTheme && FOCUSNEST_THEMES.some((t) => t.id === qTheme)) return qTheme;
    try {
      return localStorage.getItem('fn_theme_id') || 'sunset-owl';
    } catch {
      return 'sunset-owl';
    }
  });
  const [downloadedThemeIds, setDownloadedThemeIds] = useState(['sunset-owl']);
  const [customThemeUrl, setCustomThemeUrl] = useState(null);
  const [toast, setToast] = useState('');
  const [viewport, setViewport] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  }));

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const isLandscape = embedMode && viewport.w > viewport.h;
  const isPhoneLandscape = isLandscape && viewport.h <= 560;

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
    if (!embedMode) return;
    const onMsg = (e) => {
      const data = e.data;
      if (!data || data.type !== 'fn-sim') return;
      if (data.view && ['dashboard', 'tasks', 'shield', 'studio'].includes(data.view)) {
        setView(data.view);
      }
      if (typeof data.lang === 'string' && ['en', 'kh'].includes(data.lang)) {
        setLang(data.lang);
      }
      if (typeof data.darkMode === 'boolean') {
        setDarkMode(data.darkMode);
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [embedMode]);

  useEffect(() => {
    if (!embedMode || window.parent === window) return;
    window.parent.postMessage({ type: 'fn-sim-state', view, lang, darkMode }, '*');
  }, [embedMode, view, lang, darkMode]);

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
    () => tasks.find((t) => t.pinned) || tasks.find((t) => !t.done) || tasks[0],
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

  const activeTheme = useMemo(
    () => FOCUSNEST_THEMES.find((t) => t.id === activeThemeId) || FOCUSNEST_THEMES[0],
    [activeThemeId]
  );

  const activeMobileBgUrl =
    activeThemeId === 'custom' && customThemeUrl ? customThemeUrl : activeTheme.mobileBg;
  const activeDesktopBgUrl =
    activeThemeId === 'custom' && customThemeUrl ? customThemeUrl : activeTheme.desktopBg;

  const broadcastSync = (patch) => {
    if (typeof BroadcastChannel === 'undefined') return;
    const bc = new BroadcastChannel('focusnest-sync');
    bc.postMessage({ type: 'state-patch', patch });
    bc.close();
  };

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === 'fn_theme_id' && e.newValue) {
        setActiveThemeId(e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);

    let bc = null;
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel('focusnest-sync');
      bc.onmessage = (e) => {
        const msg = e.data;
        if (!msg || msg.type !== 'state-patch' || !msg.patch) return;
        const p = msg.patch;
        if (p.customThemeUrl) setCustomThemeUrl(p.customThemeUrl);
        if (p.activeThemeId) {
          setActiveThemeId(p.activeThemeId);
          setDownloadedThemeIds((prev) =>
            prev.includes(p.activeThemeId) ? prev : [...prev, p.activeThemeId]
          );
        }
        if (p.tasks) setTasks(p.tasks);
        if (p.envChecklist) setEnvChecklist(p.envChecklist);
        if (p.blockedApps) setBlockedApps(p.blockedApps);
        if (typeof p.shieldEnabled === 'boolean') setShieldEnabled(p.shieldEnabled);
        if (typeof p.focusMinutesToday === 'number') setFocusMinutesToday(p.focusMinutesToday);
        if (p.timerMode) setTimerMode(p.timerMode);
        if (typeof p.timerPresetMins === 'number') setTimerPresetMins(p.timerPresetMins);
        if (typeof p.timerSecondsLeft === 'number') setTimerSecondsLeft(p.timerSecondsLeft);
        if (typeof p.timerRunning === 'boolean') setTimerRunning(p.timerRunning);
        if (typeof p.pomodoroCount === 'number') setPomodoroCount(p.pomodoroCount);
      };
    }

    return () => {
      window.removeEventListener('storage', onStorage);
      if (bc) bc.close();
    };
  }, []);

  const handleSelectTheme = (theme) => {
    if (!downloadedThemeIds.includes(theme.id)) {
      setDownloadedThemeIds((prev) => [...prev, theme.id]);
    }
    setActiveThemeId(theme.id);
    try {
      localStorage.setItem('fn_theme_id', theme.id);
    } catch {}
    broadcastSync({ activeThemeId: theme.id });
    showToast(isKh ? `ផ្ទៃ៖ ${theme.name}` : `Theme: ${theme.name}`);
  };

  const handleUploadCustomTheme = (url) => {
    setCustomThemeUrl(url);
    setActiveThemeId('custom');
    broadcastSync({ activeThemeId: 'custom', customThemeUrl: url });
    showToast(isKh ? 'បានដាក់រូបភាពផ្ទាល់ខ្លួន' : 'Custom wallpaper applied');
  };

  const handleAddTask = (newTask) => {
    setTasks((prev) => {
      const next = [{ id: Date.now(), ...newTask, done: false, pinned: false }, ...prev];
      broadcastSync({ tasks: next });
      return next;
    });
    showToast(`Added "${newTask.title}"`);
  };

  const handleToggleTask = (id) => {
    setTasks((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      broadcastSync({ tasks: next });
      return next;
    });
  };

  const handlePinTask = (id) => {
    const target = tasks.find((t) => t.id === id);
    const parsedMins = parseInt(String(target?.duration || '25'), 10);
    const nextMins = Number.isNaN(parsedMins) || parsedMins <= 0 ? 25 : parsedMins;

    const nextTasks = tasks.map((t) => ({ ...t, pinned: t.id === id }));
    setTasks(nextTasks);
    setTimerRunning(false);
    setTimerMode('focus');
    setTimerPresetMins(nextMins);
    setTimerSecondsLeft(nextMins * 60);

    broadcastSync({
      tasks: nextTasks,
      timerRunning: false,
      timerMode: 'focus',
      timerPresetMins: nextMins,
      timerSecondsLeft: nextMins * 60,
    });

    showToast(
      isKh
        ? `បានភ្ជាប់ "${target?.title || 'Task'}" (${nextMins}m)`
        : `Pinned "${target?.title || 'Task'}" · ${nextMins}m`
    );
  };

  const handleDeleteTask = (id) => {
    setTasks((prev) => {
      const next = prev.filter((t) => t.id !== id);
      broadcastSync({ tasks: next });
      return next;
    });
    showToast(isKh ? 'បានលុបកិច្ចការ' : 'Task removed');
  };

  const handleToggleShield = () => {
    setShieldEnabled((prev) => {
      const next = !prev;
      broadcastSync({ shieldEnabled: next });
      showToast(next ? 'Distraction Shield active' : 'Distraction Shield paused');
      return next;
    });
  };

  const handleToggleEnvItem = (id) => {
    setEnvChecklist((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      );
      broadcastSync({ envChecklist: next });
      return next;
    });
  };

  const handleToggleAppBlock = (id) => {
    setBlockedApps((prev) => {
      const next = prev.map((app) =>
        app.id === id ? { ...app, blocked: !app.blocked } : app
      );
      broadcastSync({ blockedApps: next });
      return next;
    });
  };

  const handleAddBlockedApp = (name) => {
    setBlockedApps((prev) => {
      const next = [
        ...prev,
        { id: `${Date.now()}`, name, category: 'Custom block', blocked: true },
      ];
      broadcastSync({ blockedApps: next });
      return next;
    });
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

  const handleSelectPreset = (mins, mode = 'focus') => {
    setTimerRunning(false);
    setTimerMode(mode);
    setTimerPresetMins(mins);
    setTimerSecondsLeft(mins * 60);
  };

  const handleResetTimer = () => {
    setTimerRunning(false);
    setTimerSecondsLeft(timerPresetMins * 60);
  };

  const handleCompleteSession = () => {
    setTimerRunning(false);
    focusAudio.playSuccessChime();

    if (timerMode !== 'focus') {
      setTimerMode('focus');
      setTimerPresetMins(25);
      setTimerSecondsLeft(25 * 60);
      showToast(isKh ? 'សម្រាករួចរាល់ — ផ្ដោត 25m' : 'Break done — Focus 25m');
      return;
    }

    const nextCount = pomodoroCount + 1;
    const nextFocusMins = focusMinutesToday + timerPresetMins;
    setPomodoroCount(nextCount);
    setFocusMinutesToday(nextFocusMins);

    const nextTasks =
      pinnedTask && !pinnedTask.done
        ? tasks.map((t) => (t.id === pinnedTask.id ? { ...t, done: true } : t))
        : tasks;
    if (pinnedTask && !pinnedTask.done) {
      setTasks(nextTasks);
    }

    const nextIsLong = nextCount % 4 === 0;
    const nextMode = nextIsLong ? 'long' : 'short';
    const nextMins = nextIsLong ? 15 : 5;
    setTimerMode(nextMode);
    setTimerPresetMins(nextMins);
    setTimerSecondsLeft(nextMins * 60);

    broadcastSync({
      tasks: nextTasks,
      pomodoroCount: nextCount,
      focusMinutesToday: nextFocusMins,
      timerRunning: false,
      timerMode: nextMode,
      timerPresetMins: nextMins,
      timerSecondsLeft: nextMins * 60,
    });

    setCompleteModalData({
      minutesEarned: timerPresetMins,
      blockedCount: shieldEnabled ? blockedCount : 0,
      trackName: currentTrack.name,
      taskTitle: pinnedTask ? pinnedTask.title : 'Pomodoro',
    });
  };

  const renderActiveScreen = (isMobileLayout) => {
    switch (view) {
      case 'dashboard':
        return (
          <OverviewScreen
            isMobile={isMobileLayout}
            isLandscape={isLandscape}
            isPhoneLandscape={isPhoneLandscape}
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
            isLandscape={isLandscape}
            isPhoneLandscape={isPhoneLandscape}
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
            isLandscape={isLandscape}
            isPhoneLandscape={isPhoneLandscape}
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
            isLandscape={isLandscape}
            isPhoneLandscape={isPhoneLandscape}
            lang={lang}
            pinnedTask={pinnedTask}
            shieldEnabled={shieldEnabled}
            timerMode={timerMode}
            pomodoroCount={pomodoroCount}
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
        title="Desktop"
        aria-label="Desktop view"
        className={`fn-device-btn ${deviceMode === 'desktop' ? 'active' : ''}`}
      >
        <Monitor className="h-3.5 w-3.5" />
      </button>
      <button
        onClick={() => setDeviceMode('mobile')}
        title="Mobile"
        aria-label="Mobile view"
        className={`fn-device-btn ${deviceMode === 'mobile' ? 'active' : ''}`}
      >
        <Smartphone className="h-3.5 w-3.5" />
      </button>
    </div>
  );

  const headerCopy = VIEW_HEADERS[view][lang];

  return (
    <div className="min-h-screen text-[#0f2554] transition-colors duration-200 dark:text-slate-100">
      {deviceMode === 'desktop' ? (
        /* ==================== FOCUSNEST LIQUID GLASS DESKTOP SHELL ==================== */
        <div
          className="fn-shell"
          style={{
            backgroundImage: darkMode
              ? `linear-gradient(180deg, rgba(8, 17, 46, 0.84) 0%, rgba(16, 26, 68, 0.88) 55%, rgba(24, 20, 56, 0.92) 100%), url('${activeDesktopBgUrl}')`
              : `url('${activeDesktopBgUrl}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center',
            backgroundRepeat: 'no-repeat',
            backgroundAttachment: 'fixed',
          }}
        >
          {/* Translucent Sky-Glass Left Sidebar */}
          <aside className="fn-sidebar">
            {/* Custom FocusNest Owl-in-Nest Liquid Glass Logo + Wordmark (Click to Personalize) */}
            <button
              type="button"
              onClick={() => setIsThemeDrawerOpen(true)}
              title="Personalize FocusNest theme"
              className="fn-brand-block gap-3 text-left transition hover:opacity-95 active:scale-[0.98] cursor-pointer"
            >
              <FocusNestLogo size={38} />
              <div className="fn-brand-name">
                <span className="text-white">Focus</span>
                <span className="text-[#7dd3fc]">Nest</span>
              </div>
            </button>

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
                    {active && <ChevronRight className="h-4 w-4 shrink-0 opacity-90" />}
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

            {/* Living 3D FocusNest Owl Companion + Fused Lo-Fi Liquid Glass Card */}
            <div className="fn-owl-dock-card hidden lg:flex">
              <div
                className="fn-owl-dock-bg"
                style={{ backgroundImage: `url('${activeMobileBgUrl}')` }}
                aria-hidden="true"
              />
              <div className="fn-owl-dock-scrim" aria-hidden="true" />

              {/* Top Floating Glass Badges */}
              <div className="relative z-10 flex items-center justify-between p-3">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/55 bg-slate-900/25 px-2.5 py-1 text-[11px] font-extrabold text-[#fde68a] shadow-sm backdrop-blur-md">
                  🔥 5d
                </span>
                <button
                  onClick={() => setView('studio')}
                  title="Open Focus Studio"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/55 bg-slate-900/25 px-2.5 py-1 text-[11px] font-bold tabular-nums text-white shadow-sm backdrop-blur-md transition hover:bg-slate-900/40 cursor-pointer"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isPlayingMusic ? 'bg-emerald-400 shadow-[0_0_6px_#34d399]' : 'bg-sky-300'
                    }`}
                  />
                  {focusMinutesToday}m
                </button>
              </div>

              {/* Fused Frosted Glass Audio Strip */}
              <div className="fn-owl-audio-strip">
                <div className="flex items-center justify-between gap-2.5">
                  <div className="min-w-0 truncate text-[13px] font-extrabold text-white drop-shadow-xs">
                    {currentTrack.name}
                  </div>
                  <button
                    onClick={handleToggleMusic}
                    aria-label="Play or pause focus music"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/85 bg-white/95 text-[#1d4ed8] shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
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
            </div>
          </aside>

          {/* Right Column: Dreamy Sky & Sunset Clouds Liquid Glass Canvas */}
          <main className="fn-main-canvas">
            <div className="fn-hero-backdrop" aria-hidden="true" />
            <div className="fn-bottom-wave" aria-hidden="true" />

            {/* Floating Liquid Glass Header Bar */}
            <header className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2 pb-1">
              <h1 className="flex items-center gap-2 text-[28px] font-extrabold tracking-[-0.025em] text-white drop-shadow-[0_2px_14px_rgba(12,35,84,0.42)]">
                <span>{headerCopy.title}</span>
                {view === 'dashboard' && (
                  <span className="fn-wave-emoji text-[24px]" aria-hidden="true">
                    👋
                  </span>
                )}
              </h1>

              <div className="flex flex-wrap items-center gap-2">
                {view === 'tasks' && (
                  <button
                    onClick={() => setIsAddPlanOpen(true)}
                    aria-label="Add Plan"
                    title="Add Plan"
                    className="grid h-[36px] w-[36px] place-items-center rounded-full border border-white/75 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] text-white shadow-lg shadow-blue-700/25 transition hover:brightness-110 cursor-pointer"
                  >
                    <Plus className="h-4 w-4 stroke-[2.5]" />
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

                {/* Frosted Liquid Glass Monogram Avatar */}
                <button
                  onClick={() =>
                    showToast(
                      isKh
                        ? 'គណនី Rachhy • ថ្ងៃសិក្សាជាប់គ្នា ៥ ថ្ងៃ'
                        : 'Signed in as Rachhy • 5-day study streak'
                    )
                  }
                  className="grid h-[36px] w-[36px] place-items-center rounded-full border-[1.5px] border-white/85 bg-gradient-to-br from-[#1d4ed8]/90 to-[#0ea5e9]/90 text-[13px] font-extrabold text-white shadow-lg shadow-blue-950/25 backdrop-blur-md transition hover:scale-105 cursor-pointer"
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
                  initial={captureMode ? false : { opacity: 0, y: 6 }}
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
        /* ==================== LIQUID GLASS MOBILE APP PREVIEW ==================== */
        <div
          className={
            embedMode
              ? 'h-screen w-screen overflow-hidden'
              : `flex min-h-screen flex-col items-center justify-start ${
                  captureMode
                    ? 'bg-white p-4'
                    : 'bg-gradient-to-br from-[#0e326d] via-[#1c62b8] to-[#eab8b0] px-4 py-6'
                }`
          }
        >
          {!captureMode && !embedMode && (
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

          {/* Phone Frame — Living 3D FocusNest Owl Sanctuary */}
          <motion.div
            initial={captureMode || embedMode ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className={
              embedMode
                ? 'lg-sky-frame relative flex h-full w-full flex-col overflow-hidden'
                : 'lg-sky-frame relative flex h-[790px] w-full max-w-[398px] flex-col overflow-hidden rounded-[46px] border-[8px] border-[#0c134a] shadow-2xl shadow-slate-950/50 dark:border-slate-800'
            }
          >
            {/* Gently Floating Living 3D Owl & Cloud-Nest Backdrop */}
            <div
              className="lg-living-bg"
              style={{ backgroundImage: `url('${activeMobileBgUrl}')` }}
              aria-hidden="true"
            />
            {/* Subtle top atmospheric scrim for crisp white text */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 z-0 h-32 bg-gradient-to-b from-[#0b397a]/36 via-[#145ba8]/10 to-transparent"
              aria-hidden="true"
            />

            {/* Transparent Over-Sanctuary iOS Status Bar + Original FocusNest Header */}
            <div className="relative z-20 shrink-0 text-white">
              {/* iOS Status Bar (hidden in embedMode since simulator provides per-device status bar) */}
              {embedMode ? (
                <div className={isPhoneLandscape ? 'h-[24px] shrink-0' : 'h-[46px] shrink-0'} aria-hidden="true" />
              ) : (
                <div className="flex items-center justify-between px-6 pt-3 pb-1.5">
                  <span className="text-[12.5px] font-bold tracking-tight drop-shadow-xs">9:41</span>
                  <div className="h-[22px] w-[96px] rounded-full bg-black/92 ring-1 ring-white/15" />
                  <div className="flex items-center gap-1.5 drop-shadow-xs">
                    <Wifi className="h-3.5 w-3.5" />
                    <BatteryCharging className="h-4 w-4" />
                  </div>
                </div>
              )}

              {/* Ultra-Minimal Liquid Glass Mobile Header + FocusNest Logo */}
              <div
                className={`flex items-center justify-between gap-2.5 ${
                  isPhoneLandscape ? 'pr-4 pl-11 pt-0.5 pb-1' : 'px-4 pt-2 pb-2'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setIsThemeDrawerOpen(true)}
                  title="Personalize FocusNest theme"
                  className="flex min-w-0 items-center gap-2 transition hover:opacity-95 active:scale-95 cursor-pointer"
                >
                  <FocusNestLogo size={isPhoneLandscape ? 28 : 34} />
                  <span
                    className={`truncate font-extrabold leading-tight tracking-tight text-white drop-shadow-[0_1px_8px_rgba(10,28,64,0.38)] ${
                      isPhoneLandscape ? 'text-[16px]' : 'text-[19px]'
                    }`}
                  >
                    {view === 'dashboard' ? (
                      <>
                        Focus<span className="text-[#bae6fd]">Nest</span>
                      </>
                    ) : (
                      headerCopy.title
                    )}
                  </span>
                </button>

                {/* Icon-Only Liquid Glass Controls */}
                <div className="flex shrink-0 items-center gap-2">
                  {view === 'tasks' ? (
                    <button
                      onClick={() => setIsAddPlanOpen(true)}
                      aria-label="Add Plan"
                      className={`grid place-items-center rounded-full border border-white/70 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] text-white shadow-md transition hover:brightness-110 active:scale-95 cursor-pointer ${
                        isPhoneLandscape ? 'h-8 w-8' : 'h-9 w-9'
                      }`}
                    >
                      <Plus className="h-4 w-4 stroke-[2.6]" />
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={handleToggleMusic}
                        aria-label="Toggle Sound"
                        className={`grid place-items-center rounded-full border shadow-sm backdrop-blur-md transition active:scale-95 cursor-pointer ${
                          isPhoneLandscape ? 'h-8 w-8' : 'h-9 w-9'
                        } ${
                          isPlayingMusic
                            ? 'border-emerald-300/80 bg-emerald-500/85 text-white'
                            : 'border-white/55 bg-white/22 text-white hover:bg-white/32'
                        }`}
                      >
                        {isPlayingMusic ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Headphones className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <button
                        onClick={() =>
                          showToast(pinnedTask ? pinnedTask.title : 'Focus')
                        }
                        aria-label="Notifications"
                        className={`relative grid place-items-center rounded-full border border-white/55 bg-white/22 text-white shadow-sm backdrop-blur-md transition hover:bg-white/32 active:scale-95 cursor-pointer ${
                          isPhoneLandscape ? 'h-8 w-8' : 'h-9 w-9'
                        }`}
                      >
                        <Bell className="h-3.5 w-3.5" />
                        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-rose-400 ring-1 ring-white" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Adaptive Body: Vertical Side Dock in Phone Landscape, Bottom Dock in Portrait / Tablet */}
            {isPhoneLandscape ? (
              <div className="relative z-10 flex min-h-0 flex-1 items-stretch overflow-hidden pr-3 pb-3 pl-10">
                {/* Sleek Vertical Floating Liquid Glass Rail */}
                <div className="flex shrink-0 items-center pr-3">
                  <nav
                    aria-label="Mobile Navigation"
                    className="lg-dock flex flex-col items-center gap-2 rounded-[28px] px-2 py-2.5"
                  >
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = view === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setView(item.id)}
                          aria-label={item.short}
                          title={item.short}
                          className={`lg-dock-orb relative grid h-[44px] w-[44px] place-items-center text-white cursor-pointer ${
                            active ? 'active scale-[1.04]' : ''
                          }`}
                        >
                          <Icon className="h-[19px] w-[19px] drop-shadow-[0_1px_5px_rgba(14,42,88,0.3)]" strokeWidth={1.9} />
                          {item.id === 'shield' && shieldEnabled && (
                            <span className="pointer-events-none absolute top-0.5 right-1 text-[6.5px] font-extrabold uppercase text-white/95">
                              ON
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                </div>

                {/* Landscape Main Stage */}
                <div className="mobile-viewport flex min-h-0 flex-1 flex-col overflow-y-auto px-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`mobile-land-${view}`}
                      initial={captureMode ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.14 }}
                      className="mx-auto flex min-h-full w-full max-w-[780px] flex-1 flex-col"
                    >
                      {renderActiveScreen(true)}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <>
                {/* Mobile Content Viewport */}
                <div className="mobile-viewport relative z-10 flex flex-1 flex-col overflow-y-auto px-3.5 pt-1 pb-3 sm:px-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`mobile-${view}`}
                      initial={captureMode ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className={`mx-auto flex min-h-full w-full flex-1 flex-col ${
                        isLandscape ? 'max-w-[920px]' : 'max-w-[640px]'
                      }`}
                    >
                      {renderActiveScreen(true)}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Floating Liquid Glass 4-Orb Bottom Dock */}
                <div className={`relative z-20 shrink-0 px-3.5 pt-1 ${embedMode ? 'pb-5' : 'pb-2.5'}`}>
                  <nav
                    aria-label="Mobile Navigation"
                    className="lg-dock mx-auto grid w-full max-w-[400px] grid-cols-4 place-items-center gap-2 px-3 py-2 sm:py-2.5"
                  >
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = view === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => setView(item.id)}
                          aria-label={item.short}
                          title={item.short}
                          className={`lg-dock-orb relative grid h-[52px] w-[52px] min-[390px]:h-[58px] min-[390px]:w-[58px] place-items-center text-white cursor-pointer ${
                            active ? 'active scale-[1.04]' : ''
                          }`}
                        >
                          <Icon className="h-[22px] w-[22px] min-[390px]:h-[24px] min-[390px]:w-[24px] drop-shadow-[0_1px_5px_rgba(14,42,88,0.3)]" strokeWidth={1.85} />
                          {item.id === 'shield' && shieldEnabled && (
                            <span className="pointer-events-none absolute top-1 right-1.5 text-[7px] font-extrabold tracking-wider uppercase text-white/95 drop-shadow-xs">
                              ON
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </nav>
                  {!embedMode && (
                    <div className="mx-auto mt-2 h-1 w-28 rounded-full bg-[#0f2c5c]/30 dark:bg-white/60" />
                  )}
                </div>
              </>
            )}

            {/* Mobile Bottom Sheet for Add Plan */}
            <AddTaskModal
              open={isAddPlanOpen}
              isMobile={true}
              onClose={() => setIsAddPlanOpen(false)}
              onAddTask={handleAddTask}
            />

            {/* Mobile Left Slide-Over Wallpaper Personalizer Drawer */}
            <ThemeDrawer
              open={isThemeDrawerOpen}
              isMobile={true}
              isPhoneLandscape={isPhoneLandscape}
              embedMode={embedMode}
              lang={lang}
              activeThemeId={activeThemeId}
              customThemeUrl={customThemeUrl}
              downloadedIds={downloadedThemeIds}
              onSelectTheme={handleSelectTheme}
              onUploadCustomTheme={handleUploadCustomTheme}
              onClose={() => setIsThemeDrawerOpen(false)}
            />
          </motion.div>
        </div>
      )}

      {/* Desktop Modal for Add Plan */}
      {deviceMode === 'desktop' && (
        <>
          <AddTaskModal
            open={isAddPlanOpen}
            isMobile={false}
            onClose={() => setIsAddPlanOpen(false)}
            onAddTask={handleAddTask}
          />
          <ThemeDrawer
            open={isThemeDrawerOpen}
            isMobile={false}
            lang={lang}
            activeThemeId={activeThemeId}
            customThemeUrl={customThemeUrl}
            downloadedIds={downloadedThemeIds}
            onSelectTheme={handleSelectTheme}
            onUploadCustomTheme={handleUploadCustomTheme}
            onClose={() => setIsThemeDrawerOpen(false)}
          />
        </>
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
