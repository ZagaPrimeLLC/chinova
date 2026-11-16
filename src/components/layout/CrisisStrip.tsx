import { AlertTriangle } from "lucide-react";
import { getEffectiveSiteConfig } from "@/lib/db/cached";
import { Container } from "@/components/ui";

export async function CrisisStrip() {
  const effective = await getEffectiveSiteConfig();
  return (
    <section
      id="crisis-notice"
      aria-label="Crisis Emergency Protocol"
      className="bg-crisis-bg border-y border-crisis-border py-6"
    >
      <Container className="flex items-start sm:items-center gap-4 text-ink">
        <div className="w-10 h-10 rounded-full bg-crisis-badge flex items-center justify-center shrink-0 text-crisis-ink">
          <AlertTriangle className="h-5 w-5" aria-hidden="true" />
        </div>
        <p className="text-[13px] sm:text-[14px] leading-relaxed">
          <strong className="font-semibold text-crisis-ink block sm:inline sm:mr-1.5">
            Immediate Emergency Notice:
          </strong>
          {effective.crisisNotice}
        </p>
      </Container>
    </section>
  );
}
