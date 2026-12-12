"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Lock } from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validations/forms";
import { Button, Card, Input, Textarea, useToast } from "@/components/ui";
import { track } from "@/lib/analytics/client";

export function ContactForm() {
  const { toast } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      website: "",
      formLoadedAt: 1,
    },
  });

  useEffect(() => {
    setValue("formLoadedAt", Date.now());
  }, [setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        const msg =
          data.error ?? "Unable to send your message. Please check your entries.";
        setServerError(msg);
        toast({ title: "Message Error", description: msg, tone: "error" });
        return;
      }

      track("contact_submitted");
      setSubmitted(true);
      reset();
      toast({
        title: "Message Sent",
        description: "Thank you. Our team will respond discreetly.",
        tone: "success",
      });
    } catch {
      const msg = "Network error while sending. Please try again.";
      setServerError(msg);
      toast({ title: "Connection Error", description: msg, tone: "error" });
    }
  };

  if (submitted) {
    return (
      <Card hoverable={false} className="text-center py-10 px-6">
        <div className="w-14 h-14 rounded-full bg-sage flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="h-7 w-7 text-forest" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-[26px] text-forest-deep font-normal mb-2">
          Thank you for your message.
        </h2>
        <p className="text-[14px] text-ink-muted max-w-md mx-auto leading-relaxed mb-6">
          Our intake team has received your inquiry and will respond in confidence.
        </p>
        <Button
          type="button"
          variant="secondary"
          onClick={() => setSubmitted(false)}
        >
          Send Another Message
        </Button>
      </Card>
    );
  }

  return (
    <Card hoverable={false}>
      <h2 className="font-serif text-[24px] text-forest-deep font-normal mb-2">
        Send a General Inquiry
      </h2>
      <p className="text-[14px] text-ink-muted mb-6">
        Please avoid sharing sensitive medical details in this general form.
      </p>

      {serverError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-crisis-border bg-crisis-bg p-4 text-[13px] text-crisis-ink"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            placeholder="Your name"
            required
            error={errors.name?.message}
            {...register("name")}
          />
          <Input
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            required
            error={errors.email?.message}
            {...register("email")}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            type="tel"
            label="Phone Number (Optional)"
            placeholder="(973) 555-0123"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <Input
            label="Subject"
            placeholder="General question"
            required
            error={errors.subject?.message}
            {...register("subject")}
          />
        </div>

        <Textarea
          label="Message"
          placeholder="How can we help?"
          rows={5}
          required
          error={errors.message?.message}
          {...register("message")}
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <div className="inline-flex items-center gap-2 text-[12px] text-ink-muted">
            <Lock className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
            <span>Handled discreetly by our intake team</span>
          </div>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
