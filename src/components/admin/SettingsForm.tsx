"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { saveSiteSettingsAction } from "@/lib/actions/admin";
import { Button, Card, Input, Textarea, useToast } from "@/components/ui";

export interface SettingsFormInitial {
  phone: string;
  whatsapp: string;
  fax: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  weekdaysHours: string;
  weekendHours: string;
  linkedin: string;
  instagram: string;
  crisisNotice: string;
}

export function SettingsForm({ initial }: { initial: SettingsFormInitial }) {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [values, setValues] = useState<SettingsFormInitial>(initial);

  const update = (key: keyof SettingsFormInitial, val: string) =>
    setValues((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      try {
        await saveSiteSettingsAction(values);
        toast({
          title: "Settings Saved",
          description: "Public site contact details and crisis notice updated.",
          tone: "success",
        });
        router.refresh();
      } catch {
        toast({
          title: "Save Failed",
          description: "Please check all fields and try again.",
          tone: "error",
        });
      }
    });
  };

  return (
    <Card hoverable={false} className="max-w-3xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Phone Number"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            required
          />
          <Input
            label="WhatsApp Number"
            value={values.whatsapp}
            onChange={(e) => update("whatsapp", e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            required
          />
          <Input
            label="Secure Fax"
            value={values.fax}
            onChange={(e) => update("fax", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Address Line 1"
            value={values.addressLine1}
            onChange={(e) => update("addressLine1", e.target.value)}
            required
          />
          <Input
            label="Address Line 2"
            value={values.addressLine2}
            onChange={(e) => update("addressLine2", e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Weekday Hours"
            value={values.weekdaysHours}
            onChange={(e) => update("weekdaysHours", e.target.value)}
            required
          />
          <Input
            label="Weekend Hours"
            value={values.weekendHours}
            onChange={(e) => update("weekendHours", e.target.value)}
            required
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="LinkedIn URL"
            value={values.linkedin}
            onChange={(e) => update("linkedin", e.target.value)}
          />
          <Input
            label="Instagram URL"
            value={values.instagram}
            onChange={(e) => update("instagram", e.target.value)}
          />
        </div>

        <Textarea
          label="Crisis Helpline Notice"
          value={values.crisisNotice}
          onChange={(e) => update("crisisNotice", e.target.value)}
          rows={3}
          required
        />

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="lg" disabled={isPending}>
            {isPending ? "Saving..." : "Save Settings"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
