"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { projects, type ProjectItem } from "@/data/portfolio";

const categories: Array<"All" | ProjectItem["category"]> = [
  "All",
  "Front-End",
  "AI & Full-Stack",
  "Leadership & QA",
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 56 : -56,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring" as const, stiffness: 300, damping: 30 },
      opacity: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
      scale: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
    },
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    opacity: 0,
    scale: 0.98,
    transition: {
      x: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
      opacity: { duration: 0.2, ease: "easeOut" as const },
      scale: { duration: 0.2, ease: "easeOut" as const },
    },
  }),
};

interface ProjectsSectionProps {
  items?: ProjectItem[];
}

export function ProjectsSection({ items = projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);
  const [[activeSlideIndex, slideDirection], setSlideState] = useState<
    [number, number]
  >([0, 1]);

  const filteredProjects =
    activeCategory === "All"
      ? items
      : items.filter((project) => project.category === activeCategory);

  const activeScreenshots = previewProject?.screenshots ?? [];
  const totalSlides = activeScreenshots.length;
  const currentSlide = activeScreenshots[activeSlideIndex];

  const openPreview = (project: ProjectItem) => {
    setPreviewProject(project);
    setSlideState([0, 1]);
  };

  const closePreview = useCallback(() => {
    setPreviewProject(null);
  }, []);

  const goToPrevSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideState(([prev]) => [(prev - 1 + totalSlides) % totalSlides, -1]);
  }, [totalSlides]);

  const goToNextSlide = useCallback(() => {
    if (totalSlides <= 1) return;
    setSlideState(([prev]) => [(prev + 1) % totalSlides, 1]);
  }, [totalSlides]);

  const jumpToSlide = (targetIndex: number) => {
    if (targetIndex === activeSlideIndex) return;
    setSlideState([targetIndex, targetIndex > activeSlideIndex ? 1 : -1]);
  };

  useEffect(() => {
    if (!previewProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePreview();
      } else if (event.key === "ArrowLeft") {
        goToPrevSlide();
      } else if (event.key === "ArrowRight") {
        goToNextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [previewProject, closePreview, goToPrevSlide, goToNextSlide]);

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
            {filteredProjects.map((project) => {
              const screenshotCount = project.screenshots?.length ?? 0;

              return (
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

                    <div className="flex flex-wrap items-center gap-3">
                      {project.contextLabel && (
                        <span className="text-[11px] font-medium text-subtle">
                          {project.contextLabel}
                        </span>
                      )}
                      {screenshotCount > 0 && (
                        <button
                          type="button"
                          onClick={() => openPreview(project)}
                          aria-label={`Preview UI screenshots for ${project.title}`}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-accent/30 bg-surface-blush px-3 py-1 text-xs font-medium text-accent transition-all duration-200 hover:scale-[1.03] hover:border-accent hover:bg-accent hover:text-white active:scale-[0.98]"
                        >
                          <Images className="h-3.5 w-3.5" />
                          <span>
                            Preview UI
                            {screenshotCount > 1 ? ` (${screenshotCount})` : ""}
                          </span>
                        </button>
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
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Screenshot Lightbox Modal */}
      <AnimatePresence>
        {previewProject && currentSlide && (
          <motion.div
            key="project-preview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={closePreview}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/65 p-4 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-preview-title"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ type: "spring", stiffness: 320, damping: 28, mass: 0.85 }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-5 py-4 sm:px-7">
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wider text-accent uppercase">
                    UI Preview • {activeSlideIndex + 1} / {totalSlides}
                  </p>
                  <h3
                    id="project-preview-title"
                    className="truncate text-base font-semibold text-foreground sm:text-lg"
                  >
                    {previewProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closePreview}
                  aria-label="Close preview"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-background text-muted transition-all duration-200 hover:rotate-90 hover:border-accent hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Animated Image Stage */}
              <div className="relative aspect-16/10 w-full overflow-hidden bg-white">
                <AnimatePresence initial={false} custom={slideDirection} mode="popLayout">
                  <motion.div
                    key={currentSlide.src}
                    custom={slideDirection}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 95vw, 896px"
                      className="object-contain p-2 sm:p-5 select-none"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Preload other slides invisibly so transitions have zero loading flash */}
                <div aria-hidden="true" className="pointer-events-none hidden">
                  {activeScreenshots.map((slide, idx) =>
                    idx !== activeSlideIndex ? (
                      <Image
                        key={slide.src}
                        src={slide.src}
                        alt=""
                        width={896}
                        height={560}
                        priority
                      />
                    ) : null
                  )}
                </div>

                {totalSlides > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goToPrevSlide}
                      aria-label="Previous screenshot"
                      className="absolute top-1/2 left-3 z-10 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-foreground shadow-sm backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-accent hover:text-accent active:scale-95"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goToNextSlide}
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-3 z-10 -translate-y-1/2 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface/90 text-foreground shadow-sm backdrop-blur-xs transition-all duration-200 hover:scale-105 hover:border-accent hover:text-accent active:scale-95"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption & Animated Slide Dots */}
              {(currentSlide.caption || totalSlides > 1) && (
                <div className="flex flex-col items-center justify-between gap-3 border-t border-border-subtle bg-surface px-5 py-4 sm:flex-row sm:px-7">
                  <div className="relative min-h-5 flex-1 overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.p
                        key={currentSlide.src}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="text-center text-xs leading-relaxed text-muted sm:text-left sm:text-sm"
                      >
                        {currentSlide.caption ?? currentSlide.alt}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  {totalSlides > 1 && (
                    <div
                      className="flex shrink-0 items-center gap-1.5"
                      aria-label="Slide indicators"
                    >
                      {activeScreenshots.map((slide, idx) => {
                        const isCurrent = idx === activeSlideIndex;
                        return (
                          <button
                            key={slide.src}
                            type="button"
                            onClick={() => jumpToSlide(idx)}
                            aria-label={`Go to screenshot ${idx + 1}`}
                            aria-current={isCurrent ? "true" : undefined}
                            className={`relative h-2 cursor-pointer rounded-full transition-all duration-300 ${
                              isCurrent
                                ? "w-7 bg-accent"
                                : "w-2 bg-border-strong hover:bg-accent/50"
                            }`}
                          />
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
