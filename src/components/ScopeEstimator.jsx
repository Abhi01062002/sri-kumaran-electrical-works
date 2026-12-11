import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Copy,
  FileSpreadsheet,
  MessageCircle,
  RotateCcw,
  Sliders,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const FACILITY_TYPES = [
  'Industrial / Manufacturing Plant',
  'Commercial Complex / Building',
  'Institutional / Campus Facility',
  'Warehouse / Cold Storage',
  'New Site / Infrastructure Expansion',
];

const SUPPLY_LEVELS = [
  'LT Supply (415V 3-Phase)',
  'HT Supply (11kV / 22kV / 33kV)',
  'Require Engineering Assessment',
];

const LOAD_BANDS = [
  'Up to 50 kW',
  '50 – 250 kW',
  '250 – 1000 kVA',
  'Above 1000 kVA',
  'To Be Determined',
];

const LOCATIONS = [
  'Manapparai / Trichy District',
  'Central Tamil Nadu',
  'Other District in Tamil Nadu',
];

export function ScopeEstimator({ onAttachBrief }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [facility, setFacility] = useState(FACILITY_TYPES[0]);
  const [supply, setSupply] = useState(SUPPLY_LEVELS[0]);
  const [loadBand, setLoadBand] = useState(LOAD_BANDS[1]);
  const [location, setLocation] = useState(LOCATIONS[0]);
  const [selectedServices, setSelectedServices] = useState([
    'Electrical Design',
    'Electrical Installation',
    'Panel Board Fabrication',
  ]);
  const [copied, setCopied] = useState(false);

  const toggleService = (title) => {
    setSelectedServices((prev) => {
      if (prev.includes(title)) {
        return prev.length > 1 ? prev.filter((item) => item !== title) : prev;
      }
      return [...prev, title];
    });
  };

  const resetConfig = () => {
    setFacility(FACILITY_TYPES[0]);
    setSupply(SUPPLY_LEVELS[0]);
    setLoadBand(LOAD_BANDS[1]);
    setLocation(LOCATIONS[0]);
    setSelectedServices([
      'Electrical Design',
      'Electrical Installation',
      'Panel Board Fabrication',
    ]);
  };

  const technicalBrief = useMemo(() => {
    return [
      `Project Scope Summary — ${COMPANY_INFO.name}`,
      `• Facility Type: ${facility}`,
      `• Supply Category: ${supply}`,
      `• Estimated Load Band: ${loadBand}`,
      `• Site Region: ${location}`,
      `• Required Services: ${selectedServices.join(', ')}`,
    ].join('\n');
  }, [facility, supply, loadBand, location, selectedServices]);

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(technicalBrief);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSendWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello ${COMPANY_INFO.name},\n\nHere is my project scope configuration:\n${technicalBrief}\n\nPlease advise on the next steps for technical discussion.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phones[0].whatsapp}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const handleAttachToForm = () => {
    if (onAttachBrief) {
      onAttachBrief({
        service: selectedServices[0] || SERVICES_LIST[0].title,
        message: technicalBrief,
      });
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="scope-builder"
      ref={sectionRef}
      className="py-20 lg:py-24 bg-[#F4F7FA] border-b border-slate-200/80 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-mono-tech font-bold uppercase tracking-[0.18em] text-[#0284C7]">
              <span className="w-6 h-[2px] bg-[#DC2626]" />
              <span>Interactive Project Configurator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#081529] tracking-tight">
              Build Your Electrical Project Scope Brief
            </h2>
          </div>
          <p className="text-slate-600 max-w-xl text-sm sm:text-base leading-relaxed">
            Configure your facility type, voltage class, estimated load band, and required
            services to generate a structured technical brief for our engineering team.
          </p>
        </div>

        {/* Configurator Grid */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Controls */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <Sliders className="w-5 h-5 text-[#0284C7]" />
                <h3 className="text-lg font-bold text-[#081529]">Site &amp; Technical Parameters</h3>
              </div>
              <button
                type="button"
                onClick={resetConfig}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#DC2626] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Facility Type */}
            <div className="space-y-2.5">
              <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700">
                1. Facility / Project Category
              </label>
              <div className="flex flex-wrap gap-2">
                {FACILITY_TYPES.map((item) => {
                  const active = facility === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFacility(item)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#081529] text-white border-[#081529] shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0284C7]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Voltage & Load Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label
                  htmlFor="scope-supply"
                  className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  2. Supply / Voltage Class
                </label>
                <select
                  id="scope-supply"
                  value={supply}
                  onChange={(e) => setSupply(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                >
                  {SUPPLY_LEVELS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="scope-location"
                  className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  3. Site Location
                </label>
                <select
                  id="scope-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-base sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
                >
                  {LOCATIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Estimated Load Band */}
            <div className="space-y-2.5">
              <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700">
                4. Estimated Connected Load
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {LOAD_BANDS.map((band) => {
                  const active = loadBand === band;
                  return (
                    <button
                      key={band}
                      type="button"
                      onClick={() => setLoadBand(band)}
                      className={`px-2.5 py-2 rounded-lg text-xs font-semibold border text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0284C7] text-white border-[#0284C7]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0284C7]'
                      }`}
                    >
                      {band}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Required Services Multi-Select */}
            <div className="space-y-2.5">
              <label className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700">
                5. Required Services (Select Multiple)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICES_LIST.map((srv) => {
                  const checked = selectedServices.includes(srv.title);
                  return (
                    <button
                      key={srv.id}
                      type="button"
                      onClick={() => toggleService(srv.title)}
                      className={`px-3.5 py-2.5 rounded-xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                        checked
                          ? 'bg-[#081529] text-white border-[#081529]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0284C7]'
                      }`}
                    >
                      <span className="text-xs sm:text-sm font-semibold">{srv.title}</span>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0 ${
                          checked ? 'bg-[#DC2626] text-white' : 'bg-white border border-slate-300'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Technical Brief Preview */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#081529] text-white p-6 sm:p-7 shadow-xl border border-slate-800 space-y-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0284C7]/20 border border-sky-400/30 flex items-center justify-center text-sky-300">
                    <FileSpreadsheet className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-widest text-sky-300">
                      Live Requirement Sheet
                    </p>
                    <h3 className="text-lg font-bold">Configured Scope Brief</h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-sky-200 transition-colors cursor-pointer"
                  title="Copy summary"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 py-1.5 border-b border-white/10">
                  <dt className="text-slate-400 text-xs uppercase font-mono-tech">Facility</dt>
                  <dd className="text-right font-semibold text-white">{facility}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-white/10">
                  <dt className="text-slate-400 text-xs uppercase font-mono-tech">Supply</dt>
                  <dd className="text-right font-semibold text-sky-300">{supply}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-white/10">
                  <dt className="text-slate-400 text-xs uppercase font-mono-tech">Load Band</dt>
                  <dd className="text-right font-mono-tech font-semibold text-white">{loadBand}</dd>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-white/10">
                  <dt className="text-slate-400 text-xs uppercase font-mono-tech">Region</dt>
                  <dd className="text-right font-semibold text-white">{location}</dd>
                </div>
                <div className="pt-1 space-y-2">
                  <dt className="text-slate-400 text-xs uppercase font-mono-tech">
                    Selected Scope ({selectedServices.length})
                  </dt>
                  <dd className="flex flex-wrap gap-1.5">
                    {selectedServices.map((srv) => (
                      <span
                        key={srv}
                        className="px-2.5 py-1 rounded-md bg-[#0E2444] border border-sky-400/25 text-xs font-medium text-sky-200"
                      >
                        {srv}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="rounded-xl bg-[#050D1A]/75 border border-white/10 p-3.5 text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">Next Step:</strong> Share this configured scope
                directly with {COMPANY_INFO.name} ({COMPANY_INFO.tagline}) for technical review.
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm shadow-lg transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Scope via WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={handleAttachToForm}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Attach to Enquiry Form Below</span>
                  <ArrowDownRight className="w-4 h-4 text-sky-300" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
