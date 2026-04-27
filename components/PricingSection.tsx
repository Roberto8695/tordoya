'use client';

import React from 'react';
import Link from 'next/link';
import { PricingSection as PricingSectionType } from '@/types/content';

interface PricingSectionProps {
  pricingSection: PricingSectionType;
}

const PricingSection = ({ pricingSection }: PricingSectionProps) => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
            {pricingSection.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {pricingSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingSection.plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 ${
                plan.featured ? 'border-4 border-sky-500 transform scale-105' : ''
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-sky-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Más Popular
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  {plan.name}
                </h3>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-sky-600">
                    ${plan.price}
                  </span>
                  <span className="text-gray-600">
                    {plan.duration === 'month' ? '/mes' : ' por curso'}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 mr-3 mt-0.5 text-sky-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/inscripcion"
                  className={`w-full block text-center py-3 rounded-lg font-semibold transition-colors ${
                    plan.featured
                      ? 'bg-sky-600 text-white hover:bg-sky-700'
                      : 'bg-blue-900 text-white hover:bg-blue-800'
                  }`}
                >
                  {plan.featured ? '✨ Elegir Plan' : 'Seleccionar Plan'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
