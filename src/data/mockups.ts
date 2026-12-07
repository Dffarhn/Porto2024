/**
 * Interactive "web inside a web" mockups, keyed by project slug (see projects.ts).
 *
 * To add one, add an entry to `mockups` below. No React code is needed: the shared
 * <MockupFrame /> renders every screen/block type. All data here is illustrative demo data.
 *
 *  - `screens` become the sidebar/tab items; clicking switches the screen.
 *  - Each screen is a list of `blocks` (see the Block union).
 */

export type Block =
  | { type: "text"; heading?: string; body: string }
  | { type: "stats"; items: { label: string; value: string; hint?: string }[] }
  /** Clickable rows: clicking toggles the row as "selected". */
  | { type: "list"; title?: string; items: { title: string; meta?: string; badge?: string }[] }
  | { type: "cards"; title?: string; items: { title: string; text: string; badge?: string }[] }
  | { type: "table"; title?: string; columns: string[]; rows: string[][] }
  /** Fake chat: `messages` are shown one by one when the user presses "Replay"/opens the screen. */
  | { type: "chat"; messages: { from: "user" | "agent"; text: string }[] }
  /** Fake terminal output, printed line by line. */
  | { type: "terminal"; lines: string[] }
  /** Fields are editable; submit shows `successMessage`. Nothing is sent anywhere. */
  | {
      type: "form";
      title?: string;
      fields: { label: string; placeholder?: string; options?: string[] }[];
      submit: string;
      successMessage: string;
    };

export interface MockupScreen {
  id: string;
  label: string;
  blocks: Block[];
}

export interface Mockup {
  /** Address shown in the fake browser bar. */
  url: string;
  /** Brand name shown top-left inside the mockup. */
  brand: string;
  /** "r, g, b" accent, same format as Project.accent. Falls back to the project's accent. */
  accent?: string;
  screens: MockupScreen[];
}

export const mockups: Record<string, Mockup> = {
  imuii: {
    url: "imuii.id/dashboard",
    brand: "IMUII",
    screens: [
      {
        id: "overview",
        label: "Overview",
        blocks: [
          {
            type: "stats",
            items: [
              { label: "Active projects", value: "45+" },
              { label: "Deploy success", value: "82%" },
              { label: "CPU in prod", value: "-19%", hint: "vs. before" },
            ],
          },
          {
            type: "list",
            title: "Recent deployments (click to select)",
            items: [
              { title: "landing-coffee-02", meta: "main · 2m ago", badge: "success" },
              { title: "tryout-api", meta: "release · 14m ago", badge: "success" },
              { title: "finance-web", meta: "main · 1h ago", badge: "failed" },
            ],
          },
        ],
      },
      {
        id: "new",
        label: "New project",
        blocks: [
          {
            type: "form",
            title: "Initialize a project",
            fields: [
              { label: "Name", placeholder: "my-new-site" },
              { label: "Source", options: ["Import from GitHub", "Initialize from CLI", "Generate with AI"] },
            ],
            submit: "Create project",
            successMessage: "Project created. Repo, environment and pipeline are being provisioned.",
          },
        ],
      },
      {
        id: "logs",
        label: "Logs",
        blocks: [
          {
            type: "terminal",
            lines: [
              "$ imuii deploy landing-coffee-02",
              "› building image…",
              "› running health checks…",
              "✓ deployed to production",
            ],
          },
        ],
      },
    ],
  },

  hermes: {
    url: "imuii.id/agent",
    brand: "Hermes",
    screens: [
      {
        id: "chat",
        label: "Dashboard chat",
        blocks: [
          {
            type: "chat",
            messages: [
              { from: "user", text: "Deploy landing-coffee-02 to production" },
              { from: "agent", text: "Running the pipeline for landing-coffee-02…" },
              { from: "agent", text: "Done. Health checks passed." },
            ],
          },
        ],
      },
      {
        id: "discord",
        label: "Discord",
        blocks: [
          {
            type: "chat",
            messages: [
              { from: "user", text: "@hermes status of finance-web?" },
              { from: "agent", text: "Last deploy failed at the build step. Want me to retry?" },
              { from: "user", text: "yes" },
              { from: "agent", text: "Retrying… finance-web is healthy again." },
            ],
          },
        ],
      },
    ],
  },

  "it-centrum-finance": {
    url: "finance.example/journals",
    brand: "IT Centrum Finance",
    screens: [
      {
        id: "journals",
        label: "Journals",
        blocks: [
          {
            type: "table",
            title: "General journal",
            columns: ["Date", "Account", "Debit", "Credit"],
            rows: [
              ["01 Mar", "Cash", "5,000,000", "—"],
              ["01 Mar", "Service revenue", "—", "5,000,000"],
              ["03 Mar", "Equipment", "1,200,000", "—"],
            ],
          },
        ],
      },
      {
        id: "coa",
        label: "Chart of accounts",
        blocks: [
          {
            type: "list",
            items: [
              { title: "1-1000 Cash", meta: "Asset" },
              { title: "4-1000 Service revenue", meta: "Revenue" },
              { title: "5-2000 Operations", meta: "Expense" },
            ],
          },
        ],
      },
      {
        id: "rkat",
        label: "RKAT",
        blocks: [
          {
            type: "cards",
            title: "Annual budget plan (demo)",
            items: [
              { title: "Operations", text: "Planned vs. realized by quarter.", badge: "On track" },
              { title: "Equipment", text: "Procurement budget for the year.", badge: "Review" },
            ],
          },
        ],
      },
    ],
  },
};
