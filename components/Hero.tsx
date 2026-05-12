import React from 'react';
import Link from 'next/link';
import { TbPlayerPlayFilled, TbCertificate, TbShieldCheck, TbActivityHeartbeat } from 'react-icons/tb';
import { Hero as HeroType } from '@/types/content';

interface HeroProps {
  hero: HeroType;
}

type IconComp = React.ComponentType<React.SVGProps<SVGSVGElement>>;
const PlayIcon = TbPlayerPlayFilled as IconComp;
const CertIcon = TbCertificate as IconComp;
const ShieldIcon = TbShieldCheck as IconComp;
const HeartIcon = TbActivityHeartbeat as IconComp;

const Hero = ({ hero }: HeroProps) => {
  return (
    <section className="relative min-h-[100svh] flex items-center overflow-hidden bg-slate-950 text-white">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900" />

      {/* Subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(125,211,252,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.6) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse at 60% 40%, black 30%, transparent 75%)',
        }}
      />

      {/* Color glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-sky-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-cyan-400/15 blur-3xl" />

      <div className="relative w-full container mx-auto px-5 sm:px-6 pt-24 pb-20 md:pt-28 md:pb-28 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 mb-6 rounded-full bg-sky-400/10 border border-sky-300/30 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-100">
                Inscripciones abiertas 2026
              </span>
            </div>

            {/* Title */}
            <h1 className="text-[2.25rem] sm:text-5xl lg:text-[3.75rem] xl:text-[4rem] font-extrabold leading-[1.05] tracking-tight mb-5 md:mb-6">
              <span className="block text-white">{hero.title.split(' ').slice(0, 2).join(' ')}</span>
              <span className="block bg-gradient-to-r from-sky-300 via-cyan-200 to-sky-400 bg-clip-text text-transparent">
                {hero.title.split(' ').slice(2).join(' ')}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-sky-100/80 leading-relaxed mb-8 md:mb-9 max-w-2xl mx-auto lg:mx-0">
              {hero.subtitle}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start mb-8 md:mb-10">
              <Link
                href={hero.ctaButton.link}
                className="group inline-flex items-center justify-center gap-2 bg-sky-400 text-slate-950 px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm sm:text-base hover:bg-sky-300 transition-all duration-300 shadow-2xl shadow-sky-500/40 hover:shadow-sky-400/60 hover:-translate-y-0.5"
              >
                {hero.ctaButton.text}
                <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="M13 5l7 7-7 7" />
                </svg>
              </Link>

              <Link
                href="/nosotros"
                className="group inline-flex items-center justify-center gap-3 px-6 sm:px-7 py-3 sm:py-4 rounded-full font-semibold text-sm sm:text-base text-white bg-white/5 border border-white/15 hover:bg-white/10 hover:border-white/30 backdrop-blur-sm transition-all duration-300"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 group-hover:bg-sky-400 group-hover:text-slate-950 flex items-center justify-center transition-colors">
                  <PlayIcon className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                </span>
                Ver demo del servicio
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 sm:gap-x-6 gap-y-3 text-xs sm:text-sm text-sky-200/70">
              <div className="flex items-center gap-2">
                <CertIcon className="w-5 h-5 text-sky-300" aria-hidden="true" />
                <span>Certificación internacional</span>
              </div>
              <span className="hidden md:inline w-1 h-1 rounded-full bg-sky-400/40" />
              <div className="flex items-center gap-2">
                <ShieldIcon className="w-5 h-5 text-sky-300" aria-hidden="true" />
                <span>Aval médico</span>
              </div>
              <span className="hidden md:inline w-1 h-1 rounded-full bg-sky-400/40" />
              <div className="flex items-center gap-2">
                <HeartIcon className="w-5 h-5 text-sky-300" aria-hidden="true" />
                <span>Práctica clínica real</span>
              </div>
            </div>
          </div>

          {/* Right Visual: Ultrasound monitor mockup */}
          <div className="lg:col-span-5 relative flex justify-center px-2 sm:px-0">
            <div className="relative w-full max-w-sm sm:max-w-md animate-hero-float-slow">
              {/* Decorative blocks (hidden on small) */}
              <div className="hidden sm:block absolute -top-6 -left-6 w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-sky-400/20 backdrop-blur-sm border border-sky-300/30" />
              <div className="hidden sm:block absolute -bottom-6 -right-6 w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-blue-500/20 backdrop-blur-sm border border-blue-300/20" />

              {/* Monitor frame */}
              <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 to-blue-950 border border-sky-300/20 shadow-2xl shadow-sky-900/50 p-5 backdrop-blur-md">
                {/* Top bar */}
                <div className="flex items-center justify-between mb-3 text-[10px] font-mono text-sky-300/70 uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-hero-blink" />
                    <span>Live · ECO 2D</span>
                  </div>
                  <span>FRQ 7.5MHz · DEPTH 12cm</span>
                </div>

                {/* Screen */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-black border border-sky-300/10">
                  {/* Ultrasound fan beam */}
                  <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
                    <defs>
                      <radialGradient id="usfan" cx="50%" cy="0%" r="100%">
                        <stop offset="0%" stopColor="#0c4a6e" stopOpacity="0.8" />
                        <stop offset="40%" stopColor="#075985" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                      </radialGradient>
                      <radialGradient id="usblob" cx="50%" cy="55%" r="35%">
                        <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.7" />
                        <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#000" stopOpacity="0" />
                      </radialGradient>
                      <pattern id="usnoise" x="0" y="0" width="3" height="3" patternUnits="userSpaceOnUse">
                        <rect width="3" height="3" fill="#082f49" />
                        <circle cx="1" cy="1" r="0.4" fill="#7dd3fc" opacity="0.3" />
                      </pattern>
                    </defs>

                    {/* Fan-shaped scan area */}
                    <path d="M200 0 L60 300 L340 300 Z" fill="url(#usfan)" />
                    <path d="M200 0 L60 300 L340 300 Z" fill="url(#usnoise)" opacity="0.35" />
                    <ellipse cx="200" cy="170" rx="90" ry="65" fill="url(#usblob)" />

                    {/* Internal "anatomy" curves */}
                    <path
                      d="M120 200 Q170 130 200 160 T280 200"
                      fill="none"
                      stroke="#7dd3fc"
                      strokeWidth="1.5"
                      strokeOpacity="0.6"
                    />
                    <path
                      d="M140 230 Q200 190 260 230"
                      fill="none"
                      stroke="#bae6fd"
                      strokeWidth="1"
                      strokeOpacity="0.4"
                    />

                    {/* Crosshair */}
                    <g stroke="#fbbf24" strokeWidth="1" opacity="0.7">
                      <line x1="195" y1="155" x2="205" y2="165" />
                      <line x1="205" y1="155" x2="195" y2="165" />
                    </g>

                    {/* Range markers */}
                    <g fill="#7dd3fc" fontSize="8" fontFamily="monospace" opacity="0.5">
                      <text x="345" y="80">4cm</text>
                      <text x="345" y="160">8cm</text>
                      <text x="345" y="240">12cm</text>
                    </g>
                  </svg>

                  {/* Animated scanning beam */}
                  <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-sky-300/30 via-sky-400/10 to-transparent animate-hero-scan pointer-events-none" />

                  {/* Sweep arc overlay */}
                  <div className="pointer-events-none absolute inset-0 flex items-start justify-center">
                    <div className="w-[140%] h-[140%] -mt-[10%] origin-top animate-hero-sweep opacity-30" style={{ background: 'conic-gradient(from -10deg at 50% 0%, transparent 0deg, transparent 340deg, rgba(125,211,252,0.5) 355deg, rgba(125,211,252,0.9) 360deg)' }} />
                  </div>

                  {/* Bottom info chip */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                    <div className="px-2.5 py-1 rounded bg-black/50 backdrop-blur-sm border border-sky-300/20 font-mono text-[9px] text-sky-200">
                      ABDOMEN · LIVER
                    </div>
                    {/* ECG line */}
                    <svg viewBox="0 0 120 24" className="w-28 h-5 text-emerald-400">
                      <path
                        d="M0 12 L30 12 L36 4 L42 20 L48 12 L70 12 L76 8 L82 16 L88 12 L120 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="animate-hero-dash"
                      />
                    </svg>
                  </div>
                </div>

                {/* Bottom controls */}
                <div className="flex items-center justify-between mt-3 text-[10px] font-mono text-sky-300/60">
                  <div className="flex gap-3">
                    <span>GAIN 78</span>
                    <span>TGC AUTO</span>
                    <span>DR 60</span>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400/50" />
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400/30" />
                  </div>
                </div>
              </div>

              {/* Floating credential card */}
              <div className="absolute -left-2 lg:-left-8 top-10 hidden lg:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 text-slate-900 shadow-xl shadow-sky-900/30 backdrop-blur-md animate-hero-float">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white">
                  <CertIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Certificado</div>
                  <div className="text-sm font-bold">Internacional</div>
                </div>
              </div>

              {/* Floating BPM card */}
              <div className="absolute -right-2 lg:-right-4 -bottom-2 hidden lg:flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/95 text-slate-900 shadow-xl shadow-sky-900/30 backdrop-blur-md animate-hero-float-slow">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
                  <HeartIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 font-medium">Práctica</div>
                  <div className="text-sm font-bold">Hands-on</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-16 md:h-24 bg-gradient-to-b from-transparent to-white pointer-events-none" />
    </section>
  );
};

export default Hero;
