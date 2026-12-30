import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useGsapReveal } from '../hooks/useGsapReveal';

const STORY_STATS = [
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
  useGsapReveal(pageRef);

  return (
    <div ref={pageRef}>
      {/* Editorial Hero */}
      <section className="relative min-h-[716px] bg-midnight-teal text-on-midnight-teal flex items-end overflow-hidden">
        <img
          src={`${import.meta.env.BASE_URL}images/about-hero.png`}
          alt="Jeddah waterfront and commercial skyline at twilight"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-teal/95 via-deep-petrol/65 to-midnight-teal/75" />
        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-gutter-lg md:px-page-margin pt-36 pb-gutter-2xl">
          <div className="max-w-3xl flex flex-col gap-gutter-md">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-midnight-teal text-balance">
              Our story. Our journey.
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-soft-mint/90 max-w-2xl text-pretty">
              Founded in 2018 and headquartered in Jeddah, Al FiFi Trading Company specialises in
              importing and distributing premium chocolates, confectionery and packaged food
              products across Saudi Arabia.
            </p>
          </div>
        </div>
      </section>

      {/* Company Introduction & Journey */}
      <section className="bg-surface text-on-surface py-section-sm md:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-start">
            <div className="lg:col-span-5" data-reveal>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Established in Jeddah. Built for scale across the Kingdom.
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg" data-reveal>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                Al FiFi Trading Company is a leading importer and wholesale distributor of premium
                chocolates and packaged food products in Saudi Arabia. With a strong presence in the
                wholesale market, we achieved a turnover of SAR 115 million (INR 260 crore) in the
                last financial year.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Operating through seven specialised divisions—spanning import and export, B2B
                wholesale distribution, dedicated van sales supply, and retail operations—our
                approach remains straightforward: source the finest international brands, deliver
                with efficiency, and build lasting commercial value for partners across every
                channel.
              </p>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                As part of our ongoing expansion, we are extending operations into new regions,
                growing our branded delivery fleet, and establishing additional retail outlets
                toward a revenue milestone of INR 500 crore.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-warm-ivory text-on-warm-ivory py-section-sm md:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl">
            <div
              className="lg:col-span-6 flex flex-col gap-gutter-md pb-gutter-xl lg:pb-0 lg:pr-gutter-2xl border-b lg:border-b-0 lg:border-r border-outline-variant"
              data-reveal
            >
              <span className="font-label text-label-sm text-primary uppercase">Our Vision</span>
              <h3 className="font-headline text-headline-md text-charcoal text-balance">
                Global confectionery excellence by 2030.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                By 2030, Al FiFi Trading Company aspires to become one of the most respected and
                enduring leaders in the distribution of premium confectionery and gourmet food
                products in Saudi Arabia. We are dedicated to building long-term partnerships,
                delivering competitive value, and creating meaningful employment opportunities
                across the markets we serve.
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:pl-gutter-lg" data-reveal>
              <span className="font-label text-label-sm text-primary uppercase">Our Mission</span>
              <h3 className="font-headline text-headline-md text-charcoal text-balance">
                Global quality, local expertise.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Our mission is to bring the world’s finest chocolates and FMCG products to our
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
      <section className="bg-surface text-on-surface py-section-sm md:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-section-sm">
          {/* International Sourcing & Warehousing */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            <div className="lg:col-span-7" data-reveal>
              <div className="aspect-[16/10] rounded-lg overflow-hidden bg-surface-container">
                <img
                  src={`${import.meta.env.BASE_URL}images/about-warehouse.png`}
                  alt="Temperature-controlled distribution warehouse in Jeddah"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg" data-reveal>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                International sourcing &amp; temperature-controlled warehousing.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Working directly with over 25 international suppliers across more than 9 countries,
                we manage containerised imports into Jeddah and maintain 6+ dedicated warehouses to
                protect product integrity from port arrival to dispatch.
              </p>
            </div>
          </div>

          {/* Distribution Infrastructure & Retail Operations */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-2xl items-center">
            <div className="lg:col-span-5 flex flex-col gap-gutter-lg order-2 lg:order-1" data-reveal>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-charcoal text-balance">
                Fleet distribution &amp; retail operations.
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Beyond bulk wholesale, our 7+ van sales routes deliver directly to supermarkets,
                hypermarkets, and neighbourhood stores across 3+ Saudi cities, complemented by our
                flagship retail outlet in Jeddah.
              </p>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2" data-reveal>
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-container">
                <img
                  src={`${import.meta.env.BASE_URL}images/about-retail.png`}
                  alt="Modern supermarket confectionery shelving stocked by Al FiFi"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Verified Company Statistics */}
      <section className="bg-deep-petrol text-on-deep-petrol py-section-sm md:py-section">
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
          <div className="max-w-2xl mb-gutter-2xl" data-reveal>
            <h2 className="font-headline text-headline-xl-mobile md:text-headline-xl text-on-deep-petrol text-balance">
              Our story so far.
            </h2>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-gutter-xl gap-y-gutter-2xl border-t border-soft-mint/20 pt-gutter-2xl"
            data-reveal
          >
            {STORY_STATS.map((item) => (
              <div key={item.label} className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary-teal tabular-nums">
                  {item.value}
                </span>
                <span className="font-label text-label-md text-soft-mint/85">{item.label}</span>
              </div>
            ))}
          </div>

          <div
            className="mt-gutter-2xl pt-gutter-2xl border-t border-soft-mint/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-lg"
            data-reveal
          >
            <p className="font-body text-body-lg text-soft-mint/90 max-w-xl text-pretty">
              Ready to partner with an established Jeddah-based FMCG distributor?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-gutter-xl py-3.5 rounded transition-colors duration-state-change hover:bg-primary-teal hover:text-on-primary-teal shrink-0"
            >
              Start a Business Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
