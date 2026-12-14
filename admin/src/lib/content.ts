import type {
  ContentDocument,
  ContentSectionKey,
  ProfileContent,
  SiteContent,
} from "../types";

export interface SectionDefinition {
  key: ContentSectionKey;
  label: string;
  kind: "array" | "object";
  description: string;
}

export const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    key: "skills",
    label: "Compétences",
    kind: "array",
    description: "Liste des compétences affichées dans la section « Compétences » du site.",
  },
  {
    key: "projects",
    label: "Projets",
    kind: "array",
    description: "Projets présentés dans le portfolio (titre, description, technologies, liens).",
  },
  {
    key: "services",
    label: "Services",
    kind: "array",
    description: "Prestations et services proposés aux visiteurs.",
  },
  {
    key: "certifications",
    label: "Certifications",
    kind: "array",
    description: "Certifications et formations obtenues.",
  },
  {
    key: "timeline",
    label: "Parcours",
    kind: "array",
    description: "Étapes du parcours professionnel et académique.",
  },
  {
    key: "method",
    label: "Méthode",
    kind: "array",
    description: "Méthodologie de travail : approche, étapes et engagements.",
  },
  {
    key: "softSkills",
    label: "Soft skills",
    kind: "array",
    description: "Qualités humaines et compétences transversales.",
  },
  {
    key: "ui",
    label: "Textes UI",
    kind: "object",
    description: "Libellés et textes d'interface du site public, pour chaque langue.",
  },
];

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/**
 * Retire les métadonnées gérées par l'API (langue, date de mise à jour)
 * avant tout enregistrement.
 */
export const contentPayload = (doc: ContentDocument | SiteContent): SiteContent => {
  const source: Record<string, unknown> = { ...doc };
  delete source.lang;
  delete source.updatedAt;
  return source as unknown as SiteContent;
};

/** Garantit la présence de toutes les sections attendues par l'admin. */
export const normalizeContent = (doc: ContentDocument): SiteContent => {
  const source = contentPayload(doc) as unknown as Record<string, unknown>;

  return {
    ...source,
    profile: isRecord(source.profile) ? (source.profile as ProfileContent) : {},
    skills: Array.isArray(source.skills) ? source.skills : [],
    projects: Array.isArray(source.projects) ? source.projects : [],
    certifications: Array.isArray(source.certifications) ? source.certifications : [],
    services: Array.isArray(source.services) ? source.services : [],
    timeline: Array.isArray(source.timeline) ? source.timeline : [],
    method: Array.isArray(source.method) ? source.method : [],
    softSkills: Array.isArray(source.softSkills) ? source.softSkills : [],
    ui: isRecord(source.ui) ? source.ui : {},
    testimonials: Array.isArray(source.testimonials) ? source.testimonials : [],
    posts: Array.isArray(source.posts) ? source.posts : [],
  };
};

export const serializeSection = (value: unknown, kind: "array" | "object"): string => {
  const fallback = kind === "array" ? [] : {};
  return JSON.stringify(value ?? fallback, null, 2);
};

export const buildSectionDrafts = (
  content: SiteContent,
): Record<ContentSectionKey, string> => {
  const drafts = {} as Record<ContentSectionKey, string>;
  for (const section of SECTION_DEFINITIONS) {
    drafts[section.key] = serializeSection(content[section.key], section.kind);
  }
  return drafts;
};

export const buildRawDraft = (content: SiteContent): string =>
  JSON.stringify(contentPayload(content), null, 2);

export const describeSectionSize = (value: unknown): string => {
  if (Array.isArray(value)) {
    return `${value.length} élément${value.length > 1 ? "s" : ""}`;
  }
  if (isRecord(value)) {
    const count = Object.keys(value).length;
    return `${count} champ${count > 1 ? "s" : ""}`;
  }
  return value === null || value === undefined ? "Aucune donnée" : "1 valeur";
};
