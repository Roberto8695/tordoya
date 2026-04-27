import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-sky-900 text-white flex items-center justify-center px-6 py-16">
      {/* Decorative ultrasound waves */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full border border-sky-400/30 animate-[ping_6s_ease-in-out_infinite]"></div>
        <div className="absolute -top-20 -left-20 w-[400px] h-[400px] rounded-full border border-sky-300/30 animate-[ping_5s_ease-in-out_infinite]"></div>
        <div className="absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full border border-cyan-400/20 animate-[ping_7s_ease-in-out_infinite]"></div>
        <div className="absolute -bottom-20 -right-20 w-[450px] h-[450px] rounded-full border border-cyan-300/20 animate-[ping_6s_ease-in-out_infinite]"></div>
      </div>

      {/* Grid overlay simulating ultrasound monitor */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(125,211,252,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.6) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      ></div>

      {/* Sweeping radar arc */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full overflow-hidden opacity-30">
        <div
          className="absolute inset-0 origin-center animate-[spin_8s_linear_infinite]"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(56,189,248,0.5) 340deg, rgba(56,189,248,0.9) 360deg)',
          }}
        ></div>
      </div>

      {/* Content card */}
      <div className="relative z-10 w-full max-w-3xl">
        <div className="backdrop-blur-md bg-white/5 border border-sky-400/20 rounded-3xl shadow-2xl p-8 md:p-12 text-center">
          {/* Top status bar */}
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-sky-300/80 mb-8">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-400 animate-pulse"></span>
              <span>Señal perdida</span>
            </div>
            <div className="font-mono">FRQ 7.5 MHz · GAIN 78</div>
          </div>

          {/* 404 with ultrasound transducer */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-6">
            <span className="text-7xl md:text-9xl font-extrabold text-sky-300 drop-shadow-[0_0_25px_rgba(56,189,248,0.5)]">
              4
            </span>

            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-sky-400/20 to-cyan-400/10 border border-sky-300/40 flex items-center justify-center">
                {/* Transducer / probe icon */}
                <svg
                  className="w-12 h-12 md:w-16 md:h-16 text-sky-200"
                  viewBox="0 0 64 64"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="22" y="6" width="20" height="26" rx="6" />
                  <path d="M22 30 L16 50 L48 50 L42 30" />
                  <path d="M14 54 Q32 60 50 54" />
                  <path d="M10 58 Q32 66 54 58" opacity="0.6" />
                </svg>
              </div>
              <span className="absolute inset-0 rounded-full border-2 border-sky-300/40 animate-ping"></span>
            </div>

            <span className="text-7xl md:text-9xl font-extrabold text-sky-300 drop-shadow-[0_0_25px_rgba(56,189,248,0.5)]">
              4
            </span>
          </div>

          {/* Heartbeat / waveform line */}
          <div className="flex justify-center mb-8">
            <svg
              viewBox="0 0 400 60"
              className="w-full max-w-md text-cyan-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M0 30 L60 30 L75 30 L85 10 L95 50 L110 20 L120 30 L180 30 L195 30 L205 5 L215 55 L230 25 L240 30 L320 30 L335 30 L345 15 L355 45 L370 30 L400 30">
                <animate
                  attributeName="stroke-dasharray"
                  values="0,800;800,0"
                  dur="2.5s"
                  repeatCount="indefinite"
                />
              </path>
            </svg>
          </div>

          {/* Message */}
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
            No se detecta imagen en este plano
          </h2>
          <p className="text-base md:text-lg text-sky-100/80 max-w-xl mx-auto mb-2">
            La página que buscas no aparece en pantalla. Es posible que haya
            sido movida o que la URL no sea correcta.
          </p>
          <p className="text-sm text-sky-200/60 mb-10">
            Reposiciona el transductor y vuelve al área de exploración.
          </p>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-sky-400 text-slate-950 px-8 py-3 rounded-full font-semibold hover:bg-sky-300 transition-all shadow-lg shadow-sky-500/30 hover:-translate-y-0.5"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12l9-9 9 9" />
                <path d="M5 10v10h14V10" />
              </svg>
              Volver al inicio
            </Link>
            <Link
              href="/#cursos"
              className="inline-flex items-center justify-center gap-2 bg-white/10 border border-sky-300/40 text-sky-100 px-8 py-3 rounded-full font-semibold hover:bg-white/20 transition-all backdrop-blur-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
              Ver cursos de ecografía
            </Link>
          </div>

          {/* Footer info */}
          <div className="pt-6 border-t border-sky-400/10 text-xs font-mono text-sky-200/50 flex flex-wrap items-center justify-between gap-2">
            <span>ERR_CODE: 404 · IMG_NOT_FOUND</span>
            <span>Tordoya · Cursos de Ecografía</span>
          </div>
        </div>
      </div>
    </div>
  );
}
