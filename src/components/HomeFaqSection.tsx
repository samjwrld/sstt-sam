import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { BilingualText, Language, ServiceId } from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { ScrollReveal } from './ScrollReveal';

type FaqTopic = 'all' | 'customs' | 'transit' | 'insurance';

interface FaqItem {
  id: string;
  topic: Exclude<FaqTopic, 'all'>;
  topicLabel: BilingualText;
  question: BilingualText;
  answer: BilingualText;
}

const TOPIC_KEYS: FaqTopic[] = ['all', 'customs', 'transit', 'insurance'];

const TOPIC_LABELS: Record<FaqTopic, BilingualText> = {
  all: { en: 'All', fr: 'Tout' },
  customs: { en: 'Customs', fr: 'Douanes' },
  transit: { en: 'Transit', fr: 'Transit' },
  insurance: { en: 'Insurance', fr: 'Assurance' },
};

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'customs-corridors',
    topic: 'customs',
    topicLabel: TOPIC_LABELS.customs,
    question: {
      en: 'How is customs clearance coordinated for cross-border haulage from Togo?',
      fr: 'Comment le dédouanement est-il coordonné au départ du Togo ?',
    },
    answer: {
      en: 'We coordinate directly with your appointed customs broker and port agents at the Port of Lomé before vehicles depart. Our dispatch team verifies transit manifests, weighbridge tickets, and border crossing files for routes into Ghana, Burkina Faso, and Mali to help minimize administrative delays at checkpoints.',
      fr: 'Nous travaillons en lien direct avec votre commissionnaire en douane et les agents portuaires au Port de Lomé avant chaque départ. Nos équipes vérifient les manifestes de transit, les tickets de pesée et les dossiers de passage vers le Ghana, le Burkina Faso et le Mali afin de limiter les blocages administratifs.',
    },
  },
  {
    id: 'customs-documents',
    topic: 'customs',
    topicLabel: TOPIC_LABELS.customs,
    question: {
      en: 'Which documents should shippers prepare prior to loading?',
      fr: 'Quels documents le chargeur doit-il préparer avant le chargement ?',
    },
    answer: {
      en: 'Clients typically provide the commercial invoice, packing list, bill of lading or release order, certificate of origin where applicable, and consignee tax references. Sending copies to our Lomé desk ahead of vessel discharge or quarry loading allows both border clearance and truck allocation to proceed smoothly.',
      fr: 'Le client fournit généralement la facture commerciale, la liste de colisage, le connaissement ou bon à délivrer, le certificat d’origine le cas échéant et les références fiscales du destinataire. Leur transmission en amont à notre bureau de Lomé facilite à la fois le dédouanement et la mise en place des camions.',
    },
  },
  {
    id: 'transit-windows',
    topic: 'transit',
    topicLabel: TOPIC_LABELS.transit,
    question: {
      en: 'How are overland transit times planned across West Africa?',
      fr: 'Comment les délais de transit routier sont-ils planifiés en Afrique de l’Ouest ?',
    },
    answer: {
      en: 'Transit schedules depend on the exact origin and plant destination, axle-load regulations, seasonal road conditions, and border inspection volume along each corridor. Ghana coastal runs are generally shorter than northern Burkina Faso or extended Mali hauls, so we provide tailored route schedules with your quote rather than fixed generic estimates.',
      fr: 'Les délais dépendent du point de départ et du site de livraison, de la réglementation de charge à l’essieu, des conditions routières saisonnières et du flux d’inspection aux frontières. Les liaisons côtières vers le Ghana sont plus courtes que les axes vers le Burkina Faso ou le Mali : un calendrier réaliste est établi avec chaque devis.',
    },
  },
  {
    id: 'transit-coordination',
    topic: 'transit',
    topicLabel: TOPIC_LABELS.transit,
    question: {
      en: 'How do you manage bulk turnaround and delivery handovers?',
      fr: 'Comment assurez-vous le suivi des rotations et la réception à destination ?',
    },
    answer: {
      en: 'Our Lomé operations desk coordinates directly with loading sites—whether bulk vessel hoppers at the Port of Lomé or quarry stockpiles at Tabligbo—and confirms departures, weighbridge weights, and signed delivery notes with your receiving plant contacts for each rotation.',
      fr: 'Notre bureau d’exploitation de Lomé coordonne directement avec les sites de chargement (trémies portuaires de Lomé ou carrières de Tabligbo) et confirme les départs, les poids au pont-bascule et les bons de livraison signés avec vos équipes de réception à chaque rotation.',
    },
  },
  {
    id: 'insurance-coverage',
    topic: 'insurance',
    topicLabel: TOPIC_LABELS.insurance,
    question: {
      en: 'What insurance coverage applies to heavy cargo and bulk transport?',
      fr: 'Quelle assurance couvre le transport de marchandises lourdes et en vrac ?',
    },
    answer: {
      en: 'Road-transport liability coverage applies to dispatched fleet vehicles, and dedicated goods-in-transit insurance can be arranged with licensed insurers for higher-value industrial cargo, machinery, or project freight. Coverage terms, deductibles, and limits are confirmed in writing before dispatch based on your cargo declaration.',
      fr: 'Les véhicules déployés disposent des garanties de responsabilité routière, et une assurance marchandises transportées dédiée peut être souscrite auprès d’assureurs agréés pour les cargaisons industrielles, engins ou frets de forte valeur. Les conditions, franchises et plafonds sont confirmés par écrit avant le départ selon la valeur déclarée.',
    },
  },
  {
    id: 'insurance-claims',
    topic: 'insurance',
    topicLabel: TOPIC_LABELS.insurance,
    question: {
      en: 'What should we include when requesting a quote with transit insurance?',
      fr: 'Que faut-il préciser pour obtenir un devis incluant l’assurance transit ?',
    },
    answer: {
      en: 'Share the commodity description (e.g., clinker, gypsum, machinery, or bulk materials), approximate tonnage or unit dimensions, loading and offloading sites, preferred delivery window, and declared cargo value. In the rare event of an incident or shortage, weight tickets, photographs, and annotated delivery notes support prompt insurer review.',
      fr: 'Précisez la nature du fret (clinker, gypse, engins ou matériaux en vrac), le tonnage ou gabarit approximatif, les sites de chargement et déchargement, le délai souhaité et la valeur déclarée. En cas d’incident ou de manquant, les tickets de pesée, photos et réserves sur le bon de livraison accélèrent le traitement par l’assureur.',
    },
  },
];

