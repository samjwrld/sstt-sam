import { useCallback, useEffect, useState } from 'react';
import {
  Anchor,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Droplets,
  Expand,
  HardHat,
  LayoutGrid,
  MapPin,
  Pause,
  Pickaxe,
  Play,
  SlidersHorizontal,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  Language,
  SERVICES,
  ServiceId,
  UI_COPY,
} from '../data/companyData';
import { prefersReducedMotion } from '../hooks/useScrollMotion';
import { PhotoFrame } from './PhotoFrame';
import { ScrollReveal } from './ScrollReveal';

interface ServicesExplorerProps {
  lang: Language;
  activeServiceId: ServiceId;
  onSelectService: (id: ServiceId) => void;
  onRequestQuote: (id: ServiceId) => void;
  onJumpToCorridor: (corridorId: string) => void;
  onOpenPhotoBySrc: (src: string) => void;
  hideHeader?: boolean;
}

type ViewMode = 'deck' | 'grid';

const SERVICE_ICONS: Record<ServiceId, typeof Truck> = {
  transport: Truck,
  mining: Pickaxe,
  borewell: Droplets,
  rentals: HardHat,
  maintenance: Wrench,
  unloading: Anchor,
};

const TOUR_DURATION_MS = 5500;

export function ServicesExplorer({
  lang,
  activeServiceId,
  onSelectService,
  onRequestQuote,
  onJumpToCorridor,
  onOpenPhotoBySrc,
  hideHeader = false,
}: ServicesExplorerProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('deck');
  const [previewId, setPreviewId] = useState<ServiceId | null>(null);
  const [autoPlay, setAutoPlay] = useState(false);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [tourCycle, setTourCycle] = useState(0);

  const displayedId = previewId ?? activeServiceId;
  const activeIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === displayedId)
  );
  const activeService = SERVICES[activeIndex] ?? SERVICES[0];
  const ActiveIcon = SERVICE_ICONS[activeService.id];

  const selectByIndex = useCallback(
    (index: number) => {
      const wrapped = (index + SERVICES.length) % SERVICES.length;
      setPreviewId(null);
      setTourCycle((c) => c + 1);
      onSelectService(SERVICES[wrapped].id);
    },
    [onSelectService]
  );

  // Optional auto-tour (only when explicitly toggled on, pauses on hover or reduced motion)
  useEffect(() => {
    if (!autoPlay || isPausedByHover || viewMode !== 'deck' || prefersReducedMotion()) {
      return;
    }
    const timer = window.setTimeout(() => {
      selectByIndex(activeIndex + 1);
    }, TOUR_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [autoPlay, isPausedByHover, viewMode, activeIndex, selectByIndex, tourCycle]);

  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      selectByIndex(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      selectByIndex(activeIndex - 1);
    }
  };

  return (
    <section
      id="services"
      className={`${
        hideHeader ? 'py-14 lg:py-20' : 'py-24 lg:py-32'
      } px-6 lg:px-10 bg-[#F4F6FA] relative overflow-hidden scroll-mt-20`}
    >
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.12)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto">
        {!hideHeader && (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-3">
                {UI_COPY.servicesSection.eyebrow[lang]}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0C1524] leading-[1.08]">
                {UI_COPY.servicesSection.heading[lang]}
              </h2>
            </div>
            <p className="text-[15px] text-[#475569] leading-relaxed max-w-md">
              {UI_COPY.servicesSection.intro[lang]}
            </p>
          </div>
        )}

        {/* Unified sleek control toolbar (replaces duplicate hero/tab/bento bars) */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4 min-w-0">
            <div className="flex items-baseline gap-1.5 font-mono tabular-nums shrink-0">
              <span className="text-xl font-bold text-[#0C1524]">
                {activeService.number}
              </span>
              <span className="text-xs text-[#64748B]">/ 06</span>
            </div>
            <span aria-hidden="true" className="h-5 w-px bg-slate-300 shrink-0" />
            <div className="flex items-center gap-1.5">
              {SERVICES.map((service, idx) => {
                const isSelected = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-label={`${service.number}. ${service.tabLabel[lang].replace(/^\d+\.\s*/, '')}`}
                    onClick={() => selectByIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] ${
                      isSelected
                        ? 'w-7 bg-[#0C1524]'
                        : 'w-2 bg-slate-300 hover:bg-[#8A6400]'
                    }`}
                  />
                );
              })}
            </div>
            <span className="hidden md:inline text-xs text-[#64748B] truncate">
              {lang === 'en'
                ? 'Hover or click any panel · Use ← → keys'
                : 'Survolez ou cliquez · Utilisez ← →'}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Prev / Next / Auto-Tour controls */}
            <div className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200/80 rounded-xl shadow-sm">
              <button
                type="button"
                onClick={() => selectByIndex(activeIndex - 1)}
                aria-label={lang === 'en' ? 'Previous division' : 'Pôle précédent'}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 text-[#0C1524] flex items-center justify-center btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0C1524]"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectByIndex(activeIndex + 1)}
                aria-label={lang === 'en' ? 'Next division' : 'Pôle suivant'}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 text-[#0C1524] flex items-center justify-center btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0C1524]"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              {viewMode === 'deck' && (
                <button
                  type="button"
                  onClick={() => {
                    setAutoPlay((prev) => !prev);
                    setTourCycle((c) => c + 1);
                  }}
                  aria-pressed={autoPlay}
                  aria-label={
                    autoPlay
                      ? lang === 'en'
                        ? 'Pause auto tour'
                        : 'Mettre en pause'
                      : lang === 'en'
                      ? 'Auto-play divisions'
                      : 'Lecture automatique'
                  }
                  className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-xs font-medium btn-press cursor-pointer transition-colors ${
                    autoPlay
                      ? 'bg-[#fec606] text-[#0C1524] font-semibold'
                      : 'text-[#475569] hover:bg-slate-100 hover:text-[#0C1524]'
                  }`}
                >
                  {autoPlay ? (
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span className="hidden sm:inline">
                    {autoPlay
                      ? lang === 'en'
                        ? 'Touring'
                        : 'Pause'
                      : lang === 'en'
                      ? 'Tour'
                      : 'Visite'}
                  </span>
                </button>
              )}
            </div>

            {/* Deck | Grid view switcher */}
            <div
              className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200/80 rounded-xl shadow-sm"
              role="group"
              aria-label={lang === 'en' ? 'Layout mode' : 'Mode d’affichage'}
            >
              <button
                type="button"
                onClick={() => setViewMode('deck')}
                aria-pressed={viewMode === 'deck'}
                className={`inline-flex items-center gap-1.5 px-3 h-8 text-xs font-semibold rounded-lg btn-press cursor-pointer transition-colors whitespace-nowrap ${
                  viewMode === 'deck'
                    ? 'bg-[#0C1524] text-white'
                    : 'text-[#475569] hover:text-[#0C1524]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'en' ? 'Deck' : 'Accordéon'}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 px-3 h-8 text-xs font-semibold rounded-lg btn-press cursor-pointer transition-colors whitespace-nowrap ${
                  viewMode === 'grid'
                    ? 'bg-[#0C1524] text-white'
                    : 'text-[#475569] hover:text-[#0C1524]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                {lang === 'en' ? 'Grid' : 'Grille'}
              </button>
            </div>
          </div>
        </div>

        {/* Mode 1: Interactive Expanding Accordion Deck */}
        {viewMode === 'deck' ? (
          <div
            onMouseEnter={() => setIsPausedByHover(true)}
            onMouseLeave={() => {
              setIsPausedByHover(false);
              setPreviewId(null);
            }}
            onKeyDown={handleDeckKeyDown}
            className="animate-panel-swap"
          >
            {/* Desktop Horizontal 6-Panel Expanding Deck */}
            <div
              role="tablist"
              aria-label={UI_COPY.servicesSection.eyebrow[lang]}
              className="hidden lg:flex items-stretch gap-2.5 h-[490px] xl:h-[530px]"
            >
              {SERVICES.map((service, idx) => {
                const isExpanded = service.id === activeService.id;
                const Icon = SERVICE_ICONS[service.id];
                const cleanLabel = service.tabLabel[lang].replace(/^\d+\.\s*/, '');

                return (
                  <div
                    key={service.id}
                    role="tab"
                    tabIndex={0}
                    aria-selected={isExpanded}
                    aria-controls={`service-brief-${service.id}`}
                    onMouseEnter={() => setPreviewId(service.id)}
                    onClick={() => selectByIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectByIndex(idx);
                      }
                    }}
                    className={`group relative rounded-3xl overflow-hidden cursor-pointer border transition-[flex-grow,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606] ${
                      isExpanded
                        ? 'flex-[5.2] border-[#fec606]/60 shadow-[0_28px_65px_-24px_rgba(12,21,36,0.55)] bg-[#0C1524]'
                        : 'flex-[0.76] min-w-[76px] border-slate-200/50 hover:border-[#fec606]/70 bg-[#0C1524] shadow-[0_14px_30px_-22px_rgba(12,21,36,0.45)]'
                    }`}
                  >
                    {/* Background render */}
                    <PhotoFrame
                      src={service.image}
                      alt={service.imageAlt[lang]}
                      fallbackTitle={service.title[lang]}
                      className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
                        isExpanded
                          ? 'scale-[1.03] opacity-100'
                          : 'scale-[1.12] opacity-55 grayscale-[35%] group-hover:opacity-80 group-hover:grayscale-0'
                      }`}
                    />

                    {/* Contrast scrim */}
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isExpanded
                          ? 'bg-gradient-to-t from-[#0C1524]/92 via-[#0C1524]/38 to-[#0C1524]/25'
                          : 'bg-gradient-to-t from-[#0C1524]/92 via-[#0C1524]/68 to-[#0C1524]/72 group-hover:via-[#0C1524]/50'
                      }`}
                    />

                    {/* Collapsed vertical slat state */}
                    <div
                      aria-hidden={isExpanded}
                      className={`absolute inset-0 p-5 flex flex-col items-center justify-between transition-opacity duration-200 ${
                        isExpanded ? 'opacity-0 pointer-events-none' : 'opacity-100'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#fec606] tabular-nums">
                          {service.number}
                        </span>
                        <span className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md text-white flex items-center justify-center group-hover:bg-[#fec606] group-hover:text-[#0C1524] group-hover:border-[#fec606] transition-colors">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="flex flex-col items-center gap-3 pb-1">
                        <span className="vertical-slat-title font-display italic text-lg font-bold tracking-tight text-white whitespace-nowrap">
                          {cleanLabel}
                        </span>
                      </div>
                    </div>

                    {/* Expanded active slat state */}
                    <div
                      aria-hidden={!isExpanded}
                      className={`absolute inset-0 p-7 xl:p-9 flex flex-col justify-between transition-all duration-300 ${
                        isExpanded
                          ? 'opacity-100 translate-y-0 delay-150'
                          : 'opacity-0 translate-y-3 pointer-events-none'
                      }`}
                    >
                      {/* Top row */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <span className="w-11 h-11 rounded-2xl bg-[#fec606] text-[#0C1524] flex items-center justify-center shadow-[0_8px_20px_-6px_rgba(254,198,6,0.75)] shrink-0">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </span>
                          <div>
                            <p className="font-mono text-xs font-semibold text-[#fec606] tracking-[0.12em]">
                              {service.number} / 06
                            </p>
                            <p className="text-xs text-slate-200 font-medium">
                              {cleanLabel}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          tabIndex={isExpanded ? 0 : -1}
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenPhotoBySrc(service.image);
                          }}
                          aria-label={UI_COPY.servicesSection.inspectPhoto[lang]}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#0C1524]/70 hover:bg-[#0C1524] backdrop-blur-md border border-white/20 rounded-xl btn-press cursor-pointer whitespace-nowrap"
                        >
                          <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                          {UI_COPY.servicesSection.inspectPhoto[lang]}
                        </button>
                      </div>

                      {/* Bottom focal content */}
                      <div className="flex items-end justify-between gap-6">
                        <div className="max-w-xl">
                          {service.primaryClient && (
                            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-slate-300 mb-2">
                              {service.primaryClient[lang]}
                            </p>
                          )}
                          <h3 className="font-display text-3xl xl:text-4xl font-bold text-white leading-[1.08] tracking-tight">
                            {service.title[lang]}
                          </h3>
                          <p className="mt-2.5 text-sm xl:text-[15px] text-slate-200 leading-relaxed line-clamp-2">
                            {service.shortDesc[lang]}
                          </p>
                        </div>

                        <div className="glass-dark rounded-2xl px-5 py-3.5 shrink-0 text-right">
                          <p className="font-mono tabular-nums text-2xl xl:text-3xl font-semibold text-[#fec606] leading-none">
                            {service.highlightMetric}
                          </p>
                          <p className="text-xs text-slate-200 mt-1.5 whitespace-nowrap">
                            {service.highlightLabel[lang]}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Auto-tour progress hairline */}
                    {isExpanded && autoPlay && !isPausedByHover && (
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-1 bg-white/15 overflow-hidden"
                      >
                        <div
                          key={`${service.id}-${tourCycle}`}
                          className="h-full w-full bg-[#fec606] animate-tour-progress"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Mobile & Tablet Vertical Interactive Accordion Stack */}
            <div className="lg:hidden space-y-2.5">
              {SERVICES.map((service, idx) => {
                const isExpanded = service.id === activeService.id;
                const Icon = SERVICE_ICONS[service.id];
                const cleanLabel = service.tabLabel[lang].replace(/^\d+\.\s*/, '');

                return (
                  <div
                    key={service.id}
                    className={`rounded-2xl overflow-hidden border transition-all duration-300 ${
                      isExpanded
                        ? 'bg-[#0C1524] text-white border-[#fec606]/60 shadow-[0_20px_45px_-20px_rgba(12,21,36,0.5)]'
                        : 'bg-white text-[#0C1524] border-slate-200/80 shadow-sm'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectByIndex(idx)}
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isExpanded
                              ? 'bg-[#fec606] text-[#0C1524]'
                              : 'bg-[#F4F6FA] text-[#8A6400]'
                          }`}
                        >
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span
                              className={`font-mono text-xs font-semibold tabular-nums ${
                                isExpanded ? 'text-[#fec606]' : 'text-[#8A6400]'
                              }`}
                            >
                              {service.number}
                            </span>
                            <span className="font-display italic text-base font-bold truncate">
                              {cleanLabel}
                            </span>
                          </div>
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isExpanded ? 'text-[#fec606]' : 'text-[#64748B]'
                        }`}
                      >
                        {service.highlightMetric}
                      </span>
                    </button>

                    {isExpanded && (
                      <div className="animate-panel-swap">
                        <div className="relative aspect-[16/9] bg-[#0C1524]">
                          <PhotoFrame
                            src={service.image}
                            alt={service.imageAlt[lang]}
                            fallbackTitle={service.title[lang]}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0C1524] via-transparent to-transparent" />
                        </div>
                        <div className="px-4 pb-5 pt-2">
                          <h3 className="font-display text-xl font-bold text-white leading-snug">
                            {service.title[lang]}
                          </h3>
                          <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                            {service.shortDesc[lang]}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Mode 2: Sleek 2x3 Interactive Comparison Matrix */
          <div className="animate-panel-swap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES.map((service, idx) => {
              const isSelected = service.id === activeService.id;
              const Icon = SERVICE_ICONS[service.id];
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => selectByIndex(idx)}
                  className={`group text-left rounded-3xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] ${
                    isSelected
                      ? 'bg-[#0C1524] text-white border-[#fec606] shadow-[0_24px_50px_-22px_rgba(12,21,36,0.55)]'
                      : 'bg-white text-[#0C1524] border-slate-200/80 shadow-[0_14px_32px_-24px_rgba(12,21,36,0.2)]'
                  }`}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#0C1524]">
                    <PhotoFrame
                      src={service.image}
                      alt={service.imageAlt[lang]}
                      fallbackTitle={service.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1524]/85 via-[#0C1524]/15 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#fec606]">
                        <Icon className="w-4 h-4" aria-hidden="true" />
                        {service.number} / 06
                      </span>
                      <span className="font-mono text-xs text-white bg-[#0C1524]/75 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg">
                        {service.highlightMetric}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold leading-snug">
                        {service.title[lang]}
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isSelected ? 'text-slate-300' : 'text-[#475569]'
                        }`}
                      >
                        {service.shortDesc[lang]}
                      </p>
                    </div>
                    <p
                      className={`mt-4 pt-3 border-t text-xs font-semibold ${
                        isSelected
                          ? 'border-white/10 text-[#fec606]'
                          : 'border-slate-100 text-[#8A6400]'
                      }`}
                    >
                      {isSelected
                        ? lang === 'en'
                          ? 'Selected — viewing scope below'
                          : 'Sélectionné — détails ci-dessous'
                        : lang === 'en'
                        ? 'Select to inspect scope'
                        : 'Sélectionner ce pôle'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Synchronized Deep-Dive Brief directly below the deck */}
        <ScrollReveal className="mt-7">
          <div
            key={activeService.id}
            id={`service-brief-${activeService.id}`}
            role="tabpanel"
            className="animate-panel-swap glass-light rounded-3xl p-7 sm:p-9 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Narrative & Numbered Operational Scope */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B] mb-3">
                <span className="font-mono tabular-nums font-semibold text-[#8A6400]">
                  {activeService.number} / 06
                </span>
                {activeService.primaryClient && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{activeService.primaryClient[lang]}</span>
                  </>
                )}
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#0C1524] tracking-tight leading-[1.08]">
                {activeService.title[lang]}
              </h3>

              <p className="mt-4 text-[15px] text-[#334155] leading-relaxed max-w-2xl">
                {activeService.fullDesc[lang]}
              </p>

              <div className="mt-7 pt-6 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeService.keyFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F4F6FA] border border-slate-200/70"
                  >
                    <span
                      className="font-mono text-xs font-semibold text-[#8A6400] tabular-nums mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-sm text-[#1E293B] leading-snug">
                      {fact[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Dark frosted action dock */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0C1524] text-white p-6 sm:p-7 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="animate-sheen-drift absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.22)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
              />
              <div className="relative">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400">
                      {activeService.highlightLabel[lang]}
                    </p>
                    <p className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-[#fec606] leading-tight mt-1">
                      {activeService.highlightMetric}
                    </p>
                  </div>
                  <span className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center text-[#fec606] shrink-0">
                    <ActiveIcon className="w-6 h-6" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(activeService.id)}
                    className="group btn-sheen btn-press w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_10px_24px_-10px_rgba(254,198,6,0.75)] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span className="relative z-10">
                      {UI_COPY.servicesSection.quoteButtonPrefix[lang]}{' '}
                      {activeService.tabLabel[lang].replace(/^\d+\.\s*/, '')}
                    </span>
                    <ArrowRight
                      className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onJumpToCorridor(activeService.corridorId)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-white bg-white/8 hover:bg-white/16 border border-white/12 rounded-xl btn-press cursor-pointer whitespace-nowrap"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#fec606]" aria-hidden="true" />
                      {UI_COPY.servicesSection.viewOnMap[lang]}
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenPhotoBySrc(activeService.image)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-medium text-white bg-white/8 hover:bg-white/16 border border-white/12 rounded-xl btn-press cursor-pointer whitespace-nowrap"
                    >
                      <Expand className="w-3.5 h-3.5 text-[#fec606]" aria-hidden="true" />
                      {UI_COPY.servicesSection.inspectPhoto[lang]}
                    </button>
                  </div>

                  {activeService.id === 'borewell' && (
                    <button
                      type="button"
                      onClick={() =>
                        document
                          .getElementById('rig-depth-explorer')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#fec606] bg-[#fec606]/10 hover:bg-[#fec606]/18 border border-[#fec606]/30 rounded-xl btn-press cursor-pointer"
                    >
                      <span>
                        {lang === 'en'
                          ? 'Open 50m–450m depth simulator'
                          : 'Simulateur de profondeur 50–450 m'}
                      </span>
                      <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
