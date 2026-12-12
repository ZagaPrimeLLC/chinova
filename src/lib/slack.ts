/**
 * Posts a short alert to the practice's Slack channel through an incoming
 * webhook (SLACK_WEBHOOK_URL). Never include names, contact details or
 * anything a patient typed: Slack is not covered by a HIPAA agreement unless
 * the workspace is on an Enterprise plan with a BAA. Link to the CRM instead.
 */
export async function notifySlack(text: string): Promise<void> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(4000),
    });
  } catch {
    // Alerts are best-effort.
  }
}

export const CRM_URL = process.env.CRM_URL ?? "https://crm.chinovapsychiatry.com";
