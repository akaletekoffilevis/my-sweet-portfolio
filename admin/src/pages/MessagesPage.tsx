import clsx from "clsx";
import {
  Archive,
  ArchiveRestore,
  ChevronLeft,
  ChevronRight,
  Eye,
  Inbox,
  MailOpen,
  RefreshCw,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { Modal } from "../components/Modal";
import {
  Alert,
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  Skeleton,
  StatusBadge,
  controlClass,
  statusLabel,
} from "../components/ui";
import { api, toErrorMessage } from "../lib/api";
import { formatDate, formatDateTime, truncate } from "../lib/format";
import {
  messageBody,
  messageDate,
  messageEmail,
  messageExtraFields,
  messageSender,
  messageSubject,
  normalizeMessageStatus,
} from "../lib/messages";
import type {
  ContactMessage,
  MessageFilter,
  MessagesPage as MessagesPageData,
  MessageStatus,
} from "../types";

const FILTERS: { value: MessageFilter; label: string }[] = [
  { value: "all", label: "Tous" },
  { value: "new", label: "Nouveaux" },
  { value: "read", label: "Lus" },
  { value: "archived", label: "Archivés" },
];

const PAGE_SIZES = [10, 20, 50];

const readFilter = (value: string | null): MessageFilter => {
  if (value === "new" || value === "read" || value === "archived") return value;
  return "all";
};

const sameId = (a: string | number, b: string | number): boolean =>
  String(a) === String(b);

function TableSkeleton() {
  return (
    <div className="divide-y divide-slate-100" aria-busy="true" aria-label="Chargement des messages">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="flex items-center gap-4 px-5 py-4">
          <div className="min-w-0 flex-1 space-y-2">
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-3 w-64 max-w-full" />
          </div>
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      ))}
    </div>
  );
}

