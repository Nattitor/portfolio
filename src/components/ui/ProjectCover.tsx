import { ArrowUpRight } from "lucide-react";

// Official Augma Core display mark (viewBox 64x64 from public/images/projects/augma-logo.svg),
// rendered inline so currentColor inherits #060b14 over the #47a6ff brand ground in both themes.
export function ProjectCover({
  brand,
  cue,
}: {
  brand: "augma";
  cue: string;
}) {
  if (brand !== "augma") return null;

  return (
    <div aria-hidden="true" className="project-plate-inner">
      <div className="project-cover-augma">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-brand="augma-logo"
          className="augma-logo-svg"
        >
          <path d="M 4.6 33.4 A 27.5 27.5 0 1 1 58.2 40" />
          <path d="M 14.1 58.5 L 28 26.5 Q 32 17.3 36 26.5 L 41.2 38.5" />
          <path d="M 46.4 50.4 L 49.9 58.5" />
          <path d="M 11.7 36.9 A 21 21 0 1 1 52.7 35.2 C 50.8 46 36 47 19.1 47" />
          <circle cx="32" cy="36.5" r="3" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <span className="project-plate-cue">
        <span>{cue}</span>
        <ArrowUpRight aria-hidden="true" size={13} />
      </span>
    </div>
  );
}
