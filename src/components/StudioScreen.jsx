import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Link2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Trash2,
  Upload,
  Volume2,
  VolumeX,
  Youtube,
} from 'lucide-react';
import { FOCUS_TRACKS } from '../data/initialData';

const BAR_HEIGHTS = [16, 30, 22, 38, 26, 34, 14, 32, 40, 24, 34, 20, 36, 28, 30, 18, 26, 34, 22, 16];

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
  lang,
  pinnedTask,
  shieldEnabled,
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

  const ringRadius = 94;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progress);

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
      setYtError(
        isKh
          ? 'សូមបញ្ចូលតំណភ្ជាប់ YouTube ឱ្យបានត្រឹមត្រូវ'
          : 'Please paste a valid YouTube link (youtube.com or youtu.be)'
      );
      return;
    }
    setYtError('');
    onAddYouTubeTrack({
      id: videoId,
      title: ytTitle.trim() || `YouTube Track (${videoId})`,
    });
    setYtInput('');
    setYtTitle('');
  };

  return (
    <div
      className={`grid items-start gap-5 ${
        isMobile ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-[1.1fr_1fr]'
      }`}
    >
      {/* Left: Focus Timer */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span
              className={`h-2 w-2 rounded-full ${
                shieldEnabled ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-600'
              }`}
            />
            {shieldEnabled
              ? isKh
                ? 'ការពារការរំខានបើក'
                : 'Shield Active'
              : isKh
              ? 'ការពារបានបិទ'
              : 'Shield Off'}
          </div>

          <div className="inline-flex rounded-xl border border-slate-200 bg-slate-50 p-0.5 dark:border-slate-800 dark:bg-slate-800/70">
            {[
              { mins: 25, label: '25m' },
              { mins: 45, label: '45m' },
              { mins: 5, label: isKh ? 'សម្រាក' : 'Break' },
            ].map((p) => (
              <button
                key={p.mins}
                onClick={() => onSelectPreset(p.mins)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition cursor-pointer ${
                  timerPresetMins === p.mins
                    ? 'bg-[#27328a] text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Circular Timer */}
        <div className="my-7 flex flex-col items-center justify-center">
          <div className="relative h-56 w-56">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 212 212">
              <circle
                cx="106"
                cy="106"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                className="text-slate-100 dark:text-slate-800"
              />
              <motion.circle
                cx="106"
                cy="106"
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                animate={{ strokeDashoffset: ringOffset }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="text-[#27328a] dark:text-indigo-400"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-5xl font-extrabold tracking-tight tabular-nums text-slate-900 dark:text-white">
                {mins}:{secs}
              </span>
              <span className="mt-2 max-w-[155px] truncate text-xs font-semibold text-slate-500 dark:text-slate-400">
                {pinnedTask ? pinnedTask.title : 'Deep Focus'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2.5">
          <button
            onClick={onResetTimer}
            aria-label="Reset timer"
            className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>

          <button
            onClick={onToggleTimer}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#27328a] px-7 text-sm font-bold text-white transition hover:bg-[#1f2870] active:scale-[0.98] cursor-pointer"
          >
            {timerRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {timerRunning ? (isKh ? 'ផ្អាក' : 'Pause') : isKh ? 'ចាប់ផ្ដើម' : 'Start Focus'}
          </button>

          <button
            onClick={onCompleteSession}
            aria-label="Complete session"
            title="Mark session complete"
            className="grid h-11 w-11 place-items-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-400 cursor-pointer"
          >
            <Check className="h-4.5 w-4.5" />
          </button>
        </div>

        {pinnedTask && (
          <div className="mt-6 border-t border-slate-100 pt-4 text-center dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              {isKh ? 'គោលដៅ៖ ' : 'Doing it well: '}
              {pinnedTask.quality}
            </span>
          </div>
        )}
      </div>

      {/* Right: Upgraded Focus Music Player (Ambient + My MP3 + YouTube) */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.04)] dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {isKh ? 'តន្ត្រីជំនួយការផ្ដោតអារម្មណ៍' : 'Focus Music Player'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isKh
                ? 'សំឡេងធម្មជាតិ, MP3 ផ្ទាល់ខ្លួន ឬ YouTube'
                : 'Built-in ambient, your MP3 songs, or YouTube'}
            </p>
          </div>

          {musicTab !== 'youtube' && (
            <button
              onClick={onToggleMusic}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition cursor-pointer ${
                isPlayingMusic
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-[#27328a] hover:bg-[#1f2870]'
              }`}
            >
              {isPlayingMusic ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlayingMusic ? (isKh ? 'ផ្អាក' : 'Pause') : isKh ? 'ចាក់' : 'Play'}
            </button>
          )}
        </div>

        {/* Source Switcher Tabs */}
        <div className="mb-4 grid grid-cols-3 gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
          {[
            { id: 'ambient', label: isKh ? 'ធម្មជាតិ' : 'Ambient', icon: Music },
            { id: 'mp3', label: isKh ? 'MP3 ខ្ញុំ' : 'My MP3', icon: Upload },
            { id: 'youtube', label: 'YouTube', icon: Youtube },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = musicTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setMusicTab(tab.id)}
                className={`inline-flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#27328a] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ==================== TAB 1 & 2: VISUALIZER + AMBIENT / MP3 ==================== */}
        {musicTab !== 'youtube' ? (
          <>
            {/* Navy Visualizer */}
            <div className="rounded-2xl bg-[#13173a] p-5 text-white">
              <div className="mb-4 flex h-11 items-end justify-between gap-1">
                {BAR_HEIGHTS.map((h, i) => (
                  <motion.span
                    key={i}
                    className="flex-1 rounded-full bg-indigo-400/90"
                    animate={
                      isPlayingMusic
                        ? { height: [6, h, Math.max(8, h * 0.4), h * 0.9, 6] }
                        : { height: 5 }
                    }
                    transition={
                      isPlayingMusic
                        ? {
                            duration: 1.2 + (i % 4) * 0.25,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }
                        : { duration: 0.25 }
                    }
                  />
                ))}
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold">{currentTrack.name}</div>
                  <div className="mt-0.5 truncate text-xs text-slate-300">
                    {currentTrack.desc}
                  </div>
                </div>
                {currentTrack.type === 'file' && (
                  <span className="shrink-0 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold">
                    MP3
                  </span>
                )}
              </div>
            </div>

            {musicTab === 'ambient' ? (
              <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
                {FOCUS_TRACKS.map((track) => {
                  const selected = track.id === selectedTrackId;
                  return (
                    <button
                      key={track.id}
                      onClick={() => onSelectTrack(track.id)}
                      className="flex w-full items-center justify-between gap-3 py-3 text-left transition hover:opacity-80 cursor-pointer"
                    >
                      <div>
                        <div
                          className={`text-sm font-semibold ${
                            selected
                              ? 'text-[#27328a] dark:text-indigo-400'
                              : 'text-slate-800 dark:text-slate-200'
                          }`}
                        >
                          {track.name}
                        </div>
                        <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {track.mood}
                        </div>
                      </div>
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition ${
                          selected ? 'bg-[#27328a] dark:bg-indigo-400' : 'bg-transparent'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            ) : (
              /* My MP3 Upload & Playlist */
              <div className="mt-4 space-y-3">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/60 px-4 py-3 text-xs font-bold text-[#27328a] transition hover:border-[#27328a] hover:bg-indigo-50 dark:border-indigo-500/40 dark:bg-indigo-500/10 dark:text-indigo-300 cursor-pointer"
                >
                  <Upload className="h-4 w-4" />
                  {isKh
                    ? 'ជ្រើសរើសបទចម្រៀង MP3 ពីកុំព្យូទ័រ (ឧ. VannDa - Do You?)'
                    : 'Upload MP3 / Audio from Computer (e.g., VannDa - Do You?)'}
                </button>

                {customTracks.length === 0 ? (
                  <p className="py-5 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isKh
                      ? 'មិនទាន់មានបទចម្រៀងទេ។ ចុចខាងលើដើម្បីបញ្ចូល MP3 របស់អ្នក!'
                      : 'No uploaded songs yet. Pick any MP3/M4A file from your laptop to play offline!'}
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {customTracks.map((track) => {
                      const selected = track.id === selectedTrackId;
                      return (
                        <div
                          key={track.id}
                          className="flex items-center justify-between gap-2 py-2.5"
                        >
                          <button
                            onClick={() => onSelectTrack(track.id, true)}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left cursor-pointer"
                          >
                            <span
                              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                                selected
                                  ? 'bg-[#27328a] text-white'
                                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                              }`}
                            >
                              {selected && isPlayingMusic ? (
                                <Pause className="h-3.5 w-3.5" />
                              ) : (
                                <Play className="h-3.5 w-3.5 translate-x-[0.5px]" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <div
                                className={`truncate text-sm font-bold ${
                                  selected
                                    ? 'text-[#27328a] dark:text-indigo-400'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {track.name}
                              </div>
                              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                {track.mood}
                              </div>
                            </div>
                          </button>
                          <button
                            onClick={() => onDeleteCustomTrack(track.id)}
                            aria-label="Remove uploaded song"
                            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-slate-800 cursor-pointer"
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

            {/* Volume Control */}
            <div className="mt-3 flex items-center gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              {volume === 0 ? (
                <VolumeX className="h-4 w-4 text-slate-400" />
              ) : (
                <Volume2 className="h-4 w-4 text-[#27328a] dark:text-indigo-400" />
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
              <span className="w-8 text-right text-xs font-bold tabular-nums text-slate-600 dark:text-slate-300">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </>
        ) : (
          /* ==================== TAB 3: YOUTUBE LINK PLAYER ==================== */
          <div className="space-y-4">
            <form onSubmit={handleYouTubeSubmit} className="space-y-2.5">
              <div className="relative">
                <Link2 className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={ytInput}
                  onChange={(e) => {
                    setYtInput(e.target.value);
                    setYtError('');
                  }}
                  placeholder="Paste YouTube URL (e.g., VannDa - Do You?)"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-3 pl-9 text-xs font-medium text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#27328a] focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={ytTitle}
                  onChange={(e) => setYtTitle(e.target.value)}
                  placeholder={isKh ? 'ឈ្មោះបទចម្រៀង (ស្រេចចិត្ត)' : 'Song label (e.g., VannDa - Do You?)'}
                  className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#27328a] focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-red-700 cursor-pointer"
                >
                  <Youtube className="h-4 w-4" />
                  {isKh ? 'ចាក់' : 'Load'}
                </button>
              </div>
              {ytError && <p className="text-xs font-semibold text-rose-600">{ytError}</p>}
            </form>

            {/* Embedded YouTube Player */}
            {activeYouTubeId ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-md dark:border-slate-700">
                <iframe
                  className="aspect-video w-full"
                  src={`https://www.youtube.com/embed/${activeYouTubeId}?autoplay=1&rel=0`}
                  title="FocusNest YouTube Music Player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-4 py-8 text-center dark:border-slate-700 dark:bg-slate-800/40">
                <Youtube className="mx-auto h-7 w-7 text-red-500" />
                <div className="mt-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                  {isKh
                    ? 'បិទភ្ជាប់តំណភ្ជាប់ YouTube ដើម្បីចាក់បទដែលអ្នកចូលចិត្ត'
                    : 'Paste any official YouTube link to play here'}
                </div>
                <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {isKh
                    ? 'ឧទាហរណ៍៖ វីដេអូផ្លូវការរបស់ VannDa នៅលើ YouTube'
                    : 'Example: copy a VannDa song link from YouTube and click Load'}
                </p>
              </div>
            )}

            {/* Saved YouTube Tracks List */}
            {youtubeTracks.length > 0 && (
              <div className="divide-y divide-slate-100 border-t border-slate-100 pt-2 dark:divide-slate-800 dark:border-slate-800">
                {youtubeTracks.map((yt) => {
                  const active = yt.id === activeYouTubeId;
                  return (
                    <div
                      key={yt.id}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <button
                        onClick={() => onSelectYouTubeTrack(yt.id)}
                        className="flex min-w-0 flex-1 items-center gap-2 text-left cursor-pointer"
                      >
                        <Youtube
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-red-600' : 'text-slate-400'
                          }`}
                        />
                        <span
                          className={`truncate text-xs font-bold ${
                            active
                              ? 'text-[#27328a] dark:text-indigo-400'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {yt.title}
                        </span>
                      </button>
                      <button
                        onClick={() => onDeleteYouTubeTrack(yt.id)}
                        aria-label="Remove YouTube track"
                        className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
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
