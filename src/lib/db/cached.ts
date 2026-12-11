import { siteConfig } from "@/config/site";
import {
  getArticleBySlug,
  getConditionBySlug,
  getPublishedArticles,
  getPublishedConditions,
  getPublishedFaqs,
  getPublishedServices,
  getPublishedTeamMembers,
  getServiceBySlug,
  getSiteSettingsMap,
  getTeamMemberBySlug,
} from "./queries";

export async function getCachedServices() {
  return getPublishedServices();
}

export async function getCachedServiceBySlug(slug: string) {
  return getServiceBySlug(slug);
}

export async function getCachedConditions() {
  return getPublishedConditions();
}

export async function getCachedConditionBySlug(slug: string) {
  return getConditionBySlug(slug);
}

export async function getCachedTeamMembers() {
  return getPublishedTeamMembers();
}

export async function getCachedTeamMemberBySlug(slug: string) {
  return getTeamMemberBySlug(slug);
}

export async function getCachedArticles(category?: string) {
  return getPublishedArticles(category);
}

export async function getCachedArticleBySlug(slug: string) {
  return getArticleBySlug(slug);
}

export async function getCachedFaqs(category?: string) {
  return getPublishedFaqs(category);
}

export async function getCachedSiteSettings() {
  return getSiteSettingsMap();
}

export async function getEffectiveSiteConfig() {
  try {
    const settings = await getCachedSiteSettings();
    const clinic = (settings.clinic_details ?? {}) as Record<string, string>;
    const hours = (settings.opening_hours ?? {}) as Record<string, string>;
    const socials = (settings.socials ?? {}) as Record<string, string>;
    const crisis = (settings.crisis_text ?? {}) as Record<string, string>;

    const phoneDisplay = clinic.phone || siteConfig.contact.phoneDisplay;
    const phoneDigits = phoneDisplay.replace(/[^\d+]/g, "");
    const whatsappDisplay = clinic.whatsapp || siteConfig.contact.whatsappDisplay;
    const waDigits = whatsappDisplay.replace(/\D/g, "");

    return {
      phoneDisplay,
      phoneHref: phoneDigits ? `tel:${phoneDigits}` : siteConfig.contact.phoneHref,
      whatsappDisplay,
      whatsappHref: waDigits ? `https://wa.me/${waDigits}` : siteConfig.contact.whatsappHref,
      faxDisplay: clinic.fax || siteConfig.contact.faxDisplay,
      email: clinic.email || siteConfig.contact.email,
      addressLine1: clinic.addressLine1 || siteConfig.contact.addressLine1,
      addressLine2: clinic.addressLine2 || siteConfig.contact.addressLine2,
      weekdaysHours: hours.weekdays || siteConfig.hours[0].value,
      weekendHours: hours.weekend || siteConfig.hours[1].value,
      linkedin: socials.linkedin || "",
      instagram: socials.instagram || "",
      crisisNotice: crisis.notice || siteConfig.crisis.fullNotice,
    };
  } catch {
    return {
      phoneDisplay: siteConfig.contact.phoneDisplay,
      phoneHref: siteConfig.contact.phoneHref,
      whatsappDisplay: siteConfig.contact.whatsappDisplay,
      whatsappHref: siteConfig.contact.whatsappHref,
      faxDisplay: siteConfig.contact.faxDisplay,
      email: siteConfig.contact.email,
      addressLine1: siteConfig.contact.addressLine1,
      addressLine2: siteConfig.contact.addressLine2,
      weekdaysHours: siteConfig.hours[0].value,
      weekendHours: siteConfig.hours[1].value,
      linkedin: "",
      instagram: "",
      crisisNotice: siteConfig.crisis.fullNotice,
    };
  }
}
