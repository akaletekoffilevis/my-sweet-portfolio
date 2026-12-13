import type { AdminUser, Lang, Session } from "../types";

const STORAGE_KEY = "portfolio-admin.session";

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isUser = (value: unknown): value is AdminUser =>
  isRecord(value) &&
  typeof value.email === "string" &&
  typeof value.displayName === "string";

const parseSession = (raw: string | null): Session | null => {
  if (!raw) return null;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    if (typeof parsed.token !== "string" || parsed.token.length === 0) {
      return null;
    }
    if (typeof parsed.expiresAt !== "string" || !isUser(parsed.user)) {
      return null;
    }

    const expiresAt = Date.parse(parsed.expiresAt);
    if (Number.isFinite(expiresAt) && expiresAt <= Date.now()) {
      return null;
    }

    return {
      token: parsed.token,
      expiresAt: parsed.expiresAt,
      user: parsed.user,
    };
  } catch {
    return null;
  }
};

export const readSession = (): Session | null => {
  const session = parseSession(window.localStorage.getItem(STORAGE_KEY));
  if (!session) {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return session;
};

export const writeSession = (session: Session): void => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
};

export const clearSession = (): void => {
  window.localStorage.removeItem(STORAGE_KEY);
};

export const getToken = (): string | null => {
  const session = parseSession(window.localStorage.getItem(STORAGE_KEY));
  return session?.token ?? null;
};

export const isLang = (value: unknown): value is Lang =>
  value === "fr" || value === "en";

export const SESSION_STORAGE_KEY = STORAGE_KEY;
