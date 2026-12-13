const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const dateTimeFormatter = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const parseDate = (value?: string | null): Date | null => {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export const formatDate = (value?: string | null): string => {
  const date = parseDate(value);
  return date ? dateFormatter.format(date) : "—";
};

export const formatDateTime = (value?: string | null): string => {
  const date = parseDate(value);
  return date ? dateTimeFormatter.format(date) : "—";
};

export const formatRelativeDate = (value?: string | null): string => {
  const date = parseDate(value);
  if (!date) return "—";

  const diffMs = Date.now() - date.getTime();
  if (diffMs < 0) return formatDate(value);
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "à l'instant";
  if (minutes < 60) return `il y a ${minutes} min`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `il y a ${days} j`;
  return formatDate(value);
};

export const initials = (value?: string | null): string => {
  if (!value) return "?";
  return value
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
};

export const formatLabel = (key: string): string => {
  const label = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return label.length === 0 ? key : label.charAt(0).toUpperCase() + label.slice(1);
};

export const truncate = (value: string, max: number): string =>
  value.length <= max ? value : `${value.slice(0, max - 1).trimEnd()}…`;
