/** "How did you hear about us?" on the booking form. Values are stored. */
export const REFERRAL_SOURCES = [
  { value: "zocdoc", label: "Zocdoc" },
  { value: "psychology_today", label: "Psychology Today" },
  { value: "google", label: "Google or another search engine" },
  { value: "insurance", label: "My insurance company's directory" },
  { value: "provider", label: "My doctor or another provider" },
  { value: "social_worker", label: "A social worker, case manager or support coordinator" },
  { value: "hospital", label: "A hospital or treatment program" },
  { value: "friend_family", label: "A friend or family member" },
  { value: "social_media", label: "Facebook, Instagram or other social media" },
  { value: "event", label: "A community event" },
  { value: "other", label: "Something else" },
] as const;

export type ReferralSource = (typeof REFERRAL_SOURCES)[number]["value"];
export const REFERRAL_VALUES = REFERRAL_SOURCES.map((r) => r.value) as [ReferralSource, ...ReferralSource[]];

/** Sources where we ask who referred them (so we can thank and track partners). */
export const REFERRAL_ASKS_NAME: ReferralSource[] = ["provider", "social_worker", "hospital", "event", "other"];
