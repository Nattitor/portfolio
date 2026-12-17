"use client";

import Image from "next/image";
import { ArrowUpRight, Lock } from "lucide-react";
import type { Project } from "@/constants/portfolioData";
import { useI18n } from "@/context/I18nContext";
import { ActionLink } from "@/components/ui/ActionLink";
import { ProjectCover } from "@/components/ui/ProjectCover";

export function ProjectCard({
  project,
  index,
  priority = false,
}: {
  project: Project;
  index: number;
  priority?: boolean;
}) {
  const { t } = useI18n();
  const content = t.projects.items[project.id];
  const titleId = `project-${project.id}-title`;
  const plateNumber = String(index + 1).padStart(2, "0");
  const isGated = "note" in content;
  const plateHref = isGated ? project.repoUrl : project.liveUrl;
  const plateLabel = (isGated ? t.projects.inspectRepoSpecimen : t.projects.openSpecimen).replace(
    "{title}",
    content.title
  );

  return (
    <article aria-labelledby={titleId} className={`project-row project-${project.id}`}>
      <div className="project-plate">
        <a
          href={plateHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${plateLabel} (${t.common.newTab})`}
          className="project-plate-link"
        >
          {project.image ? (
            <div className="project-plate-inner">
              <div className="project-plate-dashboard">
                <Image
                  src={project.image}
                  alt={t.projects.imageAlt.replace("{title}", content.title)}
                  width={608}
                  height={307}
                  priority={priority}
                  sizes="(max-width: 639px) calc(100vw - 32px), 608px"
                  className="project-dashboard-img"
                />
              </div>
              <span aria-hidden="true" className="project-plate-cue">
                <span>{t.projects.plateCueDemo}</span>
                <ArrowUpRight aria-hidden="true" size={13} />
              </span>
            </div>
          ) : (
            <ProjectCover
              auth={"specimenAuth" in content ? content.specimenAuth : ""}
              ledger={"specimenLedger" in content ? content.specimenLedger : ""}
              cue={t.projects.plateCueCode}
            />
          )}
        </a>
      </div>

      <div className="project-dossier">
        <div className="project-meta">
          <span className="project-meta-title">
            <span className="project-plate-index">{plateNumber}</span>
            <span>{content.category}</span>
          </span>
          <span className="font-mono">{project.year}</span>
        </div>

        <h3 id={titleId} className="project-title">{content.title}</h3>
        <p className="project-description">{content.description}</p>

        <ul className="project-highlights">
          {content.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <ul className="project-technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <div className="project-footer">
          <div className="project-links">
            <span className="project-gated-cluster">
              <ActionLink
                href={project.liveUrl}
                type="primary"
                label={t.projects.liveDemo}
                accessibleLabel={`${t.projects.liveDemo}: ${content.title} (${t.common.newTab})`}
              />
              {isGated && "note" in content && (
                <span className="project-note">
                  <Lock aria-hidden="true" size={14} className="shrink-0 project-note-icon" />
                  <span>{content.note}</span>
                </span>
              )}
            </span>
            <ActionLink
              href={project.repoUrl}
              type="secondary"
              label={t.projects.sourceCode}
              accessibleLabel={`${t.projects.sourceCode}: ${content.title} (${t.common.newTab})`}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
