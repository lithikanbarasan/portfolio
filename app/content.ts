// Everything on the page comes from here — edit this file to change the text or links.

export const profile = {
  name: "Lithika Anbarasan",
  role: "Software engineer",
  headline: "I build full-stack web and mobile apps.",
  intro:
    "I work across the stack, from React and Next.js on the frontend to Postgres and Python on the backend, with AI built into the core. I like owning a project end to end: the idea, the backend, the UI, and getting it shipped.",
  location: "Los Angeles, CA",
  education: "B.S. Computer Science, UC Davis · 2026",
  email: "jobs.lithika@gmail.com",
  github: "https://github.com/lithikanbarasan",
  linkedin: "https://www.linkedin.com/in/lithika-anbarasan-8886302b1/",
  // Paste a share link to your resume (Google Drive, etc.). Leave empty to hide the button.
  resume: "",
};

export type Project = {
  name: string;
  tagline: string;
  period: string;
  stack: string[];
  summary: string;
  highlights: { title: string; body: string }[];
  links: { label: string; href: string }[];
};

export const featured: Project = {
  name: "Scraps",
  tagline: "Track what’s in your kitchen, cook what’s about to expire, and give extras to friends.",
  period: "May 2026 – present",
  stack: ["Next.js", "React Native", "Expo", "TypeScript", "PostgreSQL", "Supabase", "Gemini API", "Docker"],
  summary:
    "A pantry and food-sharing app with a Next.js website and a native iOS app sharing one Supabase/PostgreSQL backend. Snap a photo of your groceries and they’re added to your pantry; recipes are ranked by what you already have; extras can be given to friends before they go to waste.",
  highlights: [
    {
      title: "Photo → pantry with Gemini Vision",
      body: "Grocery photos go to Gemini with a schema-constrained JSON response, so the model returns structured items (name, quantity, unit, expiry, price) instead of free text. Images are compressed on the device from 10MB+ to ~150KB first, which cuts upload time, latency and cost.",
    },
    {
      title: "Recipes ranked by what you have",
      body: "Recipe search fans out across pantry items in batches, skips expired food, and ranks results by how many of your ingredients each recipe uses. Matching both singular and plural ingredient names took results from 10 to 40 and pushed multi-ingredient recipes to the top. Covered by unit tests.",
    },
    {
      title: "Sharing that stays consistent",
      body: "Friends, shared items and claims are protected with PostgreSQL Row Level Security, and accepting a claim is atomic, so two friends can never both get the same item.",
    },
    {
      title: "Native iOS app, built for the App Store",
      body: "A React Native / Expo app with native tabs, guest mode with on-device storage, in-app account deletion, a privacy policy, and EAS build config. It reuses the website’s API and shared TypeScript logic.",
    },
  ],
  links: [
    { label: "Live site", href: "https://scraps-one.vercel.app" },
    { label: "GitHub", href: "https://github.com/lithikanbarasan/scraps" },
  ],
};

// Add screenshots to /public/scraps/ with these file names (portrait phone screenshots work best).
// Any that are missing show a placeholder.
export const scrapsScreens = [
  { file: "pantry.png", caption: "Pantry, sorted by what expires first" },
  { file: "scan.png", caption: "Scan groceries with your camera" },
  { file: "recipes.png", caption: "Recipes that use what you have" },
  { file: "friends.png", caption: "Give extras to friends" },
];

// Optional: a link to a short demo video (YouTube, Loom, etc.). Leave empty to hide.
export const scrapsVideo = "";

export const projects: Project[] = [
  {
    name: "qualify.",
    tagline: "AI resume analysis that can’t make things up.",
    period: "Oct 2026",
    stack: ["Python", "FastAPI", "React", "TypeScript", "Gemini API", "Vercel", "Render"],
    summary:
      "Upload a resume and a job description and get a structured fit assessment. A Python/FastAPI backend calls Gemini, then checks the answer before showing it.",
    highlights: [
      {
        title: "Hybrid validation",
        body: "LLM semantic matching is paired with deterministic Python checks that verify every quoted source and reject unsupported or fabricated output.",
      },
      {
        title: "Built to fail gracefully",
        body: "PDF/TXT parsing, input validation, clear errors, and tests aimed at hallucinated references and inconsistent responses. Frontend and API deploy separately on Vercel and Render.",
      },
    ],
    links: [
      { label: "Live site", href: "https://qualify-rho.vercel.app" },
      { label: "GitHub", href: "https://github.com/lithikanbarasan/qualify" },
    ],
  },
  {
    name: "Global Pricing Insights",
    tagline: "Pricing analytics for a multi-country apparel retailer.",
    period: "Dec 2026",
    stack: ["Python", "SQL", "SQLite", "pandas", "pytest", "Tableau"],
    summary:
      "A pipeline that validates retail sales data, computes pricing metrics in SQL (price vs. the US by market, markdowns by season, category margins), and feeds an interactive Tableau dashboard and an Excel report.",
    highlights: [
      {
        title: "Checks the data before trusting it",
        body: "Bad input is rejected before any metric is computed: unknown products or stores, missing exchange rates, discounts entered as 25 instead of 0.25, bad dates. Tests recompute total sales in pandas and confirm the SQL numbers match.",
      },
      {
        title: "Interactive dashboard",
        body: "Four linked Tableau charts (price map, category heatmap, markdown trend, category performance) with country and season filters. Currently built on synthetic sample data.",
      },
    ],
    links: [
      {
        label: "Dashboard",
        href: "https://public.tableau.com/app/profile/lithika.anbarasan/viz/GlobalPricingInsightsSampleData/GlobalPricingInsightsSampleData",
      },
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer Intern",
    org: "EMEA Venture Builder",
    place: "Barcelona, Spain",
    period: "Jun – Aug 2025",
    body: "Shipped two production React web apps backed by Python/Flask REST APIs and MySQL, turning client Figma designs into working features and debugging issues across desktop and mobile.",
  },
  {
    role: "Undergraduate Researcher",
    org: "Theoretical Cardiology Lab, UC Davis",
    place: "Davis, CA",
    period: "Oct 2023 – Jun 2025",
    body: "Ran C++ simulations of 1.9M+ ion-channel interactions on Linux and automated Python pipelines to validate and compare millions of data points. Presented at the UC Davis Undergraduate Research Conference.",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "C++"] },
  { group: "Frontend & mobile", items: ["React", "Next.js", "React Native", "Expo", "Tailwind", "Figma"] },
  { group: "Backend & AI", items: ["Node.js", "FastAPI", "REST APIs", "Gemini API", "PostgreSQL", "Supabase"] },
  { group: "Tooling", items: ["Docker", "GitHub Actions", "Vitest", "Git", "Linux", "Vercel", "Render"] },
];
