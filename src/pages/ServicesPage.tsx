import { type CSSProperties, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  Language,
  SERVICES,
  ServiceId,
  UI_COPY,
} from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { ServicesExplorer } from '../components/ServicesExplorer';
import { RigDepthExplorer } from '../components/RigDepthExplorer';
import { PhotoFrame } from '../components/PhotoFrame';
import { PageFlowBanner } from '../components/PageFlowBanner';

interface ServicesPageProps {
  lang: Language;
  initialServiceId?: string;
  onNavigate: (page: PageRoute, param?: string) => void;
  onRequestQuote: (serviceId: ServiceId, note?: string) => void;
}

const VALID_SERVICE_IDS = new Set<ServiceId>(SERVICES.map((s) => s.id));

export function ServicesPage({
  lang,
  initialServiceId,
  onNavigate,
  onRequestQuote,
}: ServicesPageProps) {
  const [activeServiceId, setActiveServiceId] = useState<ServiceId>(() => {
    if (initialServiceId && VALID_SERVICE_IDS.has(initialServiceId as ServiceId)) {
      return initialServiceId as ServiceId;
    }
    return 'transport';
  });
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);

  useEffect(() => {
    if (initialServiceId && VALID_SERVICE_IDS.has(initialServiceId as ServiceId)) {
      setActiveServiceId(initialServiceId as ServiceId);
    }
  }, [initialServiceId]);

  const activeIndex = lightboxPhotoId
    ? GALLERY_PHOTOS.findIndex((p) => p.id === lightboxPhotoId)
    : -1;
  const activePhoto = activeIndex >= 0 ? GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhotoId(null);
      } else if (e.key === 'ArrowRight') {
        const next = GALLERY_PHOTOS[(activeIndex + 1) % GALLERY_PHOTOS.length];
        setLightboxPhotoId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          GALLERY_PHOTOS[(activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length];
        setLightboxPhotoId(prev.id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhoto, activeIndex]);

  const handleSelectService = (id: ServiceId) => {
    setActiveServiceId(id);
    onNavigate('services', id);
  };

  const handleOpenPhotoBySrc = (src: string) => {
    const match = GALLERY_PHOTOS.find((p) => p.src === src);
    if (match) {
      setLightboxPhotoId(match.id);
    }
  };

  return (
    <div>
      {/* Compact animated page hero */}
      <section className="relative overflow-hidden bg-[#0C1524] text-white py-16 lg:py-20 px-6 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute -inset-14 ambient-grid-pattern animate-grid-pan pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="animate-sheen-drift absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.18)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p
              className="animate-hero-item font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-3"
              style={{ '--hero-delay': '40ms' } as CSSProperties}
            >
              {UI_COPY.servicesSection.eyebrow[lang]}
            </p>
            <h1
              className="animate-hero-item font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]"
              style={{ '--hero-delay': '110ms' } as CSSProperties}
            >
              {UI_COPY.servicesSection.heading[lang]}
            </h1>
            <p
              className="animate-hero-item mt-4 text-base text-slate-300 leading-relaxed max-w-2xl"
              style={{ '--hero-delay': '180ms' } as CSSProperties}
            >
              {UI_COPY.servicesSection.intro[lang]}
            </p>
          </div>
          <div
            className="animate-hero-item flex items-center gap-4 text-xs font-mono text-slate-300 shrink-0"
            style={{ '--hero-delay': '240ms' } as CSSProperties}
          >
            <span className="text-[#fec606] font-semibold">06</span>
            <span>{lang === 'en' ? 'Interactive Divisions' : 'Pôles interactifs'}</span>
          </div>
        </div>
      </section>

      <ServicesExplorer
        lang={lang}
        activeServiceId={activeServiceId}
        onSelectService={handleSelectService}
        onRequestQuote={(id) => onRequestQuote(id)}
        onJumpToCorridor={(corridorId) => onNavigate('corridors', corridorId)}
        onOpenPhotoBySrc={handleOpenPhotoBySrc}
        hideHeader
      />

      <RigDepthExplorer lang={lang} onRequestQuote={onRequestQuote} />

      <PageFlowBanner
        lang={lang}
        stepLabel="02 / 05"
        eyebrow={{ en: 'Next Chapter', fr: 'Chapitre suivant' }}
        heading={{
          en: 'See where our operations run across West Africa',
          fr: 'Découvrez où opèrent nos équipes en Afrique de l’Ouest',
        }}
        description={{
          en: 'Trace our cross-border bulk routes to Burkina Faso, Ghana, and Mali alongside four key Togo project hubs.',
          fr: 'Parcourez nos corridors transfrontaliers vers le Burkina Faso, le Ghana et le Mali ainsi que nos quatre sites au Togo.',
        }}
        primaryLabel={{ en: 'Explore corridors', fr: 'Voir les corridors' }}
        primaryPage="corridors"
        secondaryLabel={{ en: 'Request a quote', fr: 'Demander un devis' }}
        secondaryAction={() => onRequestQuote(activeServiceId)}
        onNavigate={onNavigate}
      />

      {/* Lightbox modal for service photos */}
      {activePhoto && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-50 bg-[#060B14]/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={() => setLightboxPhotoId(null)}
        >
          <div
            className="animate-modal-panel relative max-w-5xl w-full glass-dark rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-white/10">
              <div className="flex items-center gap-2 text-xs text-slate-300 min-w-0">
                <span className="font-mono tabular-nums text-[#fec606] font-medium shrink-0">
                  {activeIndex + 1} / {GALLERY_PHOTOS.length}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activePhoto.categoryLabel[lang]}</span>
                <span aria-hidden="true" className="hidden sm:inline">
                  ·
                </span>
                <span className="hidden sm:inline truncate text-slate-400">
                  {activePhoto.location[lang]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxPhotoId(null)}
                aria-label={lang === 'en' ? 'Close lightbox' : 'Fermer'}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center btn-press cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative bg-[#060B14]/90">
              <PhotoFrame
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.title[lang]}
                fallbackTitle={activePhoto.title[lang]}
                className="animate-image-crossfade w-full max-h-[65vh] object-contain mx-auto"
              />
              <button
                type="button"
                onClick={() => {
                  const prev =
                    GALLERY_PHOTOS[
                      (activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    ];
                  setLightboxPhotoId(prev.id);
                }}
                aria-label={lang === 'en' ? 'Previous photo' : 'Photo précédente'}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#0C1524]/75 hover:bg-[#0C1524] backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = GALLERY_PHOTOS[(activeIndex + 1) % GALLERY_PHOTOS.length];
                  setLightboxPhotoId(next.id);
                }}
                aria-label={lang === 'en' ? 'Next photo' : 'Photo suivante'}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#0C1524]/75 hover:bg-[#0C1524] backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {activePhoto.title[lang]}
              </h3>
              <p className="mt-1.5 text-sm text-slate-300 leading-relaxed max-w-3xl">
                {activePhoto.caption[lang]}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