export function MessagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filter, setFilter] = useState<MessageFilter>(() =>
    readFilter(searchParams.get("status")),
  );
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [data, setData] = useState<MessagesPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [selected, setSelected] = useState<ContactMessage | null>(null);
  const [actionId, setActionId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<ContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    api
      .getMessages({ status: filter, page, pageSize }, controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        setData(response);

        const lastPage = Math.max(1, Math.ceil(response.total / response.pageSize));
        if (response.items.length === 0 && response.total > 0 && page > lastPage) {
          setPage(lastPage);
        }
      })
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(toErrorMessage(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [filter, page, pageSize, refreshKey]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4000);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const changeFilter = (next: MessageFilter) => {
    setFilter(next);
    setPage(1);
    setActionError(null);
    const params = new URLSearchParams();
    if (next !== "all") params.set("status", next);
    setSearchParams(params, { replace: true });
  };

  const refresh = () => setRefreshKey((key) => key + 1);

  const changeStatus = async (message: ContactMessage, status: MessageStatus) => {
    const id = String(message.id);
    setActionId(id);
    setActionError(null);
    setNotice(null);

    try {
      await api.updateMessageStatus(message.id, status);
      setSelected((current) =>
        current && sameId(current.id, message.id) ? { ...current, status } : current,
      );
      setNotice(
        status === "read"
          ? "Message marqué comme lu."
          : status === "archived"
            ? "Message archivé."
            : "Message marqué comme non lu.",
      );
      refresh();
    } catch (err) {
      setActionError(toErrorMessage(err));
    } finally {
      setActionId(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setActionError(null);

    try {
      await api.deleteMessage(deleteTarget.id);
      if (selected && sameId(selected.id, deleteTarget.id)) setSelected(null);
      setDeleteTarget(null);
      setNotice("Message supprimé.");
      const nextPage = data && data.items.length === 1 && page > 1 ? page - 1 : page;
      if (nextPage !== page) setPage(nextPage);
      else refresh();
    } catch (err) {
      setDeleteTarget(null);
      setActionError(toErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const pageCount = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const hasActionsError = actionError !== null;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Messages"
        description="Consultez et traitez les messages envoyés depuis le formulaire de contact du site."
        actions={
          <Button
            variant="secondary"
            icon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
            onClick={refresh}
            loading={loading && data !== null}
          >
            Actualiser
          </Button>
        }
      />

      {error && (
        <Alert tone="error" title="Impossible de charger les messages">
          <p>{error}</p>
          <Button variant="secondary" size="sm" className="mt-3" onClick={refresh}>
            Réessayer
          </Button>
        </Alert>
      )}

      {notice && !hasActionsError && (
        <Alert tone="success">{notice}</Alert>
      )}

      {hasActionsError && !selected && (
        <Alert tone="error" title="Action impossible">
          {actionError}
        </Alert>
      )}

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label="Filtrer les messages par statut"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1"
          >
            {FILTERS.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => changeFilter(item.value)}
                aria-pressed={filter === item.value}
                className={clsx(
                  "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
                  filter === item.value
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-500 hover:text-slate-800",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="messages-page-size" className="text-xs text-slate-500">
              Par page
            </label>
            <select
              id="messages-page-size"
              value={pageSize}
              onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPage(1);
              }}
              className={controlClass(false, "w-auto py-1.5 text-xs")}
            >
              {PAGE_SIZES.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && !data ? (
          <TableSkeleton />
        ) : data && data.items.length === 0 ? (
          <EmptyState
            icon={<Inbox className="h-5 w-5" aria-hidden="true" />}
            title={
              filter === "all"
                ? "Aucun message pour le moment"
                : filter === "new"
                  ? "Aucun nouveau message"
                  : filter === "read"
                    ? "Aucun message lu"
                    : "Aucun message archivé"
            }
            description={
              filter === "all"
                ? "Les messages envoyés depuis le formulaire de contact du site public apparaîtront ici."
                : "Aucun message ne correspond à ce filtre pour l'instant."
            }
            action={
              filter !== "all" ? (
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => changeFilter("all")}
                >
                  Voir tous les messages
                </Button>
              ) : undefined
            }
          />
        ) : data ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                  <tr>
                    <th scope="col" className="px-5 py-3">
                      Expéditeur
                    </th>
                    <th scope="col" className="px-5 py-3">
                      Sujet
                    </th>
                    <th scope="col" className="px-5 py-3">
                      Statut
                    </th>
                    <th scope="col" className="px-5 py-3">
                      Reçu le
                    </th>
                    <th scope="col" className="px-5 py-3 text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.items.map((message) => {
                    const status = normalizeMessageStatus(message.status);
                    const sender = messageSender(message);
                    const subject = messageSubject(message);
                    const body = messageBody(message);
                    const busy = actionId === String(message.id);
                    const email = messageEmail(message);

                    return (
                      <tr key={message.id} className="transition-colors hover:bg-slate-50/70">
                        <td className="max-w-[220px] px-5 py-4 align-top">
                          <p className="truncate font-medium text-slate-900">{sender}</p>
                          {email && (
                            <p className="mt-0.5 truncate text-xs text-slate-500">
                              {email}
                            </p>
                          )}
                        </td>
                        <td className="max-w-[360px] px-5 py-4 align-top">
                          <button
                            type="button"
                            onClick={() => {
                              setSelected(message);
                              setActionError(null);
                            }}
                            className="block max-w-full truncate text-left font-medium text-slate-900 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            {subject}
                          </button>
                          {body && (
                            <p className="mt-0.5 truncate text-xs text-slate-500">
                              {truncate(body.replace(/\s+/g, " "), 90)}
                            </p>
                          )}
                        </td>
                        <td className="px-5 py-4 align-top">
                          <StatusBadge status={status} />
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-xs text-slate-500">
                          <time dateTime={messageDate(message) ?? undefined}>
                            {formatDate(messageDate(message))}
                          </time>
                        </td>
                        <td className="px-5 py-4 align-top">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="px-2"
                              onClick={() => {
                                setSelected(message);
                                setActionError(null);
                              }}
                              aria-label={`Voir le message de ${sender}`}
                              icon={<Eye className="h-4 w-4" aria-hidden="true" />}
                            />
                            {status === "new" && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="px-2"
                                loading={busy}
                                onClick={() => void changeStatus(message, "read")}
                                aria-label={`Marquer le message de ${sender} comme lu`}
                                icon={
                                  <MailOpen className="h-4 w-4" aria-hidden="true" />
                                }
                              />
                            )}
                            {status !== "archived" ? (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="px-2"
                                loading={busy}
                                onClick={() => void changeStatus(message, "archived")}
                                aria-label={`Archiver le message de ${sender}`}
                                icon={
                                  <Archive className="h-4 w-4" aria-hidden="true" />
                                }
                              />
                            ) : (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="px-2"
                                loading={busy}
                                onClick={() => void changeStatus(message, "read")}
                                aria-label={`Désarchiver le message de ${sender}`}
                                icon={
                                  <ArchiveRestore
                                    className="h-4 w-4"
                                    aria-hidden="true"
                                  />
                                }
                              />
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              className="px-2 text-red-600 hover:bg-red-50 hover:text-red-700"
                              onClick={() => setDeleteTarget(message)}
                              aria-label={`Supprimer le message de ${sender}`}
                              icon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-4 py-3">
              <p className="text-xs text-slate-500">
                Page {page} sur {pageCount} · {data.total} message
                {data.total > 1 ? "s" : ""}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  icon={<ChevronLeft className="h-4 w-4" aria-hidden="true" />}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1 || loading}
                >
                  Précédent
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
                  disabled={page >= pageCount || loading}
                >
                  Suivant
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </>
        ) : null}
      </Card>

      <Modal
        open={selected !== null}
        onClose={() => {
          setSelected(null);
          setActionError(null);
        }}
        title={selected ? messageSubject(selected) : "Message"}
        description={selected ? `De ${messageSender(selected)}` : undefined}
        size="lg"
        footer={
          selected ? (
            <>
              <Button
                variant="secondary"
                onClick={() => {
                  setSelected(null);
                  setActionError(null);
                }}
              >
                Fermer
              </Button>
              {normalizeMessageStatus(selected.status) === "new" && (
                <Button
                  variant="secondary"
                  icon={<MailOpen className="h-4 w-4" aria-hidden="true" />}
                  loading={actionId === String(selected.id)}
                  onClick={() => void changeStatus(selected, "read")}
                >
                  Marquer comme lu
                </Button>
              )}
              {normalizeMessageStatus(selected.status) === "archived" ? (
                <Button
                  variant="secondary"
                  icon={<ArchiveRestore className="h-4 w-4" aria-hidden="true" />}
                  loading={actionId === String(selected.id)}
                  onClick={() => void changeStatus(selected, "read")}
                >
                  Désarchiver
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  icon={<Archive className="h-4 w-4" aria-hidden="true" />}
                  loading={actionId === String(selected.id)}
                  onClick={() => void changeStatus(selected, "archived")}
                >
                  Archiver
                </Button>
              )}
              <Button
                variant="danger"
                icon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
                onClick={() => setDeleteTarget(selected)}
              >
                Supprimer
              </Button>
            </>
          ) : undefined
        }
      >
        {selected && (
          <div className="space-y-5">
            {actionError && <Alert tone="error">{actionError}</Alert>}

            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge status={normalizeMessageStatus(selected.status)} />
              <time
                className="text-xs text-slate-500"
                dateTime={messageDate(selected) ?? undefined}
              >
                Reçu le {formatDateTime(messageDate(selected))}
              </time>
              {messageEmail(selected) && (
                <a
                  href={`mailto:${messageEmail(selected)}`}
                  className="text-xs font-medium text-blue-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {messageEmail(selected)}
                </a>
              )}
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
                {messageBody(selected) || "Ce message ne contient pas de texte."}
              </p>
            </div>

            {messageExtraFields(selected).length > 0 && (
              <dl className="grid gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">
                {messageExtraFields(selected).map((field) => (
                  <div key={field.key}>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                      {field.label}
                    </dt>
                    <dd className="mt-0.5 break-words text-sm text-slate-700">
                      {field.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="flex flex-wrap gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
              <Badge tone={normalizeMessageStatus(selected.status) === "new" ? "blue" : "neutral"}>
                Statut : {statusLabel(normalizeMessageStatus(selected.status))}
              </Badge>
              <Badge tone="neutral">Identifiant : {String(selected.id)}</Badge>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={deleteTarget !== null}
        title="Supprimer ce message ?"
        description={
          deleteTarget
            ? `Le message « ${messageSubject(deleteTarget)} » de ${messageSender(deleteTarget)} sera définitivement supprimé.`
            : ""
        }
        confirmLabel="Supprimer"
        tone="danger"
        loading={deleting}
        onConfirm={() => void confirmDelete()}
        onClose={() => setDeleteTarget(null)}
      >
        <p className="mt-3 text-sm text-slate-500">
          Cette action est irréversible.
        </p>
      </ConfirmDialog>
    </div>
  );
}
