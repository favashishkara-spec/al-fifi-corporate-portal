import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BrandLogosGrid } from '../components/BrandLogosGrid';
import { useStitchReveal } from '../hooks/useStitchReveal';

type CategoryKey = 'chocolates' | 'biscuits' | 'snacks' | 'spreads';

const CATEGORY_TABS: {
  key: CategoryKey;
  label: string;
  img: string;
  alt: string;
  desc: string;
}[] = [
  {
    key: 'chocolates',
    label: 'Chocolates & Sweets',
    img: 'images/stitch/products/image_1.png',
    alt: 'Chocolates and Sweets wholesale collection',
    desc: 'Fine milk and dark chocolate bars, boxed pralines, and seasonal gifting assortments from leading European and global confectionery houses.',
  },
  {
    key: 'biscuits',
    label: 'Biscuits & Wafers',
    img: 'images/stitch/products/image_2.png',
    alt: 'Biscuits and Wafers wholesale collection',
    desc: 'Crisp European butter biscuits, layered hazelnut wafers, and family-pack sweet baked goods tailored for Saudi supermarkets.',
  },
  {
    key: 'snacks',
    label: 'Savoury Snacks',
    img: 'images/stitch/products/image_3.png',
    alt: 'Savoury Snacks wholesale collection',
    desc: 'Internationally popular savoury crisps, baked crackers, and impulse-ready convenience snacks for modern retail and minimarkets.',
  },
  {
    key: 'spreads',
    label: 'Chocolate Spreads',
    img: 'images/stitch/products/image_4.png',
    alt: 'Chocolate Spreads wholesale collection',
    desc: 'Silky hazelnut-cocoa spreads, duo-swirl jars, and breakfast pantry staples supplied in retail and wholesale case quantities.',
  },
];

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeCat, setActiveCat] = useState<CategoryKey>('chocolates');
  const [imgFading, setImgFading] = useState(false);

  useStitchReveal(pageRef, true);

  const base = import.meta.env.BASE_URL;
  const currentCat = CATEGORY_TABS.find((c) => c.key === activeCat) ?? CATEGORY_TABS[0];

  const handleSelectCat = (key: CategoryKey) => {
    if (key === activeCat) return;
    setImgFading(true);
    setTimeout(() => {
      setActiveCat(key);
      setImgFading(false);
    }, 160);
  };

  return (
    <div ref={pageRef}>
      {/* Section 01: Framed Zajel-Style Hero + Floating Action Dock */}
      <section className="pt-5 pb-12 px-4 md:px-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-midnight-teal text-white min-h-[520px] md:min-h-[600px] flex items-center">
            <img
              src={`${base}images/stitch/home/image_1.png`}
              alt="Al FiFi branded teal delivery van parked at Jeddah distribution warehouse"
              className="absolute inset-0 w-full h-full object-cover object-[72%_center] md:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-midnight-teal/90 via-midnight-teal/70 to-midnight-teal/35 md:from-midnight-teal/85 md:via-midnight-teal/50 md:via-45% md:to-transparent" />

            <div className="relative z-10 max-w-xl px-6 sm:px-12 md:px-14 py-14 md:py-16">
              <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-soft-mint text-xs font-medium tracking-wider uppercase px-3.5 py-1.5 rounded-md mb-6 backdrop-blur-sm">
                Jeddah Headquarters · Est. 2018
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-white mb-5">
                From Jeddah to your store.
              </h1>
              <p className="text-base md:text-lg text-white/90 leading-relaxed mb-8">
                Al FiFi Trading Company imports and distributes internationally recognised
                chocolates, confectionery and packaged foods across Saudi Arabia.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center bg-primary-accessible hover:bg-white hover:text-deep-petrol text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-colors"
                >
                  Explore Our Products
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center border border-white/35 bg-midnight-teal/30 hover:bg-white/15 text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-colors backdrop-blur-sm"
                >
                  Discover Al FiFi
                </Link>
              </div>
            </div>
          </div>

          {/* 5-Tile Quick Action Dock */}
          <div className="relative z-20 -mt-8 mx-2 sm:mx-6 bg-white rounded-xl border border-border-subtle shadow-sm grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-border-subtle overflow-hidden">
            <Link
              to="/contact#enquiry-form"
              className="p-5 hover:bg-slate-tint transition-colors flex items-center gap-3.5 group"
            >
              <span className="w-10 h-10 rounded-lg bg-soft-mint text-deep-petrol flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  request_quote
                </span>
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-medium text-charcoal group-hover:text-deep-petrol truncate">
                  Wholesale Quote
                </span>
                <span className="block text-xs text-charcoal-muted truncate">
                  Request bulk pricing
                </span>
              </div>
            </Link>

            <Link
              to="/products"
              className="p-5 hover:bg-slate-tint transition-colors flex items-center gap-3.5 group"
            >
              <span className="w-10 h-10 rounded-lg bg-soft-mint text-deep-petrol flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  inventory_2
                </span>
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-medium text-charcoal group-hover:text-deep-petrol truncate">
                  Product Portfolio
                </span>
                <span className="block text-xs text-charcoal-muted truncate">
                  1,000+ active SKUs
                </span>
              </div>
            </Link>

            <Link
              to="/services"
              className="p-5 hover:bg-slate-tint transition-colors flex items-center gap-3.5 group"
            >
              <span className="w-10 h-10 rounded-lg bg-soft-mint text-deep-petrol flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  local_shipping
                </span>
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-medium text-charcoal group-hover:text-deep-petrol truncate">
                  Van Sales Fleet
                </span>
                <span className="block text-xs text-charcoal-muted truncate">
                  7+ active sales routes
                </span>
              </div>
            </Link>

            <Link
              to="/services"
              className="p-5 hover:bg-slate-tint transition-colors flex items-center gap-3.5 group"
            >
              <span className="w-10 h-10 rounded-lg bg-soft-mint text-deep-petrol flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  warehouse
                </span>
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-medium text-charcoal group-hover:text-deep-petrol truncate">
                  Warehousing
                </span>
                <span className="block text-xs text-charcoal-muted truncate">
                  6+ storage hubs
                </span>
              </div>
            </Link>

            <Link
              to="/contact"
              className="col-span-2 sm:col-span-1 p-5 hover:bg-slate-tint transition-colors flex items-center gap-3.5 group"
            >
              <span className="w-10 h-10 rounded-lg bg-soft-mint text-deep-petrol flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl" aria-hidden="true">
                  location_on
                </span>
              </span>
              <div className="min-w-0">
                <span className="block text-sm font-medium text-charcoal group-hover:text-deep-petrol truncate">
                  Jeddah HQ
                </span>
                <span className="block text-xs text-charcoal-muted truncate">
                  Al Mahjar District
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 02: Our Services (3-Track Distribution Cards) */}
      <section className="py-16 md:py-24 bg-slate-tint">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
              Our Services
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-charcoal mb-4">
              Distribution services in Saudi Arabia, built around your shelves.
            </h2>
            <p className="text-base text-charcoal-muted">
              Whether you operate a regional supermarket chain or a wholesale depot, our Jeddah
              network keeps your confectionery stock moving.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-border-subtle p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-soft-mint text-deep-petrol flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    public
                  </span>
                </div>
                <h3 className="text-2xl font-medium text-charcoal mb-3">International Sourcing</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mb-6">
                  Direct procurement from 25+ international suppliers across 9+ sourcing countries,
                  ensuring authentic branded confectionery and competitive landed costs.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="text-xs bg-slate-tint text-deep-petrol px-3 py-1 rounded-md">
                    Global Procurement
                  </span>
                  <span className="text-xs bg-slate-tint text-deep-petrol px-3 py-1 rounded-md">
                    Customs Clearance
                  </span>
                </div>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-deep-petrol hover:text-fifi-teal transition-colors"
              >
                <span>View solutions</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  east
                </span>
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-border-subtle p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-soft-mint text-deep-petrol flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    local_shipping
                  </span>
                </div>
                <h3 className="text-2xl font-medium text-charcoal mb-3">Wholesale &amp; Van Sales</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mb-6">
                  Scheduled bulk wholesale supply and 7+ dedicated van-sales routes delivering
                  directly to supermarkets, hypermarkets, and neighbourhood stores.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="text-xs bg-slate-tint text-deep-petrol px-3 py-1 rounded-md">
                    Direct Store Delivery
                  </span>
                  <span className="text-xs bg-slate-tint text-deep-petrol px-3 py-1 rounded-md">
                    Bulk Wholesale
                  </span>
                </div>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-deep-petrol hover:text-fifi-teal transition-colors"
              >
                <span>View solutions</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  east
                </span>
              </Link>
            </div>

            <div className="bg-white rounded-2xl border border-border-subtle p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-soft-mint text-deep-petrol flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    ac_unit
                  </span>
                </div>
                <h3 className="text-2xl font-medium text-charcoal mb-3">Cold-Chain Warehousing</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mb-6">
                  Temperature-controlled storage across 6+ warehouses in Saudi Arabia, protecting
                  fine chocolates and spreads from heat through every season.
                </p>
                <div className="flex flex-wrap gap-2 mb-8">
                  <span className="text-xs bg-slate-tint text-deep-petrol px-3 py-1 rounded-md">
                    Climate Control
                  </span>
                  <span className="text-xs bg-slate-tint text-deep-petrol px-3 py-1 rounded-md">
                    6+ Warehouses
                  </span>
                </div>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm font-medium text-deep-petrol hover:text-fifi-teal transition-colors"
              >
                <span>View solutions</span>
                <span className="material-symbols-outlined text-base" aria-hidden="true">
                  east
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Why Al FiFi (Bento Grid) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
                Why Al FiFi
              </p>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-charcoal">
                Built for scale, trusted across Saudi shelves.
              </h2>
            </div>
            <p className="text-sm md:text-base text-charcoal-muted max-w-md">
              Connecting international brands with Saudi retailers since 2018 through disciplined
              port-to-shelf execution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Large Visual Bento Card */}
            <div className="md:col-span-7 relative rounded-2xl overflow-hidden min-h-[340px] bg-midnight-teal text-white flex items-end">
              <img
                src={`${base}images/stitch/home/image_2.png`}
                alt="Jeddah port and logistics operations"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight-teal/95 via-midnight-teal/40 to-transparent" />
              <div className="relative z-10 p-8">
                <span className="inline-block text-xs font-medium tracking-wider uppercase bg-primary-accessible text-white px-3 py-1 rounded-md mb-3">
                  Jeddah Gateway
                </span>
                <h3 className="text-2xl md:text-3xl font-medium mb-2">
                  Global sourcing. Local expertise.
                </h3>
                <p className="text-sm text-soft-mint/90 max-w-lg">
                  From container arrival at Jeddah Islamic Port to regional retail replenishment
                  across 3+ major cities.
                </p>
              </div>
            </div>

            {/* Stacked Stat Cards */}
            <div className="md:col-span-5 grid grid-cols-2 gap-6">
              <div className="bg-deep-petrol text-white rounded-2xl p-6 flex flex-col justify-between">
                <span className="text-xs tracking-wider uppercase text-soft-mint/70">
                  Active SKUs
                </span>
                <div>
                  <span className="text-3xl sm:text-4xl font-medium block mb-1 tabular-nums">
                    1,000+
                  </span>
                  <span className="text-xs text-soft-mint/80">Branded food lines</span>
                </div>
              </div>
              <div className="bg-soft-mint text-charcoal rounded-2xl p-6 flex flex-col justify-between">
                <span className="text-xs tracking-wider uppercase text-deep-petrol">
                  Containers
                </span>
                <div>
                  <span className="text-4xl font-medium block mb-1 tabular-nums">125+</span>
                  <span className="text-xs text-charcoal-muted">Delivered to Jeddah</span>
                </div>
              </div>
              <div className="bg-slate-tint text-charcoal rounded-2xl border border-border-subtle p-6 flex flex-col justify-between">
                <span className="text-xs tracking-wider uppercase text-charcoal-muted">
                  Suppliers
                </span>
                <div>
                  <span className="text-4xl font-medium text-deep-petrol block mb-1 tabular-nums">
                    25+
                  </span>
                  <span className="text-xs text-charcoal-muted">Across 9+ countries</span>
                </div>
              </div>
              <div className="bg-slate-tint text-charcoal rounded-2xl border border-border-subtle p-6 flex flex-col justify-between">
                <span className="text-xs tracking-wider uppercase text-charcoal-muted">Team</span>
                <div>
                  <span className="text-4xl font-medium text-deep-petrol block mb-1 tabular-nums">
                    50+
                  </span>
                  <span className="text-xs text-charcoal-muted">Distribution specialists</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: How It Works (4-Step Supply Chain) */}
      <section className="py-16 md:py-24 bg-deep-petrol text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-teal-bright mb-3">
              How It Works
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight mb-4">
              From global port to Saudi shelf, in four steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-midnight-teal/70 border border-white/10 rounded-2xl p-7">
              <span className="inline-block text-xs font-medium tracking-wider uppercase text-teal-bright mb-4">
                Step 01
              </span>
              <h3 className="text-xl font-medium mb-2">Global Sourcing</h3>
              <p className="text-sm text-soft-mint/80 leading-relaxed">
                We partner directly with leading European and international confectionery makers
                across 9+ countries.
              </p>
            </div>
            <div className="bg-midnight-teal/70 border border-white/10 rounded-2xl p-7">
              <span className="inline-block text-xs font-medium tracking-wider uppercase text-teal-bright mb-4">
                Step 02
              </span>
              <h3 className="text-xl font-medium mb-2">Port &amp; Clearance</h3>
              <p className="text-sm text-soft-mint/80 leading-relaxed">
                Seamless import documentation, SFDA compliance, and container clearance into Jeddah.
              </p>
            </div>
            <div className="bg-midnight-teal/70 border border-white/10 rounded-2xl p-7">
              <span className="inline-block text-xs font-medium tracking-wider uppercase text-teal-bright mb-4">
                Step 03
              </span>
              <h3 className="text-xl font-medium mb-2">Climate Storage</h3>
              <p className="text-sm text-soft-mint/80 leading-relaxed">
                Inventory is managed across 6+ temperature-controlled warehouses for peak
                freshness.
              </p>
            </div>
            <div className="bg-midnight-teal/70 border border-white/10 rounded-2xl p-7">
              <span className="inline-block text-xs font-medium tracking-wider uppercase text-teal-bright mb-4">
                Step 04
              </span>
              <h3 className="text-xl font-medium mb-2">Fleet Delivery</h3>
              <p className="text-sm text-soft-mint/80 leading-relaxed">
                Direct van sales and wholesale dispatch to supermarkets and retailers across Saudi
                Arabia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 05: Interactive Product Collection & Brand Portfolio */}
      <section className="py-16 md:py-24 bg-warm-ivory">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-20">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
                Product Portfolio
              </p>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-charcoal mb-6">
                A world of familiar favourites.
              </h2>

              <div className="flex flex-col gap-2 mb-6" role="tablist" aria-label="Product Categories">
                {CATEGORY_TABS.map((cat) => {
                  const isActive = cat.key === activeCat;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectCat(cat.key)}
                      className={`text-left px-5 py-3.5 rounded-xl border font-medium flex items-center justify-between transition-colors ${
                        isActive
                          ? 'bg-white border-fifi-teal text-charcoal'
                          : 'bg-transparent border-border-subtle text-charcoal-muted hover:bg-white'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`material-symbols-outlined text-fifi-teal text-lg transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-0'
                        }`}
                        aria-hidden="true"
                      >
                        east
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="text-sm text-charcoal-muted leading-relaxed mb-6">{currentCat.desc}</p>

              <Link
                to="/products"
                className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors"
              >
                Explore Full Portfolio
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-border-subtle bg-white aspect-[4/3]">
                <img
                  src={`${base}${currentCat.img}`}
                  alt={currentCat.alt}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    imgFading ? 'opacity-25' : 'opacity-100'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Authentic Brand Logos Strip */}
          <div className="bg-white rounded-2xl border border-border-subtle p-8 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <h3 className="text-2xl font-medium text-charcoal">Brands we distribute</h3>
              <span className="text-xs tracking-wider uppercase text-charcoal-muted">
                50+ Branded Products
              </span>
            </div>
            <BrandLogosGrid />
          </div>
        </div>
      </section>

      {/* Section 06: Closing Wholesale CTA */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="bg-soft-mint rounded-2xl p-8 md:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-medium text-charcoal mb-3">
                Ready to stock international favourites?
              </h2>
              <p className="text-base text-charcoal-muted">
                Connect with our Jeddah commercial desk for wholesale pricing, retail distribution,
                or international supplier partnerships.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-8 py-4 rounded-lg transition-colors"
              >
                Request a Wholesale Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
