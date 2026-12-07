// Fictional data and scoring for the KeepUp demo. Questions are original; no real research data is used.

export type Level = "normal" | "low" | "intermediate" | "high" | "very high";
export type SectionKey = "stres" | "cemas" | "depresi" | "prokras" | "ponsel";

export interface Section { key: SectionKey; title: string; label: string; tip: string; questions: string[] }

export const OPTIONS = [
  { v: 0, t: "Tidak pernah" },
  { v: 1, t: "Kadang-kadang" },
  { v: 2, t: "Sering" },
  { v: 3, t: "Hampir selalu" },
];

export const SECTIONS: Section[] = [
  {
    key: "stres", title: "Bagian 1 Stres", label: "Stres",
    tip: "Stres adalah respons tubuh terhadap tekanan atau tuntutan yang memicu reaksi fisik dan emosional.",
    questions: [
      "Saya merasa tegang atau sulit untuk bersantai.",
      "Saya mudah kesal oleh hal-hal kecil.",
      "Saya merasa tuntutan dan tugas menumpuk melebihi kemampuan saya.",
      "Saya sulit tidur karena memikirkan beban kuliah.",
      "Saya merasa terlalu lelah untuk menikmati aktivitas sehari-hari.",
    ],
  },
  {
    key: "cemas", title: "Bagian 2 Kecemasan", label: "Kecemasan",
    tip: "Kecemasan adalah rasa khawatir atau takut berlebihan yang sulit dikendalikan.",
    questions: [
      "Jantung saya berdebar tanpa sebab yang jelas.",
      "Saya khawatir hal buruk akan terjadi pada saya.",
      "Saya merasa gelisah saat harus tampil atau presentasi.",
      "Saya sulit mengendalikan rasa khawatir.",
      "Tangan saya berkeringat atau gemetar saat merasa tertekan.",
    ],
  },
  {
    key: "depresi", title: "Bagian 3 Depresi", label: "Depresi",
    tip: "Depresi adalah gangguan suasana hati dengan perasaan sedih berkepanjangan dan hilangnya minat.",
    questions: [
      "Saya merasa sedih atau hampa tanpa alasan yang jelas.",
      "Saya kehilangan minat pada hal yang biasanya saya sukai.",
      "Saya merasa tidak berharga atau gagal.",
      "Saya sulit memulai aktivitas karena tidak ada semangat.",
      "Saya merasa masa depan tampak suram.",
    ],
  },
  {
    key: "prokras", title: "Bagian 4 Prokrastinasi", label: "Prokrastinasi",
    tip: "Prokrastinasi adalah kebiasaan menunda tugas penting yang seharusnya segera diselesaikan.",
    questions: [
      "Saya menunda mengerjakan tugas sampai mendekati tenggat.",
      "Saya baru mulai belajar ketika waktu hampir habis.",
      "Saya mengalihkan diri ke hal lain padahal tahu ada tugas penting.",
      "Saya menyiapkan hal-hal yang tidak penting sebelum mulai mengerjakan tugas.",
      "Saya terlambat mengumpulkan tugas karena menunda.",
    ],
  },
  {
    key: "ponsel", title: "Bagian 5 Kecanduan Ponsel", label: "Kecanduan Ponsel",
    tip: "Kecanduan ponsel adalah penggunaan ponsel berlebihan hingga mengganggu aktivitas sehari-hari.",
    questions: [
      "Saya memakai ponsel lebih lama dari yang saya rencanakan.",
      "Saya sulit fokus belajar karena ingin mengecek ponsel.",
      "Saya gelisah jika ponsel tidak ada di dekat saya.",
      "Saya mengecek ponsel segera setelah bangun tidur.",
      "Orang di sekitar saya menegur karena saya terlalu sering bermain ponsel.",
    ],
  },
];

export const LEVEL_ID: Record<Level, string> = {
  normal: "Normal", low: "Rendah", intermediate: "Sedang", high: "Tinggi", "very high": "Sangat Tinggi",
};
export const LEVEL_COLOR: Record<Level, string | null> = {
  normal: null, low: "#6c757d", intermediate: "#d69e00", high: "#dc3545", "very high": "#b91c1c",
};
export const LEVEL_RANK: Record<Level, number> = { normal: 0, low: 1, intermediate: 2, high: 3, "very high": 4 };

/** Score per section is 0-15 (five questions, 0-3 each). Cut-offs are demo values. */
export function levelOf(score: number): Level {
  if (score <= 3) return "normal";
  if (score <= 6) return "low";
  if (score <= 9) return "intermediate";
  if (score <= 12) return "high";
  return "very high";
}

export type Scores = Record<SectionKey, number>;
export interface Result { id: string; date: string; scores: Scores }

