import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_CONTACT, PRODUCT_CATEGORIES } from '../data/companyData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative bg-midnight-teal text-on-midnight-teal overflow-hidden pt-section-sm pb-gutter-2xl">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-8 right-0 left-0 flex justify-center opacity-5"
      >
        <span className="font-display text-[180px] leading-none tracking-tight text-soft-mint">
          AL FIFI
        </span>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-2xl pb-gutter-2xl border-b border-soft-mint/15">
          {/* Brand & Introduction */}
          <div className="md:col-span-4 flex flex-col gap-gutter-md">
            <img
              src={`${import.meta.env.BASE_URL}images/header-logo-dark.png`}
              alt="Al FiFi Trading Company"
              className="h-10 w-auto object-contain self-start"
            />
            <p className="font-body text-body-md text-soft-mint/75 text-pretty max-w-sm">
              Saudi Arabian importer and wholesale distributor of internationally recognised
              chocolates, confectionery and packaged food products, headquartered in Jeddah.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-sm text-primary-teal uppercase">Navigation</h3>
            <ul className="flex flex-col gap-gutter-sm font-label text-label-md text-soft-mint/85">
              <li>
                <Link to="/" className="hover:text-on-midnight-teal transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-on-midnight-teal transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-on-midnight-teal transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-on-midnight-teal transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-on-midnight-teal transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-sm text-primary-teal uppercase">Categories</h3>
            <ul className="flex flex-col gap-gutter-sm font-label text-label-md text-soft-mint/85">
              {PRODUCT_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/products#${cat.id}`}
                    className="hover:text-on-midnight-teal transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Headquarters */}
          <div className="md:col-span-3 flex flex-col gap-gutter-md">
            <h3 className="font-label text-label-sm text-primary-teal uppercase">Headquarters</h3>
            <p className="font-body text-label-md text-soft-mint/80 leading-relaxed">
              Al FiFi Trading Company Modern Stores, King Faisal Street, Al Mahjar District, Jeddah,
              Saudi Arabia
            </p>
            <div className="flex flex-col gap-gutter-xs font-label text-label-md text-soft-mint/90">
              <a
                href={COMPANY_CONTACT.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-teal transition-colors tabular-nums"
              >
                WhatsApp: {COMPANY_CONTACT.whatsappDisplay}
              </a>
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="hover:text-primary-teal transition-colors"
              >
                {COMPANY_CONTACT.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs font-label text-label-md text-soft-mint/80">
              <a
                href={COMPANY_CONTACT.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-teal transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={COMPANY_CONTACT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-teal transition-colors"
              >
                Instagram
              </a>
              <a
                href={COMPANY_CONTACT.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary-teal transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-label text-label-md text-soft-mint/60">
          <span>© 2026 Al FiFi Trading Company. All rights reserved.</span>
          <span>Jeddah, Kingdom of Saudi Arabia</span>
        </div>
      </div>
    </footer>
  );
};
