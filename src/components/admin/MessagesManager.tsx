"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, Check, MailOpen, Trash2 } from "lucide-react";
import type { ContactMessage } from "@/db/schema";
import {
  deleteMessageAction,
  toggleMessageArchiveAction,
  toggleMessageReadAction,
} from "@/lib/actions/admin";
import { cn } from "@/lib/utils";
import { Badge, Button, Card, Modal, useToast } from "@/components/ui";

export function MessagesManager({ messages }: { messages: ContactMessage[] }) {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [filter, setFilter] = useState<"all" | "unread" | "archived">("all");
  const [confirmDelete, setConfirmDelete] = useState<ContactMessage | null>(null);

  const filtered = messages.filter((m) => {
    if (filter === "unread") return !m.isRead && !m.isArchived;
    if (filter === "archived") return m.isArchived;
    return !m.isArchived;
  });

  const handleToggleRead = (m: ContactMessage) => {
    startTransition(async () => {
      await toggleMessageReadAction({ id: m.id }, !m.isRead);
      router.refresh();
    });
  };

  const handleToggleArchive = (m: ContactMessage) => {
    startTransition(async () => {
      await toggleMessageArchiveAction({ id: m.id }, !m.isArchived);
      toast({
        title: m.isArchived ? "Unarchived" : "Archived",
        tone: "info",
      });
      router.refresh();
    });
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    startTransition(async () => {
      await deleteMessageAction({ id: confirmDelete.id });
      setConfirmDelete(null);
      toast({ title: "Message deleted", tone: "info" });
      router.refresh();
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { key: "all", label: "Inbox" },
            { key: "unread", label: "Unread" },
            { key: "archived", label: "Archived" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={cn(
              "px-4 py-2 rounded-full text-[13px] font-medium border cursor-pointer transition-colors",
              filter === tab.key
                ? "bg-forest text-cream border-forest"
                : "bg-surface-card text-ink-muted border-sage-border hover:border-gold"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card hoverable={false} className="text-center py-10 text-ink-muted text-[14px]">
          No messages in this view.
        </Card>
      ) : (
        <div className="space-y-4">
          {filtered.map((m) => (
            <Card key={m.id} hoverable={false}>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="font-serif text-[20px] text-forest-deep font-medium">
                      {m.subject}
                    </h2>
                    {!m.isRead && <Badge variant="gold">Unread</Badge>}
                    {m.isArchived && <Badge variant="outline">Archived</Badge>}
                  </div>
                  <div className="text-[13px] text-ink-muted">
                    From <strong className="text-forest-deep">{m.name}</strong> ({m.email}
                    {m.phone ? ` · ${m.phone}` : ""}) ·{" "}
                    {m.createdAt.toLocaleDateString()}
                  </div>
                  <p className="text-[14px] text-ink pt-2 whitespace-pre-wrap leading-relaxed">
                    {m.message}
                  </p>
                </div>

                <div className="flex sm:flex-col gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={isPending}
                    onClick={() => handleToggleRead(m)}
                  >
                    {m.isRead ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mark Unread</span>
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mark Read</span>
                      </>
                    )}
                  </Button>

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={isPending}
                    onClick={() => handleToggleArchive(m)}
                  >
                    <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{m.isArchived ? "Restore" : "Archive"}</span>
                  </Button>

                  <Button
                    type="button"
                    variant="link"
                    size="sm"
                    className="text-crisis-ink justify-start sm:justify-center py-1.5"
                    disabled={isPending}
                    onClick={() => setConfirmDelete(m)}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Delete</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        title="Delete Message?"
        description="This action permanently removes the message from the database."
      >
        <div className="flex justify-end gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => setConfirmDelete(null)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            disabled={isPending}
            onClick={handleDelete}
            className="bg-crisis-ink hover:bg-crisis-ink/90"
          >
            {isPending ? "Deleting..." : "Confirm Delete"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
