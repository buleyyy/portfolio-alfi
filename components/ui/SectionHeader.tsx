interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  sub?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  sub,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`scroll-animate max-w-2xl ${alignCls} ${className}`}>
      <div className="inline-flex items-center gap-3">
        <span
          className="h-px w-8"
          style={{ background: "linear-gradient(90deg, var(--accent-cyan), transparent)" }}
        />
        <span className="meta" style={{ color: "var(--accent-cyan)", letterSpacing: "0.22em" }}>
          {eyebrow}
        </span>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight leading-[1.05]">
        {title}
      </h2>
      {sub && (
        <p className="mt-4 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
          {sub}
        </p>
      )}
    </div>
  );
}
