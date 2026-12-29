/** Shown publicly on the site. Change it here and every email link follows. */
export const email = "d.raihan2004@gmail.com";

export const mailto = (subject?: string) =>
  `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
