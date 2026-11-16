"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Pencil, Plus, Trash2 } from "lucide-react";
import type {
  Article,
  Condition,
  Faq,
  Service,
  TeamMember,
} from "@/db/schema";
import {
  deleteArticleAction,
  deleteConditionAction,
  deleteFaqAction,
  deleteServiceAction,
  deleteTeamMemberAction,
  saveArticleAction,
  saveConditionAction,
  saveFaqAction,
  saveServiceAction,
  saveTeamMemberAction,
} from "@/lib/actions/admin";
import { cn } from "@/lib/utils";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  Input,
  Modal,
  Textarea,
  useToast,
} from "@/components/ui";
import { ImageUploadField } from "./ImageUploadField";
import { MarkdownEditorField } from "./MarkdownEditorField";

type TabKey = "services" | "conditions" | "team" | "articles" | "faqs";

function toSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function ContentManager({
  services,
  conditions,
  team,
  articles,
  faqs,
}: {
  services: Service[];
  conditions: Condition[];
  team: TeamMember[];
  articles: Article[];
  faqs: Faq[];
}) {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [tab, setTab] = useState<TabKey>("services");
  const [editing, setEditing] = useState<{
    type: TabKey;
    data: Record<string, unknown>;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{
    type: TabKey;
    id: string;
    label: string;
  } | null>(null);

  const openNew = (type: TabKey) => {
    if (type === "services") {
      setEditing({
        type,
        data: {
          slug: "",
          title: "",
          shortDescription: "",
          body: "",
          icon: "sparkles",
          imageUrl: "",
          sortOrder: services.length + 1,
          isPublished: true,
          seoTitle: "",
          seoDescription: "",
        },
      });
    } else if (type === "conditions") {
      setEditing({
        type,
        data: {
          slug: "",
          title: "",
          shortDescription: "",
          body: "",
          signsText: "",
          whenToSeekHelp: "",
          sortOrder: conditions.length + 1,
          isPublished: true,
          seoTitle: "",
          seoDescription: "",
        },
      });
    } else if (type === "team") {
      setEditing({
        type,
        data: {
          slug: "",
          name: "",
          title: "",
          bio: "",
          specialtiesText: "",
          photoUrl: "",
          sortOrder: team.length + 1,
          isPublished: false,
        },
      });
    } else if (type === "articles") {
      setEditing({
        type,
        data: {
          slug: "",
          title: "",
          excerpt: "",
          body: "",
          category: "Practice Insights",
          coverImageUrl: "",
          isPublished: false,
          seoTitle: "",
          seoDescription: "",
        },
      });
    } else {
      setEditing({
        type: "faqs",
        data: {
          category: "Appointments & Care",
          question: "",
          answer: "",
          sortOrder: faqs.length + 1,
          isPublished: true,
        },
      });
    }
  };

  const setField = (key: string, value: unknown) => {
    setEditing((prev) =>
      prev ? { ...prev, data: { ...prev.data, [key]: value } } : prev
    );
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;

    startTransition(async () => {
      try {
        if (editing.type === "services") await saveServiceAction(editing.data);
        if (editing.type === "conditions") await saveConditionAction(editing.data);
        if (editing.type === "team") await saveTeamMemberAction(editing.data);
        if (editing.type === "articles") await saveArticleAction(editing.data);
        if (editing.type === "faqs") await saveFaqAction(editing.data);

        toast({
          title: "Saved",
          description: "Public pages updated.",
          tone: "success",
        });
        setEditing(null);
        router.refresh();
      } catch {
        toast({
          title: "Validation Error",
          description: "Please check required fields and slug format.",
          tone: "error",
        });
      }
    });
  };

  const handleDelete = () => {
    if (!confirmDelete) return;
    startTransition(async () => {
      try {
        if (confirmDelete.type === "services") await deleteServiceAction(confirmDelete.id);
        if (confirmDelete.type === "conditions") await deleteConditionAction(confirmDelete.id);
        if (confirmDelete.type === "team") await deleteTeamMemberAction(confirmDelete.id);
        if (confirmDelete.type === "articles") await deleteArticleAction(confirmDelete.id);
        if (confirmDelete.type === "faqs") await deleteFaqAction(confirmDelete.id);

        toast({ title: "Deleted", tone: "info" });
        setConfirmDelete(null);
        router.refresh();
      } catch {
        toast({ title: "Delete Failed", tone: "error" });
      }
    });
  };

  const tabs: { key: TabKey; label: string; count: number }[] = [
    { key: "services", label: "Services", count: services.length },
    { key: "conditions", label: "Conditions", count: conditions.length },
    { key: "team", label: "Team", count: team.length },
    { key: "articles", label: "Articles", count: articles.length },
    { key: "faqs", label: "FAQs", count: faqs.length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={cn(
                "px-4 py-2 rounded-full text-[13px] font-medium border cursor-pointer transition-colors",
                tab === t.key
                  ? "bg-forest text-cream border-forest"
                  : "bg-surface-card text-ink-muted border-sage-border hover:border-gold"
              )}
            >
              {t.label} ({t.count})
            </button>
          ))}
        </div>

        <Button type="button" variant="primary" size="md" onClick={() => openNew(tab)}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add New</span>
        </Button>
      </div>

      {/* Lists */}
      <Card hoverable={false} padding="none" className="divide-y divide-sage">
        {tab === "services" &&
          services.map((s) => (
            <ContentRow
              key={s.id}
              title={s.title}
              subtitle={`/${s.slug} · Order ${s.sortOrder}`}
              published={s.isPublished}
              onEdit={() =>
                setEditing({
                  type: "services",
                  data: { ...s, imageUrl: s.imageUrl ?? "", seoTitle: s.seoTitle ?? "", seoDescription: s.seoDescription ?? "" },
                })
              }
              onDelete={() =>
                setConfirmDelete({ type: "services", id: s.id, label: s.title })
              }
            />
          ))}

        {tab === "conditions" &&
          conditions.map((c) => (
            <ContentRow
              key={c.id}
              title={c.title}
              subtitle={`/${c.slug} · Order ${c.sortOrder}`}
              published={c.isPublished}
              onEdit={() =>
                setEditing({
                  type: "conditions",
                  data: {
                    ...c,
                    signsText: c.signs.join("\n"),
                    seoTitle: c.seoTitle ?? "",
                    seoDescription: c.seoDescription ?? "",
                  },
                })
              }
              onDelete={() =>
                setConfirmDelete({ type: "conditions", id: c.id, label: c.title })
              }
            />
          ))}

        {tab === "team" &&
          (team.length === 0 ? (
            <EmptyRow label="No clinician profiles yet." />
          ) : (
            team.map((m) => (
              <ContentRow
                key={m.id}
                title={m.name}
                subtitle={`${m.title} · /${m.slug}`}
                published={m.isPublished}
                onEdit={() =>
                  setEditing({
                    type: "team",
                    data: {
                      ...m,
                      specialtiesText: m.specialties.join("\n"),
                      photoUrl: m.photoUrl ?? "",
                    },
                  })
                }
                onDelete={() =>
                  setConfirmDelete({ type: "team", id: m.id, label: m.name })
                }
              />
            ))
          ))}

        {tab === "articles" &&
          articles.map((a) => (
            <ContentRow
              key={a.id}
              title={a.title}
              subtitle={`${a.category} · /${a.slug}`}
              published={a.isPublished}
              onEdit={() =>
                setEditing({
                  type: "articles",
                  data: {
                    ...a,
                    coverImageUrl: a.coverImageUrl ?? "",
                    seoTitle: a.seoTitle ?? "",
                    seoDescription: a.seoDescription ?? "",
                  },
                })
              }
              onDelete={() =>
                setConfirmDelete({ type: "articles", id: a.id, label: a.title })
              }
            />
          ))}

        {tab === "faqs" &&
          faqs.map((f) => (
            <ContentRow
              key={f.id}
              title={f.question}
              subtitle={`${f.category} · Order ${f.sortOrder}`}
              published={f.isPublished}
              onEdit={() => setEditing({ type: "faqs", data: { ...f } })}
              onDelete={() =>
                setConfirmDelete({ type: "faqs", id: f.id, label: f.question })
              }
            />
          ))}
      </Card>

      {/* Editor Modal */}
      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title={
          editing?.data.id ? `Edit ${editing.type.slice(0, -1)}` : `New ${editing?.type.slice(0, -1) ?? "item"}`
        }
        className="max-w-3xl"
      >
        {editing && (
          <form onSubmit={handleSave} className="space-y-4">
            {editing.type !== "faqs" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label={editing.type === "team" ? "Full Name" : "Title"}
                  value={String(
                    editing.type === "team" ? editing.data.name ?? "" : editing.data.title ?? ""
                  )}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (editing.type === "team") {
                      setField("name", val);
                    } else {
                      setField("title", val);
                    }
                    if (!editing.data.id) {
                      setField("slug", toSlug(val));
                    }
                  }}
                  required
                />
                <Input
                  label="URL Slug"
                  value={String(editing.data.slug ?? "")}
                  onChange={(e) => setField("slug", toSlug(e.target.value))}
                  required
                />
              </div>
            )}

            {editing.type === "team" && (
              <>
                <Input
                  label="Role / Title"
                  value={String(editing.data.title ?? "")}
                  onChange={(e) => setField("title", e.target.value)}
                  required
                />
                <Textarea
                  label="Biography"
                  value={String(editing.data.bio ?? "")}
                  onChange={(e) => setField("bio", e.target.value)}
                  rows={5}
                  required
                />
                <Textarea
                  label="Specialties (one per line)"
                  value={String(editing.data.specialtiesText ?? "")}
                  onChange={(e) => setField("specialtiesText", e.target.value)}
                  rows={3}
                />
                <ImageUploadField
                  label="Photo URL"
                  value={String(editing.data.photoUrl ?? "")}
                  onChange={(url) => setField("photoUrl", url)}
                />
              </>
            )}

            {(editing.type === "services" || editing.type === "conditions") && (
              <>
                <Textarea
                  label="Short Description"
                  value={String(editing.data.shortDescription ?? "")}
                  onChange={(e) => setField("shortDescription", e.target.value)}
                  rows={2}
                  required
                />
                <MarkdownEditorField
                  label="Body (Markdown)"
                  value={String(editing.data.body ?? "")}
                  onChange={(val) => setField("body", val)}
                />
              </>
            )}

            {editing.type === "services" && (
              <ImageUploadField
                label="Image URL (Optional)"
                value={String(editing.data.imageUrl ?? "")}
                onChange={(url) => setField("imageUrl", url)}
              />
            )}

            {editing.type === "conditions" && (
              <>
                <Textarea
                  label="Common Signs (one per line)"
                  value={String(editing.data.signsText ?? "")}
                  onChange={(e) => setField("signsText", e.target.value)}
                  rows={3}
                />
                <Textarea
                  label="When to Seek Help"
                  value={String(editing.data.whenToSeekHelp ?? "")}
                  onChange={(e) => setField("whenToSeekHelp", e.target.value)}
                  rows={3}
                  required
                />
              </>
            )}

            {editing.type === "articles" && (
              <>
                <Input
                  label="Category"
                  value={String(editing.data.category ?? "")}
                  onChange={(e) => setField("category", e.target.value)}
                  required
                />
                <Textarea
                  label="Excerpt"
                  value={String(editing.data.excerpt ?? "")}
                  onChange={(e) => setField("excerpt", e.target.value)}
                  rows={2}
                  required
                />
                <MarkdownEditorField
                  label="Article Body (Markdown)"
                  value={String(editing.data.body ?? "")}
                  onChange={(val) => setField("body", val)}
                  rows={9}
                />
                <ImageUploadField
                  label="Cover Image URL (Optional)"
                  value={String(editing.data.coverImageUrl ?? "")}
                  onChange={(url) => setField("coverImageUrl", url)}
                />
              </>
            )}

            {editing.type === "faqs" && (
              <>
                <Input
                  label="Category"
                  value={String(editing.data.category ?? "")}
                  onChange={(e) => setField("category", e.target.value)}
                  required
                />
                <Input
                  label="Question"
                  value={String(editing.data.question ?? "")}
                  onChange={(e) => setField("question", e.target.value)}
                  required
                />
                <Textarea
                  label="Answer"
                  value={String(editing.data.answer ?? "")}
                  onChange={(e) => setField("answer", e.target.value)}
                  rows={4}
                  required
                />
              </>
            )}

            {(editing.type === "services" ||
              editing.type === "conditions" ||
              editing.type === "articles") && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-sage">
                <Input
                  label="SEO Title (Optional)"
                  value={String(editing.data.seoTitle ?? "")}
                  onChange={(e) => setField("seoTitle", e.target.value)}
                />
                <Input
                  label="SEO Description (Optional)"
                  value={String(editing.data.seoDescription ?? "")}
                  onChange={(e) => setField("seoDescription", e.target.value)}
                />
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-sage">
              <div className="flex items-center gap-6">
                <Checkbox
                  label="Published (visible on public site)"
                  checked={Boolean(editing.data.isPublished)}
                  onChange={(e) => setField("isPublished", e.target.checked)}
                />
                {editing.type !== "articles" && (
                  <div className="w-28">
                    <Input
                      type="number"
                      label="Sort Order"
                      value={Number(editing.data.sortOrder ?? 0)}
                      onChange={(e) => setField("sortOrder", Number(e.target.value))}
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary" disabled={isPending}>
                  {isPending ? "Saving..." : "Save"}
                </Button>
              </div>
            </div>
          </form>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(confirmDelete)}
        onClose={() => setConfirmDelete(null)}
        title="Confirm Delete"
        description={`Permanently delete "${confirmDelete?.label}"?`}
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
            {isPending ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function ContentRow({
  title,
  subtitle,
  published,
  onEdit,
  onDelete,
}: {
  title: string;
  subtitle: string;
  published: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      <div>
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-medium text-[15px] text-forest-deep">{title}</span>
          <Badge variant={published ? "sage" : "gold"}>
            {published ? "Published" : "Draft"}
          </Badge>
        </div>
        <div className="text-[12px] text-ink-muted mt-0.5">{subtitle}</div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <Button type="button" variant="secondary" size="sm" onClick={onEdit}>
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </Button>
        <Button
          type="button"
          variant="link"
          size="sm"
          onClick={onDelete}
          className="text-crisis-ink px-2"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only">Delete</span>
        </Button>
      </div>
    </div>
  );
}

function EmptyRow({ label }: { label: string }) {
  return <div className="p-8 text-center text-[14px] text-ink-muted">{label}</div>;
}
