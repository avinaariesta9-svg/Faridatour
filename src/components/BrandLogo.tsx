import React from 'react';
import { useCms } from '../context/CmsContext';

interface BrandLogoProps {
  theme?: 'dark' | 'light';
  size?: 'sm' | 'md';
  showWordmark?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  theme = 'dark',
  size = 'sm',
  showWordmark = true,
}) => {
  const { siteConfig } = useCms();
  const displayName = siteConfig.brandName || 'FARIDA TOUR & TRAVEL';
  const ampIndex = displayName.indexOf('TOUR');

  const boxDimension =
    size === 'md'
      ? 'w-11 h-11 sm:w-12 sm:h-12'
      : 'w-9 h-9 sm:w-10 sm:h-10';

  const textSizeClass =
    size === 'md'
      ? 'text-lg sm:text-2xl'
      : 'text-[13.5px] sm:text-xl';

  return (
    <div className="inline-flex items-center gap-2 sm:gap-3 shrink-0">
      {/* Emerald, Gold & White Ka'bah Emblem (or Admin Custom Logo) */}
      <div
        className={`${boxDimension} rounded-xl bg-[#042F24] border border-[#C8A96A] shadow-sm flex items-center justify-center overflow-hidden shrink-0 ring-1 ring-white/15`}
      >
        {siteConfig.logoUrl ? (
          <img
            src={siteConfig.logoUrl}
            alt={displayName}
            className="w-full h-full object-contain p-1 bg-white/5"
          />
        ) : (
          <svg
            viewBox="0 0 48 48"
            className="w-7 h-7 sm:w-8 sm:h-8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Subtle White & Gold Architectural Halo */}
            <circle
              cx="24"
              cy="24"
              r="20.5"
              stroke="#C8A96A"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            {/* Ka'bah Isometric Roof Plane (White-Gold Edge) */}
            <path
              d="M24 10L38 16.5L24 23L10 16.5L24 10Z"
              fill="#1E1E1E"
              stroke="#FFFFFF"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            {/* Ka'bah Left Face */}
            <path
              d="M10 16.5L24 23V38.5L10 32V16.5Z"
              fill="#0A0A0A"
              stroke="#FFFFFF"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            {/* Ka'bah Right Face */}
            <path
              d="M38 16.5L24 23V38.5L38 32V16.5Z"
              fill="#141414"
              stroke="#DFC793"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
            {/* Kiswah Golden Hizam Belt (Left & Right) */}
            <path
              d="M10 21L24 27.5L38 21"
              stroke="#DFC793"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 24.3L24 30.8L38 24.3"
              stroke="#C8A96A"
              strokeWidth="0.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Golden Ka'bah Door (Bab al-Ka'bah) */}
            <path
              d="M27.5 36.7V29.5L31.5 27.7V34.9"
              fill="#C8A96A"
              stroke="#FFFFFF"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
            {/* White Hijr Ismail Crescent Base */}
            <path
              d="M8.5 34.5C13 38.5 18 40.5 24 41.2"
              stroke="#FFFFFF"
              strokeOpacity="0.75"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </svg>
        )}
      </div>

      {/* Crisp Brand Typography */}
      {showWordmark && (
        <span
          className={`font-serif-luxury ${textSizeClass} font-bold tracking-wider leading-none whitespace-nowrap ${
            theme === 'light' ? 'text-[#063B2C]' : 'text-white'
          }`}
        >
          {ampIndex > 0 ? (
            <>
              <span>{displayName.slice(0, ampIndex)}</span>
              <span className={theme === 'light' ? 'text-[#9E7F43]' : 'text-[#DFC793]'}>
                {displayName.slice(ampIndex)}
              </span>
            </>
          ) : (
            displayName
          )}
        </span>
      )}
    </div>
  );
};
