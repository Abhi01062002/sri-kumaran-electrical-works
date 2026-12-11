import React, { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  Info,
  Server,
  Wrench,
  X,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/companyData';
import { SITE_IMAGES } from '../data/images';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  Compass,
  Wrench,
  Activity,
  ClipboardCheck,
  Cpu,
  Server,
};

export function Services({ onSelectService }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [activeServiceModal, setActiveServiceModal] = useState(null);

  useEffect(() => {
    if (!activeServiceModal) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveServiceModal(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeServiceModal]);

  const handleEnquireClick = (serviceTitle) => {
    setActiveServiceModal(null);
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-[#F4F7FA] bg-engineering-grid-light relative border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0284C7]">
              <span className="w-6 h-[2px] bg-[#DC2626]" />
              <span>Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#081529] tracking-tight">
              Comprehensive Electrical Engineering &amp; Contracting Services
            </h2>
          </div>
          <p className="text-slate-600 max-w-xl text-sm sm:text-base leading-relaxed">
            Structured execution across electrical design, custom panel board fabrication, field
            installation, testing, and system commissioning.
          </p>
        </div>

        {/* 6 Precision Service Cards */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {SERVICES_LIST.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon] || Cpu;
            const imageSrc = SITE_IMAGES[service.imageKey];
            const indexLabel = String(index + 1).padStart(2, '0');

            return (
              <article
                key={service.id}
                className="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-2xl hover:border-[#0284C7]/40 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
              >
                {/* Red Hover Top Accent Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-[#DC2626] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left z-20" />

                {/* Card Visual */}
                <div className="relative h-52 overflow-hidden bg-[#081529]">
                  <img
                    src={imageSrc}
                    alt={`${service.title} service by Sri Kumaran Electrical Works`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081529]/90 via-[#081529]/25 to-transparent" />

                  <div className="absolute top-3.5 left-4 px-2.5 py-1 rounded bg-[#081529]/85 backdrop-blur-sm border border-white/15">
                    <span className="font-mono-tech text-[11px] font-bold text-sky-300">
                      SVC-{indexLabel}
                    </span>
                  </div>

                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                    <div className="w-11 h-11 rounded-xl bg-white text-[#081529] shadow-lg flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors duration-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold text-[#081529] group-hover:text-[#0284C7] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{service.shortDesc}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveServiceModal(service)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#081529] transition-colors cursor-pointer"
                      >
                        <Info className="w-3.5 h-3.5 text-[#0284C7]" />
                        <span>View Scope</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleEnquireClick(service.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0284C7] hover:text-[#DC2626] transition-colors cursor-pointer"
                      >
                        <span>Enquire</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Service Technical Specification Modal */}
      {activeServiceModal && (
        <div
          className="fixed inset-0 z-50 bg-[#050D1A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setActiveServiceModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-48 bg-[#081529]">
              <img
                src={SITE_IMAGES[activeServiceModal.imageKey]}
                alt={activeServiceModal.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081529] via-[#081529]/45 to-transparent" />
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className="absolute top-3.5 right-3.5 w-9 h-9 rounded-lg bg-[#081529]/85 text-white hover:bg-[#DC2626] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close service details"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-sky-300">
                  Technical Service Scope
                </span>
                <h3 id="service-modal-title" className="text-2xl font-bold text-white mt-0.5">
                  {activeServiceModal.title}
                </h3>
              </div>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-sm text-slate-600 leading-relaxed">
                {activeServiceModal.shortDesc}
              </p>

              {/* Deliverables */}
              <div className="space-y-2.5">
                <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#081529]">
                  Key Engineering Deliverables
                </h4>
                <ul className="space-y-2">
                  {activeServiceModal.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#0284C7] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Execution Checkpoints */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <h4 className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#081529]">
                  Execution Stages
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {activeServiceModal.checkpoints.map((cp, idx) => (
                    <div
                      key={cp}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-center"
                    >
                      <span className="block font-mono-tech text-[10px] font-bold text-[#DC2626]">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-[#081529]">{cp}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleEnquireClick(activeServiceModal.title)}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#081529] hover:bg-[#0284C7] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Enquire About {activeServiceModal.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
