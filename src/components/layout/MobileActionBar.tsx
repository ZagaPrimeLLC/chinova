import Link from "next/link";
import { Phone, MessageCircle, Calendar } from "lucide-react";
import { siteConfig } from "@/config/site";

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick Mobile Actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-cream/95 backdrop-blur-md border-t border-sage-border shadow-[0_-6px_20px_rgba(15,74,51,0.08)]"
    >
      <div className="grid grid-cols-3 divide-x divide-sage-border h-16">
        <a
          href={siteConfig.contact.phoneHref}
          className="flex flex-col items-center justify-center gap-1 text-forest-deep hover:bg-sage/40 transition-colors text-[12px] font-medium"
        >
          <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 text-forest-deep hover:bg-sage/40 transition-colors text-[12px] font-medium"
        >
          <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/book-appointment"
          className="flex flex-col items-center justify-center gap-1 bg-forest text-cream hover:bg-forest-hover transition-colors text-[12px] font-medium"
        >
          <Calendar className="h-4 w-4 text-gold-soft" aria-hidden="true" />
          <span>Book</span>
        </Link>
      </div>
    </div>
  );
}
