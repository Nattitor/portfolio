"use client";

import { BioCard } from "@/components/ui/bento/BioCard";
import { TechStack } from "@/components/ui/bento/TechStack";
import { useI18n } from "@/context/I18nContext";

export function BentoSection() {
  const { t } = useI18n();

  return (
    <section id="about" aria-labelledby="about-heading" className="about-band">
      <div className="page-width about-section">
        <div className="section-header-row">
          <h2 id="about-heading" className="section-heading">{t.about.heading}</h2>
        </div>
        <div className="about-layout">
          <BioCard />
          <TechStack />
        </div>
      </div>
    </section>
  );
}
