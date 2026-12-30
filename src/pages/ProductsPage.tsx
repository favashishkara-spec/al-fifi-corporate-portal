import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogosGrid } from '../components/BrandLogosGrid';
import { ClosingCtaSection } from '../components/ClosingCtaSection';
import { useStitchReveal } from '../hooks/useStitchReveal';

const PRODUCT_CATEGORIES = [
  {
    id: 'chocolates',
    badge: '01 · Flagship Category',
    eyebrow: '400+ Active SKUs',
    title: 'Chocolates & Sweets',
    desc: 'Single-serve impulse bars, multipack sharing pouches, boxed pralines, and seasonal gifting assortments from Kinder, Ferrero, Mars, Cadbury, and Toblerone.',
    spec1Label: 'Cold Chain',
    spec1Value: '16–18°C End-to-End',
    spec2Label: 'Supply',
    spec2Value: 'Case & Full Pallet',
    ctaLabel: 'Request Chocolate Pricing',
    categoryQuery: 'Chocolates+%26+Sweets',
    img: 'images/stitch/products/image_1.png',
    alt: 'Chocolates and Sweets wholesale assortment',
    bgClass: 'bg-white',
  },
  {
    id: 'biscuits',
    badge: '02 · Bakery & Wafers',
    eyebrow: '250+ Active SKUs',
    title: 'Biscuits & Wafers',
    desc: 'Crisp hazelnut and cocoa-layered wafers, continental butter biscuits, and chocolate-enrobed shortbread formatted for high-turnover supermarket and grocery distribution.',
    spec1Label: 'Shelf Format',
    spec1Value: 'Single & Family Packs',
    spec2Label: 'Supply',
    spec2Value: 'Case & Full Pallet',
    ctaLabel: 'Request Biscuits Pricing',
    categoryQuery: 'Biscuits+%26+Wafers',
    img: 'images/stitch/products/image_2.png',
    alt: 'Biscuits and Wafers wholesale assortment',
    bgClass: 'bg-slate-tint',
  },
  {
    id: 'snacks',
    badge: '03 · Impulse & Savoury',
    eyebrow: '200+ Active SKUs',
    title: 'Savoury Snacks',
    desc: 'Packaged baked crackers, roasted nut medleys, and savoury grab-and-go snack lines tailored for modern retail chains, convenience outlets, and regional wholesalers.',
    spec1Label: 'Channel Fit',
    spec1Value: 'Retail & Convenience',
    spec2Label: 'Supply',
    spec2Value: 'Case & Full Pallet',
    ctaLabel: 'Request Snacks Pricing',
    categoryQuery: 'Savoury+Snacks',
    img: 'images/stitch/products/image_3.png',
    alt: 'Savoury Snacks wholesale assortment',
    bgClass: 'bg-white',
  },
  {
    id: 'spreads',
    badge: '04 · Pantry Staples',
    eyebrow: '150+ Active SKUs',
    title: 'Chocolate Spreads',
    desc: 'Smooth hazelnut cocoa spreads, dual-cream swirls, and family-size pantry jars imported with temperature-controlled logistics to preserve texture and shelf life.',
    spec1Label: 'Cold Chain',
    spec1Value: 'Climate Controlled',
    spec2Label: 'Supply',
    spec2Value: 'Retail & Wholesale Cases',
    ctaLabel: 'Request Spreads Pricing',
    categoryQuery: 'Chocolate+Spreads',
    img: 'images/stitch/products/image_4.png',
    alt: 'Chocolate Spreads wholesale assortment',
    bgClass: 'bg-slate-tint',
  },
];

