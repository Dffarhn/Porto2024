export type ProjectCategory = "featured" | "series";
export type ProjectTag = "Web" | "Backend" | "AI" | "Mobile" | "Research";
export type ProjectStatus = "shipped" | "wip";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CoffeeSite {
  number: string;
  name: string;
  url?: string;
  img?: string;
  description: string;
  highlights: string[];
}

export interface Project {
  slug: string;
  /** Used by the filter chips on the landing page and /projects. */
  tags?: ProjectTag[];
  /** Shown as a large row on the landing page. Everything else is a compact card. */
  spotlight?: boolean;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  initials: string;
  accent: string;
  client?: string;
  role?: string;
  shortDescription: string;
  description: string;
  features: string[];
  techStack: string[];
  impact?: string;
  img?: string;
  links?: ProjectLink[];
  coffeeSites?: CoffeeSite[];
  bonusProjects?: CoffeeSite[];
  direction?: string;
}

export const projects: Project[] = [
  {
    slug: "imuii",
    tags: ["Web","Backend"],
    spotlight: true,
    title: "IMUII",
    subtitle: "End-to-End Automation Platform",
    category: "featured",
    status: "shipped",
    initials: "IM",
    accent: "96, 165, 250",
    role: "Founder & Technical Architect",
    shortDescription:
      "Automation platform I built from scratch. It manages 45+ active projects with an 82% deployment success rate.",
    description:
      "IMUII is an automation platform I built from scratch as Founder & Technical Architect. It automates the project lifecycle — initialize from CLI, import from GitHub, or generate a site with AI — then connects every project to monitoring, logs, and deployments in production.",
    features: [
      "Automated CI/CD",
      "One-command project initialization",
      "Real-time monitoring",
      "GitHub & environment provisioning",
    ],
    techStack: ["Golang", "Docker", "PostgreSQL", "Redis"],
    impact: "Used across dozens of active projects • ~19% lower CPU usage in production",
    img: "/project/imuii.webp",
    links: [{ label: "Visit IMUII", href: "https://imuii.id/" }],
  },
  {
    slug: "hermes",
    tags: ["AI","Backend"],
    title: "Hermes @ IMUII",
    subtitle: "AI Agent on IMUII",
    category: "featured",
    status: "shipped",
    initials: "HE",
    accent: "167, 139, 250",
    role: "Implementation & Integration",
    client: "IMUII",
    shortDescription:
      "Hermes agent implemented on IMUII — operable from the dashboard UI and Discord, not only the CLI.",
    description:
      "I explored Hermes and implemented it on IMUII so the platform can be operated through a persistent AI agent. The agent is reachable from the IMUII UI and from Discord, turning deployment and operations workflows into conversations instead of only dashboard clicks or CLI commands.",
    features: [
      "Hermes agent running on IMUII",
      "Dashboard UI access",
      "Discord as an operations channel",
      "Conversational workflows on top of the automation platform",
    ],
    techStack: ["Hermes Agent", "Discord", "IMUII", "Golang"],
    impact: "IMUII can be operated from UI and Discord, not only from CLI.",
    img: "/project/hermesimuii.webp",
    links: [{ label: "Open IMUII", href: "https://imuii.id/" }],
  },
  {
    slug: "it-centrum-finance",
    tags: ["Web","Backend"],
    title: "IT Centrum Finance",
    subtitle: "Financial Management System",
    category: "featured",
    status: "shipped",
    initials: "IC",
    accent: "52, 211, 153",
    role: "Full Stack Developer",
    client: "IT Centrum UII",
    shortDescription:
      "Finance app for IT Centrum UII: journals, RKAT, chart of accounts, and related financial modules.",
    description:
      "A financial management application requested by IT Centrum Universitas Islam Indonesia. The system supports day-to-day finance operations — recording journals, managing RKAT (annual work and budget plans), maintaining the chart of accounts (COA), and other modules needed by the unit.",
    features: [
      "Journal entries",
      "RKAT (annual work & budget plan)",
      "Chart of Accounts (COA)",
      "Related financial modules for IT Centrum operations",
    ],
    techStack: [],
    impact: "Built as an internal finance system for IT Centrum UII.",
    img: "/project/itcentrum.webp",
  },
  {
    slug: "uii-tanda-mata",
    tags: ["Web"],
    title: "UII Tanda Mata",
    subtitle: "Live Web Platform",
    category: "featured",
    status: "shipped",
    initials: "TM",
    accent: "251, 191, 36",
    role: "Full Stack Developer",
    client: "UII",
    shortDescription:
      "Web platform for UII Tanda Mata, live in production at uiitandamata.com.",
    description:
      "UII Tanda Mata is a production web platform I built and shipped. It is live at uiitandamata.com and serves as the public-facing site for the product.",
    features: [
      "Production website for UII Tanda Mata",
      "Public-facing experience at uiitandamata.com",
    ],
    techStack: [],
    img: "/project/uiitandamata.webp",
    links: [{ label: "Visit site", href: "https://uiitandamata.com" }],
  },
  {
    slug: "halalmate",
    tags: ["AI","Mobile","Backend"],
    spotlight: true,
    title: "HalalMate",
    subtitle: "AI-Powered Mobile App",
    category: "featured",
    status: "shipped",
    initials: "HM",
    accent: "45, 212, 191",
    role: "Backend & AI Pipeline",
    shortDescription:
      "AI-powered mobile app that helps Muslim travelers verify halal food automatically using OCR and OpenAI.",
    description:
      "HalalMate is an AI-powered mobile app that helps Muslim travelers verify halal food automatically. I built the backend services and AI pipeline using OCR and OpenAI. The project later received a Silver Medal at INDES 2025 (Malaysia) and a Best Paper award at Automata 2025.",
    features: [
      "AI-powered halal verification",
      "OCR for food label scanning",
      "Google Maps integration",
    ],
    techStack: ["Golang", "Flutter", "OpenAI API", "OCR", "Google Maps API"],
    impact: "93% classification accuracy • 100% recall • Silver Medal, INDES 2025",
    img: "/project/halalmate.webp",
  },
  {
    slug: "keepup",
    tags: ["Backend","AI","Research"],
    title: "KeepUp",
    subtitle: "Mental Health Research System",
    category: "featured",
    status: "shipped",
    initials: "KU",
    accent: "244, 114, 182",
    role: "Backend Engineer",
    client: "Universitas Islam Indonesia",
    shortDescription:
      "Backend system for mental health research at UII — auth, RBAC, and automated report generation.",
    description:
      "Backend system for mental health research at Universitas Islam Indonesia. It handles secure authentication, role-based access control, and automated report generation so researchers can run a more reliable study pipeline.",
    features: [
      "Secure authentication & RBAC",
      "Automated report generation (PDF & Excel)",
      "AI-powered report interpretation",
    ],
    techStack: ["NestJS", "PostgreSQL", "Redis", "OpenAI API"],
    impact: "A secure, automated research pipeline for mental health studies",
    img: "/project/keepup.webp",
  },
  {
    slug: "santrihub",
    tags: ["Web", "Mobile"],
    title: "SantriHub",
    subtitle: "Pesantren Attendance Platform",
    category: "featured",
    status: "shipped",
    initials: "SH",
    accent: "34, 197, 94",
    role: "Solo Full Stack Developer",
    shortDescription:
      "Platform that simplifies santri attendance with per-session barcode scanning and memorization logs, for admins, staff, and guardians.",
    description:
      "SantriHub is a management platform for Islamic boarding schools (pesantren) that makes santri attendance easier. Staff open a session, scan student barcodes, and record present, excused, or absent, while each Murajaah session also keeps a memorization (hafalan) entry. I built it solo as a full stack developer: the admin web panel and the mobile app used by staff and guardians.",
    features: [
      "Per-session attendance with barcode scanning",
      "Memorization (hafalan) progress history",
      "Printable barcode cards and PDF/Excel reports",
      "Role-based access for admin, staff, and guardians",
    ],
    techStack: ["Next.js", "Flutter"],
    img: "/project/santrihub.webp",
    links: [{ label: "Visit SantriHub", href: "https://santrihub-teal.vercel.app/" }],
  },
  {
    slug: "ahlan",
    tags: ["Web", "AI", "Backend"],
    title: "AHLAN",
    subtitle: "Chatbot with Hermes Integration",
    category: "featured",
    status: "shipped",
    initials: "AH",
    accent: "56, 189, 248",
    role: "Solo Full Stack Developer",
    shortDescription:
      "Chatbot platform for pesantren admissions, answering from the school's own documents over WhatsApp and Telegram, integrated with Hermes.",
    description:
      "AHLAN makes building and running chatbots easier by integrating Hermes. Pesantren upload their brochures, fees, and rules, and the bot answers prospective guardians on WhatsApp and Telegram, citing the source document. Staff manage conversations from a central dashboard and follow up on questions the bot could not answer. I built the whole platform solo.",
    features: [
      "Hermes agent integration",
      "WhatsApp and Telegram channels",
      "Knowledge base from uploaded documents, with cited sources",
      "Dashboard inbox and log of unanswered questions",
    ],
    techStack: ["Golang", "Next.js", "Hermes Agent"],
    img: "/project/ahlan.webp",
    links: [{ label: "Visit AHLAN", href: "https://ahlanapp.cloud/" }],
  },
  {
    slug: "future-doctor-tryout",
    tags: ["Web", "AI"],
    title: "Future Doctor Tryout",
    subtitle: "Tryout & Live Class System",
    category: "featured",
    status: "shipped",
    initials: "FD",
    accent: "239, 68, 68",
    role: "Solo Full Stack Developer",
    client: "Future Doctor Indonesia",
    shortDescription:
      "Tryout system for Future Doctor Indonesia with Hermes as an assistant and a live class feature.",
    description:
      "A tryout system built for Future Doctor Indonesia, a learning partner for medical students and doctors. It integrates Hermes as a learning assistant and includes a live class feature. I built it solo as a full stack developer.",
    features: [
      "Tryout system for medical exam preparation",
      "Hermes as an in-app assistant",
      "Live class feature",
    ],
    techStack: ["PHP", "Hermes Agent"],
    img: "/project/futuredoctor.webp",
    links: [{ label: "Visit site", href: "https://tryout.futuredoctorindonesia.com/" }],
  },
  {
    slug: "mibebi",
    spotlight: true,
    tags: ["Web", "Mobile"],
    title: "Mibebi",
    subtitle: "Integrated Cashier (POS) App",
    category: "featured",
    status: "shipped",
    initials: "MB",
    accent: "249, 115, 22",
    role: "Co-Founder",
    shortDescription:
      "Cashier app for F&B and small businesses with many integrated features, including an owner dashboard.",
    description:
      "Mibebi is a cashier (POS) application for cafes, restaurants, and culinary small businesses in Yogyakarta, packed with integrated features such as QR ordering, automatic daily reports, and an owner dashboard for revenue, best sellers, and busy hours. I co-founded it and work on the product across mobile and web.",
    features: [
      "Daily transactions and QR ordering",
      "Automatic daily reports",
      "Owner dashboard: revenue, best sellers, busy hours",
    ],
    techStack: ["Flutter", "Next.js"],
    img: "/project/mibebi.webp",
    links: [{ label: "Visit Mibebi", href: "https://www.mibebi.com/" }],
  },
  {
    slug: "1-coffee-1-web",
    title: "1 Coffee 1 Web",
    subtitle: "Design series in progress",
    category: "series",
    status: "wip",
    initials: "1C",
    accent: "245, 158, 11",
    role: "Designer & Builder",
    shortDescription:
      "One landing page per coffee shop — each design follows the character, story, and unique selling proposition of that place.",
    description:
      "An experiment in making one landing page for every coffee shop, with a design approach that follows the character, story, and unique selling proposition of each place. 1 Coffee 1 Web is not about reprinting the same template. Each site asks: if this coffee shop's character became a website, how would it feel?",
    features: [
      "One landing page per coffee shop, each with its own visual language",
      "Storytelling, typography, layout, and interaction tailored per brand",
    ],
    techStack: ["Landing pages", "Brand storytelling", "Custom visual language"],
    impact: "68 coffee shop sites, each with its own visual language.",
    img: "/project/1coffe1web/udmitra.webp",
    direction:
      "1 Coffee 1 Web is not just rebuilding coffee shop websites. Every project tries to answer one question: if this coffee shop's character were translated into a website, how would it feel? That is why each project has a different visual language, typography, storytelling, layout, and interaction.",
    coffeeSites: [
      {
        number: "01",
        name: "AFTR Coffee Sagan",
        url: "https://aftr-coffee-sagan.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/aftr.webp",
        description:
          "Landing page for AFTR Coffee Sagan with an urban, modern tone that fits a 24-hour coffee shop. The site positions AFTR as a place to work, hang out, or pause — at any hour of the day.",
        highlights: ["24 Hours", "Work From Cafe", "Urban Lifestyle"],
      },
      {
        number: "02",
        name: "First Lap × Java Grind Works",
        url: "https://first-lap-coffee.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/firstlap.webp",
        description:
          "A site structured around a full-day journey: FIRST LAP → MID LAP → LAST LAP. The concept frames First Lap as a place that can accompany guests from morning coffee to a late hangout. Collaboration with Java Grind Works also reinforces the coffee craftsmanship side of the brand.",
        highlights: ["Coffee for Every Part of Your Day", "Community", "Industrial"],
      },
      {
        number: "03",
        name: "Tetra Coffee / Tetra Sagan",
        url: "https://tetra-coffee-sagan.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/tetra.webp",
        description:
          "A landing page exploring Tetra Coffee's visual identity with an editorial, modern approach. The design leans premium and uses space, coffee, and atmosphere as the main storytelling devices.",
        highlights: ["Modern Coffee Culture", "Editorial", "Visual Experience"],
      },
      {
        number: "04",
        name: "Saorsa Kopi / Saorsa HQ",
        url: "https://saorsa-headquarters.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/saorsa.webp",
        description:
          "Saorsa is designed as a coffee shop with a strong identity and a more intimate atmosphere. The site leans on visuals, space, typography, and the feeling of actually being there.",
        highlights: ["Atmospheric", "Community", "Coffee Experience"],
      },
      {
        number: "05",
        name: "Bura Bura HQ",
        url: "https://bura-bura-headquarters.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/burabura.webp",
        description:
          "Bura Bura HQ is positioned not just as a coffee shop, but as “The Working Headquarters.” The landing page lifts their HQ character — from production and training to signature products like Dirty Latte, distilled milk, and no-added-sugar drinks.",
        highlights: ["The Working Headquarters", "24 Hours", "Coffee Production", "No Added Sugar"],
      },
      {
        number: "06",
        name: "UD Djaya Coffee — Jakal",
        url: "https://ud-djaya-coffee-jakal.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/uddjaya.webp",
        description:
          "A retro, community-oriented site with the identity “Berdjaya Bersama.” The landing page highlights the Jakal branch — including the WFC/silent room, community activity, events, and the distinctive UD Djaya atmosphere.",
        highlights: ["Berdjaya Bersama", "Retro", "Community", "WFC"],
      },
      {
        number: "07",
        name: "UD Mitra",
        url: "https://ud-mitra-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/udmitra.webp",
        description:
          "A site built around a simple idea: “KETEMU DI MITRA.” UD Mitra is shown as a meeting point for coffee, friendship, conversation, and whatever happens after. The communication concept carries the tagline: Coffee. People. Whatever happens after.",
        highlights: ["Ketemu di Mitra", "People", "Community", "Everyday Coffee"],
      },
      {
        number: "08",
        name: "Copenhagen Jakal",
        url: "https://copenhagen-jakal.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/copenhagen.webp",
        description:
          "A Nordic-calm, tropical-warm cafe on Jakal KM.9, told through the headline “Nordic tropical, all day.” The page moves through three moods — morning focus, golden-hour sunset, and after-dark talk — across indoor, outdoor, and rooftop spaces.",
        highlights: ["Nordic", "Tropical", "Rooftop", "Golden Hour"],
      },
      {
        number: "09",
        name: "Ivy Coffee",
        url: "https://ivy-coffee-sunset.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/ivy.webp",
        description:
          "A landing page for Ivy in Condongcatur, built on the line “Work through the day. Stay for the sunset.” A dark green and amber palette, serif headlines, and a golden-hour photo of the rice-field-side terrace carry two moods: quiet indoor focus and sunset outdoor.",
        highlights: ["Golden Hour", "Rice Field View", "Quiet Indoor", "Sunset Outdoor"],
      },
      {
        number: "10",
        name: "Punk Ala Rich",
        url: "https://punk-ala-rich.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/punkalarich.webp",
        description:
          "A horror-comedy coffee concept rooted in Jogja local lore: “Datang untuk kopi. Pulang membawa cerita.” The site presents three chapters, its own roastery, and a weton-based brew finder, with a moody, ritual look of red and purple light against industrial concrete.",
        highlights: ["Local Lore", "Own Roastery", "Weton Brew", "Horror Comedy"],
      },
      {
        number: "11",
        name: "TAMA Specialty Coffee",
        url: "https://tama-specialty-coffee.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/tama.webp",
        description:
          "A calm, minimal landing page for a Godean specialty coffee shop with Japanese-style comfort food. The story is built around “Specialty coffee for slow, focused moments” and a space that lets guests stay.",
        highlights: ["Farm to Cup", "Room to Stay", "Japanese Comfort", "Slow Focus"],
      },
      {
        number: "12",
        name: "Stereos Coffee",
        url: "https://stereos-coffee.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/stereos.webp",
        description:
          "A music-and-coffee concept built on the line “Tune into good frequencies.” The page uses a listening corner and a “Stereos Radio” now-playing bar to turn a familiar place into one set to a better rhythm.",
        highlights: ["Good Frequencies", "Warm Wood", "Focus Mode", "Community Nights"],
      },
      {
        number: "13",
        name: "SUHKA Coffee Ground",
        url: "https://suhka-coffee-ground.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/suhka.webp",
        description:
          "A 24-hour coffee space in Monjali, organized around the time of day: Pagi, Siang, Malam, and Larut. The tagline “Ngopi kapan pun ritmemu mulai” frames it as a warm place to focus, catch up, or pause.",
        highlights: ["Open 24 Hours", "Warm Space", "Focus or Hangout", "Time-of-Day Rhythm"],
      },
      {
        number: "14",
        name: "Agoge Active Basecamp",
        url: "https://agoge-active-basecamp.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/agoge.webp",
        description:
          "A sports-community cafe positioned as “Basecamp-nya Jogja yang aktif.” The site is built around Move, Refuel, Belong, with a community agenda for social runs and rides alongside specialty coffee and comfort food.",
        highlights: ["Move", "Refuel", "Belong", "Basecamp"],
      },
      {
        number: "15",
        name: "Warkop Kamidi",
        url: "https://warkop-kamidi.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/kamidi.webp",
        description:
          "A retro, local warkop that runs all day: “Bubur pagi, kopi sore, makan tengah malam.” The page is organized as a timeline from morning to the small hours, with a menu that follows the hour.",
        highlights: ["Sepanjang Hari", "Warkop Retro", "24 Jam", "Hero Sehari-hari"],
      },
      {
        number: "16",
        name: "Mahliga Coffee & Space",
        url: "https://mahliga-coffee-space.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/mahliga.webp",
        description:
          "A 24-hour coffee shop that doubles as a workspace and meeting spot, with the line “Your corner. Any hour.” The page speaks to students and remote workers with warm night imagery, an after-dark feature, and “no last call.”",
        highlights: ["24 Hours", "Workspace", "Late Night", "Cozy"],
      },
      {
        number: "17",
        name: "Flo Coffee Roastery",
        url: "https://flo-pakualaman-coffee-concept.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/flo.webp",
        description:
          "An editorial concept for Flo Coffee Roastery in Pakualaman, built around small-batch roasting and its café menu. A menu roulette gives visitors a playful way to discover a drink.",
        highlights: ["Pakualaman", "Small-Batch Roasting", "Menu Roulette"],
      },
      {
        number: "18",
        name: "Space Roastery",
        url: "https://space-roastery-coffee-concept.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/space.webp",
        description:
          "An orbital visual concept for Space Roastery’s home-brewing identity and Milky Way espresso blend. A tasting-note mini-game invites visitors to collect the listed flavor notes.",
        highlights: ["Home Brewing", "Milky Way Espresso Blend", "Tasting-Note Mini-Game"],
      },
      {
        number: "19",
        name: "Moikai Coffee",
        url: "https://moikai-komorebi-jogja.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/moikai-site.webp",
        description:
          "A kissaten-inspired editorial layout built around Moikai’s official ‘mou ikkai’ name story. Six generated concept photographs support the page, while Menu Match pairs a visitor’s chosen mood with drink names listed on Moikai’s official menu. Independent portfolio concept; the images are not café or product photography.",
        highlights: ["Japanese-vintage editorial", "Six generated concept photos", "Menu Match", "Official CDT research"],
      },
      {
        number: "20",
        name: "Wovey Coffee",
        url: "https://wovey-soft-hours-jogja.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/wovey-site.webp",
        description:
          "An asymmetric soft-hours collage translates Wovey’s official third-place and work-friendly positioning into a ‘Rangkai Jeda’ activity. Six generated concept photographs form a bright, layered moodboard. Its address is corrected to Jl. Krasak Timur No. 28a per Wovey’s official location page; this remains an independent concept.",
        highlights: ["Third-place collage", "Six generated concept photos", "Rangkai Jeda activity", "Krasak Timur No. 28a (official)"],
      },
      {
        number: "21",
        name: "Cozzé Coffee",
        url: "https://cozze-coffee-cozy-hours-jogja.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/cozze-site.webp",
        description:
          "A dark, time-led composition turns Cozzé’s official #staycozyatcozzé line and 07.00–01.00 brewing hours into a day-to-night visual sequence. Six generated concept photographs accompany the touch- and keyboard-friendly ‘Catch the Cozy Glow’ mini-game. Independent portfolio concept.",
        highlights: ["Day-to-night visual timeline", "Six generated concept photos", "#StayCozyAtCozzé", "Catch the Cozy Glow game"],
      },
      {
        number: "22",
        name: "dêCORED coffee & eatery",
        url: "https://decored-open-table-jogja.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/decored-site.webp",
        description:
          "A graphic art-book layout treats the page as a sequence of table compositions, with six generated still-life photographs and a keyboard- and touch-friendly activity for moving objects and light. dêCORED’s official Linktree lists daily hours of 10.00–01.00 and Jl. Pangeran Diponegoro No. 17, Gowongan. Independent portfolio concept.",
        highlights: ["Art-book grid", "Six generated concept photos", "Set the Table activity", "Official address and hours"],
      },
      {
        number: "23",
        name: "Samasta Coffee",
        url: "https://samasta-orbit-study-jogja.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/samasta.webp",
        description:
          "A redesigned independent concept based on public visual research into Samasta Coffee’s joglo setting and green surroundings. It pairs six generated concept photographs with ‘Rakit satu momen’, an activity for composing a shared-table scene. The official Linktree lists Condong Catur, Depok, Sleman and hours of 10.00–24.00 WIB.",
        highlights: ["Joglo & green setting (visual research)", "Six generated concept photos", "Rakit Satu Momen activity"],
      },
      {
        number: "24",
        name: "Simetri Coffee Yogyakarta",
        url: "https://simetri-axis-study-jogja.d-raihan2004.chatgpt.site/",
        img: "/project/1coffe1web/simetri.webp",
        description:
          "A redesigned editorial concept built around Simetri Coffee Yogyakarta’s official ‘great home’ line and public interior-photo research. Six generated concept photographs accompany ‘Ruang yang seimbang’, a touch- and keyboard-friendly composition puzzle. The page is an independent portfolio study, not the café’s official site.",
        highlights: ["‘Great home’ line (official Linktree)", "Six generated concept photos", "Ruang Seimbang composition puzzle"],
      },
      {
        number: "25",
        name: "Klinik Kopi",
        url: "https://klinik-kopi-origin-field-notes-yogyakarta.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/klinik-site.webp",
        description:
          "An independent field-atlas concept based on Klinik Kopi’s official origin list, stated coffee education mission, and micro-roastery timeline. Eight editorial sections use six original generated concept images; location and dates are linked to official pages. No booking, ordering, or payment flow is presented.",
        highlights: ["Origin names and mission (official About)", "Eight-section field-atlas layout", "Six original generated concept images"],
      },
      {
        number: "26",
        name: "Blanco Coffee & Books",
        url: "https://blanco-coffee-books-every-step-matters.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/blanco-site.webp",
        description:
          "An independent book-index concept based on Blanco’s official history, Coffee & Books identity, stated fair-trade supply-chain intent, and published address. Nine editorial sections use six original generated concept images. No booking, ordering, or payment flow is presented.",
        highlights: ["History and supply-chain intent (official pages)", "Nine-section book-index art direction", "Six original generated concept images"],
      },
      {
        number: "27",
        name: "AWOR Coffee — The Other Half",
        url: "https://awor-other-half-2026.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/awor-site.jpg",
        description:
          "An independent visual concept built from AWOR Coffee’s official ‘Your other half’ identity, 2013 establishment note, public profile highlights, and December 2026 beanlist post. Eight editorial sections use six original generated concept images; no order, reservation, or payment flow is presented.",
        highlights: ["‘Your other half’ and 2013 (official profile)", "December 2026 beanlist collaboration (official post)", "Dual-editorial art direction · six generated concept images"],
      },
      {
        number: "28",
        name: "DUMMIN Coffee & Spaces UKDW — After Hours",
        url: "https://dummin-after-hours-2026.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/dummin-site.jpg",
        description:
          "An independent after-hours concept based on DUMMIN’s official 24-hour UKDW schedule, published address, and work/study/meeting positioning. Eight sections use six original generated concept images; no order, reservation, or payment flow is presented.",
        highlights: ["UKDW hours and address (official site/profile)", "Work, study, meeting, unwind positioning (official About)", "Dark 24-hour visual log · six generated concept images"],
      },
      {
        "number": "29",
        "name": "Couvée — Color Counter",
        "url": "https://couvee-color-counter-yogyakarta.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/couvee-site.jpg",
        "description": "An independent concept based on Couvée’s official April 2017 origin story, published drink names, and Yogyakarta location listings. Nine sections use six original generated concept images in a coral-and-burgundy drinks-led composition.",
        "highlights": [
          "April 2017 story (couvee.co.id/story)",
          "Menu names and Jogja addresses (official site)",
          "Nine sections · six generated visuals · live hero capture"
        ]
      },
      {
        "number": "30",
        "name": "Hayati Coffee Roaster — Living Matter",
        "url": "https://hayati-living-matter-yogyakarta.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/hayati-site.jpg",
        "description": "An independent botanical concept based on Hayati’s official Yogyakarta roastery story, filter and espresso categories, published tasting notes, and Demangan Baru address. Nine sections use six original generated concept images without ordering or payment flows.",
        "highlights": [
          "2017 roastery story (hayaticoffee.com/about)",
          "Roast categories and tasting-note explanation (official shop)",
          "Nine sections · six generated visuals · live hero capture"
        ]
      },
      {
        "number": "31",
        "name": "Tanamera Coffee Yogyakarta–Tugu — Red Line",
        "url": "https://tanamera-tugu-red-line-yogyakarta.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/tanamera-site.jpg",
        "description": "An independent concept for Tanamera’s officially listed Yogyakarta–Tugu outlet on Jl. Jend. Sudirman no. 3. Red condensed typography, a poster-led hero, eight content sections and a source footer use six original generated visuals, with national catalog information kept separate from branch availability.",
        "highlights": [
          "Tugu address and 08:00–22:00 hours (tanameracoffee.co.id/find-us/OL00026)",
          "2013 origin and Indonesian coffee process (official About Us)",
          "Red Line · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "32",
        "name": "Kopi Nako Rumah Sangrai Yogyakarta — Time Rooms",
        "url": "https://nako-time-rooms-yogyakarta.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/nako-site.jpg",
        "description": "An independent concept for the Yogyakarta branch listed by Kanma Group at Jl. Jend. Sudirman No.52. Cool architectural layouts translate the brand’s Everything Needs Time campaign and published cold-brew stages into eight content sections and a source footer, using six original generated visuals.",
        "highlights": [
          "Yogyakarta address and 24-hour listing (kanmagroup.id outlet directory)",
          "18–24h cold brew, 48h nitrogen, up to 72h total (official brand story)",
          "Time Rooms · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "33",
        "name": "Jeeva Yogyakarta — Rasa Berlapis",
        "url": "https://jeeva-rasa-berlapis-yogyakarta.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/jeeva-site.jpg",
        "description": "An independent concept based on Jeeva’s official Modern Indonesian Cuisine & Specialty Coffee identity and linked beverage book. Jade-and-rose compositions explore hot coffee, iced coffee, signature names, manual brewing and canned formats across eight sections with six original generated visuals. Historical prices and unverified current operating details are omitted.",
        "highlights": [
          "Official identity and menu links (linktr.ee/Jeeva.yogyakarta)",
          "Hot/iced coffee, signature and brewing references (official AnyFlip book, pp. 2–7)",
          "Rasa Berlapis · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "34",
        "name": "Fore Coffee Godean — Essentials Studio",
        "url": "https://fore-godean-essentials-studio.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/fore-site.jpg",
        "description": "An independent gallery-style concept for Fore Coffee Godean in Ngestiharjo, Kasihan, Bantul. The official branch directory supplies its address, 07:00–23:00 daily hours and featured product names. Eight sections pair an electric-green-and-chrome studio direction with six original generated visuals and the brand’s Grind The Essentials philosophy.",
        "highlights": [
          "Godean address, daily hours and products (stores.fore.coffee official directory)",
          "Grind The Essentials philosophy (fore.coffee/about-us)",
          "Essentials Studio · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "35",
        "name": "Kopi Kenangan Jogja City Mall — Memory Cinema",
        "url": "https://kenangan-memory-cinema-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/kenangan-site.jpg",
        "description": "An independent concept for the Jogja City Mall branch listed in the official Kenangan directory. Nine sections use cinematic amber light, dark burgundy, Bodoni Moda and a full-bleed hero to interpret the brand’s memory narrative, published coffee names, beans and history. Six original generated visuals are clearly labeled as imagined servings.",
        "highlights": [
          "Jogja City Mall, floor 2 and listed hours 10:00–21:30 (kenanganglobal.com/id/outlets)",
          "Coffee names, Kenangan No. 7 and historical milestones (official menu and brand site)",
          "Memory Cinema · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "36",
        "name": "Excelso Jogja City Mall — Ruang Rasa",
        "url": "https://excelso-ruang-rasa-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/excelso-site.jpg",
        "description": "An independent concept for Excelso, listed on the Ground Floor of Jogja City Mall by the mall’s official directory. Nine sections combine ultramarine, ivory, DM Serif Display and gallery still lifes with the brand’s 1991 history, national menu and coffee catalog. Six generated visuals are labeled as creative interpretations; branch hours and local stock are not assumed.",
        "highlights": [
          "Excelso on Ground Floor (jogjacitymall.com/floordir); branch hours omitted",
          "1991 history, menu names and published tasting notes (excelso-coffee.com)",
          "Ruang Rasa · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "37",
        "name": "Djournal Pakuwon Mall Jogja — Daily Bright",
        "url": "https://djournal-daily-bright-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/djournal-site.jpg",
        "description": "An independent concept for Djournal at Pakuwon Mall Jogja, listed by ISMAYA with daily hours 10:00–22:00. Nine sections use a lemon-yellow and cobalt poster direction, Archivo Black typography, fruit-inspired cold brew studies and six original generated visuals. Product names and the published 16-hour cold brew story come from official brand materials; local stock is not assumed.",
        "highlights": [
          "Pakuwon Mall Jogja and daily hours (ismaya.com/brands/djournal); unit address in official legacy directory",
          "Cold brew names, Enrekang origin and 16-hour steep (legacy.ismaya.com/eat-drink/djournal)",
          "Daily Bright · nine sections · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "38",
        "name": "Epic Coffee Yogyakarta — Material Study",
        "url": "https://epic-material-study-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/epic-site.jpg",
        "description": "An independent concept for Epic Coffee on Jl. Palagan Tentara Pelajar No. 29, Yogyakarta, using its linked SEP26 menu and official daily hours 08:00–23:00. Ten sections combine Fraunces typography, slate, clay and walnut still lifes with published blends, brewing methods, breakfast, pastry and main dishes. Six original generated visuals are labeled as imagined servings.",
        "highlights": [
          "Palagan No. 29 (official SEP26 menu p.28); daily hours (linktr.ee/epic_coffee)",
          "Scarlet, Gunbarrel, Mozaic and menu names (SEP26 menu linked by the official brand channel)",
          "Material Study · ten sections · six generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "39",
        "name": "Toby’s Estate Pakuwon Jogja — Brass & Brew",
        "url": "https://tobys-brass-brew-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/toby-site.jpg",
        "description": "Independent concept for Toby’s Estate, listed on Ground Floor by Pakuwon Mall Jogja. Eight sections translate the official founder story and brand photography into charcoal, brass, architectural crops and Instrument Serif. Six generated visuals are labeled as imagined spaces and servings; branch hours and local menu availability are not assumed.",
        "highlights": [
          "Pakuwon Mall Jogja, GF and mall address (official tenant directory)",
          "Founder journey and garage roastery story (tobysestatecoffee.co.id); visual references from linked @tobysestateid",
          "Brass & Brew · eight sections · six original generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "40",
        "name": "TOMORO Pakuwon Jogja — Next Day Studio",
        "url": "https://tomoro-next-day-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/tomoro-site.jpg",
        "description": "Independent concept for TOMORO, listed on Level 1 of Pakuwon Mall Jogja. Nine sections use orange, lavender, circular image crops and Space Grotesk to interpret the official tomorrow narrative and national Pistachio Series imagery. Six original generated visuals are explicitly conceptual; no branch hours, prices or stock are inferred.",
        "highlights": [
          "Pakuwon Mall Jogja, Level 1 and mall address (official tenant directory)",
          "Tomorrow narrative and 100% arabica statement (tomoro-coffee.com); national Pistachio Series (@tomorocoffee.id)",
          "Next Day Studio · nine sections · six original generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "41",
        "name": "Silol Kopi & Eatery — Afterglow Frequency",
        "url": "https://silol-afterglow-frequency.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/silol-site.jpg",
        "description": "Independent concept for Silol in Kotabaru, Yogyakarta. Nine sections use aubergine, coral, mint, Barlow Condensed and a record-shaped hero to connect published coffee and food names with the brand’s daily music announcements. Six original generated visuals are labeled as imagined servings and spaces; address and 24-hour information follow official channels.",
        "highlights": [
          "Jl. Suroto 7 / Sabirin 22 and 24-hour opening (official @silolkopi); current links at taplink.cc/silolkopieatery",
          "Affogato, V60, French Toast Bread, Gado-Gado and Taro Latte Ice (linked official menu, pp. 1, 15, 17–18)",
          "Afterglow Frequency · nine sections · six original generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "42",
        "name": "Kalluna Yogyakarta — Woven Hours",
        "url": "https://kalluna-woven-hours.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/kalluna-site.jpg",
        "description": "Independent concept for Kalluna on Jl. Sajiono No. 13, Kotabaru. Nine sections interpret the official Calluna-inspired story and bohemian tropical identity through Cormorant Garamond, olive, terracotta and a three-image journal hero. Six original generated visuals are clearly conceptual; published food and drink photographs are references rather than claims of current availability.",
        "highlights": [
          "Sajiono No. 13, daily 10:00–23:00 and bohemian tropical architecture (kallunarestaurant.com)",
          "Calluna name story (official About); six photo references including coffee, waffle, chicken, soto, mocktail and interior (official site)",
          "Woven Hours · nine sections · six original generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "43",
        "name": "Lantai Bumi — Colour Fields",
        "url": "https://lantai-bumi-colour-fields.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/bumi-site.jpg",
        "description": "Independent concept for Lantai Bumi in Pogung, Sleman. Eight sections interpret the officially linked Menu Lantai Bumi 2026 through lavender, indigo, peach, Bricolage Grotesque and a vertical identity rail. Six original generated visuals explore published coffee, matcha, pasta and rawon references; operating hours, prices and stock are not assumed.",
        "highlights": [
          "Pogung Baru, Pogung Kidul, Sinduadi, Sleman (linktr.ee/lantaibumi_)",
          "Mont Blanc, Kopi Susu Gula Aren, Creamy Butterscotch, Matcha Latte, Creamy Mushroom and Rawon (official linked 2026 menu, pp. 3, 5, 7)",
          "Colour Fields · eight sections · six original generated visuals · actual live hero screenshot"
        ]
      },
      {
        "number": "44",
        "name": "Legend Coffee — Social Club",
        "url": "https://legend-coffee-social-club.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/legend-site.jpg",
        "description": "Independent concept for Legend Coffee on Jl. Abu Bakar Ali No. 24–26, Kotabaru. Nine sections use honey yellow, forest green, Bowlby One SC, rounded photo frames and a clubhouse composition. Six original generated visuals follow the official August 2026 menu; the hub supplies opening hours and address. Menu publication is not treated as a guarantee of current stock or prices.",
        "highlights": [
          "Kotabaru address; Sun–Fri 10:00–01:00 and Sat 10:00–02:00 (linktr.ee/coffeelegend)",
          "Est. 2012, coffee, brewing methods, Platter, Legend Pizza and Wedang Uwuh (official August 2026 menu, pp. 1, 3, 6, 10–11, 15)",
          "Social Club · nine sections · six original generated visuals · actual live hero screenshot"
        ]
      },
      {
        number: "45",
        name: "Starbucks Pakuwon Jogja — Layers of a Cup",
        url: "https://starbucks-layers-of-a-cup-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/starbucks-site.jpg",
        description: "Independent concept for Starbucks, listed on GF by Pakuwon Mall Jogja. Nine sections use Manrope, evergreen, ivory, glass reflections and layered drink studies. Six original generated visuals interpret the national espresso catalog; the official heritage story supplies the 1971 Seattle origin. Branch hours, prices and stock are not assumed.",
        highlights: [
          "Pakuwon Mall Jogja, GF and mall address (pakuwonmalljogja.com/tenant/detail/starbucks)",
          "1971 heritage and six espresso photo references (starbucks.co.id official heritage and beverage catalog)",
          "Layers of a Cup · nine sections · six generated visuals · actual live hero screenshot",
        ],
      },
      {
        number: "46",
        name: "J.CO Reserve Pakuwon Jogja — The Glaze Gallery",
        url: "https://jco-glaze-gallery-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/jco-site.jpg",
        description: "Independent concept for J.CO Reserve, listed on GF by Pakuwon Mall Jogja. Nine sections combine Dela Gothic One, apricot, pink, chocolate, a centered gallery hero and a receipt-shaped location panel. Six original generated visuals explore published J.CO coffee and donut references. National catalog information is kept separate from branch availability.",
        highlights: [
          "J.CO Reserve, Pakuwon Mall Jogja GF and mall address (official tenant directory)",
          "Arabica and medium-roast brand story; Alcapone, Black Jack, Berry Spears and coffee names (jcodonuts.com official catalog)",
          "The Glaze Gallery · nine sections · six generated visuals · actual live hero screenshot",
        ],
      },
      {
        number: "47",
        name: "ARAH Coffee Tugu — Flavour Routes",
        url: "https://arah-flavour-routes-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/arah-site.jpg",
        description: "Independent concept for ARAHome Tugu at Jl. P. Mangkubumi No.24, listed in ARAH’s official directory. Nine sections use Unbounded, mint, vermilion and geometric studio compositions to explore the national Aero and ARAHbica catalog. Six original generated visuals are labeled as imagined servings; conflicting published hours, prices and local stock are not assumed.",
        highlights: [
          "ARAHome Tugu address and work/connect/rest positioning (arahcoffee.co.id/location)",
          "Six primary product-photo references; Aero Berrycano, Pandancano, Peachcano and ARAHbica names (official product catalog)",
          "Flavour Routes · nine sections · six original generated visuals · live hero screenshot",
        ],
      },
      {
        number: "48",
        name: "Sapulu Coffee — The Veranda Letter",
        url: "https://sapulu-veranda-letter-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/sapulu-site.jpg",
        description: "Independent concept based on The Chendela & Sapulu Coffee owner publications, which describe a small veranda café at Panembahan Mangkurat 10, Kraton. Nine sections combine Gloock, burgundy, mint, framed architectural imagery and six original generated visuals. Coffee names and visual references are presented as archival material rather than claims about today’s menu, facilities or hours.",
        highlights: [
          "Owner-published veranda story and Kraton address (thechendela.wordpress.com/sapulu-coffee)",
          "Six visual references from owner publications, including a dated March 2020 article; historical operating claims omitted",
          "The Veranda Letter · nine sections · six original generated visuals · live hero screenshot",
        ],
      },
      {
        number: "49",
        name: "Roaster and Bear — The Bear’s Table",
        url: "https://roaster-bear-table-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/roaster-site.jpg",
        description: "Independent concept for Roaster and Bear Restaurant at Mangkubumi No.52, Yogyakarta, using the location linked by its official hub. Nine sections explore its published coffee and food menu through Lilita One, cornflower blue, sculptural studio imagery and six original generated visuals. Imagined servings are labeled; current hours, prices and availability are not assumed.",
        highlights: [
          "Mangkubumi No.52 address (Location linked from linktr.ee/roasterandbear)",
          "Six official photo references: Coffee Bear Latte, Avocado Coffee, Classic Affogato, Caffe Latte Ice, Burnt Cheese Tart and American Cheese Burger (linked RoBe 20 12 2026 menu, pp. 12, 26, 30, 32–33)",
          "The Bear’s Table · nine sections · six original generated visuals · actual live hero screenshot",
        ],
      },
      {
        number: "50",
        name: "ViaVia Jogja — Common Ground Atlas",
        url: "https://viavia-common-ground-atlas-jogja.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/viavia-site.jpg",
        description: "Independent concept for ViaVia Restaurant at Prawirotaman No.30, based on its official website, menu and FAQ. Nine sections connect its 1995 Jogja story, coffee, breakfast, bakery and art space through Anton, lime, petrol and an atlas-like masthead. Six original generated visuals depict imagined scenes; conflicting official hours are disclosed and no transactions are offered.",
        highlights: [
          "Restaurant No.30 and separate Bakery No.32; 18 December 1995 Jogja opening and local art-space story (viaviajogja.com and official FAQ)",
          "Six official visual references: three restaurant images and sourdough, artisan brown bun, pain au chocolat; coffee and food names (official website and restaurant menu)",
          "Common Ground Atlas · nine sections · six original generated visuals · actual live hero screenshot",
        ],
      },
      {
        number: "51",
        name: "Loko Café Malioboro — Peron Rasa",
        url: "https://loko-peron-rasa-malioboro.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/loko-site.jpg",
        description: "Independent concept for Loko Café Malioboro, described by KAI Services near Tugu Station and Jalan Malioboro. Nine sections translate the operator’s Medang–Madang–Jagongan story and published food names into Oswald, dark petrol, amber light and a cinematic railway scene. Six original generated visuals are labeled as imagined scenes and servings; current hours, stock and prices are not assumed.",
        highlights: [
          "Malioboro near Tugu/Pasar Kembang; separate from Loko Café Tugu (reska.id operator directory and dated articles)",
          "Six operator photo references; Singkong Goreng Boper, nasi goreng loko, Sei Sapi and Mie Godog Jawa (KAI Services, 28 March 2026); 2018 inauguration and brewing story (2019 archive)",
          "Peron Rasa · nine sections · six original generated visuals · actual live hero screenshot",
        ],
      },
      {
        number: "52",
        name: "Point Coffee Malioboro — City Pulse",
        url: "https://point-city-pulse-malioboro.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/point-site.jpg",
        description: "Independent concept for Point Malioboro, Yogyakarta, listed as TX20 in Bank Mandiri’s Point Coffee outlet document. Eight sections use Bungee, magenta, turquoise and graphic studio compositions to explore Point’s national coffee catalog and brand history. Six original generated visuals are labeled as imagined servings; exact street details, hours, prices and local menu availability are not assumed.",
        highlights: [
          "POINT MALIOBORO — YOGYAKARTA, TX20, row 21/page 1 (Bank Mandiri primary partner outlet PDF)",
          "2016/2019 brand milestones and six distinct coffee photo references (pointcoffee.id official About and Coffee Series)",
          "City Pulse · eight sections · six original generated visuals · actual live hero screenshot",
        ],
      },
      {
        number: "53",
        name: "CBTL Plaza Ambarukmo — Violet Interval",
        url: "https://cbtl-violet-interval.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/cbtl-site.jpg",
        description: "Independent concept for The Coffee Bean & Tea Leaf Plaza Ambarukmo, listed by its Indonesian operator in Sleman. Nine sections combine STIX Two Text, plum, lavender, an arched still-life hero and staggered coffee, tea and bakery compositions. Six original generated visuals are labeled as concept images; national catalog examples do not imply branch availability.",
        highlights: [
          "Plaza Ambarukmo LG (2), Adisucipto No.80 and 10.00–22.00 WIB (cbtl.transfoodbeverage.com/lokasi branch listing)",
          "1963 brand heritage, six official category photo references, Espresso, Hot Tea and croissant names (official Indonesian website and national catalogs)",
          "Violet Interval · nine sections · six original generated visuals committed to repo · actual live hero screenshot",
        ],
      },
      {
        number: "54",
        name: "TUKU Kotabaru — Etalase Tetangga",
        url: "https://tuku-etalase-tetangga.d-raihan2004.chatgpt.site",
        img: "/project/1coffe1web/tuku-site.jpg",
        description: "Independent concept for TUKU Kotabaru, explicitly named in the brand’s official market-snack newsletter. Nine sections use Roboto Slab, green tile, dark wood, a wide countertop hero and a shelf-like national drinks catalog. Six original generated visuals depict imagined servings, objects and a studio set. Exact street details, hours, prices and local stock are not assumed.",
        highlights: [
          "Kotabaru market-snack story and Report Card Day at TUKU Jogja (tuku.coffee/en/newsletter); Cipete brand origin (official About)",
          "Six official photo references from homepage, TOSERBAKU and Kotabaru newsletter; beverage names from national catalog, without branch-stock claims",
          "Etalase Tetangga · nine sections · six original generated visuals committed to repo · actual live hero screenshot",
        ],
      },
      {
        "number": "55",
        "name": "Tujuan — Mosaic Table",
        "url": "https://tujuan-mosaic-table.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/tujuan-site.jpg",
        "description": "Independent concept for Tujuan Cafe at Tirtodipuran No.17C, Yogyakarta, based on its official hub, linked menu and archival profile. Nine sections use Chivo, teal, terracotta, ochre and tile-like compositions to explore coffee, manual methods, rice, pasta and local drinks. Six original generated visuals are labeled as imagined spaces and servings; old hours, packages and current stock are not assumed.",
        "highlights": [
          "Tirtodipuran No.17C and Cafe/Multifunction identity (linktr.ee/tujuan.id); six photo references from the operator-linked profile, created 2023/uploaded 2024",
          "Coffee, Manual Method, Nasi Goreng, pasta, Wedang Uwuh and Sarsaparilla names (officially linked Heyzine menu); prices and current availability omitted",
          "Mosaic Table · nine sections · six original generated visuals committed to repo · actual live hero screenshot"
        ]
      },
      {
        "number": "56",
        "name": "Filosofi Kopi Palagan — Serambi Cerita",
        "url": "https://filosofi-serambi-cerita.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/filosofi-site.jpg",
        "description": "Independent concept for Filosofi Kopi Palagan at Pandhawa No.001/17, Sleman, listed on the official brand website. Eight sections translate its book-to-film story and teak-joglo setting through Forum, powder blue, ink and architectural compositions. Six original generated visuals depict imagined pavilions, objects and courtyards, with no film stills or claims about unverified menu items and opening hours.",
        "highlights": [
          "Palagan address, teak joglos, outdoor courtyard and connection to the second film (filosofikopi.id/kedai/filosofi-kopi-palagan)",
          "Book/film/2015 Melawai origin from official About; six official brand photo references plus a Palagan-specific photo, without republishing or transferring other branches’ facilities",
          "Serambi Cerita · eight sections · six original generated visuals committed to repo · actual live hero screenshot"
        ]
      },
      {
        "number": "57",
        "name": "Cafe Brick — Side Street Gazette",
        "url": "https://cafe-brick-side-street.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/brick-site.jpg",
        "description": "Independent archival concept for Cafe Brick in Sleman. Nine sections reinterpret the operator’s London-inspired origin, March 2017 opening and Damai No.8 address through Bitter, crimson, navy and an offset gazette composition. Six original generated images depict imagined architecture, objects and servings; historical operational details are not presented as current.",
        "highlights": [
          "London trip, March 2017 opening and Sleman address (PT Winangun Redja Lestari operator prospectus, archival era 2020)",
          "Six distinct primary photo references from prospectus pp.1,9,14,20; no source photos republished or current menu/hours/facilities assumed",
          "Side Street Gazette · nine sections · six original generated visuals committed to repo · actual live hero screenshot"
        ]
      },
      {
        "number": "58",
        "name": "My Kopi-O! Yogyakarta — Rantang Rasa",
        "url": "https://mykopio-rantang-rasa.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/mykopio-site.jpg",
        "description": "Independent concept for My Kopi-O! Indonesian Bistro Yogyakarta at Candrakirana No.21, listed by its local hub. Nine sections translate the local Food Menu 2026 into turquoise, marigold, oxblood, Paytone One and playful tabletop compositions. Six original generated food images are clearly labeled as imagined servings; prices, current stock and unverified operating details are omitted.",
        "highlights": [
          "Candrakirana No.21, Terban (linktr.ee/mykopioyogyakarta); contemporary kopitiam inspiration (linked local Food Menu 2026, p.1)",
          "Six distinct official menu photo references: Serikaya Butter Toast, Tempe Mendoan, Croissant Cheese Mayo, Nasi Lemak Ayam Rempah, Nasi Goreng Babat and Wonton Chili Oil (pp.3–5,8–9,18)",
          "Rantang Rasa · nine sections · six original generated visuals committed to repo · actual live hero screenshot"
        ]
      },
      {
        "number": "59",
        "name": "Kopi Se-Indonesia JCM — Kain & Kopi",
        "url": "https://ksi-kain-kopi-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/ksi-site.jpg",
        "description": "Independent concept for Kopi Se-Indonesia JCM, a Jogja City Mall branch listed by the official brand hub. Nine sections explore its 2026 catalog through Prata, indigo, brass and original textile still lifes. All six generated images depict imagined servings and props; branch hours, floor, stock and sourcing are not assumed.",
        "highlights": [
          "JCM branch (linktr.ee/kopiseindonesia); mall address (jogjacitymall.com/floordir); since 2019 and drink categories (linked MENU KSI 2026 L2)",
          "Six primary photo references: latte, pour-over, flavour coffee, Yakult, milkshake and tea, catalog physical pp.1–6; no source photos republished",
          "Kain & Kopi · nine sections · six original generated images committed to repo · actual public Site hero screenshot"
        ]
      },
      {
        "number": "60",
        "name": "Sepakat Coffee — Sela Spektrum",
        "url": "https://sepakat-sela-spektrum.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/sepakat-site.jpg",
        "description": "Independent concept for Sepakat Coffee in Ngropoh, Condongcatur, Sleman, using the address and catalog linked by the official local hub. Nine sections pair Sora, cobalt, mint and staggered drink portraits with six original generated food and drink images. Imagined styling is clearly labeled; hours, promotions, prices and facilities are not assumed.",
        "highlights": [
          "Wahid Hasyim No.187A, Ngropoh address (official MENU SEPAKAT 2026, pp.1/13, linked at linktr.ee/sepakat_coffee)",
          "Six official photo references: Sunshine State, Love Story, Tupatma, Matcha Latte, Classic Cordon Bleu and Beef Bacoon Cheese Burger, menu pp.7–9",
          "Sela Spektrum · nine sections · six original generated images committed to repo · actual public Site hero screenshot"
        ]
      },
      {
        "number": "61",
        "name": "Le Travail Laksda — Oblique Objects",
        "url": "https://letravail-oblique-objects-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/letravail-site.jpg",
        "description": "Independent concept for Le Travail Laksda in Demangan, Yogyakarta, using the E-Menu and Laksda pin linked by its official hub. Nine sections pair Anybody typography, charcoal, silver, tangerine and oblique still lifes with published coffee descriptions. Six original generated visuals are explicitly imagined; hours, prices, current stock and facilities are not assumed.",
        "highlights": [
          "Laksda Store and linked E-Menu (linktr.ee/letravail); Laksda Adisucipto No.19, Demangan address (operator-linked Maps pin)",
          "Six primary photo references: Espresso, Oslo, Yoja, Dirty Latte, White Cookie and Cold Brew Grape (official linked menu, physical pp.2,3,6; PDF metadata February 2026)",
          "Oblique Objects · nine sections · six original generated visuals committed to repo · actual live hero screenshot"
        ]
      },
      {
        "number": "62",
        "name": "Kopi Ketjil — Ketjil, Banyak Cerita",
        "url": "https://ketjil-banyak-cerita-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/ketjil-site.jpg",
        "description": "Independent concept for the Jogjakarta-origin Kopi Ketjil brand, whose current official list names a Jogja pop-up with its address still to be announced. Nine sections combine Yeseva One, gamboge, berry, paper-sculpture still lifes and six original generated visuals. Brand history and menu names follow official pages; old addresses, hours, recipes and Jogja stock are not assumed.",
        "highlights": [
          "Small coffee meaning, 2010 steps and 2014 launch, Jogjakarta roasters (kopiketjil.com/about-us/background); Jogja-Pop up Store address TBA (current official Indonesia outlet list)",
          "Six distinct official gallery references: Americano, Avocado Coffee, Iced Kopi Susu Jelly, Pandan Green Tea, Avocado Toast and Lapis Legit (kopiketjil.com/gallery/menu)",
          "Ketjil, Banyak Cerita · nine sections · six original generated visuals committed to repo · actual live hero screenshot"
        ]
      },
      {
        "number": "63",
        "name": "Piyama Café — Table Notes",
        "url": "https://piyama-table-notes-20261231.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/piyama-site.jpg",
        "description": "Independent concept for Piyama Café at Kotta GO Yogyakarta, Jl. Pangeran Diponegoro No.87, following the operator’s introduction and food/drink menus. Nine sections combine Bodoni Moda, pine green, terracotta, pink, an arched table still life and staggered food compositions. Six original generated visuals are labeled as imagined; published hours are attributed and current availability is not assumed.",
        "highlights": [
          "Kotta GO operator: location, breakfast 06.00–10.00 and à la carte 11.00–22.00 (kottahotels.com/yogyakarta/piyama-cafe/); selected menu descriptions from official food and beverage pages",
          "Six primary photo references: two introduction photos, three gallery photos and Cireng Kotta photo (official operator pages; exact URLs in docs/coffee-research/2026-12-31.md)",
          "Table Notes · nine sections · six original generated images committed to repo · screenshot of actual public Site hero"
        ]
      },
      {
        "number": "64",
        "name": "Sebelas Coffee Monjali — Jurnal Sepanjang Hari",
        "url": "https://sebelas-monjali-after-hours-20261231.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/sebelas-monjali-site.jpg",
        "description": "Independent concept for Sebelas Coffee Rumah Monjali at Jl. Monjali No.111, Sinduadi, Sleman. Nine sections use Barlow Condensed, acid-paper editorial fields, a panoramic spotlight hero and six original generated studies. The official hub lists Monjali and 24-hour hours; the company profile supplies 2018. Archived can imagery is clearly historical, without current-stock or facility claims.",
        "highlights": [
          "Monjali and published 24-hour hours (linktr.ee/sebelascoffee); 2018 and primary address (official company LinkedIn); Monjali No.111 corroborated by BCA partner page dated October 2026",
          "Six primary visual references: five photos and one brand identity graphic from the official Buffer page, company profile and BCA partner banner; expired promotion is not presented as active",
          "Jurnal Sepanjang Hari · nine sections · six original generated images committed to repo · actual live hero screenshot; old Sites remain unchanged"
        ]
      },
      {
        "number": "65",
        "name": "Nest Coffee & Donuts Giwangan — Ring of Gathering",
        "url": "https://nest-ring-of-gathering-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/nest-site.jpg",
        "description": "Independent concept for Nest Coffee & Donuts Giwangan on Jl. Ringroad Selatan, Yogyakarta, following the brand hub and its 2026 menu. Nine sections use Climate Crisis, fuchsia, cocoa, sky blue and sculptural donut compositions. Six original generated visuals are labeled as imagined; published hours are attributed and current stock is not assumed.",
        "highlights": [
          "Giwangan, by Seken Living and published 09.00–22.00 hours (linktr.ee/nestcoffeendonuts); A Place to Gather, selected menu names and ingredients (linked NEW MENU NEST 2026)",
          "Six distinct primary photo references: toast composition p.5; Chocolate, Matcha Cheese and Almond photos p.23; signature coffee composition p.28; mocktail composition p.31 (exact source and positions in docs/coffee-research/2027-01-01.md)",
          "Ring of Gathering · nine sections · six original generated images committed to repo · screenshot of the actual public Site hero"
        ]
      },
      {
        "number": "66",
        "name": "Punika Deli — Deli Cabinet",
        "url": "https://punika-deli-cabinet-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/punika-site.jpg",
        "description": "Independent concept for Punika Deli at the front of Royal Ambarrukmo’s lobby, Jl. Laksda Adisutjipto No.81, Yogyakarta. Nine sections combine Marcellus, cobalt, silver, ivory, architectural still lifes and offset deli compositions. Six original generated visuals are explicitly imagined; name, coffee origins and selected menu descriptions follow the operator.",
        "highlights": [
          "Name meaning, Java/Sumatra coffee, lobby location and published 07.30–00.00 hours (royalambarrukmo.com official Punika page); menu names and ingredients (PUNIKA DELI NEW MENU 2026)",
          "Six distinct primary photos: salad and light bites p.2, burger and sandwiches p.4, coffee and sparkling ginger lychee p.6 of the official menu; menu breakfast timing is not treated as venue opening time",
          "Deli Cabinet · nine sections · six original generated images committed to repo · screenshot of the actual public Site hero"
        ]
      },
      {
        "number": "67",
        "name": "Temu Kamu Yogyakarta — Pita Pertemuan",
        "url": "https://temukamu-pita-pertemuan-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/temukamu-site.jpg",
        "description": "Independent concept for Temu Kamu Coffee & Eatery Yogyakarta at Laksda Adisucipto No.53, Demangan, following the official outlet, brand timeline and New 2025 catalogue. Nine sections use Changa One, Onest, cyan, coral and original ribbon still lifes. Six generated visuals are explicitly imagined; conflicting hours and phone details are omitted.",
        "highlights": [
          "2021 Express, 2022 Coffee & Eatery and 2023 Yogyakarta expansion (temukamu.id/about-us/); No.53 address (official Yogyakarta and outlet pages)",
          "Six distinct photo references from official New 2025 catalogue: carafe p.4, three separate latte photos p.6, soup composition p.27 and rice/noodle composition p.28; source images are not republished",
          "Pita Pertemuan · nine sections · six original generated images committed to repo · actual public Site hero screenshot; current stock and recipe details are not assumed"
        ]
      },
      {
        "number": "68",
        "name": "Kebon Ndalem — Bingkai Rasa",
        "url": "https://kebon-ndalem-bingkai-rasa-jogja.d-raihan2004.chatgpt.site",
        "img": "/project/1coffe1web/kebon-ndalem-site.jpg",
        "description": "Independent concept for Kebon Ndalem Coffee & Eatery at Pangeran Diponegoro No.2, Yogyakarta, based on the official hub and linked 2026 food/beverage catalogue. Nine sections pair Instrument Serif, burgundy, brass frames, walnut and cinematic still lifes. Six original generated visuals are labeled as imagined; menu time windows are distinguished from confirmed opening hours.",
        "highlights": [
          "Diponegoro No.2 and breakfast/main-menu time-window labels (linktr.ee/kebonndalemjogja); selected coffee, mocktail and dish names/ingredients (linked Food and Beverages Menu Kebon Ndalem 2026)",
          "Six distinct primary photo compositions from the official PDF: rice p.4, snacks p.13, signature coffee p.16, Coffee & Milk p.17, fresh mocktails p.18 and coffee mocktails p.19; no reference photos republished",
          "Bingkai Rasa · nine sections · six original generated images committed to repo · actual public hero screenshot; no current-stock, venue-interior or facility claims"
        ]
      },
    ],
  },
];

// Display order of the 1 Coffee 1 Web sites, most recommended first. The first three become the
// landing page preview, so they are picked to look different from each other. Entries are matched by
// the `number` written in the data above (its original id) and renumbered 01.. after sorting, so new
// sites can be appended with the next free number and then slotted into this list.
const coffeeOrder = [
  "67", // Temu Kamu Yogyakarta — Pita Pertemuan
  "68", // Kebon Ndalem — Bingkai Rasa
  "65", // Nest Coffee & Donuts Giwangan — Ring of Gathering
  "66", // Punika Deli — Deli Cabinet
  "63", // Piyama Café — Table Notes
  "64", // Sebelas Coffee Monjali — Jurnal Sepanjang Hari
  "61", // Le Travail Laksda — Oblique Objects
  "62", // Kopi Ketjil — Ketjil, Banyak Cerita
  "59", // Kopi Se-Indonesia JCM — Kain & Kopi
  "60", // Sepakat Coffee — Sela Spektrum
  "57", // Cafe Brick — Side Street Gazette
  "58", // My Kopi-O! Yogyakarta — Rantang Rasa
  "55", // Tujuan — Mosaic Table
  "56", // Filosofi Kopi Palagan — Serambi Cerita
  "53", // CBTL Plaza Ambarukmo — Violet Interval
  "54", // TUKU Kotabaru — Etalase Tetangga
  "51", // Loko Café Malioboro — Peron Rasa
  "52", // Point Coffee Malioboro — City Pulse
  "49", // Roaster and Bear — The Bear’s Table
  "50", // ViaVia — Common Ground Atlas
  "47", // ARAH Tugu — Flavour Routes
  "48", // Sapulu — The Veranda Letter
  "45", // Starbucks — Layers of a Cup
  "46", // J.CO Reserve — The Glaze Gallery
  "43", // Lantai Bumi
  "44", // Legend Coffee
  "41", // Silol Kopi & Eatery
  "42", // Kalluna Yogyakarta
  "39", // Tobys Estate Pakuwon Jogja
  "40", // TOMORO Pakuwon Jogja
  "37", // Djournal Pakuwon Mall Jogja
  "38", // Epic Coffee Yogyakarta
  "35", // Kopi Kenangan Jogja City Mall
  "36", // Excelso Jogja City Mall
  "33", // Jeeva Yogyakarta
  "34", // Fore Coffee Godean
  "31", // Tanamera Tugu
  "32", // Nako Rumah Sangrai Yogyakarta
  "30", // Hayati Coffee Roaster
  "29", // Couvee
  "28", // DUMMIN Coffee & Spaces UKDW
  "27", // AWOR Coffee
  "26", // Blanco Coffee & Books
  "25", // Klinik Kopi
  "24", // Simetri Coffee Yogyakarta
  "23", // Samasta Coffee
  "22", // dêCORED coffee & eatery
  "21", // Cozzé Coffee
  "17", // Flo Coffee Roastery
  "18", // Space Roastery
  "20", // Wovey Coffee
  "19", // Moikai Coffee
  "07", // UD Mitra
  "05", // Bura Bura HQ
  "10", // Punk Ala Rich
  "06", // UD Djaya
  "15", // Warkop Kamidi
  "04", // Saorsa
  "09", // Ivy
  "08", // Copenhagen Jakal
  "16", // Mahliga
  "12", // Stereos
  "13", // SUHKA
  "11", // TAMA
  "02", // First Lap
  "14", // Agoge
  "03", // Tetra
  "01", // AFTR
];
const coffeeRank = (id: string) => {
  const i = coffeeOrder.indexOf(id);
  return i === -1 ? coffeeOrder.length : i;
};
for (const project of projects) {
  if (!project.coffeeSites) continue;
  project.coffeeSites = [...project.coffeeSites]
    .sort((a, b) => coffeeRank(a.number) - coffeeRank(b.number))
    .map((site, index) => ({ ...site, number: String(index + 1).padStart(2, "0") }));
}

// Display order on the landing page. Slugs not listed here keep their array order, after the listed ones.
const featuredOrder = [
  "imuii",
  "mibebi",
  "halalmate",
  "ahlan",
  "santrihub",
  "hermes",
  "future-doctor-tryout",
  "keepup",
  "it-centrum-finance",
  "uii-tanda-mata",
];
const rank = (slug: string) => {
  const i = featuredOrder.indexOf(slug);
  return i === -1 ? featuredOrder.length : i;
};

export const featuredProjects = projects
  .filter((project) => project.category === "featured")
  .sort((a, b) => rank(a.slug) - rank(b.slug));
export const spotlightProjects = featuredProjects.filter((project) => project.spotlight);
export const moreProjects = featuredProjects.filter((project) => !project.spotlight);
export const allTags: ProjectTag[] = Array.from(
  new Set(featuredProjects.flatMap((project) => project.tags ?? [])),
);
export const seriesProjects = projects.filter((project) => project.category === "series");

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
