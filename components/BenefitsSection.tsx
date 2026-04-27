import React from 'react';
import { TbTrendingUp, TbStethoscope, TbUsersGroup, TbArrowUpRight } from 'react-icons/tb';
import { BenefitSection as BenefitSectionType } from '@/types/content';

interface BenefitsSectionProps {
  benefitsSection: BenefitSectionType;
}

type IconComp = React.ComponentType<React.SVGProps<SVGSVGElement>>;
const ArrowIcon = TbArrowUpRight as IconComp;

interface BenefitMeta {
  Icon: IconComp;
  tag: string;
  metric: string;
  metricLabel: string;
}

const benefitMeta: Record<string, BenefitMeta> = {
  'mejora-tu-carrera': {
    Icon: TbTrendingUp,
    tag: 'Crecimiento profesional',
    metric: '3x',
    metricLabel: 'oportunidades laborales',
  },
  'domina-tecnologia': {
    Icon: TbStethoscope,
    tag: 'Tecnología avanzada',
    metric: '+12',
    metricLabel: 'equipos de última generación',
  },
  'red-contactos': {
    Icon: TbUsersGroup,
    tag: 'Comunidad médica',
    metric: '+500',
    metricLabel: 'profesionales conectados',
  },
};

const fallbackMeta: BenefitMeta = {
  Icon: TbTrendingUp,
  tag: 'Beneficio',
  metric: '+',
  metricLabel: '',
};

const BenefitsSection = ({ benefitsSection }: BenefitsSectionProps) => {
  return (
    <section className="relative py-16 md:py-24 lg:py-28 bg-blue-950 text-white overflow-hidden">
      {/* Background grid + glows */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(125,211,252,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.5) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at center, black 30%, transparent 75%)',
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 w-[500px] h-[500px] rounded-full bg-cyan-400/15 blur-3xl" />

      <div className="relative container mx-auto px-5 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-sky-400/10 border border-sky-300/30 text-sky-200 text-xs font-semibold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            Por qué Tordoya
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-5 leading-tight">
            {benefitsSection.title}
          </h2>
          <p className="text-base md:text-lg text-sky-100/70 leading-relaxed">
            {benefitsSection.subtitle}
          </p>
        </div>

        {/* Benefits pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 lg:gap-8 relative max-w-md sm:max-w-none mx-auto">
          {/* Connecting line on desktop */}
          <div
            className="hidden lg:block absolute top-24 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent"
            aria-hidden="true"
          />

          {benefitsSection.benefits.map((benefit, index) => {
            const meta = benefitMeta[benefit.id] ?? fallbackMeta;
            const { Icon } = meta;
            return (
              <article
                key={benefit.id}
                className={`group relative rounded-3xl p-6 sm:p-7 lg:p-9 bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/10 backdrop-blur-sm hover:border-sky-300/40 hover:from-sky-500/[0.12] hover:to-blue-700/[0.08] transition-all duration-500 hover:-translate-y-2 ${index === benefitsSection.benefits.length - 1 && benefitsSection.benefits.length % 2 === 1 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                {/* Glow on hover */}
                <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: 'radial-gradient(400px circle at 50% 0%, rgba(56,189,248,0.15), transparent 60%)' }} />

                {/* Step number */}
                <div className="relative flex items-start justify-between mb-6 md:mb-8">
                  <div className="relative">
                    <div className="absolute inset-0 bg-sky-400/40 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                      <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="font-mono text-xs sm:text-sm text-sky-300/60 tracking-widest">
                    0{index + 1} / 0{benefitsSection.benefits.length}
                  </span>
                </div>

                {/* Tag */}
                <span className="relative inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300/80 mb-3">
                  {meta.tag}
                </span>

                {/* Title */}
                <h3 className="relative text-xl sm:text-2xl lg:text-[1.7rem] font-bold leading-tight mb-3 md:mb-4 text-white">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="relative text-sm md:text-base text-sky-100/70 leading-relaxed mb-6 md:mb-8">
                  {benefit.description}
                </p>

                {/* Metric callout */}
                <div className="relative flex items-end gap-3 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-white/10">
                  <span className="text-4xl lg:text-5xl font-extrabold bg-gradient-to-br from-sky-300 to-cyan-200 bg-clip-text text-transparent leading-none">
                    {meta.metric}
                  </span>
                  <span className="text-[11px] sm:text-xs text-sky-200/60 leading-snug pb-1 flex-1 min-w-0">
                    {meta.metricLabel}
                  </span>
                </div>

                {/* CTA */}
                <a
                  href="#"
                  className="relative inline-flex items-center gap-2 text-sm font-semibold text-sky-200 group-hover:text-white transition-colors"
                >
                  <span>Descubre más</span>
                  <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-sky-400 group-hover:text-blue-950 flex items-center justify-center transition-all duration-300 group-hover:translate-x-1">
                    <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>

                {/* ECG decorative line */}
                <svg
                  className="pointer-events-none absolute bottom-3 md:bottom-4 left-6 right-6 md:left-8 md:right-8 h-5 md:h-6 text-sky-400/30 group-hover:text-sky-300/70 transition-colors duration-500"
                  viewBox="0 0 300 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M0 12 L80 12 L90 4 L100 20 L110 12 L150 12 L160 12 L170 2 L180 22 L190 12 L240 12 L250 8 L260 16 L270 12 L300 12" />
                </svg>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
