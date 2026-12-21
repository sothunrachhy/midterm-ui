import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, CloudDownload, Plus, X } from 'lucide-react';

export const FOCUSNEST_THEMES = [
  {
    id: 'sunset-owl',
    name: 'Sunset Owl',
    mobileBg: '/assets/sanctuary-mobile-bg.jpg',
    desktopBg: '/assets/sanctuary-desktop-bg.jpg',
    thumb: '/assets/sanctuary-mobile-bg.jpg',
    live: true,
    builtIn: true,
  },
  {
    id: 'night-owl',
    name: 'Night Library',
    mobileBg: '/assets/theme-night-owl.jpg',
    desktopBg: '/assets/theme-night-desktop.jpg',
    thumb: '/assets/theme-night-owl.jpg',
    live: true,
  },
  {
    id: 'sakura-owl',
    name: 'Sakura Nest',
    mobileBg: '/assets/theme-sakura-owl.jpg',
    desktopBg: '/assets/theme-sakura-desktop.jpg',
    thumb: '/assets/theme-sakura-owl.jpg',
    live: true,
  },
  {
    id: 'rain-forest',
    name: 'Rainy Forest',
    mobileBg: '/assets/theme-rain-forest-owl.jpg',
    desktopBg: '/assets/theme-rain-forest-desktop.jpg',
    thumb: '/assets/theme-rain-forest-owl.jpg',
    live: true,
  },
  {
    id: 'golden-sky',
    name: 'Golden Clouds',
    mobileBg: '/assets/sanctuary-desktop-bg.jpg',
    desktopBg: '/assets/sanctuary-desktop-bg.jpg',
    thumb: '/assets/sanctuary-desktop-bg.jpg',
    live: true,
  },
];

function LiveBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/92 px-2 py-0.5 text-[9.5px] font-extrabold tracking-wider text-slate-900 shadow-sm backdrop-blur-md">
      <svg viewBox="0 0 16 16" width="11" height="11" fill="none" aria-hidden="true">
        <circle cx="8" cy="8" r="6.2" stroke="currentColor" strokeWidth="1.2" strokeDasharray="1.8 1.6" />
        <circle cx="8" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.25" />
        <circle cx="8" cy="8" r="1.4" fill="currentColor" />
      </svg>
      LIVE
    </span>
  );
}

