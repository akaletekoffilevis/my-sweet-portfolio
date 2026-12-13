/**
 * Types partagés entre les pages, le client API et les composants.
 * Ils décrivent strictement le contrat exposé par l'API ASP.NET Core.
 */

export type DesignId = "editorial" | "playful" | "minimal" | "brutalist" | "corporate" | "swiss" | "magazine" | "terminal" | "soft" | "glass" | "retro" | "earthy";
export type Lang = "fr" | "en";
export type MessageStatus = "new" | "read" | "archived";
export type MessageFilter = MessageStatus | "all";

export interface AdminUser {
  email: string;
  displayName: string;
}

export interface Session {
  token: string;
  expiresAt: string;
  user: AdminUser;
}

export type LoginResponse = Session;

export interface SiteSettings {
  activeDesign: DesignId;
  defaultLang: Lang;
  siteTitle: string;
  updatedAt: string;
}

export type SettingsInput = Pick<
  SiteSettings,
  "activeDesign" | "defaultLang" | "siteTitle"
>;

export interface ProblemDetails {
  type?: string;
  title?: string;
  detail?: string;
  status?: number;
  errors?: Record<string, string[]>;
  [key: string]: unknown;
}

export interface ProfileContent {
  name?: string;
  title?: string;
  location?: string;
  bio?: string;
  phone?: string;
  email?: string;
  github?: string;
  linkedin?: string;
  whatsapp?: string;
  avatar?: string;
  avatarUrl?: string;
  cvUrl?: string;
  [key: string]: unknown;
}

export type ContentSectionKey =
  | "skills"
  | "projects"
  | "certifications"
  | "services"
  | "timeline"
  | "method"
  | "softSkills"
  | "ui";

/**
 * Contenu éditable du portfolio. L'index signature permet de conserver les
 * champs inconnus renvoyés par l'API lors d'un enregistrement.
 */
export interface SiteContent {
  profile: ProfileContent;
  skills: unknown[];
  projects: unknown[];
  certifications: unknown[];
  services: unknown[];
  timeline: unknown[];
  method: unknown;
  softSkills: unknown[];
  ui: unknown;
  testimonials: unknown[];
  posts: unknown[];
  [key: string]: unknown;
}

export interface ContentDocument extends SiteContent {
  lang: Lang;
  updatedAt: string;
}

export interface ContactMessage {
  id: string | number;
  status: MessageStatus;
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  createdAt?: string;
  [key: string]: unknown;
}

export interface MessagesPage {
  items: ContactMessage[];
  total: number;
  page: number;
  pageSize: number;
}
