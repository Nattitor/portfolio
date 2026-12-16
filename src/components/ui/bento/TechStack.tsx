"use client";

import { useI18n } from "@/context/I18nContext";

export function TechStack() {
  const { t } = useI18n();

  return (
    <div className="stack-panel">
      <h3 id="stack-heading" className="stack-heading">{t.about.stackHeading}</h3>
      <div className="stack-groups" aria-labelledby="stack-heading">
        {t.about.stackGroups.map((group) => (
          <div key={group.title} className="stack-group">
            <p className="stack-group-title">{group.title}</p>
            <ul className="stack-list">
              {group.items.map((item) => (
                <li key={item} className="stack-item">{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
