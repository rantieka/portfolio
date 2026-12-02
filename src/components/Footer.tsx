import { Heart, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-border-subtle bg-surface py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row lg:px-8">
        <p className="inline-flex items-center gap-1.5 text-xs text-muted">
          <span>&copy; {currentYear} {siteConfig.fullName}. Crafted with</span>
          <Heart className="h-3.5 w-3.5 fill-accent text-accent" aria-hidden="true" />
        </p>

        <div className="flex items-center gap-4 text-muted">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-accent"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-accent"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email"
            className="transition-colors hover:text-accent"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
