/**
 * Single source of truth for all portfolio content.
 *
 * Everything rendered on the site comes from this file, so updating your
 * details, projects, experience or FAQ never requires touching a component.
 *
 * Honesty rule: only add facts you can stand behind. Testimonials stay empty
 * until you have real, attributable client reviews — the section hides itself
 * automatically while the list is empty.
 */

export const SITE_URL = "https://mujahidali.vercel.app";

/**
 * Home page title & description. Keep the static copies in index.html
 * (<title>, description, og:* and twitter:* tags) identical to these, since
 * crawlers read index.html before any JavaScript runs.
 */
export const SEO = {
  title: "Mujahid Ali — Freelance Next.js & Laravel Developer | Bilingual & Arabic RTL Websites",
  description:
    "Freelance full stack developer building bilingual web apps and websites for Gulf and European businesses — Arabic (RTL), English, German and French — with Next.js and Laravel.",
};

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type ProjectCategory = "Client Work" | "Full Stack" | "Frontend" | "Dashboard";

export interface CaseStudy {
  role: string;
  type: string;
  overview: string;
  challenge: string;
  approach: string[];
  features: string[];
  outcome: string;
  learnings?: string;
  gallery?: string[];
}

export interface Project {
  slug: string;
  title: string;
  /** Client or organisation the project was built for. */
  client?: string;
  /** Industry, shown on featured cards. */
  sector?: string;
  category: ProjectCategory;
  summary: string;
  /** Real screenshot. Leave empty to show a generated cover instead. */
  image?: string;
  tech: string[];
  live?: string;
  /** Optional label for the live link, e.g. when it opens a login screen. */
  liveLabel?: string;
  github?: string;
  featured?: boolean;
  /** Languages the live site is published in — highlighted on cards. */
  languages?: string[];
  /** True when the site supports right-to-left (Arabic) layouts. */
  rtl?: boolean;
  /** True when prices can be shown in more than one currency. */
  multiCurrency?: boolean;
  caseStudy?: CaseStudy;
}

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
  icon: "layers" | "layout" | "server" | "dashboard" | "figma" | "gauge" | "languages";
  /** Shown as a wide, highlighted card at the top of the grid. */
  highlight?: boolean;
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

/** Month in "YYYY-MM" form, e.g. "2026-01". */
type YearMonth = `${number}-${string}`;

export interface ExperiencePosition {
  title: string;
  employmentType: string;
  start: YearMonth;
  end: YearMonth | "present";
  workMode: "Remote" | "On-site" | "Hybrid";
}

