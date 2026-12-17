"use client";

import { portfolioData } from "@/constants/portfolioData";
import { useI18n } from "@/context/I18nContext";
import { ProjectCard } from "@/components/ui/ProjectCard";

export function ProjectsSection() {
  const { t } = useI18n();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="page-width projects-section">
      <div className="section-header-row">
        <h2 id="projects-heading" className="section-heading">{t.projects.heading}</h2>
        <p className="section-lead">{t.projects.description}</p>
      </div>
      <div id="project-list" className="project-list">
        {portfolioData.projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} priority={index === 0} />
        ))}
      </div>
    </section>
  );
}
