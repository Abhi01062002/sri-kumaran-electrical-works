import React, { useState } from 'react';
import { ArrowUp, Bot, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { ChatAssistant } from './ChatAssistant';

export function FloatingActions() {
  const [showTop, setShowTop] = React.useState(false);
  const [waMenuOpen, setWaMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChat = () => {
    setWaMenuOpen(false);
    setChatOpen((prev) => !prev);
  };

  const toggleWhatsApp = () => {
    setChatOpen(false);
    setWaMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* Guided SKE Assistant Chat Window */}
      <ChatAssistant isOpen={chatOpen} onClose={() => setChatOpen(false)} />

      {/* Left Mobile Floating Call Button */}
      <div className="fixed bottom-5 left-4 z-40 md:hidden">
        <a
          href={`tel:${COMPANY_INFO.phones[0].raw}`}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-xs shadow-lg shadow-red-900/30 transition-transform active:scale-95"
          aria-label={`Call ${COMPANY_INFO.name} at ${COMPANY_INFO.phones[0].display}`}
        >
          <Phone className="w-4 h-4" />
          <span>Call Now</span>
        </a>
      </div>

      {/* Right Floating Dock: Back-to-Top, Guided Assistant & WhatsApp */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        {showTop && !chatOpen && (
          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white hover:bg-slate-100 text-[#081529] border border-slate-200 shadow-md flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Dual-Number WhatsApp Popover */}
        {waMenuOpen && (
          <div className="w-64 rounded-2xl bg-white border border-slate-200 shadow-2xl p-3 space-y-2">
            <div className="flex items-center justify-between px-1 pb-1 border-b border-slate-100">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Choose WhatsApp Contact
              </span>
              <button
                type="button"
                onClick={() => setWaMenuOpen(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
                aria-label="Close WhatsApp options"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {COMPANY_INFO.phones.map((phone) => (
              <a
                key={phone.raw}
                href={`https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(
                  `Hello ${COMPANY_INFO.name}, I would like to enquire about your electrical engineering services.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setWaMenuOpen(false)}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 transition-colors"
              >
                <div>
                  <p className="font-mono-tech text-xs font-bold text-[#081529]">
                    {phone.display}
                  </p>
                  <p className="text-[11px] text-slate-500">{phone.label}</p>
                </div>
                <MessageCircle className="w-4 h-4 text-emerald-600" />
              </a>
            ))}
          </div>
        )}

        {/* Bottom-Right Pill Row */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleChat}
            className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-3 rounded-full font-semibold text-xs sm:text-sm shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer border ${
              chatOpen
                ? 'bg-[#DC2626] text-white border-[#DC2626]'
                : 'bg-[#081529] hover:bg-[#0E2444] text-white border-sky-400/30'
            }`}
            aria-expanded={chatOpen}
            aria-label="Toggle SKE Assistant"
          >
            {chatOpen ? <X className="w-4 h-4" /> : <Bot className="w-4 h-4 text-sky-300" />}
            <span>{chatOpen ? 'Close' : 'Ask SKE'}</span>
          </button>

          <button
            type="button"
            onClick={toggleWhatsApp}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm shadow-lg shadow-emerald-900/30 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            aria-expanded={waMenuOpen}
            aria-label="Open WhatsApp contact options"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>
        </div>
      </div>
    </>
  );
}
