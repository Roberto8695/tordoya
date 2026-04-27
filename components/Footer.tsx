import React from 'react';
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
  { href: '/cursos', label: 'Cursos Disponibles' },
  { href: '/nosotros', label: 'Acerca de Nosotros' },
  { href: '/instructores', label: 'Instructores' },
  { href: '/blog', label: 'Blog' },
  { href: '/preguntas-frecuentes', label: 'Preguntas Frecuentes' },
];

const courseCategories = [
  { href: '/cursos?categoria=abdominal', label: 'Ecografía Abdominal' },
  { href: '/cursos?categoria=obstetrica', label: 'Ecografía Obstétrica' },
  { href: '/cursos?categoria=cardiaca', label: 'Ecocardiografía' },
  { href: '/cursos?categoria=vascular', label: 'Ecografía Vascular' },
  { href: '/cursos?categoria=musculoesqueletica', label: 'Musculoesquelética' },
];

const socials = [
  { href: '#', label: 'Facebook', Icon: FbIcon },
  { href: '#', label: 'Instagram', Icon: IgIcon },
  { href: '#', label: 'LinkedIn', Icon: LiIcon },
  { href: '#', label: 'YouTube', Icon: YtIcon },
];

const Footer = () => {
  return (
    <footer className="relative bg-slate-950 text-slate-300 mt-auto overflow-hidden">
      {/* Background gradient + grid */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-blue-950 to-slate-950" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(125,211,252,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.6) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse at top, black 30%, transparent 75%)',
        }}
      />
      <div className="pointer-events-none absolute -top-40 left-1/3 w-[500px] h-[500px] rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative">
        {/* Newsletter / CTA top band */}
        <div className="container mx-auto px-5 sm:px-6 pt-14 md:pt-20 pb-10">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-sky-500/10 via-blue-600/10 to-cyan-400/5 backdrop-blur-sm p-6 sm:p-8 md:p-10">
            <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-sky-500/20 blur-3xl pointer-events-none" />
            <div className="relative grid md:grid-cols-2 gap-6 md:gap-10 items-center">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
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
              <Link href="/" className="inline-flex items-center gap-2 mb-5">
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/30">
                  <WaveIcon className="w-5 h-5 text-white" aria-hidden="true" />
                </span>
                <span className="text-2xl font-extrabold text-white tracking-tight">
                  Tordoya
                </span>
              </Link>
              <p className="text-sm text-sky-100/70 leading-relaxed mb-6 max-w-sm">
                Formación especializada en ecografía médica. Cursos online y presenciales para profesionales de la salud comprometidos con la excelencia clínica.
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
                Categorías
              </h4>
              <ul className="space-y-3">
                {courseCategories.map((link) => (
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
              © {new Date().getFullYear()} Tordoya · Cursos de Ecografía. Todos los derechos reservados.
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
