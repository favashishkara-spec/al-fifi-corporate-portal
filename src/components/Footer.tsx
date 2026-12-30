import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const base = import.meta.env.BASE_URL;

  return (
    <footer className="bg-midnight-teal text-white pt-16 pb-10">
      <div className="max-w-[1360px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5">
            <img
              src={`${base}images/stitch/asset_2.png`}
              alt="Al FiFi Trading Company"
              className="h-9 w-auto object-contain mb-4"
            />
            <p className="text-sm text-soft-mint/80 max-w-sm leading-relaxed">
              Saudi Arabian importer and wholesale distributor of internationally recognised
              chocolates, confectionery and packaged food products, headquartered in Jeddah.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium tracking-widest uppercase text-teal-bright mb-4">
              Navigation
            </p>
            <ul className="flex flex-col gap-2.5 text-sm text-soft-mint/80">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium tracking-widest uppercase text-teal-bright mb-4">
              Jeddah Headquarters
            </p>
            <p className="text-sm text-soft-mint/80 leading-relaxed mb-3">
              Al FiFi Trading Company Modern Stores, King Faisal Street, Al Mahjar District, Jeddah,
              Saudi Arabia
            </p>
            <p className="text-sm text-soft-mint/80">WhatsApp: +966 53 005 3668</p>
            <p className="text-sm text-soft-mint/80">Email: foodfeefee@gmail.com</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-soft-mint/70">
          <span>© 2026 Al FiFi Trading Company. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://www.linkedin.com/company/al-fifi-trading-company/home/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://www.instagram.com/fifitradingcompany/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/p/Al-FIFI-Trading-CO-61581986474538/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 -mb-10 overflow-hidden select-none pointer-events-none" aria-hidden="true">
        <svg
          viewBox="0 0 1000 190"
          className="w-full max-w-[1200px] mx-auto h-24 sm:h-36 md:h-48 block text-soft-mint/[0.09]"
          preserveAspectRatio="xMidYMax meet"
        >
          <text
            x="500"
            y="205"
            textAnchor="middle"
            fill="currentColor"
            fontFamily="Poppins, sans-serif"
            fontWeight="600"
            fontSize="250"
            letterSpacing="18"
          >
            FIFI
          </text>
        </svg>
      </div>
    </footer>
  );
};
