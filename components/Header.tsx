'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-sky-500 sticky top-0 z-50 shadow-lg">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="text-white font-bold text-xl md:text-2xl">
              <span className="text-blue-900">Tor</span>
              <span className="text-white">doya</span>
            </Link>
            <span className="ml-3 text-white text-xs md:text-sm opacity-90">
              Cursos de Ecografía
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-blue-100 transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/cursos" className="text-white hover:text-blue-100 transition-colors font-medium">
              Cursos
            </Link>
            <Link href="/nosotros" className="text-white hover:text-blue-100 transition-colors font-medium">
              Nosotros
            </Link>
            <Link href="/contacto" className="text-white hover:text-blue-100 transition-colors font-medium">
              Contacto
            </Link>
            <Link
              href="/inscripcion"
              className="bg-white text-sky-600 px-4 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors shadow-md"
            >
              Inscribirse
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="relative w-10 h-10 flex items-center justify-center text-white hover:text-blue-100 transition-colors"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="sr-only">Menú</span>
              {/* Animated hamburger -> X */}
              <span className="relative block w-6 h-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-full bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    isMobileMenuOpen ? 'translate-y-2 rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-1/2 -translate-y-1/2 h-0.5 w-full bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    isMobileMenuOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
                  }`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-0.5 w-full bg-current rounded-full transition-all duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] ${
                    isMobileMenuOpen ? '-translate-y-2 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Menu (smooth animated) */}
        <div
          className={`md:hidden grid overflow-hidden transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileMenuOpen
              ? 'grid-rows-[1fr] opacity-100 mt-4'
              : 'grid-rows-[0fr] opacity-0 mt-0'
          }`}
          aria-hidden={!isMobileMenuOpen}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="border-t border-sky-400/60 pt-4">
              <div className="flex flex-col space-y-1">
                {[
                  { href: '/', label: 'Inicio' },
                  { href: '/cursos', label: 'Cursos' },
                  { href: '/nosotros', label: 'Nosotros' },
                  { href: '/contacto', label: 'Contacto' },
                ].map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    style={{
                      transitionDelay: isMobileMenuOpen ? `${120 + i * 70}ms` : '0ms',
                    }}
                    className={`text-white hover:text-blue-100 hover:bg-white/10 rounded-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] font-medium text-lg px-3 py-3 ${
                      isMobileMenuOpen
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 -translate-x-3'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  href="/inscripcion"
                  onClick={closeMobileMenu}
                  style={{
                    transitionDelay: isMobileMenuOpen ? '440ms' : '0ms',
                  }}
                  className={`mt-3 bg-white text-sky-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-50 shadow-md text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isMobileMenuOpen
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-2 scale-95'
                  }`}
                >
                  Inscribirse
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
