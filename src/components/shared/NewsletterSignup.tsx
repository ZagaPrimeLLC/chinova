"use client";

import { useActionState, useEffect, useRef } from "react";
import { subscribeToNewsletter, type NewsletterActionState } from "@/lib/actions/newsletter";
import { Button, Input } from "@/components/ui";

const initialState: NewsletterActionState = { status: "idle" };

export function NewsletterSignup({
  title = "Quiet reflections, never noise.",
  description = "Receive occasional notes on mental well-being, sleep, and practice updates. Unsubscribe anytime.",
}: {
  title?: string;
  description?: string;
}) {
  const [state, formAction, isPending] = useActionState(
    subscribeToNewsletter,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <div className="rounded-[20px] border border-sage-border bg-surface-card p-6 sm:p-8 shadow-[var(--shadow-sanctuary)]">
      <div className="max-w-xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-muted mb-2">
          Journal &amp; Updates
        </p>
        <h3 className="font-serif text-[24px] sm:text-[26px] text-forest-deep font-normal mb-2">
          {title}
        </h3>
        <p className="text-[14px] text-ink-muted leading-relaxed mb-5">
          {description}
        </p>

        <form
          ref={formRef}
          action={formAction}
          className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-start"
        >
          <div className="flex-1">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <Input
              id="newsletter-email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              disabled={isPending}
              error={state.status === "error" ? state.message : undefined}
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            disabled={isPending}
            className="sm:h-[44px]"
          >
            {isPending ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>

        {state.status === "success" && state.message && (
          <p
            role="status"
            className="mt-3 text-[13px] font-medium text-forest"
          >
            {state.message}
          </p>
        )}
      </div>
    </div>
  );
}