interface HomeFaqSectionProps {
  lang: Language;
  onNavigate: (page: PageRoute, param?: string) => void;
  onRequestQuote?: (serviceId: ServiceId, note?: string) => void;
}

export function HomeFaqSection({ lang, onNavigate, onRequestQuote }: HomeFaqSectionProps) {
  const [topic, setTopic] = useState<FaqTopic>('all');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const visibleItems =
    topic === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.topic === topic);

  const handleTopicChange = (nextTopic: FaqTopic) => {
    setTopic(nextTopic);
    const nextList =
      nextTopic === 'all' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.topic === nextTopic);
    if (nextList.length > 0 && !nextList.some((item) => item.id === openId)) {
      setOpenId(nextList[0].id);
    }
  };

  const handleContact = () => {
    if (onRequestQuote) {
      onRequestQuote(
        'transport',
        lang === 'en'
          ? 'Cross-border transport inquiry (customs, transit schedule & insurance).'
          : 'Demande de transport transfrontalier (douanes, délais et assurance).'
      );
    } else {
      onNavigate('contact', 'transport');
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="home-faq-heading"
      className="py-20 lg:py-28 px-6 lg:px-10 bg-[#F4F6FA] border-t border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Intro & Topic Filter */}
        <ScrollReveal origin="left" className="lg:col-span-4 lg:sticky lg:top-28">
          <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-3">
            {lang === 'en' ? 'Heavy Transport FAQ' : 'Questions fréquentes'}
          </p>
          <h2
            id="home-faq-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0C1524] leading-[1.08]"
          >
            {lang === 'en'
              ? 'Clear answers before dispatch'
              : 'L’essentiel avant chaque expédition'}
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
            {lang === 'en'
              ? 'Practical details on customs paperwork, cross-border transit planning, and cargo insurance across Togo, Burkina Faso, Ghana, and Mali.'
              : 'Points pratiques sur les formalités douanières, la planification des transits et l’assurance fret entre le Togo, le Burkina Faso, le Ghana et le Mali.'}
          </p>

          {/* Compact Topic Filter Tabs */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Filter FAQ topics' : 'Filtrer les questions'}
            className="mt-7 flex flex-wrap gap-2"
          >
            {TOPIC_KEYS.map((key) => {
              const active = topic === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleTopicChange(key)}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold btn-press cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#0C1524] text-[#fec606] shadow-sm'
                      : 'bg-white text-[#475569] border border-[#E2E8F0] hover:border-[#0C1524]/30 hover:text-[#0C1524]'
                  }`}
                >
                  {TOPIC_LABELS[key][lang]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleContact}
            className="mt-8 group btn-sheen btn-press inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_10px_24px_-12px_rgba(254,198,6,0.7)] cursor-pointer whitespace-nowrap"
          >
            <span className="relative z-10">
              {lang === 'en' ? 'Ask our Lomé desk' : 'Contacter notre bureau'}
            </span>
            <ArrowRight
              className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </button>
        </ScrollReveal>

        {/* Right Collapsible Accordion List */}
        <div className="lg:col-span-8 space-y-3.5" key={topic}>
          {visibleItems.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <ScrollReveal key={item.id} delay={idx * 45} origin="scale">
                <div
                  className={`rounded-2xl bg-white border transition-all duration-300 ${
                    isOpen
                      ? 'border-[#0C1524]/20 shadow-[0_18px_40px_-24px_rgba(12,21,36,0.22)]'
                      : 'border-[#E2E8F0] hover:border-[#CBD5E1] shadow-[0_6px_18px_-14px_rgba(12,21,36,0.12)]'
                  }`}
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-5 sm:px-7 py-5 sm:py-6 flex items-start justify-between gap-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0C1524] rounded-2xl"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className={`font-mono text-xs font-semibold tabular-nums pt-1 shrink-0 transition-colors ${
                          isOpen ? 'text-[#8A6400]' : 'text-[#94A3B8]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#64748B] mb-1">
                          {item.topicLabel[lang]}
                        </span>
                        <span className="block font-display italic text-base sm:text-lg font-bold text-[#0C1524] leading-snug">
                          {item.question[lang]}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`mt-1 w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'bg-[#fec606] text-[#0C1524] rotate-45'
                          : 'bg-[#F4F6FA] text-[#0C1524] border border-[#E2E8F0]'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Smooth CSS grid-row collapse animation */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-7 pb-6 pl-12 sm:pl-[4.25rem]">
                        <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed max-w-2xl">
                          {item.answer[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
