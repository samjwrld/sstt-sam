import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  Language,
  ServiceId,
  UI_COPY,
  getTierForDepth,
} from '../data/companyData';
import { PhotoFrame } from './PhotoFrame';
import { ScrollReveal } from './ScrollReveal';

interface RigDepthExplorerProps {
  lang: Language;
  onRequestQuote: (serviceId: ServiceId, prefillNote?: string) => void;
}

const PRESETS = [80, 180, 300, 450];

export function RigDepthExplorer({ lang, onRequestQuote }: RigDepthExplorerProps) {
  const [depth, setDepth] = useState(220);
  const tier = getTierForDepth(depth);
  const depthPercent = ((depth - 50) / (450 - 50)) * 100;

  return (
    <section id="rig-depth-explorer" className="py-24 lg:py-28 px-6 lg:px-10 bg-[#F4F6FA] scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Rig showcase */}
          <ScrollReveal origin="left" className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#8A6400] mb-3">
                {UI_COPY.rigSection.eyebrow[lang]}
              </p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#0C1524] leading-[1.08]">
                {UI_COPY.rigSection.heading[lang]}
              </h2>
              <p className="mt-4 text-[15px] text-[#475569] leading-relaxed max-w-xl">
                {UI_COPY.rigSection.intro[lang]}
              </p>
            </div>

            <div className="mt-8 rounded-3xl overflow-hidden bg-[#0C1524] shadow-[0_24px_55px_-24px_rgba(12,21,36,0.45)] border border-slate-200/60">
              <div className="aspect-[1280/577] relative">
                <PhotoFrame
                  src="/src/assets/images/render_borewell_rig_profile_1798286962333.jpg"
                  alt={
                    lang === 'en'
                      ? 'Truck-mounted ELGi PG 1100S-300 bore well drilling rig in Togo'
                      : 'Foreuse montée sur camion équipée ELGi PG 1100S-300 au Togo'
                  }
                  fallbackTitle="ELGi Drilling Rig"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-6 py-4 flex items-center justify-between gap-4 text-xs text-slate-300 bg-[#0C1524]">
                <span>
                  {lang === 'en'
                    ? 'Truck-mounted ELGi drilling rig unit'
                    : 'Foreuse montée sur camion unité ELGi'}
                </span>
                <span className="font-mono tabular-nums text-[#fec606] font-medium whitespace-nowrap shrink-0">
                  Max 450 m
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Sleek dark glass depth console */}
          <ScrollReveal origin="right" delay={80} className="lg:col-span-6 rounded-3xl bg-[#0C1524] text-white p-8 sm:p-10 flex flex-col justify-between shadow-[0_28px_60px_-24px_rgba(12,21,36,0.6)] relative overflow-hidden">
            <div
              aria-hidden="true"
              className="animate-sheen-drift absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(254,198,6,0.16)_0%,rgba(254,198,6,0)_70%)] pointer-events-none"
            />
            <div className="relative">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                  <label
                    htmlFor="borewell-depth-slider"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400 mb-1.5"
                  >
                    {UI_COPY.rigSection.depthLabel[lang]}
                  </label>
                  <p className="font-mono tabular-nums text-5xl sm:text-6xl font-semibold text-white leading-none">
                    {depth}
                    <span className="text-2xl text-[#fec606] ml-1.5">m</span>
                  </p>
                </div>

                <div className="flex flex-col items-end">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-slate-400 mb-2">
                    {UI_COPY.rigSection.quickStops[lang]}
                  </span>
                  <div className="flex gap-1.5">
                    {PRESETS.map((preset) => {
                      const active = depth === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDepth(preset)}
                          className={`px-3 py-1.5 text-xs font-mono tabular-nums rounded-xl transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fec606] ${
                            active
                              ? 'bg-[#fec606] text-[#0C1524] font-semibold shadow-md'
                              : 'bg-white/8 text-slate-200 hover:bg-white/16 border border-white/10'
                          }`}
                        >
                          {preset}m
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="relative pt-1 pb-4">
                <div className="h-1.5 w-full bg-white/14 rounded-full overflow-hidden mb-1">
                  <div
                    className="h-full bg-[#fec606] rounded-full transition-all duration-150"
                    style={{ width: `${depthPercent}%` }}
                  />
                </div>
                <input
                  id="borewell-depth-slider"
                  type="range"
                  min={50}
                  max={450}
                  step={10}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                  className="depth-slider w-full -mt-4 relative z-10"
                />
                <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-400 mt-1.5">
                  <span>50 m</span>
                  <span>150 m</span>
                  <span>250 m</span>
                  <span>350 m</span>
                  <span>450 m</span>
                </div>
              </div>

              <div key={tier.title.en} className="animate-panel-swap mt-6 pt-6 border-t border-white/10">
                <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#fec606] mb-2">
                  {UI_COPY.rigSection.includedTitle[lang]}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {tier.title[lang]}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {tier.summary[lang]}
                </p>

                <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <dt className="sm:col-span-4 text-slate-400">
                      {lang === 'en' ? 'Pumping' : 'Pompage'}
                    </dt>
                    <dd className="sm:col-span-8 text-slate-100">{tier.pumpOption[lang]}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <dt className="sm:col-span-4 text-slate-400">
                      {lang === 'en' ? 'Power supply' : 'Énergie'}
                    </dt>
                    <dd className="sm:col-span-8 text-slate-100">{tier.powerOption[lang]}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <dt className="sm:col-span-4 text-slate-400">
                      {lang === 'en' ? 'Storage' : 'Stockage'}
                    </dt>
                    <dd className="sm:col-span-8 text-slate-100">{tier.storageOption[lang]}</dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-1">
                    <dt className="sm:col-span-4 text-slate-400">
                      {lang === 'en' ? 'Equipment' : 'Matériel'}
                    </dt>
                    <dd className="sm:col-span-8 text-slate-100">{tier.assemblyNote[lang]}</dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="relative mt-7 pt-5 border-t border-white/10">
              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    'borewell',
                    lang === 'en'
                      ? `Target bore well depth: approximately ${depth} m (${tier.title.en}).`
                      : `Profondeur de forage souhaitée : environ ${depth} m (${tier.title.fr}).`
                  )
                }
                className="group btn-sheen btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#0C1524] bg-[#fec606] hover:bg-[#e0ae00] rounded-xl shadow-[0_10px_24px_-10px_rgba(254,198,6,0.7)] hover:-translate-y-0.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span className="relative z-10">{UI_COPY.rigSection.cta[lang]}</span>
                <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
