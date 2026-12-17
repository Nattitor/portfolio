import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Original Vellura mark on a Starry Nocturne plate; never a fabricated UI screenshot.
export function ProjectCover({
  auth,
  ledger,
  cue,
}: {
  auth: string;
  ledger: string;
  cue: string;
}) {
  return (
    <div aria-hidden="true" className="project-plate-inner project-cover-vellura">
      <span className="specimen-corner specimen-corner-tl" />
      <span className="specimen-corner specimen-corner-tr" />
      <span className="specimen-corner specimen-corner-bl" />
      <span className="specimen-corner specimen-corner-br" />

      {auth && (
        <div className="project-cover-bar">
          <span className="project-cover-auth">{auth}</span>
        </div>
      )}

      <div className="project-cover-brand">
        <Image
          src="/images/projects/vellura-logo.svg"
          alt=""
          width={164}
          height={120}
          className="vellura-logo"
        />
        <span className="project-cover-wordmark">Vellura</span>
      </div>

      <div className="project-cover-ledger">
        <span>{ledger}</span>
        <span className="project-cover-cue">
          <span>{cue}</span>
          <ArrowUpRight aria-hidden="true" size={13} />
        </span>
      </div>
    </div>
  );
}
