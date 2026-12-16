import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { FileText, Users } from "lucide-react";
import { getAdminDashboardStats } from "@/lib/db/queries";
import { Card, Eyebrow, Skeleton } from "@/components/ui";

async function OverviewContent() {
  await connection();
  const stats = await getAdminDashboardStats();

  const cards = [
    {
      label: "Published Content",
      value: stats.publishedServices + stats.publishedConditions,
      sub: `${stats.publishedServices} services · ${stats.publishedConditions} conditions`,
      href: "/admin/content",
      icon: FileText,
    },
    {
      label: "Active Subscribers",
      value: stats.activeSubscribers,
      sub: "Newsletter list",
      href: "/admin/subscribers",
      icon: Users,
    },
  ];

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {cards.map((c) => (
          <Link key={c.label} href={c.href}>
            <Card className="h-full">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[13px] font-medium text-ink-muted">
                  {c.label}
                </span>
                <c.icon className="h-4 w-4 text-gold" aria-hidden="true" />
              </div>
              <div className="font-serif text-[34px] text-forest-deep leading-none mb-2">
                {c.value}
              </div>
              <div className="text-[12px] text-ink-muted">{c.sub}</div>
            </Card>
          </Link>
        ))}
      </div>

      <Card hoverable={false}>
        <p className="text-[14px] leading-[1.7] text-ink-muted">
          This website does not take appointment requests or messages. Patients book and
          message through the patient portal, so there is no patient inbox here.
        </p>
      </Card>
    </>
  );
}

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <Eyebrow className="mb-2">Website Overview</Eyebrow>
        <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
          Welcome back
        </h1>
      </div>

      <Suspense fallback={<Skeleton className="h-64 w-full" />}>
        <OverviewContent />
      </Suspense>
    </div>
  );
}
