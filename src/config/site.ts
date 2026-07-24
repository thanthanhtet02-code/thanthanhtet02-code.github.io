import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Form & Focus Personal Training",
  shortName: "Form & Focus",
  description:
    "Personal training designed around your goals, experience, and lifestyle.",
  phone: "+65 8123 4470",
  email: "hello@formandfocus.sg",
  whatsapp: "https://wa.me/6581234470",
  instagram: "https://instagram.com/formandfocus.sg",
  location: "Singapore",
  serviceArea: "Tanjong Pagar, Singapore",
  consultationDuration: "30 minutes",
  bookingUrl: "/book",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    "https://thanthanhtet02-code.github.io",
};

export const features = {
  chatbotEnabled: false,
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Coaching", href: "/coaching" },
  { label: "About", href: "/about" },
  { label: "Results", href: "/results" },
  { label: "FAQ", href: "/faq" },
];

export const legalNavItems: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Cancellation Policy", href: "/terms" },
];
