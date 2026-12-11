import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../data/companyData';
import { Logo } from './Logo';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0);

      const sectionIds = NAV_LINKS.map((item) => item.href.replace('#', ''));
      let current = '#home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_10px_35px_rgba(8,21,41,0.08)] border-b border-slate-200'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-200/80'
      }`}
    >
      {/* Precision Scroll Progress Indicator */}
      <div className="h-[3px] w-full bg-slate-200/70 overflow-hidden" aria-hidden="true">
        <div
          className="h-full bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#DC2626] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      {/* Top Precision Corporate Strip */}
      <div className="hidden lg:block bg-[#050D1A] text-slate-300 text-xs py-2 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-semibold text-sky-300 tracking-wide">
              <ShieldCheck className="w-3.5 h-3.5 text-[#DC2626]" />
              {COMPANY_INFO.tagline}
            </span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-400">Manapparai, Trichy, Tamil Nadu</span>
          </div>

          <div className="flex items-center gap-5">
            <span className="font-mono-tech text-[11px] text-slate-300">
              GSTIN: <strong className="text-white">{COMPANY_INFO.gstin}</strong>
            </span>
            <span className="text-slate-600">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover:text-sky-300 transition-colors font-medium"
            >
              {COMPANY_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[74px]">
          <a
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-lg"
            aria-label="Sri Kumaran Electrical Works Home"
          >
            <Logo variant="light" compact />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'text-[#081529] font-semibold bg-slate-100'
                      : 'text-slate-600 hover:text-[#081529] hover:bg-slate-50'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] bg-[#DC2626] rounded-full transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Cluster */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#081529] text-[#081529] text-sm font-semibold transition-colors"
            >
              <span>Enquire</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" />
            </a>
            <a
              href={`tel:${COMPANY_INFO.phones[0].raw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98]"
            >
              <Phone className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={`tel:${COMPANY_INFO.phones[0].raw}`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#DC2626] text-white text-xs font-semibold shadow-sm"
              aria-label={`Call ${COMPANY_INFO.phones[0].display}`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-lg text-[#081529] hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-white border-t border-slate-200 ${
          mobileMenuOpen ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-4 py-4 space-y-1" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#081529] text-white font-semibold'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#081529]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 mt-3 border-t border-slate-200 space-y-2.5">
            <div className="grid grid-cols-2 gap-2">
              <a
                href={`tel:${COMPANY_INFO.phones[0].raw}`}
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#DC2626] text-white text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5" />
                {COMPANY_INFO.phones[0].display}
              </a>
              <a
                href={`tel:${COMPANY_INFO.phones[1].raw}`}
                onClick={closeMobileMenu}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#081529] text-white text-xs font-semibold"
              >
                <Phone className="w-3.5 h-3.5" />
                {COMPANY_INFO.phones[1].display}
              </a>
            </div>
            <p className="text-center text-[11px] font-medium text-slate-500">
              {COMPANY_INFO.tagline} &bull; GSTIN: {COMPANY_INFO.gstin}
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
