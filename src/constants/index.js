import {
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  git,
  figma,
  nextjs,
  graphql,
  claude,
  brightside,
  webrise,
  amai,
  videoly,
  waTechnology,
  uiKit,
  indiepub,
  wilbo,
  catfriendly,
  threejs,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

// Each technology renders its own WebGL canvas. Together with the hero,
// earth and stars canvases the page sits at the browser limit of 16 live
// WebGL contexts, so keep this list at 13 entries or fewer.
const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next.js",
    icon: nextjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "GraphQL",
    icon: graphql,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "Claude",
    icon: claude,
  },
];

const skills = [
  {
    title: "Core",
    items:
      "React 19, TypeScript, Next.js 16 (App Router, Server Components, Cache Components, Turbopack), JavaScript (ESNext), GraphQL",
  },
  {
    title: "Architecture",
    items:
      "BFF, SSR and Partial Pre-rendering (PPR), micro-frontends, feature flags, shadow and canary releases, Server-Sent Events, WebSockets",
  },
  {
    title: "UI & state",
    items:
      "Tailwind CSS v4, design tokens, shadcn/ui, Radix UI, Storybook, TanStack Query, Redux Toolkit, Zustand, React Hook Form",
  },
  {
    title: "APIs & security",
    items: "REST, OpenAPI, Zod, JWT (RS256/JWKS), HttpOnly session cookies",
  },
  {
    title: "Leadership & delivery",
    items:
      "ADRs, system design, legacy platform migration, CI/CD and environments, mentoring, technical hiring",
  },
  {
    title: "AI & tooling",
    items:
      "Claude Code, Gemini, Cursor, OpenAI Codex, MCP, New Relic, Sentry, GitLab, Vercel, Jira, Figma",
  },
];

