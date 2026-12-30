import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStitchReveal } from '../hooks/useStitchReveal';

type ServiceKey = 'sourcing' | 'import' | 'wholesale' | 'warehousing' | 'vansales' | 'retail';

const SERVICES_LIST: {
  key: ServiceKey;
  title: string;
  img: string;
  desc: string;
}[] = [
  {
    key: 'sourcing',
    title: 'International Sourcing',
    img: 'images/stitch/services/image_2.png',
    desc: 'Direct procurement partnerships with 25+ international suppliers across 9+ sourcing countries, ensuring authentic brand provenance, competitive container pricing, and consistent stock availability.',
  },
  {
    key: 'import',
    title: 'Import and Distribution',
    img: 'images/stitch/home/image_2.png',
    desc: 'End-to-end container import coordination, customs clearance at Jeddah Islamic Port, and compliant regional distribution across Saudi Arabia.',
  },
  {
    key: 'wholesale',
    title: 'Wholesale Supply',
    img: 'images/stitch/products/image_1.png',
    desc: 'Reliable bulk and case-level wholesale fulfilment for supermarkets, hypermarkets, cash-and-carry outlets, and regional trade buyers.',
  },
  {
    key: 'warehousing',
    title: 'Warehousing',
    img: 'images/stitch/services/image_1.png',
    desc: '6+ dedicated, temperature-controlled storage facilities in Saudi Arabia designed to safeguard chocolate and confectionery quality year-round.',
  },
  {
    key: 'vansales',
    title: 'Van Sales',
    img: 'images/stitch/services/image_3.png',
    desc: '7+ active van sales routes delivering direct store-door replenishment and merchandising support across 3+ Saudi cities.',
  },
  {
    key: 'retail',
    title: 'Retail Operations',
    img: 'images/stitch/about/image_3.png',
    desc: 'Direct consumer retail presence through our flagship outlet in Jeddah, showcasing our imported confectionery portfolio.',
  },
];

const SUPPLY_STAGES = [
  {
    stage: 'Stage 01',
    title: 'Global Procurement',
    desc: 'Sourcing across 9+ countries with full export documentation and compliance.',
  },
  {
    stage: 'Stage 02',
    title: 'Jeddah Port Clearance',
    desc: '125+ containers delivered through streamlined customs and port handling.',
  },
  {
    stage: 'Stage 03',
    title: 'Climate Storage',
    desc: 'Managed inventory across 6+ temperature-controlled warehouses.',
  },
  {
    stage: 'Stage 04',
    title: 'Kingdom Delivery',
    desc: 'Wholesale dispatch and 7+ van sales routes serving 3+ Saudi cities.',
  },
];

export const ServicesPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeKey, setActiveKey] = useState<ServiceKey>('sourcing');
  const [imgFading, setImgFading] = useState(false);

  useStitchReveal(pageRef, false);

  const base = import.meta.env.BASE_URL;
  const currentService = SERVICES_LIST.find((s) => s.key === activeKey) ?? SERVICES_LIST[0];

  const handleSelect = (key: ServiceKey) => {
    if (key === activeKey) return;
    setImgFading(true);
    setTimeout(() => {
      setActiveKey(key);
      setImgFading(false);
    }, 160);
  };

  return (
    <div ref={pageRef}>
      {/* Framed Hero */}
      <section className="pt-5 pb-12 px-4 md:px-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-midnight-teal text-white min-h-[440px] md:min-h-[500px] flex items-end">
            <img
              src={`${base}images/stitch/services/image_1.png`}
              alt="Al FiFi distribution warehouse and logistics operations"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight-teal/95 via-midnight-teal/85 to-midnight-teal/40 md:bg-gradient-to-r md:from-midnight-teal/95 md:via-deep-petrol/85 md:to-midnight-teal/35" />
            <div className="relative z-10 max-w-3xl px-6 sm:px-12 md:px-16 py-14 md:py-16">
              <span className="inline-flex items-center bg-white/10 border border-white/15 text-soft-mint text-xs font-medium tracking-wider uppercase px-3.5 py-1.5 rounded-md mb-5">
                End-to-End Distribution
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-white mb-4">
                From sourcing to distribution.
              </h1>
              <p className="text-base md:text-lg text-white leading-relaxed max-w-2xl">
                Our specialised divisions bring together international sourcing, wholesale supply,
                warehousing, van sales and retail operations to serve the Saudi market.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Navigation System */}
      <section className="py-16 md:py-24 bg-slate-tint">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
              Specialised Divisions
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-charcoal">
              Six integrated divisions.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Service Selector */}
            <div
              className="lg:col-span-5 flex flex-col gap-2.5"
              role="tablist"
              aria-label="Business Activities"
            >
              {SERVICES_LIST.map((srv) => {
                const isActive = srv.key === activeKey;
                return (
                  <button
                    key={srv.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelect(srv.key)}
                    className={`text-left px-5 py-4 rounded-xl border font-medium flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-white border-primary-teal text-charcoal'
                        : 'bg-transparent border-border-subtle text-on-surface-variant hover:bg-white'
                    }`}
                  >
                    <span className="text-base md:text-lg">{srv.title}</span>
                    <span
                      className={`material-symbols-outlined text-deep-petrol text-lg transition-opacity ${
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

            {/* Selected Service Showcase */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-border-subtle p-6 md:p-8 flex flex-col gap-6">
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-tint">
                <img
                  src={`${base}${currentService.img}`}
                  alt={currentService.title}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    imgFading ? 'opacity-35' : 'opacity-100'
                  }`}
                />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl md:text-3xl font-medium text-charcoal">
                  {currentService.title}
                </h3>
                <p className="text-base text-on-surface-variant leading-relaxed">
                  {currentService.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supply Chain Journey (4-Step Bento Cards) */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
              Supply Chain
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-charcoal">
              How products move from origin to shelf.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUPPLY_STAGES.map((item) => (
              <div
                key={item.stage}
                className="bg-slate-tint rounded-2xl border border-border-subtle p-7 flex flex-col gap-2"
              >
                <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-2">
                  {item.stage}
                </span>
                <h3 className="text-lg font-medium text-charcoal">{item.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supplier Partnership Section */}
      <section className="py-16 md:py-24 bg-deep-petrol text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <p className="text-xs font-medium tracking-widest uppercase text-teal-bright">
                Supplier Partnerships
              </p>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white">
                Bring your brand to Saudi Arabia.
              </h2>
              <p className="text-base md:text-lg text-soft-mint/85 max-w-2xl leading-relaxed">
                We partner with international confectionery and packaged food manufacturers seeking
                an established, financially sound import and distribution partner in the Kingdom.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?enquiry=Supplier+Partnership#enquiry-form"
                  className="inline-flex items-center justify-center bg-primary hover:bg-white hover:text-deep-petrol text-white text-sm font-medium px-8 py-4 rounded-lg transition-colors"
                >
                  Become a Supplier
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-midnight-teal">
                <img
                  src={`${base}images/stitch/services/image_3.png`}
                  alt="Al FiFi branded distribution fleet"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
