import React, { useId } from 'react';

/**
 * Executive corporate identity mark for Sri Kumaran Electrical Works.
 * Navy Blue circular precision seal with Red power arc & chevron,
 * Electric Blue conductor accent, and structured two-line wordmark.
 */
export function Logo({ variant = 'light', showText = true, compact = false }) {
  const isDarkBg = variant === 'dark';
  const uid = useId().replace(/:/g, '');
  const sealGradId = `sealBg-${uid}`;
  const boltGradId = `redBolt-${uid}`;
  const arcGradId = `redArc-${uid}`;

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3.5 select-none group">
      <div className="relative flex-shrink-0">
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-transform duration-300 group-hover:scale-[1.04] drop-shadow-sm ${
            compact ? 'w-9 h-9 sm:w-11 sm:h-11' : 'w-12 h-12 sm:w-[52px] sm:h-[52px]'
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={sealGradId}
              x1="14"
              y1="10"
              x2="106"
              y2="110"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#102E5C" />
              <stop offset="55%" stopColor="#08162C" />
              <stop offset="100%" stopColor="#040B18" />
            </linearGradient>
            <linearGradient
              id={boltGradId}
              x1="48"
              y1="42"
              x2="70"
              y2="76"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
            <linearGradient
              id={arcGradId}
              x1="22"
              y1="30"
              x2="98"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="50%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>

          {/* Corporate Precision Circular Seal */}
          <circle
            cx="60"
            cy="60"
            r="55"
            fill={`url(#${sealGradId})`}
            stroke={isDarkBg ? '#38BDF8' : '#1E4976'}
            strokeWidth="2.2"
          />
          <circle
            cx="60"
            cy="60"
            r="49"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />

          {/* Top Red Power Crest Arc & Bottom Electric Blue Arc */}
          <path
            d="M 24 34 A 44 44 0 0 1 96 34"
            stroke={`url(#${arcGradId})`}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M 26 87 A 44 44 0 0 0 94 87"
            stroke="#0EA5E9"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="96" cy="34" r="2.6" fill="#EF4444" />
          <circle cx="26" cy="87" r="2.3" fill="#38BDF8" />

          {/* 'S' */}
          <path
            d="M 39.8 51.2 C 39.8 47.4, 36.2 45.6, 32.2 45.6 C 27.9 45.6, 25 47.7, 25 51.1 C 25 54.8, 28.4 56.1, 32.9 57.3 C 37.6 58.6, 40.6 60.2, 40.6 64.7 C 40.6 68.8, 37 71.2, 32.1 71.2 C 27.6 71.2, 24.5 69, 24 65.4"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
          />

          {/* 'K' with Red Chevron */}
          <path
            d="M 50 45.8 V 71"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          <path
            d="M 65.8 45.8 L 52.2 58.4 L 66.5 71"
            stroke={`url(#${boltGradId})`}
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 'E' with Electric Blue Busbar */}
          <path
            d="M 94.6 45.8 H 76.5 V 71 H 95"
            stroke="#FFFFFF"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 76.5 58.4 H 91.2"
            stroke="#38BDF8"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display font-bold uppercase tracking-[0.04em] ${
              compact ? 'text-[14px] sm:text-[15px]' : 'text-[15px] sm:text-[17px]'
            } ${isDarkBg ? 'text-white' : 'text-[#081529]'}`}
          >
            Sri Kumaran
          </span>
          <div className="flex items-center gap-1.5 sm:gap-2 mt-1">
            <span className="w-3 sm:w-4 h-[2px] bg-[#DC2626] rounded-full flex-shrink-0" />
            <span
              className={`font-display font-bold uppercase ${
                compact
                  ? 'text-[9px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.16em]'
                  : 'text-[11px] sm:text-[12px] tracking-[0.16em]'
              } ${isDarkBg ? 'text-sky-300' : 'text-[#0284C7]'}`}
            >
              Electrical Works
            </span>
          </div>
          {!compact && (
            <span
              className={`font-mono-tech text-[9px] uppercase tracking-[0.14em] mt-1.5 ${
                isDarkBg ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              TNEB &apos;A&apos; Grade Contractors
            </span>
          )}
        </div>
      )}
    </div>
  );
}
