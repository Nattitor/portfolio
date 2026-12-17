import { ArrowUpRight, Code2 } from "lucide-react";

export function ActionLink({
  href,
  type,
  label,
  accessibleLabel,
  emphasized,
}: {
  href: string;
  type: "primary" | "secondary";
  label: string;
  accessibleLabel: string;
  emphasized?: boolean;
}) {
  const isPrimaryStyle = emphasized ?? type === "primary";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={accessibleLabel}
      className={`project-action${isPrimaryStyle ? " project-action-primary" : ""}`}
    >
      {type === "secondary" && <Code2 aria-hidden="true" size={15} />}
      <span>{label}</span>
      <ArrowUpRight aria-hidden="true" size={15} />
    </a>
  );
}
