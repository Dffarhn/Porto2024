import { mailto } from "./contact";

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
  /** Buttons under the lead. The first one is the filled one. */
  heroLinks?: { label: string; href: string; download?: boolean }[];
  /** Optional sections; a page only shows the ones it has. */
  impact?: { value: string; label: string }[];
  experience?: { org: string; role: string; period: string; text: string }[];
  servicesTitle?: string;
  experienceTitle?: string;
  /** Drawn as branches under one root topic. */
  interests?: { root: string; branches: { title: string; text: string; project?: string }[] };
  problems?: { problem: string; solution: string; project?: string }[];
  services?: { title: string; text: string; includes: string }[];
  steps?: { title: string; text: string }[];
  faqs?: { q: string; a: string }[];
}

export const linkedIn = "https://linkedin.com/in/dapdap";

export const audiences: Audience[] = [
  {
    slug: "hire",
    label: "For companies",
    choice: "I'm hiring for my team",
    seoTitle: "Hire a Remote Full-stack Engineer",
    seoDescription:
      "Daffa Raihan, full-stack and backend engineer open to remote roles: Golang, NestJS, Next.js, Laravel, Flutter and applied AI.",
    headline: "Building reliable systems. Engineering intelligent solutions.",
    lead: "Backend-focused software engineer working on production systems, APIs, business automation and applied AI. Open to remote roles only.",
    heroLinks: [
      { label: "Download CV", href: "/project/CV.pdf", download: true },
      { label: "Email me ↗", href: mailto("Remote role") },
      { label: "View engineering work ↓", href: "#work" },
    ],
    facts: [
      { label: "Work setup", value: "Remote only" },
      { label: "Based in", value: "Yogyakarta, Indonesia" },
      { label: "Focus", value: "Backend and applied AI" },
      { label: "Study", value: "M.Kom. Informatics, UII, 2026 to 2028" },
    ],
    impact: [
      { value: "45+", label: "active projects managed by IMUII" },
      { value: "82%", label: "deployment success rate on IMUII" },
      { value: "93%", label: "classification accuracy in HalalMate" },
      { value: "3.97", label: "undergraduate GPA, out of 4.00" },
    ],
    servicesTitle: "What I bring to your team",
    services: [
      { title: "Backend engineering", text: "APIs, database design, authentication and integration.", includes: "Golang, NestJS, Laravel, PostgreSQL, Redis" },
      { title: "Applied AI", text: "LLM features, agents and automation inside real products.", includes: "OpenAI, Claude, Hermes" },
      { title: "Deployment", text: "Getting software to production and keeping releases repeatable.", includes: "Docker, CI/CD" },
      { title: "End-to-end ownership", text: "From requirements and architecture to a running product.", includes: "Next.js, Flutter" },
    ],
    experience: [
      { org: "QBIT", role: "Full Stack Web Developer Intern", period: "Jan 2026 to present", text: "NestJS monorepo, RAG workflows and an AI chatbot." },
      { org: "Emica", role: "Full Stack Web Developer", period: "Jun 2025 to present", text: "Reservations and analytics product." },
      { org: "UII Informatics Laboratory", role: "Laboratory Assistant", period: "Sep 2023 to Jan 2026", text: "Mentored 150+ students." },
      { org: "Savebite", role: "Full Stack Mobile Developer", period: "Aug 2024 to Jan 2025", text: "Backend services and Android features for a food-tech app." },
      { org: "TEDxUII", role: "Backend Developer", period: "May 2024 to Jun 2024", text: "Backend for a web-based ticketing system." },
    ],
    proofTitle: "Engineering work",
    proofs: [
      {
        title: "IMUII",
        text: "Automation platform I built from scratch as founder and technical architect.",
        project: "imuii",
      },
      {
        title: "AHLAN",
        text: "Chatbot platform for pesantren admissions over WhatsApp and Telegram, integrated with Hermes.",
        project: "ahlan",
      },
      {
        title: "Hermes @ IMUII",
        text: "An AI agent on IMUII, operable from the dashboard and from Discord.",
        project: "hermes",
      },
      {
        title: "KeepUp",
        text: "Backend for mental health research at UII: authentication, access control and automated reports.",
        project: "keepup",
      },
    ],
    cta: {
      title: "Have a remote role open?",
      text: "Send me the role and the stack. I will tell you honestly whether I fit.",
      label: "Email me",
      href: mailto("Remote role"),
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
    headline: "Your business deserves better software.",
    lead: "I help businesses, schools and organisations turn everyday problems into websites, custom applications and automation.",
    heroLinks: [
      { label: "Discuss your project ↗", href: mailto("New project") },
      { label: "See services ↓", href: "#services" },
    ],
    facts: [],
    problems: [
      { problem: "We still run everything on spreadsheets.", solution: "A custom management system", project: "it-centrum-finance" },
      { problem: "We don't have a proper website.", solution: "Website and online presence", project: "uii-tanda-mata" },
      { problem: "My team repeats the same tasks all day.", solution: "Workflow automation and AI", project: "imuii" },
      { problem: "Our applications don't talk to each other.", solution: "API and system integration" },
      { problem: "I have a product idea but no way to build it.", solution: "First version of your product", project: "mibebi" },
      { problem: "Customers wait too long for answers.", solution: "WhatsApp and Telegram chatbot", project: "ahlan" },
    ],
    services: [
      { title: "Websites", text: "For being found and trusted.", includes: "Company profiles, landing pages" },
      { title: "Web systems", text: "For daily operations.", includes: "Dashboards, finance, exams, attendance" },
      { title: "Mobile apps", text: "For work on the phone.", includes: "Cashier, ordering and field apps" },
      { title: "Chatbots and automation", text: "For repetitive work.", includes: "WhatsApp and Telegram bots, AI assistants" },
    ],
    steps: [
      { title: "Talk", text: "You describe the problem and when you need it solved." },
      { title: "Scope and price", text: "We agree on what gets built first, then on the price." },
      { title: "Build", text: "I build it and you check it against the agreed scope." },
      { title: "Launch", text: "The finished product is deployed so your team or customers can use it." },
    ],
    faqs: [
      {
        q: "How much does it cost?",
        a: "It depends on the scope. I quote a price after we discuss what you need.",
      },
      {
        q: "I don't know which kind of system I need. Is that a problem?",
        a: "No. Describe what is slow or painful today and we work out the solution from there.",
      },
      {
        q: "Who will I be talking to?",
        a: "Me. I am an independent developer, so the person you talk to is the person building it.",
      },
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
      href: mailto("New project"),
    },
  },
  {
    slug: "research",
    label: "For researchers",
    choice: "I want to research together",
    seoTitle: "Research Collaboration in Explainable AI",
    seoDescription:
      "Collaborate with Daffa Raihan, informatics researcher at UII, on explainable AI and AI-based halal food detection.",
    headline: "Exploring reliable and efficient intelligent systems.",
    lead: "I am a Master's student in Informatics at Universitas Islam Indonesia. My work connects explainable AI with software that people can actually use.",
    heroLinks: [
      { label: "Download CV", href: "/project/CV.pdf", download: true },
      { label: "Email me ↗", href: mailto("Research collaboration") },
      { label: "Explore research ↓", href: "#work" },
    ],
    facts: [
      { label: "Topics", value: "Explainable AI, AI for halal detection" },
      { label: "Affiliation", value: "Universitas Islam Indonesia" },
      { label: "Study", value: "M.Kom. Informatics, 2026 to 2028" },
      { label: "Support", value: "Research Assistant Scholarship, fully funded" },
    ],
    interests: {
      root: "Explainable AI",
      branches: [
        { title: "Halal detection", text: "Explaining why a food product is flagged, not only the label.", project: "halalmate" },
        { title: "OCR and LLM pipelines", text: "Reading ingredient lists from photos and reasoning over them.", project: "halalmate" },
        { title: "Research software", text: "Systems that help a research team collect and report data.", project: "keepup" },
      ],
    },
    experienceTitle: "Academic journey",
    experience: [
      { org: "Universitas Islam Indonesia", role: "M.Kom. Informatics", period: "2026 to 2028", text: "Research Assistant Scholarship, fully funded." },
      { org: "Automata 2025", role: "Best Paper", period: "2025", text: "For XAI-based halal detection." },
      { org: "INDES 2025, Malaysia", role: "Silver Medal", period: "2025", text: "For HalalMate." },
      { org: "UII Informatics Laboratory", role: "Laboratory Assistant", period: "Sep 2023 to Jan 2026", text: "Teaching and mentoring 150+ students." },
      { org: "Universitas Islam Indonesia", role: "S.Kom. Informatics", period: "2022 to 2026", text: "GPA 3.97 / 4.00, Cum Laude, Gold Pin." },
    ],
    proofTitle: "Research work",
    proofs: [
      {
        title: "HalalMate",
        text: "An OCR and LLM pipeline for checking halal food, with 93% classification accuracy.",
        project: "halalmate",
      },
      {
        title: "KeepUp",
        text: "Backend for mental health research at UII, with access control and automated reports.",
        project: "keepup",
      },
    ],
    cta: {
      title: "Working on a related question?",
      text: "Share your topic and what you are looking for: a co-author, a prototype or a data pipeline.",
      label: "Propose a collaboration",
      href: mailto("Research collaboration"),
    },
    secondary: { label: "Download CV", href: "/project/CV.pdf", download: true },
  },
];
