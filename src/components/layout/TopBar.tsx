import { Phone, MessageCircle, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getEffectiveSiteConfig } from "@/lib/db/cached";
import { Container } from "@/components/ui";

export async function TopBar() {
  const effective = await getEffectiveSiteConfig();
  return (
    <aside
      aria-label="Quick Contacts and Crisis Information"
      className="bg-forest text-cream border-b border-forest-soft text-[12px] py-2 relative z-50"
    >
      <Container className="flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-3.5 flex-wrap justify-center sm:justify-start">
          <a
            href={effective.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-gold-soft transition-colors duration-200"
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{effective.phoneDisplay}</span>
          </a>
          <span className="text-cream/30" aria-hidden="true">
            |
          </span>
          <a
            href={effective.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-gold-soft transition-colors duration-200"
          >
            <MessageCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>WhatsApp: {effective.whatsappDisplay}</span>
          </a>
        </div>

        <div className="hidden lg:flex items-center text-[11px] font-semibold uppercase tracking-[0.14em] text-sage/85">
          Confidential. Compassionate. Professional.
        </div>

        <div className="flex items-center">
          <a
            href="#crisis-notice"
            className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-forest-soft text-gold-soft hover:bg-gold-soft hover:text-forest-deep transition-all duration-200 text-[12px] font-medium"
          >
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{siteConfig.crisis.shortNotice}</span>
          </a>
        </div>
      </Container>
    </aside>
  );
}
