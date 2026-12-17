"use client";

import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { useTheme } from "@/context/ThemeContext";
import { portfolioData } from "@/constants/portfolioData";

const navSectionIds = ["projects", "about", "contact"] as const;
const observedSectionIds = ["home", "projects", "about", "contact"] as const;

export function Navbar() {
  const { language, setLanguage, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isStaticHeader, setIsStaticHeader] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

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

      const contactElement = document.getElementById("contact");
      if (
        maxScroll > 0 &&
        window.scrollY >= maxScroll - 8 &&
        contactElement &&
        contactElement.getBoundingClientRect().top <= window.innerHeight * 0.65
      ) {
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

    if (window.location.hash) {
      syncHash();
    } else {
      syncActiveSection();
    }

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

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateHeaderFlow = () => {
      setIsStaticHeader(header.offsetHeight > 88);
    };

    updateHeaderFlow();
    const observer = new ResizeObserver(updateHeaderFlow);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  const nextLanguage = language === "es" ? "en" : "es";
  const langActionLabel = language === "es" ? t.nav.switchToEnglish : t.nav.switchToSpanish;
  const themeActionLabel = theme === "dark" ? t.nav.switchToLight : t.nav.switchToDark;

  return (
    <>
      <a href="#main-content" className="skip-link">{t.common.skipToContent}</a>
      <header ref={headerRef} className={`site-header${isStaticHeader ? " site-header-static" : ""}`}>
        <div className="page-width site-header-inner">
          <a
            href="#home"
            aria-label={`${portfolioData.profile.name} — ${t.nav.homeLabel}`}
            aria-current={activeSection === "home" ? "location" : undefined}
            onClick={() => setActiveSection("home")}
            className={`brand-link${activeSection === "home" ? " brand-link-active" : ""}`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 64 64"
              width={28}
              height={28}
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="2"
                y="2"
                width="60"
                height="60"
                rx="12"
                fill="var(--bg-canvas)"
                className="brand-monogram-frame"
              />
              <path d="M18 46V18h14m-14 14h11" fill="none" stroke="var(--text-primary)" strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter" />
              <path d="M47 22a11 11 0 0 0-11 11c0 7 5 12 11 12h4V34h-8" fill="none" stroke="var(--text-primary)" strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter" />
              <rect x="42" y="15" width="6" height="6" fill="var(--accent-link)" />
              <rect x="49" y="11" width="3.5" height="3.5" fill="var(--accent-gold)" />
            </svg>
            <span className="brand-name">{portfolioData.profile.name}</span>
            <span className="brand-handle">@{portfolioData.profile.handle}</span>
          </a>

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
          </nav>

          <span aria-hidden="true" className="header-nav-divider" />

          <div className="header-controls">
            <button
              type="button"
              data-control="theme-toggle"
              aria-pressed={theme === "dark"}
              aria-label={themeActionLabel}
              title={themeActionLabel}
              onClick={toggleTheme}
              className="header-utility-btn"
            >
              {theme === "dark" ? (
                <Sun aria-hidden="true" size={17} className="theme-toggle-icon-dark" />
              ) : (
                <Moon aria-hidden="true" size={17} />
              )}
            </button>
            <button
              type="button"
              data-control="lang-toggle"
              lang={nextLanguage}
              aria-label={langActionLabel}
              title={langActionLabel}
              onClick={() => setLanguage(nextLanguage)}
              className="header-utility-btn"
            >
              {nextLanguage.toUpperCase()}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