// Newest first.
const experiences = [
  {
    title: "Frontend Solutions Architect",
    company_name: "WA Technology",
    company_description: "iGaming platform provider",
    icon: waTechnology,
    iconFill: true,
    date: "May 2024 – Present",
    points: [
      "Led the cross-team migration from a legacy PHP/jQuery platform to React and Next.js: moved all 7 client brands and cut page load time by 30%.",
      "Designed the architecture for a standalone Next.js 16 platform with a Backend-for-Frontend (BFF) layer: contract-first API (Zod/OpenAPI), HttpOnly session security, edge caching and a gradual PHP → Rust backend migration.",
      "Drive frontend architecture decisions through Architecture Decision Records (ADRs); wrote the team’s coding standards, documentation and guidelines.",
      "Mentor a team of 10 frontend developers through adopting React, Next.js and TypeScript.",
      "Introduced AI coding agents (Claude, Gemini) into the team’s workflow for code review, test writing and documentation.",
      "Designed the frontend CI/CD pipelines and worked with the DevOps team to set up test, staging and production environments, enabling daily releases from Monday to Thursday.",
      "Plan the migration and new-feature roadmaps with senior leadership and represent frontend in their planning meetings.",
      "Led frontend hiring: wrote technical tasks, screened 120+ candidates and ran 9 technical interviews to hire a senior frontend engineer.",
    ],
  },
  {
    title: "Frontend Engineer",
    company_name: "WA Technology",
    company_description: "iGaming platform provider",
    icon: waTechnology,
    iconFill: true,
    date: "Dec 2023 – Apr 2024",
    points: [
      "Delivered a new bonus system for client brands, growing active players by 15% in 6 months.",
      "Refactored legacy frontend code, cutting production bugs by 55%.",
      "Built and shipped client features end to end; took part in sprint planning and worked with the backend, QA and product teams.",
    ],
  },
  {
    title: "Frontend Engineer",
    company_name: "Videoly",
    icon: videoly,
    iconBg: "#E6DEDD",
    date: "Mar 2023 – Nov 2023",
    points: [
      "Built a B2B prioritization tool for internal teams with Ember.js and TypeScript.",
      "Developed a UI kit shared across Videoly apps.",
      "Built new features for the internal SPA and refactored legacy code in an internal service.",
      "Wrote acceptance, integration and unit tests with QUnit; set up CI/CD with Heroku.",
      "Worked with designers and the sales team to improve product UX; did code reviews and sprint planning.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "AMAI",
    icon: amai,
    iconBg: "#000000",
    date: "Nov 2021 – Feb 2023",
    points: [
      "Co-built indiepub.ai, a web app for creating audiobooks with AI, and owned its web interface and editor.",
      "Built React UI components from Figma designs and connected them to the backend through GraphQL.",
      "Maintained the npm package for the app editor.",
      "Took part in sprint planning, wrote tasks for backend developers, reviewed code and fixed bugs after QA.",
    ],
    stack:
      "React, TypeScript, Next.js, GraphQL, Auth0, Material UI, Styled Components, GitLab CI/CD.",
  },
  {
    title: "Frontend Developer",
    company_name: "Webrise",
    icon: webrise,
    iconBg: "#E6DEDD",
    date: "Apr 2021 – Oct 2021",
    points: [
      "Launched an educational platform for veterinary specialists with React.",
      "Built and refactored SPAs for corporate clients, including banks and insurance companies.",
      "Built corporate websites, landing pages and email templates with React and vanilla JS.",
    ],
  },
  {
    title: "Frontend Developer",
    company_name: "Brightside",
    icon: brightside,
    iconBg: "#FFFFFF",
    date: "Jul 2014 – Mar 2021",
    points: [
      "Built responsive websites, online stores and landing pages for large companies, e-commerce shops and news portals.",
      "Worked in a cross-functional team of 7 (2 frontend developers, a backend developer, 3 designers and a product owner), taking projects from design to production.",
      "Streamlined the team’s workflow by automating builds and improving web performance, raising the team’s output from 3 to 8 projects a year.",
    ],
  },
];

const education = [
  {
    title: "Master’s degree, IT Technologies and English",
    school: "Kursk State University",
    date: "2003 – 2008",
  },
];

const courses = [
  {
    title: "Complete React Developer: Zero to Mastery",
    school: "Zero To Mastery, Udemy",
    date: "Feb 2025",
    link: "https://www.udemy.com/certificate/UC-8973f204-144e-4bb3-aa19-f12a79ac078f/",
  },
  {
    title: "Programmer, IT Technologies and Automation",
    school: "ISTIM",
    date: "Jul 2019 – Oct 2019",
  },
  {
    title:
      "Full Stack Web Development Certification, Computer Software Engineering",
    school: "freeCodeCamp",
    date: "2015 – 2016",
  },
];

// The project marked "featured" is the large card on top. Mark only one.
const projects = [
  {
    name: "UI Kit",
    featured: true,
    description:
      "A themeable React UI kit for sportsbook and casino products, with light and dark modes. Built with TypeScript, Radix and design tokens and documented in Storybook. I led the frontend.",
    stats: [
      { value: "91", label: "components" },
      { value: "6", label: "themes" },
      { value: "208", label: "unit tests" },
    ],
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "radix",
        color: "pink-text-gradient",
      },
      {
        name: "storybook",
        color: "orange-text-gradient",
      },
    ],
    image: uiKit,
    source_code_link:
      "https://ui-kit-orcin.vercel.app/?path=/docs/introduction--docs",
    link_label: "Open Storybook",
  },
  {
    name: "Indiepub",
    description:
      "indiepub.ai is a web app for creating audiobooks with AI. I co-built it with the AMAI team and owned its web interface and editor.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "nextjs",
        color: "green-text-gradient",
      },
      {
        name: "materialui",
        color: "pink-text-gradient",
      },
    ],
    image: indiepub,
  },
  {
    name: "Wilbo",
    description:
      "Wilbo.ru is online store of robots. One of my main task were coding of landing pages for goods. I worked together with another frontend on this project to make it fully responsive, nice and clean.",
    tags: [
      {
        name: "javascript",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: wilbo,
    source_code_link: "https://wilbo.ru",
  },
  {
    name: "Catfriendly",
    description:
      "Cat Friendly is a large educational platform for veterinary specialists, which I launched at Webrise. Built with React, HTML and SCSS.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: catfriendly,
    source_code_link: "https://catfriendly.ru",
  },
];

export { technologies, skills, experiences, education, courses, projects };
