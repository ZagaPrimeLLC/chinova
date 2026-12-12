"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lock,
  MapPin,
  Video,
} from "lucide-react";
import type { Service, TeamMember } from "@/db/schema";
import {
  appointmentSchema,
  type AppointmentFormValues,
} from "@/lib/validations/forms";
import { cn } from "@/lib/utils";
import { REFERRAL_ASKS_NAME, REFERRAL_SOURCES, type ReferralSource } from "@/config/referral";
import { sessionChannel, track } from "@/lib/analytics/client";
import {
  Button,
  Card,
  Checkbox,
  Input,
  Select,
  Textarea,
  useToast,
} from "@/components/ui";

const STEPS = [
  { number: 1, label: "Care & Format" },
  { number: 2, label: "Preferred Schedule" },
  { number: 3, label: "Contact & Consent" },
] as const;

export function BookAppointmentForm({
  services,
  clinicians,
}: {
  services: Service[];
  clinicians: TeamMember[];
}) {
  const { toast } = useToast();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    mode: "onTouched",
    defaultValues: {
      serviceId: "",
      clinicianId: "",
      consultationType: "in_person",
      preferredDate: "",
      preferredTime: "morning",
      note: "",
      fullName: "",
      phone: "",
      email: "",
      preferredContact: "phone",
      consentGiven: false,
      referralSource: "",
      referralDetail: "",
      trafficSource: "",
      website: "",
      formLoadedAt: 1,
    },
  });

  useEffect(() => {
    setValue("formLoadedAt", Date.now());
  }, [setValue]);

  const consultationType = useWatch({ control, name: "consultationType" });
  const preferredTime = useWatch({ control, name: "preferredTime" });
  const noteValue = useWatch({ control, name: "note" }) ?? "";
  const referralSource = useWatch({ control, name: "referralSource" }) ?? "";
  const asksReferrerName = REFERRAL_ASKS_NAME.includes(referralSource as ReferralSource);

  const handleNext = async () => {
    setServerError(null);
    const fieldsToValidate: (keyof AppointmentFormValues)[] =
      step === 1
        ? ["serviceId", "clinicianId", "consultationType"]
        : ["preferredDate", "preferredTime", "note"];

    const valid = await trigger(fieldsToValidate);
    if (valid) {
      setStep((prev) => (prev === 1 ? 2 : 3));
    }
  };

  const onSubmit = async (values: AppointmentFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, trafficSource: sessionChannel() ?? "" }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        id?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        const msg =
          data.error ?? "Unable to submit your request. Please check your entries.";
        setServerError(msg);
        toast({ title: "Submission Issue", description: msg, tone: "error" });
        return;
      }

      track("booking_submitted");
      setSubmittedId(data.id ?? "confirmed");
      toast({
        title: "Request Received",
        description: "Our intake team will follow up discreetly.",
        tone: "success",
      });
    } catch {
      const msg = "Network error while submitting. Please try again.";
      setServerError(msg);
      toast({ title: "Connection Error", description: msg, tone: "error" });
    }
  };

  if (submittedId) {
    return (
      <Card hoverable={false} className="text-center py-10 px-6 sm:px-10">
        <div className="w-14 h-14 rounded-full bg-sage flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="h-7 w-7 text-forest" aria-hidden="true" />
        </div>
        <h2 className="font-serif text-[28px] sm:text-[32px] text-forest-deep font-normal mb-3">
          Your request has been received.
        </h2>
        <p className="text-[15px] text-ink-muted max-w-md mx-auto leading-relaxed mb-4">
          Thank you for reaching out in confidence. Our intake coordinator will
          follow up via your preferred contact method to confirm your consultation.
        </p>
        <p className="text-[12px] text-ink-muted mb-8">
          Reference ID: <span className="font-mono text-forest-deep">{submittedId}</span>
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Button href="/" variant="primary" size="md">
            Return Home
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={() => {
              reset();
              setStep(1);
              setSubmittedId(null);
            }}
          >
            Submit Another Request
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Card hoverable={false}>
      {/* Progress Indicator */}
      <nav aria-label="Appointment request steps" className="mb-8">
        <ol className="grid grid-cols-3 gap-3">
          {STEPS.map((s) => {
            const active = step === s.number;
            const completed = step > s.number;
            return (
              <li key={s.number} className="flex flex-col gap-2">
                <div
                  className={cn(
                    "h-1.5 rounded-full transition-colors",
                    completed || active ? "bg-forest" : "bg-sage"
                  )}
                />
                <span
                  className={cn(
                    "text-[12px] font-medium",
                    active ? "text-forest-deep" : "text-ink-muted"
                  )}
                >
                  {s.number}. {s.label}
                </span>
              </li>
            );
          })}
        </ol>
      </nav>

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-crisis-border bg-crisis-bg p-4 text-[13px] text-crisis-ink"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Hidden Honeypot */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="appointment-website">Website</label>
          <input
            id="appointment-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        {/* STEP 1: CARE & FORMAT */}
        {step === 1 && (
          <div className="space-y-6">
            <Select
              label="Service of Interest (Optional)"
              placeholder="Not sure yet / Exploratory consultation"
              options={services.map((s) => ({ value: s.id, label: s.title }))}
              error={errors.serviceId?.message}
              {...register("serviceId")}
            />

            {clinicians.length > 0 && (
              <Select
                label="Preferred Clinician (Optional)"
                placeholder="No preference — match me with an available clinician"
                options={clinicians.map((c) => ({
                  value: c.id,
                  label: `${c.name} — ${c.title}`,
                }))}
                error={errors.clinicianId?.message}
                {...register("clinicianId")}
              />
            )}

            <fieldset className="space-y-2.5">
              <legend className="text-[13px] font-medium text-forest-deep">
                Consultation Format <span className="text-gold">*</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    value: "in_person" as const,
                    title: "In-Person Sanctuary Suite",
                    desc: "Private, quiet consultation room.",
                    icon: MapPin,
                  },
                  {
                    value: "online" as const,
                    title: "Online Telepsychiatry",
                    desc: "Encrypted video session from home.",
                    icon: Video,
                  },
                ].map((opt) => {
                  const selected = consultationType === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() =>
                        setValue("consultationType", opt.value, {
                          shouldValidate: true,
                        })
                      }
                      className={cn(
                        "flex items-start gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer",
                        selected
                          ? "border-forest bg-sage-low ring-1 ring-forest"
                          : "border-sage-border bg-surface-card hover:border-gold"
                      )}
                    >
                      <opt.icon
                        className="h-5 w-5 text-gold shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <div className="text-[14px] font-semibold text-forest-deep">
                          {opt.title}
                        </div>
                        <div className="text-[12px] text-ink-muted mt-0.5">
                          {opt.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              {errors.consultationType && (
                <p role="alert" className="text-[12px] text-crisis-ink font-medium">
                  {errors.consultationType.message}
                </p>
              )}
            </fieldset>

            <div className="flex justify-end pt-2">
              <Button type="button" variant="primary" size="lg" onClick={handleNext}>
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 2: PREFERRED SCHEDULE */}
        {step === 2 && (
          <div className="space-y-6">
            <Input
              type="date"
              label="Preferred Date"
              required
              error={errors.preferredDate?.message}
              {...register("preferredDate")}
            />

            <fieldset className="space-y-2.5">
              <legend className="text-[13px] font-medium text-forest-deep">
                Preferred Time Window <span className="text-gold">*</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { value: "morning" as const, label: "Morning", sub: "8:30 AM – 12:00 PM" },
                  { value: "afternoon" as const, label: "Afternoon", sub: "12:00 PM – 4:00 PM" },
                  { value: "evening" as const, label: "Evening", sub: "4:00 PM – 6:00 PM" },
                ].map((slot) => {
                  const selected = preferredTime === slot.value;
                  return (
                    <button
                      key={slot.value}
                      type="button"
                      onClick={() =>
                        setValue("preferredTime", slot.value, {
                          shouldValidate: true,
                        })
                      }
                      className={cn(
                        "rounded-xl border p-3.5 text-left transition-all cursor-pointer",
                        selected
                          ? "border-forest bg-sage-low ring-1 ring-forest"
                          : "border-sage-border bg-surface-card hover:border-gold"
                      )}
                    >
                      <div className="text-[14px] font-semibold text-forest-deep">
                        {slot.label}
                      </div>
                      <div className="text-[12px] text-ink-muted">{slot.sub}</div>
                    </button>
                  );
                })}
              </div>
              {errors.preferredTime && (
                <p role="alert" className="text-[12px] text-crisis-ink font-medium">
                  {errors.preferredTime.message}
                </p>
              )}
            </fieldset>

            <div>
              <Textarea
                label="Brief Note (Optional)"
                rows={3}
                maxLength={500}
                placeholder="Briefly share what brings you in or scheduling preferences..."
                hint="For your privacy, please avoid sharing detailed medical records or sensitive diagnostic history here."
                error={errors.note?.message}
                {...register("note")}
              />
              <div className="mt-1 text-right text-[11px] text-ink-muted">
                {noteValue.length} / 500
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setStep(1)}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </Button>
              <Button type="button" variant="primary" size="lg" onClick={handleNext}>
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT & CONSENT */}
        {step === 3 && (
          <div className="space-y-5">
            <Input
              label="Full Name"
              placeholder="Your full name"
              required
              error={errors.fullName?.message}
              {...register("fullName")}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                type="tel"
                label="Phone Number"
                placeholder="(973) 555-0123"
                hint="US number, or international with a leading +."
                required
                error={errors.phone?.message}
                {...register("phone")}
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

            <Select
              label="Preferred Contact Method"
              required
              options={[
                { value: "phone", label: "Phone Call" },
                { value: "whatsapp", label: "WhatsApp" },
                { value: "email", label: "Email" },
              ]}
              error={errors.preferredContact?.message}
              {...register("preferredContact")}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Select
                label="How did you hear about us? (Optional)"
                placeholder="Choose one"
                options={REFERRAL_SOURCES.map((r) => ({ value: r.value, label: r.label }))}
                error={errors.referralSource?.message}
                {...register("referralSource")}
              />
              {asksReferrerName && (
                <Input
                  label="Who referred you? (Optional)"
                  placeholder="Name or organization"
                  hint="Helps us thank the people who send patients our way."
                  error={errors.referralDetail?.message}
                  {...register("referralDetail")}
                />
              )}
            </div>

            <Checkbox
              label={
                <>
                  I consent to Chinova Psychiatry &amp; Wellness contacting me regarding this
                  appointment request in accordance with the{" "}
                  <Link
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-forest-deep hover:text-gold transition-colors font-medium"
                  >
                    Privacy Policy
                  </Link>
                  .
                </>
              }
              error={errors.consentGiven?.message}
              {...register("consentGiven")}
            />

            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-4 pt-3">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={() => setStep(2)}
                disabled={isSubmitting}
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back</span>
              </Button>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <span className="inline-flex items-center justify-center gap-1.5 text-[12px] text-ink-muted">
                  <Lock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  <span>Confidential handling</span>
                </span>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting..." : "Submit Request"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </form>
    </Card>
  );
}
