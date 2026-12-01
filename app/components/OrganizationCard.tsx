"use client";

import Image from "next/image";
import type { Organization } from "../site-config";
import { ArrowUpRight } from "./Icons";
import TopoLines from "./TopoLines";

export default function OrganizationCard({
  organization,
  onOpen,
}: {
  organization: Organization;
  onOpen: () => void;
}) {
  return (
    <article
      data-tilt
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest shadow-sm hover:border-royal-blue/40 hover:shadow-xl focus-within:border-royal-blue focus-within:shadow-xl"
    >
      <div
        className="relative aspect-[16/10] overflow-hidden"
        style={{
          background: `linear-gradient(145deg, ${organization.thumbnail.from}, ${organization.thumbnail.to})`,
        }}
      >
        {organization.images.cover ? (
          <Image
            src={organization.images.cover}
            alt={`${organization.name} photo`}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 360px"
            className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <TopoLines
              className="absolute inset-0 h-full w-full opacity-40 transition-transform duration-500 group-hover:scale-105"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth={1}
            />
            <span className="absolute bottom-3 left-5 font-display text-4xl font-black text-white/85">
              {organization.thumbnail.monogram}
            </span>
          </>
        )}

        <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/30 px-3 py-1 font-label text-label-sm text-white backdrop-blur">
          Organization
        </span>
        <span className="absolute right-4 top-4 rounded-full border border-white/25 bg-black/30 px-2.5 py-1 font-label text-label-sm tabular-nums text-white/90 backdrop-blur">
          {organization.period.split(" — ")[1] ?? organization.period}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-headline text-title-lg leading-snug text-light-on-surface text-balance">
            {organization.name}
          </h3>
          <span
            className="mt-1 shrink-0 text-light-outline transition-colors group-hover:text-royal-blue"
            aria-hidden="true"
          >
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <p className="font-label text-label-sm uppercase tracking-[0.14em] text-royal-blue">
          {organization.position}
        </p>

        <p className="line-clamp-3 font-body text-body-md text-light-on-surface-variant text-pretty">
          {organization.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {(organization.impact ?? []).slice(0, 2).map((item) => (
            <span
              key={item}
              className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm text-light-on-surface-variant"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-light-outline-variant/70 pt-3">
          <span className="font-label text-label-sm tabular-nums text-light-outline">
            {organization.period}
          </span>
          <span className="font-label text-label-sm uppercase tracking-[0.16em] text-royal-blue">
            View details
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-label={`View details for ${organization.name}`}
        className="absolute inset-0 z-10 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue focus-visible:ring-offset-2"
      >
        <span className="sr-only">{organization.name}</span>
      </button>
    </article>
  );
}
