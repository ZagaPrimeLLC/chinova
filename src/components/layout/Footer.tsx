import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Printer, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getEffectiveSiteConfig } from "@/lib/db/cached";
import { Container } from "@/components/ui";

export async function Footer() {
  const effective = await getEffectiveSiteConfig();
  return (
    <footer className="bg-sage border-t border-sage-border text-ink w-full pb-20 md:pb-0">
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-sage-border">
          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" aria-label={`${siteConfig.name} Home`} className="mb-5">
              <Image
                src="/images/chinova-logo.png"
                alt={`${siteConfig.name} Logo`}
                width={299}
                height={88}
                className="h-11 w-auto object-contain mix-blend-multiply"
              />
            </Link>
            <p className="font-serif text-[16px] text-forest-deep italic mb-3">
              {siteConfig.tagline}
            </p>
            <p className="text-[13px] text-ink-muted leading-relaxed mb-6 max-w-sm">
              Chinova Psychiatry &amp; Wellness is a private outpatient practice
              dedicated to discreet, unhurried, and evidence-grounded psychiatric care.
            </p>
            <div className="inline-flex items-center gap-2 bg-cream px-3.5 py-2 rounded-lg border border-sage-border text-[12px] text-ink-muted">
              <ShieldCheck className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
              <span>Confidential &amp; Privacy-First Practice</span>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-[20px] text-forest-deep mb-4 font-medium">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {[...siteConfig.nav, ...siteConfig.footerExtraLinks].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-muted hover:text-forest-deep transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Services (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-[20px] text-forest-deep mb-4 font-medium">
              Clinical Services
            </h3>
            <ul className="space-y-2.5 text-[14px]">
              {siteConfig.footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-ink-muted hover:text-forest-deep transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sanctuary & Contact Details (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-[20px] text-forest-deep mb-4 font-medium">
              Sanctuary Suites
            </h3>
            <address className="not-italic text-[14px] space-y-3 text-ink-muted">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {effective.addressLine1}
                  <br />
                  {effective.addressLine2}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <a
                  href={effective.phoneHref}
                  className="hover:text-forest-deep transition-colors"
                >
                  {effective.phoneDisplay}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Printer className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                <span>Secure Fax: {effective.faxDisplay}</span>
              </p>
              <div className="pt-3 text-[12px] border-t border-sage-border text-ink-muted space-y-1">
                <div className="font-semibold text-forest-deep">Practice Hours</div>
                <div>{effective.weekdaysHours}</div>
                <div>{effective.weekendHours}</div>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Sub-Footer */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-ink-muted">
          <p className="text-center md:text-left">
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5 flex-wrap justify-center">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-forest-deep transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
