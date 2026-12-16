import { Suspense, type ReactNode } from "react";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { TopBar } from "@/components/layout/TopBar";
import { Header } from "@/components/layout/Header";
import { CrisisStrip } from "@/components/layout/CrisisStrip";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { CookieNotice } from "@/components/layout/CookieNotice";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { SiteTracker } from "@/components/layout/SiteTracker";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-[14px] focus:font-medium focus:text-cream focus:shadow-lg"
      >
        Skip to main content
      </a>
      <TopBar />
      <Suspense fallback={<div className="h-20 bg-cream border-b border-sage" />}>
        <Header />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <CrisisStrip />
      <Footer />
      <MobileActionBar />
      <ScrollToTop />
      <CookieNotice />
      <SiteTracker />
      <ScrollProgress />
      <SmoothScroll />
    </div>
  );
}
