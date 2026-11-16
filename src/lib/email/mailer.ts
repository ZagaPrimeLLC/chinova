/**
 * Privacy-first notification mailer abstraction.
 * - Uses Resend when RESEND_API_KEY is configured.
 * - Falls back to a safe no-op/console notice (never logs personal data or form contents).
 */

export interface NotificationPayload {
  to: string;
  subject: string;
  text: string;
  eventTag: string;
}

export async function sendNotification(
  payload: NotificationPayload
): Promise<{ sent: boolean; provider: "resend" | "noop" }> {
  const apiKey = process.env.RESEND_API_KEY;
  const from =
    process.env.RESEND_FROM_EMAIL ??
    "Chinova Psychiatry & Wellness <no-reply@chinovapsychiatry.example>";

  if (!apiKey) {
    // Safe non-PII diagnostic log only
    console.info(`[mailer:noop] Dispatched ${payload.eventTag}`);
    return { sent: true, provider: "noop" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [payload.to],
        subject: payload.subject,
        text: payload.text,
      }),
    });

    if (!res.ok) {
      console.error(`[mailer:resend] Failed status ${res.status} for ${payload.eventTag}`);
      return { sent: false, provider: "resend" };
    }

    return { sent: true, provider: "resend" };
  } catch {
    console.error(`[mailer:resend] Network error for ${payload.eventTag}`);
    return { sent: false, provider: "resend" };
  }
}

export function getClinicNotificationRecipient(): string | null {
  return (
    process.env.CLINIC_NOTIFY_EMAIL?.trim() ||
    process.env.CLINIC_NOTIFICATION_EMAIL?.trim() ||
    process.env.ADMIN_EMAIL?.trim() ||
    null
  );
}
