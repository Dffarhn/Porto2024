// Fictional projects, deployments and logs for the IMUII demo. Nothing here is real data.

export type PStatus = "deployed" | "building" | "failed" | "pending";
export type DStatus = "success" | "failed" | "building";
export interface Dep { id: string; status: DStatus; branch: string; commit: string; at: string; lines: string[] }
export interface EnvVar { key: string; value: string }
export interface Project {
  id: string; name: string; kind: "project" | "portfolio"; source: "cli" | "github" | "ai";
  status: PStatus; framework: string; domain: string; repo?: string; created: string;
  env: EnvVar[]; requires: string[]; deploys: Dep[];
}

export const FRAMEWORKS = ["Next.js", "React (Vite)", "Go", "Node.js"];

const hash = () => Math.random().toString(16).slice(2, 9);
export const newCommit = hash;

/** Lines a pipeline run prints. A missing required variable makes it fail after the build step. */
export function pipeline(p: Pick<Project, "name" | "framework" | "domain">, missing: string[]): string[] {
  const base = [
    `[git] cloning repository (branch main)`,
    `[build] installing dependencies`,
    `[build] ${p.framework === "Go" ? "go build ./..." : "npm run build"}`,
    `[docker] building image ${p.name}:latest`,
  ];
  if (missing.length) {
    return [...base, `[deploy] starting container`, `Error: ${missing[0]} is not set`, `[deploy] container exited with code 1`, `✗ deployment failed`];
  }
  return [...base, `[deploy] starting container`, `[health] GET / → 200 OK`, `✓ deployed to https://${p.domain}`];
}

const dep = (id: string, status: DStatus, at: string, missing: string[] = [], p?: Pick<Project, "name" | "framework" | "domain">): Dep => ({
  id, status, branch: "main", commit: hash(), at,
  lines: pipeline(p ?? { name: "app", framework: "Next.js", domain: "app.imuii.id" }, status === "failed" ? missing.length ? missing : ["DATABASE_URL"] : []),
});

export function seedProjects(): Project[] {
  const mk = (name: string, framework: string, domain: string) => ({ name, framework, domain });
  return [
    {
      id: "p1", name: "landing-coffee-02", kind: "project", source: "cli", status: "deployed", framework: "Next.js", domain: "coffee-02.imuii.id",
      created: "28 Nov 2026", env: [{ key: "NEXT_PUBLIC_SITE_NAME", value: "Kopi Senja" }], requires: [],
      deploys: [dep("d1", "success", "2 jam lalu", [], mk("landing-coffee-02", "Next.js", "coffee-02.imuii.id")), dep("d2", "success", "kemarin", [], mk("landing-coffee-02", "Next.js", "coffee-02.imuii.id"))],
    },
    {
      id: "p2", name: "tryout-api", kind: "project", source: "github", status: "deployed", framework: "Go", domain: "tryout-api.imuii.id", repo: "github.com/contoh-dev/tryout-api",
      created: "12 Nov 2026", env: [{ key: "DATABASE_URL", value: "postgres://••••" }, { key: "JWT_SECRET", value: "••••••••" }], requires: ["DATABASE_URL"],
      deploys: [dep("d3", "success", "3 hari lalu", [], mk("tryout-api", "Go", "tryout-api.imuii.id")), dep("d4", "failed", "4 hari lalu", ["JWT_SECRET"], mk("tryout-api", "Go", "tryout-api.imuii.id")), dep("d5", "success", "1 minggu lalu", [], mk("tryout-api", "Go", "tryout-api.imuii.id"))],
    },
    {
      id: "p3", name: "finance-web", kind: "project", source: "github", status: "failed", framework: "Next.js", domain: "finance-web.imuii.id", repo: "github.com/contoh-dev/finance-web",
      created: "5 Des 2026", env: [{ key: "NEXT_PUBLIC_API_URL", value: "https://api.contoh.id" }], requires: ["DATABASE_URL"],
      deploys: [dep("d6", "failed", "1 jam lalu", ["DATABASE_URL"], mk("finance-web", "Next.js", "finance-web.imuii.id"))],
    },
    {
      id: "p4", name: "portfolio-rina", kind: "portfolio", source: "ai", status: "deployed", framework: "HTML", domain: "rina.imuii.id",
      created: "1 Des 2026", env: [], requires: [], deploys: [],
    },
  ];
}

export const SAMPLE_REPO = "https://github.com/contoh-dev/inventory-web";
export const validRepo = (u: string) => /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/i.test(u.trim());
export const repoName = (u: string) => u.trim().replace(/\/$/, "").split("/").pop()!.replace(/\.git$/, "");

export const CV_MESSAGES = [
  "Membaca CV dengan AI…", "Mengenali pengalaman dan keahlian…", "Merancang struktur portfolio…", "Menyusun section proyek…",
  "Menerapkan gaya visual…", "Membuat tampilan responsif…", "Hampir selesai…",
];

export const SAMPLE_CV = {
  name: "Rina Pratama", role: "Frontend Developer", about: "Membangun antarmuka web yang cepat dan mudah diakses, dengan fokus pada pengalaman pengguna.",
  skills: ["React", "TypeScript", "Tailwind", "Figma"],
  projects: [{ t: "Toko Online UMKM", d: "Katalog dan keranjang untuk 40+ penjual" }, { t: "Dashboard Kampus", d: "Visualisasi data akademik real-time" }],
};
export const TEMPLATES = [["aurora", "Aurora"], ["minimal", "Minimal"], ["bold", "Bold"]] as const;
