import React from 'react';
import { HiAcademicCap, HiSparkles } from 'react-icons/hi2';
import { FaUserMd, FaAward, FaLaptopMedical, FaHeadset } from 'react-icons/fa';
import { TbStethoscope, TbCertificate, TbDeviceLaptop, TbRefresh, TbHeadset, TbWaveSine } from 'react-icons/tb';
import { FeatureSection as FeatureSectionType } from '@/types/content';
import StatsCounter from './StatsCounter';

interface FeaturesSectionProps {
  featureSection: FeatureSectionType;
}

// Map feature ids to professional icons
type IconComp = React.ComponentType<React.SVGProps<SVGSVGElement>>;

const iconMap: Record<string, IconComp> = {
  'instructores-certificados': HiAcademicCap,
  'practica-hands-on': TbStethoscope,
  'certificados-internacionales': TbCertificate,
  'modalidad-flexible': TbDeviceLaptop,
  'actualizacion-continua': TbRefresh,
  'soporte-permanente': TbHeadset,
};

// Fallback icons by index for any unmapped feature
const fallbackIcons: IconComp[] = [
  FaUserMd,
  TbWaveSine,
  FaAward,
  FaLaptopMedical,
  HiSparkles,
  FaHeadset,
];

const FeaturesSection = ({ featureSection }: FeaturesSectionProps) => {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-b from-white via-sky-50/40 to-white overflow-hidden">
      {/* Subtle decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-blue-200/30 blur-3xl"></div>

      <div className="relative container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-5 rounded-full bg-sky-100 text-sky-700 text-xs font-semibold uppercase tracking-wider">
            <TbWaveSine />
            Excelencia académica
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-blue-950 mb-5 leading-tight">
            {featureSection.title}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            {featureSection.subtitle}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featureSection.features.map((feature, index) => {
            const Icon = iconMap[feature.id] ?? fallbackIcons[index % fallbackIcons.length];
            return (
              <article
                key={feature.id}
                className="group relative bg-white rounded-2xl p-7 lg:p-8 border border-slate-200/80 shadow-sm hover:shadow-2xl hover:shadow-sky-500/10 hover:-translate-y-1 hover:border-sky-300 transition-all duration-300 overflow-hidden"
              >
                {/* Top accent bar */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {/* Number badge */}
                <span className="absolute top-5 right-5 text-5xl font-extrabold text-slate-100 group-hover:text-sky-100 transition-colors leading-none select-none">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Icon */}
                <div className="relative mb-6 inline-flex">
                  <div className="absolute inset-0 bg-sky-400/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 text-white flex items-center justify-center shadow-lg shadow-sky-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Icon className="w-7 h-7" aria-hidden="true" />
                  </div>
                </div>

                {/* Text */}
                <h3 className="relative text-xl font-bold text-blue-950 mb-3 group-hover:text-sky-700 transition-colors">
                  {feature.title}
                </h3>
                <p className="relative text-slate-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom hairline */}
                <div className="relative mt-6 pt-5 border-t border-slate-100 flex items-center text-sm font-medium text-sky-600 opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                  Conoce más
                  <svg className="w-4 h-4 ml-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14" />
                    <path d="M13 5l7 7-7 7" />
                  </svg>
                </div>
              </article>
            );
          })}
        </div>

        {/* Trust strip with animated counters */}
        <StatsCounter
          stats={[
            { value: 500, prefix: '+', label: 'Profesionales formados' },
            { value: 15, prefix: '+', label: 'Años de experiencia' },
            { value: 98, suffix: '%', label: 'Tasa de satisfacción' },
            { raw: '24/7', label: 'Acceso a contenido' },
          ]}
        />
      </div>
    </section>
  );
};

export default FeaturesSection;
