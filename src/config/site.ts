/**
 * Central site configuration for Chinova Psychiatry & Wellness.
 * [PLACEHOLDER] markers indicate contact/practice details to be confirmed before launch.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Chinova Psychiatry & Wellness",
  shortName: "Chinova",
  tagline: "Healing Minds · Restoring Balance · Empowering Lives",
  pillars: ["Compassionate", "Personalized", "Excellence"] as const,
  description:
    "A confidential sanctuary for thoughtful psychiatric care and holistic mental well-being. Compassionate, personalized, and grounded in clinical excellence.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // [PLACEHOLDER] Replace with verified practice phone, WhatsApp, fax, email, and address
  contact: {
    phoneDisplay: "(415) 890-4122", // [PLACEHOLDER]
    phoneHref: "tel:+14158904122", // [PLACEHOLDER]
    whatsappDisplay: "+1 (415) 890-4123", // [PLACEHOLDER]
    whatsappHref: "https://wa.me/14158904123", // [PLACEHOLDER]
    faxDisplay: "(415) 890-4125", // [PLACEHOLDER]
    email: "care@chinovapsychiatry.example", // [PLACEHOLDER]
    addressLine1: "450 Sutter St, Suite 1800", // [PLACEHOLDER]
    addressLine2: "San Francisco, CA 94108", // [PLACEHOLDER]
  },

  hours: [
    { label: "Mon – Fri", value: "8:30 AM – 6:00 PM" }, // [PLACEHOLDER]
    { label: "Weekend", value: "By prior appointment" }, // [PLACEHOLDER]
  ],

  crisis: {
    lifelineNumber: "988",
    emergencyNumber: "911",
    shortNotice: "Crisis Lifeline: Dial 988",
    fullNotice:
      "If you are in immediate danger or experiencing an acute mental health crisis, please contact your local emergency services (911 in the US) or dial/text 988 for the 24/7 Suicide & Crisis Lifeline immediately. Chinova is an outpatient private practice.",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Conditions", href: "/conditions" },
    { label: "Our Team", href: "/team" },
    { label: "Resources", href: "/resources" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  footerServices: [
    { label: "Comprehensive Evaluation", href: "/services/psychiatric-evaluation" },
    { label: "Medication Management", href: "/services/medication-management" },
    { label: "Individual Psychotherapy", href: "/services/individual-psychotherapy" },
    { label: "Adolescent Psychiatric Care", href: "/services/adolescent-care" },
    { label: "Integrative Lifestyle Medicine", href: "/services/integrative-wellness" },
    { label: "Sleep Architecture Restoration", href: "/services/sleep-restoration" },
  ] satisfies NavItem[],

  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Notice of Privacy Practices", href: "/privacy-policy#hipaa" },
    { label: "Accessibility", href: "/terms#accessibility" },
  ] satisfies NavItem[],

  // [PLACEHOLDER] Replace with verified social profiles or remove unused ones
  social: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
  ],
} as const;
