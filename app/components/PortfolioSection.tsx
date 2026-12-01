"use client";

import { useMemo, useState } from "react";
import {
  filterCount,
  portfolioEntries,
  type FilterKey,
  type PortfolioEntry,
} from "../site-config";
import { reveal } from "../motion";
import { FolderIcon } from "./Icons";
import OrganizationCard from "./OrganizationCard";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import TopoLines from "./TopoLines";

const filterOptions: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Work" },
  { key: "projects", label: "Projects" },
  { key: "coursework", label: "Coursework" },
  { key: "organizations", label: "Organizations" },
  { key: "certificates", label: "Certificates" },
];

export default function PortfolioSection({
  filter,
  onChange,
}: {
  filter: FilterKey;
  onChange: (filter: FilterKey) => void;
}) {
  const [selected, setSelected] = useState<PortfolioEntry | null>(null);
  const entries = useMemo(() => portfolioEntries(filter), [filter]);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-light-background px-page-margin py-section text-light-on-background lg:py-section-lg"
    >
      <TopoLines
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.45]"
        stroke="#C3C6D7"
      />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-royal-blue/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col items-center gap-gutter-md text-center">
          <span
            {...reveal("up", 0)}
            className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-1.5 font-label text-label-sm uppercase tracking-[0.22em] text-royal-blue"
          >
            <FolderIcon className="h-4 w-4" />
            Portfolio
          </span>
          <h2
            {...reveal("up", 90)}
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background text-balance"
          >
            Selected work, built end to end
          </h2>
          <p
            {...reveal("up", 180)}
            className="max-w-2xl font-body text-body-lg text-light-on-surface-variant text-balance"
          >
            Full-stack systems, brand and product work, applied coursework, and
            leadership — each card opens the full story. Pick a folder above to
            filter.
          </p>
        </div>

        {/* Filter pills */}
        <div
          {...reveal("up", 240)}
          role="tablist"
          aria-label="Filter kategori karya"
          className="mt-10 flex flex-wrap items-center justify-center gap-2"
        >
          {filterOptions.map((option) => {
            const active = filter === option.key;
            return (
              <button
                key={option.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChange(option.key)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-label text-label-lg transition-all duration-200 sm:px-5 ${
                  active
                    ? "border-royal-blue bg-royal-blue text-on-royal-blue shadow-lg shadow-royal-blue/20"
                    : "border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant hover:border-royal-blue/50 hover:text-royal-blue"
                }`}
              >
                {option.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-label-sm ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-light-surface-container text-light-on-surface-variant"
                  }`}
                >
                  {filterCount(option.key)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-gutter-lg sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry, index) => (
            <div
              key={`${filter}-${entry.slug}`}
              {...reveal("up", (index % 3) * 90)}
              className="h-full"
            >
              {entry.kind === "project" ? (
                <ProjectCard
                  project={entry.project}
                  onOpen={() => setSelected(entry)}
                />
              ) : (
                <OrganizationCard
                  organization={entry.organization}
                  onOpen={() => setSelected(entry)}
                />
              )}
            </div>
          ))}
        </div>

        {entries.length === 0 ? (
          <p className="mt-12 text-center font-body text-body-md text-light-on-surface-variant">
            No entries in this category yet.
          </p>
        ) : null}
      </div>

      <ProjectModal entry={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
