import React from 'react';
import { cmsContent } from '@/lib/config';
import Hero from '@/components/Hero';
import FeaturesSection from '@/components/FeaturesSection';
import CourseList from '@/components/CourseList';
import BenefitsSection from '@/components/BenefitsSection';
import PricingSection from '@/components/PricingSection';
import TestimonialsSection from '@/components/TestimonialsSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <Hero hero={cmsContent.hero} />

      {/* Featured Courses Section */}
      <CourseList
        courses={cmsContent.courses.filter(course => course.isFeatured)}
      />

      {/* Features Section */}
      <FeaturesSection featureSection={cmsContent.courseFeatures} />

      {/* Benefits Section */}
      <BenefitsSection benefitsSection={cmsContent.benefits} />

      {/* Testimonials Section */}
      <TestimonialsSection testimonialsSection={cmsContent.testimonials} />

      {/* Pricing Section */}
      <PricingSection pricingSection={cmsContent.pricing} />
    </div>
  );
}
