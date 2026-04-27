'use client';

import React, { useState } from 'react';
import { TbSend, TbCheck } from 'react-icons/tb';

type IconComp = React.ComponentType<React.SVGProps<SVGSVGElement>>;
const SendIcon = TbSend as IconComp;
const CheckIcon = TbCheck as IconComp;

const NewsletterForm = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    // TODO: integrate with email service
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3500);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 w-full"
    >
      <label className="sr-only" htmlFor="footer-email">
        Correo electrónico
      </label>
      <input
        id="footer-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="tu@correo.com"
        className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/15 text-white placeholder:text-sky-200/40 focus:outline-none focus:border-sky-300/60 focus:bg-white/10 backdrop-blur-sm transition"
      />
      <button
        type="submit"
        disabled={submitted}
        className="inline-flex items-center justify-center gap-2 bg-sky-400 text-slate-950 px-6 py-3.5 rounded-full font-bold text-sm hover:bg-sky-300 transition-all shadow-lg shadow-sky-500/30 hover:-translate-y-0.5 disabled:bg-emerald-400 disabled:hover:translate-y-0"
      >
        {submitted ? (
          <>
            ¡Suscrito!
            <CheckIcon className="w-4 h-4" aria-hidden="true" />
          </>
        ) : (
          <>
            Suscribirme
            <SendIcon className="w-4 h-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
};

export default NewsletterForm;
