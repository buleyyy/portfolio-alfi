import SectionHeader from "@/components/ui/SectionHeader";
import { process } from "@/lib/content";

const HEX = "polygon(25% 4%, 75% 4%, 100% 50%, 75% 96%, 25% 96%, 0% 50%)";

export default function Process() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-10" style={{ borderTop: "1px solid var(--border-subtle)" }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeader eyebrow="How I Work" title="How a project runs." align="center" className="text-center" />

        <div className="mt-16 relative">
          {/* connecting line — desktop only */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-[10%] right-[10%] h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(120,150,255,0.5) 15%, rgba(56,214,255,0.5) 85%, transparent)",
            }}
          />

          <div className="grid md:grid-cols-5 gap-8 md:gap-4">
            {process.map((step, i) => (
              <div key={step.index} className={`scroll-animate delay-${(i % 4) * 100} relative text-center md:text-left`}>
                <div className="flex md:block items-center gap-4 md:gap-0">
                  <span
                    className="relative z-10 inline-flex w-12 h-12 shrink-0"
                    style={{
                      clipPath: HEX,
                      background:
                        "linear-gradient(160deg, rgba(120,160,255,0.85), rgba(91,77,255,0.3) 50%, rgba(56,214,255,0.75))",
                    }}
                  >
                    <span
                      className="absolute inset-px flex items-center justify-center font-mono text-xs font-semibold"
                      style={{
                        clipPath: HEX,
                        background: "var(--bg-elevated-2)",
                        color: "var(--accent-cyan)",
                      }}
                    >
                      {step.index}
                    </span>
                  </span>
                  <div className="md:mt-5">
                    <h3 className="text-sm font-bold uppercase tracking-[0.12em]">{step.title}</h3>
                    <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
