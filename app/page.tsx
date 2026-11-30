"use client";

<<<<<<< HEAD
import { useScrollAnimations } from "./useInView";
import Navbar from "@/components/Navbar";
import AmbientBackground from "@/components/AmbientBackground";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import Capabilities from "@/components/Capabilities";
import About from "@/components/About";
import Process from "@/components/Process";
import TrustProof from "@/components/TrustProof";
import WhoIWorkWith from "@/components/WhoIWorkWith";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  useScrollAnimations();

  return (
    <div className="min-h-screen" style={{ color: "var(--text-primary)" }}>
      <AmbientBackground />
      <Navbar />
      <Hero />
      <SelectedWork />
      <Capabilities />
      <About />
      <Process />
      <TrustProof />
      <WhoIWorkWith />
      <FinalCTA />
      <Footer />
=======
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import ContactSection from "./components/ContactSection";
import {
  ArrowDown,
  ArrowUpRight,
  FileIcon,
  FolderIcon,
  GhostMascot,
  SparkIcon,
} from "./components/Icons";
import CountUp from "./components/CountUp";
import CustomCursor from "./components/CustomCursor";
import HeroBackground from "./components/HeroBackground";
import HeroTitle from "./components/HeroTitle";
import MotionRuntime from "./components/MotionRuntime";
import PortfolioSection from "./components/PortfolioSection";
import TopoLines from "./components/TopoLines";
import { reveal } from "./motion";
import {
  folderItems,
  site,
  type FilterKey,
  type FolderKey,
} from "./site-config";

/** Only figures that already appear in the portfolio content. */
const stats = [
  {
    to: 3.75,
    decimals: 2,
    prefix: "",
    label: "GPA",
    note: "Information Systems, Universitas Gunadarma",
  },
  {
    to: 2,
    decimals: 0,
    prefix: "",
    label: "Leadership roles",
    note: "Chairman, Cyberspace 2024 · Head of Operations, Olimpiade Gunadarma",
  },
  {
    to: 45,
    decimals: 0,
    prefix: "~",
    label: "People coordinated",
    note: "Committee members across 6 event divisions",
  },
  {
    to: 1,
    decimals: 0,
    prefix: "",
    label: "Real-client capstone",
    note: "Backend for PT Synergy Solusi Utama",
  },
];

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
] as const;

type SectionId = (typeof navItems)[number]["id"];

