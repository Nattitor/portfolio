"use client";

import { useI18n } from "@/context/I18nContext";

export function BioCard() {
  const { t } = useI18n();

  return (
    <div className="about-narrative">
      <p className="bio-lead">{t.about.lead}</p>
      <p className="bio-description">{t.about.body}</p>
      <dl aria-label={t.about.factsLabel} className="facts-list">
        {t.about.facts.map((fact) => (
          <div key={fact.label} className="facts-row">
            <dt className="facts-term">{fact.label}</dt>
            <dd className="facts-value">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
