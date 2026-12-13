import {
  ArrowRight,
  Award,
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  Mail,
  Palette,
  RefreshCw,
  Settings,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { DesignPreview } from "../components/DesignPreview";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardHeader,
  EmptyState,
  PageHeader,
  Skeleton,
  StatusBadge,
  buttonClass,
} from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { api, toErrorMessage } from "../lib/api";
import { PUBLIC_SITE_DESIGN_URL } from "../lib/config";
import { normalizeContent } from "../lib/content";
import { designLabel, getDesign } from "../lib/designs";
import { formatRelativeDate } from "../lib/format";
import {
  messageDate,
  messageSender,
  messageSubject,
  normalizeMessageStatus,
} from "../lib/messages";
import type { ContactMessage, SiteContent, SiteSettings } from "../types";

interface DashboardData {
  settings: SiteSettings;
  content: SiteContent;
  unread: number;
  recent: ContactMessage[];
}

interface StatDefinition {
  label: string;
  value: number;
  hint: string;
  to: string;
  icon: LucideIcon;
  accent?: boolean;
}

interface QuickAction {
  to: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const countItems = (value: unknown): number =>
  Array.isArray(value) ? value.length : 0;

function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Chargement du tableau de bord">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <Card key={index} className="p-5">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="mt-4 h-8 w-12" />
            <Skeleton className="mt-2 h-3 w-20" />
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Skeleton className="h-80 rounded-xl" />
        <Skeleton className="h-80 rounded-xl lg:col-span-2" />
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const load = async () => {
      const settings = await api.getSettings(controller.signal);
      const [contentDocument, unreadPage, recentPage] = await Promise.all([
        api.getContent(settings.defaultLang, controller.signal),
        api.getMessages({ status: "new", page: 1, pageSize: 1 }, controller.signal),
        api.getMessages({ page: 1, pageSize: 5 }, controller.signal),
      ]);

      if (controller.signal.aborted) return;

      setData({
        settings,
        content: normalizeContent(contentDocument),
        unread: unreadPage.total,
        recent: recentPage.items,
      });
    };

    load()
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setError(toErrorMessage(err));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const firstName = user?.displayName?.split(" ")[0] ?? "Administrateur";

  const stats: StatDefinition[] = data
    ? [
        {
          label: "Projets",
          value: countItems(data.content.projects),
          hint: "Présents dans le portfolio",
          to: "/contenu?tab=projects",
          icon: FolderKanban,
        },
        {
          label: "Compétences",
          value: countItems(data.content.skills),
          hint: "Répertoriées",
          to: "/contenu?tab=skills",
          icon: Wrench,
        },
        {
          label: "Certifications",
          value: countItems(data.content.certifications),
          hint: "Mises en avant",
          to: "/contenu?tab=certifications",
          icon: Award,
        },
        {
          label: "Services",
          value: countItems(data.content.services),
          hint: "Proposés aux visiteurs",
          to: "/contenu?tab=services",
          icon: Briefcase,
        },
        {
          label: "Messages non lus",
          value: data.unread,
          hint: data.unread > 0 ? "En attente de lecture" : "Tout est à jour",
          to: "/messages?status=new",
          icon: Mail,
          accent: data.unread > 0,
        },
      ]
    : [];

  const quickActions: QuickAction[] = [
    {
      to: "/contenu",
      title: "Modifier le contenu",
      description: "Profil, projets, compétences et textes",
      icon: FileText,
    },
    {
      to: "/messages?status=new",
      title: "Traiter les messages",
      description:
        data && data.unread > 0
          ? `${data.unread} message${data.unread > 1 ? "s" : ""} non lu${data.unread > 1 ? "s" : ""}`
          : "Boîte de réception",
      icon: Inbox,
    },
    {
      to: "/apparence",
      title: "Changer l'apparence",
      description: "Design éditorial ou playful",
      icon: Palette,
    },
    {
      to: "/parametres",
      title: "Paramètres du site",
      description: "Langue, titre et session",
      icon: Settings,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tableau de bord"
        description={`Bonjour ${firstName}, voici l'état de votre portfolio.`}
        actions={
          <Button
            variant="secondary"
            icon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
            onClick={() => setReloadKey((key) => key + 1)}
            loading={loading && data !== null}
          >
            Actualiser
          </Button>
        }
      />

      {error && (
        <Alert tone="error" title="Impossible de charger le tableau de bord">
          <p>{error}</p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Réessayer
          </Button>
        </Alert>
      )}

      {loading && !data ? (
        <DashboardSkeleton />
      ) : data ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <Link
                  key={stat.label}
                  to={stat.to}
                  className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:border-slate-300 hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm text-slate-500">{stat.label}</p>
                    <Icon
                      className={
                        stat.accent ? "h-4 w-4 text-blue-600" : "h-4 w-4 text-slate-400"
                      }
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight text-slate-900">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{stat.hint}</p>
                </Link>
              );
            })}
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="flex flex-col">
              <CardHeader
                title="Apparence"
                action={<Badge tone="blue">Design actif</Badge>}
              />
              <div className="flex flex-1 flex-col gap-4 p-5">
                <DesignPreview design={data.settings.activeDesign} />
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {designLabel(data.settings.activeDesign)}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {getDesign(data.settings.activeDesign).description}
                  </p>
                </div>
                <div className="mt-auto flex flex-wrap gap-2">
                  <Link to="/apparence" className={buttonClass("primary", "sm")}>
                    Configurer
                  </Link>
                  <a
                    href={PUBLIC_SITE_DESIGN_URL(data.settings.activeDesign)}
                    target="_blank"
                    rel="noreferrer"
                    className={buttonClass("secondary", "sm")}
                  >
                    Prévisualiser
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Card>

            <Card className="lg:col-span-2">
              <CardHeader
                title="Accès rapides"
                description="Les actions les plus courantes de l'administration."
              />
              <div className="grid gap-2 p-3 sm:grid-cols-2">
                {quickActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Link
                      key={action.to}
                      to={action.to}
                      className="group flex items-start gap-3 rounded-lg border border-transparent p-3 transition-colors hover:border-slate-200 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 transition-colors group-hover:bg-white group-hover:text-slate-900">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-slate-900">
                            {action.title}
                          </span>
                          <ArrowRight
                            className="h-4 w-4 shrink-0 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-500"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="mt-0.5 block text-xs text-slate-500">
                          {action.description}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </Card>
          </div>

          <Card className="overflow-hidden">
            <CardHeader
              title="Messages récents"
              description="Les cinq derniers messages reçus via le formulaire de contact."
              action={
                <Link
                  to="/messages"
                  className="text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  Tous les messages
                </Link>
              }
            />
            {data.recent.length === 0 ? (
              <EmptyState
                icon={<Inbox className="h-5 w-5" aria-hidden="true" />}
                title="Aucun message pour le moment"
                description="Les messages envoyés depuis le site public apparaîtront ici."
              />
            ) : (
              <ul className="divide-y divide-slate-100">
                {data.recent.map((message) => (
                  <li
                    key={message.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900">
                        {messageSender(message)}
                      </p>
                      <p className="truncate text-sm text-slate-500">
                        {messageSubject(message)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <time className="text-xs text-slate-400">
                        {formatRelativeDate(messageDate(message))}
                      </time>
                      <StatusBadge status={normalizeMessageStatus(message.status)} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      ) : null}
    </div>
  );
}