export const MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
export const dateId = (iso: string) => `${Number(iso.slice(8, 10))} ${MONTHS_ID[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
export const TODAY = "2026-12-08";

export const SEED_RESULTS: Result[] = [
  { id: "r1", date: "2026-10-12", scores: { stres: 8, cemas: 5, depresi: 3, prokras: 10, ponsel: 7 } },
];

/** Rule-based stand-in for the AI interpretation (the real system sends scores to an LLM). */
export function analysis(scores: Scores): string {
  const rows = SECTIONS.map((s) => ({ s, lv: levelOf(scores[s.key]) }));
  const flagged = rows.filter((r) => LEVEL_RANK[r.lv] >= 2);
  if (flagged.length === 0) {
    return "Kesimpulan: Dari jawabanmu, tidak ada aspek yang berada pada tingkat sedang atau lebih tinggi. Pertahankan rutinitas tidur, makan, dan aktivitas sosial yang sudah baik. Kamu bisa mengisi ulang kuisioner secara berkala untuk memantau perubahan.";
  }
  const top = [...flagged].sort((a, b) => scores[b.s.key] - scores[a.s.key])[0];
  const names = flagged.map((f) => `${f.s.label.toLowerCase()} (${LEVEL_ID[f.lv].toLowerCase()})`).join(", ");
  const hot = flagged.some((f) => LEVEL_RANK[f.lv] >= 3);
  return `Kesimpulan: Jawabanmu menunjukkan kecenderungan pada ${names}. Aspek yang paling menonjol adalah ${top.s.label.toLowerCase()}. ${
    hot
      ? "Beberapa aspek berada pada tingkat tinggi, sehingga disarankan berbicara dengan psikolog atau layanan konseling kampus."
      : "Coba atur jadwal belajar yang lebih ringan, batasi waktu layar, dan ceritakan bebanmu kepada orang yang kamu percaya."
  } Hasil ini bukan diagnosis; interpretasi lengkap tetap dilakukan oleh tenaga profesional.`;
}

// ---- researcher side: fictional pseudonymised cohort ----
export interface Student { code: string; gender: "Perempuan" | "Laki-laki"; faculty: string; contact: string; scores: Scores; date: string }
export const FACULTIES = ["Teknik", "Psikologi", "Ekonomi", "Hukum", "Kedokteran", "Pertanian"];
export const TOTAL_REGISTERED = 120;

function rng(seed: number) {
  let s = seed;
  return () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
}

export function cohort(): Student[] {
  const r = rng(2026);
  const out: Student[] = [];
  for (let i = 1; i <= 48; i++) {
    const base = r() * 9; // general load, pushes sections up or down together
    const sc = {} as Scores;
    for (const s of SECTIONS) sc[s.key] = Math.max(0, Math.min(15, Math.round(base * 0.45 + r() * 6 - 1.5 + (s.key === "prokras" ? 1.5 : 0))));
    const day = 1 + Math.floor(r() * 28);
    const mon = 9 + Math.floor(r() * 3);
    out.push({
      code: `M-${String(i).padStart(3, "0")}`,
      gender: r() < 0.58 ? "Perempuan" : "Laki-laki",
      faculty: FACULTIES[Math.floor(r() * FACULTIES.length)],
      contact: `m${String(i).padStart(3, "0")}••••@mail.example`,
      scores: sc,
      date: `2026-${String(mon).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    });
  }
  return out;
}

export const flagged = (s: Scores, key: SectionKey) => LEVEL_RANK[levelOf(s[key])] >= 2;

export function stats(students: Student[]) {
  const c = { Normal: 0, Depresi: 0, Stress: 0, Kecemasan: 0, Prokrastinasi: 0, "Kecanduan Ponsel": 0 };
  for (const st of students) {
    const any = SECTIONS.some((x) => flagged(st.scores, x.key));
    if (!any) c.Normal++;
    if (flagged(st.scores, "depresi")) c.Depresi++;
    if (flagged(st.scores, "stres")) c.Stress++;
    if (flagged(st.scores, "cemas")) c.Kecemasan++;
    if (flagged(st.scores, "prokras")) c.Prokrastinasi++;
    if (flagged(st.scores, "ponsel")) c["Kecanduan Ponsel"]++;
  }
  return c;
}

export function summarize(students: Student[]): string {
  const c = stats(students);
  const n = students.length;
  const pct = (x: number) => Math.round((x / Math.max(1, n)) * 100);
  const ranked = (Object.entries(c) as [string, number][]).filter(([k]) => k !== "Normal").sort((a, b) => b[1] - a[1]);
  const high = students.filter((s) => SECTIONS.some((x) => LEVEL_RANK[levelOf(s.scores[x.key])] >= 3)).length;
  return `**Gambaran umum:** Dari ${n} mahasiswa yang menyelesaikan kuisioner, ${c.Normal} orang (${pct(c.Normal)}%) tidak menunjukkan kondisi pada tingkat sedang atau lebih tinggi.\n\n**Kondisi terbanyak:** ${ranked[0][0]} (${ranked[0][1]} mahasiswa, ${pct(ranked[0][1])}%), diikuti ${ranked[1][0]} (${ranked[1][1]}) dan ${ranked[2][0]} (${ranked[2][1]}).\n\n**Perlu perhatian:** ${high} mahasiswa memiliki sedikitnya satu aspek pada tingkat tinggi atau sangat tinggi dan sebaiknya diprioritaskan untuk tindak lanjut konseling.\n\n**Saran program:** Perkuat edukasi manajemen waktu untuk menekan prokrastinasi, adakan sesi literasi digital tentang penggunaan ponsel, dan buka kanal konseling yang mudah diakses selama masa ujian. (Ringkasan contoh; sistem asli menyusunnya lewat OpenAI dari data statistik.)`;
}
