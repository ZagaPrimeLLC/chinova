import { Download } from "lucide-react";
import { getSubscribersAdmin } from "@/lib/db/queries";
import { Badge, Card, Eyebrow } from "@/components/ui";

export default async function AdminSubscribersPage() {
  const subscribers = await getSubscribersAdmin();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <Eyebrow className="mb-2">Journal Updates</Eyebrow>
          <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
            Newsletter Subscribers
          </h1>
        </div>

        <a
          href="/api/admin/export/subscribers"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-sage-border bg-surface-card px-4 py-2 text-[13px] font-medium text-forest-deep hover:border-gold transition-colors w-fit"
        >
          <Download className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Export CSV</span>
        </a>
      </div>

      <Card hoverable={false} padding="none" className="overflow-hidden">
        {subscribers.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-ink-muted">
            No newsletter subscribers yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead className="bg-sage-low border-b border-sage text-[12px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Email</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold">Subscribed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage">
                {subscribers.map((sub) => (
                  <tr key={sub.id}>
                    <td className="px-5 py-3.5 font-medium text-forest-deep">
                      {sub.email}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant={sub.isActive ? "sage" : "outline"}>
                        {sub.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-ink-muted">
                      {sub.subscribedAt.toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
