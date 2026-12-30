import React from 'react';

interface FiFiLogoProps {
  variant?: 'default' | 'light';
  showCompanyName?: boolean;
  className?: string;
}

/**
 * Original Al FiFi geometric diamond-and-globe emblem + FIFI wordmark.
 * Preserves the exact proportions and teal/navy palette of the brand identity.
 */
export const FiFiLogo: React.FC<FiFiLogoProps> = ({
  variant = 'default',
  showCompanyName = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const darkArmColor = isLight ? '#E6F4F3' : '#0B2C52';
  const wordmarkColor = isLight ? '#22C1BD' : '#009D9A';
  const subtitleColor = isLight ? '#DFF5F1' : '#172524';

  return (
    <div className={`inline-flex flex-col select-none ${className}`}>
      <div className="inline-flex items-center gap-3">
        {/* Rotated 4-arm diamond emblem with central halftone globe */}
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <defs>
            <linearGradient id="fifiTealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00B8B0" />
              <stop offset="55%" stopColor="#0089A7" />
              <stop offset="100%" stopColor="#006699" />
            </linearGradient>
          </defs>

          <g transform="rotate(45 50 50)">
            {/* Top-left teal/blue L-arm */}
            <path
              d="M16 14 H44 V26 H28 V42 H16 V14 Z"
              rx="4"
              fill="url(#fifiTealGrad)"
            />
            {/* Small accent notch on top-left arm */}
            <rect x="33" y="14" width="4" height="12" fill={isLight ? '#002B2C' : '#FFFFFF'} opacity="0.9" />

            {/* Top-right deep navy/light L-arm */}
            <path
              d="M56 14 H84 V42 H72 V26 H56 V14 Z"
              fill={darkArmColor}
            />

            {/* Bottom-left teal/blue L-arm */}
            <path
              d="M16 58 H28 V74 H44 V86 H16 V58 Z"
              fill="url(#fifiTealGrad)"
            />

            {/* Bottom-right deep navy/light L-arm */}
            <path
              d="M72 58 H84 V86 H56 V74 H72 V58 Z"
              fill={darkArmColor}
            />
            {/* Small accent notch on bottom-right arm */}
            <rect x="63" y="74" width="4" height="12" fill={isLight ? '#002B2C' : '#FFFFFF'} opacity="0.9" />
          </g>

          {/* Central halftone globe */}
          <g fill={isLight ? '#DFF5F1' : '#0B2C52'} opacity="0.88">
            <circle cx="50" cy="36" r="1.4" />
            <circle cx="44" cy="38" r="1.5" />
            <circle cx="56" cy="38" r="1.5" />
            <circle cx="39" cy="43" r="1.6" />
            <circle cx="46" cy="42" r="1.8" />
            <circle cx="53" cy="42" r="1.8" />
            <circle cx="60" cy="43" r="1.5" />
            <circle cx="37" cy="50" r="1.6" />
            <circle cx="44" cy="49" r="2.0" />
            <circle cx="51" cy="49" r="2.1" />
            <circle cx="58" cy="49" r="1.8" />
            <circle cx="63" cy="50" r="1.3" />
            <circle cx="39" cy="57" r="1.5" />
            <circle cx="46" cy="56" r="1.9" />
            <circle cx="53" cy="56" r="1.9" />
            <circle cx="60" cy="57" r="1.4" />
            <circle cx="44" cy="62" r="1.4" />
            <circle cx="51" cy="63" r="1.5" />
            <circle cx="57" cy="62" r="1.3" />
          </g>
        </svg>

        {/* Clean FIFI wordmark */}
        <span
          className="text-[26px] font-semibold tracking-[0.06em] leading-none"
          style={{ color: wordmarkColor }}
        >
          FIFI
        </span>
      </div>

      {showCompanyName && (
        <span
          className="mt-2 text-[10px] font-medium tracking-[0.22em] uppercase"
          style={{ color: subtitleColor, opacity: 0.78 }}
        >
          AL FIFI TRADING COMPANY
        </span>
      )}
    </div>
  );
};
