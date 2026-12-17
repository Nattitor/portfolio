export type ProjectId = "dashboard" | "vellura" | "augma";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface Project {
  id: ProjectId;
  year: string;
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
  image: ProjectImage;
}

export const portfolioData = {
  profile: {
    name: "Freddy Guerra",
    handle: "Nattitor",
    url: "https://nattitor-portfolio.vercel.app",
    email: "Ryufg.100@gmail.com",
    githubUrl: "https://github.com/Nattitor",
    linkedinUrl: "https://linkedin.com/in/Nattitor",
  },
  projects: [
    {
      id: "dashboard",
      year: "2026",
      technologies: ["Next.js", "TypeScript", "SQLite", "Tailwind CSS"],
      liveUrl: "https://nattitor-dashboard.vercel.app/",
      repoUrl: "https://github.com/Nattitor/b2b-dashboard",
      image: {
        src: "/images/projects/nattitor-operations.webp",
        width: 1280,
        height: 800,
      },
    },
    {
      id: "vellura",
      year: "2026",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      liveUrl: "https://vellura-ai.vercel.app/",
      repoUrl: "https://github.com/Nattitor/Vellura",
      image: {
        src: "/images/projects/vellura-preview.webp",
        width: 1280,
        height: 800,
      },
    },
    {
      id: "augma",
      year: "2026",
      technologies: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      liveUrl: "https://augma-project.nattitor.workers.dev",
      repoUrl: "https://github.com/Nattitor/augma-project",
      image: {
        src: "/images/projects/augma-preview.webp",
        width: 1280,
        height: 800,
      },
    },
  ] satisfies Project[],
};
