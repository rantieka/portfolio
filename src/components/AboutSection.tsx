"use client";

import { motion } from "framer-motion";
import { Code2, ShieldCheck, Users } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Reusable Component Systems",
    description:
      "Building responsive, clean interfaces with React, Vue.js, Tailwind CSS, and structured REST API integrations across client and internal products.",
  },
  {
    icon: Users,
    title: "Leadership & Mentoring",
    description:
      "Experienced in guiding junior developers, designing structured onboarding modules, reviewing pull requests, and collaborating in Agile/Scrum sprints.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Testing Workflows",
    description:
      "Validating components, pages, and user flows with Jest unit tests and Cypress UI testing to keep codebases maintainable as they scale.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 border-t border-border-subtle/80">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-accent uppercase">
            01 / Summary &amp; Focus
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Scalable front-end practices with{" "}
            <span className="font-serif italic font-medium text-accent">
              human-centered
            </span>{" "}
            collaboration.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Over the past 5+ years, I&apos;ve delivered responsive web solutions for local and
            international audiences while fostering clean engineering habits, structured code
            reviews, and supportive team mentorship.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
                className="rounded-3xl border border-border-subtle bg-surface p-7 transition-all duration-300 hover:border-border-strong hover:shadow-[0_10px_30px_-15px_rgba(181,101,118,0.12)]"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-surface-blush text-accent">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
