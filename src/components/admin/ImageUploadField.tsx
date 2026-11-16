"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { Input } from "@/components/ui";

export function ImageUploadField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
}) {
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setNotice(null);

    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = (await res.json()) as {
        url?: string;
        fallback?: boolean;
        error?: string;
      };

      if (data.url) {
        onChange(data.url);
        setNotice("Image uploaded.");
      } else {
        setNotice(
          data.error ?? "Upload unavailable. Paste an image URL directly below."
        );
      }
    } catch {
      setNotice("Upload failed. Paste an image URL directly below.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-end gap-3">
        <div className="flex-1">
          <Input
            label={label}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://... or /images/..."
          />
        </div>
        <label className="inline-flex items-center gap-1.5 rounded-full border border-sage-border bg-surface-card px-4 py-2.5 text-[13px] font-medium text-forest-deep hover:border-gold cursor-pointer shrink-0">
          <Upload className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>{uploading ? "Uploading..." : "Upload"}</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>
      {notice && <p className="text-[12px] text-ink-muted">{notice}</p>}
    </div>
  );
}
