/**
 * Turns a visit's referrer and UTM tags into a marketing channel. Pure, so the
 * browser tracker, the collector and the booking form all agree.
 */
export const CHANNELS = [
  "direct", "google", "google_ads", "bing", "yahoo", "duckduckgo", "chatgpt", "perplexity",
  "zocdoc", "psychology_today", "facebook", "instagram", "linkedin", "youtube", "tiktok",
  "email", "referral", "other",
] as const;
export type Channel = (typeof CHANNELS)[number];

const HOSTS: [RegExp, Channel][] = [
  [/(^|\.)zocdoc\.com$/, "zocdoc"],
  [/(^|\.)psychologytoday\.com$/, "psychology_today"],
  [/(^|\.)google\./, "google"],
  [/(^|\.)bing\.com$/, "bing"],
  [/(^|\.)yahoo\./, "yahoo"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me|messenger\.com)$/, "facebook"],
  [/(^|\.)instagram\.com$/, "instagram"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "linkedin"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "youtube"],
  [/(^|\.)tiktok\.com$/, "tiktok"],
  [/(mail\.google\.com|outlook\.|mail\.yahoo\.)/, "email"],
];

const UTM: [RegExp, Channel][] = [
  [/zocdoc/, "zocdoc"],
  [/psych(ology)?_?today|pt_?directory/, "psychology_today"],
  [/^(fb|facebook|meta)/, "facebook"],
  [/^(ig|instagram)/, "instagram"],
  [/linkedin/, "linkedin"],
  [/youtube/, "youtube"],
  [/tiktok/, "tiktok"],
  [/chatgpt|openai/, "chatgpt"],
  [/^(email|newsletter|mailchimp|resend)/, "email"],
  [/bing/, "bing"],
  [/google/, "google"],
];

export function classifySource(input: {
  referrerHost?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  siteHost?: string | null;
}): Channel {
  const utm = (input.utmSource ?? "").toLowerCase().trim();
  const medium = (input.utmMedium ?? "").toLowerCase().trim();
  if (utm) {
    if (/google/.test(utm) && /(cpc|ppc|paid|ads)/.test(medium)) return "google_ads";
    for (const [re, ch] of UTM) if (re.test(utm)) return ch;
    return "other";
  }
  const host = (input.referrerHost ?? "").toLowerCase().replace(/^www\./, "");
  if (!host) return "direct";
  if (input.siteHost && host === input.siteHost.toLowerCase().replace(/^www\./, "")) return "direct";
  for (const [re, ch] of HOSTS) if (re.test(host)) return ch;
  return "referral";
}

export const CHANNEL_LABELS: Record<Channel, string> = {
  direct: "Direct / typed in",
  google: "Google search",
  google_ads: "Google Ads",
  bing: "Bing",
  yahoo: "Yahoo",
  duckduckgo: "DuckDuckGo",
  chatgpt: "ChatGPT",
  perplexity: "Perplexity",
  zocdoc: "Zocdoc",
  psychology_today: "Psychology Today",
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  youtube: "YouTube",
  tiktok: "TikTok",
  email: "Email",
  referral: "Another website",
  other: "Other campaign",
};