function Gallery3DIcon() {
  return (
    <div className="relative grid h-14 w-14 place-items-center">
      <svg viewBox="0 0 56 56" width="54" height="54" fill="none" className="drop-shadow-[0_8px_16px_rgba(37,99,235,0.42)]">
        <defs>
          <linearGradient id="fnGalleryTile" x1="4" y1="4" x2="50" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93c5fd" />
            <stop offset="52%" stopColor="#60a5fa" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="fnGalleryMount" x1="12" y1="26" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.82" />
          </linearGradient>
        </defs>
        <rect x="6" y="8" width="40" height="38" rx="11" fill="url(#fnGalleryTile)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.6" />
        <circle cx="19" cy="20" r="3.8" fill="#fef08a" />
        <path d="M12 39L22.5 27.5C23.6 26.3 25.4 26.3 26.5 27.5L32.5 34L35.5 30.8C36.6 29.6 38.4 29.6 39.5 30.8L44 35.8V39C44 41.2 42.2 43 40 43H16C13.8 43 12 41.2 12 39Z" fill="url(#fnGalleryMount)" />
        <circle cx="43" cy="41" r="9.5" fill="url(#fnGalleryTile)" stroke="#ffffff" strokeWidth="1.8" />
        <path d="M43 36.8V45.2M38.8 41H47.2" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export default function ThemeDrawer({
  open,
  isMobile,
  isPhoneLandscape = false,
  embedMode = false,
  lang = 'en',
  activeThemeId,
  customThemeUrl,
  downloadedIds = [],
  onSelectTheme,
  onUploadCustomTheme,
  onClose,
}) {
  const fileRef = useRef(null);
  const isKh = lang === 'kh';

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onUploadCustomTheme(url);
    e.target.value = '';
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className={`${
            isMobile ? 'absolute inset-0 z-40' : 'fixed inset-0 z-50'
          } flex bg-slate-950/32 backdrop-blur-[2px]`}
        >
          <motion.aside
            onClick={(e) => e.stopPropagation()}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className={`relative flex h-full flex-col border-r border-white/28 bg-gradient-to-b from-[#172844]/92 via-[#223550]/90 to-[#2b3c56]/92 text-white shadow-[18px_0_48px_rgba(8,18,44,0.45)] backdrop-blur-2xl ${
              isMobile
                ? isPhoneLandscape
                  ? 'w-[66%] max-w-[460px]'
                  : 'w-[84%] max-w-[356px]'
                : 'w-[392px]'
            }`}
          >
            {/* Safe-area top clearance on mobile */}
            {isMobile && (
              <div className={isPhoneLandscape ? 'h-5 shrink-0' : embedMode ? 'h-10 shrink-0' : 'h-8 shrink-0'} />
            )}

            {/* Header */}
            <div className="flex items-center justify-between gap-2 px-4 pt-3 pb-3">
              <h2 className="truncate text-[16px] font-extrabold tracking-tight text-white">
                {isKh ? 'កំណត់ផ្ទៃ FocusNest' : 'Personalize Your Experience'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close themes"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/30 bg-white/12 text-white/85 transition hover:bg-white/24 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFilePick}
              className="hidden"
            />

            {/* 2-Column Tall Poster Wallpaper Grid */}
            <div className="mobile-viewport flex-1 overflow-y-auto px-4 pb-6">
              <div className={`grid gap-3 ${isPhoneLandscape ? 'grid-cols-3' : 'grid-cols-2'}`}>
                {/* Tile 1: Select From Gallery */}
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className={`group relative flex aspect-[9/14] flex-col items-center justify-between overflow-hidden rounded-[22px] border-[1.5px] p-3 text-center transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                    activeThemeId === 'custom' && customThemeUrl
                      ? 'border-sky-300 shadow-[0_0_20px_rgba(56,189,248,0.45)]'
                      : 'border-white/35 bg-gradient-to-b from-white/14 via-white/8 to-white/12 hover:border-white/65'
                  }`}
                >
                  {customThemeUrl && (
                    <>
                      <img
                        src={customThemeUrl}
                        alt="Custom gallery wallpaper"
                        className="absolute inset-0 h-full w-full object-cover opacity-75"
                      />
                      <div className="absolute inset-0 bg-slate-950/30" />
                    </>
                  )}
                  <div className="relative z-10 flex w-full justify-end">
                    {activeThemeId === 'custom' && (
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-400 text-slate-950 shadow-md">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <div className="relative z-10 my-auto">
                    <Gallery3DIcon />
                  </div>

                  <span className="relative z-10 w-full truncate rounded-full border border-white/45 bg-slate-900/45 px-2.5 py-1.5 text-[10.5px] font-bold text-white shadow-sm backdrop-blur-md">
                    {isKh ? 'ជ្រើសរើសរូបភាព' : 'Select From Gallery'}
                  </span>
                </button>

                {/* Tiles 2–6: Live Curated FocusNest 3D Sanctuary Wallpapers */}
                {FOCUSNEST_THEMES.map((theme) => {
                  const selected = activeThemeId === theme.id;
                  const unlocked = theme.builtIn || downloadedIds.includes(theme.id) || selected;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelectTheme(theme)}
                      className={`group relative aspect-[9/14] overflow-hidden rounded-[22px] border-[1.75px] text-left transition hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${
                        selected
                          ? 'border-sky-300 shadow-[0_0_22px_rgba(56,189,248,0.5)]'
                          : 'border-white/35 hover:border-white/75'
                      }`}
                    >
                      <img
                        src={theme.thumb}
                        alt={theme.name}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-slate-950/15" />

                      {/* Top-Right LIVE Badge */}
                      {theme.live && (
                        <div className="absolute top-2.5 right-2.5 z-10">
                          <LiveBadge />
                        </div>
                      )}

                      {/* Center Cloud Download Orb (for non-downloaded themes) or Active Check */}
                      <div className="absolute inset-0 z-10 grid place-items-center">
                        {selected ? (
                          <span className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-white/90 bg-sky-500/75 text-white shadow-lg backdrop-blur-md">
                            <Check className="h-5 w-5 stroke-[2.8]" />
                          </span>
                        ) : !unlocked ? (
                          <span className="grid h-12 w-12 place-items-center rounded-full border-[1.25px] border-white/65 bg-slate-900/38 text-white shadow-lg backdrop-blur-md transition group-hover:scale-110 group-hover:bg-slate-900/52">
                            <CloudDownload className="h-5 w-5" strokeWidth={1.9} />
                          </span>
                        ) : null}
                      </div>

                      {/* Subtle Bottom Label */}
                      <div className="absolute inset-x-2 bottom-2 z-10 flex items-center justify-between">
                        <span className="truncate rounded-full bg-slate-950/42 px-2.5 py-0.5 text-[10.5px] font-bold text-white/95 backdrop-blur-md">
                          {theme.name}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
