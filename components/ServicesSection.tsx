'use client';

import React, { useState } from 'react';
import { TbStethoscope, TbChevronDown, TbListCheck, TbCalendar, TbActivity, TbHeart, TbEye, TbBrain, TbCookie, TbGenderFemale, TbUser, TbHexagon, TbCash, TbExclamationMark, TbQuestionMark } from 'react-icons/tb';
import { ServicesSection as ServicesSectionType } from '@/types/content';

interface ServicesSectionProps {
  servicesSection: ServicesSectionType;
}

// Iconos médicos específicos por especialidad
const getMedicalIcon = (specialtyId: string, specialtyName: string) => {
  switch (specialtyId) {
    case 'abdominal':
      return TbCookie; // Icono de órganos internos/abdomen
    case 'ginecologica':
      return TbGenderFemale; // Icono femenino para ginecología
    case 'obstetrica':
      return TbHeart; // Corazón para maternidad/bebé
    case 'urologica':
      return TbHexagon; // Sistema urinario
    case 'partes-blandas':
      return TbEye; // Tiroides/técemientos superficiales
    case 'doppler':
      return TbActivity; // Flujo sanguíneo/actividad
    case 'musculoesqueletica':
      return TbHexagon; // Articulaciones/huesos
    case 'emergencias':
      return TbExclamationMark; // Alerta/emergencia
    case 'otros':
      return TbQuestionMark; // Otros servicios
    default:
      return TbStethoscope;
  }
};

const ServicesSection = ({ servicesSection }: ServicesSectionProps) => {
  const [openId, setOpenId] = useState<string | null>(servicesSection.specialties[0]?.id ?? null);

  return (
    <section
      id="servicios"
      className="relative py-20 md:py-28 bg-white "
    >
      {/* Grid overlay sutil */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(1,21,90,0.4) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(1,21,90,0.4) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      {/* Blobs decorativos con glow suave */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#00B7FA]/8 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#155BB3]/6 blur-3xl" />

      <div className="relative container mx-auto px-6">
        {/* Header con mejor jerarquía */}
        <div className="text-center mb-14 md:mb-16 max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-[#00B7FA]/10 text-[#00B7FA] text-xs font-bold uppercase tracking-[0.14em]">
            <TbStethoscope className="w-4 h-4" />
            Servicios de ultrasonido
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-[#01155A] mt-6 mb-4 leading-[1.15]">
            {servicesSection.title}
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
            {servicesSection.subtitle}
          </p>
        </div>

        {/* Grid de tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {servicesSection.specialties.map((specialty, index) => {
            const isOpen = openId === specialty.id;
            const IconComponent = getMedicalIcon(specialty.id, specialty.name);

            return (
              <article
                key={specialty.id}
                className={`group relative rounded-[24px] border transition-all duration-300 ease-out overflow-hidden
                  bg-gradient-to-br from-white/[0.08] to-white/[0.02]
                  backdrop-blur-sm
                  ${isOpen
                    ? 'ring-2 ring-[#00B7FA]/25 border-[#00B7FA]/40 shadow-xl shadow-[#00B7FA]/12 scale-[1.02]'
                    : 'border-[#01155A]/12 shadow-sm hover:shadow-2xl hover:shadow-[#00B7FA]/10 hover:border-[#00B7FA]/25 hover:-translate-y-0.5'
                  }`}
              >
                {/* Top accent bar */}
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#00B7FA] via-[#155BB3] to-[#01155A]
                  transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`} />

                <div className="p-6 md:p-7">
                  {/* Header de la card con icono */}
                  <div className="flex items-start gap-4 mb-5">
                    {/* Icono médico con glow potencial */}
                    <div className={`relative shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#00B7FA]/15 to-[#155BB3]/10
                      flex items-center justify-center
                      transition-all duration-300 ${isOpen ? 'scale-110' : 'group-hover:scale-105'}`}>
                      {/* Glow blur-xl en hover */}
                      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00B7FA] to-[#155BB3] blur-xl
                        opacity-0 group-hover:opacity-40 transition-opacity duration-300" />
                      <IconComponent className="relative w-6 h-6 text-[#00B7FA] z-10" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#00B7FA]/90 mb-1.5">
                        <TbListCheck className="w-3.5 h-3.5" />
                        Especialidad
                      </span>
                      <h3 className="text-xl font-bold text-[#01155A] leading-tight">
                        {specialty.name}
                      </h3>
                    </div>

                    {/* Número de fondo */}
                    <span className={`text-4xl font-extrabold leading-none select-none transition-colors duration-300
                      ${isOpen ? 'text-[#00B7FA]/20' : 'text-[#01155A]/5 group-hover:text-[#00B7FA]/15'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Contador de servicios */}
                  <p className="text-sm text-slate-600 mb-5 font-medium">
                    {specialty.services.length} servicio{specialty.services.length !== 1 ? 's' : ''} disponible{specialty.services.length !== 1 ? 's' : ''}
                  </p>

                  {/* Botón toggle */}
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : specialty.id)}
                    className="relative inline-flex w-full items-center justify-center gap-2.5
                      px-5 py-3.5 rounded-xl
                      bg-gradient-to-r from-[#155BB3] to-[#00B7FA]
                      text-white font-semibold text-sm
                      shadow-md shadow-[#155BB3]/20
                      hover:from-[#00B7FA] hover:to-[#155BB3]
                      hover:shadow-lg hover:shadow-[#00B7FA]/25
                      transition-all duration-300"
                    aria-expanded={isOpen}
                    aria-controls={`services-${specialty.id}`}
                  >
                    {isOpen ? 'Ocultar servicios' : 'Ver servicios'}
                    <TbChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ease-out ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {/* Lista de servicios con animación */}
                  <div
                    id={`services-${specialty.id}`}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 mt-5 max-h-[500px]' : 'grid-rows-[0fr] opacity-0 mt-0 max-h-0'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <ul className="space-y-2.5 pt-4 border-t border-[#01155A]/12">
                        {specialty.services.map((service, serviceIndex) => (
                          <li
                            key={`${specialty.id}-${serviceIndex}`}
                            className="group/service flex items-center gap-3 text-sm leading-relaxed"
                          >
                            {/* Bullet point */}
                            <span className="relative shrink-0 w-2 h-2 rounded-full bg-[#00B7FA] mt-0.5">
                              <span className="absolute inset-0 rounded-full bg-[#00B7FA] animate-ping opacity-40" />
                            </span>

                            {/* Texto del servicio */}
                            <span className="flex-1 text-slate-700 font-medium">
                              {service}
                            </span>

                            {/* Botón Agendar en hover */}
                            <button
                              type="button"
                              className="opacity-0 group-hover/service:opacity-100 inline-flex items-center gap-1.5
                                px-3.5 py-1.5 rounded-lg
                                bg-[#00B7FA]/10 text-[#00B7FA] text-xs font-bold uppercase tracking-wide
                                hover:bg-[#00B7FA] hover:text-white
                                transition-all duration-200 ease-out
                                whitespace-nowrap shrink-0"
                            >
                              <TbCalendar className="w-3.5 h-3.5" />
                              Agendar
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;