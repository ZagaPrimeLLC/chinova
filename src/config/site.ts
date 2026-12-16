/**
 * Central site configuration for Chinova Psychiatry & Wellness.
 * Practice details sourced from the Chinova Psychiatry & Wellness brochure.
 * [PLACEHOLDER] markers indicate optional items (email, WhatsApp, socials) to confirm.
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
    "Psychiatric care and therapy under one roof in Short Hills, NJ and via telehealth across New Jersey—compassionate, personalized care for the whole person.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  contact: {
    phoneDisplay: "(908) 280-1337",
    phoneHref: "tel:+19082801337",
    whatsappDisplay: "(908) 280-1337", // [PLACEHOLDER] Confirm dedicated WhatsApp number if separate
    whatsappHref: "https://wa.me/19082801337", // [PLACEHOLDER]
    faxDisplay: "(908) 280-2064",
    email: "talktosupport@chinovapsychiatry.com",
    addressLine1: "51 JFK Parkway, First Floor West",
    addressLine2: "Short Hills, NJ 07078",
  },

  // Links into the clinic's patient portal (its EHR). Scheduling and patient
  // messages happen there, never on this site. Empty means "call the office".
  booking: {
    requestUrl: process.env.NEXT_PUBLIC_EHR_BOOKING_URL ?? "",
    portalUrl: process.env.NEXT_PUBLIC_EHR_PORTAL_URL ?? "",
  },

  hours: [
    { label: "New Patients", value: "Appointments within 7 days" },
    { label: "Location", value: "Short Hills, NJ & NJ Telehealth" },
  ],

  acceptedInsurance: [
    "Medicare",
    "NJ Medicaid",
    "UnitedHealthcare / Optum",
    "Oxford",
    "AARP (UHC)",
    "Cigna",
    "Oscar",
    "UMR",
    "Blue Cross Blue Shield",
    "Horizon",
  ] as const,

  crisis: {
    lifelineNumber: "988",
    emergencyNumber: "911",
    shortNotice: "Crisis Support: Call or text 988",
    fullNotice:
      "Need immediate help? Call or text 988 for crisis support. In an emergency, call 911. Chinova is an outpatient private practice.",
  },

  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Conditions", href: "/conditions" },
    { label: "Blog", href: "/blog" },
    { label: "Events", href: "/events" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],

  // Extra footer links that are not in the main menu.
  footerExtraLinks: [{ label: "Insurance", href: "/insurance" }] satisfies NavItem[],

  footerServices: [
    { label: "Psychiatric Evaluation", href: "/services/psychiatric-evaluation" },
    { label: "Medication Management", href: "/services/medication-management" },
    { label: "Therapy & Counseling", href: "/services/therapy-and-counseling" },
    { label: "Telehealth Visits", href: "/services/telehealth-visits" },
    { label: "Coordinated Care", href: "/services/coordinated-care" },
  ] satisfies NavItem[],

  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Notice of Privacy Practices", href: "/notice-of-privacy-practices" },
    { label: "Accessibility", href: "/accessibility" },
  ] satisfies NavItem[],

  // [PLACEHOLDER] Replace with verified social profiles or remove unused ones
  social: [
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Instagram", href: "https://instagram.com" },
  ],
} as const;
