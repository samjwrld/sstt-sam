import { type CSSProperties, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  Pause,
  Play,
  ZoomIn,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GalleryPhoto,
  Language,
  ServiceId,
  UI_COPY,
} from '../data/companyData';
import { FLEET_ASSET_META } from '../data/fleetHighlights';
import { prefersReducedMotion } from '../hooks/useScrollMotion';
import { PageRoute } from '../hooks/useHashRoute';
import { PhotoFrame } from '../components/PhotoFrame';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageFlowBanner } from '../components/PageFlowBanner';
import { FleetDetailModal } from '../components/FleetDetailModal';

interface FleetPageProps {
  lang: Language;
  initialPhotoId?: string;
  onNavigate?: (page: PageRoute, param?: string) => void;
  onRequestQuote?: (serviceId: ServiceId, note?: string) => void;
}

type GalleryFilter = 'all' | GalleryPhoto['category'];

const FILTER_KEYS: GalleryFilter[] = ['all', 'mining', 'borewell', 'machinery', 'port'];
const TOUR_INTERVAL_MS = 5500;

function getCircularOffset(index: number, active: number, length: number): number {
  if (length <= 1) return 0;
  let diff = index - active;
  const half = length / 2;
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

export function FleetPage({ lang, initialPhotoId, onNavigate, onRequestQuote }: FleetPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number>(() => {
    if (initialPhotoId) {
      const idx = GALLERY_PHOTOS.findIndex((p) => p.id === initialPhotoId);
      return idx >= 0 ? idx : 0;
    }
    return 0;
  });
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [tourCycle, setTourCycle] = useState(0);

  // Smooth 3D card tilt on the centered coverflow render
  const [tilt, setTilt] = useState<{ rx: number; ry: number; gx: number; gy: number }>({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
  });

  // Pointer drag / swipe tracking
  const dragStartXRef = useRef<number | null>(null);
  const modalTriggerRef = useRef<HTMLElement | null>(null);

  // Responsive fleet detail & zoom modal
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  const safeActiveIndex =
    filteredPhotos.length > 0 ? activeIndex % filteredPhotos.length : 0;
  const activePhoto = filteredPhotos[safeActiveIndex] ?? GALLERY_PHOTOS[0];
  const activeMeta = FLEET_ASSET_META[activePhoto.id];
  const features = activeMeta?.hotspots ?? [];
  const activeFeature = features[activeFeatureIdx] ?? features[0] ?? null;

  useEffect(() => {
    if (initialPhotoId) {
      const idx = GALLERY_PHOTOS.findIndex((p) => p.id === initialPhotoId);
      if (idx >= 0) {
        setFilter('all');
        setActiveIndex(idx);
        setActiveFeatureIdx(0);
      }
    }
  }, [initialPhotoId]);

  const handleChangeFilter = (nextFilter: GalleryFilter) => {
    setFilter(nextFilter);
    setActiveIndex(0);
    setActiveFeatureIdx(0);
    setTourCycle((c) => c + 1);
  };

  const selectIndex = useCallback(
    (idx: number) => {
      if (filteredPhotos.length === 0) return;
      const wrapped = (idx + filteredPhotos.length) % filteredPhotos.length;
      setActiveIndex(wrapped);
      setActiveFeatureIdx(0);
      setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
      setTourCycle((c) => c + 1);
    },
    [filteredPhotos.length]
  );

  // Optional auto-tour
  useEffect(() => {
    if (
      !autoPlay ||
      hoverPaused ||
      lightboxPhotoId !== null ||
      filteredPhotos.length <= 1 ||
      prefersReducedMotion()
    ) {
      return;
    }
    const timer = window.setTimeout(() => {
      selectIndex(safeActiveIndex + 1);
    }, TOUR_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [
    autoPlay,
    hoverPaused,
    lightboxPhotoId,
    filteredPhotos.length,
    safeActiveIndex,
    selectIndex,
    tourCycle,
  ]);

  // Keyboard navigation on the 3D stage (when modal is closed)
  useEffect(() => {
    if (lightboxPhotoId !== null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        selectIndex(safeActiveIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        selectIndex(safeActiveIndex - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxPhotoId, safeActiveIndex, selectIndex]);

  const openDetailModal = (photoId: string, trigger?: HTMLElement | null) => {
    if (trigger) modalTriggerRef.current = trigger;
    const idx = filteredPhotos.findIndex((p) => p.id === photoId);
    if (idx >= 0) {
      setActiveIndex(idx);
      setActiveFeatureIdx(0);
    }
    setLightboxPhotoId(photoId);
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartXRef.current = e.clientX;
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const delta = e.clientX - dragStartXRef.current;
    dragStartXRef.current = null;
    if (Math.abs(delta) > 48) {
      selectIndex(delta < 0 ? safeActiveIndex + 1 : safeActiveIndex - 1);
    }
  };

  const handleQuote = (photo: GalleryPhoto) => {
    const meta = FLEET_ASSET_META[photo.id];
    if (!onRequestQuote || !meta) return;
    onRequestQuote(
      meta.serviceId,
      lang === 'en'
        ? `Fleet inquiry: ${photo.title.en} (${meta.marque} — ${photo.location.en}).`
        : `Demande flotte : ${photo.title.fr} (${meta.marque} — ${photo.location.fr}).`
    );
  };

  const openFromMosaic = (photo: GalleryPhoto, trigger: HTMLButtonElement) => {
    openDetailModal(photo.id, trigger);
  };

  return (
    <div>
      {/* 1. Interactive 3D Coverflow Fleet Stage (Dark #0C1524 — recreated renders only) */}
      <section
        id="fleet-coverflow"
        className="relative overflow-hidden bg-[#0C1524] text-white pt-12 pb-16 lg:pt-14 lg:pb-20 scroll-mt-20"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        {/* Dynamic ambient glow behind active card */}
        <div
          aria-hidden="true"
          className="absolute -inset-14 ambient-grid-pattern animate-grid-pan pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="animate-sheen-drift absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[440px] rounded-full bg-[radial-gradient(ellipse,rgba(254,198,6,0.18)_0%,rgba(254,198,6,0)_68%)] pointer-events-none"
        />

        {/* Header & Unified Category Filter */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 mb-8 lg:mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p
              className="animate-hero-item font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-2.5"
              style={{ '--hero-delay': '40ms' } as CSSProperties}
            >
              {lang === 'en' ? 'Fleet Gallery' : 'Galerie de la flotte'}
            </p>
            <h1
              className="animate-hero-item font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.06]"
              style={{ '--hero-delay': '100ms' } as CSSProperties}
            >
              {lang === 'en' ? 'Machines built for heavy work' : 'Des engins taillés pour le terrain'}
            </h1>
          </div>

          <div
            className="animate-hero-item flex flex-wrap items-center gap-2 shrink-0"
            style={{ '--hero-delay': '160ms' } as CSSProperties}
          >
            <div
              className="flex flex-wrap gap-1 p-1 bg-white/6 border border-white/12 rounded-xl"
              role="group"
              aria-label={UI_COPY.gallerySection.eyebrow[lang]}
            >
              {FILTER_KEYS.map((key) => {
                const count =
                  key === 'all'
                    ? GALLERY_PHOTOS.length
                    : GALLERY_PHOTOS.filter((p) => p.category === key).length;
                const isActive = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleChangeFilter(key)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg btn-press whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#fec606] text-[#0C1524]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {UI_COPY.gallerySection.filters[key][lang]}
                    <span
                      className={`ml-1.5 font-mono text-[10px] tabular-nums ${
                        isActive ? 'text-[#0C1524]/70' : 'text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              aria-pressed={autoPlay}
              title={
                autoPlay
                  ? lang === 'en'
                    ? 'Pause tour'
                    : 'Pause'
                  : lang === 'en'
                  ? 'Start auto tour'
                  : 'Lecture auto'
              }
              className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/16 border border-white/12 text-white flex items-center justify-center btn-press cursor-pointer"
            >
              {autoPlay ? (
                <Pause className="w-4 h-4 text-[#fec606]" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 text-[#fec606]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* 3D Perspective Coverflow Carousel */}
        <div
          onPointerDown={handleStagePointerDown}
          onPointerUp={handleStagePointerUp}
          className="relative w-full h-[270px] sm:h-[380px] lg:h-[460px] flex items-center justify-center touch-pan-y select-none overflow-visible"
          style={{ perspective: '1400px' }}
        >
          {filteredPhotos.map((photo, idx) => {
            const offset = getCircularOffset(idx, safeActiveIndex, filteredPhotos.length);
            const absOffset = Math.abs(offset);
            const isCenter = offset === 0;
            const isVisible = absOffset <= 2;

            if (!isVisible) return null;

            const tx = offset * 56;
            const tz = isCenter ? 0 : absOffset === 1 ? -190 : -340;
            const ry = isCenter ? tilt.ry : offset * -24;
            const rx = isCenter ? tilt.rx : 0;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.62;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.52 : 0.18;
            const meta = FLEET_ASSET_META[photo.id];

            return (
              <div
                key={photo.id}
                role="button"
                tabIndex={isCenter ? 0 : -1}
                aria-label={photo.title[lang]}
                onClick={(e) => {
                  if (isCenter) {
                    openDetailModal(photo.id, e.currentTarget);
                  } else {
                    selectIndex(idx);
                  }
                }}
                onMouseMove={isCenter ? handleCardPointerMove : undefined}
                onMouseLeave={
                  isCenter ? () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 }) : undefined
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isCenter) openDetailModal(photo.id, e.currentTarget);
                    else selectIndex(idx);
                  }
                }}
                className={`group absolute w-[84vw] sm:w-[68vw] lg:w-[760px] aspect-[16/9] rounded-3xl overflow-hidden bg-[#080F1A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fec606] ${
                  isCenter
                    ? 'shadow-[0_36px_80px_-24px_rgba(0,0,0,0.85)] ring-1 ring-white/20 hover:ring-[#fec606]/60 z-30'
                    : absOffset === 1
                    ? 'shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)] ring-1 ring-white/10 z-20'
                    : 'z-10'
                }`}
                style={{
                  transform: `translate3d(${tx}%, 0, ${tz}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${scale})`,
                  opacity,
                  transition: isCenter
                    ? 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1), opacity 420ms ease, box-shadow 350ms ease'
                    : 'transform 560ms cubic-bezier(0.16, 1, 0.3, 1), opacity 480ms ease',
                  willChange: 'transform, opacity',
                }}
              >
                <PhotoFrame
                  src={photo.src}
                  alt={photo.title[lang]}
                  objectPosition={photo.objectPosition}
                  fallbackTitle={photo.title[lang]}
                  className={`w-full h-full object-cover pointer-events-none transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                    isCenter ? 'group-hover:scale-[1.06]' : 'group-hover:scale-[1.04]'
                  }`}
                />

                {/* Interactive specular glare following cursor on center card */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                    style={{
                      background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 48%)`,
                    }}
                  />
                )}

                {/* Bottom scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080F1A]/85 via-transparent to-transparent transition-opacity duration-300 group-hover:from-[#080F1A]/92"
                />

                {/* Auto-tour hairline progress along top edge of active render */}
                {isCenter && autoPlay && !hoverPaused && !lightboxPhotoId && (
                  <div
                    key={`cf-tour-${photo.id}-${tourCycle}`}
                    aria-hidden="true"
                    className="animate-tour-progress absolute top-0 left-0 right-0 h-1 bg-[#fec606] z-20"
                  />
                )}

                {/* Minimal corner caption inside active render */}
                {isCenter && (
                  <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-[#fec606]">
                      {meta?.marque} · {meta?.capabilityMetric}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0C1524]/75 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:bg-[#fec606] group-hover:text-[#0C1524] group-hover:border-[#fec606] group-hover:scale-105">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      {lang === 'en' ? 'Inspect' : 'Détails'}
                    </span>
                  </div>
                )}
              </div>
            );
          })}

          {/* Left / Right Floating Step Arrows */}
          {filteredPhotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => selectIndex(safeActiveIndex - 1)}
                aria-label={lang === 'en' ? 'Previous render' : 'Rendu précédent'}
                className="flex absolute left-2.5 sm:left-5 lg:left-10 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0C1524]/78 hover:bg-[#fec606] hover:text-[#0C1524] backdrop-blur-md border border-white/20 text-white items-center justify-center btn-press cursor-pointer shadow-xl"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => selectIndex(safeActiveIndex + 1)}
                aria-label={lang === 'en' ? 'Next render' : 'Rendu suivant'}
                className="flex absolute right-2.5 sm:right-5 lg:right-10 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#0C1524]/78 hover:bg-[#fec606] hover:text-[#0C1524] backdrop-blur-md border border-white/20 text-white items-center justify-center btn-press cursor-pointer shadow-xl"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Sleek Scrub Progress Track */}
        <div className="relative z-20 max-w-md mx-auto px-6 mt-6 flex items-center justify-center gap-2">
          {filteredPhotos.map((photo, idx) => {
            const isActive = idx === safeActiveIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => selectIndex(idx)}
                aria-label={photo.title[lang]}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-10 bg-[#fec606]' : 'w-3 bg-white/25 hover:bg-white/50'
                }`}
              />
            );
          })}
        </div>

        {/* Synced Editorial Detail Strip Directly Under the 3D Stage */}
        <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-10 mt-10">
          <div
            key={activePhoto.id}
            className="animate-panel-swap rounded-3xl glass-dark p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-slate-300 mb-2.5">
                <span className="text-[#fec606] font-semibold tabular-nums">
                  {String(safeActiveIndex + 1).padStart(2, '0')} / {String(filteredPhotos.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span>{activePhoto.categoryLabel[lang]}</span>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <span className="text-slate-400">{activePhoto.location[lang]}</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {activePhoto.title[lang]}
              </h2>

              <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-xl">
                {activePhoto.caption[lang]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {onRequestQuote && (
                  <button
                    type="button"
                    onClick={() => handleQuote(activePhoto)}
                    className="group btn-sheen btn-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_12px_26px_-12px_rgba(254,198,6,0.75)] cursor-pointer whitespace-nowrap"
                  >
                    <span className="relative z-10">
                      {lang === 'en' ? 'Request quote' : 'Demander un devis'}
                    </span>
                    <ArrowRight
                      className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </button>
                )}
                <button
                  type="button"
                  onClick={(e) => openDetailModal(activePhoto.id, e.currentTarget)}
                  className="btn-press inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-white/8 hover:bg-white/16 border border-white/15 rounded-xl cursor-pointer whitespace-nowrap"
                >
                  <ZoomIn className="w-4 h-4" aria-hidden="true" />
                  {lang === 'en' ? 'Open specs & zoom' : 'Détails & zoom'}
                </button>
              </div>
            </div>

            {/* Interactive Equipment Feature Tabs (zero cluttered pins on the photo!) */}
            {features.length > 0 && (
              <div className="lg:col-span-6 lg:border-l lg:border-white/10 lg:pl-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-400 mb-3">
                  {lang === 'en' ? 'Key Highlights — Select to inspect' : 'Points clés — Sélectionnez'}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {features.map((feat, idx) => {
                    const isSelected = idx === activeFeatureIdx;
                    return (
                      <button
                        key={feat.id}
                        type="button"
                        onClick={() => setActiveFeatureIdx(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold btn-press cursor-pointer whitespace-nowrap transition-colors ${
                          isSelected
                            ? 'bg-[#fec606] text-[#0C1524]'
                            : 'bg-white/6 hover:bg-white/14 text-slate-200 border border-white/10'
                        }`}
                      >
                        <span className="font-mono mr-1.5 opacity-75">0{idx + 1}</span>
                        {feat.label[lang]}
                      </button>
                    );
                  })}
                </div>

                {activeFeature && (
                  <div
                    key={activeFeature.id}
                    className="animate-fade-in-up rounded-2xl bg-[#080F1A]/75 border border-white/10 p-5"
                  >
                    <p className="font-mono text-[11px] text-[#fec606] mb-1">
                      {activeMeta?.marque} · {activeMeta?.capabilityMetric}
                    </p>
                    <p className="font-display text-lg font-bold text-white">
                      {activeFeature.label[lang]}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                      {activeFeature.detail[lang]}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. Interactive Visual Bento Mosaic (Light #F4F6FA — one quick-jump overview!) */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 bg-[#F4F6FA]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-2">
                {lang === 'en' ? 'Quick Visual Index' : 'Index visuel rapide'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C1524] leading-tight">
                {lang === 'en' ? 'Jump straight to any render' : 'Accéder directement à un rendu'}
              </h2>
            </div>
            <p className="text-xs font-mono text-[#64748B]">
              {lang === 'en'
                ? 'Hover to preview · Click any card for specs & zoom'
                : 'Survolez pour zoomer · Cliquez pour les détails'}
            </p>
          </ScrollReveal>

          <div
            key={filter}
            className="animate-panel-swap grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5"
          >
            {filteredPhotos.map((photo, idx) => {
              const meta = FLEET_ASSET_META[photo.id];
              const isSelected = photo.id === activePhoto.id;
              const spanClass =
                filteredPhotos.length >= 6
                  ? idx === 0
                    ? 'lg:col-span-7'
                    : idx === 1
                    ? 'lg:col-span-5'
                    : idx === 2
                    ? 'lg:col-span-4'
                    : idx === 3
                    ? 'lg:col-span-4'
                    : idx === 4
                    ? 'lg:col-span-4'
                    : 'lg:col-span-12'
                  : 'lg:col-span-6';
              const heightClass =
                filteredPhotos.length >= 6 && idx === 5
                  ? 'aspect-[16/9] lg:aspect-[21/7]'
                  : 'aspect-[16/10]';

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={(e) => openFromMosaic(photo, e.currentTarget)}
                  className={`group relative rounded-3xl overflow-hidden bg-[#0C1524] text-left cursor-pointer shadow-[0_18px_40px_-26px_rgba(12,21,36,0.3)] hover:shadow-[0_30px_60px_-24px_rgba(12,21,36,0.52)] hover:-translate-y-1.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] ${spanClass} ${heightClass} ${
                    isSelected ? 'ring-3 ring-[#fec606]' : 'ring-1 ring-[#0C1524]/8 hover:ring-[#fec606]/70'
                  }`}
                >
                  <PhotoFrame
                    src={photo.src}
                    alt={photo.title[lang]}
                    objectPosition={photo.objectPosition}
                    fallbackTitle={photo.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform group-hover:scale-[1.09] group-focus-visible:scale-[1.09]"
                  />

                  {/* Gradient scrim that deepens gently on hover for crisp readability */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080F1A]/92 via-[#080F1A]/24 to-transparent transition-opacity duration-500 group-hover:via-[#080F1A]/36"
                  />

                  {/* Soft diagonal ambient sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_right,rgba(254,198,6,0.16)_0%,transparent_58%)]"
                  />

                  {/* Top-right expand cue — subtle on mobile, glides in smoothly on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0C1524]/72 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white opacity-85 sm:opacity-0 sm:-translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:group-focus-visible:opacity-100 sm:group-focus-visible:translate-y-0 group-hover:bg-[#fec606] group-hover:text-[#0C1524] group-hover:border-[#fec606] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">
                      {lang === 'en' ? 'View details' : 'Voir détails'}
                    </span>
                  </span>

                  {/* Bottom card caption with smooth hover lift */}
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-semibold text-[#fec606] mb-1">
                        {meta?.marque} · {meta?.capabilityMetric}
                      </p>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug truncate">
                        {photo.title[lang]}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1 text-xs text-slate-300 sm:max-h-0 sm:opacity-0 sm:overflow-hidden sm:group-hover:max-h-6 sm:group-hover:opacity-100 sm:group-focus-visible:max-h-6 sm:group-focus-visible:opacity-100 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                        <MapPin className="w-3 h-3 text-[#fec606] shrink-0" aria-hidden="true" />
                        <span className="truncate">{photo.location[lang]}</span>
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-white/80 shrink-0 transition-colors duration-300 group-hover:text-[#fec606]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {onNavigate && (
        <PageFlowBanner
          lang={lang}
          stepLabel="04 / 05"
          eyebrow={{ en: 'Next Chapter', fr: 'Chapitre suivant' }}
          heading={{
            en: 'The leadership & track record behind the fleet',
            fr: 'L’équipe et l’expérience derrière notre parc',
          }}
          description={{
            en: 'Learn how Sree Sai Transport Togo grew from WACEM operations in 1996 into a trusted multi-division partner.',
            fr: 'Découvrez comment Sree Sai Transport Togo a bâti sa réputation depuis 1996 autour de WACEM et de nos marchés publics.',
          }}
          primaryLabel={{ en: 'Read our story', fr: 'Découvrir notre histoire' }}
          primaryPage="about"
          secondaryLabel={{ en: 'Request a quote', fr: 'Demander un devis' }}
          secondaryAction={onRequestQuote ? () => handleQuote(activePhoto) : undefined}
          onNavigate={onNavigate}
        />
      )}

      {/* 3. Responsive Fleet Detail & Zoom Modal */}
      <FleetDetailModal
        lang={lang}
        photos={filteredPhotos.length > 0 ? filteredPhotos : GALLERY_PHOTOS}
        activePhotoId={lightboxPhotoId}
        assetMetaMap={FLEET_ASSET_META}
        triggerRef={modalTriggerRef}
        onSelectPhoto={(photoId) => {
          setLightboxPhotoId(photoId);
          const idx = filteredPhotos.findIndex((p) => p.id === photoId);
          if (idx >= 0) {
            setActiveIndex(idx);
            setActiveFeatureIdx(0);
          }
        }}
        onClose={() => setLightboxPhotoId(null)}
        onRequestQuote={onRequestQuote ? handleQuote : undefined}
      />
    </div>
  );
}
