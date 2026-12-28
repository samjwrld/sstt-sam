import type { CSSProperties } from 'react';
import {
  ArrowRight,
  Building2,
  Compass,
  Image as ImageIcon,
  Layers,
  MapPin,
  PhoneCall,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  Language,
  PROJECTS,
  SERVICES,
  ServiceId,
  UI_COPY,
} from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { HeroMotionBackdrop } from '../components/HeroMotionBackdrop';
import { PhotoFrame } from '../components/PhotoFrame';
import { ScrollReveal } from '../components/ScrollReveal';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PartnersMarquee } from '../components/PartnersMarquee';
import { HomeFaqSection } from '../components/HomeFaqSection';

interface HomePageProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (page: PageRoute, param?: string) => void;
  onRequestQuote: (serviceId: ServiceId, note?: string) => void;
}

export function HomePage({
  lang,
  onChangeLang,
  onNavigate,
  onRequestQuote,
}: HomePageProps) {
  const metricTargets: { page: PageRoute; param?: string }[] = [
    { page: 'about' },
    { page: 'services', param: 'mining' },
    { page: 'services', param: 'borewell' },
    { page: 'corridors', param: 'burkina' },
  ];

  const destinationCards = [
    {
      id: 'corridors',
      page: 'corridors' as PageRoute,
      icon: Compass,
      eyebrow: { en: '01 · Regional Reach', fr: '01 · Présence régionale' },
      title: { en: 'Where We Operate', fr: 'Nos corridors et sites' },
      desc: {
        en: 'Bulk clinker and gypsum corridors linking Togo to Burkina Faso, Ghana, and Mali—plus four active and completed project hubs across Togo.',
        fr: 'Corridors clinker et gypse reliant le Togo au Burkina Faso, au Ghana et au Mali, et quatre sites opérationnels au Togo.',
      },
      cta: { en: 'Explore corridors', fr: 'Voir les corridors' },
      image: GALLERY_PHOTOS[5].src,
    },
    {
      id: 'fleet',
      page: 'fleet' as PageRoute,
      icon: ImageIcon,
      eyebrow: { en: '02 · Equipment Strength', fr: '02 · Parc matériel' },
      title: { en: 'Fleet & Heavy Machinery', fr: 'Flotte et engins lourds' },
      desc: {
        en: 'Excavators, yellow mining dump trucks, ELGi-powered drilling rigs, Komatsu and Volvo loaders, and port discharge equipment ready for dispatch.',
        fr: 'Pelles hydrauliques, bennes minières, foreuses équipées ELGi, chargeuses Komatsu et Volvo et moyens de déchargement portuaire.',
      },
      cta: { en: 'Tour the fleet', fr: 'Découvrir la flotte' },
      image: GALLERY_PHOTOS[1].src,
    },
    {
      id: 'about',
      page: 'about' as PageRoute,
      icon: Building2,
      eyebrow: { en: '03 · Track Record', fr: '03 · Notre histoire' },
      title: { en: 'Built in Togo Since 1996', fr: 'Ancré au Togo depuis 1996' },
      desc: {
        en: 'From our founder’s decade at WACEM to active industrial, NGO, and ministry mandates across the country.',
        fr: 'De dix années chez WACEM aux contrats industriels, humanitaires et publics menés aujourd’hui au Togo.',
      },
      cta: { en: 'Read our story', fr: 'Découvrir notre parcours' },
      image: GALLERY_PHOTOS[4].src,
    },
    {
      id: 'contact',
      page: 'contact' as PageRoute,
      icon: PhoneCall,
      eyebrow: { en: '04 · Next Step', fr: '04 · Contact direct' },
      title: { en: 'Talk With Our Lomé Desk', fr: 'Échanger avec notre direction' },
      desc: {
        en: 'Share your route, quarry volume, drilling depth, or rental schedule directly via phone, WhatsApp, email, or our quote builder.',
        fr: 'Transmettez votre itinéraire, volume minier, profondeur de forage ou besoin en location par téléphone, WhatsApp ou formulaire.',
      },
      cta: { en: 'Start an inquiry', fr: 'Demander un devis' },
      image: GALLERY_PHOTOS[2].src,
    },
  ];

  return (
    <div>
      {/* Full-bleed Hero with Ken Burns + live canvas backdrop + floating metrics dock */}
      <section className="relative bg-[#0C1524] text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <PhotoFrame
            src="/src/assets/images/render_mining_excavators_1798286961243.jpg"
            alt="Sree Sai Transport Togo CAT excavators, wheel loader, and mining dump trucks"
            className="w-full h-full object-cover object-center animate-hero-ken-burns"
            fallbackTitle="Sree Sai Transport Togo"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0C1524]/92 via-[#0C1524]/76 to-[#0C1524]/40"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0C1524] via-transparent to-[#0C1524]/35"
            aria-hidden="true"
          />
          <div
            aria-hidden="true"
            className="animate-sheen-drift absolute -top-24 -right-24 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.22)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
          />
          <HeroMotionBackdrop />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-14 lg:pt-24 lg:pb-16">
          <div className="animate-hero-item flex flex-wrap items-center justify-between gap-4 mb-12" style={{ '--hero-delay': '40ms' } as React.CSSProperties}>
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-slate-200">
              {UI_COPY.hero.kicker[lang]}
            </p>

            <div
              className="inline-flex items-center glass-dark rounded-xl p-1"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-lg btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#fec606] ${
                  lang === 'en'
                    ? 'bg-[#fec606] text-[#0C1524] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onChangeLang('fr')}
                className={`px-3 py-1 text-xs font-mono font-medium rounded-lg btn-press cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#fec606] ${
                  lang === 'fr'
                    ? 'bg-[#fec606] text-[#0C1524] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                FR
              </button>
            </div>
          </div>

          <div className="max-w-3xl">
            <h1
              className="animate-hero-item font-display font-bold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2.2rem, 4.3vw, 3.75rem)', '--hero-delay': '120ms' } as React.CSSProperties}
            >
              {UI_COPY.hero.headline[lang]}
            </h1>

            <p
              className="animate-hero-item mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl"
              style={{ '--hero-delay': '200ms' } as React.CSSProperties}
            >
              {UI_COPY.hero.subhead[lang]}
            </p>

            <p
              className="animate-hero-item mt-4 text-sm italic text-[#ffe066]"
              style={{ '--hero-delay': '260ms' } as React.CSSProperties}
            >
              {UI_COPY.hero.motto[lang]}
            </p>

            <div
              className="animate-hero-item mt-10 flex flex-wrap items-center gap-4"
              style={{ '--hero-delay': '320ms' } as React.CSSProperties}
            >
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="group btn-sheen btn-press inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_12px_30px_-10px_rgba(254,198,6,0.75)] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="relative z-10">{UI_COPY.hero.primaryCta[lang]}</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote('transport')}
                className="group btn-press inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/20 rounded-xl hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606]"
              >
                <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive floating frosted glass 4-column metrics dock */}
          <div
            className="animate-hero-item mt-14 lg:mt-16 glass-dark rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 overflow-hidden"
            style={{ '--hero-delay': '400ms' } as React.CSSProperties}
          >
            {UI_COPY.hero.stats.map((stat, idx) => {
              const target = metricTargets[idx];
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigate(target.page, target.param)}
                  className="text-left p-6 lg:p-7 hover:bg-white/6 transition-colors group cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#fec606]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#fec606] leading-none">
                      <AnimatedCounter value={stat.value} />
                    </p>
                    <ArrowRight
                      className="w-4 h-4 text-slate-500 group-hover:text-[#fec606] group-hover:translate-x-1 transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-sm font-medium text-white mt-2.5">
                    {stat.label[lang]}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">{stat.note[lang]}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Thin Auto-Scrolling Active & Completed Mandates Carousel Strip */}
      <section
        aria-label={
          lang === 'en' ? 'Active & completed mandates' : 'Clients & marchés publics'
        }
        className="bg-white border-b border-slate-200/80 py-2.5 px-4 sm:px-6 lg:px-10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2 shrink-0 pr-4 sm:pr-6 border-r border-slate-200">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#fec606] shrink-0"
            />
            <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8A6400] whitespace-nowrap">
              <span className="sm:hidden">{lang === 'en' ? 'Mandates' : 'Mandats'}</span>
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Active & completed mandates' : 'Mandats actifs & achevés'}
              </span>
            </p>
          </div>

          <div className="marquee-wrapper relative flex-1 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent z-10"
            />
            <div className="animate-marquee items-center">
              {[0, 1].map((loopIdx) => (
                <div
                  key={loopIdx}
                  className="flex items-center gap-3 pr-3 shrink-0"
                  aria-hidden={loopIdx === 1}
                >
                  {PROJECTS.map((project) => (
                    <button
                      key={`${loopIdx}-${project.id}`}
                      type="button"
                      tabIndex={loopIdx === 1 ? -1 : 0}
                      onClick={() => onNavigate('about', project.id)}
                      className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F4F6FA] hover:bg-[#0C1524] text-[#0C1524] hover:text-white border border-slate-200/80 hover:border-[#0C1524] transition-colors whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524]"
                    >
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-[#8A6400] group-hover:text-[#fec606]">
                        {project.status[lang]}
                      </span>
                      <span aria-hidden="true" className="text-slate-300 group-hover:text-slate-500">
                        ·
                      </span>
                      <span className="text-xs font-semibold">
                        {project.organization}
                      </span>
                      <span className="font-mono text-[10px] text-[#64748B] group-hover:text-slate-300 hidden sm:inline">
                        ({project.metric})
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Six Core Divisions Interactive Preview Cards */}
      <section className="py-20 lg:py-28 px-6 lg:px-10 bg-[#F4F6FA] relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-36 right-0 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.12)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-3 inline-flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                {UI_COPY.servicesSection.eyebrow[lang]}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0C1524] leading-[1.08]">
                {UI_COPY.servicesSection.heading[lang]}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="group btn-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0C1524] bg-white hover:bg-[#0C1524] hover:text-white border border-slate-200 rounded-xl shadow-sm whitespace-nowrap self-start lg:self-end cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524]"
            >
              <span>{lang === 'en' ? 'All divisions & depth tool' : 'Tous les pôles & forage'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => (
              <ScrollReveal key={service.id} delay={idx * 65} origin="up" className="flex">
                <button
                  type="button"
                  onClick={() => onNavigate('services', service.id)}
                  className="group w-full text-left bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-[0_14px_34px_-24px_rgba(12,21,36,0.2)] hover:shadow-[0_24px_50px_-22px_rgba(12,21,36,0.32)] hover:-translate-y-1.5 transition-all duration-300 ease-out flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#0C1524]">
                    <PhotoFrame
                      src={service.image}
                      alt={service.imageAlt[lang]}
                      fallbackTitle={service.title[lang]}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0C1524]/75 via-[#0C1524]/15 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#fec606] tabular-nums">
                        {service.number} / 06
                      </span>
                      <span className="font-mono text-xs text-white bg-[#0C1524]/70 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-lg">
                        {service.highlightMetric}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#0C1524] leading-snug group-hover:text-[#0C1524]">
                        {service.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                        {service.shortDesc[lang]}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#8A6400] group-hover:text-[#0C1524] transition-colors">
                      <span>{lang === 'en' ? 'Inspect division' : 'Voir ce pôle'}</span>
                      <ArrowRight
                        className="w-4 h-4 group-hover:translate-x-1.5 transition-transform"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Mining, Transport & Equipment Partners Marquee */}
      <PartnersMarquee lang={lang} onNavigate={onNavigate} />

      {/* Interactive Explore Hub — Jump directly to dedicated app pages */}
      <section className="relative overflow-hidden py-20 lg:py-28 px-6 lg:px-10 bg-[#0C1524] text-white">
        <div
          aria-hidden="true"
          className="absolute -inset-14 ambient-grid-pattern animate-grid-pan pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="animate-sheen-drift absolute -bottom-28 -right-24 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.16)_0%,rgba(254,198,6,0)_72%)] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto">
          <ScrollReveal className="max-w-2xl mb-12">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-3 inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {lang === 'en' ? 'Inside Sree Sai Transport' : 'Au cœur de l’entreprise'}
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.08]">
              {lang === 'en'
                ? 'From our routes to the machines behind them'
                : 'De nos corridors aux engins qui les font rouler'}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {destinationCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <ScrollReveal key={card.id} delay={idx * 80} origin="scale" className="flex">
                  <button
                    type="button"
                    onClick={() => onNavigate(card.page)}
                    className="group relative w-full glass-dark rounded-3xl overflow-hidden text-left hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606] min-h-[240px] flex flex-col justify-between"
                  >
                    <div className="absolute inset-0">
                      <PhotoFrame
                        src={card.image}
                        alt={card.title[lang]}
                        fallbackTitle={card.title[lang]}
                        className="w-full h-full object-cover opacity-28 group-hover:opacity-44 group-hover:scale-[1.06] transition-all duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1524] via-[#0C1524]/82 to-[#0C1524]/60" />
                    </div>

                    <div className="relative p-7 sm:p-8 flex flex-col h-full justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-5">
                          <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#fec606]">
                            {card.eyebrow[lang]}
                          </span>
                          <span className="w-10 h-10 rounded-xl bg-white/10 group-hover:bg-[#fec606] border border-white/15 group-hover:border-[#fec606] flex items-center justify-center text-[#fec606] group-hover:text-[#0C1524] group-hover:scale-105 transition-all duration-200">
                            <Icon className="w-5 h-5" aria-hidden="true" />
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                          {card.title[lang]}
                        </h3>
                        <p className="mt-2.5 text-sm text-slate-300 leading-relaxed max-w-md">
                          {card.desc[lang]}
                        </p>
                      </div>

                      <div className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#fec606]">
                        <span>{card.cta[lang]}</span>
                        <ArrowRight
                          className="w-4 h-4 group-hover:translate-x-1.5 transition-transform"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </button>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Collapsible Heavy Transport FAQ Accordion */}
      <HomeFaqSection
        lang={lang}
        onNavigate={onNavigate}
        onRequestQuote={onRequestQuote}
      />
    </div>
  );
}
