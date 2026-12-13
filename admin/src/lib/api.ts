import type {
  ContentDocument,
  Lang,
  LoginResponse,
  MessageFilter,
  MessagesPage,
  MessageStatus,
  ProblemDetails,
  SettingsInput,
  SiteContent,
  SiteSettings,
} from "../types";
import { API_URL } from "./config";
import { getToken } from "./session";

export { API_URL };

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions {
  method?: HttpMethod;
  body?: unknown;
  auth?: boolean;
  signal?: AbortSignal;
}

export class ApiError extends Error {
  readonly status: number;
  readonly problem?: ProblemDetails;

  constructor(status: number, message: string, problem?: ProblemDetails) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.problem = problem;
  }
}

let unauthorizedHandler: (() => void) | null = null;

/** Permet au contexte d'authentification de réagir à un 401. */
export const setUnauthorizedHandler = (
  handler: (() => void) | null,
): (() => void) => {
  unauthorizedHandler = handler;
  return () => {
    if (unauthorizedHandler === handler) unauthorizedHandler = null;
  };
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const readProblem = async (response: Response): Promise<ProblemDetails | undefined> => {
  try {
    const contentType = response.headers.get("content-type") ?? "";
    if (contentType.includes("json")) {
      const payload: unknown = await response.json();
      if (isRecord(payload)) return payload as ProblemDetails;
    }
    const text = (await response.text()).trim();
    if (text.length > 0) {
      return { title: text.slice(0, 300), status: response.status };
    }
  } catch {
    // Une erreur de lecture du corps ne doit pas masquer le statut HTTP.
  }
  return undefined;
};

const problemMessage = (problem: ProblemDetails | undefined, status: number): string => {
  if (problem?.errors) {
    const messages = Object.values(problem.errors).flat();
    const first = messages.find((message) => typeof message === "string" && message.length > 0);
    if (first) return first;
  }
  if (problem?.detail && problem.detail.trim().length > 0) return problem.detail;
  if (problem?.title && problem.title.trim().length > 0) return problem.title;
  return `La requête a échoué (statut ${status}).`;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = false, signal } = options;
  const headers: Record<string, string> = { Accept: "application/json" };

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal,
    });
  } catch {
    throw new ApiError(
      0,
      `Impossible de joindre l'API sur ${API_URL}. Vérifiez que le serveur est démarré.`,
    );
  }

  if (!response.ok) {
    const problem = await readProblem(response);
    if (response.status === 401 && auth) {
      unauthorizedHandler?.();
    }
    throw new ApiError(response.status, problemMessage(problem, response.status), problem);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const text = await response.text();
  if (text.trim().length === 0) {
    return undefined as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new ApiError(response.status, "L'API a renvoyé une réponse illisible (JSON invalide).");
  }
}

export const toErrorMessage = (error: unknown): string => {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error && error.message.length > 0) return error.message;
  return "Une erreur inattendue est survenue.";
};

export interface MessagesQuery {
  status?: MessageFilter;
  page?: number;
  pageSize?: number;
}

export async function uploadFile(file: File): Promise<{ id: string; url: string; fileName: string; contentType: string; size: number }> {
  const token = getToken();
  const form = new FormData();
  form.append("file", file);
  const response = await fetch(`${API_URL}/api/admin/uploads`, {
    method: "POST",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  });
  if (!response.ok) {
    let message = `Erreur ${response.status}`;
    try {
      const data = await response.json();
      if (typeof data?.message === "string") message = data.message;
      else if (typeof data?.title === "string") message = data.title;
    } catch {
      // ignore
    }
    throw new ApiError(response.status, message);
  }
  return response.json();
}

export const api = {
  login(email: string, password: string): Promise<LoginResponse> {
    return request<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
  },

  getSettings(signal?: AbortSignal): Promise<SiteSettings> {
    return request<SiteSettings>("/api/settings", { signal });
  },

  updateSettings(input: SettingsInput): Promise<unknown> {
    return request<unknown>("/api/admin/settings", {
      method: "PUT",
      body: input,
      auth: true,
    });
  },

  getContent(lang: Lang, signal?: AbortSignal): Promise<ContentDocument> {
    return request<ContentDocument>(`/api/admin/content/${lang}`, { auth: true, signal });
  },

  updateContent(lang: Lang, content: SiteContent): Promise<unknown> {
    return request<unknown>(`/api/admin/content/${lang}`, {
      method: "PUT",
      body: content,
      auth: true,
    });
  },

  getMessages(query: MessagesQuery = {}, signal?: AbortSignal): Promise<MessagesPage> {
    const params = new URLSearchParams();
    if (query.status && query.status !== "all") {
      params.set("status", query.status);
    }
    params.set("page", String(query.page ?? 1));
    params.set("pageSize", String(query.pageSize ?? 20));
    return request<MessagesPage>(`/api/admin/messages?${params.toString()}`, {
      auth: true,
      signal,
    });
  },

  updateMessageStatus(id: string | number, status: MessageStatus): Promise<unknown> {
    return request<unknown>(`/api/admin/messages/${encodeURIComponent(String(id))}`, {
      method: "PATCH",
      body: { status },
      auth: true,
    });
  },

  deleteMessage(id: string | number): Promise<unknown> {
    return request<unknown>(`/api/admin/messages/${encodeURIComponent(String(id))}`, {
      method: "DELETE",
      auth: true,
    });
  },
};
