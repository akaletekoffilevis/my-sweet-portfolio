import type { ContactMessage, MessageStatus } from "../types";
import { formatLabel } from "./format";

const readString = (message: ContactMessage, keys: string[]): string | null => {
  for (const key of keys) {
    const value = message[key];
    if (typeof value === "string" && value.trim().length > 0) {
      return value;
    }
  }
  return null;
};

export const normalizeMessageStatus = (value: unknown): MessageStatus => {
  if (value === "read" || value === "archived") return value;
  return "new";
};

export const messageSender = (message: ContactMessage): string =>
  readString(message, ["name", "fullName", "senderName", "sender", "email"]) ?? "Expéditeur inconnu";

export const messageEmail = (message: ContactMessage): string | null =>
  readString(message, ["email", "senderEmail", "mail"]);

export const messageSubject = (message: ContactMessage): string =>
  readString(message, ["subject", "subjectLine", "topic", "title"]) ?? "Sans sujet";

export const messageBody = (message: ContactMessage): string =>
  readString(message, ["message", "content", "body", "description", "text"]) ?? "";

export const messageDate = (message: ContactMessage): string | null =>
  readString(message, ["createdAt", "created_at", "sentAt", "date", "receivedAt"]);

const HANDLED_KEYS = new Set([
  "id",
  "status",
  "name",
  "fullName",
  "senderName",
  "sender",
  "email",
  "senderEmail",
  "mail",
  "subject",
  "subjectLine",
  "topic",
  "title",
  "message",
  "content",
  "body",
  "description",
  "text",
  "createdAt",
  "created_at",
  "sentAt",
  "date",
  "receivedAt",
  "updatedAt",
]);

const displayValue = (value: unknown): string | null => {
  if (typeof value === "string") return value.trim().length > 0 ? value : null;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value) && value.length > 0) return JSON.stringify(value);
  return null;
};

export interface MessageField {
  key: string;
  label: string;
  value: string;
}

/** Champs additionnels éventuels (téléphone, société…), affichés dans le détail. */
export const messageExtraFields = (message: ContactMessage): MessageField[] =>
  Object.entries(message).flatMap(([key, value]) => {
    if (HANDLED_KEYS.has(key)) return [];
    const display = displayValue(value);
    return display ? [{ key, label: formatLabel(key), value: display }] : [];
  });
