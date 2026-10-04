"use client";

import { useState } from "react";
import { type Project } from "@/lib/content";
import ProjectVisual from "@/components/ProjectVisual";
import AliNurseryGallery from "@/components/AliNurseryGallery";
import { FiUsers, FiClipboard, FiBarChart2, FiPlus, FiExternalLink } from "react-icons/fi";

const aliNurseryFeatures = [
  {
    icon: FiUsers,
    title: "Customer Ordering Flow",
    desc: "Customers can securely log in, browse products, view real-time stock availability, complete checkout, and track their orders from a single web interface.",
  },
  {
    icon: FiClipboard,
    title: "Admin Order Management",
    desc: "Administrators verify payments, manage incoming orders, update order status, and monitor inventory through a centralized dashboard.",
  },
  {
    icon: FiBarChart2,
    title: "Sales Reporting",
    desc: "The system generates structured sales reports with Excel export functionality to support operational monitoring and business decision-making.",
  },
];

const kindLabel: Record<Project["kind"], string> = {
  system: "Digital System",
  data: "Data & Analytics",
  brand: "Brand & Experience",
};

function StackChips({ stack }: { stack: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((t) => (
        <span
          key={t}
          className="font-mono text-[11px] px-2.5 py-1 rounded-[4px]"
          style={{
            background: "rgba(79,141,253,0.06)",
            color: "var(--text-secondary)",
            border: "1px solid var(--border-medium)",
          }}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export default function ProjectCard({
  project,
  reverse,
}: {
  project: Project;
  reverse?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const isAliNursery = project.slug === "ali-nursery";

  return (
    <article
      className={`scroll-animate rounded-[var(--radius-lg)] overflow-hidden card-lift ${
        project.kind === "brand" ? "surface-raised" : "surface"
      }`}
    >
      {/* ===== Top: visual + copy, side by side ===== */}
      <div className="grid md:grid-cols-2 gap-0 md:gap-6 items-center">
        <div className={`relative p-4 md:p-6 md:self-stretch ${reverse ? "md:order-2" : ""}`}>
          <div
            aria-hidden="true"
            className="absolute inset-8 rounded-full blur-3xl opacity-60 pointer-events-none"
            style={{
              background:
                "radial-gradient(closest-side, rgba(79,141,253,0.28), rgba(91,77,255,0.12) 60%, transparent)",
            }}
          />
          <div className="img-frame hud-ticks relative aspect-[16/10] md:aspect-auto md:h-full md:min-h-[300px] rounded-[var(--radius-md)] overflow-hidden">
            <ProjectVisual kind={project.kind} image={project.image} imagePosition={project.imagePosition} name={project.name} />
          </div>
        </div>

        <div className="p-7 md:p-10 md:pl-6 space-y-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span
              className="meta px-2.5 py-1 rounded-[4px]"
              style={{ border: "1px solid var(--border-medium)" }}
            >
              {kindLabel[project.kind]}
            </span>
            {project.status && (
              <span className="meta inline-flex items-center gap-2">
                <span
                  className="w-1.5 h-1.5 rounded-full flow-node"
                  style={{ background: "var(--accent-cyan)" }}
                />
                {project.status}
              </span>
            )}
          </div>

          <div>
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-[1.05]">
              {project.name}
            </h3>
            <p className="text-sm mt-2" style={{ color: "var(--accent-blue)" }}>
              {project.tagline}
            </p>
          </div>

          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {project.problem}
          </p>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="btn-outline meta cursor-pointer inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[var(--radius-sm)]"
            style={{
              color: "var(--text-primary)",
              border: "1px solid var(--border-medium)",
              background: "rgba(79,141,253,0.05)",
            }}
          >
            <span
              className="w-4 h-4 rounded-full flex items-center justify-center transition-transform duration-[var(--dur-fast)]"
              style={{
                border: "1px solid var(--border-medium)",
                transform: open ? "rotate(45deg)" : "none",
              }}
            >
              <FiPlus size={10} />
            </span>
            {open ? "Hide case study" : "View case study"}
          </button>

          <StackChips stack={project.stack} />
        </div>
      </div>

      {/* ===== Expanded case study: full width below ===== */}
      {open && (
        <div
          className="px-7 md:px-10 pb-8 md:pb-10 pt-8 space-y-10"
          style={{
            borderTop: "1px solid var(--border-subtle)",
            animation: "fadeIn var(--dur-base) var(--ease-out)",
          }}
        >
          {/* Feature / system cards */}
          {isAliNursery ? (
            <div className="grid sm:grid-cols-3 gap-4">
              {aliNurseryFeatures.map((f) => (
                <div
                  key={f.title}
                  className="rounded-[var(--radius-md)] p-5 card-lift"
                  style={{
                    background: "var(--bg-elevated-2)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-[var(--radius-sm)] flex items-center justify-center mb-4"
                    style={{
                      background: "rgba(79,141,253,0.08)",
                      border: "1px solid rgba(120,150,255,0.3)",
                      color: "var(--accent-cyan)",
                    }}
                  >
                    <f.icon size={16} />
                  </div>
                  <h4 className="text-sm font-bold">{f.title}</h4>
                  <p className="text-xs mt-2 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "Solution", body: project.solutionSolution },
                { title: "Role", body: project.role },
                { title: "Outcome", body: project.outcome },
              ].map((f) => (
                <div
                  key={f.title}
                  className="rounded-[var(--radius-md)] p-5 card-lift sm:col-span-1 md:col-span-1"
                  style={{
                    background: "var(--bg-elevated-2)",
                    border: "1px solid var(--border-subtle)",
                  }}
                >
                  <p className="meta mb-2" style={{ color: "var(--accent-cyan)" }}>
                    {f.title}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                    {f.body}
                  </p>
                </div>
              ))}
              <div
                className="rounded-[var(--radius-md)] p-5 card-lift"
                style={{
                  background: "var(--bg-elevated-2)",
                  border: "1px solid var(--border-subtle)",
                }}
              >
                <p className="meta mb-2" style={{ color: "var(--accent-cyan)" }}>
                  System
                </p>
                <ul className="space-y-1">
                  {project.system.slice(0, 3).map((s) => (
                    <li key={s} className="text-xs flex gap-1.5" style={{ color: "var(--text-secondary)" }}>
                      <span style={{ color: "var(--accent-violet)" }}>—</span>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {isAliNursery && (
            <div className="space-y-4">
              <div>
                <p className="meta mb-1.5" style={{ color: "var(--accent-cyan)" }}>
                  Solution
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.solutionSolution}
                </p>
              </div>
              <div>
                <p className="meta mb-1.5" style={{ color: "var(--accent-cyan)" }}>
                  Role
                </p>
                <p className="text-sm" style={{ color: "var(--text-secondary)" }}>{project.role}</p>
              </div>
              <div>
                <p className="meta mb-1.5" style={{ color: "var(--accent-cyan)" }}>
                  Outcome
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                  {project.outcome}
                </p>
              </div>
            </div>
          )}

          {/* Tech stack */}
          <div>
            <p className="meta mb-3" style={{ color: "var(--accent-cyan)" }}>
              Tech Stack
            </p>
            <StackChips stack={project.stack} />
          </div>

          {/* Reports link — Drive folder, only if provided */}
          {project.reportsLink && (
            <div>
              <a
                href={project.reportsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline meta inline-flex items-center gap-2 px-4 py-2.5 rounded-[var(--radius-sm)]"
                style={{
                  background: "var(--bg-elevated-2)",
                  border: "1px solid var(--border-medium)",
                  color: "var(--text-primary)",
                }}
              >
                <FiExternalLink size={14} />
                View Reports on Drive
              </a>
            </div>
          )}

          {/* Project preview gallery — Ali Nursery only, real screenshots */}
          {isAliNursery && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: "var(--accent-cyan)" }}
                />
                <p className="meta" style={{ color: "var(--text-primary)" }}>
                  Project Preview
                </p>
              </div>
              <AliNurseryGallery />
            </div>
          )}
        </div>
      )}
    </article>
  );
}
