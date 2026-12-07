/**
 * Projects that have a dedicated, playable demo page. The project page shows a "Try it" card linking here.
 * The demo page itself lives in src/pages/projects/<slug>/demo.astro.
 */
export interface DemoLink {
  href: string;
  title: string;
  blurb: string;
  /** Optional preview image under /public. */
  image?: string;
}

export const demos: Record<string, DemoLink> = {
  imuii: {
    href: "/projects/imuii/demo",
    title: "Try the IMUII platform",
    blurb:
      "A playable replica of the dashboard and CLI: init a project from the terminal, import a GitHub repo or generate a portfolio with AI, then redeploy, fix a failing build by adding an environment variable, and read the pipeline logs.",
  },
  mibebi: {
    href: "/projects/mibebi/demo",
    title: "Try the Mibebi cashier app",
    blurb:
      "A playable replica of the real app's flow: open the dashboard, ring up a sale in Kasir, take cash or QRIS payment, hand orders over from the queue, handle online table orders, and read the transaction report.",
  },
  "future-doctor-tryout": {
    href: "/projects/future-doctor-tryout/demo",
    title: "Try the Future Doctor learning platform",
    blurb:
      "A playable replica of four sessions from the real app: join a live class with pre/post tests and a podium, sit a timed tryout with a question navigator, guess bones and muscles on a 3D anatomy model, and drill flashcards.",
  },
  "it-centrum-finance": {
    href: "/projects/it-centrum-finance/demo",
    title: "Try the IT Centrum finance app",
    blurb:
      "A playable replica of the accounting app: record income and expense journals, watch the balance sheet, income statement and general ledger update, and settle or cancel client invoices with the tax split and reversing entry.",
  },
  keepup: {
    href: "/projects/keepup/demo",
    title: "Try the KeepUp research system",
    blurb:
      "A playable replica of the pipeline I built the backend for: fill in a student questionnaire, see automatic scoring and AI analysis, then switch to the researcher dashboard for aggregate charts, student table, AI summary and data export.",
  },
  ahlan: {
    href: "/projects/ahlan/demo",
    title: "Try the AHLAN assistant",
    blurb:
      "A playable replica of the admissions chatbot platform: upload pesantren documents, ask the assistant and see cited answers, watch unanswerable questions land in the admin inbox, answer them, and see the assistant learn.",
  },
  santrihub: {
    href: "/projects/santrihub/demo",
    title: "Try the SantriHub platform",
    blurb:
      "A playable replica with three roles: an ustadz opens a session and scans santri cards with hafalan notes, a guardian follows attendance, leave requests and bills, and the admin dashboard updates from it all.",
  },
  halalmate: {
    href: "/projects/halalmate/demo",
    title: "Try the HalalMate app",
    blurb:
      "A playable replica of the real app: scan a snack by name or mock camera, watch the AI pipeline run, read the verdict with dalil and madzhab views, chat with HocaAI, and check restaurants from a Maps link.",
  },
};
