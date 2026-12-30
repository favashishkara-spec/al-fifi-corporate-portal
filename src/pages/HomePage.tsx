import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  HOME_STATS,
  LOGISTICS_STATS,
  PRODUCT_CATEGORIES,
} from '../data/companyData';
import { PORTFOLIO_BRANDS } from '../components/BrandLogos';
import { EnquiryClosing } from '../components/EnquiryClosing';
import { useGsapReveal } from '../hooks/useGsapReveal';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useGsapReveal(pageRef);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.1,
        }
      );

      if (heroImgRef.current) {
        gsap.to(heroImgRef.current, {
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: heroImgRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const activeCategory = PRODUCT_CATEGORIES[activeCategoryIdx];
  const isDarkCategory = activeCategory.textTone === 'light';

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      if (diff > 0) {
        setActiveCategoryIdx((prev) => (prev + 1) % PRODUCT_CATEGORIES.length);
      } else {
        setActiveCategoryIdx((prev) => (prev - 1 + PRODUCT_CATEGORIES.length) % PRODUCT_CATEGORIES.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div ref={pageRef}>
      {/* SECTION 01 — Cinematic Hero (Brochure Page 1 Composition) */}
      <section className="relative min-h-[90vh] flex items-end bg-[#002B2C] text-white overflow-hidden">
        <div className="absolute inset-0 lg:left-[28%]">
          <img
            ref={heroImgRef}
            src={`${import.meta.env.BASE_URL}images/hero-van-branded.jpg`}
            alt="Al FiFi Trading Company branded teal distribution vehicle at Jeddah logistics warehouse"
            className="w-full h-full object-cover object-[55%_center] scale-[1.01]"
          />
          {/* Smooth blend from solid #002B2C on the left into the bright branded van on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#002B2C] via-[#002B2C]/65 via-25% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#002B2C]/85 via-transparent to-[#002B2C]/35" />
        </div>

        <div className="relative z-10 container-editorial pt-36 pb-16 lg:pb-24">
          <div className="max-w-lg lg:max-w-[460px]">
            <h1 className="hero-stagger display-hero text-white">
              From Jeddah
              <br />
              to your store.
            </h1>

            <p className="hero-stagger body-editorial text-[#DFF5F1]/90 mt-6 max-w-xl">
              Al FiFi Trading Company imports and distributes premium chocolates, confectionery
              and packaged foods for retailers and wholesalers across Saudi Arabia.
            </p>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] bg-[#009D9A] text-white hover:bg-[#00b3af] transition-colors duration-300"
              >
                Explore Our Products
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] border border-white/30 text-white hover:bg-white/10 transition-colors duration-300"
              >
                Discover Al FiFi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — Corporate Introduction & Credibility */}
      <section className="bg-white section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7" data-reveal>
              <h2 className="display-section text-[#172524]">
                Connecting international brands with Saudi shelves since 2018.
              </h2>
            </div>

            <div className="lg:col-span-5 lg:pt-2 space-y-8" data-reveal>
              <p className="body-editorial text-[#172524]/80">
                Headquartered in Jeddah, Al FiFi Trading Company specialises in importing and
                distributing internationally recognised confectionery and food products. Our
                sourcing network, warehousing infrastructure and wholesale operations support
                businesses across Saudi Arabia.
              </p>
              <div>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium rounded-[6px] border border-[#003B3B]/25 text-[#003B3B] hover:bg-[#003B3B] hover:text-white transition-colors duration-300"
                >
                  About Our Company
                </Link>
              </div>
            </div>
          </div>

          {/* Integrated Editorial Statistics (no cards, no dashboard grids) */}
          <div
            className="mt-20 pt-12 border-t border-[#172524]/12 grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
            data-reveal
          >
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="space-y-2">
                <p className="text-[clamp(2.25rem,3.6vw,3.5rem)] font-light tracking-[-0.03em] text-[#003B3B] leading-none">
                  {stat.value}
                </p>
                <p className="text-[14px] text-[#172524]/65 tracking-[0.01em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — Immersive Product Collection (One featured category at a time) */}
      <section
        className="section-space transition-colors duration-700"
        style={{ backgroundColor: activeCategory.surfaceTint }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end mb-14" data-reveal>
            <div className="lg:col-span-6">
              <h2
                className={`display-section transition-colors duration-500 ${
                  isDarkCategory ? 'text-white' : 'text-[#172524]'
                }`}
              >
                A world of familiar favourites.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p
                className={`body-editorial transition-colors duration-500 ${
                  isDarkCategory ? 'text-[#DFF5F1]/85' : 'text-[#172524]/75'
                }`}
              >
                Explore our selection of internationally recognised chocolates, confectionery and
                packaged foods, carefully sourced for the Saudi market.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Editorial Category Selector */}
            <div className="lg:col-span-5 flex flex-col">
              {PRODUCT_CATEGORIES.map((category, index) => {
                const isActive = index === activeCategoryIdx;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategoryIdx(index)}
                    className={`group text-left py-6 border-b transition-all duration-300 ${
                      isDarkCategory ? 'border-white/15' : 'border-[#172524]/12'
                    } ${index === 0 ? (isDarkCategory ? 'border-t border-t-white/15' : 'border-t border-t-[#172524]/12') : ''}`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`text-[clamp(1.35rem,2vw,1.9rem)] tracking-[-0.02em] transition-colors duration-300 ${
                          isActive
                            ? isDarkCategory
                              ? 'text-white font-medium'
                              : 'text-[#003B3B] font-medium'
                            : isDarkCategory
                              ? 'text-white/45 group-hover:text-white/80 font-normal'
                              : 'text-[#172524]/45 group-hover:text-[#172524]/80 font-normal'
                        }`}
                      >
                        {category.name}
                      </span>
                      <span
                        className={`text-xs tracking-[0.12em] transition-opacity duration-300 ${
                          isActive
                            ? isDarkCategory
                              ? 'text-[#DFF5F1] opacity-100'
                              : 'text-[#009D9A] opacity-100'
                            : 'opacity-0'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    {isActive && (
                      <p
                        className={`mt-3 text-[15px] leading-[1.7] transition-colors duration-500 ${
                          isDarkCategory ? 'text-[#DFF5F1]/80' : 'text-[#172524]/75'
                        }`}
                      >
                        {category.shortDesc}
                      </p>
                    )}
                  </button>
                );
              })}

              <div className="mt-10">
                <Link
                  to="/products"
                  className={`inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] transition-colors duration-300 ${
                    isDarkCategory
                      ? 'bg-white text-[#002B2C] hover:bg-[#DFF5F1]'
                      : 'bg-[#003B3B] text-white hover:bg-[#009D9A]'
                  }`}
                >
                  Explore Our Portfolio
                </Link>
              </div>
            </div>

            {/* Oversized Cinematic Product Photography */}
            <div className="lg:col-span-7">
              <div className="image-zoom-frame relative aspect-[16/11] w-full overflow-hidden rounded-[8px] bg-[#002B2C]/10">
                {PRODUCT_CATEGORIES.map((category, index) => (
                  <img
                    key={category.id}
                    src={category.image}
                    alt={category.name}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      index === activeCategoryIdx ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04 — International Brand Portfolio */}
      <section className="bg-white section-space">
        <div className="container-editorial">
          <div className="max-w-2xl" data-reveal>
            <h2 className="display-section text-[#172524]">Brands we distribute.</h2>
            <p className="body-editorial text-[#172524]/75 mt-5">
              Our portfolio brings together internationally recognised confectionery brands and
              everyday favourites.
            </p>
          </div>

          {/* Clean logo field — no individual logo cards, no heavy borders */}
          <div
            className="mt-16 pt-14 border-t border-[#172524]/10 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-14 items-center justify-items-center"
            data-reveal
          >
            {PORTFOLIO_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="flex items-center justify-center w-full py-2 opacity-90 hover:opacity-100 transition-opacity duration-300"
                title={brand.name}
              >
                {brand.renderLogo()}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05 — Global Sourcing and Distribution */}
      <section className="bg-[#F8F7F3] section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-7" data-reveal>
              <h2 className="display-section text-[#172524]">
                Global sourcing.
                <br />
                Local expertise.
              </h2>
              <p className="body-editorial text-[#172524]/75">
                Working with more than 25 international suppliers across nine or more countries, we
                coordinate imports, warehousing and wholesale distribution from our headquarters in
                Jeddah.
              </p>

              {/* Selected operational figures */}
              <div className="pt-6 border-t border-[#172524]/12 grid grid-cols-2 gap-8">
                {LOGISTICS_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[clamp(1.85rem,2.8vw,2.6rem)] font-light tracking-[-0.025em] text-[#003B3B] leading-none">
                      {stat.value}
                    </p>
                    <p className="text-[14px] text-[#172524]/65 mt-1.5">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] bg-[#003B3B] text-white hover:bg-[#009D9A] transition-colors duration-300"
                >
                  Discover Our Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6" data-reveal>
              <div className="image-zoom-frame aspect-[16/10] w-full overflow-hidden rounded-[8px]">
                <img
                  src={`${import.meta.env.BASE_URL}images/jeddah-port.jpg`}
                  alt="Jeddah Islamic Port shipping containers and Red Sea logistics gateway"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Minimal Editorial Route Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#172524]/12 text-[13px] text-[#172524]/70">
                <span>9+ International Sourcing Markets</span>
                <span className="h-[1px] flex-1 bg-[#172524]/15 hidden sm:block" />
                <span>Jeddah Islamic Port</span>
                <span className="h-[1px] flex-1 bg-[#172524]/15 hidden sm:block" />
                <span className="text-[#003B3B] font-medium">6+ Warehouses &amp; Saudi Retail</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06 — Enquiry Closing */}
      <EnquiryClosing />
    </div>
  );
};
