import { type CSSProperties, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { COMPANY_INFO, Language, UI_COPY } from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';

interface NavItem {
  page: PageRoute;
  label: string;
}

interface MobileNavDrawerProps {
  open: boolean;
  lang: Language;
  currentPage: PageRoute;
  navItems: NavItem[];
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: (page: PageRoute, param?: string) => void;
  onChangeLang: (lang: Language) => void;
}

const EXIT_DURATION_MS = 320;
const PRIMARY_PHONE_RAW = COMPANY_INFO.phones[0].replace(/[^0-9]/g, '');

export function MobileNavDrawer({
  open,
  lang,
  currentPage,
  navItems,
  triggerRef,
  onClose,
  onNavigate,
  onChangeLang,
}: MobileNavDrawerProps) {
  const [rendered, setRendered] = useState(open);
  const [visible, setVisible] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const [logoError, setLogoError] = useState(false);
  const wasOpenRef = useRef(false);

  // Smooth mount/enter and delayed exit unmount so slide-out always animates cleanly
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      setRendered(true);
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setVisible(true));
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setVisible(false);
    const timer = window.setTimeout(() => {
      setRendered(false);
    }, EXIT_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Body scroll lock, Escape handler, and accessible focus management
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose, triggerRef]);

  if (!rendered) return null;

  const quickActions = [
    {
      id: 'call',
      label: lang === 'en' ? 'Call Lomé' : 'Appeler',
      sublabel: COMPANY_INFO.phones[0],
      icon: Phone,
      href: `tel:+${PRIMARY_PHONE_RAW}`,
      external: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      sublabel: lang === 'en' ? 'Quick chat' : 'Message direct',
      icon: MessageCircle,
      href: `https://wa.me/${PRIMARY_PHONE_RAW}`,
      external: true,
    },
    {
      id: 'email',
      label: lang === 'en' ? 'Email' : 'E-mail',
      sublabel: COMPANY_INFO.email,
      icon: Mail,
      href: `mailto:${COMPANY_INFO.email}`,
      external: false,
    },
  ];

  return (
    <div
      className="md:hidden fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Mobile navigation menu' : 'Menu de navigation mobile'}
    >
      {/* Fading blurred backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`mobile-drawer-backdrop absolute inset-0 bg-[#040912]/72 backdrop-blur-sm transition-opacity duration-300 ease-out ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Slide-in frosted dark panel matching desktop design language */}
      <aside
        className={`mobile-drawer-panel relative h-full w-full max-w-[340px] bg-[#0C1524]/97 backdrop-blur-2xl border-l border-white/12 shadow-[-24px_0_70px_-20px_rgba(0,0,0,0.8)] flex flex-col justify-between overflow-y-auto overflow-x-hidden transition-transform duration-[320ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          visible ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Ambient matching grid + sheen glow */}
        <div
          aria-hidden="true"
          className="absolute -inset-10 ambient-grid-pattern animate-grid-pan opacity-75 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="animate-sheen-drift absolute -top-20 -right-16 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.2)_0%,rgba(254,198,6,0)_72%)] pointer-events-none"
        />

        {/* Top Bar inside Drawer */}
        <div className="relative z-10 flex flex-col">
          <div className="px-6 h-20 flex items-center justify-between gap-4 border-b border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={COMPANY_INFO.legalName}
              className="group flex items-center gap-3 min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fec606] rounded-xl"
            >
              {!logoError ? (
                <span className="h-[64px] w-[72px] flex items-center justify-center transition-transform duration-200 ease-out group-hover:scale-105 shrink-0 overflow-hidden">
                  <img
                    src={COMPANY_INFO.logoSrc}
                    alt={COMPANY_INFO.legalName}
                    referrerPolicy="no-referrer"
                    onError={() => setLogoError(true)}
                    className="h-full w-full object-contain scale-[1.12] translate-y-[2px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
                  />
                </span>
              ) : null}
              <span className="font-display italic text-base font-bold tracking-tight text-white group-hover:text-[#fec606] transition-colors whitespace-nowrap truncate">
                {COMPANY_INFO.shortName}
              </span>
            </button>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close navigation menu' : 'Fermer le menu'}
              className="w-11 h-11 rounded-xl bg-white/8 hover:bg-[#fec606] text-white hover:text-[#0C1524] border border-white/12 flex items-center justify-center btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Staggered Primary Navigation Links */}
          <nav
            aria-label={lang === 'en' ? 'Mobile primary navigation' : 'Navigation principale mobile'}
            className="px-4 pt-5 pb-4 space-y-1.5"
          >
            <p className="px-3 pb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
              {lang === 'en' ? 'Navigate' : 'Navigation'}
            </p>
            {navItems.map((item, idx) => {
              const active = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onNavigate(item.page)}
                  style={{ '--drawer-delay': `${60 + idx * 45}ms` } as CSSProperties}
                  className={`mobile-drawer-item group w-full min-h-[48px] px-3.5 py-3 rounded-2xl flex items-center justify-between gap-3 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606] ${
                    visible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-5'
                  } ${
                    active
                      ? 'bg-[#fec606]/14 text-white border border-[#fec606]/40 shadow-[0_8px_24px_-12px_rgba(254,198,6,0.45)]'
                      : 'text-slate-200 hover:bg-white/8 hover:text-white border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        active ? 'text-[#fec606] font-semibold' : 'text-slate-500 group-hover:text-[#fec606]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display italic text-xl font-bold tracking-tight truncate">
                      {item.label}
                    </span>
                  </div>

                  <ChevronRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      active
                        ? 'text-[#fec606] translate-x-0.5'
                        : 'text-slate-500 group-hover:text-white group-hover:translate-x-0.5'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </nav>

          {/* Accessible Quick Action Badges */}
          <div
            style={{ '--drawer-delay': `${60 + navItems.length * 45}ms` } as CSSProperties}
            className={`mobile-drawer-item px-5 pt-4 pb-5 border-t border-white/10 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-5'
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-3">
              {lang === 'en' ? 'Quick Actions' : 'Accès rapides'}
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <a
                    key={action.id}
                    href={action.href}
                    target={action.external ? '_blank' : undefined}
                    rel={action.external ? 'noopener noreferrer' : undefined}
                    onClick={onClose}
                    className="group min-h-[56px] p-3 rounded-2xl bg-white/6 hover:bg-white/12 border border-white/10 hover:border-[#fec606]/45 flex items-center gap-2.5 transition-colors btn-press focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#fec606]/15 text-[#fec606] group-hover:bg-[#fec606] group-hover:text-[#0C1524] flex items-center justify-center shrink-0 transition-colors">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-white leading-tight truncate">
                        {action.label}
                      </span>
                      <span className="block font-mono text-[10px] text-slate-400 truncate mt-0.5">
                        {action.sublabel}
                      </span>
                    </span>
                  </a>
                );
              })}

              <button
                type="button"
                onClick={() => onNavigate('corridors')}
                className="group min-h-[56px] p-3 rounded-2xl bg-white/6 hover:bg-white/12 border border-white/10 hover:border-[#fec606]/45 flex items-center gap-2.5 text-left transition-colors btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
              >
                <span className="w-8 h-8 rounded-xl bg-[#fec606]/15 text-[#fec606] group-hover:bg-[#fec606] group-hover:text-[#0C1524] flex items-center justify-center shrink-0 transition-colors">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold text-white leading-tight truncate">
                    {lang === 'en' ? 'Corridors' : 'Corridors'}
                  </span>
                  <span className="block font-mono text-[10px] text-slate-400 truncate mt-0.5">
                    {lang === 'en' ? 'West Africa' : 'Afrique de l’Ouest'}
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA, Language Switcher & Office Info */}
        <div
          style={{ '--drawer-delay': `${120 + navItems.length * 45}ms` } as CSSProperties}
          className={`mobile-drawer-item relative z-10 px-5 pt-4 pb-6 border-t border-white/10 bg-[#080F1A]/75 space-y-4 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="group btn-sheen btn-press w-full min-h-[48px] px-5 py-3 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_12px_28px_-12px_rgba(254,198,6,0.75)] flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="relative z-10">
              {lang === 'en' ? 'Request a Quote' : 'Demander un devis'}
            </span>
            <ArrowRight
              className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </button>

          <div className="flex items-center justify-between gap-3">
            <div
              className="inline-flex items-center bg-white/8 rounded-xl p-1 border border-white/10"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`min-h-[34px] px-3 text-xs font-mono font-medium rounded-lg btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#fec606] ${
                  lang === 'en' ? 'bg-[#fec606] text-[#0C1524] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                className={`min-h-[34px] px-3 text-xs font-mono font-medium rounded-lg btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#fec606] ${
                  lang === 'fr' ? 'bg-[#fec606] text-[#0C1524] font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>

            <p className="text-[10px] text-slate-400 text-right leading-snug">
              {COMPANY_INFO.addressLine1}
              <br />
              Lomé, Togo
            </p>
          </div>
          <p className="text-[11px] italic text-slate-500 text-center">
            {UI_COPY.hero.motto[lang]}
          </p>
        </div>
      </aside>
    </div>
  );
}
