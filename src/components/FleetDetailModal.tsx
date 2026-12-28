import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { GalleryPhoto, Language } from '../data/companyData';
import { FleetAssetMeta } from '../data/fleetHighlights';
import { PhotoFrame } from './PhotoFrame';

interface FleetDetailModalProps {
  lang: Language;
  photos: GalleryPhoto[];
  activePhotoId: string | null;
  assetMetaMap: Record<string, FleetAssetMeta>;
  triggerRef?: React.RefObject<HTMLElement | null>;
  onSelectPhoto: (photoId: string) => void;
  onClose: () => void;
  onRequestQuote?: (photo: GalleryPhoto) => void;
}

export function FleetDetailModal({
  lang,
  photos,
  activePhotoId,
  assetMetaMap,
  triggerRef,
  onSelectPhoto,
  onClose,
  onRequestQuote,
}: FleetDetailModalProps) {
  const [rendered, setRendered] = useState(Boolean(activePhotoId));
  const [visible, setVisible] = useState(false);
  const [snapshotId, setSnapshotId] = useState<string | null>(activePhotoId);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);

  // Sync mount/exit animation so closing fades & scales down smoothly
  useEffect(() => {
    if (activePhotoId) {
      setSnapshotId(activePhotoId);
      setRendered(true);
      const raf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setVisible(true));
      });
      return () => window.cancelAnimationFrame(raf);
    }

    setVisible(false);
    const timer = window.setTimeout(() => {
      setRendered(false);
      setZoomed(false);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activePhotoId]);

  const currentId = activePhotoId ?? snapshotId;
  const activeIndex = currentId ? photos.findIndex((p) => p.id === currentId) : -1;
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;
  const photo = photos[safeIndex] ?? null;
  const meta = photo ? assetMetaMap[photo.id] : undefined;
  const features = meta?.hotspots ?? [];
  const activeFeature = features[activeFeatureIdx] ?? features[0] ?? null;

  // Reset zoom and selected feature when switching machines
  useEffect(() => {
    setZoomed(false);
    setZoomOrigin({ x: 50, y: 50 });
    setActiveFeatureIdx(0);
  }, [currentId]);

  // Body scroll lock & focus management
  useEffect(() => {
    if (activePhotoId) {
      wasOpenRef.current = true;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const focusTimer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 40);
      return () => {
        window.clearTimeout(focusTimer);
        document.body.style.overflow = prevOverflow;
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
  }, [activePhotoId, triggerRef]);

  // Keyboard navigation while open
  useEffect(() => {
    if (!activePhotoId || photos.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && photos.length > 1) {
        onSelectPhoto(photos[(safeIndex + 1) % photos.length].id);
      } else if (e.key === 'ArrowLeft' && photos.length > 1) {
        onSelectPhoto(photos[(safeIndex - 1 + photos.length) % photos.length].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePhotoId, photos, safeIndex, onClose, onSelectPhoto]);

  if (!rendered || !photo) return null;

  const goPrev = () => {
    if (photos.length <= 1) return;
    onSelectPhoto(photos[(safeIndex - 1 + photos.length) % photos.length].id);
  };

  const goNext = () => {
    if (photos.length <= 1) return;
    onSelectPhoto(photos[(safeIndex + 1) % photos.length].id);
  };

  const handleImagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoomed) return;
    swipeStartXRef.current = e.clientX;
  };

  const handleImagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null) return;
    const delta = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(delta) > 54) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="fleet-modal-title"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 lg:p-8 bg-[#050A12]/88 backdrop-blur-xl transition-opacity duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-6xl max-h-[94dvh] sm:max-h-[90vh] bg-[#0B1422] border border-white/14 rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-[0_36px_90px_-20px_rgba(0,0,0,0.88)] flex flex-col transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
          visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-6 sm:translate-y-4 sm:scale-[0.97]'
        }`}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 border-b border-white/10 bg-[#080F1A]/85 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0 font-mono text-xs text-slate-300">
            <span className="text-[#fec606] font-semibold tabular-nums shrink-0">
              {String(safeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="text-white/25">
              ·
            </span>
            <span className="truncate">{photo.categoryLabel[lang]}</span>
            {meta?.marque && (
              <>
                <span aria-hidden="true" className="hidden sm:inline text-white/25">
                  ·
                </span>
                <span className="hidden sm:inline truncate text-slate-400">{meta.marque}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((v) => !v)}
              aria-pressed={zoomed}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/8 hover:bg-white/16 border border-white/12 text-xs font-medium text-white btn-press cursor-pointer"
            >
              {zoomed ? (
                <ZoomOut className="w-3.5 h-3.5 text-[#fec606]" aria-hidden="true" />
              ) : (
                <ZoomIn className="w-3.5 h-3.5 text-[#fec606]" aria-hidden="true" />
              )}
              <span>
                {zoomed
                  ? lang === 'en'
                    ? 'Reset 1×'
                    : 'Réduire'
                  : lang === 'en'
                  ? 'Zoom 1.85×'
                  : 'Zoomer'}
              </span>
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close details modal' : 'Fermer la fenêtre'}
              className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#fec606] hover:text-[#0C1524] border border-white/12 text-white flex items-center justify-center btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Responsive Split Body: Stacked on Mobile/Tablet, Split 7/5 on Desktop */}
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 overflow-hidden">
          {/* Image Stage */}
          <div
            onClick={() => setZoomed((v) => !v)}
            onPointerDown={handleImagePointerDown}
            onPointerUp={handleImagePointerUp}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setZoomOrigin({
                x: Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)),
                y: Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)),
              });
            }}
            className={`group relative lg:col-span-7 bg-[#060B14] min-h-[220px] sm:min-h-[300px] lg:min-h-0 aspect-[16/10] lg:aspect-auto w-full shrink-0 overflow-hidden flex items-center justify-center select-none touch-pan-y ${
              zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <div
              className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
              style={{
                transform: zoomed ? 'scale(1.85)' : 'scale(1)',
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
              }}
            >
              <PhotoFrame
                key={photo.id}
                src={photo.src}
                alt={photo.title[lang]}
                objectPosition={photo.objectPosition}
                fallbackTitle={photo.title[lang]}
                className="animate-image-crossfade w-full h-full object-contain lg:object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              />
            </div>

            {/* Subtle top/bottom vignette for control legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060B14]/75 to-transparent"
            />

            {/* Floating prev/next arrows */}
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label={lang === 'en' ? 'Previous fleet unit' : 'Unité précédente'}
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#0C1524]/78 hover:bg-[#fec606] hover:text-[#0C1524] backdrop-blur-md border border-white/18 text-white flex items-center justify-center btn-press cursor-pointer shadow-lg"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label={lang === 'en' ? 'Next fleet unit' : 'Unité suivante'}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#0C1524]/78 hover:bg-[#fec606] hover:text-[#0C1524] backdrop-blur-md border border-white/18 text-white flex items-center justify-center btn-press cursor-pointer shadow-lg"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            {/* Quiet zoom instruction badge */}
            <span className="pointer-events-none absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0C1524]/72 backdrop-blur-md border border-white/12 font-mono text-[10px] tracking-wide text-slate-200">
              {zoomed ? (
                <>
                  <ZoomOut className="w-3 h-3 text-[#fec606]" aria-hidden="true" />
                  {lang === 'en' ? 'Move to pan · Click to reset' : 'Déplacez · Cliquez pour réduire'}
                </>
              ) : (
                <>
                  <ZoomIn className="w-3 h-3 text-[#fec606]" aria-hidden="true" />
                  {lang === 'en' ? 'Click image to zoom' : 'Cliquez pour zoomer'}
                </>
              )}
            </span>
          </div>

          {/* Scrollable Responsive Details Column */}
          <div className="lg:col-span-5 flex-1 min-h-0 flex flex-col lg:border-l lg:border-white/10 bg-[#0B1422]">
            <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 lg:p-7 space-y-5">
              {/* Location & Title */}
              <div key={`info-${photo.id}`} className="animate-panel-swap">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#fec606] mb-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{photo.location[lang]}</span>
                </div>

                <h3
                  id="fleet-modal-title"
                  className="font-display text-2xl sm:text-[1.75rem] font-bold text-white leading-tight"
                >
                  {photo.title[lang]}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  {photo.caption[lang]}
                </p>
              </div>

              {/* Compact Spec Pair */}
              {meta && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                      {lang === 'en' ? 'Class / Marque' : 'Marque / Classe'}
                    </p>
                    <p className="font-display italic text-sm sm:text-base font-bold text-white mt-1 leading-snug">
                      {meta.marque}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                      {lang === 'en' ? 'Output / Rating' : 'Capacité'}
                    </p>
                    <p className="font-mono text-xs sm:text-sm font-semibold text-[#fec606] mt-1 leading-snug tabular-nums">
                      {meta.capabilityMetric}
                    </p>
                  </div>
                </div>
              )}

              {/* Interactive Equipment Highlights */}
              {features.length > 0 && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-2.5">
                    {lang === 'en' ? 'Technical Highlights' : 'Points techniques'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {features.map((feat, idx) => {
                      const active = idx === activeFeatureIdx;
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => setActiveFeatureIdx(idx)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold btn-press cursor-pointer whitespace-nowrap transition-colors ${
                            active
                              ? 'bg-[#fec606] text-[#0C1524]'
                              : 'bg-white/6 hover:bg-white/14 text-slate-200 border border-white/10'
                          }`}
                        >
                          <span className="font-mono mr-1.5 opacity-70">0{idx + 1}</span>
                          {feat.label[lang]}
                        </button>
                      );
                    })}
                  </div>
                  {activeFeature && (
                    <div
                      key={activeFeature.id}
                      className="animate-fade-in-up rounded-2xl bg-[#070D17] border border-white/10 p-4"
                    >
                      <p className="font-display text-base font-bold text-white leading-snug">
                        {activeFeature.label[lang]}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {activeFeature.detail[lang]}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Filmstrip Switcher */}
              {photos.length > 1 && (
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-2">
                    {lang === 'en' ? 'Switch Unit' : 'Changer d’unité'}
                  </p>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {photos.map((thumb) => {
                      const isCurrent = thumb.id === photo.id;
                      return (
                        <button
                          key={thumb.id}
                          type="button"
                          onClick={() => onSelectPhoto(thumb.id)}
                          aria-label={thumb.title[lang]}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`group relative w-16 sm:w-[72px] aspect-[16/10] rounded-lg overflow-hidden shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606] ${
                            isCurrent
                              ? 'ring-2 ring-[#fec606] opacity-100'
                              : 'opacity-55 hover:opacity-100 ring-1 ring-white/15'
                          }`}
                        >
                          <PhotoFrame
                            src={thumb.src}
                            alt={thumb.title[lang]}
                            objectPosition={thumb.objectPosition}
                            fallbackTitle={thumb.title[lang]}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Sticky Bottom Modal Action Bar */}
            <div className="px-5 sm:px-6 py-4 border-t border-white/10 bg-[#080F1A]/90 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1.5">
                {photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label={lang === 'en' ? 'Previous' : 'Précédent'}
                      className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/16 border border-white/12 text-white flex items-center justify-center btn-press cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label={lang === 'en' ? 'Next' : 'Suivant'}
                      className="w-9 h-9 rounded-xl bg-white/8 hover:bg-white/16 border border-white/12 text-white flex items-center justify-center btn-press cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {onRequestQuote && meta && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestQuote(photo);
                  }}
                  className="btn-sheen btn-press inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_10px_24px_-12px_rgba(254,198,6,0.75)] cursor-pointer whitespace-nowrap"
                >
                  <span className="relative z-10">
                    {lang === 'en' ? 'Request quote' : 'Demander un devis'}
                  </span>
                  <ArrowRight className="relative z-10 w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
