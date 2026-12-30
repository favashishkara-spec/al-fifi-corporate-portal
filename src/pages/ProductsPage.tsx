import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogosGrid } from '../components/BrandLogosGrid';
import { useStitchReveal } from '../hooks/useStitchReveal';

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

      {/* Category 01: Chocolates & Sweets */}
      <section id="chocolates" className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border-subtle bg-slate-tint">
                <img
                  src={`${base}images/stitch/products/image_1.png`}
                  alt="Chocolates and Sweets wholesale assortment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Category 01
              </p>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
                Chocolates &amp; Sweets
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Single-serve impulse bars, multipack sharing pouches, fine boxed pralines, and
                seasonal gifting assortments sourced from Europe and leading global confectionery
                producers.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?enquiry=Wholesale+Pricing&category=Chocolates+%26+Sweets#enquiry-form"
                  className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-colors"
                >
                  Request Pricing for This Category
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category 02: Biscuits & Wafers */}
      <section id="biscuits" className="py-16 md:py-24 bg-slate-tint">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5 order-2 lg:order-1">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Category 02
              </p>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
                Biscuits &amp; Wafers
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Crisp hazelnut and cocoa-layered wafers, continental butter biscuits, and
                chocolate-enrobed shortbread formatted for high-turnover supermarket and grocery
                distribution.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?enquiry=Wholesale+Pricing&category=Biscuits+%26+Wafers#enquiry-form"
                  className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-colors"
                >
                  Request Pricing for This Category
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border-subtle bg-white">
                <img
                  src={`${base}images/stitch/products/image_2.png`}
                  alt="Biscuits and Wafers wholesale assortment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category 03: Savoury Snacks */}
      <section id="snacks" className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border-subtle bg-slate-tint">
                <img
                  src={`${base}images/stitch/products/image_3.png`}
                  alt="Savoury Snacks wholesale assortment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-5">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Category 03
              </p>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
                Savoury Snacks
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Packaged baked crackers, roasted nut medleys, and savoury grab-and-go snack lines
                tailored for modern retail chains, convenience outlets, and regional wholesalers.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?enquiry=Wholesale+Pricing&category=Savoury+Snacks#enquiry-form"
                  className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-colors"
                >
                  Request Pricing for This Category
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category 04: Chocolate Spreads */}
      <section id="spreads" className="py-16 md:py-24 bg-slate-tint">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5 flex flex-col gap-5 order-2 lg:order-1">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Category 04
              </p>
              <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
                Chocolate Spreads
              </h2>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Smooth hazelnut cocoa spreads, dual-cream swirls, and family-size pantry jars
                imported with temperature-controlled logistics to preserve texture and shelf life.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?enquiry=Wholesale+Pricing&category=Chocolate+Spreads#enquiry-form"
                  className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-colors"
                >
                  Request Pricing for This Category
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-border-subtle bg-white">
                <img
                  src={`${base}images/stitch/products/image_4.png`}
                  alt="Chocolate Spreads wholesale assortment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </div>
  );
};
