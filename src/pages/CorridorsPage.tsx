import { type CSSProperties, useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CORRIDOR_NODES,
  CorridorNode,
  Language,
  ServiceId,
  UI_COPY,
} from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { CorridorMap } from '../components/CorridorMap';
import { PhotoFrame } from '../components/PhotoFrame';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageFlowBanner } from '../components/PageFlowBanner';

interface CorridorsPageProps {
  lang: Language;
  initialNodeId?: string;
  onNavigate: (page: PageRoute, param?: string) => void;
  onRequestQuote: (serviceId: ServiceId, note?: string) => void;
}

const VALID_NODE_IDS = new Set(CORRIDOR_NODES.map((n) => n.id));

const REGIONAL_PILLARS = [
  {
    number: '01',
    title: {
      en: 'Port-to-inland continuity',
      fr: 'Continuité port–arrière-pays',
    },
    body: {
      en: 'Direct connections linking our Lomé headquarters and port unloading crews to inland industrial hubs and neighboring capitals.',
      fr: 'Liaisons directes reliant notre siège de Lomé et les opérations portuaires aux pôles industriels de l’intérieur et aux capitales voisines.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Clinker, gypsum & bulk freight',
      fr: 'Clinker, gypse et vrac industriel',
    },
    body: {
      en: 'Heavy-duty haulage built for cement feedstock, quarry overburden, and regional construction materials in demanding site conditions.',
      fr: 'Transport lourd adapté aux intrants cimentiers, morts-terrains de carrière et matériaux industriels en conditions exigeantes.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Direct leadership oversight',
      fr: 'Supervision directe de la direction',
    },
    body: {
      en: 'Every corridor and project site is monitored closely from Lomé to resolve road or site issues quickly and keep deliveries dependable.',
      fr: 'Chaque corridor et chantier est suivi de près depuis Lomé afin d’agir rapidement face aux imprévus et garantir la fiabilité.',
    },
  },
];

