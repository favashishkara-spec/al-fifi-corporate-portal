import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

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

  const hasDarkHero = pathname === '/' || pathname === '/about' || pathname === '/services';
  const useLightText = hasDarkHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        id="site-header"
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-state-change ease-state-change ${
          useLightText
            ? 'bg-transparent text-on-deep-petrol'
            : 'bg-surface text-charcoal border-b border-outline-variant'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-gutter-lg md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal rounded-sm"
            aria-label="Al FiFi Trading Company Home"
          >
            <img
              src={useLightText ? `${import.meta.env.BASE_URL}images/header-logo-dark.png` : `${import.meta.env.BASE_URL}images/header-logo-light.png`}
              alt="Al FiFi Trading Company"
              className="h-10 w-auto object-contain self-start"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-gutter-xl" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-label text-label-md pb-1 border-b-2 transition-colors duration-state-change ${
                    isActive
                      ? 'border-primary-teal'
                      : 'opacity-85 hover:opacity-100 border-transparent hover:border-primary-teal'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-md">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-2.5 rounded transition-colors duration-state-change ease-state-change hover:bg-deep-petrol focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal"
            >
              Request a Quote
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline/40 transition-colors duration-state-change"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-50 bg-midnight-teal text-on-midnight-teal flex flex-col justify-between p-gutter-xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div className="flex items-center justify-between">
            <img
              src={`${import.meta.env.BASE_URL}images/header-logo-dark.png`}
              alt="Al FiFi Trading Company"
              className="h-10 w-auto object-contain self-start"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="inline-flex items-center justify-center w-10 h-10 rounded border border-soft-mint/30 text-on-midnight-teal"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-gutter-lg" aria-label="Mobile Navigation Links">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`font-headline text-headline-lg-mobile transition-colors ${
                    isActive
                      ? 'text-primary-teal'
                      : 'text-on-midnight-teal hover:text-primary-teal'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-gutter-lg border-t border-outline/20">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center bg-primary text-on-primary font-label text-label-lg px-gutter-lg py-3 rounded"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
