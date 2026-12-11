import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Contact({ selectedService, prefilledBrief }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: selectedService || SERVICES_LIST[0].title,
    message: '',
  });
  const [selectedWhatsappIdx, setSelectedWhatsappIdx] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [gstCopied, setGstCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setFormData((prev) => ({ ...prev, service: selectedService }));
    }
  }, [selectedService]);

  useEffect(() => {
    if (prefilledBrief && prefilledBrief.message) {
      setFormData((prev) => ({
        ...prev,
        service: prefilledBrief.service || prev.service,
        message: prefilledBrief.message,
      }));
    }
  }, [prefilledBrief]);

  const handleDownloadVCard = () => {
    const vcard = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `FN:${COMPANY_INFO.name}`,
      `ORG:${COMPANY_INFO.name}`,
      `TITLE:${COMPANY_INFO.tagline}`,
      `TEL;TYPE=WORK,VOICE:${COMPANY_INFO.phones[0].raw}`,
      `TEL;TYPE=CELL,VOICE:${COMPANY_INFO.phones[1].raw}`,
      `EMAIL;TYPE=WORK:${COMPANY_INFO.email}`,
      `ADR;TYPE=WORK:;;Mela Eruthigoundanpatty, Poigaipatty (PO), Manapparai TK;Trichy;Tamil Nadu;621306;India`,
      `NOTE:GSTIN: ${COMPANY_INFO.gstin} | Google Maps: ${COMPANY_INFO.plusCode}`,
      'END:VCARD',
    ].join('\r\n');

    const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sri-Kumaran-Electrical-Works.vcf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback('');
  };

  const handleCopyGstin = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.gstin);
      setGstCopied(true);
      setTimeout(() => setGstCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const buildFormattedMessage = () => {
    return [
      `Hello ${COMPANY_INFO.name},`,
      '',
      `Name: ${formData.name.trim() || 'Not specified'}`,
      `Phone: ${formData.phone.trim() || 'Not specified'}`,
      formData.email.trim() ? `Email: ${formData.email.trim()}` : null,
      `Service Required: ${formData.service}`,
      '',
      'Project Details:',
      formData.message.trim() || 'Please contact me regarding electrical engineering services.',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const validateBasic = () => {
    if (!formData.name.trim()) {
      setFeedback('Please enter your name before sending your enquiry.');
      return false;
    }
    if (!formData.phone.trim() && !formData.email.trim()) {
      setFeedback('Please provide a phone number or email address so we can respond.');
      return false;
    }
    return true;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (!validateBasic()) return;

    const targetPhone = COMPANY_INFO.phones[selectedWhatsappIdx] || COMPANY_INFO.phones[0];
    const encoded = encodeURIComponent(buildFormattedMessage());
    const url = `https://wa.me/${targetPhone.whatsapp}?text=${encoded}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setFeedback(
      `Opening WhatsApp chat with ${targetPhone.display}. Send the pre-filled message in WhatsApp to complete your enquiry.`
    );
  };

  const handleEmailDraft = () => {
    if (!validateBasic()) return;

    const subject = encodeURIComponent(
      `Business Enquiry: ${formData.service} - ${formData.name.trim()}`
    );
    const body = encodeURIComponent(buildFormattedMessage());
    window.location.href = `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
    setFeedback(
      `Opening your default email client with a pre-filled draft to ${COMPANY_INFO.email}.`
    );
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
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
              <span>Contact Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#081529] tracking-tight">
              Connect with {COMPANY_INFO.name}
            </h2>
          </div>
          <p className="text-slate-600 max-w-xl text-sm sm:text-base leading-relaxed">
            Direct phone, WhatsApp, and email channels for electrical design, installation,
            commissioning, consultation, and panel board fabrication enquiries.
          </p>
        </div>

        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {/* Left Corporate Contact Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#081529] text-white p-6 sm:p-8 shadow-2xl relative overflow-hidden border border-slate-800">
              <div className="absolute inset-0 bg-engineering-grid opacity-35 pointer-events-none" />
              <div className="relative z-10 space-y-6">
                <div className="pb-4 border-b border-white/10">
                  <p className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-sky-300">
                    {COMPANY_INFO.tagline}
                  </p>
                  <h3 className="text-2xl font-bold mt-1">{COMPANY_INFO.name}</h3>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-sky-300 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Registered Address
                    </p>
                    <address className="not-italic text-sm text-slate-100 leading-relaxed">
                      {COMPANY_INFO.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                    <p className="font-mono-tech text-[11px] text-sky-300/90 pt-0.5">
                      Plus Code: {COMPANY_INFO.plusCode}
                    </p>
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 mt-1 rounded-lg bg-white/10 hover:bg-[#0284C7] text-xs font-semibold text-sky-200 hover:text-white transition-colors"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                {/* Direct Phone & WhatsApp for Both Numbers */}
                <div className="space-y-3 pt-2 border-t border-white/10">
                  <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Phone &amp; WhatsApp Contacts
                  </p>
                  {COMPANY_INFO.phones.map((phone) => (
                    <div
                      key={phone.raw}
                      className="rounded-xl bg-[#050D1A]/75 border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <Phone className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
                        <div>
                          <a
                            href={`tel:${phone.raw}`}
                            className="font-mono-tech text-base font-bold text-white hover:text-sky-300 transition-colors"
                          >
                            {phone.display}
                          </a>
                          <p className="text-[11px] text-slate-400">{phone.label}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${phone.raw}`}
                          className="px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-semibold transition-colors"
                        >
                          Call
                        </a>
                        <a
                          href={`https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(
                            `Hello ${COMPANY_INFO.name}, I would like to enquire about your electrical engineering services.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Email & GSTIN */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-white/10">
                  <div>
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-white transition-colors break-all"
                    >
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span>{COMPANY_INFO.email}</span>
                    </a>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                      GSTIN
                    </p>
                    <button
                      type="button"
                      onClick={handleCopyGstin}
                      className="inline-flex items-center gap-2 font-mono-tech text-sm font-bold text-white hover:text-sky-300 transition-colors cursor-pointer"
                      title="Copy GSTIN"
                    >
                      <FileText className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
                      <span>{COMPANY_INFO.gstin}</span>
                      {gstCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                      )}
                    </button>
                  </div>
                </div>

                {/* One-Click Save Contact (vCard) */}
                <div className="pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={handleDownloadVCard}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-[#0284C7] border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-sky-300" />
                    <span>Save Contact Card to Phone (.vcf)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Enquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-6 sm:p-8 shadow-sm">
              <div className="space-y-2 mb-6 pb-5 border-b border-slate-200">
                <span className="font-mono-tech text-[11px] font-bold uppercase tracking-widest text-[#0284C7]">
                  Direct Enquiry Dispatch
                </span>
                <h3 className="text-2xl font-bold text-[#081529]">Send a Project Enquiry</h3>
                <p className="text-sm text-slate-600">
                  Fill out your project details below to open a pre-formatted WhatsApp message or
                  email draft to <strong className="text-[#081529]">{COMPANY_INFO.email}</strong>.
                  No personal data is stored on any server.
                </p>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 98765 43210"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="enquiry-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent"
                    >
                      {SERVICES_LIST.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Requirement / Site Details
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your electrical engineering, installation, panel board, or consultation requirement..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-transparent resize-y"
                  />
                </div>

                {/* WhatsApp Recipient Toggle */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-slate-600">
                    WhatsApp Number:
                  </span>
                  {COMPANY_INFO.phones.map((phone, idx) => (
                    <button
                      key={phone.raw}
                      type="button"
                      onClick={() => setSelectedWhatsappIdx(idx)}
                      className={`px-3.5 py-1.5 rounded-lg font-mono-tech text-xs font-semibold border transition-colors cursor-pointer ${
                        selectedWhatsappIdx === idx
                          ? 'bg-[#081529] text-white border-[#081529]'
                          : 'bg-white text-slate-700 border-slate-300 hover:border-[#0284C7]'
                      }`}
                    >
                      {phone.display}
                    </button>
                  ))}
                </div>

                {feedback && (
                  <div
                    role="status"
                    className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs sm:text-sm text-[#081529] font-medium"
                  >
                    {feedback}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleEmailDraft}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#081529] hover:bg-[#0E2444] text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Create Email Draft</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Embedded Google Maps Location */}
        <div
          className={`mt-10 rounded-2xl overflow-hidden border border-slate-200 bg-[#F4F7FA] shadow-sm reveal ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="px-5 py-3.5 bg-[#081529] text-white flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-[#DC2626] flex-shrink-0" />
              <span className="text-xs sm:text-sm font-semibold">
                {COMPANY_INFO.name} &mdash;{' '}
                <span className="font-mono-tech text-sky-300">{COMPANY_INFO.plusCode}</span>
              </span>
            </div>
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white transition-colors"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="w-full h-72 sm:h-80 bg-slate-200">
            <iframe
              title="Sri Kumaran Electrical Works Google Map Location"
              src={COMPANY_INFO.mapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
