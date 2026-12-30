import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useStitchReveal } from '../hooks/useStitchReveal';

const FEATURED_DIVISIONS = [
  {
    badge: '01 · International Sourcing',
    title: 'Global Brand Procurement',
    desc: 'Direct partnerships with 25+ international suppliers across 9+ countries for authentic European confectionery.',
    img: 'images/stitch/services/image_2.png',
    alt: 'Jeddah Islamic Port container terminal',
  },
  {
    badge: '02 · Van Sales Fleet',
    title: 'Direct Store Replenishment',
    desc: '7+ active branded van sales routes delivering scheduled stock to supermarkets and retailers across Saudi Arabia.',
    img: 'images/stitch/services/image_3.png',
    alt: 'Al FiFi branded van sales fleet at distribution dock',
  },
];

const SECONDARY_DIVISIONS = [
  {
    eyebrow: '03 · Customs',
    title: 'Import & Distribution',
    desc: '125+ containers cleared into Jeddah Port with full SFDA compliance.',
    img: 'images/stitch/about/image_1.png',
    alt: 'Jeddah port and commercial skyline',
  },
  {
    eyebrow: '04 · B2B',
    title: 'Wholesale Supply',
    desc: 'Bulk case allocations across 1,000+ active branded confectionery SKUs.',
    img: 'images/stitch/products/image_1.png',
    alt: 'Wholesale chocolates and confectionery assortment',
  },
  {
    eyebrow: '05 · Cold Chain',
    title: 'Warehousing',
    desc: '6+ climate-controlled storage hubs protecting chocolates year-round.',
    img: 'images/stitch/services/image_1.png',
    alt: 'Temperature-controlled warehouse racking',
  },
  {
    eyebrow: '06 · Retail',
    title: 'Retail Operations',
    desc: 'Jeddah flagship store showcasing our full international collection.',
    img: 'images/stitch/about/image_3.png',
    alt: 'Modern supermarket confectionery shelving',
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
  useStitchReveal(pageRef, false);

  const base = import.meta.env.BASE_URL;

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

      {/* Specialised Divisions — Asymmetric Bento Showcase */}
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

          {/* Top 2 Large Dark Photo Bento Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {FEATURED_DIVISIONS.map((div) => (
              <div
                key={div.title}
                className="relative rounded-2xl overflow-hidden min-h-[300px] md:min-h-[340px] bg-midnight-teal text-white flex items-end fifi-card-lift"
              >
                <img
                  src={`${base}${div.img}`}
                  alt={div.alt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-teal/95 via-midnight-teal/55 to-transparent" />
                <div className="relative z-10 p-7 md:p-8">
                  <span className="inline-block bg-deep-petrol/85 backdrop-blur-sm border border-white/15 text-soft-mint text-xs font-medium px-3 py-1 rounded-md mb-3">
                    {div.badge}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-medium text-white mb-2">{div.title}</h3>
                  <p className="text-sm text-soft-mint/90 leading-relaxed max-w-lg">{div.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom 4 Light Editorial Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SECONDARY_DIVISIONS.map((div) => (
              <div
                key={div.title}
                className="bg-white rounded-2xl border border-border-subtle overflow-hidden flex flex-col fifi-card-lift"
              >
                <div className="aspect-[16/10] bg-midnight-teal overflow-hidden">
                  <img
                    src={`${base}${div.img}`}
                    alt={div.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex flex-col gap-2">
                  <span className="text-xs font-medium tracking-wider uppercase text-deep-petrol">
                    {div.eyebrow}
                  </span>
                  <h3 className="text-xl font-medium text-charcoal">{div.title}</h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{div.desc}</p>
                </div>
              </div>
            ))}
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
