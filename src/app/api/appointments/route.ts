import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { hasDatabase } from "@/lib/db/static-content";
import { appointmentRequests, getDb } from "@/lib/db";
import { appointmentSchema } from "@/lib/validations/forms";
import { validateSubmissionSecurity } from "@/lib/security/spam";
import { REFERRAL_SOURCES } from "@/config/referral";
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
        error: `Online appointment requests are not open yet. Please call our practice at ${siteConfig.contact.phoneDisplay}.`,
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

  const parsed = appointmentSchema.safeParse(body);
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
    scope: "appointments",
  });

  if (!security.ok) {
    if (security.reason === "rate_limited") {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many requests in a short period. Please wait a few minutes or call our practice directly.",
        },
        { status: 429 }
      );
    }
    return NextResponse.json(
      {
        ok: false,
        error:
          "Your submission could not be verified. Please wait a moment and try again.",
      },
      { status: 400 }
    );
  }

  try {
    const db = getDb();
    const [inserted] = await db
      .insert(appointmentRequests)
      .values({
        fullName: parsed.data.fullName,
        phone: parsed.data.phone,
        email: parsed.data.email,
        preferredContact: parsed.data.preferredContact,
        serviceId: parsed.data.serviceId || null,
        consultationType: parsed.data.consultationType,
        preferredDate: parsed.data.preferredDate,
        preferredTime: parsed.data.preferredTime,
        clinicianId: parsed.data.clinicianId || null,
        note: parsed.data.note || null,
        consentGiven: parsed.data.consentGiven,
        referralSource: parsed.data.referralSource || null,
        referralDetail: parsed.data.referralDetail || null,
        trafficSource: parsed.data.trafficSource || null,
        status: "new",
      })
      .returning({ id: appointmentRequests.id });

    const heardFrom = REFERRAL_SOURCES.find((r) => r.value === parsed.data.referralSource)?.label;
    await notifySlack(
      `:calendar: New appointment request on the website${heardFrom ? ` (heard about us: ${heardFrom})` : ""}. Open the CRM inbox: ${CRM_URL}/dashboard/inbox`
    );

    const clinicRecipient = getClinicNotificationRecipient();
    if (clinicRecipient) {
      await sendNotification({
        to: clinicRecipient,
        subject: "New Chinova Appointment Request Received",
        text: `A new confidential appointment request (ID: ${inserted.id}) has been submitted via the website. Please review it in the Chinova Admin Portal.`,
        eventTag: "appointment_clinic_notify",
      });
    }

    await sendNotification({
      to: parsed.data.email,
      subject: "We Received Your Appointment Request — Chinova Psychiatry & Wellness",
      text: `Thank you for reaching out to Chinova Psychiatry & Wellness.\n\nWe have received your confidential appointment request for ${parsed.data.preferredDate} (${parsed.data.preferredTime}) and will follow up via your preferred contact method.\n\nIf you are experiencing an urgent mental health crisis, please call 911 or dial/text 988 immediately.`,
      eventTag: "appointment_patient_ack",
    });

    return NextResponse.json({ ok: true, id: inserted.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your request right now. Please try again or call our practice directly.",
      },
      { status: 500 }
    );
  }
}
