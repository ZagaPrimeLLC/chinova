import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import { ArrowRight, CalendarCheck, FileText, Mail, Users } from "lucide-react";
import {
  getAdminDashboardStats,
  getAppointmentRequestsAdmin,
  getAppointments30DaySeries,
} from "@/lib/db/queries";
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  Eyebrow,
  Skeleton,
} from "@/components/ui";
import { RequestsChart30d } from "@/components/admin/RequestsChart30d";

async function OverviewContent() {
  await connection();
  const [stats, series, recentRequests] = await Promise.all([
    getAdminDashboardStats(),
    getAppointments30DaySeries(),
    getAppointmentRequestsAdmin(),
  ]);

  const cards = [
    {
      label: "New Requests",
      value: stats.newAppointments,
      sub: `${stats.totalAppointments} total`,
      href: "/admin/appointments",
      icon: CalendarCheck,
    },
    {
      label: "Unread Messages",
      value: stats.unreadMessages,
      sub: "Contact inbox",
      href: "/admin/messages",
      icon: Mail,
    },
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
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

      <RequestsChart30d data={series} />

      <Card hoverable={false}>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Recent Appointment Requests</CardTitle>
            <CardDescription>Latest inquiries awaiting review.</CardDescription>
          </div>
          <Link
            href="/admin/appointments"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-forest-deep hover:text-gold"
          >
            <span>Manage all</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </CardHeader>

        {recentRequests.length === 0 ? (
          <p className="text-[14px] text-ink-muted py-4">
            No appointment requests yet.
          </p>
        ) : (
          <div className="divide-y divide-sage">
            {recentRequests.slice(0, 5).map((req) => (
              <div
                key={req.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <div className="font-medium text-[14px] text-forest-deep">
                    {req.fullName}
                  </div>
                  <div className="text-[12px] text-ink-muted">
                    {req.preferredDate} ({req.preferredTime}) ·{" "}
                    {req.consultationType === "in_person" ? "In-Person" : "Online"}
                  </div>
                </div>
                <Badge variant={req.status === "new" ? "gold" : "sage"}>
                  {req.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}

export default function AdminOverviewPage() {
  return (
    <div className="space-y-8">
      <div>
        <Eyebrow className="mb-2">Practice Overview</Eyebrow>
        <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
          Welcome back
        </h1>
      </div>

      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <OverviewContent />
      </Suspense>
    </div>
  );
}
