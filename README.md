# Minimalist Portfolio — Next.js + TypeScript

A modern, minimalist developer portfolio featuring subtle feminine warm-rose accents, fluid micro-interactions, type-safe form validation, and automated testing.

## Tech Stack

- **Framework:** [Next.js](https://nextjs.org) (App Router) + **TypeScript**
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com) + [Zod](https://zod.dev)
- **Testing:** [Jest](https://jestjs.io) + [React Testing Library](https://testing-library.com)
- **Deployment:** Ready for [Vercel](https://vercel.com)

## Getting Started

```bash
# Start local development server
npm run dev

# Run unit & component test suite
npm test

# Create optimized production build
npm run build
```

Open `http://localhost:3000` in your browser to preview the portfolio.

## Customizing Your Content

All personal details, projects, experience entries, and skills are centralized in one typed file:

- `src/data/portfolio.ts` — Update `siteConfig`, `projects`, `experiences`, and `skillGroups`.
- `src/app/globals.css` — Fine-tune the warm alabaster and dusty-rose CSS variables (`--accent`, `--surface-blush`, `--background`).
- `src/app/api/contact/route.ts` — Connect an email provider (e.g., Resend or Formspree) when ready for live inbox delivery.

## Deploying to Vercel

1. Push this `portfolio` folder to a GitHub, GitLab, or Bitbucket repository:
   ```bash
   git add .
   git commit -m "feat: initial minimalist portfolio"
   git branch -M main
   git remote add origin <YOUR_REPO_URL>
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel automatically detects **Next.js** (`npm run build`). Click **Deploy** — zero extra configuration required.
