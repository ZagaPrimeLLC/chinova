"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button, Container } from "@/components/ui";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 w-full z-40 bg-cream/95 backdrop-blur-md border-b border-sage shadow-[var(--shadow-header)]">
      <Container className="flex items-center justify-between h-20">
        {/* Left: Brand Logo */}
        <Link
          href="/"
          aria-label={`${siteConfig.name} Home`}
          className="flex items-center shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <Image
            src="/images/chinova-logo.png"
            alt={`${siteConfig.name} Logo`}
            width={299}
            height={88}
            priority
            className="h-11 sm:h-12 w-auto object-contain mix-blend-multiply"
          />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {siteConfig.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-[14px] font-medium py-1 transition-colors duration-200",
                  active
                    ? "text-forest-deep border-b-2 border-gold"
                    : "text-ink-muted hover:text-forest-deep"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Button
            href="/book-appointment"
            variant="secondary"
            size="md"
            className="hidden sm:inline-flex"
          >
            Book an Appointment
          </Button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center rounded-full p-2.5 text-forest-deep hover:bg-sage transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-sage bg-cream px-5 py-5 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {siteConfig.nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-3 text-[15px] font-medium transition-colors",
                    active
                      ? "bg-sage text-forest-deep"
                      : "text-ink-muted hover:bg-sage/50 hover:text-forest-deep"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-sage">
              <Button
                href="/book-appointment"
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book an Appointment
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
