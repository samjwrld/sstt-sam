import { ArrowUpRight } from 'lucide-react';
import { BilingualText, Language } from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { ScrollReveal } from './ScrollReveal';

interface PartnerEntry {
  id: string;
  name: string;
  role: BilingualText;
  page: PageRoute;
  param?: string;
}

interface PartnersMarqueeProps {
  lang: Language;
  onNavigate: (page: PageRoute, param?: string) => void;
}

const PARTNERS_ROW_ONE: PartnerEntry[] = [
  {
    id: 'wacem-tabligbo',
    name: 'WACEM',
    role: { en: 'Mining Overburden · Tabligbo', fr: 'Décapage minier · Tabligbo' },
    page: 'about',
    param: 'wacem',
  },
  {
    id: 'diamond-cement',
    name: 'Diamond Cement Group',
    role: { en: 'Maintenance & Operations', fr: 'Maintenance & exploitation' },
    page: 'about',
    param: 'diamond-cement',
  },
  {
    id: 'port-of-lome',
    name: 'Port of Lomé',
    role: { en: 'Bulk Ship Unloading Hub', fr: 'Déchargement de vraquiers' },
    page: 'corridors',
    param: 'lome-port',
  },
  {
    id: 'plan-international',
    name: 'Plan International Togo',
    role: { en: 'Completed Bore Well Program', fr: 'Programme forage achevé' },
    page: 'about',
    param: 'plan-international',
  },
  {
    id: 'ministry-ag',
    name: 'Ministère de l’Agriculture',
    role: { en: 'Plaine de l’Oti Project', fr: 'Projet Plaine de l’Oti' },
    page: 'about',
    param: 'agriculture-ministry',
  },
  {
    id: 'burkina-axis',
    name: 'Burkina Faso Corridor',
    role: { en: 'Clinker & Gypsum Haulage', fr: 'Transport clinker & gypse' },
    page: 'corridors',
    param: 'burkina',
  },
];

const PARTNERS_ROW_TWO: PartnerEntry[] = [
  {
    id: 'ghana-axis',
    name: 'Ghana Corridor',
    role: { en: 'Coastal Bulk Transport', fr: 'Corridor côtier en vrac' },
    page: 'corridors',
    param: 'ghana',
  },
  {
    id: 'cat-fleet',
    name: 'CAT',
    role: { en: 'Hydraulic Excavators', fr: 'Pelles hydrauliques' },
    page: 'fleet',
    param: 'mining-excavators',
  },
  {
    id: 'komatsu-fleet',
    name: 'Komatsu',
    role: { en: 'Heavy Wheel Loaders', fr: 'Chargeuses sur pneus' },
    page: 'fleet',
    param: 'machinery-yard',
  },
  {
    id: 'mali-axis',
    name: 'Mali Corridor',
    role: { en: 'Long-Haul Sahel Route', fr: 'Axe longue distance sahélien' },
    page: 'corridors',
    param: 'mali',
  },
  {
    id: 'volvo-fleet',
    name: 'Volvo',
    role: { en: 'Fleet & Support Loaders', fr: 'Chargeuses et support' },
    page: 'fleet',
    param: 'machinery-yard',
  },
  {
    id: 'elgi-rigs',
    name: 'ELGi',
    role: { en: 'PG 1100S-300 Drilling Units', fr: 'Compresseurs de forage' },
    page: 'fleet',
    param: 'borewell-rig-profile',
  },
];

function MarqueeRow({
  items,
  lang,
  reverse = false,
  onNavigate,
}: {
  items: PartnerEntry[];
  lang: Language;
  reverse?: boolean;
  onNavigate: (page: PageRoute, param?: string) => void;
}) {
  return (
    <div className="marquee-wrapper relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"
      />

      <div className={reverse ? 'animate-marquee-reverse items-stretch' : 'animate-marquee-slow items-stretch'}>
        {[0, 1].map((loopIdx) => (
          <div
            key={loopIdx}
            className="flex items-stretch shrink-0"
            aria-hidden={loopIdx === 1}
          >
            {items.map((partner) => (
              <button
                key={`${loopIdx}-${partner.id}`}
                type="button"
                tabIndex={loopIdx === 1 ? -1 : 0}
                onClick={() => onNavigate(partner.page, partner.param)}
                className="group relative flex items-center gap-6 px-7 sm:px-9 py-5 border-r border-slate-200/80 text-left whitespace-nowrap shrink-0 hover:bg-[#F4F6FA]/85 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0C1524]"
              >
                <div>
                  <span className="block font-display italic text-xl sm:text-2xl font-bold tracking-tight text-[#0C1524] group-hover:text-[#8A6400] transition-colors">
                    {partner.name}
                  </span>
                  <span className="block font-mono text-[11px] text-[#64748B] mt-1">
                    {partner.role[lang]}
                  </span>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-slate-300 group-hover:text-[#8A6400] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersMarquee({ lang, onNavigate }: PartnersMarqueeProps) {
  return (
    <section
      aria-label={
        lang === 'en'
          ? 'Trusted mining and transport partners across West Africa'
          : 'Partenaires miniers et transport en Afrique de l’Ouest'
      }
      className="bg-white border-y border-slate-200/80 py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-10">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-2.5">
              {lang === 'en'
                ? 'Trusted Across West Africa'
                : 'Partenaires en Afrique de l’Ouest'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0C1524] leading-[1.1]">
              {lang === 'en'
                ? 'Mining, transport & equipment partners'
                : 'Partenaires miniers, transport et équipements'}
            </h2>
          </div>

          <p className="text-sm text-[#64748B] max-w-sm leading-relaxed">
            {lang === 'en'
              ? 'Serving cement producers, public agencies, regional corridors, and heavy machinery fleets since 2007.'
              : 'Au service des cimentiers, institutions publiques, corridors régionaux et flottes lourdes depuis 2007.'}
          </p>
        </ScrollReveal>
      </div>

      <div className="border-t border-slate-200/80">
        <MarqueeRow items={PARTNERS_ROW_ONE} lang={lang} onNavigate={onNavigate} />
      </div>
      <div className="border-y border-slate-200/80">
        <MarqueeRow
          items={PARTNERS_ROW_TWO}
          lang={lang}
          reverse
          onNavigate={onNavigate}
        />
      </div>
    </section>
  );
}
