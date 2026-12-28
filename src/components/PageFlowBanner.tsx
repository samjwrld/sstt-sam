import { ArrowRight } from 'lucide-react';
import { Language } from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { ScrollReveal } from './ScrollReveal';

interface PageFlowBannerProps {
  lang: Language;
  stepLabel: string;
  eyebrow: { en: string; fr: string };
  heading: { en: string; fr: string };
  description: { en: string; fr: string };
  primaryLabel: { en: string; fr: string };
  primaryPage: PageRoute;
  primaryParam?: string;
  secondaryLabel?: { en: string; fr: string };
  secondaryPage?: PageRoute;
  secondaryAction?: () => void;
  onNavigate: (page: PageRoute, param?: string) => void;
}

export function PageFlowBanner({
  lang,
  stepLabel,
  eyebrow,
  heading,
  description,
  primaryLabel,
  primaryPage,
  primaryParam,
  secondaryLabel,
  secondaryPage,
  secondaryAction,
  onNavigate,
}: PageFlowBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#0C1524] text-white border-t border-white/10 py-14 lg:py-16 px-6 lg:px-10">
      <div
        aria-hidden="true"
        className="animate-sheen-drift absolute -bottom-24 right-0 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.14)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
      />
      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <ScrollReveal className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-2.5 flex items-center gap-2">
            <span>{eyebrow[lang]}</span>
            <span aria-hidden="true" className="text-white/30">
              ·
            </span>
            <span className="tabular-nums text-slate-300">{stepLabel}</span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.12]">
            {heading[lang]}
          </h2>
          <p className="mt-2.5 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-xl">
            {description[lang]}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={80} className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate(primaryPage, primaryParam)}
            className="group btn-sheen btn-press inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_12px_28px_-10px_rgba(254,198,6,0.75)] cursor-pointer whitespace-nowrap"
          >
            <span className="relative z-10">{primaryLabel[lang]}</span>
            <ArrowRight
              className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </button>

          {secondaryLabel && (secondaryAction || secondaryPage) && (
            <button
              type="button"
              onClick={() => {
                if (secondaryAction) secondaryAction();
                else if (secondaryPage) onNavigate(secondaryPage);
              }}
              className="btn-press inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/8 hover:bg-white/16 border border-white/15 rounded-xl cursor-pointer whitespace-nowrap"
            >
              {secondaryLabel[lang]}
            </button>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
