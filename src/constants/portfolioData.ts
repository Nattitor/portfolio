export interface Project {
  id: "dashboard" | "vellura";
  year: string;
  technologies: string[];
  liveUrl: string;
  repoUrl: string;
  image?: string;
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
      technologies: ["Next.js", "TypeScript", "Supabase", "Recharts", "Tailwind CSS"],
      liveUrl: "https://nattitor-dashboard.vercel.app/",
      repoUrl: "https://github.com/Nattitor/b2b-dashboard",
      image: "/images/projects/nattitor-dashboard.webp",
    },
    {
      id: "vellura",
      year: "2026",
      technologies: ["Next.js", "React", "TypeScript", "Supabase", "Tailwind CSS"],
      liveUrl: "https://vellura-ai.vercel.app/",
      repoUrl: "https://github.com/Nattitor/Vellura",
    },
  ] satisfies Project[],
};
