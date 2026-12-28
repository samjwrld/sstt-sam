import { type CSSProperties, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COMPANY_INFO,
  Language,
  PROJECTS,
  STRENGTHS,
  ServiceId,
  TIMELINE_MILESTONES,
  UI_COPY,
} from '../data/companyData';
import { PageRoute } from '../hooks/useHashRoute';
import { ScrollReveal } from '../components/ScrollReveal';
import { PageFlowBanner } from '../components/PageFlowBanner';

type ProjectFilter = 'all' | 'active' | 'ongoing' | 'completed';

interface AboutPageProps {
  lang: Language;
  initialProjectId?: string;
  onNavigate: (page: PageRoute, param?: string) => void;
  onRequestQuote: (serviceId: ServiceId, note?: string) => void;
}

export function AboutPage({
  lang,
  initialProjectId,
  onNavigate,
  onRequestQuote,
}: AboutPageProps) {
  const [selectedYear, setSelectedYear] = useState(TIMELINE_MILESTONES[1].year);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('all');

  useEffect(() => {
    if (!initialProjectId) return;
    const match = PROJECTS.find((p) => p.id === initialProjectId);
    if (!match) return;
    setProjectFilter('all');
    const timer = window.setTimeout(() => {
      document
        .getElementById(`project-${initialProjectId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [initialProjectId]);

  const activeMilestone =
    TIMELINE_MILESTONES.find((m) => m.year === selectedYear) ?? TIMELINE_MILESTONES[0];

  const filteredProjects = PROJECTS.filter((project) => {
    if (projectFilter === 'all') return true;
    const statusLower = project.status.en.toLowerCase();
    if (projectFilter === 'active') return statusLower.includes('active');
    if (projectFilter === 'ongoing') return statusLower.includes('ongoing');
    return statusLower.includes('completed');
  });

  const filterOptions: { key: ProjectFilter; label: { en: string; fr: string } }[] = [
    { key: 'all', label: { en: 'All', fr: 'Tous' } },
    { key: 'active', label: { en: 'Active', fr: 'Actifs' } },
    { key: 'ongoing', label: { en: 'Ongoing', fr: 'En cours' } },
    { key: 'completed', label: { en: 'Completed', fr: 'Achevés' } },
  ];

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
        <div className="relative max-w-7xl mx-auto">
          <p
            className="animate-hero-item font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-3"
            style={{ '--hero-delay': '40ms' } as CSSProperties}
          >
            {UI_COPY.aboutSection.eyebrow[lang]}
          </p>
          <h1
            className="animate-hero-item font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.06] max-w-3xl"
            style={{ '--hero-delay': '110ms' } as CSSProperties}
          >
            {UI_COPY.aboutSection.heading[lang]}
          </h1>
          <p
            className="animate-hero-item mt-4 text-sm italic text-[#ffe066]"
            style={{ '--hero-delay': '180ms' } as CSSProperties}
          >
            {UI_COPY.hero.motto[lang]}
          </p>
        </div>
      </section>

      {/* Story & Mission glass card */}
      <section className="py-20 lg:py-24 px-6 lg:px-10 bg-[#F4F6FA]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ScrollReveal origin="left" className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8A6400] mb-3">
              {UI_COPY.aboutSection.storyTitle[lang]}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C1524] leading-tight">
              {COMPANY_INFO.legalName}
            </h2>
            <div className="mt-5 space-y-4 text-[15px] text-[#334155] leading-relaxed">
              <p>{UI_COPY.aboutSection.storyBody1[lang]}</p>
              <p>{UI_COPY.aboutSection.storyBody2[lang]}</p>
            </div>
          </ScrollReveal>

          <ScrollReveal origin="right" delay={80} className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-[#0C1524] text-white shadow-[0_24px_55px_-24px_rgba(12,21,36,0.55)] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="animate-sheen-drift absolute -bottom-16 -right-16 w-52 h-52 rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.22)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
              />
              <p className="relative font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#fec606] mb-3">
                {UI_COPY.aboutSection.missionLabel[lang]}
              </p>
              <blockquote className="relative text-lg sm:text-xl font-medium text-white leading-snug">
                {UI_COPY.aboutSection.missionStatement[lang]}
              </blockquote>
              <p className="relative mt-6 pt-5 border-t border-white/10 text-xs text-slate-300">
                {COMPANY_INFO.founder} · {lang === 'en' ? 'Director' : 'Directeur'} ·{' '}
                {COMPANY_INFO.legalName}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Interactive Milestone Timeline (1996 -> 2007 -> 2015 -> Present) */}
      <section className="relative overflow-hidden py-20 lg:py-24 px-6 lg:px-10 bg-[#0C1524] text-white">
        <div
          aria-hidden="true"
          className="absolute -inset-14 ambient-grid-pattern animate-grid-pan pointer-events-none"
        />
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#fec606] mb-2">
              {lang === 'en' ? 'Company Timeline' : 'Chronologie'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
              {lang === 'en'
                ? 'Three decades of field knowledge'
                : 'Des décennies d’expérience de terrain'}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
            {TIMELINE_MILESTONES.map((milestone) => {
              const active = milestone.year === activeMilestone.year;
              return (
                <button
                  key={milestone.year}
                  type="button"
                  onClick={() => setSelectedYear(milestone.year)}
                  className={`text-left p-5 rounded-2xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606] ${
                    active
                      ? 'bg-[#fec606] text-[#0C1524] border-[#fec606] shadow-[0_14px_34px_-12px_rgba(254,198,6,0.6)]'
                      : 'bg-white/6 text-white border-white/12 hover:bg-white/12'
                  }`}
                >
                  <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold leading-none">
                    {milestone.year}
                  </p>
                  <p
                    className={`mt-2 text-xs font-medium line-clamp-1 ${
                      active ? 'text-[#0C1524]/85' : 'text-slate-300'
                    }`}
                  >
                    {milestone.title[lang]}
                  </p>
                </button>
              );
            })}
          </div>

          <div
            key={activeMilestone.year}
            className="animate-panel-swap glass-dark rounded-3xl p-7 sm:p-9"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs mb-3">
              <span className="font-mono tabular-nums text-[#fec606] font-semibold">
                {activeMilestone.year}
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-300">{activeMilestone.location[lang]}</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              {activeMilestone.title[lang]}
            </h3>
            <p className="mt-3 text-[15px] text-slate-200 leading-relaxed max-w-3xl">
              {activeMilestone.description[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Projects & Mandates */}
      <section className="py-20 lg:py-24 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-2">
                {UI_COPY.projectsSection.eyebrow[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0C1524] leading-[1.08]">
                {UI_COPY.projectsSection.heading[lang]}
              </h2>
            </div>

            <div
              className="flex flex-wrap gap-1.5 p-1.5 bg-[#F4F6FA] border border-slate-200/80 rounded-2xl self-start lg:self-end"
              role="group"
              aria-label={lang === 'en' ? 'Filter projects by status' : 'Filtrer les projets'}
            >
              {filterOptions.map((option) => {
                const active = projectFilter === option.key;
                return (
                  <button
                    key={option.key}
                    type="button"
                    onClick={() => setProjectFilter(option.key)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-xl transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#0C1524] text-white shadow-sm'
                        : 'text-[#475569] hover:text-[#0C1524]'
                    }`}
                  >
                    {option.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            key={projectFilter}
            className="animate-panel-swap grid grid-cols-1 gap-5"
          >
            {filteredProjects.map((project) => {
              const highlighted = project.id === initialProjectId;
              return (
                <article
                  id={`project-${project.id}`}
                  key={project.id}
                  className={`rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center border transition-all duration-200 scroll-mt-24 ${
                    highlighted
                      ? 'bg-[#0C1524] text-white border-[#0C1524] shadow-[0_22px_50px_-24px_rgba(12,21,36,0.5)]'
                      : 'bg-[#F4F6FA] text-[#0C1524] border-slate-200/80 shadow-[0_12px_30px_-24px_rgba(12,21,36,0.2)] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="lg:col-span-4">
                    <div
                      className={`flex flex-wrap items-center gap-2 text-xs mb-2 ${
                        highlighted ? 'text-slate-300' : 'text-[#64748B]'
                      }`}
                    >
                      <span
                        className={`font-mono tabular-nums font-semibold ${
                          highlighted ? 'text-[#fec606]' : 'text-[#8A6400]'
                        }`}
                      >
                        {project.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.status[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.division[lang]}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight leading-snug">
                      {project.organization}
                    </h3>
                  </div>

                  <div className="lg:col-span-5">
                    <p
                      className={`text-[15px] leading-relaxed ${
                        highlighted ? 'text-slate-200' : 'text-[#334155]'
                      }`}
                    >
                      {project.summary[lang]}
                    </p>
                    <p
                      className={`text-xs mt-2 ${
                        highlighted ? 'text-slate-400' : 'text-[#64748B]'
                      }`}
                    >
                      {project.location[lang]}
                    </p>
                  </div>

                  <div className="lg:col-span-3 lg:text-right">
                    <p className="font-mono tabular-nums text-base sm:text-lg font-semibold">
                      {project.metric}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Four Core Strengths */}
      <section className="py-20 lg:py-24 px-6 lg:px-10 bg-[#F4F6FA]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#8A6400] mb-2">
                {UI_COPY.aboutSection.strengthsTitle[lang]}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0C1524] leading-tight">
                {lang === 'en'
                  ? 'Why partners stay with us long term'
                  : 'Pourquoi nos partenaires nous font confiance'}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('corridors')}
                className="px-4 py-2.5 text-sm font-medium text-[#0C1524] bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'View corridors' : 'Voir les corridors'}
              </button>
              <button
                type="button"
                onClick={() => onRequestQuote('transport')}
                className="group btn-sheen btn-press inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl cursor-pointer"
              >
                <span className="relative z-10">{lang === 'en' ? 'Work with us' : 'Collaborer'}</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STRENGTHS.map((strength, idx) => (
              <ScrollReveal key={strength.number} delay={idx * 65} className="flex">
                <div className="w-full glass-light rounded-2xl p-6 sm:p-7 flex items-start gap-5 hover:-translate-y-1 transition-all duration-300 ease-out">
                  <span className="font-mono tabular-nums text-sm font-semibold text-[#8A6400] mt-1 shrink-0">
                    {strength.number}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0C1524] leading-snug">
                      {strength.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                      {strength.description[lang]}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <PageFlowBanner
        lang={lang}
        stepLabel="05 / 05"
        eyebrow={{ en: 'Next Chapter', fr: 'Dernière étape' }}
        heading={{
          en: 'Ready to move your next project forward?',
          fr: 'Prêt à lancer votre prochain projet avec nous ?',
        }}
        description={{
          en: '“Even a big leap starts with one step.” Share your route, site, or equipment scope directly with our Lomé team.',
          fr: '« Même un grand bond commence par un seul pas. » Transmettez votre besoin directement à notre équipe de Lomé.',
        }}
        primaryLabel={{ en: 'Start a conversation', fr: 'Contacter notre équipe' }}
        primaryPage="contact"
        secondaryLabel={{ en: 'Review services', fr: 'Revoir nos services' }}
        secondaryPage="services"
        onNavigate={onNavigate}
      />
    </div>
  );
}
