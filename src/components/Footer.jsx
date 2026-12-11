import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS, SERVICES_LIST } from '../data/companyData';
import { Logo } from './Logo';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050D1A] text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="dark" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Electrical engineering and contracting firm providing electrical design,
              installation, commissioning, consultation services, and panel board fabrication across
              Tamil Nadu.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0E2444] border border-sky-400/20 text-xs font-semibold text-sky-300">
              <ShieldCheck className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
              <span>{COMPANY_INFO.tagline}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-white">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-white">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Registration */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono-tech text-xs font-bold uppercase tracking-widest text-white">
              Contact Details
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#DC2626] flex-shrink-0 mt-1" />
                <div>
                  <p className="text-slate-400 leading-relaxed">
                    {COMPANY_INFO.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-mono-tech text-[11px] text-sky-400 hover:text-sky-300 mt-1 transition-colors"
                  >
                    Map: {COMPANY_INFO.plusCode}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0 mt-1" />
                <div className="space-y-1 font-mono-tech text-xs">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={`tel:${phone.raw}`}
                      className="block text-slate-300 hover:text-white font-semibold transition-colors"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="pt-2 border-t border-white/10 font-mono-tech text-xs text-slate-400">
                GSTIN: <span className="text-white font-semibold">{COMPANY_INFO.gstin}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono-tech text-[11px] text-slate-500">
            Manapparai, Trichy DT, Tamil Nadu &bull; GSTIN: {COMPANY_INFO.gstin}
          </p>
        </div>
      </div>
    </footer>
  );
}
