import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  TbBrandFacebook,
  TbBrandInstagram,
  TbBrandLinkedin,
  TbBrandYoutube,
  TbPhone,
  TbMail,
  TbMapPin,
  TbClock,
  TbArrowUpRight,
  TbWaveSine,
} from 'react-icons/tb';
import NewsletterForm from './NewsletterForm';

type IconComp = React.ComponentType<React.SVGProps<SVGSVGElement>>;
const FbIcon = TbBrandFacebook as IconComp;
const IgIcon = TbBrandInstagram as IconComp;
const LiIcon = TbBrandLinkedin as IconComp;
const YtIcon = TbBrandYoutube as IconComp;
const PhoneIcon = TbPhone as IconComp;
const MailIcon = TbMail as IconComp;
const MapIcon = TbMapPin as IconComp;
const ClockIcon = TbClock as IconComp;
const ArrowIcon = TbArrowUpRight as IconComp;
const WaveIcon = TbWaveSine as IconComp;

const quickLinks = [
  { href: '/#servicios', label: 'Servicios Disponibles' },
  { href: '/nosotros', label: 'Acerca de Nosotros' },
  { href: '/instructores', label: 'Instructores' },
  { href: '/blog', label: 'Blog' },
  { href: '/preguntas-frecuentes', label: 'Preguntas Frecuentes' },
];

const serviceSpecialties = [
  { href: '/#servicios', label: 'Abdominal' },
  { href: '/#servicios', label: 'Ginecológica' },
  { href: '/#servicios', label: 'Obstétrica' },
  { href: '/#servicios', label: 'Doppler' },
  { href: '/#servicios', label: 'Musculoesquelética' },
];

const socials = [
  { href: '#', label: 'Facebook', Icon: FbIcon },
  { href: '#', label: 'Instagram', Icon: IgIcon },
  { href: '#', label: 'LinkedIn', Icon: LiIcon },
  { href: '#', label: 'YouTube', Icon: YtIcon },
];

const Footer = () => {
  return (
    <footer className="relative bg-[#01155A] text-slate-300 mt-auto overflow-hidden">
      {/* Background gradient + grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#01155A] via-[#01206E] to-[#01155A]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,183,250,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(0,183,250,0.45) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at top, black 30%, transparent 75%)',
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/3 w-[500px] h-[500px] rounded-full bg-[#00B7FA]/15 blur-3xl" />

      <div className="relative">
        {/* Newsletter / CTA top band */}
        <div className="container mx-auto px-5 sm:px-6 pt-14 md:pt-20 pb-10">
          <div className="relative rounded-3xl overflow-hidden border border-[#00B7FA]/25 bg-gradient-to-br from-[#00B7FA]/12 via-[#155BB3]/15 to-[#01155A]/20 backdrop-blur-sm p-6 sm:p-8 md:p-10">
            <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-[#00B7FA]/25 blur-3xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 gap-6 md:gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9CE9FF] mb-3">
                  <WaveIcon className="w-4 h-4" aria-hidden="true" />
                  Newsletter médico
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-2">
                  Recibe las últimas técnicas en ecografía
                </h3>
                <p className="text-sm md:text-base text-sky-100/70">
                  Casos clínicos, webinars y actualizaciones académicas directo a tu correo. Sin spam.
                </p>
              </div>

              <NewsletterForm />
            </div>
          </div>
        </div>

        {/* Main footer grid */}
        <div className="container mx-auto px-5 sm:px-6 py-10 md:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            {/* About */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center mb-5" aria-label="Tordoya">
                <span className="inline-flex rounded-xl bg-white px-3 py-2 shadow-lg shadow-[#01155A]/35">
                  <Image
                    src="/images/logo_tordoya.webp"
                    alt="Tordoya diagnóstico por ultrasonido"
                    width={210}
                    height={70}
                    className="h-10 w-auto"
                  />
                </span>
              </Link>
              <p className="text-sm text-sky-100/70 leading-relaxed mb-6 max-w-sm">
                Servicios especializados en ecografía médica para profesionales de la salud y pacientes comprometidos con la excelencia clínica.
              </p>

              {/* Socials */}
              <div className="flex items-center gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-sky-200 hover:text-white hover:bg-sky-400/20 hover:border-sky-300/40 flex items-center justify-center transition-all hover:-translate-y-0.5"
                  >
                    <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-6 h-px bg-sky-400/60" />
                Explorar
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center text-sm text-sky-100/70 hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-sky-300 transition-all duration-300 mr-0 group-hover:mr-2" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="lg:col-span-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-6 h-px bg-sky-400/60" />
                Especialidades
              </h4>
              <ul className="space-y-3">
                {serviceSpecialties.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center text-sm text-sky-100/70 hover:text-white transition-colors"
                    >
                      <span className="w-0 group-hover:w-3 h-px bg-sky-300 transition-all duration-300 mr-0 group-hover:mr-2" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5 flex items-center gap-2">
                <span className="w-6 h-px bg-sky-400/60" />
                Contacto
              </h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sky-300 shrink-0">
                    <PhoneIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <a href="tel:+59176543210" className="text-sky-100/80 hover:text-white transition-colors leading-relaxed pt-1.5">
                    +591 76543210
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sky-300 shrink-0">
                    <MailIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <a href="mailto:info@tordoya.com" className="text-sky-100/80 hover:text-white transition-colors leading-relaxed pt-1.5 break-all">
                    info@tordoya.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sky-300 shrink-0">
                    <MapIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sky-100/80 leading-relaxed pt-1">
                    Av. Principal 123, Cochabamba, Bolivia
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-sky-300 shrink-0">
                    <ClockIcon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sky-100/80 leading-relaxed pt-1.5">
                    Lun – Vie: 8:00 – 18:00
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-5 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-sky-100/50">
            <p className="flex items-center gap-2 text-center md:text-left">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              © {new Date().getFullYear()} Tordoya · Servicios de Ecografía. Todos los derechos reservados.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <Link href="/terminos" className="hover:text-white transition-colors inline-flex items-center gap-1">
                Términos <ArrowIcon className="w-3 h-3" aria-hidden="true" />
              </Link>
              <Link href="/privacidad" className="hover:text-white transition-colors inline-flex items-center gap-1">
                Privacidad <ArrowIcon className="w-3 h-3" aria-hidden="true" />
              </Link>
              <Link href="/cookies" className="hover:text-white transition-colors inline-flex items-center gap-1">
                Cookies <ArrowIcon className="w-3 h-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
