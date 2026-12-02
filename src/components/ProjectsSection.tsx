"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { projects, type ProjectItem } from "@/data/portfolio";

const categories: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Front-End",
  "AI & Full-Stack",
  "Leadership & QA",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-24 border-t border-border-subtle/80">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              03 / Project Highlights
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Curated{" "}
              <span className="font-serif italic font-medium text-accent">
                projects
              </span>{" "}
              &amp; contributions.
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 rounded-full border border-border-subtle bg-surface p-1.5 self-start"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-accent"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-12 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group flex flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-7 sm:p-8 transition-all duration-300 hover:border-border-strong hover:shadow-[0_14px_38px_-18px_rgba(181,101,118,0.16)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center rounded-full bg-surface-blush px-3 py-1 text-xs font-medium text-accent">
                        {project.category}
                      </span>
                      {project.role && (
                        <span className="text-xs text-subtle">
                          • {project.role}
                        </span>
                      )}
                    </div>
                    <span className="font-serif italic text-sm text-subtle">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <p className="mt-4 rounded-2xl bg-surface-soft px-4 py-2.5 text-xs leading-relaxed text-foreground/85 border border-border-subtle/70">
                    <span className="font-semibold text-accent">Highlights: </span>
                    {project.impact}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-border-subtle/80 flex flex-wrap items-center justify-between gap-4">
                  <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border-subtle bg-background px-2.5 py-1 text-[11px] font-medium text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-3">
                    {project.contextLabel && (
                      <span className="text-[11px] font-medium text-subtle">
                        {project.contextLabel}
                      </span>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Live preview for ${project.title}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-accent-hover"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
