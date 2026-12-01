"use client";

import { useState, type FormEvent } from "react";
import { SiGithub, SiGmail, SiInstagram, SiLinkedin } from "react-icons/si";
import { reveal } from "../motion";
import { site } from "../site-config";
import { ArrowUpRight, MailIcon, PinIcon } from "./Icons";

const socialIcons = {
  gmail: SiGmail,
  instagram: SiInstagram,
  linkedin: SiLinkedin,
  github: SiGithub,
};

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

export default function ContactSection() {
  const [feedback, setFeedback] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio message from ${name}`;

    // Fallback: no Web3Forms key configured -> open the visitor's email app.
    if (!WEB3FORMS_KEY) {
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      setFeedback(
        `Your email app should open. If not, write directly to ${site.email}.`,
      );
      return;
    }

    setStatus("sending");
    setFeedback("Sending your message...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: name,
          name,
          email,
          message,
          botcheck: String(data.get("botcheck") ?? ""),
        }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) throw new Error(result.message ?? "Request failed");

      form.reset();
      setStatus("success");
      setFeedback("Message sent. Thank you, I'll reply within 1–2 days.");
    } catch {
      setStatus("error");
      setFeedback(`Couldn't send the message. Please write directly to ${site.email}.`);
    }
  }

  return (
    <>
      <section
        id="contact"
        className="relative overflow-hidden bg-light-surface-container-low px-page-margin pb-section pt-section text-light-on-background lg:pt-section-lg"
      >
        <div className="relative mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-gutter-xl lg:grid-cols-12">
            {/* Left: info & socials */}
            <div
              {...reveal("left", 60)}
              className="flex flex-col gap-gutter-lg lg:col-span-5"
            >
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-sm uppercase tracking-[0.22em] text-royal-blue">
                  Contact
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-background">
                  Let&apos;s work together
                </h2>
                <p className="max-w-md font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Open to internships, entry-level roles, and freelance projects.
                  Tell me what you need — a web tool, a dashboard, or a system
                  that replaces a manual process.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3.5 transition-colors hover:border-royal-blue/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-blue/10 text-royal-blue">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Email
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {site.email}
                    </span>
                  </span>
                  <ArrowUpRight className="ml-auto h-4 w-4 text-light-outline transition-colors group-hover:text-royal-blue" />
                </a>

                <div className="flex items-center gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-royal-blue/10 text-royal-blue">
                    <PinIcon className="h-5 w-5" />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      Lokasi
                    </span>
                    <span className="font-body text-body-md text-light-on-surface">
                      {site.location}
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-title-md text-light-on-surface">
                  Find Me
                </h3>
                <div className="grid grid-cols-1 gap-gutter-sm sm:grid-cols-2">
                  {site.socials.map((social) => {
                    const Icon = socialIcons[social.icon];
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target={
                          social.href.startsWith("mailto") ? undefined : "_blank"
                        }
                        rel="noopener noreferrer"
                        className={`group flex items-center gap-gutter-md rounded-xl border border-light-outline-variant bg-light-surface-container-lowest px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-royal-blue/50 hover:shadow-md ${
                          social.icon === "gmail" ? "sm:col-span-2" : ""
                        }`}
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-light-surface-container text-light-on-surface-variant transition-colors group-hover:bg-royal-blue group-hover:text-white">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="flex min-w-0 flex-col">
                          <span className="font-label text-label-sm text-light-on-surface-variant">
                            {social.label}
                          </span>
                          <span
                            className={`font-body text-body-md text-light-on-surface [overflow-wrap:anywhere] ${
                              social.icon === "gmail" ? "sm:whitespace-nowrap" : "break-words"
                            }`}
                          >
                            {social.handle}
                          </span>
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div {...reveal("right", 140)} className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg shadow-xl shadow-royal-blue/5 sm:p-8"
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-royal-blue/10 blur-2xl"
                  aria-hidden="true"
                />
                <div className="relative flex flex-col gap-gutter-md">
                  {/* Honeypot: hidden from people, bots fill it and get rejected */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                    <label className="flex flex-col gap-2">
                      <span className="font-label text-label-lg text-light-on-surface-variant">
                        Your name
                      </span>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Full name"
                        className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                      />
                    </label>

                    <label className="flex flex-col gap-2">
                      <span className="font-label text-label-lg text-light-on-surface-variant">
                        Your email
                      </span>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="you@email.com"
                        className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                      />
                    </label>
                  </div>

                  <label className="flex flex-col gap-2">
                    <span className="font-label text-label-lg text-light-on-surface-variant">
                      Your message
                    </span>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      placeholder="Tell me about the project or role..."
                      className="w-full resize-none rounded-md border border-light-outline-variant bg-light-surface-container-low px-4 py-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-royal-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                    />
                  </label>

                  <div className="flex flex-wrap items-center justify-between gap-gutter-md">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-2 rounded-md bg-royal-blue px-6 py-3 font-label text-label-lg text-on-royal-blue shadow-lg shadow-royal-blue/20 transition-colors hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
                    >
                      {status === "sending" ? "Sending..." : "Send Message"}
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                    <p
                      className={`font-body text-body-md ${
                        status === "success"
                          ? "text-emerald-600"
                          : status === "error"
                            ? "text-red-600"
                            : "text-light-on-surface-variant"
                      }`}
                      role="status"
                    >
                      {feedback ?? "Usually replies within 1–2 days."}
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-light-outline-variant bg-light-background px-page-margin py-8">
        <div
          {...reveal("fade", 0)}
          className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row"
        >
          <a href="#home" className="flex items-baseline gap-1">
            <span className="font-display text-title-lg font-black text-light-on-background">
              {site.shortName}
            </span>
            <span className="font-body text-body-md text-royal-blue">.dev</span>
          </a>
          <p className="text-center font-body text-body-md text-light-on-surface-variant text-balance">
            © {new Date().getFullYear()} {site.name} · Information Systems
            student, full-stack &amp; data
          </p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-label text-label-sm uppercase tracking-[0.18em] text-light-on-surface-variant transition-colors hover:text-royal-blue"
          >
            Back to top
            <ArrowUpRight className="h-4 w-4 -rotate-45" />
          </a>
        </div>
      </footer>
    </>
  );
}
