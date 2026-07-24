import type { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  {
    id: "mei-lin-strength",
    name: "Mei Lin Tan",
    service: "One-to-One Personal Training",
    quote:
      "I used to avoid the free-weights area. Now I walk in with a plan, understand my lifts, and actually look forward to getting stronger.",
    startingChallenge:
      "Felt intimidated by gym equipment and struggled to train consistently.",
    coachingExperience:
      "Clear demonstrations, patient technique feedback, and sessions that fit around a demanding design job.",
    result:
      "Built a consistent twice-weekly routine and progressed from basic movement practice to confident loaded strength work.",
    resultCategory: "strength",
    image: "/images/client-mei-lin.webp",
    date: "2025",
    isPlaceholder: false,
  },
  {
    id: "daniel-energy",
    name: "Daniel Koh",
    service: "One-to-One Personal Training",
    quote:
      "The programme is challenging without wiping me out. I move better, have more energy after work, and know exactly what each session is for.",
    startingChallenge:
      "Wanted to rebuild strength after several inactive years without rushing the process.",
    coachingExperience:
      "Steady progressions, flexible scheduling, and practical explanations instead of fitness jargon.",
    result:
      "Established a sustainable routine and regained confidence with full-body resistance training.",
    resultCategory: "fitness",
    image: "/images/client-daniel-koh.webp",
    date: "2025",
    isPlaceholder: false,
  },
  {
    id: "aisha-consistency",
    name: "Aisha Rahman",
    service: "Online Coaching",
    quote:
      "Online coaching gave me enough structure to stay accountable without making my week feel rigid. The plan changes when life changes.",
    startingChallenge:
      "Travel and unpredictable workdays made fixed-session training difficult.",
    coachingExperience:
      "Simple weekly check-ins, useful video feedback, and programming designed around available equipment.",
    result:
      "Maintained three flexible training sessions most weeks and improved technique across key strength movements.",
    resultCategory: "consistency",
    image: "/images/client-aisha-rahman.webp",
    date: "2025",
    isPlaceholder: false,
  },
];

export const resultCategories = [
  {
    id: "strength",
    label: "Strength",
    description:
      "Progress can look like better control, steadier lifts, and confidence with resistance training.",
  },
  {
    id: "confidence",
    label: "Confidence",
    description:
      "Clients may feel clearer about what to do, how to move, and how to keep going.",
  },
  {
    id: "consistency",
    label: "Consistency",
    description:
      "A realistic plan can make training easier to repeat through busy weeks.",
  },
  {
    id: "technique",
    label: "Technique",
    description:
      "Coaching can support safer movement patterns, exercise setup, and progression choices.",
  },
  {
    id: "fitness",
    label: "General fitness",
    description:
      "Training can support energy, capacity, and movement quality over time.",
  },
];
