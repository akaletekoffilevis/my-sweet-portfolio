/** Configuration dérivée des variables d'environnement Vite. */

const trimTrailingSlashes = (value: string): string => value.replace(/\/+$/, "");

export const API_URL = trimTrailingSlashes(
  import.meta.env.VITE_API_URL ?? "http://localhost:5080",
);

export const PUBLIC_SITE_URL = trimTrailingSlashes(
  import.meta.env.VITE_PUBLIC_SITE_URL ?? "http://localhost:5173",
);

export const PUBLIC_SITE_DESIGN_URL = (design: string): string =>
  `${PUBLIC_SITE_URL}?design=${encodeURIComponent(design)}`;
