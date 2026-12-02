"use client";

import { motion } from "framer-motion";
import { Award, Globe, GraduationCap } from "lucide-react";
import { certifications, education, languages } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24 border-t border-border-subtle/80">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            05 / Education &amp; Credentials
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Academic{" "}
            <span className="font-serif italic font-medium text-accent">
              foundation
            </span>{" "}
            &amp; certifications.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* University Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 rounded-3xl border border-border-subtle bg-surface p-7 sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {education.institution}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-accent">
                    {education.degree}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="rounded-full bg-surface-blush px-3 py-1 text-xs font-semibold text-accent">
                  GPA {education.gpa}
                </span>
                <span className="text-xs text-subtle">{education.period}</span>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-border-subtle/80 bg-surface-soft p-4">
              <p className="text-xs font-semibold tracking-wider text-accent uppercase">
                Undergraduate Thesis
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/90">
                {education.thesis}
              </p>
            </div>

            <div className="mt-6">
              <p className="text-xs font-medium text-subtle">Relevant Coursework</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-full border border-border-subtle bg-background px-3 py-1 text-xs text-muted"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Certifications & Languages Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
              className="rounded-3xl border border-border-subtle bg-surface p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <Award className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Licenses &amp; Certifications
                </h3>
              </div>

              <ul className="mt-5 space-y-4">
                {certifications.map((cert) => (
                  <li
                    key={cert.name}
                    className="flex items-baseline justify-between gap-4 border-b border-border-subtle/70 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {cert.name}
                      </p>
                      <p className="text-xs text-muted">{cert.issuer}</p>
                    </div>
                    <span className="shrink-0 font-serif italic text-xs text-subtle">
                      {cert.period}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
              className="rounded-3xl border border-border-subtle bg-surface p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <Globe className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">Languages</h3>
              </div>

              <ul className="mt-5 space-y-3">
                {languages.map((item) => (
                  <li
                    key={item.language}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="font-medium text-foreground">
                      {item.language}
                    </span>
                    <span className="rounded-full bg-surface-soft px-3 py-1 text-xs text-muted border border-border-subtle">
                      {item.proficiency}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
