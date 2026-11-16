"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  Mail,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import type { AppointmentRequest } from "@/db/schema";
import { updateAppointmentRequestAction } from "@/lib/actions/admin";
import {
  Badge,
  Button,
  Card,
  Drawer,
  Input,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";

const STATUS_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

function cleanWhatsAppDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

export function AppointmentsManager({
  rows,
  total,
  page,
  pageSize,
  initialStatus,
  initialSearch,
}: {
  rows: AppointmentRequest[];
  total: number;
  page: number;
  pageSize: number;
  initialStatus: string;
  initialSearch: string;
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [selected, setSelected] = useState<AppointmentRequest | null>(null);
  const [drawerStatus, setDrawerStatus] =
    useState<AppointmentRequest["status"]>("new");
  const [internalNotes, setInternalNotes] = useState("");

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const applyFilter = (nextStatus: string, nextSearch: string, nextPage = 1) => {
    const params = new URLSearchParams();
    if (nextStatus && nextStatus !== "all") params.set("status", nextStatus);
    if (nextSearch.trim()) params.set("search", nextSearch.trim());
    if (nextPage > 1) params.set("page", String(nextPage));
    router.push(`/admin/appointments?${params.toString()}`);
  };

  const openDrawer = (item: AppointmentRequest) => {
    setSelected(item);
    setDrawerStatus(item.status);
    setInternalNotes(item.internalNotes ?? "");
  };

  const handleSave = () => {
    if (!selected) return;
    startTransition(async () => {
      try {
        await updateAppointmentRequestAction({
          id: selected.id,
          status: drawerStatus,
          internalNotes,
        });
        toast({
          title: "Appointment Updated",
          description: "Status and internal notes saved.",
          tone: "success",
        });
        setSelected(null);
        router.refresh();
      } catch {
        toast({
          title: "Update Failed",
          description: "Could not save changes.",
          tone: "error",
        });
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <Card hoverable={false} padding="sm">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search
                aria-hidden="true"
                className="h-4 w-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2"
              />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") applyFilter(status, search, 1);
                }}
                placeholder="Search name, email, or phone..."
                className="pl-10"
              />
            </div>

            <div className="w-full sm:w-48">
              <Select
                value={status}
                options={STATUS_OPTIONS}
                onChange={(e) => {
                  setStatus(e.target.value);
                  applyFilter(e.target.value, search, 1);
                }}
              />
            </div>

            <Button
              type="button"
              variant="secondary"
              size="md"
              onClick={() => applyFilter(status, search, 1)}
            >
              Filter
            </Button>
          </div>

          <a
            href="/api/admin/export/appointments"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-sage-border bg-cream px-4 py-2 text-[13px] font-medium text-forest-deep hover:border-gold transition-colors"
          >
            <Download className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>Export CSV</span>
          </a>
        </div>
      </Card>

      {/* Table */}
      <Card hoverable={false} padding="none" className="overflow-hidden">
        {rows.length === 0 ? (
          <div className="p-10 text-center text-[14px] text-ink-muted">
            No appointment requests match your current filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead className="bg-sage-low border-b border-sage text-[12px] uppercase tracking-wider text-ink-muted">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Patient</th>
                  <th className="px-5 py-3.5 font-semibold">Schedule</th>
                  <th className="px-5 py-3.5 font-semibold">Format</th>
                  <th className="px-5 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sage">
                {rows.map((item) => (
                  <tr key={item.id} className="hover:bg-sage-low/50">
                    <td className="px-5 py-4">
                      <div className="font-medium text-forest-deep">
                        {item.fullName}
                      </div>
                      <div className="text-[12px] text-ink-muted">
                        {item.phone} · {item.email}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-ink-muted">
                      <div>{item.preferredDate}</div>
                      <div className="text-[12px] capitalize">
                        {item.preferredTime}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-ink-muted">
                      {item.consultationType === "in_person"
                        ? "In-Person"
                        : "Online"}
                    </td>
                    <td className="px-5 py-4">
                      <Badge variant={item.status === "new" ? "gold" : "sage"}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => openDrawer(item)}
                      >
                        Review
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-[13px] text-ink-muted">
          <span>
            Page {page} of {totalPages} ({total} total)
          </span>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => applyFilter(status, search, page - 1)}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => applyFilter(status, search, page + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Intake Detail Drawer */}
      <Drawer
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.fullName ?? "Appointment Request"}
        description={
          selected
            ? `Submitted ${selected.createdAt.toLocaleDateString()}`
            : undefined
        }
      >
        {selected && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 gap-2">
              <a
                href={`tel:${selected.phone}`}
                className="flex flex-col items-center gap-1 rounded-xl border border-sage-border bg-surface-card p-2.5 text-[12px] font-medium text-forest-deep hover:border-gold"
              >
                <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={`https://wa.me/${cleanWhatsAppDigits(selected.phone)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 rounded-xl border border-sage-border bg-surface-card p-2.5 text-[12px] font-medium text-forest-deep hover:border-gold"
              >
                <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${selected.email}`}
                className="flex flex-col items-center gap-1 rounded-xl border border-sage-border bg-surface-card p-2.5 text-[12px] font-medium text-forest-deep hover:border-gold"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>

            <div className="rounded-xl border border-sage-border bg-surface-card p-4 space-y-2 text-[13px]">
              <div>
                <span className="text-ink-muted">Phone:</span>{" "}
                <strong className="text-forest-deep">{selected.phone}</strong>
              </div>
              <div>
                <span className="text-ink-muted">Email:</span>{" "}
                <strong className="text-forest-deep">{selected.email}</strong>
              </div>
              <div>
                <span className="text-ink-muted">Preferred Contact:</span>{" "}
                <strong className="text-forest-deep capitalize">
                  {selected.preferredContact}
                </strong>
              </div>
              <div>
                <span className="text-ink-muted">Schedule:</span>{" "}
                <strong className="text-forest-deep">
                  {selected.preferredDate} ({selected.preferredTime})
                </strong>
              </div>
              <div>
                <span className="text-ink-muted">Format:</span>{" "}
                <strong className="text-forest-deep">
                  {selected.consultationType === "in_person"
                    ? "In-Person"
                    : "Online"}
                </strong>
              </div>
              {selected.note && (
                <div className="pt-2 border-t border-sage">
                  <span className="text-ink-muted block mb-1">Patient Note:</span>
                  <p className="text-ink whitespace-pre-wrap">{selected.note}</p>
                </div>
              )}
            </div>

            <Select
              label="Status"
              value={drawerStatus}
              onChange={(e) =>
                setDrawerStatus(e.target.value as AppointmentRequest["status"])
              }
              options={STATUS_OPTIONS.filter((o) => o.value !== "all")}
            />

            <Textarea
              label="Internal Staff Notes"
              value={internalNotes}
              onChange={(e) => setInternalNotes(e.target.value)}
              rows={4}
              placeholder="Private intake coordination notes..."
            />

            <div className="flex justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setSelected(null)}
              >
                Close
              </Button>
              <Button
                type="button"
                variant="primary"
                disabled={isPending}
                onClick={handleSave}
              >
                {isPending ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
}
