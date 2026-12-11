import React, { useEffect, useRef, useState } from 'react';
import {
  Bot,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES_LIST } from '../data/companyData';

const QUICK_TOPICS = [
  'Our Services',
  'TNEB A Grade Status',
  'Panel Fabrication',
  'Address & Map',
  'Contact & GSTIN',
  'Start Quick Enquiry',
];

function createWelcomeMessages() {
  return [
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Welcome to ${COMPANY_INFO.name} (${COMPANY_INFO.tagline}). How can I help you today?`,
      chips: QUICK_TOPICS,
    },
  ];
}

function getRuleBasedResponse(rawInput) {
  const q = rawInput.toLowerCase().trim();

  if (
    q.includes('enquiry') ||
    q.includes('quote') ||
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('estimate') ||
    q.includes('start quick enquiry')
  ) {
    return {
      text: 'Project costing depends on connected load, voltage level, and site scope. Let’s prepare a quick enquiry for our engineering team — which service do you need?',
      startEnquiry: true,
    };
  }

  if (q.includes('tneb') || q.includes('grade') || q.includes('license') || q.includes('approved')) {
    return {
      text: `${COMPANY_INFO.name} is an authorized ${COMPANY_INFO.tagline}, executing electrical works in compliance with Tamil Nadu Electricity Board standards.`,
      chips: ['Our Services', 'Start Quick Enquiry', 'Contact & GSTIN'],
    };
  }

  if (q.includes('panel') || q.includes('fabrication') || q.includes('board')) {
    return {
      text: 'We provide custom Electrical Panel Board Fabrication featuring precision busbar routing, organized ferruled control wiring, switchgear assembly, and pre-dispatch continuity & insulation checks.',
      chips: ['Start Quick Enquiry', 'Our Services', 'Contact & GSTIN'],
    };
  }

  if (
    q.includes('service') ||
    q.includes('design') ||
    q.includes('install') ||
    q.includes('commission') ||
    q.includes('consult')
  ) {
    const listText = SERVICES_LIST.map((s, idx) => `${idx + 1}. ${s.title}`).join('\n');
    return {
      text: `We offer 6 core electrical engineering services:\n${listText}\n\nWould you like to send a quick enquiry for one of these?`,
      chips: ['Start Quick Enquiry', 'Panel Fabrication', 'TNEB A Grade Status'],
    };
  }

  if (
    q.includes('address') ||
    q.includes('location') ||
    q.includes('map') ||
    q.includes('where') ||
    q.includes('manapparai') ||
    q.includes('trichy')
  ) {
    return {
      text: `Office Address:\n${COMPANY_INFO.fullAddress}\nGoogle Maps Plus Code: ${COMPANY_INFO.plusCode}`,
      actions: [
        {
          label: 'Open Google Maps',
          href: COMPANY_INFO.mapsUrl,
          icon: 'map',
          external: true,
        },
      ],
      chips: ['Contact & GSTIN', 'Start Quick Enquiry'],
    };
  }

  if (
    q.includes('contact') ||
    q.includes('phone') ||
    q.includes('number') ||
    q.includes('call') ||
    q.includes('whatsapp') ||
    q.includes('email') ||
    q.includes('gst')
  ) {
    return {
      text: `Direct Contact Details:\n• Phone / WhatsApp: ${COMPANY_INFO.phones[0].display} & ${COMPANY_INFO.phones[1].display}\n• Email: ${COMPANY_INFO.email}\n• GSTIN: ${COMPANY_INFO.gstin}`,
      actions: [
        {
          label: `Call ${COMPANY_INFO.phones[0].display}`,
          href: `tel:${COMPANY_INFO.phones[0].raw}`,
          icon: 'phone',
        },
        {
          label: 'WhatsApp Now',
          href: `https://wa.me/${COMPANY_INFO.phones[0].whatsapp}?text=${encodeURIComponent(
            `Hello ${COMPANY_INFO.name}, I would like to enquire about your services.`
          )}`,
          icon: 'whatsapp',
          external: true,
        },
      ],
      chips: ['Address & Map', 'Start Quick Enquiry'],
    };
  }

  return {
    text: `I can help with information on ${COMPANY_INFO.name}'s electrical services, TNEB 'A' Grade status, panel board fabrication, office location, GSTIN, or help you send a direct enquiry to our team.`,
    chips: QUICK_TOPICS,
  };
}

