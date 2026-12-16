"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/context/I18nContext";
import { portfolioData } from "@/constants/portfolioData";

const navSectionIds = ["projects", "about", "contact"] as const;
const observedSectionIds = ["home", "projects", "about", "contact"] as const;

export function Navbar() {
  const { language, setLanguage, t } = useI18n();
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    function syncHash() {
      const hash = window.location.hash.slice(1);
      if (hash) setActiveSection(hash);
    }

    const elements = observedSectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    let frame = 0;
    function syncActiveSection() {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY <= 40) {
        setActiveSection("home");
        return;
      }
      if (maxScroll > 0 && window.scrollY >= maxScroll - 32) {
        setActiveSection("contact");
        return;
      }

      let current = "home";
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 160) {
          current = element.id;
        }
      }
      setActiveSection(current);
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(syncActiveSection);
    }

    syncHash();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">{t.common.skipToContent}</a>
      <header className="site-header">
        <div className="page-width site-header-inner">
          <div className="site-header-brand-row">
            <a
              href="#home"
              aria-label={`${portfolioData.profile.name} — ${t.nav.homeLabel}`}
              aria-current={activeSection === "home" ? "location" : undefined}
              onClick={() => setActiveSection("home")}
              className="brand-link"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 64 64"
                width={28}
                height={28}
                aria-hidden="true"
                className="shrink-0"
              >
                <rect x="2" y="2" width="60" height="60" rx="12" fill="var(--color-paper)" stroke="var(--color-rule)" strokeWidth="2" />
                <path d="M18 46V18h14m-14 14h11" fill="none" stroke="var(--color-ink)" strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter" />
                <path d="M47 22a11 11 0 0 0-11 11c0 7 5 12 11 12h4V34h-8" fill="none" stroke="var(--color-ink)" strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter" />
                <rect x="43" y="16" width="6" height="6" fill="var(--color-accent)" />
              </svg>
              <span className="brand-name">{portfolioData.profile.name}</span>
              <span className="brand-handle">@{portfolioData.profile.handle}</span>
            </a>

            <button
              type="button"
              onClick={() => setLanguage(language === "es" ? "en" : "es")}
              aria-label={t.nav.switchLanguage}
              lang={language === "es" ? "en" : "es"}
              className="lang-toggle lang-toggle-mobile"
            >
              {language === "es" ? "EN" : "ES"}
            </button>
          </div>

          <nav aria-label={t.nav.label} className="site-nav-row">
            {navSectionIds.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setActiveSection(id)}
                className={`header-nav-link${activeSection === id ? " header-nav-link-active" : ""}`}
              >
                {t.nav[id]}
              </a>
            ))}
            <span aria-hidden="true" className="header-nav-divider" />
            <button
              type="button"
              onClick={() => setLanguage(language === "es" ? "en" : "es")}
              aria-label={t.nav.switchLanguage}
              lang={language === "es" ? "en" : "es"}
              className="lang-toggle lang-toggle-desktop"
            >
              {language === "es" ? "EN" : "ES"}
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
