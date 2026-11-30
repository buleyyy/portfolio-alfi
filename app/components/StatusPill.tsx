import type { ProjectStatus } from "../site-config";

export default function StatusPill({
  status,
  className = "",
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const inProgress = status === "In Progress";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border bg-white/90 px-2.5 py-1 font-label text-label-sm backdrop-blur ${
        inProgress
          ? "border-light-tertiary/30 text-light-tertiary"
          : "border-royal-blue/30 text-royal-blue"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${inProgress ? "bg-light-tertiary" : "bg-royal-blue"}`}
      />
      {status}
    </span>
  );
}
