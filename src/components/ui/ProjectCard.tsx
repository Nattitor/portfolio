"use client";

import Image from "next/image";
import type { Project } from "@/constants/portfolioData";
import { useI18n } from "@/context/I18nContext";
import { ActionLink } from "@/components/ui/ActionLink";
import { ProjectCover } from "@/components/ui/ProjectCover";

export function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { t } = useI18n();
  const content = t.projects.items[project.id];
  const titleId = `project-${project.id}-title`;

  return (
    <article aria-labelledby={titleId} className={`project-row project-${project.id}`}>
      <div className="project-plate">
        {project.image ? (
          <div className="project-plate-inner project-plate-dashboard">
            <Image
              src={project.image}
              alt={t.projects.imageAlt.replace("{title}", content.title)}
              fill
              priority={priority}
              sizes="(max-width: 899px) calc(100vw - 40px), 608px"
              className="object-contain object-center"
            />
          </div>
        ) : (
          <ProjectCover />
        )}
      </div>

      <div className="project-dossier">
        <div className="project-meta">
          <span>{content.category}</span>
          <span className="font-mono">{project.year}</span>
        </div>

        <h3 id={titleId} className="project-title">{content.title}</h3>
        <p className="project-description">{content.description}</p>

        <ul className="project-highlights">
          {content.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        {"note" in content && (
          <p className="project-note">{content.note}</p>
        )}

        <ul className="project-technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <div className="project-links">
          <ActionLink
            href={project.liveUrl}
            type="primary"
            label={t.projects.liveDemo}
            accessibleLabel={`${t.projects.liveDemo}: ${content.title} (${t.common.newTab})`}
          />
          <ActionLink
            href={project.repoUrl}
            type="secondary"
            label={t.projects.sourceCode}
            accessibleLabel={`${t.projects.sourceCode}: ${content.title} (${t.common.newTab})`}
          />
        </div>
      </div>
    </article>
  );
}
