"use server";

import { z } from "zod";
import { getDb, newsletterSubscribers } from "@/lib/db";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

export interface NewsletterActionState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function subscribeToNewsletter(
  _prevState: NewsletterActionState,
  formData: FormData
): Promise<NewsletterActionState> {
  const parsed = newsletterSchema.safeParse({
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
    };
  }

  try {
    const db = getDb();
    const email = parsed.data.email.toLowerCase();

    await db
      .insert(newsletterSubscribers)
      .values({ email, isActive: true })
      .onConflictDoNothing({ target: newsletterSubscribers.email });

    return {
      status: "success",
      message: "Thank you. You are subscribed to gentle practice updates.",
    };
  } catch {
    return {
      status: "error",
      message: "We could not complete your subscription right now. Please try again later.",
    };
  }
}