export function CorridorsPage({
  lang,
  initialNodeId,
  onNavigate,
  onRequestQuote,
}: CorridorsPageProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>(() => {
    if (initialNodeId && VALID_NODE_IDS.has(initialNodeId)) {
      return initialNodeId;
    }
    return 'burkina';
  });

  useEffect(() => {
    if (initialNodeId && VALID_NODE_IDS.has(initialNodeId)) {
      setActiveNodeId(initialNodeId);
    }
  }, [initialNodeId]);

  const corridors = CORRIDOR_NODES.filter((n) => n.kind === 'corridor');
  const sites = CORRIDOR_NODES.filter((n) => n.kind === 'site');

  const activeIndex = Math.max(
    0,
    CORRIDOR_NODES.findIndex((n) => n.id === activeNodeId)
  );
  const activeNode = CORRIDOR_NODES[activeIndex] ?? CORRIDOR_NODES[0];

  const handleSelectNode = (nodeId: string) => {
    setActiveNodeId(nodeId);
    onNavigate('corridors', nodeId);
  };

  const handleStep = (delta: number) => {
    const nextIdx = (activeIndex + delta + CORRIDOR_NODES.length) % CORRIDOR_NODES.length;
    handleSelectNode(CORRIDOR_NODES[nextIdx].id);
  };

  const handleQuoteNode = (node: CorridorNode) => {
    onRequestQuote(
      node.serviceId,
      node.kind === 'corridor'
        ? lang === 'en'
          ? `Quote request for ${node.title.en} (${node.subtitle.en}).`
          : `Demande de devis pour ${node.title.fr} (${node.subtitle.fr}).`
        : lang === 'en'
        ? `Inquiry regarding ${node.title.en} (${node.countryLabel}).`
        : `Demande concernant ${node.title.fr} (${node.countryLabel}).`
    );
  };

  const handleListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  const renderDirectoryItem = (node: CorridorNode, indexNumber: number) => {
    const isActive = node.id === activeNode.id;
    return (
      <button
        key={node.id}
        type="button"
        onClick={() => handleSelectNode(node.id)}
        className={`w-full text-left px-4 py-3.5 rounded-2xl transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] ${
          isActive
            ? 'bg-[#0C1524] text-white shadow-[0_14px_30px_-18px_rgba(12,21,36,0.55)]'
            : 'text-[#0C1524] hover:bg-white/90'
        }`}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <span
            className={`font-mono text-xs tabular-nums mt-0.5 shrink-0 ${
              isActive ? 'text-[#fec606] font-semibold' : 'text-[#8A6400]'
            }`}
          >
            {String(indexNumber).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <p className="font-display text-base font-bold leading-snug truncate">
              {node.title[lang]}
            </p>
            <p
              className={`text-xs mt-0.5 truncate ${
                isActive ? 'text-slate-300' : 'text-[#64748B]'
              }`}
            >
              {node.countryLabel}
            </p>
          </div>
        </div>
        <ArrowRight
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            isActive
              ? 'text-[#fec606] translate-x-0.5'
              : 'text-slate-300 group-hover:text-[#0C1524]'
          }`}
          aria-hidden="true"
        />
      </button>
    );
  };

  return (
    <div>
      {/* 1. Steady Compact Dark Editorial Hero */}
      <section className="relative overflow-hidden bg-[#0C1524] text-white py-14 lg:py-16 px-6 lg:px-10">
        <div
          aria-hidden="true"
          className="absolute -inset-14 ambient-grid-pattern animate-grid-pan pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="animate-sheen-drift absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.16)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p
              className="animate-hero-item font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-3"
              style={{ '--hero-delay': '40ms' } as CSSProperties}
            >
              {UI_COPY.corridorsSection.eyebrow[lang]}
            </p>
            <h1
              className="animate-hero-item font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-white leading-[1.06]"
              style={{ '--hero-delay': '110ms' } as CSSProperties}
            >
              {UI_COPY.corridorsSection.heading[lang]}
            </h1>
            <p
              className="animate-hero-item mt-3.5 text-base text-slate-300 leading-relaxed max-w-2xl"
              style={{ '--hero-delay': '180ms' } as CSSProperties}
            >
              {UI_COPY.corridorsSection.intro[lang]}
            </p>
          </div>

          <div
            className="animate-hero-item flex items-center gap-2.5 text-xs font-mono text-slate-300 whitespace-nowrap shrink-0"
            style={{ '--hero-delay': '240ms' } as CSSProperties}
          >
            <span className="text-[#fec606] font-semibold tabular-nums">3</span>
            <span>{lang === 'en' ? 'Cross-Border Corridors' : 'Corridors'}</span>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <span className="text-[#fec606] font-semibold tabular-nums">4</span>
            <span>{lang === 'en' ? 'Togo Sites' : 'Sites Togo'}</span>
          </div>
        </div>
      </section>

      {/* 2. Unified Split Atlas (Left directory list + Right map & story card) */}
      <section className="py-12 lg:py-16 px-6 lg:px-10 bg-[#F4F6FA]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Rail: Clean Interactive Index */}
          <div
            className="lg:col-span-4 space-y-7 lg:sticky lg:top-24"
            onKeyDown={handleListKeyDown}
          >
            <div>
              <p className="px-4 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#64748B] mb-2.5">
                {UI_COPY.corridorsSection.corridorsGroup[lang]}
              </p>
              <div className="space-y-1">
                {corridors.map((node, idx) => renderDirectoryItem(node, idx + 1))}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-300/70">
              <p className="px-4 font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#64748B] mb-2.5">
                {UI_COPY.corridorsSection.sitesGroup[lang]}
              </p>
              <div className="space-y-1">
                {sites.map((node, idx) =>
                  renderDirectoryItem(node, corridors.length + idx + 1)
                )}
              </div>
            </div>

            <p className="px-4 hidden lg:block text-xs text-[#64748B] leading-relaxed">
              {lang === 'en'
                ? 'Select a route above or click directly on the West Africa map. Use arrow keys to step through all seven locations.'
                : 'Sélectionnez un axe ci-dessus ou cliquez directement sur la carte. Utilisez les flèches pour parcourir les sept emplacements.'}
            </p>
          </div>

          {/* Right Stage: Single Unified Atlas & Story Card */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl overflow-hidden bg-white shadow-[0_24px_60px_-28px_rgba(12,21,36,0.22)]">
              {/* Top: Clean Interactive Schematic Map */}
              <div className="aspect-[520/360] sm:aspect-[520/330] w-full bg-[#0C1524]">
                <CorridorMap
                  lang={lang}
                  activeNodeId={activeNode.id}
                  onSelectNode={handleSelectNode}
                />
              </div>

              {/* Bottom: Synced Route Photo & Editorial Story */}
              <article
                key={activeNode.id}
                className="animate-panel-swap grid grid-cols-1 md:grid-cols-12"
              >
                <div className="md:col-span-5 relative aspect-[16/10] md:aspect-auto md:min-h-[300px] bg-[#0C1524] overflow-hidden">
                  <PhotoFrame
                    src={activeNode.image}
                    alt={activeNode.imageAlt[lang]}
                    fallbackTitle={activeNode.title[lang]}
                    className="animate-image-crossfade w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C1524]/45 via-transparent to-transparent md:hidden" />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                        <span className="font-mono font-semibold text-[#8A6400]">
                          {activeNode.statusLabel[lang]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{activeNode.countryLabel}</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStep(-1)}
                          aria-label={lang === 'en' ? 'Previous location' : 'Précédent'}
                          className="w-8 h-8 rounded-lg bg-[#F4F6FA] hover:bg-slate-200/80 text-[#0C1524] flex items-center justify-center btn-press cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStep(1)}
                          aria-label={lang === 'en' ? 'Next location' : 'Suivant'}
                          className="w-8 h-8 rounded-lg bg-[#F4F6FA] hover:bg-slate-200/80 text-[#0C1524] flex items-center justify-center btn-press cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0C1524] leading-tight">
                      {activeNode.title[lang]}
                    </h2>
                    <p className="text-xs font-mono text-[#64748B] mt-1">
                      {activeNode.subtitle[lang]}
                    </p>

                    <p className="mt-4 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                      {activeNode.description[lang]}
                    </p>

                    <ul className="mt-5 divide-y divide-slate-200/80 border-t border-slate-200/80">
                      {activeNode.details.map((detail, idx) => (
                        <li
                          key={idx}
                          className="py-2.5 flex items-start gap-3 text-xs sm:text-[13px] text-[#334155] leading-snug"
                        >
                          <span
                            className="font-mono text-[11px] font-semibold text-[#8A6400] tabular-nums mt-0.5 shrink-0"
                            aria-hidden="true"
                          >
                            0{idx + 1}
                          </span>
                          <span>{detail[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => handleQuoteNode(activeNode)}
                      className="group btn-sheen btn-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_10px_24px_-12px_rgba(254,198,6,0.75)] cursor-pointer whitespace-nowrap"
                    >
                      <span className="relative z-10">
                        {lang === 'en' ? 'Request a quote' : 'Demander un devis'}
                      </span>
                      <ArrowRight
                        className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', activeNode.serviceId)}
                      className="text-sm font-semibold text-[#0C1524] hover:text-[#8A6400] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {lang === 'en' ? 'View related division' : 'Voir le pôle associé'}
                    </button>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Serene Editorial Highlights & CTA */}
      <section className="py-16 lg:py-24 px-6 lg:px-10 bg-white border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-2">
                {lang === 'en' ? 'Regional Execution' : 'Exécution régionale'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C1524] leading-tight">
                {lang === 'en'
                  ? 'Built for dependable cross-border haulage'
                  : 'Conçu pour un transport transfrontalier fiable'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => handleQuoteNode(activeNode)}
              className="group btn-press inline-flex items-center gap-2 text-sm font-semibold text-[#0C1524] hover:text-[#8A6400] transition-colors cursor-pointer whitespace-nowrap self-start md:self-auto"
            >
              <span>
                {lang === 'en' ? 'Discuss a transport route' : 'Parler de votre itinéraire'}
              </span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 pt-8 border-t border-slate-200/80">
            {REGIONAL_PILLARS.map((pillar, idx) => (
              <ScrollReveal key={pillar.number} delay={idx * 70}>
                <p className="font-mono text-xs font-semibold text-[#8A6400] tabular-nums mb-3">
                  {pillar.number}
                </p>
                <h3 className="font-display text-xl font-bold text-[#0C1524] leading-snug">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                  {pillar.body[lang]}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <PageFlowBanner
        lang={lang}
        stepLabel="03 / 05"
        eyebrow={{ en: 'Next Chapter', fr: 'Chapitre suivant' }}
        heading={{
          en: 'Meet the machines running these routes & sites',
          fr: 'Découvrez les engins qui assurent ces opérations',
        }}
        description={{
          en: 'Step through our mining excavators, heavy tipper trucks, ELGi drilling rigs, wheel loaders, and port discharge equipment.',
          fr: 'Explorez nos pelles minières, bennes lourdes, foreuses ELGi, chargeuses sur pneus et moyens portuaires.',
        }}
        primaryLabel={{ en: 'Explore the fleet', fr: 'Voir la flotte' }}
        primaryPage="fleet"
        secondaryLabel={{ en: 'Request a quote', fr: 'Demander un devis' }}
        secondaryAction={() => handleQuoteNode(activeNode)}
        onNavigate={onNavigate}
      />
    </div>
  );
}
