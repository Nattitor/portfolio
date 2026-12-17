"use client";

import { useI18n } from "@/context/I18nContext";

export function TechStack() {
  const { t } = useI18n();

  return (
    <div className="stack-panel">
      <h3 id="stack-heading" className="stack-heading">{t.about.principlesHeading}</h3>
      <ul aria-labelledby="stack-heading" className="practice-list">
        {t.about.principles.map((item) => (
          <li key={item.title} className="practice-item">
            <h4 className="practice-title">{item.title}</h4>
            <p className="practice-detail">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