export const ProductsPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  useStitchReveal(pageRef, false);

  const base = import.meta.env.BASE_URL;

  return (
    <div ref={pageRef}>
      {/* Framed Product Cover */}
      <section className="pt-5 pb-12 px-4 md:px-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-midnight-teal text-white min-h-[440px] md:min-h-[500px] flex items-end">
            <img
              src={`${base}images/stitch/products/image_1.png`}
              alt="Premium international chocolates and confectionery portfolio"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-midnight-teal/95 via-deep-petrol/75 to-midnight-teal/30" />
            <div className="relative z-10 max-w-3xl px-6 sm:px-12 md:px-16 py-14 md:py-16">
              <span className="inline-flex items-center bg-white/10 border border-white/15 text-soft-mint text-xs font-medium tracking-wider uppercase px-3.5 py-1.5 rounded-md mb-5">
                1,000+ SKUs · 50+ Branded Products
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-white mb-4">
                Our product portfolio.
              </h1>
              <p className="text-base md:text-lg text-soft-mint/90 leading-relaxed max-w-2xl">
                Discover a carefully selected portfolio of internationally recognised chocolates,
                confectionery, snacks and packaged food products for the Saudi wholesale market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Category Showcase Sections */}
      {PRODUCT_CATEGORIES.map((cat, idx) => {
        const isReversed = idx % 2 === 1;
        return (
          <section key={cat.id} id={cat.id} className={`py-14 md:py-20 ${cat.bgClass}`}>
            <div className="max-w-[1360px] mx-auto px-5 md:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-0">
                {/* Image Column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border-subtle bg-midnight-teal relative">
                    <img
                      src={`${base}${cat.img}`}
                      alt={cat.alt}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-deep-petrol/90 backdrop-blur-sm text-soft-mint text-xs font-medium px-3.5 py-1.5 rounded-md">
                      {cat.badge}
                    </span>
                  </div>
                </div>

                {/* Overlapping Content Card */}
                <div
                  className={`lg:col-span-5 relative z-10 ${
                    isReversed ? 'lg:order-1 lg:-mr-12' : 'lg:order-2 lg:-ml-12'
                  }`}
                >
                  <div className="bg-white rounded-2xl border border-border-subtle p-7 md:p-9 shadow-sm flex flex-col gap-5">
                    <div>
                      <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-2">
                        {cat.eyebrow}
                      </p>
                      <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal mb-3">
                        {cat.title}
                      </h2>
                      <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                        {cat.desc}
                      </p>
                    </div>

                    <div className="bg-slate-tint rounded-xl p-4 grid grid-cols-2 gap-4">
                      <div>
                        <span className="block text-xs text-charcoal-muted mb-0.5">
                          {cat.spec1Label}
                        </span>
                        <span className="block text-sm font-medium text-charcoal">
                          {cat.spec1Value}
                        </span>
                      </div>
                      <div>
                        <span className="block text-xs text-charcoal-muted mb-0.5">
                          {cat.spec2Label}
                        </span>
                        <span className="block text-sm font-medium text-charcoal">
                          {cat.spec2Value}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/contact?enquiry=Wholesale+Pricing&category=${cat.categoryQuery}#enquiry-form`}
                      className="w-full inline-flex items-center justify-center gap-2 bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-6 py-3.5 rounded-lg transition-colors"
                    >
                      <span>{cat.ctaLabel}</span>
                      <span className="material-symbols-outlined text-base" aria-hidden="true">
                        east
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* International Brand Portfolio */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="bg-slate-tint rounded-2xl border border-border-subtle p-8 md:p-12">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
                  Brand Portfolio
                </p>
                <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal mb-3">
                  Brands we distribute.
                </h2>
                <p className="text-base text-on-surface-variant">
                  50+ branded products and 1,000+ SKUs available for wholesale allocation across
                  Saudi Arabia.
                </p>
              </div>
              <Link
                to="/contact?enquiry=Product+Availability#enquiry-form"
                className="inline-flex items-center justify-center bg-white border border-border-subtle hover:border-deep-petrol text-charcoal text-sm font-medium px-6 py-3 rounded-lg transition-colors shrink-0"
              >
                Enquire About Brand Availability
              </Link>
            </div>

            <div className="bg-white rounded-xl border border-border-subtle p-6 md:p-8">
              <BrandLogosGrid />
            </div>
          </div>
        </div>
      </section>

      <ClosingCtaSection />
    </div>
  );
};
