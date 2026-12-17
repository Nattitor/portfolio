"use client";

import { AlertCircle, Check, Copy, Mail } from "lucide-react";
import { useI18n } from "@/context/I18nContext";
import { useClipboard } from "@/hooks/useClipboard";
import { portfolioData } from "@/constants/portfolioData";

export function CopyEmailCard() {
  const { t } = useI18n();
  const { status, copyToClipboard } = useClipboard();
  const { email } = portfolioData.profile;

  const copyLabel = status === "copying"
    ? t.contact.copying
    : status === "copied"
      ? t.contact.copied
      : t.contact.copy;

  return (
    <div className="contact-primary">
      <h2 id="contact-heading" className="section-heading nocturne-heading">{t.contact.heading}</h2>
      <p className="contact-description">{t.contact.description}</p>
      <p className="contact-email">{email}</p>
      <div className="contact-actions">
        <button
          type="button"
          onClick={() => void copyToClipboard(email)}
          aria-disabled={status === "copying"}
          className="button-gold aria-disabled:cursor-wait aria-disabled:opacity-75"
        >
          {status === "copied" ? <Check aria-hidden="true" size={17} /> : <Copy aria-hidden="true" size={17} />}
          <span>{copyLabel}</span>
        </button>
        <a href={`mailto:${email}`} className="button-nocturne-secondary">
          <Mail aria-hidden="true" size={17} />
          <span>{t.contact.send}</span>
        </a>
      </div>
      <p role={status === "error" ? "alert" : "status"} aria-atomic="true" data-state={status} className="contact-status">
        {status === "error" && <AlertCircle aria-hidden="true" size={16} className="shrink-0" />}
        {status === "copied" ? t.contact.copiedStatus : status === "error" ? t.contact.error : ""}
      </p>
    </div>
  );
}
