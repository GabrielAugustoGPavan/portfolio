/** Âncoras das seções, na ordem em que aparecem na página. */
export const sectionIds = ["projects", "experience", "timeline", "skills", "contact"] as const;

export type SectionId = (typeof sectionIds)[number];
