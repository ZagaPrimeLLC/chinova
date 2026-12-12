import { z } from "zod";
import { isValidPhoneNumber, normalizePhoneNumber } from "./phone";
import { REFERRAL_VALUES } from "@/config/referral";

function getTodayIsoDate(): string {
  return new Date().toISOString().split("T")[0] ?? "";
}

export const appointmentSchema = z.object({
  // Step 1: Care & Format
  serviceId: z
    .string()
    .uuid("Invalid service selection.")
    .optional()
    .or(z.literal("")),
  clinicianId: z
    .string()
    .uuid("Invalid clinician selection.")
    .optional()
    .or(z.literal("")),
  consultationType: z.enum(["in_person", "online"], {
    message: "Please choose in-person or online consultation.",
  }),

  // Step 2: Schedule & Brief Note
  preferredDate: z
    .string()
    .min(1, "Please select a preferred date.")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please enter a valid date.")
    .refine((val) => val >= getTodayIsoDate(), {
      message: "Preferred date cannot be in the past.",
    }),
  preferredTime: z.enum(["morning", "afternoon", "evening"], {
    message: "Please select a preferred time window.",
  }),
  note: z
    .string()
    .trim()
    .max(500, "Note must be 500 characters or fewer.")
    .optional()
    .or(z.literal("")),

  // Step 3: Contact & Consent
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .refine(isValidPhoneNumber, {
      message:
        "Please enter a valid phone number (e.g. 973-555-0123, or international with +).",
    })
    .transform(normalizePhoneNumber),
  email: z.string().trim().email("Please enter a valid email address."),
  preferredContact: z.enum(["phone", "whatsapp", "email"], {
    message: "Please choose your preferred contact method.",
  }),
  referralSource: z.enum(REFERRAL_VALUES).optional().or(z.literal("")),
  referralDetail: z.string().trim().max(120, "Please keep this under 120 characters.").optional().or(z.literal("")),
  trafficSource: z.string().max(40).regex(/^[a-z_]*$/).optional().or(z.literal("")),
  consentGiven: z.boolean().refine((v) => v === true, {
    message: "Please confirm your consent so we may contact you.",
  }),

  // Spam protection metadata
  website: z.string().max(0).optional().or(z.literal("")),
  formLoadedAt: z.number().int().positive(),
  turnstileToken: z.string().optional(),
});

export type AppointmentFormValues = z.input<typeof appointmentSchema>;
export type AppointmentValidated = z.output<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "Name is too long."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .or(z.literal(""))
    .refine((val) => !val || isValidPhoneNumber(val), {
      message: "Please enter a valid phone number.",
    })
    .transform((val) => (val ? normalizePhoneNumber(val) : "")),
  subject: z
    .string()
    .trim()
    .min(2, "Please enter a subject.")
    .max(160, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a brief message (at least 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),

  // Spam protection metadata
  website: z.string().max(0).optional().or(z.literal("")),
  formLoadedAt: z.number().int().positive(),
  turnstileToken: z.string().optional(),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactValidated = z.output<typeof contactSchema>;
