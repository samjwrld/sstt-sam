import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto, Language, UI_COPY } from '../data/companyData';
import { PhotoFrame } from './PhotoFrame';
import { ScrollReveal } from './ScrollReveal';

type GalleryFilter = 'all' | GalleryPhoto['category'];

interface FieldGalleryProps {
  lang: Language;
  lightboxPhotoId: string | null;
  onChangeLightbox: (photoId: string | null) => void;
}

export function FieldGallery({
  lang,
  lightboxPhotoId,
  onChangeLightbox,
}: FieldGalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  const activeIndex = lightboxPhotoId
    ? GALLERY_PHOTOS.findIndex((p) => p.id === lightboxPhotoId)
    : -1;
  const activePhoto = activeIndex >= 0 ? GALLERY_PHOTOS[activeIndex] : null;

  useEffect(() => {
    if (!activePhoto) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onChangeLightbox(null);
      } else if (e.key === 'ArrowRight') {
        const next = GALLERY_PHOTOS[(activeIndex + 1) % GALLERY_PHOTOS.length];
        onChangeLightbox(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          GALLERY_PHOTOS[(activeIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length];
        onChangeLightbox(prev.id);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePhoto, activeIndex, onChangeLightbox]);

  const filterKeys: GalleryFilter[] = ['all', 'mining', 'borewell', 'machinery', 'port'];

  return (
    <section id="gallery" className="py-24 lg:py-32 px-6 lg:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-3">
              {UI_COPY.gallerySection.eyebrow[lang]}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0C1524] leading-[1.08]">
              {UI_COPY.gallerySection.heading[lang]}
            </h2>
            <p className="mt-4 text-[15px] text-[#475569] leading-relaxed">
              {UI_COPY.gallerySection.intro[lang]}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F6FA] border border-slate-200/80 rounded-2xl self-start lg:self-end"
            role="group"
            aria-label={UI_COPY.gallerySection.eyebrow[lang]}
          >
            {filterKeys.map((key) => {
              const isActive = filter === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-xl btn-press whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] ${
                    isActive
                      ? 'bg-[#0C1524] text-white shadow-sm'
                      : 'text-[#475569] hover:text-[#0C1524]'
                  }`}
                >
                  {UI_COPY.gallerySection.filters[key][lang]}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Sleek floating gallery grid */}
        <div
          key={filter}
          className="animate-panel-swap grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPhotos.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onChangeLightbox(photo.id)}
              className="group text-left bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-[0_14px_34px_-24px_rgba(12,21,36,0.2)] hover:shadow-[0_22px_48px_-22px_rgba(12,21,36,0.3)] hover:-translate-y-1 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#0C1524]">
                <PhotoFrame
                  src={photo.src}
                  alt={photo.title[lang]}
                  objectPosition={photo.objectPosition}
                  fallbackTitle={photo.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-xl bg-[#0C1524]/70 backdrop-blur-md border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#64748B] mb-2">
                    <span className="font-mono text-[#8A6400] font-medium">
                      {photo.categoryLabel[lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{photo.location[lang]}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0C1524] leading-snug">
                    {photo.title[lang]}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed line-clamp-2">
                  {photo.caption[lang]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {activePhoto && (
        <div
          className="animate-modal-backdrop fixed inset-0 z-50 bg-[#060B14]/88 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title[lang]}
          onClick={() => onChangeLightbox(null)}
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
                onClick={() => onChangeLightbox(null)}
                aria-label={lang === 'en' ? 'Close lightbox' : 'Fermer'}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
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
                  onChangeLightbox(prev.id);
                }}
                aria-label={lang === 'en' ? 'Previous photo' : 'Photo précédente'}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#0C1524]/75 hover:bg-[#0C1524] backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = GALLERY_PHOTOS[(activeIndex + 1) % GALLERY_PHOTOS.length];
                  onChangeLightbox(next.id);
                }}
                aria-label={lang === 'en' ? 'Next photo' : 'Photo suivante'}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-[#0C1524]/75 hover:bg-[#0C1524] backdrop-blur-md border border-white/20 text-white flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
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
    </section>
  );
}
