"use client";

import { ArrowDown, Mail, MapPin } from "lucide-react";
import { CelestialArc } from "@/components/ui/CelestialArc";
import { LyraMark } from "@/components/ui/LyraMark";
import { portfolioData } from "@/constants/portfolioData";
import { useI18n } from "@/context/I18nContext";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="home" aria-labelledby="home-heading" className="hero-band">
      <CelestialArc variant="hero" />
      <div className="page-width hero-section">
        <div className="hero-grid">
        <div className="hero-identity">
          <h1 id="home-heading" className="hero-name">
            {portfolioData.profile.name}
          </h1>
          <div className="hero-meta">
            <span className="hero-meta-place">
              <MapPin aria-hidden="true" size={16} className="shrink-0 hero-meta-icon" />
              <span>{t.hero.location}</span>
              <span className="hero-timezone font-mono">{t.hero.timezone}</span>
            </span>
            <span aria-hidden="true" className="hero-meta-divider" />
            <span className="hero-availability">
              <span aria-hidden="true" className="availability-mark" />
              <span>{t.hero.availability}</span>
            </span>
          </div>
        </div>

        <div className="hero-lead-col">
          <p className="hero-description">{t.hero.statement}</p>
          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              <span>{t.hero.viewProjects}</span>
              <ArrowDown aria-hidden="true" size={17} />
            </a>
            <a href="#contact" className="button-secondary">
              <span>{t.hero.contact}</span>
              <Mail aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero-divider-row">
        <div aria-hidden="true" className="hero-divider-track">
          <span className="hero-meridian-tick hero-meridian-tick-start" />
          <div className="hero-divider">
            <span className="hero-divider-accent" />
            <span className="hero-shooting-star" />
          </div>
          <span className="hero-meridian-tick hero-meridian-tick-end" />
        </div>
        <LyraMark className="hero-lyra-mark" />
      </div>
      </div>
    </section>
  );
}
