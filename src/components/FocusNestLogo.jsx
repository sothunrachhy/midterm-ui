import React from 'react';

export default function FocusNestLogo({ size = 34, className = '' }) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-[0_4px_12px_rgba(12,35,84,0.34)] ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="fnLogoBg" x1="4" y1="3" x2="36" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0D2758" />
          <stop offset="55%" stopColor="#1B56BA" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id="fnLogoRim" x1="6" y1="2" x2="34" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#BAE6FD" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="fnLogoNest" x1="8" y1="27" x2="32" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="52%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
        <linearGradient id="fnLogoSheen" x1="20" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Liquid Glass Rounded Squircle Badge */}
      <rect x="1.5" y="1.5" width="37" height="37" rx="11.5" fill="url(#fnLogoBg)" stroke="url(#fnLogoRim)" strokeWidth="1.5" />
      <path d="M5 12C5 6.8 8.2 4 13 4H27C31.8 4 35 6.8 35 12C29 15.2 11 15.2 5 12Z" fill="url(#fnLogoSheen)" />

      {/* Focus Halo / Headphone Arc */}
      <path
        d="M9.6 17.6C9.6 11.4 14.3 7.2 20 7.2C25.7 7.2 30.4 11.4 30.4 17.6"
        stroke="#BAE6FD"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Minimalist Geometric Owl Silhouette */}
      <path
        d="M12.2 17.2C12.2 13.4 13.6 11.4 15.2 11.6C16.2 11.7 16.9 12.6 17.6 13.1C18.4 12.9 19.2 12.8 20 12.8C20.8 12.8 21.6 12.9 22.4 13.1C23.1 12.6 23.8 11.7 24.8 11.6C26.4 11.4 27.8 13.4 27.8 17.2C27.8 22.6 24.5 26.2 20 26.2C15.5 26.2 12.2 22.6 12.2 17.2Z"
        fill="#FFFFFF"
      />

      {/* Twin Focus-Ring Eyes */}
      <circle cx="16.5" cy="18.3" r="2.55" fill="#0F2C66" />
      <circle cx="23.5" cy="18.3" r="2.55" fill="#0F2C66" />
      <circle cx="16.9" cy="17.8" r="1.05" fill="#38BDF8" />
      <circle cx="23.9" cy="17.8" r="1.05" fill="#38BDF8" />

      {/* Warm Golden Beak */}
      <path d="M20 20.1L21.5 21.9L20 23.2L18.5 21.9L20 20.1Z" fill="#FBBF24" />

      {/* Glowing Nest Crescent Arc */}
      <path
        d="M8.8 26.2C11.8 31.4 28.2 31.4 31.2 26.2"
        stroke="url(#fnLogoNest)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
