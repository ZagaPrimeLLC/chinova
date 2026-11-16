import { Suspense } from "react";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { CrisisStrip } from "@/components/layout/CrisisStrip";
import { Footer } from "@/components/layout/Footer";
import { Button, Container, Eyebrow, LotusDivider } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <TopBar />
      <Suspense fallback={<div className="h-20 bg-cream border-b border-sage" />}>
        <Header />
      </Suspense>
      <main className="flex-1 flex items-center py-20">
        <Container size="narrow" className="text-center">
          <Eyebrow className="mb-4">404 · Page Not Found</Eyebrow>
          <h1 className="font-serif text-[36px] sm:text-[48px] text-forest-deep font-normal leading-tight mb-4">
            This quiet corner could not be found.
          </h1>
          <p className="text-[16px] text-ink-muted max-w-lg mx-auto leading-relaxed mb-8">
            The page you were looking for may have moved or is no longer available.
            Let us guide you back to a calm starting point.
          </p>
          <LotusDivider className="my-8" />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/" variant="primary" size="lg">
              Return Home
            </Button>
            <Button href="/book-appointment" variant="secondary" size="lg">
              Book an Appointment
            </Button>
          </div>
        </Container>
      </main>
      <CrisisStrip />
      <Footer />
    </div>
  );
}