export function ChatAssistant({ isOpen, onClose }) {
  const [messages, setMessages] = useState(createWelcomeMessages);
  const [input, setInput] = useState('');
  const [enquiryStep, setEnquiryStep] = useState(null); // null | 'service' | 'name' | 'details' | 'ready'
  const [enquiryDraft, setEnquiryDraft] = useState({
    service: '',
    name: '',
    details: '',
  });

  const scrollRef = useRef(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const appendBotMessage = (msg) => {
    setMessages((prev) => [
      ...prev,
      { id: `bot-${Date.now()}-${Math.random()}`, sender: 'bot', ...msg },
    ]);
  };

  const handleReset = () => {
    setMessages(createWelcomeMessages());
    setEnquiryStep(null);
    setEnquiryDraft({ service: '', name: '', details: '' });
    setInput('');
  };

  const handleServicePick = (serviceTitle) => {
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text: serviceTitle },
    ]);
    setEnquiryDraft((prev) => ({ ...prev, service: serviceTitle }));
    setEnquiryStep('name');
    appendBotMessage({
      text: `Got it — ${serviceTitle}. Please enter your Name and Phone Number so our team knows how to reach you.`,
    });
  };

  const processText = (rawText) => {
    const text = rawText.trim();
    if (!text) return;

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text },
    ]);
    setInput('');

    // Guided Enquiry State Machine
    if (enquiryStep === 'name') {
      setEnquiryDraft((prev) => ({ ...prev, name: text }));
      setEnquiryStep('details');
      appendBotMessage({
        text: 'Thanks! Briefly share your site location or project requirement (e.g., load kW/kVA, panel type, or installation details):',
      });
      return;
    }

    if (enquiryStep === 'details') {
      const completed = { ...enquiryDraft, details: text };
      setEnquiryDraft(completed);
      setEnquiryStep('ready');

      const summary = [
        `Hello ${COMPANY_INFO.name},`,
        `Service: ${completed.service}`,
        `Contact: ${completed.name}`,
        `Requirement: ${completed.details}`,
      ].join('\n');

      appendBotMessage({
        text: `Your enquiry brief is ready!\n\n• Service: ${completed.service}\n• Contact: ${completed.name}\n• Details: ${completed.details}\n\nSend it directly via WhatsApp or Email below:`,
        actions: [
          {
            label: `WhatsApp (${COMPANY_INFO.phones[0].display})`,
            href: `https://wa.me/${COMPANY_INFO.phones[0].whatsapp}?text=${encodeURIComponent(
              summary
            )}`,
            icon: 'whatsapp',
            external: true,
          },
          {
            label: `WhatsApp (${COMPANY_INFO.phones[1].display})`,
            href: `https://wa.me/${COMPANY_INFO.phones[1].whatsapp}?text=${encodeURIComponent(
              summary
            )}`,
            icon: 'whatsapp',
            external: true,
          },
          {
            label: 'Send Email Draft',
            href: `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
              `Enquiry: ${completed.service}`
            )}&body=${encodeURIComponent(summary)}`,
            icon: 'mail',
          },
        ],
        chips: ['Our Services', 'Address & Map'],
      });
      setEnquiryStep(null);
      return;
    }

    // Standard Rule-Based Knowledge Reply
    const reply = getRuleBasedResponse(text);
    if (reply.startEnquiry) {
      setEnquiryStep('service');
      appendBotMessage({
        text: reply.text,
        servicePicker: true,
      });
      return;
    }

    appendBotMessage(reply);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    processText(input);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] flex flex-col rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
      role="dialog"
      aria-label="SKE Virtual Assistant"
    >
      {/* Header */}
      <div className="bg-[#081529] text-white px-4 py-3.5 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#0284C7] flex items-center justify-center relative">
            <Bot className="w-5 h-5 text-white" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#081529]" />
          </div>
          <div>
            <p className="font-display text-sm font-bold leading-tight">SKE Assistant</p>
            <p className="text-[11px] text-sky-300 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-[#DC2626]" />
              <span>Instant Guide &amp; Enquiry</span>
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleReset}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            title="Reset chat"
            aria-label="Reset conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#DC2626] transition-colors cursor-pointer"
            title="Close assistant"
            aria-label="Close assistant"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F4F7FA] min-h-[260px]"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line shadow-xs ${
                msg.sender === 'user'
                  ? 'bg-[#081529] text-white rounded-br-sm'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>

            {/* Action Links inside Bot Message */}
            {msg.actions && msg.actions.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                {msg.actions.map((act) => (
                  <a
                    key={act.label}
                    href={act.href}
                    target={act.external ? '_blank' : undefined}
                    rel={act.external ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors shadow-xs ${
                      act.icon === 'whatsapp'
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-white'
                        : act.icon === 'phone'
                          ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
                          : 'bg-[#0284C7] hover:bg-[#0EA5E9] text-white'
                    }`}
                  >
                    {act.icon === 'whatsapp' && <MessageCircle className="w-3.5 h-3.5" />}
                    {act.icon === 'phone' && <Phone className="w-3.5 h-3.5" />}
                    {act.icon === 'map' && <MapPin className="w-3.5 h-3.5" />}
                    {act.icon === 'mail' && <Mail className="w-3.5 h-3.5" />}
                    <span>{act.label}</span>
                    {act.external && <ExternalLink className="w-3 h-3 opacity-80" />}
                  </a>
                ))}
              </div>
            )}

            {/* Service Picker Chips for Guided Enquiry */}
            {msg.servicePicker && (
              <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                {SERVICES_LIST.map((srv) => (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => handleServicePick(srv.title)}
                    className="px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#081529] text-[#081529] hover:text-white border border-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    {srv.title}
                  </button>
                ))}
              </div>
            )}

            {/* Quick Reply Chips */}
            {msg.chips && msg.chips.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 max-w-[95%]">
                {msg.chips.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => processText(chip)}
                    className="px-2.5 py-1 rounded-full bg-white hover:bg-[#0284C7] text-[#0284C7] hover:text-white border border-sky-200 text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Bar (16px on mobile to prevent iOS Safari auto-zoom) */}
      <form
        onSubmit={handleSubmit}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            enquiryStep === 'name'
              ? 'Enter your name & phone number...'
              : enquiryStep === 'details'
                ? 'Enter site / load requirement...'
                : 'Ask about services, TNEB, address...'
          }
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0284C7]"
        />
        <button
          type="submit"
          className="p-2.5 rounded-xl bg-[#081529] hover:bg-[#0284C7] text-white transition-colors cursor-pointer flex-shrink-0"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
