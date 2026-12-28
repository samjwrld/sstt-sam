import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  COMPANY_INFO,
  Language,
  SERVICES,
  ServiceId,
  UI_COPY,
} from './data/companyData';
import { PageRoute, useHashRoute } from './hooks/useHashRoute';
import { useScrollMetrics } from './hooks/useScrollMotion';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CorridorsPage } from './pages/CorridorsPage';
import { FleetPage } from './pages/FleetPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { MobileNavDrawer } from './components/MobileNavDrawer';

const VALID_SERVICE_IDS = new Set<ServiceId>(SERVICES.map((s) => s.id));

export default function App() {
  const { route, navigate } = useHashRoute();
  const [lang, setLang] = useState<Language>('en');
  const [contactServiceId, setContactServiceId] = useState<ServiceId>('transport');
  const [prefillMessage, setPrefillMessage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { progress: scrollProgress, scrolled } = useScrollMetrics();

  // Sync deep-linked contact service parameter (#/contact/<serviceId>)
  useEffect(() => {
    if (
      route.page === 'contact' &&
      route.param &&
      VALID_SERVICE_IDS.has(route.param as ServiceId)
    ) {
      setContactServiceId(route.param as ServiceId);
    }
  }, [route]);

  // Illuminate dark-blue ambient cloud backdrops softly beneath the cursor
  useEffect(() => {
    let rafId: number | null = null;
    let lastX = 0;
    let lastY = 0;

    const updateGlow = () => {
      rafId = null;
      const layers = document.querySelectorAll<HTMLElement>('.ambient-grid-pattern');
      layers.forEach((layer) => {
        const container = layer.parentElement;
        if (!container) return;
        const containerRect = container.getBoundingClientRect();
        const inside =
          lastX >= containerRect.left - 80 &&
          lastX <= containerRect.right + 80 &&
          lastY >= containerRect.top - 80 &&
          lastY <= containerRect.bottom + 80;

        if (inside) {
          const layerRect = layer.getBoundingClientRect();
          const x = ((lastX - layerRect.left) / (layerRect.width || 1)) * 100;
          const y = ((lastY - layerRect.top) / (layerRect.height || 1)) * 100;
          layer.style.setProperty('--glow-x', `${x.toFixed(2)}%`);
          layer.style.setProperty('--glow-y', `${y.toFixed(2)}%`);
          layer.style.setProperty('--glow-opacity', '1');
        } else {
          layer.style.setProperty('--glow-opacity', '0');
        }
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateGlow);
      }
    };

    const handlePointerLeave = () => {
      document.querySelectorAll<HTMLElement>('.ambient-grid-pattern').forEach((layer) => {
        layer.style.setProperty('--glow-opacity', '0');
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, param?: string) => {
      setMobileMenuOpen(false);
      navigate(page, param);
    },
    [navigate]
  );

  const handleRequestQuote = useCallback(
    (serviceId: ServiceId, note?: string) => {
      setContactServiceId(serviceId);
      if (note) {
        setPrefillMessage(note);
      }
      handleNavigate('contact', serviceId);
    },
    [handleNavigate]
  );

  const handleClearPrefill = useCallback(() => {
    setPrefillMessage('');
  }, []);

  const navItems: { page: PageRoute; label: string }[] = [
    { page: 'home', label: UI_COPY.nav.home[lang] },
    { page: 'services', label: UI_COPY.nav.services[lang] },
    { page: 'corridors', label: UI_COPY.nav.corridors[lang] },
    { page: 'fleet', label: UI_COPY.nav.fleet[lang] },
    { page: 'about', label: UI_COPY.nav.about[lang] },
  ];

  const renderPage = () => {
    switch (route.page) {
      case 'services':
        return (
          <ServicesPage
            lang={lang}
            initialServiceId={route.param}
            onNavigate={handleNavigate}
            onRequestQuote={handleRequestQuote}
          />
        );
      case 'corridors':
        return (
          <CorridorsPage
            lang={lang}
            initialNodeId={route.param}
            onNavigate={handleNavigate}
            onRequestQuote={handleRequestQuote}
          />
        );
      case 'fleet':
        return (
          <FleetPage
            lang={lang}
            initialPhotoId={route.param}
            onNavigate={handleNavigate}
            onRequestQuote={handleRequestQuote}
          />
        );
      case 'about':
        return (
          <AboutPage
            lang={lang}
            initialProjectId={route.param}
            onNavigate={handleNavigate}
            onRequestQuote={handleRequestQuote}
          />
        );
      case 'contact':
        return (
          <ContactPage
            lang={lang}
            selectedServiceId={contactServiceId}
            onChangeServiceId={setContactServiceId}
            prefillMessage={prefillMessage}
            onClearPrefill={handleClearPrefill}
            onNavigate={handleNavigate}
          />
        );
      case 'home':
      default:
        return (
          <HomePage
            lang={lang}
            onChangeLang={setLang}
            onNavigate={handleNavigate}
            onRequestQuote={handleRequestQuote}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] text-[#0C1524] flex flex-col">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          scrolled
            ? 'bg-[#0C1524]/92 backdrop-blur-2xl border-white/14 shadow-[0_14px_38px_-20px_rgba(0,0,0,0.65)]'
            : 'bg-[#0C1524]/82 backdrop-blur-xl border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand logo (+ wordmark on lg+) */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            aria-label={COMPANY_INFO.legalName}
            className="group flex items-center gap-3.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fec606] rounded-xl"
          >
            {!logoError ? (
              <span className="h-[66px] w-[76px] sm:h-[72px] sm:w-[82px] flex items-center justify-center transition-transform duration-200 ease-out group-hover:scale-105 shrink-0 overflow-hidden">
                <img
                  src={COMPANY_INFO.logoSrc}
                  alt={COMPANY_INFO.legalName}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-contain scale-[1.12] translate-y-[2px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
                />
              </span>
            ) : null}
            <span
              className={`font-display italic text-lg xl:text-xl font-bold tracking-tight text-white group-hover:text-[#fec606] transition-colors whitespace-nowrap ${
                logoError ? 'inline' : 'hidden lg:inline'
              }`}
            >
              {COMPANY_INFO.shortName}
            </span>
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300"
            aria-label={lang === 'en' ? 'Primary navigation' : 'Navigation principale'}
          >
            {navItems.map((item) => {
              const active = route.page === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => handleNavigate(item.page)}
                  className={`group relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fec606] ${
                    active
                      ? 'text-white font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="animate-nav-indicator absolute left-0 right-0 -bottom-[27px] h-[2px] bg-[#fec606] rounded-full"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[27px] h-[2px] bg-white/35 rounded-full origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-200 ease-out"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('contact')}
              className={`hidden md:inline-flex items-center px-4 py-2 text-xs font-semibold rounded-xl btn-sheen btn-press whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                route.page === 'contact'
                  ? 'bg-white text-[#0C1524] shadow-md'
                  : 'text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] shadow-[0_6px_18px_-8px_rgba(254,198,6,0.75)] hover:-translate-y-0.5'
              }`}
            >
              <span className="relative z-10">{UI_COPY.nav.cta[lang]}</span>
            </button>
            <button
              ref={mobileMenuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-haspopup="dialog"
              aria-label={
                mobileMenuOpen
                  ? lang === 'en'
                    ? 'Close menu'
                    : 'Fermer le menu'
                  : lang === 'en'
                  ? 'Open menu'
                  : 'Ouvrir le menu'
              }
              className="md:hidden w-11 h-11 rounded-xl bg-white/10 hover:bg-white/18 backdrop-blur-md text-white flex items-center justify-center btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
            >
              <span
                className={`inline-flex transition-transform duration-200 ease-out ${
                  mobileMenuOpen ? 'rotate-90' : 'rotate-0'
                }`}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </span>
            </button>
          </div>
        </div>

        {/* Hairline scroll progress bar */}
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent overflow-hidden">
          <div
            className="scroll-progress-bar h-full w-full bg-gradient-to-r from-[#fec606]/75 via-[#fec606] to-[#ffe066]"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

      </header>

      {/* Accessible Slide-In Mobile Navigation Drawer (rendered outside sticky header so backdrop fills full viewport) */}
      <MobileNavDrawer
        open={mobileMenuOpen}
        lang={lang}
        currentPage={route.page}
        navItems={navItems}
        triggerRef={mobileMenuTriggerRef}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavigate}
        onChangeLang={setLang}
      />

      {/* Active Page Viewport with smooth page-enter transition */}
      <main id="top" className="flex-1">
        <div key={route.page} className="animate-page-enter">
          {renderPage()}
        </div>
      </main>

      {/* Persistent Quiet Footer */}
      <footer className="bg-[#080F1A] text-slate-400 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
            {!logoError ? (
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                aria-label={COMPANY_INFO.legalName}
                className="group h-20 w-[92px] sm:h-24 sm:w-[108px] flex items-center justify-center shrink-0 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fec606] rounded-xl"
              >
                <img
                  src={COMPANY_INFO.logoSrc}
                  alt={COMPANY_INFO.legalName}
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-contain scale-[1.12] translate-y-[2.5px] transition-transform duration-200 ease-out group-hover:scale-[1.18]"
                />
              </button>
            ) : null}
            <div>
              <p className="font-display italic text-2xl font-bold text-white tracking-tight">
                {COMPANY_INFO.legalName}
              </p>
              <p className="text-xs italic text-slate-400 mt-1">
                {UI_COPY.hero.motto[lang]}
              </p>
              <p className="text-xs text-slate-400 mt-4">
                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
              </p>
              <p className="font-mono tabular-nums text-xs text-slate-500 mt-1">
                RC N° {COMPANY_INFO.rcNumber} · COE N° {COMPANY_INFO.coeNumber}
              </p>
            </div>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer navigation">
                {navItems.map((item) => (
                  <button
                    key={item.page}
                    type="button"
                    onClick={() => handleNavigate(item.page)}
                    className={`hover:text-white transition-colors whitespace-nowrap cursor-pointer ${
                      route.page === item.page ? 'text-[#fec606] font-medium' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => handleNavigate('contact')}
                  className={`hover:text-white transition-colors whitespace-nowrap cursor-pointer ${
                    route.page === 'contact' ? 'text-[#fec606] font-medium' : ''
                  }`}
                >
                  {UI_COPY.nav.contact[lang]}
                </button>
              </nav>

              <div
                className="inline-flex items-center bg-white/6 rounded-lg p-0.5 border border-white/10"
                role="group"
                aria-label="Footer language switcher"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-2 py-0.5 text-[11px] font-mono rounded-md cursor-pointer transition-colors ${
                    lang === 'en'
                      ? 'bg-[#fec606] text-[#0C1524] font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang('fr')}
                  className={`px-2 py-0.5 text-[11px] font-mono rounded-md cursor-pointer transition-colors ${
                    lang === 'fr'
                      ? 'bg-[#fec606] text-[#0C1524] font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  FR
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] sm:text-xs text-slate-500">
              <span className="whitespace-nowrap">
                © {new Date().getFullYear()} {COMPANY_INFO.legalName}
              </span>
              <span className="hidden sm:inline text-slate-600" aria-hidden="true">
                ·
              </span>
              <span className="whitespace-nowrap">
                Handcrafted by{' '}
                <a
                  href="https://www.boldblank.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-[#fec606] font-medium no-underline transition-colors"
                >
                  Boldblank
                </a>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
