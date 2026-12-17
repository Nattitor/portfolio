import { CelestialArc } from "@/components/ui/CelestialArc";
import { CopyEmailCard } from "@/components/ui/bento/CopyEmailCard";
import { SocialLinksCard } from "@/components/ui/bento/SocialLinksCard";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="nocturne-band contact-band">
      <CelestialArc variant="nocturne" />
      <div className="page-width contact-section">
        <div aria-hidden="true" className="nocturne-lead-rule" />
        <div className="contact-layout">
          <CopyEmailCard />
          <SocialLinksCard />
        </div>
      </div>
    </section>
  );
}
