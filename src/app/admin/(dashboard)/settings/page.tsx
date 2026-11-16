import { getEffectiveSiteConfig } from "@/lib/db/cached";
import { Eyebrow } from "@/components/ui";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function AdminSettingsPage() {
  const effective = await getEffectiveSiteConfig();

  return (
    <div className="space-y-6">
      <div>
        <Eyebrow className="mb-2">Practice Configuration</Eyebrow>
        <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
          Site Settings
        </h1>
      </div>

      <SettingsForm
        initial={{
          phone: effective.phoneDisplay,
          whatsapp: effective.whatsappDisplay,
          fax: effective.faxDisplay,
          email: effective.email,
          addressLine1: effective.addressLine1,
          addressLine2: effective.addressLine2,
          weekdaysHours: effective.weekdaysHours,
          weekendHours: effective.weekendHours,
          linkedin: effective.linkedin,
          instagram: effective.instagram,
          crisisNotice: effective.crisisNotice,
        }}
      />
    </div>
  );
}
