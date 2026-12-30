import React from 'react';

export interface BrandItem {
  name: string;
  renderLogo: () => React.ReactNode;
}

/**
 * Authentic brand wordmarks preserving original brand colours and optical balance.
 */
export const PORTFOLIO_BRANDS: BrandItem[] = [
  {
    name: 'Kinder',
    renderLogo: () => (
      <svg viewBox="0 0 180 56" className="h-9 w-auto" aria-label="Kinder">
        <text
          x="10"
          y="40"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="36"
          letterSpacing="-1.5"
        >
          <tspan fill="#1A1A1A">K</tspan>
          <tspan fill="#E32219">inder</tspan>
        </text>
      </svg>
    ),
  },
  {
    name: 'Mars',
    renderLogo: () => (
      <svg viewBox="0 0 180 64" className="h-11 w-auto" aria-label="Mars">
        <ellipse cx="90" cy="32" rx="78" ry="24" fill="#111111" stroke="#D4AF37" strokeWidth="2.5" />
        <text
          x="90"
          y="41"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="30"
          fill="#E31837"
          stroke="#F7D154"
          strokeWidth="0.7"
        >
          Mars
        </text>
      </svg>
    ),
  },
  {
    name: 'The Hershey Company',
    renderLogo: () => (
      <svg viewBox="0 0 210 64" className="h-11 w-auto" aria-label="The Hershey Company">
        <text
          x="6"
          y="36"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="27"
          letterSpacing="-0.5"
          fill="#3E2218"
        >
          HERSHEY
        </text>
        <path d="M168 12 C168 22, 178 28, 178 36 L156 36 C156 28, 166 22, 168 12 Z" fill="#3E2218" />
        <path d="M168 12 Q174 6 181 8" stroke="#3E2218" strokeWidth="1.5" fill="none" />
        <text
          x="8"
          y="50"
          fontFamily="Poppins, sans-serif"
          fontWeight="500"
          fontSize="8.5"
          letterSpacing="1.6"
          fill="#5C3A2E"
        >
          THE HERSHEY COMPANY
        </text>
      </svg>
    ),
  },
  {
    name: 'Cadbury',
    renderLogo: () => (
      <svg viewBox="0 0 180 64" className="h-11 w-auto" aria-label="Cadbury">
        <ellipse cx="90" cy="32" rx="74" ry="23" fill="#472176" />
        <ellipse cx="90" cy="32" rx="69" ry="19" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.6" />
        <text
          x="90"
          y="39"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize="24"
          fill="#FFFFFF"
        >
          Cadbury
        </text>
      </svg>
    ),
  },
  {
    name: 'Bounty',
    renderLogo: () => (
      <svg viewBox="0 0 180 56" className="h-9 w-auto" aria-label="Bounty">
        <rect x="6" y="8" width="168" height="40" rx="20" fill="#E6F4FA" />
        <text
          x="90"
          y="37"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontWeight="700"
          fontSize="25"
          letterSpacing="1.5"
          fill="#0088CE"
        >
          BOUNTY
        </text>
      </svg>
    ),
  },
  {
    name: 'Nestlé',
    renderLogo: () => (
      <svg viewBox="0 0 180 64" className="h-11 w-auto" aria-label="Nestlé">
        <path
          d="M22 22 C48 12, 132 12, 158 22 L150 48 C122 56, 58 56, 30 48 Z"
          fill="#D61F26"
        />
        <text
          x="90"
          y="40"
          textAnchor="middle"
          fontFamily="Poppins, sans-serif"
          fontWeight="600"
          fontSize="25"
          fill="#FFFFFF"
        >
          Nestlé
        </text>
      </svg>
    ),
  },
  {
    name: 'Toblerone',
    renderLogo: () => (
      <svg viewBox="0 0 200 68" className="h-12 w-auto" aria-label="Toblerone">
        <polygon points="100,6 70,38 130,38" fill="#C49A38" />
        <polygon points="100,6 88,38 106,38" fill="#9E7621" />
        <text
          x="100"
          y="58"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="22"
          letterSpacing="1"
          fill="#C8102E"
        >
          TOBLERONE
        </text>
      </svg>
    ),
  },
  {
    name: 'Ferrero Rocher',
    renderLogo: () => (
      <svg viewBox="0 0 190 68" className="h-12 w-auto" aria-label="Ferrero Rocher">
        <ellipse cx="95" cy="36" rx="78" ry="26" fill="#FFFFFF" stroke="#C59B27" strokeWidth="2.2" />
        <circle cx="95" cy="14" r="6" fill="#D4AF37" />
        <text
          x="95"
          y="36"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="14.5"
          letterSpacing="0.8"
          fill="#5C3D18"
        >
          FERRERO
        </text>
        <text
          x="95"
          y="51"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="13.5"
          letterSpacing="0.8"
          fill="#5C3D18"
        >
          ROCHER
        </text>
      </svg>
    ),
  },
];
