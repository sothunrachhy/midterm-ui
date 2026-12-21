import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  CloudRain,
  Coffee,
  Link2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  Trees,
  Upload,
  Volume2,
  VolumeX,
  Youtube,
} from 'lucide-react';
import { FOCUS_TRACKS } from '../data/initialData';

const BAR_HEIGHTS = [10, 22, 14, 26, 18, 24, 12, 22, 28, 16, 24, 14, 24, 18, 20, 12];

const TRACK_META = {
  lofi: { short: 'Rain', icon: CloudRain },
  cafe: { short: 'Café', icon: Coffee },
  deep: { short: 'Space', icon: Sparkles },
  forest: { short: 'Forest', icon: Trees },
};

const POMODORO_PRESETS = [
  { id: 'focus', mins: 25, label: '25m', en: 'Focus', kh: 'ផ្ដោត' },
  { id: 'short', mins: 5, label: '5m', en: 'Break', kh: 'សម្រាក' },
  { id: 'long', mins: 15, label: '15m', en: 'Long', kh: 'សម្រាកវែង' },
];

function extractYouTubeId(input) {
  if (!input) return null;
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').slice(0, 11);
      return id.length === 11 ? id : null;
    }
    const v = url.searchParams.get('v');
    if (v && v.length === 11) return v;
    const match = url.pathname.match(/\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (match) return match[2];
  } catch {
    const fallback = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (fallback) return fallback[1];
  }
  return null;
}