export interface ExperienceItem {
  company: string;
  title: string;
  employmentType: string;
  start: YearMonth;
  /** Use "present" for a current role. */
  end: YearMonth | "present";
  location: string;
  workMode: "Remote" | "On-site" | "Hybrid";
  responsibilities: string[];
  stack: string[];
  /** Earlier or overlapping positions at the same company. */
  progression?: ExperiencePosition[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  source?: string;
  sourceUrl?: string;
}

export interface Faq {
  q: string;
  a: string;
}

/* ------------------------------------------------------------------ */
/* Profile                                                             */
/* ------------------------------------------------------------------ */

export const PROFILE = {
  name: "Mujahid Ali",
  firstName: "Mujahid",
  role: "Full Stack Developer",
  location: "Hyderabad, Pakistan",
  timezone: "PKT · UTC+5",
  availability: "Available for freelance projects",
  summary:
    "I build multilingual websites and web apps — including Arabic right-to-left layouts — with Next.js on the frontend and Laravel on the backend. One developer from database to UI, with working hours that overlap the Gulf and Europe.",
  about: [
    "I'm a full stack developer from Pakistan who enjoys turning ideas into products people can actually use. On the frontend I work with React, Next.js and TypeScript; on the backend I build with PHP, Laravel, MySQL and REST APIs.",
    "My focus is the part clients feel most: interfaces that are fast and easy to use, backends that are structured and maintainable, and code that the next developer can pick up without a headache.",
    "I work remotely with clear communication, regular progress updates and a staging link early — so you see real progress, not a surprise at the end.",
  ],
  experienceYears: "3+",
  email: "aleemujahid445@gmail.com",
  phone: "+92 306 3358996",
  whatsapp: "923063358996",
  photo: "/mujahid.jpeg",
  social: {
    github: "https://github.com/Mujahidali1232",
    // Add your profile URLs here — empty values are hidden automatically.
    linkedin: "https://www.linkedin.com/in/mujahid-ali786/",
    twitter: "",
  },
};

/* ------------------------------------------------------------------ */
/* Freelance settings — edit these in one place                        */
/* ------------------------------------------------------------------ */

export const FREELANCE = {
  /**
   * TODO: replace "TODO" with your real starting price, e.g. "500" or "1,000".
   * Shown as "Projects typically start from $<value>" in Services and the FAQ.
   */
  startingPrice: "TODO",
  /**
   * Calendly (or similar) booking link for the "Book a 15-min call" button.
   * Set VITE_CALENDLY_URL in .env / Vercel. The button is hidden while it is empty.
   */
  calendlyUrl: (import.meta.env.VITE_CALENDLY_URL as string | undefined)?.trim() || "",
};

export const PRICING_LINE = `Projects typically start from $${FREELANCE.startingPrice}.`;

/**
 * Testimonials stay hidden until this is true AND the TESTIMONIALS list below
 * contains real, attributable reviews.
 */
export const SHOW_TESTIMONIALS = false;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

const GH = "https://github.com/Mujahidali1232";

export const PROJECTS: Project[] = [
  /* ---- Client work: live production websites ------------------------ */
  /* Descriptions and stacks are taken from what each live site shows.    */
  {
    slug: "ingenev",
    title: "INGENEV",
    client: "Ingenev Power",
    category: "Client Work",
    sector: "Energy infrastructure",
    summary:
      "Marketing platform for a modular, behind-the-meter power company supplying 5–100 MW to mission-critical facilities — with an interactive 3D hardware viewer, a cost calculator and a deployment inquiry flow.",
    image: "/projects/ingenev.webp",
    tech: ["Next.js", "React", "Tailwind CSS", "3D Viewer", "Turnstile"],
    live: "https://www.ingenevpower.com/",
    featured: true,
  },
  {
    slug: "mprog",
    title: "MProG",
    client: "Mobile Product Genius",
    category: "Client Work",
    sector: "Automotive training & events",
    summary:
      "Bilingual (English / German) website for an automotive training, consulting and premium-events agency — cinematic video hero, service pages and an insights section.",
    image: "/projects/mprog.webp",
    tech: ["Next.js", "React", "Tailwind CSS", "i18n", "Vercel"],
    live: "https://mprog-website.vercel.app/",
    github: `${GH}/mprog-website`,
    featured: true,
    languages: ["English", "German"],
  },
  {
    slug: "kapl",
    title: "KAPL",
    client: "King Abdulaziz Public Library",
    category: "Client Work",
    sector: "Culture & public services",
    summary:
      "Official bilingual (Arabic / English) website for King Abdulaziz Public Library in Saudi Arabia — library services, cultural projects, a media centre and online e-services for researchers.",
    image: "/projects/kapl.webp",
    tech: ["Angular", "Bootstrap", "E-Services"],
    live: "https://kapl.org.sa/en",
    featured: true,
    languages: ["Arabic", "English"],
    rtl: true,
  },
  {
    slug: "qhmc-pro",
    title: "QHMC Pro",
    client: "Quality Home Medical Care",
    category: "Client Work",
    sector: "Healthcare SaaS",
    summary:
      "Quality Homecare System — a web application for homecare agencies, used behind a secure staff login to run day-to-day homecare operations.",
    image: "/projects/qhmc.webp",
    tech: ["Laravel", "PHP", "MySQL", "jQuery", "Bootstrap"],
    live: "https://qhmcpro.com/",
    liveLabel: "Visit app (login)",
    featured: true,
  },
  {
    slug: "yeyo-rental",
    title: "YEYO Rental",
    client: "YEYO",
    category: "Client Work",
    sector: "Car rental & mobility",
    summary:
      "Car and van rental booking platform — pickup and return search with dates, fleet listings with daily pricing, subscriptions, corporate rates, account management and English / French with multi-currency.",
    image: "/projects/yeyo.webp",
    tech: ["Tailwind CSS", "Bootstrap", "jQuery", "Leaflet Maps"],
    live: "https://rental.yeyocar.com/",
    featured: true,
    languages: ["English", "French"],
    multiCurrency: true,
  },
  {
    slug: "ovatify",
    title: "Ovatify",
    category: "Full Stack",
    summary:
      "A music creation and management platform built with Laravel 12 — AI-powered track generation, a marketplace for beats and vocals, Stripe payments and a dark-themed dashboard.",
    image: "/projects/ovatify.webp",
    tech: ["Laravel 12", "PHP", "MySQL", "Stripe", "AI Integration", "Blade"],
    github: `${GH}/ovatify`,
    featured: true,
    caseStudy: {
      role: "Full Stack Developer",
      type: "Web platform · Marketplace",
      overview:
        "Ovatify is a platform for music creators to generate tracks with AI, manage their catalogue and buy or sell beats and vocals in a built-in marketplace.",
      challenge:
        "The product combines three very different concerns in one application: AI-assisted content generation, a two-sided marketplace and paid transactions. Each needed to feel like part of one coherent product while staying separate enough in code to evolve independently.",
      approach: [
        "Built on Laravel 12 with a clear separation between marketplace, payments and generation features so each area can grow without tangling the others.",
        "Integrated Stripe for checkout so purchases of beats and vocals are handled by a proven payment provider instead of custom payment logic.",
        "Connected an AI generation service behind the application's own endpoints, keeping provider details out of the UI.",
        "Designed a dark-themed dashboard with Blade templates so creators can manage tracks, listings and purchases in one place.",
      ],
      features: [
        "AI-powered track generation",
        "Marketplace for beats and vocals",
        "Stripe-powered payments",
        "Creator dashboard for managing tracks and listings",
        "Authentication and user accounts",
      ],
      outcome:
        "A working full stack platform that brings content generation, a marketplace and payments together in a single Laravel codebase.",
    },
  },
  {
    slug: "php-travel-blog",
    title: "PHP Travel Blog",
    category: "Full Stack",
    summary:
      "A travel blog built on a custom MVC architecture with secure authentication, an admin dashboard, full CRUD, image uploads, SEO and comment moderation.",
    tech: ["PHP", "MySQL", "Bootstrap 5", "MVC"],
    github: `${GH}/php-travel-blog`,
    caseStudy: {
      role: "Full Stack Developer",
      type: "Content platform · CMS",
      overview:
        "A complete blogging platform for travel content: public pages for readers and an admin area to write, publish and moderate posts and comments.",
      challenge:
        "Build a content system without a framework doing the heavy lifting — routing, authentication, database access and an admin area all had to be structured cleanly so the project stays maintainable as it grows.",
      approach: [
        "Implemented an MVC structure in plain PHP to separate routing, data access and views.",
        "Designed a relational MySQL schema for posts, categories, users and comments.",
        "Added secure authentication and an admin dashboard for managing content.",
        "Built the responsive interface with Bootstrap 5 and added SEO-friendly page structure.",
      ],
      features: [
        "Full CRUD for posts",
        "Image uploads",
        "Admin dashboard",
        "Comment moderation",
        "SEO-friendly pages",
        "Responsive layout",
      ],
      outcome:
        "A deployable content platform demonstrating backend fundamentals: MVC architecture, authentication, relational data and an admin workflow.",
    },
  },
  {
    slug: "healthcare-portal",
    title: "Healthcare Management Portal",
    category: "Dashboard",
    summary:
      "A dual-portal dashboard for healthcare facility management and professional shift tracking, built with React 19, Vite and Framer Motion.",
    image: "/projects/healthcare.webp",
    tech: ["React 19", "Vite", "Framer Motion", "JavaScript"],
    live: "https://healthcare-management-professional-wine.vercel.app",
    github: `${GH}/Healthcare-Management-Professional-Portal-Dashboard`,
    caseStudy: {
      role: "Frontend Developer",
      type: "Dashboard · Two user portals",
      overview:
        "A healthcare staffing product with two separate experiences: one portal for facilities that need staff, and one for professionals who track their shifts.",
      challenge:
        "Two audiences with different goals share one product. Facilities care about coverage and compliance; professionals care about their shifts. The interface had to serve both without becoming cluttered or confusing.",
      approach: [
        "Split the product into two portals with their own navigation and dashboards while sharing components underneath.",
        "Built on React 19 and Vite for a fast development loop and quick page loads.",
        "Used Framer Motion for restrained transitions that make state changes easier to follow.",
        "Created a marketing landing page that explains the service and routes each audience to the right portal.",
      ],
      features: [
        "Facility management portal",
        "Professional shift-tracking portal",
        "Landing page with clear calls to action",
        "Animated, responsive UI",
      ],
      outcome:
        "A clear two-portal frontend where each audience gets a focused dashboard instead of one overloaded screen.",
    },
  },
  {
    slug: "national-auto-parts",
    title: "National Auto Parts (NAPCO)",
    category: "Frontend",
    summary:
      "Website for National Auto Parts Co. (NAPCO), a Land Rover parts specialist in the UAE since 1963. Built with React, Vite and Tailwind CSS.",
    image: "/projects/napco.webp",
    tech: ["React", "Vite", "Tailwind CSS"],
    github: `${GH}/National-auto-parts`,
    caseStudy: {
      role: "Frontend Developer",
      type: "Business website",
      overview:
        "A company website for an established Land Rover parts specialist in the UAE, presenting the business, its history and its products online.",
      challenge:
        "An established business needed a modern web presence that communicates decades of trust while remaining simple for customers to navigate on any device.",
      approach: [
        "Built a component-based React site with Vite for fast loads.",
        "Used Tailwind CSS to keep the design consistent across pages and breakpoints.",
        "Structured content so customers can quickly find the company, its parts range and contact details.",
      ],
      features: [
        "Responsive company website",
        "Reusable React components",
        "Consistent design system with Tailwind CSS",
      ],
      outcome:
        "A modern, responsive website that gives a long-standing business a clean, professional presence online.",
    },
  },
  {
    slug: "hotel-booking-app",
    title: "Hotel Booking App",
    category: "Frontend",
    summary:
      "A responsive hotel booking application with intuitive search and a modern interface.",
    image: "/projects/hotel.webp",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    live: "https://hotel-booking-app-5z81.vercel.app",
    github: `${GH}/hotel-booking-app`,
  },
  {
    slug: "react-admin-panel",
    title: "React Admin Panel",
    category: "Dashboard",
    summary:
      "An admin panel that streamlines administrative workflows with data visualisation.",
    image: "/projects/admin.webp",
    tech: ["React", "JavaScript", "Tailwind CSS"],
    live: "https://case-study-qfw4.vercel.app/",
    github: `${GH}/React.adminPannel`,
  },
  {
    slug: "react-store",
    title: "React Store",
    category: "Frontend",
    summary: "An e-commerce storefront built with React and TypeScript.",
    image: "/projects/react-store.webp",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    live: "https://react-store-eight-gamma.vercel.app",
    github: `${GH}/React-Store`,
  },
];

export const CASE_STUDIES = PROJECTS.filter((p) => p.caseStudy);

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Interfaces that are fast, accessible and easy to maintain.",
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "Backend",
    description: "Structured server-side logic, data models and APIs.",
    items: ["PHP", "Laravel", "MySQL", "REST APIs"],
  },
  {
    title: "UI",
    description: "Consistent design systems across every screen size.",
    items: ["Tailwind CSS", "Material UI", "Bootstrap", "Responsive Design"],
  },
  {
    title: "Tools & Workflow",
    description: "Version control, design handoff and AI-assisted development.",
    items: ["Git", "GitHub", "Figma", "Cursor", "Claude", "ChatGPT", "GitHub Copilot"],
  },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export const SERVICES: Service[] = [
  {
    title: "Multilingual & RTL Websites",
    description:
      "Bilingual websites and web apps for Gulf and European audiences — Arabic right-to-left layouts, clean language switching and prices in more than one currency.",
    deliverables: ["Arabic RTL layouts", "i18n & language switching", "Multi-currency pricing", "Bilingual content structure"],
    icon: "languages",
    highlight: true,
  },
  {
    title: "Full Stack Web Applications",
    description:
      "End-to-end products — database, backend, APIs and frontend — built as one coherent system.",
    deliverables: ["Laravel / PHP backend", "React or Next.js frontend", "MySQL data model", "Deployment"],
    icon: "layers",
  },
  {
    title: "Frontend Development",
    description:
      "Responsive, fast interfaces with React, Next.js and TypeScript that feel good to use.",
    deliverables: ["Component architecture", "Responsive layouts", "Animations", "SEO basics"],
    icon: "layout",
  },
  {
    title: "Backend & REST APIs",
    description:
      "Clean, documented APIs and server logic your frontend and mobile apps can rely on.",
    deliverables: ["REST endpoints", "Authentication", "Database design", "Third-party integrations"],
    icon: "server",
  },
  {
    title: "Dashboards & Admin Panels",
    description:
      "Internal tools that turn data and workflows into clear, usable screens.",
    deliverables: ["Role-based views", "Tables & filters", "Charts", "CRUD workflows"],
    icon: "dashboard",
  },
  {
    title: "Figma to Code",
    description:
      "Pixel-accurate implementation of your designs as clean, reusable, accessible components.",
    deliverables: ["Design-faithful UI", "Reusable components", "Tailwind / MUI", "Cross-browser QA"],
    icon: "figma",
  },
  {
    title: "Improvements & Maintenance",
    description:
      "Fixing bugs, improving performance and adding features to existing React or Laravel apps.",
    deliverables: ["Bug fixing", "Performance tuning", "Refactoring", "New features"],
    icon: "gauge",
  },
];

