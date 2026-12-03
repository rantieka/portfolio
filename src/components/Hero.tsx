"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin, Sparkles } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const isExternalResume = siteConfig.resumeUrl.startsWith("http");

  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      {/* Subtle feminine ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-96 w-96 rounded-full bg-[#f3d9e0]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 -left-20 h-80 w-80 rounded-full bg-[#f7e7df]/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Main Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial="hidden"
              animate="visible"
              custom={0}
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface/90 px-3.5 py-1.5 text-xs font-medium text-muted shadow-2xs"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{siteConfig.availability}</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              custom={0.08}
              variants={fadeUp}
              className="mt-7 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.13]"
            >
              Crafting responsive,{" "}
              <span className="font-serif italic font-medium text-accent">
                maintainable
              </span>{" "}
              web applications with care.
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="visible"
              custom={0.16}
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              Hi, I&apos;m{" "}
              <strong className="font-medium text-foreground">
                {siteConfig.fullName}
              </strong>{" "}
              — a {siteConfig.role}. {siteConfig.bio}
            </motion.p>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.24}
              variants={fadeUp}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white shadow-xs transition-all duration-200 hover:bg-accent-hover"
              >
                <span>View Experience &amp; Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href={siteConfig.resumeUrl}
                {...(isExternalResume
                  ? { target: "_blank", rel: "noreferrer" }
                  : { download: "Ranti-Eka-Zuliantika-CV.pdf" })}
                className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-6 py-3 text-sm font-medium text-foreground shadow-2xs transition-all duration-200 hover:border-accent hover:bg-surface-soft hover:text-accent"
              >
                <Download className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-y-0.5" />
                <span>Download CV</span>
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              custom={0.32}
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-5 text-muted"
            >
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="rounded-full border border-border-subtle bg-surface p-2.5 transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-full border border-border-subtle bg-surface p-2.5 transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send email"
                className="rounded-full border border-border-subtle bg-surface p-2.5 transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4" />
              </a>
              <span className="h-4 w-px bg-border-subtle" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {siteConfig.location}
              </span>
            </motion.div>
          </div>

          {/* Minimalist Profile Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-border-subtle bg-surface p-8 shadow-[0_12px_40px_-18px_rgba(181,101,118,0.14)]">
              <div className="flex items-center justify-between border-b border-border-subtle pb-5">
                <div>
                  <p className="text-xs font-medium tracking-wider text-accent uppercase">
                    Profile Snapshot
                  </p>
                  <p className="mt-1 text-sm font-medium text-foreground">
                    {siteConfig.experienceBadge}
                  </p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <Sparkles className="h-5 w-5" />
                </div>
              </div>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-subtle">Core Stack</dt>
                  <dd className="font-medium text-foreground text-right">
                    React, Vue.js &amp; Tailwind CSS
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-subtle">Leadership</dt>
                  <dd className="font-medium text-foreground text-right">
                    3.5+ Years Front-End Lead
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-subtle">Testing &amp; QA</dt>
                  <dd className="font-medium text-foreground text-right">
                    Jest Unit &amp; Cypress UI Testing
                  </dd>
                </div>
              </dl>

              <div className="mt-7 rounded-2xl bg-surface-soft p-4 border border-border-subtle/70">
                <p className="text-xs leading-relaxed text-muted">
                  Experienced across international client &amp; internal web products.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
