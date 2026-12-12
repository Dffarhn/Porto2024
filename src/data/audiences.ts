// One short landing page per kind of visitor (/hire, /freelance, /research) plus the chooser on
// the homepage. Claims here must match src/data/projects.ts and src/data/llms-base.txt.

export type AudienceSlug = "hire" | "freelance" | "research";

export interface AudienceProof {
  title: string;
  text: string;
  /** Project page slug from projects.ts. */
  project?: string;
}

export interface Audience {
  slug: AudienceSlug;
  /** Short label for the chooser and the page switcher. */
  label: string;
  /** The visitor's own words, shown on the homepage chooser. */
  choice: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  lead: string;
  facts: { label: string; value: string }[];
  proofTitle: string;
  proofs: AudienceProof[];
  cta: { title: string; text: string; label: string; href: string };
  secondary?: { label: string; href: string; download?: boolean };
}

const linkedIn = "https://linkedin.com/in/dapdap";

export const audiences: Audience[] = [
  {
    slug: "hire",
    label: "For companies",
    choice: "I'm hiring for my team",
    seoTitle: "Hire a Remote Full-stack Engineer",
    seoDescription:
      "Daffa Raihan, full-stack and backend engineer open to remote roles: Golang, NestJS, Next.js, Laravel, Flutter and applied AI.",
    headline: "A full-stack engineer who ships to production.",
    lead: "I build backends, web and mobile apps, and the automation around them. Based in Yogyakarta, open to remote roles only.",
    facts: [
      { label: "Work setup", value: "Remote only" },
      { label: "Backend", value: "Golang, NestJS, Laravel" },
      { label: "Web and mobile", value: "Next.js, Flutter" },
      { label: "Data and infra", value: "PostgreSQL, Redis, Docker, CI/CD" },
    ],
    proofTitle: "Why it is worth a call",
    proofs: [
      {
        title: "Built a platform from scratch",
        text: "IMUII, my automation platform, manages 45+ active projects with an 82% deployment success rate.",
        project: "imuii",
      },
      {
        title: "Working in product teams",
        text: "Full Stack Web Developer at Emica since June 2025, and Full Stack Web Developer intern at QBIT since January 2026.",
      },
      {
        title: "Strong foundations",
        text: "S.Kom. Informatics, UII, GPA 3.97 / 4.00, Cum Laude. Mentored 150+ students as a laboratory assistant.",
      },
    ],
    cta: {
      title: "Have a remote role open?",
      text: "Send me the role and the stack. I will tell you honestly whether I fit.",
      label: "Message me on LinkedIn",
      href: linkedIn,
    },
    secondary: { label: "Download CV", href: "/project/CV.pdf", download: true },
  },
  {
    slug: "freelance",
    label: "For clients",
    choice: "I need something built",
    seoTitle: "Freelance Web and App Developer",
    seoDescription:
      "Hire Daffa Raihan for websites, web systems, mobile apps and AI chatbots. Price is quoted after a short talk about your needs.",
    headline: "Tell me the problem. I build the product.",
    lead: "Websites, internal systems, mobile apps and chatbots for businesses, schools and organisations.",
    facts: [
      { label: "Websites", value: "Company profiles and landing pages" },
      { label: "Web systems", value: "Dashboards, finance, exams, attendance" },
      { label: "Apps and chatbots", value: "Mobile apps, WhatsApp and Telegram bots" },
      { label: "Price", value: "Quoted after we discuss the scope" },
    ],
    proofTitle: "Things already in use",
    proofs: [
      {
        title: "Tryout and live class system",
        text: "Built solo for Future Doctor Indonesia, with an AI study assistant inside.",
        project: "future-doctor-tryout",
      },
      {
        title: "Cashier app for small businesses",
        text: "Mibebi, which I co-founded: QR ordering, daily reports and an owner dashboard.",
        project: "mibebi",
      },
      {
        title: "Public website in production",
        text: "UII Tanda Mata, live at uiitandamata.com.",
        project: "uii-tanda-mata",
      },
      {
        title: "Landing page design",
        text: "1 Coffee 1 Web: coffee shop pages, each with its own visual language.",
        project: "1-coffee-1-web",
      },
    ],
    cta: {
      title: "Start with a short discussion",
      text: "Describe what you need and when you need it. We agree on scope first, then on price.",
      label: "Discuss your project",
      href: linkedIn,
    },
  },
  {
    slug: "research",
    label: "For researchers",
    choice: "I want to research together",
    seoTitle: "Research Collaboration in Explainable AI",
    seoDescription:
      "Collaborate with Daffa Raihan, informatics researcher at UII, on explainable AI and AI-based halal food detection.",
    headline: "Research that ends up as working software.",
    lead: "I am a Master's student in Informatics at Universitas Islam Indonesia, interested in explainable AI and its use in real products.",
    facts: [
      { label: "Topics", value: "Explainable AI, AI for halal detection" },
      { label: "Affiliation", value: "Universitas Islam Indonesia" },
      { label: "Study", value: "M.Kom. Informatics, 2026 to 2028" },
      { label: "Support", value: "Research Assistant Scholarship, fully funded" },
    ],
    proofTitle: "Work so far",
    proofs: [
      {
        title: "Best Paper, Automata 2025",
        text: "For XAI-based halal detection.",
        project: "halalmate",
      },
      {
        title: "Silver Medal, INDES 2025",
        text: "HalalMate, an OCR and LLM pipeline for checking halal food, with 93% classification accuracy.",
        project: "halalmate",
      },
      {
        title: "Engineering for a research team",
        text: "KeepUp: backend for mental health research at UII, with access control and automated reports.",
        project: "keepup",
      },
    ],
    cta: {
      title: "Working on a related question?",
      text: "Share your topic and what you are looking for: a co-author, a prototype or a data pipeline.",
      label: "Propose a collaboration",
      href: linkedIn,
    },
    secondary: { label: "Download CV", href: "/project/CV.pdf", download: true },
  },
];
