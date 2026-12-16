import { CopyEmailCard } from "@/components/ui/bento/CopyEmailCard";
import { SocialLinksCard } from "@/components/ui/bento/SocialLinksCard";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="page-width contact-section">
      <div className="contact-layout">
        <CopyEmailCard />
        <SocialLinksCard />
      </div>
    </section>
  );
}
