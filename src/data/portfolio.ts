export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Front-End" | "AI & Full-Stack" | "Leadership & QA";
  role?: string;
  summary: string;
  impact: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  screenshots?: ProjectScreenshot[];
  contextLabel?: string;
  year: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  employmentType: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  gpa: string;
  period: string;
  thesis: string;
  coursework: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  period: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const siteConfig = {
  name: "Ranti Eka",
  fullName: "Ranti Eka Zuliantika",
  role: "Front-End Developer",
  experienceBadge: "5+ Years of Front-End Experience",
  tagline:
    "Front-End Developer with 5+ years of experience building responsive and maintainable web applications.",
  bio: "I build modern web applications focused on clarity, accessibility, and subtle interaction design. Combining TypeScript precision with thoughtful, human-centered usability.",
  location: "Cimahi, West Java, Indonesia",
  phone: "+62 895-6404-31384",
  email: "rantieka67@gmail.com",
  resumeUrl: "https://drive.google.com/file/d/1GR6aYu0cAlem5h_Be6_8jyz3ohUCC5Km/view?usp=sharing",
  availability: "Available for select projects & full-time roles",
  socials: {
    github: "https://github.com/rantieka",
    linkedin: "https://www.linkedin.com/in/rantieka",
  },
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const experiences: ExperienceItem[] = [
  {
    id: "nineod-part-time",
    role: "Front-End Developer",
    employmentType: "Part-time",
    organization: "CV Nineod",
    period: "Jul 2025 — Sep 2026",
    location: "Cimahi, Indonesia",
    highlights: [
      "Developed web application features and reusable interface components using React tailored to evolving project requirements.",
      "Implemented unit testing for React components and pages using Jest to validate functionality and sustain long-term maintainability.",
    ],
  },
  {
    id: "nineod-lead",
    role: "Front-End Developer Lead",
    employmentType: "Full-time",
    organization: "CV Nineod",
    period: "Jan 2022 — Jun 2025",
    location: "Cimahi, Indonesia",
    highlights: [
      "Led and mentored 4 junior front-end developers, providing hands-on guidance on front-end fundamentals, implementation architecture, and problem-solving.",
      "Created 4–5 foundational training modules for entry-level developers and 1–2 case-based modules for intermediate developers to standardize technical onboarding.",
      "Defined task requirements, reviewed pull requests, and collaborated within Agile/Scrum sprints to maintain code quality and delivery velocity.",
      "Performed end-to-end UI testing with Cypress and component unit testing with Jest while championing reusable components and clean REST API patterns.",
    ],
  },
  {
    id: "nineod-full-time",
    role: "Front-End Developer",
    employmentType: "Full-time",
    organization: "CV Nineod",
    period: "Apr 2020 — Jan 2022",
    location: "Cimahi, Indonesia",
    highlights: [
      "Developed and maintained front-end solutions across 5+ client projects and 2 internal products, including applications serving international users.",
      "Built 10+ responsive pages, interactive features, and reusable UI components using HTML5, CSS3, Bootstrap, Tailwind CSS, jQuery, React, and Vue.js.",
      "Integrated front-end interfaces with REST APIs and built dynamic web views within Ruby on Rails applications.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "ability-examiner",
    title: "Automated Recruitment Selection System (Ability Examiner)",
    category: "AI & Full-Stack",
    role: "Web Developer",
    summary:
      "An automated web-based recruitment platform covering CV screening, candidate competency assessment, and structured selection evaluation.",
    impact:
      "Implemented the C4.5 data mining algorithm for candidate evaluation alongside Groq & Gemini LLM APIs for automated question generation and assessment summaries.",
    tags: ["Laravel", "Filament PHP", "Groq API", "Gemini API", "C4.5 Algorithm"],
    repoUrl: "https://github.com/rantieka/abilityExaminer",
    screenshots: [
      {
        src: "/projects/ability-examiner/hero-ae.png",
        alt: "Ability Examiner landing hero and AI evaluation card",
        caption:
          "Landing overview showcasing automated CV suitability scoring (Groq Llama 3.3) paired with C4.5 classification.",
      },
      {
        src: "/projects/ability-examiner/feature-ae.png",
        alt: "Three integrated selection modules overview",
        caption:
          "Three core modules working together: AI CV Screening, Online Competency Test, and C4.5 Decision Tree.",
      },
      {
        src: "/projects/ability-examiner/dm-ae.png",
        alt: "C4.5 Decision Tree rule structure diagram",
        caption:
          "Dynamic C4.5 decision tree thresholds combining AI CV Score and Online Exam Score for objective selection.",
      },
      {
        src: "/projects/ability-examiner/test-ae.png",
        alt: "Online competency test interface with live timer",
        caption:
          "Real-time Online Competency Test (CBT) interface with countdown timer and AI-generated technical questions.",
      },
      {
        src: "/projects/ability-examiner/score-ae.png",
        alt: "Detailed exam score and weighted skill breakdown",
        caption:
          "Detailed exam evaluation breaking down Knowledge vs. Technical sections and weighted skill categories.",
      },
      {
        src: "/projects/ability-examiner/result-ae.png",
        alt: "C4.5 model decision recommendation and AI candidate analysis",
        caption:
          "Final C4.5 decision recommendation complete with AI-generated candidate strengths and potential concerns.",
      },
    ],
    year: "2025",
  },
  {
    id: "client-web-platforms",
    title: "Multi-Client & International Web Applications",
    category: "Front-End",
    role: "Front-End Developer",
    summary:
      "Responsive client-facing and internal web applications delivered at CV Nineod, supporting diverse business workflows and international end users.",
    impact:
      "Shipped 10+ production pages and modular component libraries across 5+ client projects and 2 internal products with seamless REST API integration.",
    tags: ["React", "Vue.js", "Tailwind CSS", "Bootstrap", "REST API", "Ruby on Rails"],
    contextLabel: "CV Nineod • Client & Internal Projects",
    year: "2020 — 2026",
  },
  {
    id: "frontend-onboarding-qa",
    title: "Front-End Onboarding & Quality Engineering Initiative",
    category: "Leadership & QA",
    role: "Front-End Developer Lead",
    summary:
      "A structured technical curriculum and automated testing workflow designed to elevate code consistency across the front-end team at CV Nineod.",
    impact:
      "Authored 6+ structured training modules for 4 junior developers and established Jest unit testing plus Cypress UI testing standards.",
    tags: ["React", "Jest", "Cypress", "Code Review", "Agile / Scrum"],
    contextLabel: "CV Nineod • Engineering Leadership",
    year: "2022 — 2025",
  },
  {
    id: "personal-portfolio",
    title: "Minimalist Developer Portfolio",
    category: "Front-End",
    role: "Creator",
    summary:
      "A clean, accessible personal portfolio crafted with subtle motion, type-safe contact validation, and automated component testing.",
    impact:
      "Built on Next.js App Router & TypeScript with Zod validation and full Jest + React Testing Library test coverage.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod", "Jest"],
    repoUrl: "https://github.com/rantieka/portfolio",
    year: "2026",
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Front-End Engineering",
    description: "Building responsive, reusable, and accessible user interfaces.",
    skills: [
      "React",
      "Vue.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5 & CSS3",
      "jQuery",
    ],
  },
  {
    category: "Back-End & Integration",
    description: "Connecting front-end experiences with data, APIs, and AI services.",
    skills: [
      "REST API Integration",
      "PHP",
      "Laravel & Filament PHP",
      "Ruby on Rails",
      "Groq & Gemini APIs",
    ],
  },
  {
    category: "Testing & Dev Tools",
    description: "Validating functionality and maintaining clean engineering workflows.",
    skills: [
      "Jest",
      "React Testing Library",
      "Cypress (UI Testing)",
      "Git & GitHub",
      "Linux",
    ],
  },
  {
    category: "Leadership & Collaboration",
    description: "Guiding teams, reviewing code, and delivering iteratively.",
    skills: [
      "Leadership & Mentoring",
      "Teamwork & Collaboration",
      "Agile / Scrum",
      "Problem-Solving",
      "Adaptability & Time Management",
    ],
  },
];

export const education: EducationItem = {
  institution: "Universitas Widyatama",
  degree: "Bachelor's Degree in Informatics Engineering",
  gpa: "3.60 / 4.00",
  period: "2022 — 2026",
  thesis:
    "Application of the C4.5 Algorithm in Test Result Evaluation for Employee Recruitment Systems",
  coursework: [
    "Web-Based Application Development",
    "Human-Computer Interaction",
    "Software Engineering",
    "Algorithms & Programming",
    "Object-Oriented Programming",
    "Database Systems",
    "Data Structures & Advanced Algorithms",
  ],
};

export const certifications: CertificationItem[] = [
  {
    name: "Junior Web Programmer",
    issuer: "BNSP (Badan Nasional Sertifikasi Profesi)",
    period: "2025 — 2028",
  },
  {
    name: "IT Essentials",
    issuer: "Cisco Networking Academy",
    period: "2023",
  },
];

export const languages: LanguageItem[] = [
  {
    language: "Bahasa Indonesia",
    proficiency: "Native / Fluent",
  },
  {
    language: "English",
    proficiency: "Working Proficiency",
  },
];
