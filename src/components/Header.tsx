import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'Services', path: '/services' },
  { label: 'Contact Us', path: '/contact' },
];

export const Header: React.FC = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const base = import.meta.env.BASE_URL;

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border-subtle transition-shadow duration-300 ${
          scrolled ? 'shadow-md' : ''
        }`}
      >
        <div
          id="scroll-progress"
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-fifi-teal origin-left scale-x-0 pointer-events-none"
        />
        <div className="max-w-[1360px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-6">
          <Link
            to="/"
            className="flex items-center shrink-0"
            aria-label="Al FiFi Trading Company Home"
          >
            <img
              src={`${base}images/stitch/asset_1.png`}
              alt="Al FiFi Trading Company"
              className="h-9 w-auto object-contain"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-sm transition-colors pb-1 border-b-2 ${
                    isActive
                      ? 'font-medium text-deep-petrol border-primary-teal'
                      : 'font-normal text-charcoal-muted hover:text-deep-petrol border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact#enquiry-form"
              className="hidden sm:inline-flex items-center justify-center bg-deep-petrol hover:bg-midnight-teal text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors"
            >
              Request a Quote
            </Link>
            <button
              id="mobile-menu-open"
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border-subtle text-charcoal"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 bg-midnight-teal text-white flex flex-col justify-between p-8 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <img
              src={`${base}images/stitch/asset_2.png`}
              alt="Al FiFi Trading Company"
              className="h-9 w-auto object-contain"
            />
            <button
              id="mobile-menu-close"
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/20 text-white"
            >
              <span className="material-symbols-outlined text-xl" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <nav className="flex flex-col gap-5" aria-label="Mobile Navigation Links">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`text-3xl font-medium transition-colors ${
                    isActive ? 'text-teal-bright' : 'text-white hover:text-teal-bright'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-6 border-t border-white/15">
            <Link
              to="/contact#enquiry-form"
              className="w-full inline-flex items-center justify-center bg-primary text-white text-sm font-medium py-3.5 rounded-lg"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
