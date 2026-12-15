import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brandConfig';

interface NavbarProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Products', href: '#products', id: 'products' },
  { label: 'Our Work', href: '#work', id: 'work' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onRequestQuote }) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F7F3EB]/95 backdrop-blur-md border-b border-[#DED7CA] shadow-[0_1px_0_rgba(20,20,19,0.04)]'
            : 'bg-[#F7F3EB]/80 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04D1C] rounded-md py-1"
          >
            <img
              src={BRAND_CONFIG.crestLogoPath}
              alt="Branding Gal Crest"
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full object-cover border border-[#C49A45]/50"
            />
            <span className="font-display text-lg font-bold tracking-tight text-[#141413]">
              Branding Gal
            </span>
          </a>

          {/* Zone 2: Clean single-line text navigation links with active scroll-spy */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5C5A55]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#E04D1C] after:transition-transform after:duration-200 after:origin-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04D1C] rounded ${
                    isActive
                      ? 'text-[#141413] font-semibold after:scale-x-100'
                      : 'hover:text-[#141413] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onRequestQuote}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#141413] hover:bg-[#E04D1C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#E04D1C]"
            >
              Request a Quote
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DED7CA] bg-white text-[#141413] hover:bg-[#EFEAE0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E04D1C]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Compact Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          drawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!drawerOpen}
      >
        <div
          className="absolute inset-0 bg-[#141413]/50 backdrop-blur-xs"
          onClick={() => setDrawerOpen(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-full max-w-[300px] bg-[#F7F3EB] text-[#141413] border-l border-[#DED7CA] flex flex-col justify-between p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-[#DED7CA]">
              <div className="flex items-center gap-2.5">
                <img
                  src={BRAND_CONFIG.crestLogoPath}
                  alt="Branding Gal Crest"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-[#C49A45]/50"
                />
                <span className="font-display text-base font-bold text-[#141413]">
                  Branding Gal
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#DED7CA] bg-white text-[#141413] hover:bg-[#EFEAE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1" aria-label="Mobile Navigation Links">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`min-h-[44px] flex items-center justify-between px-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#141413] text-white'
                        : 'text-[#141413] hover:bg-[#EFEAE0]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-[#DED7CA]">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onRequestQuote();
              }}
              className="w-full min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-[#E04D1C] hover:bg-[#C84014] rounded-lg transition-colors cursor-pointer"
            >
              Request a Quote
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
