import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { hasDatabase } from "@/lib/db/static-content";
import { contactMessages, getDb } from "@/lib/db";
import { contactSchema } from "@/lib/validations/forms";
import { validateSubmissionSecurity } from "@/lib/security/spam";
import { CRM_URL, notifySlack } from "@/lib/slack";
import {
  getClinicNotificationRecipient,
  sendNotification,
} from "@/lib/email/mailer";

export async function POST(request: Request) {
  if (!hasDatabase()) {
    return NextResponse.json(
      {
        ok: false,
        error: `Online messages are not open yet. Please call our practice at ${siteConfig.contact.phoneDisplay}.`,
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const security = await validateSubmissionSecurity({
    honeypot: parsed.data.website,
    formLoadedAt: parsed.data.formLoadedAt,
    turnstileToken: parsed.data.turnstileToken,
    headers: request.headers,
    scope: "contact",
  });

  if (!security.ok) {
    if (security.reason === "rate_limited") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many messages sent in a short period. Please wait a few minutes or call our practice directly.",
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          "Your message could not be verified. Please wait a moment and try again.",
      },
      { status: 400 }
    );
  }

  try {
    const db = getDb();
    const [inserted] = await db
      .insert(contactMessages)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        subject: parsed.data.subject,
        message: parsed.data.message,
      })
      .returning({ id: contactMessages.id });

    await notifySlack(`:envelope: New message from the website contact form. Open the CRM inbox: ${CRM_URL}/dashboard/inbox`);

    const clinicRecipient = getClinicNotificationRecipient();
    if (clinicRecipient) {
      await sendNotification({
        to: clinicRecipient,
        subject: "New Chinova Contact Message Received",
        text: `A new contact message (ID: ${inserted.id}) has been received. Please view it in the Chinova Admin Portal.`,
        eventTag: "contact_clinic_notify",
      });
    }

    await sendNotification({
      to: parsed.data.email,
      subject: "We Received Your Message — Chinova Psychiatry & Wellness",
      text: `Thank you for contacting Chinova Psychiatry & Wellness.\n\nOur intake team has received your inquiry and will respond discreetly.\n\nIf you are experiencing an urgent mental health crisis, please call 911 or dial/text 988 immediately.`,
      eventTag: "contact_patient_ack",
    });

    return NextResponse.json({ ok: true, id: inserted.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please try again or call our practice directly.",
      },
      { status: 500 }
    );
  }
}
