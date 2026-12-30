import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SERVICE_DIVISIONS } from '../data/companyData';
import { EnquiryClosing } from '../components/EnquiryClosing';
import { useGsapReveal } from '../hooks/useGsapReveal';

export const ServicesPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useGsapReveal(pageRef);

  const activeService = SERVICE_DIVISIONS[activeServiceIdx];

  return (
    <div ref={pageRef}>
      {/* Hero */}
      <section className="relative bg-[#002B2C] text-white pt-40 pb-24 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img
            src={`${import.meta.env.BASE_URL}images/jeddah-port.jpg`}
            alt="International shipping and import operations at Jeddah Islamic Port"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#002B2C]/80 via-[#002B2C]/85 to-[#002B2C]" />
        </div>

        <div className="relative z-10 container-editorial">
          <div className="max-w-3xl">
            <h1 className="display-hero text-white">
              From sourcing
              <br />
              to distribution.
            </h1>
            <p className="body-editorial text-[#DFF5F1]/85 mt-7 max-w-2xl">
              Our specialised divisions bring together international sourcing, wholesale supply,
              warehousing, van sales and retail operations to serve the Saudi market.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Service Navigation System */}
      <section className="bg-white section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Interactive Division Selector */}
            <div className="lg:col-span-5 flex flex-col">
              {SERVICE_DIVISIONS.map((service, index) => {
                const isActive = index === activeServiceIdx;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveServiceIdx(index)}
                    className={`group text-left py-6 border-b border-[#172524]/12 transition-colors ${
                      index === 0 ? 'border-t border-t-[#172524]/12' : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`text-[clamp(1.25rem,1.85vw,1.75rem)] tracking-[-0.02em] transition-colors duration-300 ${
                          isActive
                            ? 'text-[#003B3B] font-medium'
                            : 'text-[#172524]/45 group-hover:text-[#172524]/80 font-normal'
                        }`}
                      >
                        {service.title}
                      </span>
                      <span
                        className={`text-xs tracking-[0.12em] transition-opacity ${
                          isActive ? 'text-[#009D9A] opacity-100' : 'opacity-0'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>

                    {isActive && (
                      <div className="mt-3 space-y-2">
                        <p className="text-[14px] font-medium text-[#009D9A]">
                          {service.subtitle}
                        </p>
                        <p className="text-[15px] leading-[1.7] text-[#172524]/75">
                          {service.description}
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right: Dynamic Large Photography */}
            <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-6">
              <div className="image-zoom-frame relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#002B2C]/10">
                {SERVICE_DIVISIONS.map((service, index) => (
                  <img
                    key={service.id}
                    src={service.image}
                    alt={service.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                      index === activeServiceIdx ? 'opacity-100 z-10' : 'opacity-0 z-0'
                    }`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#172524]/12">
                <p className="text-[14px] text-[#172524]/65">{activeService.metrics}</p>
                <Link
                  to={`/contact?type=Distribution%20Enquiry`}
                  className="text-[15px] font-medium text-[#003B3B] hover:text-[#009D9A] transition-colors"
                >
                  Enquire about {activeService.title}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supply-Chain Journey */}
      <section className="bg-[#F8F7F3] section-space">
        <div className="container-editorial">
          <div className="max-w-2xl mb-16" data-reveal>
            <h2 className="display-section text-[#172524]">
              From international manufacturers to Saudi retail shelves.
            </h2>
          </div>

          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-t border-[#172524]/15 pt-12"
            data-reveal
          >
            <div className="space-y-3">
              <span className="label-editorial text-[#009D9A]">Stage 01</span>
              <h3 className="text-xl font-medium text-[#172524]">Global Procurement</h3>
              <p className="text-[15px] leading-[1.7] text-[#172524]/75">
                Direct sourcing from 25+ international suppliers across 9+ countries.
              </p>
            </div>
            <div className="space-y-3">
              <span className="label-editorial text-[#009D9A]">Stage 02</span>
              <h3 className="text-xl font-medium text-[#172524]">Jeddah Port Clearance</h3>
              <p className="text-[15px] leading-[1.7] text-[#172524]/75">
                125+ containers cleared and inspected with full Saudi regulatory compliance.
              </p>
            </div>
            <div className="space-y-3">
              <span className="label-editorial text-[#009D9A]">Stage 03</span>
              <h3 className="text-xl font-medium text-[#172524]">6+ Warehouses</h3>
              <p className="text-[15px] leading-[1.7] text-[#172524]/75">
                Structured inventory storage protecting delicate chocolates and packaged foods.
              </p>
            </div>
            <div className="space-y-3">
              <span className="label-editorial text-[#009D9A]">Stage 04</span>
              <h3 className="text-xl font-medium text-[#172524]">Van Sales &amp; Retail</h3>
              <p className="text-[15px] leading-[1.7] text-[#172524]/75">
                7+ van sales routes delivering across 3+ cities to wholesale and retail shelves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Supplier Partnership Section */}
      <section className="bg-white section-space">
        <div className="container-editorial">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6" data-reveal>
              <h2 className="display-section text-[#172524]">
                Bring your brand to Saudi Arabia.
              </h2>
              <p className="body-editorial text-[#172524]/75 max-w-xl">
                We partner with international confectionery and FMCG manufacturers seeking reliable
                importation, warehousing, and wholesale reach across the Kingdom.
              </p>
              <div className="pt-2">
                <Link
                  to="/contact?type=Supplier%20Partnership"
                  className="inline-flex items-center justify-center px-7 py-3.5 text-[15px] font-medium rounded-[6px] bg-[#003B3B] text-white hover:bg-[#009D9A] transition-colors duration-300"
                >
                  Become a Supplier
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5" data-reveal>
              <div className="image-zoom-frame aspect-[4/3] w-full overflow-hidden rounded-[8px]">
                <img
                  src={`${import.meta.env.BASE_URL}images/retail-shelf.jpg`}
                  alt="International confectionery brands merchandised in Saudi retail"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <EnquiryClosing />
    </div>
  );
};
