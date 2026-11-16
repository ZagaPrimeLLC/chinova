"use client";

import { useEffect } from "react";
import { Button, Container, Eyebrow } from "@/components/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error boundary:", error.digest ?? "unknown");
  }, [error.digest]);

  return (
    <main className="min-h-[70vh] flex items-center bg-cream py-20">
      <Container size="narrow" className="text-center">
        <Eyebrow className="mb-4">Temporary Interruption</Eyebrow>
        <h1 className="font-serif text-[32px] sm:text-[42px] text-forest-deep font-normal mb-4">
          Something unexpected happened.
        </h1>
        <p className="text-[16px] text-ink-muted max-w-md mx-auto leading-relaxed mb-8">
          We apologize for the interruption. You can try loading this page again or
          return to the home page.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button onClick={reset} variant="primary" size="lg">
            Try Again
          </Button>
          <Button href="/" variant="secondary" size="lg">
            Return Home
          </Button>
        </div>
      </Container>
    </main>
  );
}
