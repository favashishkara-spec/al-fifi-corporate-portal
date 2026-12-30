import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCT_CATEGORIES } from '../data/companyData';
import { PORTFOLIO_BRANDS } from '../components/BrandLogos';
import { EnquiryClosing } from '../components/EnquiryClosing';
import { useGsapReveal } from '../hooks/useGsapReveal';

export const ProductsPage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  useGsapReveal(pageRef);

  return (
    <div ref={pageRef}>
      {/* Editorial Light Header */}
      <section className="bg-[#F8F7F3] pt-40 pb-20 lg:pt-48 lg:pb-24">
        <div className="container-editorial">
          <div className="max-w-3xl">
            <h1 className="display-hero text-[#172524]">Our product portfolio.</h1>
            <p className="body-editorial text-[#172524]/75 mt-6 max-w-2xl">
              Discover a carefully selected portfolio of internationally recognised chocolates,
              confectionery, snacks and packaged food products for the Saudi wholesale market.
            </p>
          </div>
        </div>
      </section>

      {/* Full-Width Cinematic Product Cover */}
      <section className="bg-[#F8F7F3] pb-16">
        <div className="container-editorial">
          <div className="image-zoom-frame aspect-[16/7.5] w-full overflow-hidden rounded-[8px]">
            <img
              src={`${import.meta.env.BASE_URL}images/cat-chocolates.jpg`}
              alt="Curated international chocolates and confectionery portfolio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Four Art-Directed Category Experiences */}
      <section className="bg-white section-space">
        <div className="container-editorial space-y-28 lg:space-y-36">
          {PRODUCT_CATEGORIES.map((category, index) => {
            const isReversed = index % 2 === 1;
            return (
              <article
                key={category.id}
                id={category.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center scroll-mt-28"
                data-reveal
              >
                <div className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="image-zoom-frame aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#F8F7F3]">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-5 space-y-6 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <span className="label-editorial text-[#009D9A]">0{index + 1}</span>
                  <h2 className="display-secondary text-[#172524]">{category.name}</h2>
                  <p className="body-editorial text-[#172524]/75">{category.editorialDesc}</p>

                  <ul className="space-y-2.5 pt-2 border-t border-[#172524]/12 text-[15px] text-[#172524]/80">
                    {category.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#009D9A] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <p className="text-[12px] tracking-[0.08em] uppercase text-[#172524]/50 mb-2">
                      Selected Brands
                    </p>
                    <p className="text-[14px] text-[#003B3B] font-medium">
                      {category.featuredBrands.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-3">
                    <Link
                      to={`/contact?type=Wholesale%20Pricing&category=${encodeURIComponent(category.name)}`}
                      className="inline-flex items-center justify-center px-6 py-3 text-[15px] font-medium rounded-[6px] bg-[#003B3B] text-white hover:bg-[#009D9A] transition-colors duration-300"
                    >
                      Request Wholesale Pricing
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* International Brand Logos */}
      <section className="bg-[#F8F7F3] section-space">
        <div className="container-editorial">
          <div className="max-w-2xl" data-reveal>
            <h2 className="display-section text-[#172524]">Original international brands.</h2>
            <p className="body-editorial text-[#172524]/75 mt-5">
              We supply 50+ branded products and over 1,000+ SKUs across Saudi Arabia. Contact our
              wholesale desk for brand-specific availability and carton specifications.
            </p>
          </div>

          <div
            className="mt-16 pt-14 border-t border-[#172524]/10 grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-14 items-center justify-items-center"
            data-reveal
          >
            {PORTFOLIO_BRANDS.map((brand) => (
              <div
                key={brand.name}
                className="flex items-center justify-center w-full py-2"
                title={brand.name}
              >
                {brand.renderLogo()}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquiryClosing
        headline="Need wholesale pricing?"
        description="Share your required categories, brands, or volume estimates and our Jeddah wholesale team will prepare a tailored quotation."
      />
    </div>
  );
};
