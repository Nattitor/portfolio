"use client";

import { ArrowDown, MapPin } from "lucide-react";
import { useI18n } from "@/context/I18nContext";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="home" aria-labelledby="home-heading" className="page-width hero-section">
      <div className="hero-grid">
        <div className="hero-identity">
          <h1 id="home-heading" className="hero-name">
            Freddy Guerra
          </h1>
          <p className="hero-meta">
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" size={16} className="shrink-0 text-accent" />
              <span>{t.hero.location}</span>
            </span>
            <span aria-hidden="true" className="meta-separator">·</span>
            <span className="font-mono text-ink-secondary">{t.hero.timezone}</span>
            <span aria-hidden="true" className="meta-separator">·</span>
            <span className="hero-availability">
              <span aria-hidden="true" className="availability-mark" />
              <span>{t.hero.availability}</span>
            </span>
          </p>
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
              <ArrowDown aria-hidden="true" size={17} />
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="hero-divider">
        <span className="hero-divider-accent" />
      </div>
    </section>
  );
}
