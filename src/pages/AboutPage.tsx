import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useStitchReveal } from '../hooks/useStitchReveal';

const COMPANY_NUMBERS = [
  { value: '50+', label: 'Employees' },
  { value: '7+', label: 'Van Sales Operations' },
  { value: '6+', label: 'Warehouses' },
  { value: '3+', label: 'Cities' },
  { value: '1', label: 'Retail Outlet' },
  { value: '125+', label: 'Containers Delivered' },
  { value: '9+', label: 'Sourcing Countries' },
  { value: '25+', label: 'International Suppliers' },
  { value: '50+', label: 'Branded Products' },
  { value: '1,000+', label: 'SKUs' },
];

export const AboutPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  useStitchReveal(pageRef, true);

  const base = import.meta.env.BASE_URL;

  return (
    <div ref={pageRef}>
      {/* Framed Hero */}
      <section className="pt-5 pb-12 px-4 md:px-8">
        <div className="max-w-[1360px] mx-auto">
          <div className="relative rounded-2xl overflow-hidden bg-midnight-teal text-white min-h-[440px] md:min-h-[500px] flex items-end">
            <img
              src={`${base}images/stitch/about/image_1.png`}
              alt="Jeddah waterfront and commercial skyline at twilight"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-midnight-teal/95 via-deep-petrol/75 to-midnight-teal/30" />
            <div className="relative z-10 max-w-3xl px-6 sm:px-12 md:px-16 py-14 md:py-16">
              <span className="inline-flex items-center bg-white/10 border border-white/15 text-soft-mint text-xs font-medium tracking-wider uppercase px-3.5 py-1.5 rounded-md mb-5">
                About Al FiFi · Est. 2018
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-tight text-white mb-4">
                Our story. Our journey.
              </h1>
              <p className="text-base md:text-lg text-soft-mint/90 leading-relaxed max-w-2xl">
                Founded in 2018 and headquartered in Jeddah, Al FiFi Trading Company specialises in
                importing and distributing premium chocolates, confectionery and packaged food
                products across Saudi Arabia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction & Journey */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol mb-3">
                Corporate Overview
              </p>
              <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-charcoal leading-tight">
                Established in Jeddah. Built for scale across the Kingdom.
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-5 text-base text-on-surface-variant leading-relaxed">
              <p className="text-lg text-charcoal">
                Al FiFi Trading Company is a leading importer and wholesale distributor of premium
                chocolates and packaged food products in Saudi Arabia. With a strong presence in the
                wholesale market, we achieved a turnover of SAR 115 million (INR 260 crore) in the
                last financial year.
              </p>
              <p>
                Operating through seven specialised divisions—spanning import and export, B2B
                wholesale distribution, dedicated van sales supply, and retail operations—our
                approach remains straightforward: source the finest international brands, deliver
                with efficiency, and build lasting commercial value for partners across every
                channel.
              </p>
              <p>
                As part of our ongoing expansion, we are extending operations into new regions,
                growing our branded delivery fleet, and establishing additional retail outlets
                toward a revenue milestone of INR 500 crore.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Bento Cards */}
      <section className="py-16 md:py-24 bg-slate-tint">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-border-subtle p-8 md:p-10 flex flex-col gap-4">
              <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Our Vision
              </span>
              <h3 className="text-2xl md:text-3xl font-medium text-charcoal">
                Global confectionery excellence by 2030.
              </h3>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                By 2030, Al FiFi Trading Company aspires to become one of the most respected and
                enduring leaders in the distribution of premium confectionery and gourmet food
                products in Saudi Arabia. We are dedicated to building long-term partnerships,
                delivering competitive value, and creating meaningful employment opportunities across
                the markets we serve.
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-border-subtle p-8 md:p-10 flex flex-col gap-4">
              <span className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Our Mission
              </span>
              <h3 className="text-2xl md:text-3xl font-medium text-charcoal">
                Global quality, local expertise.
              </h3>
              <p className="text-sm md:text-base text-on-surface-variant leading-relaxed">
                Our mission is to bring the world&apos;s finest chocolates and FMCG products to our
                clients—delivering exceptional quality, competitive pricing, and personalised
                service. With fast, reliable delivery as a core strength, we prioritise
                customer-focused trading and lasting supplier relationships in an evolving retail
                landscape.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Infrastructure Narrative */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 flex flex-col gap-16 md:gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-border-subtle bg-slate-tint">
                <img
                  src={`${base}images/stitch/about/image_2.png`}
                  alt="Temperature-controlled distribution warehouse in Jeddah"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Warehousing &amp; Imports
              </p>
              <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
                International sourcing &amp; temperature-controlled warehousing.
              </h3>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Working directly with over 25 international suppliers across more than 9 countries,
                we manage containerised imports into Jeddah and maintain 6+ dedicated warehouses to
                protect product integrity from port arrival to dispatch.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 flex flex-col gap-4 order-2 lg:order-1">
              <p className="text-xs font-medium tracking-widest uppercase text-deep-petrol">
                Fleet &amp; Retail
              </p>
              <h3 className="text-3xl md:text-4xl font-medium tracking-tight text-charcoal">
                Fleet distribution &amp; retail operations.
              </h3>
              <p className="text-base text-on-surface-variant leading-relaxed">
                Beyond bulk wholesale, our 7+ van sales routes deliver directly to supermarkets,
                hypermarkets, and neighbourhood stores across 3+ Saudi cities, complemented by our
                flagship retail outlet in Jeddah.
              </p>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-border-subtle bg-slate-tint">
                <img
                  src={`${base}images/stitch/about/image_3.png`}
                  alt="Modern supermarket confectionery shelving stocked by Al FiFi"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Verified Company Statistics */}
      <section className="py-16 md:py-24 bg-deep-petrol text-white">
        <div className="max-w-[1360px] mx-auto px-5 md:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium tracking-widest uppercase text-teal-bright mb-3">
              By The Numbers
            </p>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight text-white">
              Our story so far.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
            {COMPANY_NUMBERS.map((stat) => (
              <div
                key={stat.label}
                className="bg-midnight-teal/70 border border-white/10 rounded-2xl p-6 flex flex-col gap-1"
              >
                <span className="text-3xl md:text-4xl font-medium text-teal-bright tabular-nums">
                  {stat.value}
                </span>
                <span className="text-sm text-soft-mint/85">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-10 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <p className="text-lg text-soft-mint/90 max-w-xl">
              Ready to partner with an established Jeddah-based FMCG distributor?
            </p>
            <Link
              to="/contact#enquiry-form"
              className="inline-flex items-center justify-center bg-primary hover:bg-white hover:text-deep-petrol text-white text-sm font-medium px-8 py-3.5 rounded-lg transition-colors shrink-0"
            >
              Start a Business Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
