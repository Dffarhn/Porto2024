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
};
