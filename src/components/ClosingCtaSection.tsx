import React from 'react';
import { Link } from 'react-router-dom';

interface ClosingCtaSectionProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  bgImage?: string;
  bgAlt?: string;
}

/**
 * Full-bleed photographic CTA banner with a floating white commercial desk card.
 */
export const ClosingCtaSection: React.FC<ClosingCtaSectionProps> = ({
  eyebrow = 'Wholesale Desk',
  title = 'Ready to stock international favourites?',
  description = 'Connect with our Jeddah commercial desk for wholesale pricing, retail distribution, or international supplier partnerships.',
  primaryLabel = 'Request a Wholesale Quote',
  primaryTo = '/contact#enquiry-form',
  secondaryLabel = 'Email Desk',
  secondaryHref = 'mailto:foodfeefee@gmail.com',
  bgImage = 'images/stitch/services/image_1.png',
  bgAlt = 'Al FiFi temperature-controlled warehouse in Jeddah',
}) => {
  const base = import.meta.env.BASE_URL;

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="relative rounded-2xl overflow-hidden bg-midnight-teal min-h-[380px] md:min-h-[420px] flex items-center p-6 sm:p-10 md:p-12">
          <img
            src={`${base}${bgImage}`}
            alt={bgAlt}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-midnight-teal/75 via-midnight-teal/35 to-transparent" />

          <div className="relative z-10 max-w-lg bg-white rounded-2xl p-7 sm:p-9 shadow-sm border border-border-subtle">
            <div className="flex items-center gap-2.5 mb-3">
              <img
                src={`${base}images/stitch/asset_1.png`}
                alt=""
                aria-hidden="true"
                className="h-4 w-4 object-cover object-left"
              />
              <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                {eyebrow}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-charcoal mb-3">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mb-6">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={primaryTo}
                className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors"
              >
                {primaryLabel}
              </Link>
              <a
                href={secondaryHref}
                className="inline-flex items-center justify-center border border-border-subtle hover:border-deep-petrol bg-white text-charcoal text-sm font-medium px-5 py-3 rounded-lg transition-colors"
              >
                {secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
