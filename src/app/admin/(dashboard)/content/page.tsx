import {
  getAllArticlesAdmin,
  getAllConditionsAdmin,
  getAllFaqsAdmin,
  getAllServicesAdmin,
  getAllTeamMembersAdmin,
} from "@/lib/db/queries";
import { Eyebrow } from "@/components/ui";
import { ContentManager } from "@/components/admin/ContentManager";

export default async function AdminContentPage() {
  const [services, conditions, team, articles, faqs] = await Promise.all([
    getAllServicesAdmin(),
    getAllConditionsAdmin(),
    getAllTeamMembersAdmin(),
    getAllArticlesAdmin(),
    getAllFaqsAdmin(),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <Eyebrow className="mb-2">CMS Editor</Eyebrow>
        <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
          Practice Content
        </h1>
      </div>

      <ContentManager
        services={services}
        conditions={conditions}
        team={team}
        articles={articles}
        faqs={faqs}
      />
    </div>
  );
}
