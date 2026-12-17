"use client";

import { ArrowUp } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { portfolioData } from "@/constants/portfolioData";

const currentYear = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Argentina/Buenos_Aires",
  year: "numeric",
}).format(new Date());

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="nocturne-band site-footer-band">
      <div className="page-width site-footer">
        <div className="footer-copy">
          <span>© {currentYear} {portfolioData.profile.name}</span>
          <span aria-hidden="true" className="footer-sep">·</span>
          <span>{t.footer.rights}</span>
          <span aria-hidden="true" className="footer-sep">·</span>
          <span className="footer-colophon" lang="en">α Lyrae · 18h 36m +38° 47′</span>
        </div>
        <a href="#home" className="footer-top-link">
          <span>{t.footer.backToTop}</span>
          <ArrowUp aria-hidden="true" size={15} />
        </a>
      </div>
    </footer>
  );
}
