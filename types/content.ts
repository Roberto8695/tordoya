// Content Types for Tordoya Website
// This file defines all data structures for CMS-ready content

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string; // 'abdominal' | 'obstetric' | 'cardiac' | 'vascular' | 'musculoskeletal'
  duration: string;
  level: string; // 'beginner' | 'intermediate' | 'advanced'
  price: number;
  image?: string;
  features: string[];
  isFeatured?: boolean;
}

export interface ServiceSpecialty {
  id: string;
  name: string;
  services: string[];
}

export interface ServicesSection {
  title: string;
  subtitle: string;
  specialties: ServiceSpecialty[];
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  text: string;
  image?: string;
  rating: number; // 1-5
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  hours: string;
}

export interface Hero {
  title: string;
  subtitle: string;
  ctaButton: {
    text: string;
    link: string;
  };
  backgroundImage?: string;
}

export interface FeatureSection {
  title: string;
  subtitle: string;
  features: Feature[];
}

export interface BenefitSection {
  title: string;
  subtitle: string;
  benefits: Benefit[];
}

export interface TestimonialSection {
  title: string;
  subtitle: string;
  testimonials: Testimonial[];
}

export interface PricePlan {
  id: string;
  name: string;
  price: number;
  duration: string; // 'month' | 'course'
  features: string[];
  featured?: boolean;
}

export interface PricingSection {
  title: string;
  subtitle: string;
  plans: PricePlan[];
}

export interface SiteInfo {
  name: string;
  description: string;
  keywords: string[];
  author: string;
}

export interface CMSContent {
  siteInfo: SiteInfo;
  hero: Hero;
  courses: Course[];
  servicesSection: ServicesSection;
  courseFeatures: FeatureSection;
  benefits: BenefitSection;
  testimonials: TestimonialSection;
  pricing: PricingSection;
  contact: ContactInfo;
}