export default function StudioScreen({
  isMobile,
  isLandscape = false,
  isPhoneLandscape = false,
  lang,
  pinnedTask,
  shieldEnabled,
  timerMode = 'focus',
  pomodoroCount = 1,
  timerPresetMins,
  timerSecondsLeft,
  timerRunning,
  onSelectPreset,
  onToggleTimer,
  onResetTimer,
  onCompleteSession,
  allTracks,
  customTracks,
  selectedTrackId,
  isPlayingMusic,
  volume,
  onSelectTrack,
  onToggleMusic,
  onChangeVolume,
  onUploadFiles,
  onDeleteCustomTrack,
  youtubeTracks,
  activeYouTubeId,
  onAddYouTubeTrack,
  onSelectYouTubeTrack,
  onDeleteYouTubeTrack,
}) {
  const isKh = lang === 'kh';
  const [musicTab, setMusicTab] = useState('ambient'); // 'ambient' | 'mp3' | 'youtube'
  const [ytInput, setYtInput] = useState('');
  const [ytTitle, setYtTitle] = useState('');
  const [ytError, setYtError] = useState('');
  const fileInputRef = useRef(null);

  const currentTrack =
    allTracks.find((t) => t.id === selectedTrackId) || FOCUS_TRACKS[0];

  const totalSecs = timerPresetMins * 60;
  const progress = totalSecs > 0 ? 1 - timerSecondsLeft / totalSecs : 0;
  const mins = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
  const secs = String(timerSecondsLeft % 60).padStart(2, '0');

  const ringRadius = 96;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - Math.max(0.02, progress));

  const ringStops =
    timerMode === 'focus'
      ? ['#7dd3fc', '#ffffff', '#fde68a']
      : timerMode === 'short'
        ? ['#34d399', '#ffffff', '#7dd3fc']
        : ['#7dd3fc', '#ffffff', '#c4b5fd'];
  const haloClass =
    timerMode === 'focus'
      ? 'from-sky-400/45 via-cyan-200/35 to-amber-200/40'
      : timerMode === 'short'
        ? 'from-emerald-400/45 via-cyan-200/35 to-sky-300/35'
        : 'from-sky-400/45 via-indigo-200/35 to-purple-300/35';

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onUploadFiles(files);
      setMusicTab('mp3');
    }
    e.target.value = '';
  };

  const handleYouTubeSubmit = (e) => {
    e.preventDefault();
    const videoId = extractYouTubeId(ytInput);
    if (!videoId) {
      setYtError(isKh ? 'តំណ YouTube មិនត្រឹមត្រូវ' : 'Invalid YouTube link');
      return;
    }
    setYtError('');
    onAddYouTubeTrack({
      id: videoId,
      title: ytTitle.trim() || `YouTube (${videoId})`,
    });
    setYtInput('');
    setYtTitle('');
  };

  return (
    <div
      className={`grid flex-1 items-center ${
        isMobile
          ? isLandscape
            ? 'min-h-full grid-cols-[0.95fr_1.05fr] gap-4 pt-0 pb-1'
            : 'min-h-full grid-cols-1 content-center gap-3 pt-0.5 pb-1 md:gap-6'
          : 'min-h-[calc(100vh-130px)] grid-cols-1 gap-8 lg:grid-cols-[1.08fr_0.92fr]'
      }`}
    >
      {/* ==================== LEFT / TOP: FLOATING CRYSTAL TIMER ORB ==================== */}
      <div className="flex flex-col items-center justify-center">
        {/* Floating Preset Glass Capsule + Shield Dot */}
        <div className="flex items-center gap-2.5">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              shieldEnabled
                ? 'bg-emerald-400 shadow-[0_0_10px_#34d399]'
                : 'bg-white/40'
            }`}
            title={shieldEnabled ? 'Shield ON' : 'Shield Off'}
          />

          <div className="inline-flex rounded-full border-[1.25px] border-white/70 bg-slate-900/24 p-1 shadow-[0_8px_22px_rgba(12,32,74,0.2),inset_0_1px_1px_rgba(255,255,255,0.65)] backdrop-blur-xl">
            {POMODORO_PRESETS.map((p) => {
              const active = timerMode === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => onSelectPreset(p.mins, p.id)}
                  className={`rounded-full px-3.5 py-1 text-xs font-extrabold tabular-nums transition cursor-pointer ${
                    active
                      ? 'bg-white/95 text-[#103875] shadow-sm'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hero Floating Crystal Liquid Glass Timer Orb */}
        <div
          className={`relative flex items-center justify-center ${
            isPhoneLandscape ? 'my-1.5' : isMobile ? 'my-3' : 'my-8'
          }`}
        >
          {/* Subtle Ambient Breathing Halo */}
          <motion.div
            animate={
              timerRunning
                ? { scale: [1, 1.08, 1], opacity: [0.48, 0.74, 0.48] }
                : { scale: 1, opacity: 0.38 }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className={`pointer-events-none absolute rounded-full bg-gradient-to-tr blur-2xl ${haloClass} ${
              isPhoneLandscape ? 'h-36 w-36' : isMobile ? 'h-48 w-48' : 'h-72 w-72'
            }`}
          />

          {/* Outer Concentric Frosted Glass Orb */}
          <div
            className={`relative grid place-items-center rounded-full border-[1.75px] border-white/75 bg-gradient-to-br from-white/30 via-sky-200/16 to-slate-900/24 shadow-[0_24px_60px_rgba(10,28,72,0.28),inset_0_2px_4px_rgba(255,255,255,0.75)] backdrop-blur-xl ${
              isPhoneLandscape
                ? 'h-[148px] w-[148px]'
                : isMobile
                  ? 'h-[168px] w-[168px] min-[390px]:h-[188px] min-[390px]:w-[188px] md:h-[256px] md:w-[256px]'
                  : 'h-[276px] w-[276px]'
            }`}
          >
            <svg className="h-[92%] w-[92%] -rotate-90" viewBox="0 0 216 216">
              <defs>
                <linearGradient id="fnTimerCrystal" x1="0" y1="0" x2="216" y2="216" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={ringStops[0]} />
                  <stop offset="52%" stopColor={ringStops[1]} />
                  <stop offset="100%" stopColor={ringStops[2]} />
                </linearGradient>
              </defs>
              <circle
                cx="108"
                cy="108"
                r={ringRadius}
                fill="none"
                stroke="rgba(255,255,255,0.24)"
                strokeWidth="6"
              />
              <motion.circle
                cx="108"
                cy="108"
                r={ringRadius}
                fill="none"
                stroke="url(#fnTimerCrystal)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                animate={{ strokeDashoffset: ringOffset }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              {/* Countdown Digits */}
              <span
                className={`font-extrabold leading-none tracking-tight tabular-nums text-white drop-shadow-[0_3px_14px_rgba(10,28,72,0.5)] ${
                  isPhoneLandscape
                    ? 'text-[30px]'
                    : isMobile
                      ? 'text-[36px] min-[390px]:text-[40px] md:text-[54px]'
                      : 'text-[58px]'
                }`}
              >
                {mins}:{secs}
              </span>

              {(timerMode !== 'focus' || pinnedTask) && (
                <span className="mt-2 max-w-[144px] truncate rounded-full border border-white/40 bg-slate-900/24 px-2.5 py-0.5 text-[11px] font-bold text-white/95 backdrop-blur-md">
                  {timerMode === 'focus'
                    ? pinnedTask.title
                    : timerMode === 'short'
                      ? isKh ? 'សម្រាក' : 'Break'
                      : isKh ? 'សម្រាកវែង' : 'Long Break'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Floating Circular Glass Transport Controls (↺  ▶  ✓) */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={onResetTimer}
            aria-label="Reset timer"
            title="Reset"
            className="grid h-12 w-12 place-items-center rounded-full border-[1.25px] border-white/75 bg-slate-900/24 text-white shadow-[0_10px_24px_rgba(10,28,72,0.2),inset_0_1.5px_2px_rgba(255,255,255,0.65)] backdrop-blur-xl transition hover:scale-105 hover:bg-slate-900/36 active:scale-95 cursor-pointer"
          >
            <RotateCcw className="h-4.5 w-4.5" />
          </button>

          <div className="lg-fab-halo">
            <button
              onClick={onToggleTimer}
              aria-label={timerRunning ? 'Pause' : 'Start Focus'}
              title={timerRunning ? 'Pause' : 'Start'}
              className="lg-fab-blue grid h-14 w-14 place-items-center text-white transition hover:scale-105 active:scale-95 cursor-pointer"
            >
              {timerRunning ? (
                <Pause className="h-6 w-6 fill-current drop-shadow-xs" />
              ) : (
                <Play className="h-6 w-6 translate-x-[1.5px] fill-current drop-shadow-xs" />
              )}
            </button>
          </div>

          <button
            onClick={onCompleteSession}
            aria-label="Complete session"
            title="Done"
            className="grid h-12 w-12 place-items-center rounded-full border-[1.25px] border-emerald-200/80 bg-emerald-500/35 text-white shadow-[0_10px_24px_rgba(16,185,129,0.28),inset_0_1.5px_2px_rgba(255,255,255,0.7)] backdrop-blur-xl transition hover:scale-105 hover:bg-emerald-500/50 active:scale-95 cursor-pointer"
          >
            <Check className="h-5 w-5 stroke-[2.6]" />
          </button>
        </div>
      </div>

      {/* ==================== RIGHT / BOTTOM: FROSTED GLASS SOUND DECK ==================== */}
      <div
        className={`rounded-[26px] border-[1.5px] border-white/65 bg-gradient-to-br from-[#102e62]/46 via-[#1a407a]/38 to-[#253668]/46 text-white shadow-[0_18px_42px_rgba(10,28,72,0.26),inset_0_1.5px_1.5px_rgba(255,255,255,0.68)] backdrop-blur-2xl ${
          isMobile ? 'p-3.5' : 'p-6'
        }`}
      >
        {/* Compact Header: Source Pills + Live Play Orb */}
        <div className={`flex items-center justify-between gap-2 ${isMobile ? 'mb-3' : 'mb-4'}`}>
          <div className="inline-flex rounded-full border border-white/50 bg-white/14 p-0.5 backdrop-blur-md">
            {[
              { id: 'ambient', label: isKh ? 'ធម្មជាតិ' : 'Ambient', icon: Music },
              { id: 'mp3', label: 'MP3', icon: Upload },
              { id: 'youtube', label: 'YT', icon: Youtube },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = musicTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setMusicTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-white/95 text-[#103875] shadow-xs'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {musicTab !== 'youtube' && (
            <button
              onClick={onToggleMusic}
              aria-label={isPlayingMusic ? 'Pause sound' : 'Play sound'}
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/80 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer ${
                isPlayingMusic
                  ? 'bg-emerald-400 text-slate-950'
                  : 'bg-white/95 text-[#1d4ed8]'
              }`}
            >
              {isPlayingMusic ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
              )}
            </button>
          )}
        </div>

        {musicTab !== 'youtube' ? (
          <>
            {/* Compact Translucent Live Equalizer Bar (Desktop) */}
            {!isMobile && (
              <div className="mb-3.5 flex items-center justify-between gap-3 rounded-2xl border border-white/35 bg-slate-950/24 px-4 py-3">
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-extrabold text-white">
                    {currentTrack.name}
                  </div>
                </div>
                <div className="flex h-7 w-28 shrink-0 items-end justify-between gap-1">
                  {BAR_HEIGHTS.map((h, i) => (
                    <motion.span
                      key={i}
                      className="flex-1 rounded-full bg-gradient-to-t from-sky-400 to-white"
                      animate={
                        isPlayingMusic
                          ? { height: [4, h, Math.max(6, h * 0.4), h * 0.85, 4] }
                          : { height: Math.max(4, Math.round(h * 0.35)) }
                      }
                      transition={
                        isPlayingMusic
                          ? { duration: 1.1 + (i % 4) * 0.2, repeat: Infinity, ease: 'easeInOut' }
                          : { duration: 0.25 }
                      }
                    />
                  ))}
                </div>
              </div>
            )}

            {musicTab === 'ambient' ? (
              /* 2x2 Frosted Glass Soundscape Chips */
              <div className="grid grid-cols-2 gap-2">
                {FOCUS_TRACKS.map((track) => {
                  const selected = track.id === selectedTrackId;
                  const meta = TRACK_META[track.id] || { short: track.name, icon: Music };
                  const Icon = meta.icon;
                  return (
                    <button
                      key={track.id}
                      onClick={() => onSelectTrack(track.id)}
                      className={`flex items-center gap-2.5 rounded-2xl border text-left transition cursor-pointer ${
                        isMobile ? 'px-3 py-2' : 'px-3.5 py-3'
                      } ${
                        selected
                          ? 'border-white/85 bg-gradient-to-r from-[#2563eb]/75 to-[#38bdf8]/65 text-white shadow-md'
                          : 'border-white/35 bg-white/12 text-white/90 hover:bg-white/22'
                      }`}
                    >
                      <span
                        className={`grid shrink-0 place-items-center rounded-full ${
                          isMobile ? 'h-7 w-7' : 'h-8 w-8'
                        } ${
                          selected ? 'bg-white/25 text-white' : 'bg-white/15 text-sky-100'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="truncate text-[12.5px] font-bold">
                        {isMobile ? meta.short : track.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : (
              /* My MP3 Upload & Playlist */
              <div className="space-y-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*,.mp3,.m4a,.wav,.ogg"
                  multiple
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-white/60 bg-white/12 px-4 py-3 text-xs font-bold text-white transition hover:bg-white/22 cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  <span>{isKh ? 'បញ្ចូល MP3' : 'Upload MP3'}</span>
                </button>

                {customTracks.length > 0 && (
                  <div className="divide-y divide-white/15">
                    {customTracks.map((track) => {
                      const selected = track.id === selectedTrackId;
                      return (
                        <div key={track.id} className="flex items-center justify-between gap-2 py-2">
                          <button
                            onClick={() => onSelectTrack(track.id, true)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                          >
                            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/20 text-white">
                              {selected && isPlayingMusic ? (
                                <Pause className="h-3.5 w-3.5" />
                              ) : (
                                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                              )}
                            </span>
                            <span className="truncate text-xs font-bold text-white">{track.name}</span>
                          </button>
                          <button
                            onClick={() => onDeleteCustomTrack(track.id)}
                            aria-label="Remove song"
                            className="rounded-full p-1.5 text-white/70 hover:bg-white/15 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Minimal Frosted Volume Slider */}
            <div className={`flex items-center gap-3 border-t border-white/20 ${isMobile ? 'mt-3 pt-2.5' : 'mt-4 pt-3.5'}`}>
              {volume === 0 ? (
                <VolumeX className="h-4 w-4 text-white/60" />
              ) : (
                <Volume2 className="h-4 w-4 text-sky-200" />
              )}
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round(volume * 100)}
                onChange={(e) => onChangeVolume(Number(e.target.value) / 100)}
                aria-label="Music volume"
                className="flex-1"
              />
              <span className="w-8 text-right text-xs font-bold tabular-nums text-white/90">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </>
        ) : (
          /* ==================== TAB 3: YOUTUBE LINK PLAYER ==================== */
          <div className="space-y-3">
            <form onSubmit={handleYouTubeSubmit} className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Link2 className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-white/65" />
                  <input
                    type="text"
                    value={ytInput}
                    onChange={(e) => {
                      setYtInput(e.target.value);
                      setYtError('');
                    }}
                    placeholder="YouTube URL..."
                    className="w-full rounded-full border border-white/45 bg-white/15 py-2 pr-3 pl-8 text-xs font-semibold text-white outline-none placeholder:text-white/60 focus:border-white focus:bg-white/22"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-red-500 px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-red-600 cursor-pointer"
                >
                  <Youtube className="h-3.5 w-3.5" />
                  <span>{isKh ? 'ចាក់' : 'Load'}</span>
                </button>
              </div>
              {ytError && <p className="text-[11px] font-bold text-rose-200">{ytError}</p>}
            </form>

            {activeYouTubeId ? (
              <div className="overflow-hidden rounded-2xl border border-white/40 bg-black shadow-md">
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${activeYouTubeId}?autoplay=1&rel=0`}
                  title="FocusNest YouTube"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/40 bg-white/10 py-6 text-center">
                <Youtube className="mx-auto h-6 w-6 text-red-400" />
                <div className="mt-1.5 text-xs font-bold text-white/90">YouTube</div>
              </div>
            )}

            {youtubeTracks.length > 0 && (
              <div className="divide-y divide-white/15 border-t border-white/15 pt-2">
                {youtubeTracks.map((yt) => {
                  const active = yt.id === activeYouTubeId;
                  return (
                    <div key={yt.id} className="flex items-center justify-between gap-2 py-1.5">
                      <button
                        onClick={() => onSelectYouTubeTrack(yt.id)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
                      >
                        <Youtube className={`h-4 w-4 shrink-0 ${active ? 'text-red-400' : 'text-white/65'}`} />
                        <span className="truncate text-xs font-bold text-white">{yt.title}</span>
                      </button>
                      <button
                        onClick={() => onDeleteYouTubeTrack(yt.id)}
                        aria-label="Remove YouTube"
                        className="rounded-full p-1 text-white/65 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
