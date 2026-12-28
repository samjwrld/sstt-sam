import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Language,
  ServiceId,
  UI_COPY,
} from '../data/companyData';
import { ContactDesk } from '../components/ContactDesk';
import { PhotoFrame } from '../components/PhotoFrame';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageFlowBanner } from '../components/PageFlowBanner';
import { PageRoute } from '../hooks/useHashRoute';

interface ContactPageProps {
  lang: Language;
  selectedServiceId: ServiceId;
  onChangeServiceId: (id: ServiceId) => void;
  prefillMessage: string;
  onClearPrefill: () => void;
  onNavigate?: (page: PageRoute, param?: string) => void;
}

export function ContactPage({
  lang,
  selectedServiceId,
  onChangeServiceId,
  prefillMessage,
  onClearPrefill,
  onNavigate,
}: ContactPageProps) {
  const steps = [
    {
      number: '01',
      title: {
        en: 'Share your operational scope',
        fr: 'Précisez votre besoin',
      },
      desc: {
        en: 'Pick a division and note your corridor, monthly volume, drilling depth, or equipment list.',
        fr: 'Choisissez un pôle et précisez votre axe, volume mensuel, profondeur de forage ou parc souhaité.',
      },
    },
    {
      number: '02',
      title: {
        en: 'Direct leadership review',
        fr: 'Étude directe par la direction',
      },
      desc: {
        en: 'Inquiries go straight to our Lomé office under Mr. P.S.R Sankar for rapid, practical decisions.',
        fr: 'Votre demande est traitée directement à Lomé avec la direction pour une réponse rapide et réaliste.',
      },
    },
    {
      number: '03',
      title: {
        en: 'Fleet & crew mobilization',
        fr: 'Mobilisation terrain',
      },
      desc: {
        en: 'Trucks, excavators, drilling rigs, or technicians are scheduled with close ongoing site monitoring.',
        fr: 'Camions, pelles, foreuses ou équipes techniques sont déployés avec un suivi rapproché sur site.',
      },
    },
  ];

  return (
    <div>
      {/* Single Clean Dark Animated Page Hero (no duplicate headings below) */}
      <section className="relative overflow-hidden bg-[#0C1524] text-white py-16 lg:py-20 px-6 lg:px-10 border-b border-white/10">
        <div className="absolute inset-0 overflow-hidden">
          <PhotoFrame
            src="/src/assets/images/render_dump_truck_fleet_1798286961753.jpg"
            alt="Sree Sai Transport Togo heavy dump truck fleet ready for dispatch"
            className="w-full h-full object-cover object-center opacity-18 animate-hero-ken-burns"
            fallbackTitle="Sree Sai Transport Togo"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0C1524] via-[#0C1524]/92 to-[#0C1524]/78" />
        </div>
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
              {UI_COPY.contactSection.eyebrow[lang]}
            </p>
            <h1
              className="animate-hero-item font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06]"
              style={{ '--hero-delay': '110ms' } as CSSProperties}
            >
              {lang === 'en'
                ? 'Start a conversation with our Lomé dispatch'
                : 'Parlez directement à notre équipe de Lomé'}
            </h1>
            <p
              className="animate-hero-item mt-4 text-base text-slate-300 leading-relaxed max-w-2xl"
              style={{ '--hero-delay': '180ms' } as CSSProperties}
            >
              {lang === 'en'
                ? 'Request a freight corridor quote, mining overburden proposal, turnkey bore well package, or machinery rental—with direct phone, WhatsApp, and email access.'
                : 'Demandez un devis transport, terrassement minier, forage clé en main ou location d’engins avec accès direct par téléphone, WhatsApp et e-mail.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('contact-workspace')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            style={{ '--hero-delay': '250ms' } as CSSProperties}
            className="animate-hero-item group btn-sheen btn-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_10px_24px_-10px_rgba(254,198,6,0.7)] hover:-translate-y-0.5 whitespace-nowrap self-start lg:self-end cursor-pointer"
          >
            <span className="relative z-10">{lang === 'en' ? 'Jump to quote form' : 'Accéder au formulaire'}</span>
            <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Unified 12-Column Direct Reach + Dynamic Quote Builder */}
      <ContactDesk
        lang={lang}
        selectedServiceId={selectedServiceId}
        onChangeServiceId={onChangeServiceId}
        prefillMessage={prefillMessage}
        onClearPrefill={onClearPrefill}
      />

      {/* Clean 3-Step Dispatch Process Strip */}
      <section className="py-16 lg:py-20 px-6 lg:px-10 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#8A6400] mb-2">
            {lang === 'en' ? 'How We Respond' : 'Notre méthode'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C1524] leading-tight mb-10">
            {lang === 'en'
              ? 'From first inquiry to site mobilization'
              : 'De votre demande au déploiement sur site'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, idx) => (
              <ScrollReveal key={step.number} delay={idx * 75} className="flex">
                <div className="w-full bg-[#F4F6FA] border border-slate-200/80 rounded-2xl p-6 sm:p-7 hover:-translate-y-1 transition-all duration-300 ease-out">
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#8A6400]">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0C1524] mt-3 leading-snug">
                    {step.title[lang]}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mt-2">
                    {step.desc[lang]}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {onNavigate && (
        <PageFlowBanner
          lang={lang}
          stepLabel="01 / 05"
          eyebrow={{ en: 'Explore Further', fr: 'Continuer la visite' }}
          heading={{
            en: 'Want to review our capabilities before reaching out?',
            fr: 'Besoin de consulter nos moyens avant de nous écrire ?',
          }}
          description={{
            en: 'Revisit our six industrial divisions, West African corridors, or heavy machinery showcase at any time.',
            fr: 'Consultez à tout moment nos six pôles, nos corridors régionaux ou notre parc matériel.',
          }}
          primaryLabel={{ en: 'Explore services', fr: 'Voir nos services' }}
          primaryPage="services"
          secondaryLabel={{ en: 'Tour the fleet', fr: 'Voir la flotte' }}
          secondaryPage="fleet"
          onNavigate={onNavigate}
        />
      )}
    </div>
  );
}