/* ------------------------------------------------------------------ */
/* Professional experience — as listed on LinkedIn (newest first)      */
/* ------------------------------------------------------------------ */

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "HabibiSoft",
    title: "Frontend Developer (React / Next.js)",
    employmentType: "Full-time",
    start: "2025-12",
    end: "2026-08",
    location: "Dubai, United Arab Emirates",
    workMode: "Remote",
    responsibilities: [
      "Built and maintained the frontend of Piqla’s admin portal (ride-hailing) with React, Next.js, TypeScript and Tailwind CSS — dashboards for users, drivers, bookings and business workflows.",
      "Implemented data-heavy tables with filtering, search and pagination, and integrated multiple REST APIs for real-time data management.",
      "Built the corporate websites for Piqla and Constell Business Solutions, focused on performance, responsiveness and SEO best practices.",
      "Converted Figma designs into pixel-perfect, reusable UI components; improved performance with lazy loading, code splitting and caching.",
      "Worked in an Agile team with designers, backend and QA engineers: code reviews, Git workflow, testing and production deployments.",
    ],
    stack: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "REST APIs", "Figma", "Git"],
  },
  {
    company: "FIDSOR Pvt. Ltd",
    title: "Frontend Developer",
    employmentType: "Full-time",
    start: "2025-06",
    end: "2025-10",
    location: "Islamabad, Pakistan",
    workMode: "On-site",
    responsibilities: [
      "Developed dynamic, responsive web applications to project requirements, optimized for desktop, tablet and mobile.",
      "Implemented and maintained frontend features across multiple projects.",
      "Debugged frontend issues to improve stability and cross-browser compatibility.",
      "Collaborated with the team on planning and delivering new features.",
    ],
    stack: ["React.js", "TypeScript", "JavaScript", "Tailwind CSS", "MUI", "Bootstrap"],
  },
  {
    company: "Hidaya Institute of Science & Technology (HIST)",
    title: "Web Developer",
    employmentType: "Full-time",
    start: "2025-02",
    end: "2025-05",
    location: "Jamshoro, Sindh, Pakistan",
    workMode: "On-site",
    responsibilities: [
      "Built responsive websites with HTML5, CSS3, Bootstrap, JavaScript and PHP for desktop and mobile.",
      "Integrated PHP backend functionality with MySQL databases for storing, retrieving and managing application data.",
      "Developed a Travel Blog web application with PHP, MySQL, Bootstrap and JavaScript.",
      "Debugged website issues and improved functionality and usability.",
    ],
    stack: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "PHP", "MySQL"],
  },
];

