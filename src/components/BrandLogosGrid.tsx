import React from 'react';

const BRAND_LOGOS = [
  { file: 'asset_3.png', alt: 'Kinder', maxH: 'max-h-10', compactMaxH: 'max-h-8' },
  { file: 'asset_4.png', alt: 'Mars', maxH: 'max-h-11', compactMaxH: 'max-h-8' },
  { file: 'asset_5.png', alt: 'The Hershey Company', maxH: 'max-h-11', compactMaxH: 'max-h-8' },
  { file: 'asset_6.png', alt: 'Cadbury', maxH: 'max-h-11', compactMaxH: 'max-h-8' },
  { file: 'asset_7.png', alt: 'Bounty', maxH: 'max-h-11', compactMaxH: 'max-h-8' },
  { file: 'asset_8.png', alt: 'Nestlé', maxH: 'max-h-11', compactMaxH: 'max-h-8' },
  { file: 'asset_9.png', alt: 'Toblerone', maxH: 'max-h-12', compactMaxH: 'max-h-9' },
  { file: 'asset_10.png', alt: 'Ferrero Rocher', maxH: 'max-h-12', compactMaxH: 'max-h-9' },
];

interface BrandLogosGridProps {
  className?: string;
  compact?: boolean;
}

export const BrandLogosGrid: React.FC<BrandLogosGridProps> = ({
  className = '',
  compact = false,
}) => {
  const base = import.meta.env.BASE_URL;

  return (
    <div
      className={`grid items-center ${
        compact
          ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6'
          : 'grid-cols-2 sm:grid-cols-4 gap-8'
      } ${className}`}
    >
      {BRAND_LOGOS.map((brand) => (
        <div
          key={brand.alt}
          className={`flex items-center justify-center ${compact ? 'h-12' : 'h-16'}`}
        >
          <img
            src={`${base}images/stitch/${brand.file}`}
            alt={brand.alt}
            className={`${compact ? brand.compactMaxH : brand.maxH} w-auto object-contain`}
          />
        </div>
      ))}
    </div>
  );
};
