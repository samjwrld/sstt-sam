import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
  Send,
  Trash2,
} from 'lucide-react';
import {
  COMPANY_INFO,
  Language,
  SERVICES,
  ServiceId,
} from '../data/companyData';
import { PhotoFrame } from './PhotoFrame';

type UrgencyLevel = 'standard' | 'priority' | 'immediate';

interface SavedInquiry {
  id: string;
  createdAt: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  serviceId: ServiceId;
  detailScope: string;
  urgency: UrgencyLevel;
  location: string;
  message: string;
}

interface ContactDeskProps {
  lang: Language;
  selectedServiceId: ServiceId;
  onChangeServiceId: (id: ServiceId) => void;
  prefillMessage: string;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'sstt_inquiries_v1';

const CORRIDOR_OPTIONS = [
  'Togo → Burkina Faso',
  'Togo → Ghana',
  'Togo → Mali',
  'Domestic Togo',
];

const DEPTH_OPTIONS = ['50–120 m', '120–280 m', '280–450 m'];

const EQUIPMENT_OPTIONS = {
  en: ['Hydraulic Excavators', 'Wheel Loaders', 'Bulldozers', 'Mining Dump Trucks'],
  fr: ['Pelles hydrauliques', 'Chargeuses sur pneus', 'Bulldozers', 'Camions bennes'],
};

const URGENCY_LABELS: Record<UrgencyLevel, { en: string; fr: string }> = {
  standard: { en: 'Standard', fr: 'Standard' },
  priority: { en: 'Priority', fr: 'Prioritaire' },
  immediate: { en: 'Immediate', fr: 'Immédiat' },
};

export function ContactDesk({
  lang,
  selectedServiceId,
  onChangeServiceId,
  prefillMessage,
  onClearPrefill,
}: ContactDeskProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [detailScope, setDetailScope] = useState('');
  const [urgency, setUrgency] = useState<UrgencyLevel>('standard');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savedList, setSavedList] = useState<SavedInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Partial<SavedInquiry>[];
      return parsed
        .filter((item): item is Partial<SavedInquiry> & { id: string; name: string; email: string; serviceId: ServiceId; message: string } =>
          Boolean(item.id && item.name && item.email && item.serviceId && item.message)
        )
        .map((item) => ({
          id: item.id,
          createdAt: item.createdAt ?? '',
          name: item.name,
          company: item.company ?? '',
          email: item.email,
          phone: item.phone ?? '',
          serviceId: item.serviceId,
          detailScope: item.detailScope ?? '',
          urgency: item.urgency ?? 'standard',
          location: item.location ?? '',
          message: item.message,
        }));
    } catch {
      return [];
    }
  });

  const activeService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];

  useEffect(() => {
    if (prefillMessage) {
      setMessage(prefillMessage);
      setSubmitted(null);
      onClearPrefill();
    }
  }, [prefillMessage, onClearPrefill]);

  // Reset division-specific quick pick when switching divisions
  useEffect(() => {
    setDetailScope('');
  }, [selectedServiceId]);

  const copyText = (key: string, value: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
    }
  };

  const buildSummaryText = (item: SavedInquiry) => {
    const serviceName =
      SERVICES.find((s) => s.id === item.serviceId)?.title[lang] ?? item.serviceId;
    return [
      `[${item.id}] ${serviceName}`,
      `Priority: ${URGENCY_LABELS[item.urgency][lang]}`,
      `Name: ${item.name}${item.company ? ` (${item.company})` : ''}`,
      `Email: ${item.email}`,
      item.phone ? `Phone: ${item.phone}` : '',
      item.detailScope ? `Scope: ${item.detailScope}` : '',
      item.location ? `Location / Corridor: ${item.location}` : '',
      '',
      item.message,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const buildMailtoHref = (item: SavedInquiry) => {
    const serviceName =
      SERVICES.find((s) => s.id === item.serviceId)?.title[lang] ?? item.serviceId;
    const subject = encodeURIComponent(`[${item.id}] ${serviceName} — ${item.name}`);
    const body = encodeURIComponent(buildSummaryText(item));
    return `mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (item: SavedInquiry) => {
    const text = encodeURIComponent(buildSummaryText(item));
    return `https://wa.me/22899696969?text=${text}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError(
        lang === 'en' ? 'Please enter your full name.' : 'Veuillez indiquer votre nom complet.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError(
        lang === 'en'
          ? 'Please enter a valid email address.'
          : 'Veuillez saisir une adresse e-mail valide.'
      );
      return;
    }
    if (trimmedMessage.length < 10) {
      setError(
        lang === 'en'
          ? 'Please add a short project description (at least 10 characters).'
          : 'Veuillez décrire brièvement votre besoin (10 caractères minimum).'
      );
      return;
    }

    setError(null);
    const entry: SavedInquiry = {
      id: `SSTT-${Date.now().toString().slice(-5)}`,
      createdAt: new Date().toLocaleDateString(lang === 'en' ? 'en-GB' : 'fr-FR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      name: trimmedName,
      company: company.trim(),
      email: trimmedEmail,
      phone: phone.trim(),
      serviceId: selectedServiceId,
      detailScope: detailScope.trim(),
      urgency,
      location: location.trim(),
      message: trimmedMessage,
    };

    const nextList = [entry, ...savedList].slice(0, 5);
    setSavedList(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage quota errors
    }

    setSubmitted(entry);
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setLocation('');
    setDetailScope('');
    setUrgency('standard');
    setMessage('');
  };

  const handleRemoveSaved = (id: string) => {
    const nextList = savedList.filter((item) => item.id !== id);
    setSavedList(nextList);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // Ignore storage errors
    }
  };

  const quickWhatsappHref = `https://wa.me/22899696969?text=${encodeURIComponent(
    lang === 'en'
      ? `Hello Sree Sai Transport Togo, I would like to inquire about ${activeService.title.en}.`
      : `Bonjour Sree Sai Transport Togo, je souhaite me renseigner sur : ${activeService.title.fr}.`
  )}`;

  const mapsAddressUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    '70 Avenue de Calais, Lomé, Togo'
  )}`;

  const inputCls =
    'w-full px-4 py-3 text-sm bg-[#F8FAFC] border border-slate-200 rounded-xl text-[#0C1524] placeholder:text-slate-400 focus:outline-none focus:border-[#0C1524] focus:bg-white focus:ring-2 focus:ring-[#fec606]/45 transition-all';

  return (
    <section
      id="contact-workspace"
      className="py-16 lg:py-24 px-6 lg:px-10 bg-[#F4F6FA] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute -top-32 right-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.12)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Dispatch Channels + Live Division Preview */}
        <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          {/* Dark frosted Direct Channels Card */}
          <div className="rounded-3xl bg-[#0C1524] text-white p-7 sm:p-8 shadow-[0_24px_55px_-24px_rgba(12,21,36,0.55)] relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.2)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
            />
            <div className="relative">
              <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#fec606] mb-2">
                {lang === 'en' ? 'Direct Dispatch' : 'Contact direct'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {COMPANY_INFO.legalName}
              </h2>
              <p className="text-xs italic text-slate-300 mt-1.5">
                {lang === 'en'
                  ? '“Even a big leap starts with one step.”'
                  : '« Même un grand bond commence par un seul pas. »'}
              </p>

              {/* Direct contact rows */}
              <div className="mt-7 divide-y divide-white/10">
                {/* Phones */}
                <div className="py-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#fec606]/15 text-[#fec606] flex items-center justify-center shrink-0 mt-0.5">
                      <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400">
                        {lang === 'en' ? 'Telephone' : 'Téléphone'}
                      </p>
                      <a
                        href="tel:+22899696969"
                        className="block font-mono tabular-nums text-sm font-medium text-white hover:text-[#fec606] transition-colors mt-1"
                      >
                        {COMPANY_INFO.phones[0]}
                      </a>
                      <a
                        href="tel:+22891696969"
                        className="block font-mono tabular-nums text-xs text-slate-300 hover:text-[#fec606] transition-colors mt-0.5"
                      >
                        {COMPANY_INFO.phones[1]}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('phone', '+22899696969')}
                    aria-label={lang === 'en' ? 'Copy phone number' : 'Copier le numéro'}
                    className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/16 text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    {copiedKey === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Email */}
                <div className="py-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#fec606]/15 text-[#fec606] flex items-center justify-center shrink-0 mt-0.5">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="block text-sm font-medium text-white hover:text-[#fec606] transition-colors mt-1 break-all"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText('email', COMPANY_INFO.email)}
                    aria-label={lang === 'en' ? 'Copy email address' : 'Copier l’e-mail'}
                    className="w-8 h-8 rounded-lg bg-white/8 hover:bg-white/16 text-slate-300 hover:text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Head Office Address */}
                <div className="py-4 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-white/10 text-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400">
                        {lang === 'en' ? 'Head Office' : 'Siège social'}
                      </p>
                      <p className="text-sm font-medium text-white mt-1">
                        {COMPANY_INFO.addressLine1}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {COMPANY_INFO.addressLine2}
                      </p>
                      <a
                        href={mapsAddressUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#fec606] hover:underline underline-offset-4"
                      >
                        <span>{lang === 'en' ? 'Open in Google Maps' : 'Voir sur Google Maps'}</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant WhatsApp action button */}
              <a
                href={quickWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl shadow-[0_10px_24px_-12px_rgba(16,185,129,0.65)] transition-all"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>
                  {lang === 'en' ? 'Message on WhatsApp' : 'Écrire sur WhatsApp'}
                </span>
              </a>

              <p className="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400">
                {COMPANY_INFO.founder} · {lang === 'en' ? 'Director' : 'Directeur'}
              </p>
            </div>
          </div>

          {/* Live Synced Division Preview Card */}
          <div key={activeService.id} className="animate-panel-swap glass-light rounded-3xl overflow-hidden">
            <div className="relative aspect-[16/9] bg-[#0C1524] overflow-hidden">
              <PhotoFrame
                src={activeService.image}
                alt={activeService.imageAlt[lang]}
                fallbackTitle={activeService.title[lang]}
                className="animate-image-crossfade w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C1524]/85 via-[#0C1524]/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-[#fec606]">
                    {activeService.number} / 06
                  </p>
                  <p className="font-display text-lg font-bold text-white leading-tight">
                    {activeService.title[lang]}
                  </p>
                </div>
                <span className="font-mono text-xs text-white bg-[#0C1524]/70 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg whitespace-nowrap shrink-0">
                  {activeService.highlightMetric}
                </span>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-xs text-[#475569] leading-relaxed">
                {activeService.shortDesc[lang]}
              </p>
              {activeService.primaryClient && (
                <p className="mt-3 pt-3 border-t border-slate-200/80 text-[11px] text-[#64748B]">
                  <span className="font-mono uppercase tracking-[0.06em] text-[#8A6400] mr-2">
                    {lang === 'en' ? 'Key Partner:' : 'Partenaire :'}
                  </span>
                  <span className="font-medium text-[#0C1524]">
                    {activeService.primaryClient[lang]}
                  </span>
                </p>
              )}
            </div>
          </div>
        </aside>

        {/* Right Column: Interactive Project Quote Builder */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass-light rounded-3xl p-7 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200/80 mb-7">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8A6400] mb-1.5">
                  {lang === 'en' ? 'Project Quote Builder' : 'Demande de devis'}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C1524] leading-tight">
                  {lang === 'en'
                    ? 'Tell us what you need moved, mined, or drilled'
                    : 'Décrivez votre besoin de transport, mines ou forage'}
                </h2>
              </div>
              <span className="text-xs text-[#64748B]">
                {lang === 'en' ? '* Required fields' : '* Champs requis'}
              </span>
            </div>

            {submitted && (
              <div
                role="status"
                className="animate-fade-in-up mb-7 p-6 rounded-2xl bg-[#0C1524] text-white border border-[#fec606]/50 shadow-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-white">
                    {lang === 'en'
                      ? 'Inquiry prepared & saved'
                      : 'Demande préparée et enregistrée'}
                  </p>
                  <span className="font-mono text-xs font-semibold text-[#fec606]">
                    {submitted.id}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  {lang === 'en'
                    ? 'Send it directly to our Lomé dispatch via email or WhatsApp, or copy the brief to share internally.'
                    : 'Envoyez-la directement à notre équipe de Lomé par e-mail ou WhatsApp, ou copiez le récapitulatif.'}
                </p>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    {lang === 'en' ? 'Open in Email App' : 'Ouvrir e-mail'}
                  </a>
                  <a
                    href={buildWhatsAppHref(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    {lang === 'en' ? 'Send via WhatsApp' : 'Envoyer sur WhatsApp'}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(submitted.id, buildSummaryText(submitted))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 bg-white/10 hover:bg-white/20 rounded-xl transition-colors cursor-pointer"
                  >
                    {copiedKey === submitted.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedKey === submitted.id
                      ? lang === 'en'
                        ? 'Copied'
                        : 'Copié'
                      : lang === 'en'
                      ? 'Copy brief'
                      : 'Copier'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="px-3 py-2 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    {lang === 'en' ? 'Dismiss' : 'Fermer'}
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Interactive Division Selector Grid */}
              <div>
                <span className="block text-xs font-semibold text-[#0C1524] mb-2.5">
                  {lang === 'en' ? '1. Select division' : '1. Choisir un pôle'}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {SERVICES.map((service) => {
                    const active = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => onChangeServiceId(service.id)}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition-all cursor-pointer ${
                          active
                            ? 'bg-[#0C1524] text-white border-[#0C1524] shadow-md'
                            : 'bg-[#F8FAFC] text-[#334155] border-slate-200 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <span
                          className={`block font-mono text-[10px] font-semibold ${
                            active ? 'text-[#fec606]' : 'text-[#8A6400]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <span className="block font-semibold mt-0.5 truncate">
                          {service.tabLabel[lang].replace(/^\d+\.\s*/, '')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Division-Specific Quick Scope Field */}
              {selectedServiceId === 'transport' && (
                <div className="animate-fade-in-up">
                  <span className="block text-xs font-semibold text-[#0C1524] mb-2">
                    {lang === 'en' ? 'Preferred corridor' : 'Corridor souhaité'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CORRIDOR_OPTIONS.map((corridor) => {
                      const active = detailScope === corridor;
                      return (
                        <button
                          key={corridor}
                          type="button"
                          onClick={() => {
                            setDetailScope(corridor);
                            if (!location) setLocation(corridor);
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#fec606] text-[#0C1524] border-[#fec606] font-semibold'
                              : 'bg-white text-[#475569] border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {corridor}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedServiceId === 'borewell' && (
                <div className="animate-fade-in-up">
                  <span className="block text-xs font-semibold text-[#0C1524] mb-2">
                    {lang === 'en' ? 'Target drilling depth' : 'Profondeur cible'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {DEPTH_OPTIONS.map((depth) => {
                      const active = detailScope === depth;
                      return (
                        <button
                          key={depth}
                          type="button"
                          onClick={() => setDetailScope(depth)}
                          className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#fec606] text-[#0C1524] border-[#fec606] font-semibold'
                              : 'bg-white text-[#475569] border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {depth}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedServiceId === 'rentals' && (
                <div className="animate-fade-in-up">
                  <span className="block text-xs font-semibold text-[#0C1524] mb-2">
                    {lang === 'en' ? 'Equipment category' : 'Type d’engin'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {EQUIPMENT_OPTIONS[lang].map((eq) => {
                      const active = detailScope === eq;
                      return (
                        <button
                          key={eq}
                          type="button"
                          onClick={() => setDetailScope(eq)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#fec606] text-[#0C1524] border-[#fec606] font-semibold'
                              : 'bg-white text-[#475569] border-slate-200 hover:border-slate-300'
                          }`}
                        >
                          {eq}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Contact Identity Fields */}
              <div className="pt-2 border-t border-slate-200/70 space-y-4">
                <span className="block text-xs font-semibold text-[#0C1524]">
                  {lang === 'en' ? '2. Your contact details' : '2. Vos coordonnées'}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      {lang === 'en' ? 'Full name *' : 'Nom complet *'}
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === 'en' ? 'Your full name' : 'Votre nom complet'}
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-company"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      {lang === 'en' ? 'Company / Organization' : 'Entreprise / Organisation'}
                    </label>
                    <input
                      id="inq-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={lang === 'en' ? 'Optional' : 'Optionnel'}
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      {lang === 'en' ? 'Email address *' : 'Adresse e-mail *'}
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      {lang === 'en' ? 'Phone / WhatsApp' : 'Téléphone / WhatsApp'}
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+228 ..."
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-location"
                      className="block text-xs font-medium text-[#334155] mb-1.5"
                    >
                      {lang === 'en' ? 'Project site / corridor' : 'Lieu / corridor'}
                    </label>
                    <input
                      id="inq-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={
                        lang === 'en'
                          ? 'e.g. Tabligbo, Lomé Port, Ouagadougou'
                          : 'ex. Tabligbo, Port de Lomé, Ouagadougou'
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-[#334155] mb-1.5">
                      {lang === 'en' ? 'Dispatch urgency' : 'Urgence'}
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F1F5F9] border border-slate-200 rounded-xl">
                      {(['standard', 'priority', 'immediate'] as UrgencyLevel[]).map(
                        (level) => {
                          const active = urgency === level;
                          return (
                            <button
                              key={level}
                              type="button"
                              onClick={() => setUrgency(level)}
                              className={`py-2 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#0C1524] text-white shadow-sm'
                                  : 'text-[#475569] hover:text-[#0C1524]'
                              }`}
                            >
                              {URGENCY_LABELS[level][lang]}
                            </button>
                          );
                        }
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Brief */}
              <div className="pt-2 border-t border-slate-200/70">
                <label
                  htmlFor="inq-message"
                  className="block text-xs font-semibold text-[#0C1524] mb-2"
                >
                  {lang === 'en' ? '3. Project scope & details *' : '3. Détails du projet *'}
                </label>
                <textarea
                  id="inq-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'en'
                      ? 'Share cargo type & tonnage, estimated monthly CBM, bore well depth, machinery count, or target start date...'
                      : 'Indiquez le type de marchandise, le tonnage ou volume mensuel, la profondeur de forage, le nombre d’engins ou la date souhaitée...'
                  }
                  className={`${inputCls} resize-y`}
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-sm font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="group btn-sheen btn-press inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_12px_28px_-10px_rgba(254,198,6,0.85)] hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524]"
                >
                  <Send className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                  <span className="relative z-10">{lang === 'en' ? 'Prepare & Submit Inquiry' : 'Préparer et envoyer'}</span>
                </button>
                <p className="text-xs text-[#64748B]">
                  {lang === 'en'
                    ? 'Saves locally with instant Email & WhatsApp send.'
                    : 'Sauvegardé localement avec envoi Email & WhatsApp.'}
                </p>
              </div>
            </form>
          </div>

          {/* Saved Inquiries History */}
          {savedList.length > 0 && (
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-7 shadow-[0_12px_30px_-24px_rgba(12,21,36,0.2)]">
              <div className="flex items-center justify-between gap-2 mb-4">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#8A6400]">
                  {lang === 'en' ? 'Recent Saved Inquiries' : 'Demandes récentes'}
                </p>
                <span className="font-mono text-[11px] text-[#64748B]">
                  {savedList.length} / 5
                </span>
              </div>
              <div className="divide-y divide-slate-100">
                {savedList.map((item) => {
                  const service = SERVICES.find((s) => s.id === item.serviceId);
                  return (
                    <div
                      key={item.id}
                      className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-mono tabular-nums font-semibold text-[#8A6400]">
                            {item.id}
                          </span>
                          <span className="font-semibold text-[#0C1524] truncate">
                            {service?.tabLabel[lang].replace(/^\d+\.\s*/, '') ?? item.serviceId}
                          </span>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#64748B] truncate">{item.name}</span>
                          {item.createdAt && (
                            <span className="text-[#94A3B8] text-[11px]">{item.createdAt}</span>
                          )}
                        </div>
                        <p className="text-xs text-[#64748B] truncate max-w-md mt-1">
                          {item.message}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={buildMailtoHref(item)}
                          className="px-2.5 py-1 text-[11px] font-semibold text-[#0C1524] bg-[#F1F5F9] hover:bg-[#fec606] rounded-lg transition-colors"
                        >
                          Email
                        </a>
                        <a
                          href={buildWhatsAppHref(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                        >
                          WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRemoveSaved(item.id)}
                          aria-label={lang === 'en' ? 'Remove inquiry' : 'Supprimer'}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