/* ------------------------------------------------------------------ */
/* Process                                                             */
/* ------------------------------------------------------------------ */

export const PROCESS = [
  {
    title: "Discovery",
    description:
      "We talk through your goals, users, timeline and budget so we agree on what success looks like.",
  },
  {
    title: "Scope & Plan",
    description:
      "You receive a clear written scope with features, milestones and a quote before any work begins.",
  },
  {
    title: "Build & Review",
    description:
      "Work happens in short iterations with a staging link early, so you review real progress as it happens.",
  },
  {
    title: "Launch & Support",
    description:
      "Deployment, final checks and a clean handoff — plus support for fixes and next steps after launch.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials — add only genuine, attributable reviews               */
/* ------------------------------------------------------------------ */

export const TESTIMONIALS: Testimonial[] = [];

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export const FAQS: Faq[] = [
  {
    q: "What kind of projects do you take on?",
    a: "Web applications, dashboards and admin panels, business websites, and backend/API work. I'm comfortable owning a project end to end or joining an existing team for frontend or backend tasks.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. I work remotely and I'm based in Pakistan (UTC+5). Most work happens asynchronously, and I can schedule calls that overlap with UK, European, Gulf and US business hours.",
  },
  {
    q: "Can you build an Arabic (RTL) or multilingual website?",
    a: "Yes. I've worked on an Arabic / English site with right-to-left layouts, an English / German site, and an English / French booking platform with multi-currency pricing.",
  },
  {
    q: "Can you work on both frontend and backend?",
    a: "Yes. I build frontends with React, Next.js and TypeScript, and backends with PHP, Laravel, MySQL and REST APIs — so one developer can take a feature from database to UI.",
  },
  {
    q: "Can you build from my Figma designs?",
    a: "Absolutely. I translate Figma designs into responsive, reusable components with Tailwind CSS, Material UI or Bootstrap, keeping spacing and typography faithful to the design.",
  },
  {
    q: "How do you price projects?",
    a: `It depends on scope. After a short discovery conversation I send a written scope and quote — fixed price for well-defined work, or an hourly/ongoing arrangement when requirements are still evolving. ${PRICING_LINE}`,
  },
  {
    q: "Will I own the code?",
    a: "Yes. All code is yours and can be delivered to a repository in your own GitHub account, with no lock-in.",
  },
  {
    q: "Are you open to full-time remote roles?",
    a: "Yes — I'm open to full-time or contract remote positions with software companies and startups, as well as freelance projects.",
  },
];

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Projects", id: "projects" },
  { label: "Case Studies", id: "case-studies" },
  { label: "Skills", id: "skills" },
  { label: "Services", id: "services" },
  { label: "Experience", id: "experience" },
  { label: "FAQ", id: "faq" },
];
