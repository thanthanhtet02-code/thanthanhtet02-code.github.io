export type ServiceId =
  | "consultation"
  | "personal-training"
  | "online-coaching"
  | "strength-foundations"
  | "partner-training"
  | "movement-lab";

export type Service = {
  id: ServiceId;
  name: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  shortDescription: string;
  fullDescription: string;
  audience: string[];
  features: string[];
  howItWorks: string[];
  format: string;
  duration: string;
  priceLabel: string;
  communication: string;
  ctaLabel: string;
  ctaHref: string;
  faqQuestion: string;
  faqAnswer: string;
};

export type TrainerProfile = {
  name: string;
  title: string;
  biography: string[];
  philosophy: string;
  specialisations: string[];
  qualifications: string[];
  yearsExperience: string;
  location: string;
  image: string;
};

export type ResultCategory =
  | "strength"
  | "confidence"
  | "consistency"
  | "technique"
  | "fitness";

export type Testimonial = {
  id: string;
  name: string;
  service: string;
  quote: string;
  startingChallenge: string;
  coachingExperience: string;
  result: string;
  resultCategory: ResultCategory;
  image?: string;
  date?: string;
  isPlaceholder: boolean;
};

export type FAQItem = {
  id: string;
  category: string;
  question: string;
  answer: string;
};

export type NavItem = {
  label: string;
  href: string;
};
