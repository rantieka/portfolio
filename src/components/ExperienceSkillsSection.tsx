"use client";

import { motion } from "framer-motion";
import { Briefcase, Layers } from "lucide-react";
import { experiences, skillGroups } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-20 sm:py-24 border-t border-border-subtle/80 bg-surface-soft/55"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-widest text-accent uppercase">
              02 / Professional Experience
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              5+ years of{" "}
              <span className="font-serif italic font-medium text-accent">
                career
              </span>{" "}
              progression.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Growing from hands-on Front-End Developer across international client
              projects into Front-End Developer Lead mentoring 4 engineers at CV Nineod.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-px before:bg-border-strong">
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
                  className="relative pl-12"
                >
                  <span className="absolute top-1.5 left-0 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-surface-blush text-accent">
                    <Briefcase className="h-3.5 w-3.5" />
                  </span>

                  <div className="rounded-3xl border border-border-subtle bg-surface p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-lg font-semibold text-foreground">
                            {exp.role}
                          </h3>
                          <span className="rounded-full bg-surface-blush px-2.5 py-0.5 text-[11px] font-medium text-accent">
                            {exp.employmentType}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-medium text-accent">
                          {exp.organization}
                        </p>
                      </div>
                      <div className="text-xs text-subtle">
                        <span>{exp.period}</span>
                        <span className="mx-1.5">•</span>
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                      {exp.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/75"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="py-20 sm:py-24 border-t border-border-subtle/80 bg-surface-soft/55"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            04 / Skills &amp; Competencies
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Technical{" "}
            <span className="font-serif italic font-medium text-accent">
              toolkit
            </span>{" "}
            &amp; leadership.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: "easeOut" }}
              className="flex flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-7"
            >
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <Layers className="h-4 w-4" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm text-muted">{group.description}</p>
              </div>

              <ul className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border-subtle bg-surface-soft px-3 py-1.5 text-xs font-medium text-foreground/90"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
