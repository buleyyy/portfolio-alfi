import Image from "next/image";
import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { hero } from "@/lib/content";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="grid-tech absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-40 w-[680px] h-[680px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(79,141,253,0.18), rgba(91,77,255,0.06) 60%, transparent)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-48 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(closest-side, rgba(91,77,255,0.16), transparent)" }}
      />

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-32 w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div
              className="rise meta inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full"
              style={{
                ...delay(0.05),
                border: "1px solid rgba(120,150,255,0.28)",
                background: "rgba(79,141,253,0.06)",
                color: "var(--text-secondary)",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full flow-node"
                style={{ background: "var(--accent-cyan)" }}
              />
              {hero.eyebrow}
            </div>

            <h1
              className="rise text-[2.5rem] sm:text-5xl lg:text-[3.6rem] font-bold uppercase tracking-[-0.01em] leading-[1.02]"
              style={delay(0.15)}
            >
              {hero.headline}{" "}
              <span className="gradient-text block">{hero.headlineAccent}</span>
            </h1>

            <p
              className="rise text-base md:text-lg leading-relaxed max-w-lg"
              style={{ ...delay(0.28), color: "var(--text-secondary)" }}
            >
              {hero.sub}
            </p>

            <div className="rise flex flex-wrap gap-4 pt-2" style={delay(0.4)}>
              <Button href={hero.ctaPrimary.href}>{hero.ctaPrimary.label}</Button>
              <Button href={hero.ctaSecondary.href} variant="secondary">
                {hero.ctaSecondary.label}
              </Button>
            </div>

            <p className="rise meta pt-2" style={delay(0.5)}>
              {hero.credibility}
            </p>
          </div>

          <div className="rise flex justify-center relative mt-4 md:mt-0 pb-6 md:pb-0" style={delay(0.25)}>
            <div
              aria-hidden="true"
              className="absolute -inset-10 pointer-events-none"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(79,141,253,0.32), rgba(91,77,255,0.12) 55%, transparent 75%)",
              }}
            />
            <div
              className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-square rounded-[var(--radius-md)] overflow-hidden p-px"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, rgba(120,160,255,0.85), rgba(91,77,255,0.25) 45%, rgba(56,214,255,0.7))",
                boxShadow: "0 30px 80px -30px rgba(60,90,255,0.55)",
              }}
            >
              <div className="hud-ticks relative w-full h-full rounded-[calc(var(--radius-md)-1px)] overflow-hidden">
                <Image
                  src="/profil.jpg"
                  alt="Alfi Fauzi"
                  fill
                  sizes="(min-width: 768px) 448px, 100vw"
                  className="object-cover"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 mix-blend-soft-light pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(160deg, rgba(79,141,253,0.28), rgba(91,77,255,0.2))",
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 px-5 pb-4 pt-12"
                  style={{ background: "linear-gradient(0deg, rgba(5,6,15,0.9), transparent)" }}
                >
                  <p className="meta" style={{ color: "var(--text-secondary)" }}>
                    Universitas Gunadarma · S1 Sistem Informasi
                  </p>
                </div>
              </div>
            </div>

            <div
              className="absolute -bottom-4 left-2 md:-bottom-6 md:-left-8 px-4 py-3 md:px-5 md:py-4 rounded-[var(--radius-sm)]"
              style={{
                background: "rgba(9,11,26,0.92)",
                border: "1px solid rgba(120,150,255,0.3)",
                boxShadow: "var(--shadow-lg), 0 0 30px -10px rgba(79,141,253,0.4)",
              }}
            >
              <p className="meta">GPA / 4.00</p>
              <p className="font-display text-3xl font-bold gradient-text leading-none mt-2">3.75</p>
            </div>

            <div
              className="absolute -top-4 right-2 md:-top-5 md:-right-6 flex items-center gap-2.5 px-3 py-2 md:px-4 md:py-2.5 rounded-[var(--radius-sm)]"
              style={{
                background: "rgba(9,11,26,0.92)",
                border: "1px solid rgba(120,150,255,0.3)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <span className="w-2 h-2 rounded-full flow-node" style={{ background: "#4ade80" }} />
              <span className="meta" style={{ color: "var(--text-primary)" }}>
                Open to opportunities
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-3 meta"
      >
        Scroll
        <span className="relative block w-px h-10 overflow-hidden" style={{ background: "var(--border-medium)" }}>
          <span
            className="scroll-cue absolute left-0 top-0 w-px h-4"
            style={{ background: "var(--accent-cyan)" }}
          />
        </span>
      </div>
    </section>
  );
}
