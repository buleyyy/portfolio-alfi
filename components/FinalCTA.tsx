import Button from "@/components/ui/Button";
import { finalCta } from "@/lib/content";

export default function FinalCTA() {
  return (
    <section id="contact" className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden" style={{ borderTop: "1px solid var(--border-subtle)" }}>
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[760px] h-[380px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(closest-side, rgba(79,99,255,0.14), transparent)" }}
      />

      <div className="max-w-3xl mx-auto relative z-10 scroll-animate">
        <div
          className="hud-ticks relative rounded-[var(--radius-md)] px-6 py-14 md:px-16 md:py-20 text-center"
          style={{
            border: "1px solid var(--border-medium)",
            background:
              "radial-gradient(70% 90% at 50% 0%, rgba(79,141,253,0.14), transparent 70%), linear-gradient(180deg, rgba(14,17,36,0.9), rgba(9,11,26,0.95))",
            boxShadow: "0 30px 80px -30px rgba(60,90,255,0.35)",
          }}
        >
          <p className="meta inline-flex items-center gap-2.5" style={{ color: "var(--accent-cyan)" }}>
            <span className="w-1.5 h-1.5 rounded-full flow-node" style={{ background: "var(--accent-cyan)" }} />
            Contact
          </p>
          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-[1.08]">
            {finalCta.headline}
          </h2>
          <p className="mt-5 text-base md:text-lg" style={{ color: "var(--text-secondary)" }}>
            {finalCta.sub}
          </p>
          <div className="mt-10 flex justify-center">
            <Button href={finalCta.cta.href} external>
              {finalCta.cta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
