import SectionHeader from "@/components/ui/SectionHeader";
import { capabilities } from "@/lib/content";
import { FiCode, FiLayers, FiBarChart2, FiFigma } from "react-icons/fi";

const iconMap: Record<string, typeof FiCode> = {
  code: FiCode,
  layers: FiLayers,
  chart: FiBarChart2,
  figma: FiFigma,
};

export default function Capabilities() {
  return (
    <section id="services" className="relative py-24 md:py-32 px-6 md:px-10 overflow-hidden" style={{ borderTop: "1px solid var(--border-subtle)" }}>
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(closest-side, rgba(79,99,255,0.1), transparent)" }}
      />
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="What I Do"
          title={
            <>
              What I can <span className="gradient-text">build for you.</span>
            </>
          }
        />

        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {capabilities.map((c, i) => {
            const Icon = iconMap[c.icon] ?? FiCode;
            return (
              <div
                key={c.title}
                className={`scroll-animate delay-${(i % 4) * 100} surface rounded-[var(--radius-md)] p-8 card-lift relative overflow-hidden group`}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--dur-base)] pointer-events-none"
                  style={{ background: "radial-gradient(circle at 85% 10%, rgba(79,141,253,0.12), transparent 60%)" }}
                />
                <div
                  className="w-11 h-11 rounded-[var(--radius-sm)] flex items-center justify-center mb-5 relative z-10"
                  style={{
                    background: "rgba(79,141,253,0.08)",
                    border: "1px solid rgba(120,150,255,0.3)",
                    boxShadow: "0 0 22px rgba(79,141,253,0.15)",
                    color: "var(--accent-cyan)",
                  }}
                >
                  <Icon size={19} />
                </div>
                <h3 className="text-lg font-bold mb-3 relative z-10 tracking-tight">{c.title}</h3>
                <p className="text-sm leading-relaxed relative z-10" style={{ color: "var(--text-secondary)" }}>
                  {c.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
