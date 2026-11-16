import { Suspense } from "react";
import { getAppointmentsPaginatedAdmin } from "@/lib/db/queries";
import { Eyebrow, Skeleton } from "@/components/ui";
import { AppointmentsManager } from "@/components/admin/AppointmentsManager";

async function AppointmentsContent({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = params.status ?? "all";
  const search = params.search ?? "";
  const page = Math.max(1, Number(params.page ?? "1") || 1);

  const data = await getAppointmentsPaginatedAdmin({
    status,
    search,
    page,
    pageSize: 12,
  });

  return (
    <AppointmentsManager
      rows={data.rows}
      total={data.total}
      page={data.page}
      pageSize={data.pageSize}
      initialStatus={status}
      initialSearch={search}
    />
  );
}

export default function AdminAppointmentsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <Eyebrow className="mb-2">Intake Queue</Eyebrow>
        <h1 className="font-serif text-[30px] sm:text-[36px] text-forest-deep font-normal">
          Appointment Requests
        </h1>
      </div>

      <Suspense fallback={<Skeleton className="h-80 w-full" />}>
        <AppointmentsContent searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
