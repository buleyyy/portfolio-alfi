"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  CATEGORY_LABEL,
  LINK_LABEL,
  type Organization,
  type PortfolioEntry,
  type ProjectItem,
  type ProjectLink,
} from "../site-config";
import { ArrowUpRight, CloseIcon } from "./Icons";
import StatusPill from "./StatusPill";
import TopoLines from "./TopoLines";

function isSafeLink(href?: string) {
  if (!href) return false;
  return (
    /^https?:\/\/\S+$/i.test(href) ||
    href.startsWith("mailto:") ||
    /^\/(?!\/)\S*$/.test(href)
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h4 className="font-label text-label-sm uppercase tracking-[0.18em] text-light-outline">
        {title}
      </h4>
      {children}
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-2.5 font-body text-body-md text-light-on-surface-variant"
        >
          <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-royal-blue/60" />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MetaRow({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4 sm:grid-cols-3">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-1">
          <dt className="font-label text-label-sm uppercase tracking-[0.14em] text-light-outline">
            {item.label}
          </dt>
          <dd className="font-body text-body-md text-light-on-surface">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function LinkList({ links }: { links: (ProjectLink | undefined)[] }) {
  const valid = links.filter((link): link is ProjectLink => isSafeLink(link?.href));
  if (valid.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {valid.map((link) => (
        <a
          key={`${link.kind}-${link.href}`}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:border-royal-blue hover:text-royal-blue"
        >
          {link.label ?? LINK_LABEL[link.kind]}
          <ArrowUpRight className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

function Gallery({ images, title }: { images: string[]; title: string }) {
  if (images.length === 0) return null;
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {images.map((src, index) => (
        <div
          key={src}
          className="relative aspect-[4/3] overflow-hidden rounded-lg border border-light-outline-variant bg-light-surface-container"
        >
          <Image
            src={src}
            alt={`${title} screenshot ${index + 1}`}
            fill
            sizes="(max-width: 640px) 45vw, 220px"
            className="object-cover object-top"
          />
        </div>
      ))}
    </div>
  );
}

function ProjectBody({ project }: { project: ProjectItem }) {
  const detail = project.detail;
  const meta = [
    project.client ? { label: "Client", value: project.client } : null,
    project.team ? { label: "Team", value: project.team } : null,
    project.role ? { label: "Role", value: project.role } : null,
    project.year ? { label: "Year", value: project.year } : null,
    project.focus ? { label: "Focus", value: project.focus } : null,
  ].filter((item): item is { label: string; value: string } => item !== null);

  return (
    <div className="flex flex-col gap-7 px-5 pb-7 pt-6 sm:px-7">
      {meta.length > 0 ? <MetaRow items={meta} /> : null}

      <Section title="Overview">
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          {project.description}
        </p>
      </Section>

      {detail.problem ? (
        <Section title="Problem">
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            {detail.problem}
          </p>
        </Section>
      ) : null}

      {detail.objectives?.length ? (
        <Section title="Objectives">
          <Bullets items={detail.objectives} />
        </Section>
      ) : null}

      {detail.responsibilities?.length ? (
        <Section title="My role & responsibilities">
          <Bullets items={detail.responsibilities} />
        </Section>
      ) : null}

      {detail.contributions?.length ? (
        <Section title="Key contributions">
          <Bullets items={detail.contributions} />
        </Section>
      ) : null}

      {detail.brand ? (
        <Section title="Brand identity">
          <div className="flex flex-col gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-low p-4">
            <div className="flex flex-col gap-1">
              <span className="font-headline text-title-lg text-light-on-surface">
                &ldquo;{detail.brand.tagline}&rdquo;
              </span>
              {detail.brand.supportingTagline ? (
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {detail.brand.supportingTagline}
                </span>
              ) : null}
            </div>
            {detail.brand.visualDirection ? (
              <p className="font-body text-body-md text-light-on-surface-variant">
                <span className="font-label text-label-sm uppercase tracking-[0.14em] text-light-outline">
                  Visual direction ·{" "}
                </span>
                {detail.brand.visualDirection}
              </p>
            ) : null}
            {detail.brand.personality ? (
              <p className="font-body text-body-md text-light-on-surface-variant">
                <span className="font-label text-label-sm uppercase tracking-[0.14em] text-light-outline">
                  Personality ·{" "}
                </span>
                {detail.brand.personality}
              </p>
            ) : null}
          </div>
        </Section>
      ) : null}

      {detail.process?.length ? (
        <Section title="Development process & architecture">
          <Bullets items={detail.process} />
        </Section>
      ) : null}

      {detail.outcomes?.length ? (
        <Section title="Outcomes">
          <Bullets items={detail.outcomes} />
        </Section>
      ) : null}

      <Section title="Technology stack">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-light-outline-variant bg-light-surface-container-low px-3 py-1.5 font-label text-label-sm text-light-on-surface-variant"
            >
              {tag}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Gallery">
        <Gallery images={project.images.gallery ?? []} title={project.title} />
        {project.images.gallery?.length ? null : (
          <p className="rounded-lg border border-dashed border-light-outline-variant px-4 py-3 font-body text-body-md text-light-outline">
            {project.images.cover
              ? "More screenshots will be added soon."
              : "Project screenshots will be added soon."}
          </p>
        )}
      </Section>

      {detail.note ? (
        <p className="rounded-lg border-l-2 border-royal-blue/60 bg-light-surface-container-low px-4 py-3 font-body text-body-md text-light-on-surface-variant">
          {detail.note}
        </p>
      ) : null}

      <Section title="External resources">
        <LinkList links={project.links ?? []} />
        {project.links?.some((link) => isSafeLink(link.href)) ? null : (
          <p className="font-body text-body-md text-light-outline">
            No public links yet.
          </p>
        )}
      </Section>
    </div>
  );
}

function OrganizationBody({ organization }: { organization: Organization }) {
  return (
    <div className="flex flex-col gap-7 px-5 pb-7 pt-6 sm:px-7">
      <MetaRow
        items={[
          { label: "Position", value: organization.position },
          { label: "Period", value: organization.period },
          ...(organization.focus
            ? [{ label: "Focus", value: organization.focus }]
            : []),
        ]}
      />

      <Section title="Overview">
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          {organization.description}
        </p>
      </Section>

      {organization.responsibilities?.length ? (
        <Section title="Responsibilities">
          <Bullets items={organization.responsibilities} />
        </Section>
      ) : null}

      {organization.impact?.length ? (
        <Section title="Achievements & impact">
          <div className="flex flex-wrap gap-2">
            {organization.impact.map((item) => (
              <span
                key={item}
                className="rounded-full border border-royal-blue/25 bg-royal-blue/5 px-3 py-1.5 font-label text-label-sm text-royal-blue"
              >
                {item}
              </span>
            ))}
          </div>
        </Section>
      ) : null}

      <Section title="Documentation">
        <LinkList
          links={[
            ...(organization.documentationUrl
              ? [
                  {
                    kind: "docs" as const,
                    href: organization.documentationUrl,
                  },
                ]
              : []),
            ...(organization.links ?? []),
          ]}
        />
        {isSafeLink(organization.documentationUrl) ||
        organization.links?.some((link) => isSafeLink(link.href)) ? null : (
          <p className="font-body text-body-md text-light-outline">
            Documentation and photos will be added.
          </p>
        )}
      </Section>

      <Section title="Photos">
        <Gallery images={organization.photos ?? []} title={organization.name} />
        {organization.photos?.length ? null : (
          <p className="rounded-lg border border-dashed border-light-outline-variant px-4 py-3 font-body text-body-md text-light-outline">
            Activity photos will be added soon.
          </p>
        )}
      </Section>
    </div>
  );
}

export default function ProjectModal({
  entry,
  onClose,
}: {
  entry: PortfolioEntry | null;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!entry) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [entry, onClose]);

  if (!entry) return null;

  const isProject = entry.kind === "project";
  const title = isProject ? entry.project.title : entry.organization.name;
  const cover = isProject ? entry.project.images.cover : entry.organization.images.cover;
  const thumbnail = isProject ? entry.project.thumbnail : entry.organization.thumbnail;
  const gallery = isProject
    ? (entry.project.images.gallery ?? [])
    : (entry.organization.photos ?? []);
  const heroImage = cover ?? gallery[0];

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        tabIndex={-1}
        className="absolute inset-0 cursor-default bg-dark-background/75 backdrop-blur-sm"
      />

      <div className="relative z-10 max-h-[92svh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-2xl border border-light-outline-variant bg-light-surface-container-lowest shadow-2xl sm:rounded-2xl">
        <div
          className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9]"
          style={{
            background: `linear-gradient(145deg, ${thumbnail.from}, ${thumbnail.to})`,
          }}
        >
          {heroImage ? (
            <Image
              src={heroImage}
              alt={`${title} cover`}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover object-top"
            />
          ) : (
            <>
              <TopoLines
                className="absolute inset-0 h-full w-full opacity-35"
                stroke="rgba(255,255,255,0.5)"
                strokeWidth={1}
              />
              <span className="absolute bottom-4 left-6 font-display text-5xl font-black text-white/80">
                {thumbnail.monogram}
              </span>
            </>
          )}

          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 px-5 pb-4 sm:px-7">
            <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 font-label text-label-sm text-white backdrop-blur">
              {isProject ? CATEGORY_LABEL[entry.project.category] : "Organization"}
            </span>
            {isProject ? <StatusPill status={entry.project.status} /> : null}
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-light-outline-variant px-5 pb-5 pt-6 sm:px-7">
          <h3
            id="detail-modal-title"
            className="font-headline text-headline-md text-light-on-surface sm:text-headline-lg"
          >
            {title}
          </h3>
        </div>

        {isProject ? (
          <ProjectBody project={entry.project} />
        ) : (
          <OrganizationBody organization={entry.organization} />
        )}
      </div>
    </div>
  );
}