export default function Home() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [pill, setPill] = useState({ left: 0, width: 0 });

  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Partial<Record<SectionId, HTMLAnchorElement | null>>>(
    {},
  );
  const portraitRef = useRef<HTMLDivElement | null>(null);

  /* ---------- Floating pill position ---------- */
  useEffect(() => {
    const update = () => {
      const link = linkRefs.current[activeSection];
      const nav = navRef.current;
      if (!link || !nav) return;
      setPill({ left: link.offsetLeft, width: link.offsetWidth });
    };

    update();
    const raf = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
    };
  }, [activeSection]);

  /* ---------- Scroll spy ---------- */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const probe = window.scrollY + window.innerHeight * 0.32;
      let current: SectionId = "home";
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = item.id;
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ---------- Portrait spotlight follows the cursor ---------- */
  useEffect(() => {
    const container = portraitRef.current;
    if (!container) return;

    let frame = 0;
    let targetX = 0.5;
    let targetY = 0.42;
    let currentX = targetX;
    let currentY = targetY;

    const paint = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      container.style.setProperty("--mx", `${(currentX * 100).toFixed(2)}%`);
      container.style.setProperty("--my", `${(currentY * 100).toFixed(2)}%`);

      const settled =
        Math.abs(targetX - currentX) + Math.abs(targetY - currentY) < 0.0015;
      frame = settled ? 0 : requestAnimationFrame(paint);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetX = (event.clientX - rect.left) / rect.width;
      targetY = (event.clientY - rect.top) / rect.height;
      kick();
    };

    const onPointerLeave = () => {
      targetX = 0.5;
      targetY = 0.42;
      kick();
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const openFolder = useCallback((key: FolderKey) => {
    setFilter(key);
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-dark-background font-body text-dark-on-background">
      <MotionRuntime />
      <CustomCursor />

      {/* ================= FLOATING NAVBAR ================= */}
      <header className="fixed left-1/2 top-4 z-50 w-max max-w-[94vw] -translate-x-1/2 sm:top-6">
        <nav
          ref={navRef}
          aria-label="Navigasi utama"
          className="relative flex items-center gap-0.5 rounded-full border border-dark-outline-variant bg-dark-surface-container/80 p-1.5 shadow-xl backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="absolute bottom-1.5 left-0 top-1.5 rounded-full bg-royal-blue transition-[width,transform] duration-300 ease-surface-enter"
            style={{
              width: `${pill.width}px`,
              transform: `translateX(${pill.left}px)`,
            }}
          >
            <span className="ghost-mascot pointer-events-none absolute -top-5 left-1/2">
              <GhostMascot />
            </span>
          </span>

          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                ref={(node) => {
                  linkRefs.current[item.id] = node;
                }}
                href={`#${item.id}`}
                onClick={() => setActiveSection(item.id)}
                aria-current={active ? "page" : undefined}
                className={`relative z-10 inline-flex items-center justify-center rounded-full px-3.5 py-2 font-label text-label-lg transition-colors duration-200 sm:px-6 ${
                  active
                    ? "text-on-royal-blue"
                    : "text-dark-on-surface-variant hover:text-dark-on-surface"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section
          id="home"
          className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden px-page-margin pb-28 pt-32"
        >
          <div
            className="absolute inset-0 overflow-hidden"
            data-parallax="image"
          >
            <Image
              src="/hero-portfolio.jpg"
              alt="Punggungan gunung berbatu di bawah langit biru gelap"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
          <div
            className="absolute inset-0 bg-gradient-to-b from-dark-background/85 via-dark-background/55 to-dark-background"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            data-parallax="topo"
            aria-hidden="true"
          >
            <TopoLines
              className="h-full w-full opacity-30"
              stroke="#8D90A0"
              strokeWidth={1}
            />
          </div>
          <HeroBackground />
          <div
            className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-dark-background via-dark-background/85 to-transparent"
            aria-hidden="true"
          />

          <div
            className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-gutter-lg text-center"
            data-parallax="content"
          >
            <span
              {...reveal("up", 0)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-label text-label-sm uppercase tracking-[0.24em] text-dark-primary backdrop-blur"
            >
              <SparkIcon className="h-3.5 w-3.5" />
              {site.heroEyebrow}
            </span>
            <HeroTitle
              text={site.heroTitle}
              className="font-display text-display-xl-mobile uppercase tracking-tight text-on-royal-blue drop-shadow-lg md:text-display-xl"
            />
            <p
              {...reveal("up", 750)}
              className="max-w-2xl font-body text-body-lg text-dark-on-surface-variant text-pretty"
            >
              {site.heroSubtitle}
            </p>
            <div
              {...reveal("up", 900)}
              className="mt-2 flex flex-wrap items-center justify-center gap-gutter-md"
            >
              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 rounded-md bg-royal-blue px-6 py-3 font-label text-label-lg text-on-royal-blue transition-colors hover:bg-light-primary"
              >
                View Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={site.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-dark-outline-variant bg-dark-surface-container-low/80 px-6 py-3 font-label text-label-lg text-dark-on-surface backdrop-blur transition-colors hover:border-royal-blue hover:bg-dark-surface-container"
              >
                <FileIcon className="h-4 w-4" />
                View CV
              </a>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Gulir ke About Me"
            className="absolute bottom-8 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-dark-outline-variant bg-dark-surface-container/60 text-dark-on-surface-variant backdrop-blur transition-colors hover:border-royal-blue hover:text-royal-blue"
          >
            <ArrowDown className="h-4 w-4" />
          </a>
        </section>

        {/* ================= DARK TOPOGRAPHIC ZONE ================= */}
        <div className="relative overflow-hidden bg-dark-background text-dark-on-background">
          <TopoLines
            className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
            stroke="#313B4E"
          />

          {/* ---------- ABOUT ---------- */}
          <section
            id="about"
            className="relative z-10 mx-auto max-w-6xl px-page-margin py-section lg:py-section-lg"
          >
            <h2
              {...reveal("up", 0)}
              className="mb-12 text-center font-headline text-headline-lg-mobile text-dark-on-background md:text-headline-lg"
            >
              About Me
            </h2>

            <div className="grid grid-cols-1 items-center gap-gutter-xl lg:grid-cols-12">
              {/* Left: name + CV */}
              <div
                {...reveal("left", 80)}
                className="order-2 flex flex-col items-start gap-gutter-md lg:order-none lg:col-span-4"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-title-md text-dark-primary">
                    {site.greeting}
                  </span>
                  <h3 className="font-display text-display-lg-mobile leading-tight text-on-royal-blue md:text-display-lg">
                    {site.name}
                  </h3>
                  <span className="mt-1 font-label text-label-sm uppercase tracking-[0.2em] text-dark-on-surface-variant">
                    {site.role}
                  </span>
                </div>
                <a
                  href={site.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-md bg-royal-blue px-gutter-lg py-3 font-label text-label-lg text-on-royal-blue transition-colors hover:bg-light-primary"
                >
                  <FileIcon className="h-[18px] w-[18px]" />
                  View CV
                </a>
              </div>

              {/* Center: spotlight portrait */}
              <div className="order-1 flex justify-center lg:order-none lg:col-span-4">
                <div {...reveal("zoom", 160)} className="flex flex-col items-center gap-3">
                  <div
                    id="portrait-spotlight"
                    ref={portraitRef}
                    tabIndex={0}
                    className="spotlight-container group relative aspect-[3/4] w-72 cursor-crosshair overflow-hidden rounded-2xl border border-dark-outline-variant bg-dark-surface-container-low shadow-2xl sm:w-80"
                    aria-label="Potret dengan efek alter-ego mengikuti kursor"
                  >
                    <div
                      className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-1 ring-royal-blue/30 transition-colors duration-300 group-hover:ring-royal-blue"
                      aria-hidden="true"
                    />

                    <Image
                      src={site.portrait.base}
                      alt={site.portrait.altBase}
                      fill
                      priority
                      sizes="(max-width: 640px) 288px, 320px"
                      className="object-cover object-top"
                    />

                    <div className="spotlight-alter absolute inset-0 isolate">
                      <Image
                        src={site.portrait.alter}
                        alt={site.portrait.altAlter}
                        fill
                        sizes="(max-width: 640px) 288px, 320px"
                        className="object-cover object-top grayscale contrast-125"
                      />
                      <div
                        className="alter-ego-tint absolute inset-0"
                        aria-hidden="true"
                      />
                      <div
                        className="alter-ego-grid absolute inset-0 opacity-40"
                        aria-hidden="true"
                      />
                      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-dark-background/90 to-transparent px-4 pb-4 pt-10">
                        <span className="font-label text-label-sm uppercase tracking-[0.22em] text-white">
                          Alter Ego
                        </span>
                        <p className="font-body text-body-md text-dark-on-surface-variant">
                          Creative mode: design &amp; code
                        </p>
                      </div>
                    </div>

                    <div
                      id="spotlight-ring"
                      className="spotlight-ring pointer-events-none absolute h-48 w-48 rounded-full border border-royal-blue/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ boxShadow: "0 0 40px rgba(37, 99, 235, 0.35)" }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="font-label text-label-sm text-dark-outline">
                    Gerakkan kursor ke foto
                  </span>
                </div>
              </div>

              {/* Right: bio */}
              <div
                {...reveal("right", 240)}
                className="order-3 flex flex-col items-start gap-gutter-lg lg:order-none lg:col-span-4"
              >
                <p className="max-w-prose font-body text-body-lg text-dark-on-surface-variant text-pretty">
                  {site.bio}
                </p>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center gap-gutter-sm rounded-md border border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-3 font-label text-label-lg text-dark-on-surface transition-colors hover:border-royal-blue hover:bg-dark-surface-container"
                >
                  <span aria-hidden="true">&gt;</span> View Projects
                </a>
              </div>
            </div>
          </section>


          {/* ---------- STATS (count-up) ---------- */}
          <section
            aria-label="Highlights"
            className="relative z-10 mx-auto max-w-6xl px-page-margin pb-section lg:pb-section-lg"
          >
            <div className="grid grid-cols-2 gap-gutter-lg lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  {...reveal("up", index * 90)}
                  className="rounded-xl border border-dark-outline-variant bg-dark-surface-container-low/70 p-5 text-center backdrop-blur-md"
                >
                  <CountUp
                    to={stat.to}
                    decimals={stat.decimals}
                    prefix={stat.prefix}
                    className="block font-display text-display-lg-mobile tabular-nums text-on-royal-blue md:text-display-lg"
                  />
                  <span className="mt-1 block font-label text-label-sm uppercase tracking-[0.16em] text-dark-on-surface">
                    {stat.label}
                  </span>
                  <span className="mt-1.5 block font-body text-body-md text-dark-on-surface-variant text-pretty">
                    {stat.note}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* ---------- EXPLORE MY FOLDERS ---------- */}
          <section className="relative z-10 mx-auto max-w-6xl px-page-margin pb-section lg:pb-section-lg">
            <div
              {...reveal("up", 0)}
              className="flex flex-col items-center gap-gutter-sm pb-10 text-center"
            >
              <h3 className="font-headline text-headline-md text-dark-on-background">
                Explore my folders
              </h3>
              <p className="max-w-md font-body text-body-md text-dark-on-surface-variant">
                Each folder opens a category in the portfolio section below.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-gutter-lg pt-6 sm:grid-cols-2 lg:grid-cols-4">
              {site.folders.map((folder, index) => {
                const items = folderItems(folder.key);
                const active = filter === folder.key;
                return (
                  <button
                    key={folder.key}
                    {...reveal("up", index * 80)}
                    type="button"
                    onClick={() => openFolder(folder.key)}
                    aria-pressed={active}
                    aria-label={`Open ${folder.title} folder, ${items.length} items`}
                    className="folder-card group relative block pt-4 text-left focus-visible:outline-none"
                  >
                    {/* folder tab */}
                    <div className="ml-6 h-4 w-28 rounded-t-md border-x border-t border-dark-outline-variant bg-dark-surface-container-high/90 transition-colors group-hover:border-dark-outline" />

                    {/* front cover */}
                    <div
                      className={`relative rounded-xl border bg-dark-surface-container-low/80 p-5 pt-8 shadow-xl backdrop-blur-md transition-colors ${
                        active
                          ? "border-royal-blue/70 bg-dark-surface-container/90"
                          : "border-dark-outline-variant group-hover:border-dark-outline"
                      }`}
                    >
                      <div
                        className="folder-flap pointer-events-none absolute inset-x-0 bottom-0 h-24 rounded-b-xl rounded-t-[20px] border-t border-white/10 bg-gradient-to-b from-dark-surface-container-high/85 to-dark-surface-container/95"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 flex flex-col gap-gutter-sm">
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-dark-outline-variant bg-dark-surface-container text-royal-blue">
                            <FolderIcon className="h-5 w-5" />
                          </span>
                          <ArrowUpRight className="mt-1 h-5 w-5 text-dark-outline transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-royal-blue" />
                        </div>

                        <h4 className="font-headline text-title-lg text-dark-on-surface">
                          {folder.title}
                        </h4>
                        <p className="font-body text-body-md text-dark-on-surface-variant">
                          {folder.description}
                        </p>

                        <div className="mt-1 flex items-center justify-between">
                          <span className="font-label text-label-sm text-dark-outline">
                            {items.length} items
                          </span>
                          <span
                            className={`rounded-full px-3 py-1 font-label text-label-sm transition-colors ${
                              active
                                ? "bg-royal-blue text-on-royal-blue"
                                : "border border-dark-outline-variant bg-dark-surface-container-high text-dark-on-surface-variant"
                            }`}
                          >
                            {active ? "Showing" : "Open folder"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* ---------- DARK → LIGHT TRANSITION ---------- */}
          <div
            className="relative h-40 overflow-hidden md:h-56"
            style={{
              background:
                "linear-gradient(to bottom, #0B0F17 0%, #141B27 26%, #3B4559 56%, #A9B2C6 82%, #F8FAFC 100%)",
            }}
            aria-hidden="true"
          >
            <TopoLines
              className="absolute inset-0 h-full w-full opacity-40"
              stroke="#F8FAFC"
              strokeWidth={1}
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-light-background to-transparent" />
          </div>
        </div>

        {/* ================= LIGHT TOPOGRAPHIC ZONE ================= */}
        <div className="relative bg-light-background text-light-on-background">
          <PortfolioSection filter={filter} onChange={setFilter} />
          <ContactSection />
        </div>
      </main>
>>>>>>> 9d81e04 (style(ui): refine portfolio layout and visual components)
    </div>
  );
}
