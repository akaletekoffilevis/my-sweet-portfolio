import {
  Check,
  Copy,
  LogOut,
  Palette,
  RefreshCw,
  Save,
  Server,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardHeader,
  PageHeader,
  SelectField,
  Skeleton,
  TextField,
} from "../components/ui";
import { useAuth } from "../context/AuthContext";
import { api, toErrorMessage } from "../lib/api";
import { API_URL } from "../lib/config";
import { designLabel } from "../lib/designs";
import { formatDateTime } from "../lib/format";
import type { Lang, SiteSettings } from "../types";

export function SettingsPage() {
  const { user, session, logout } = useAuth();
  const navigate = useNavigate();

  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [siteTitle, setSiteTitle] = useState("");
  const [defaultLang, setDefaultLang] = useState<Lang>("fr");
  const [titleError, setTitleError] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError(null);

    api
      .getSettings(controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        setSettings(response);
        setSiteTitle(response.siteTitle);
        setDefaultLang(response.defaultLang);
        setTitleError(null);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setLoadError(toErrorMessage(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const isDirty =
    settings !== null &&
    (siteTitle !== settings.siteTitle || defaultLang !== settings.defaultLang);

  const resetForm = () => {
    if (!settings) return;
    setSiteTitle(settings.siteTitle);
    setDefaultLang(settings.defaultLang);
    setTitleError(null);
    setSaveError(null);
    setSuccess(false);
  };

  const save = async () => {
    if (!settings || saving) return;
    const trimmedTitle = siteTitle.trim();
    if (!trimmedTitle) {
      setTitleError("Le titre du site est obligatoire.");
      return;
    }

    setSaving(true);
    setSaveError(null);
    setSuccess(false);
    setTitleError(null);

    try {
      await api.updateSettings({
        activeDesign: settings.activeDesign,
        defaultLang,
        siteTitle: trimmedTitle,
      });
      const fresh = await api.getSettings();
      setSettings(fresh);
      setSiteTitle(fresh.siteTitle);
      setDefaultLang(fresh.defaultLang);
      setSuccess(true);
    } catch (error) {
      setSaveError(toErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const copyApiUrl = async () => {
    try {
      await navigator.clipboard.writeText(API_URL);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("error");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Paramètres"
        description="Configurez les paramètres publics du site et consultez les informations de votre session."
      />

      {loadError && !loading && (
        <Alert tone="error" title="Impossible de charger les paramètres">
          <p>{loadError}</p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            icon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Réessayer
          </Button>
        </Alert>
      )}

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Skeleton className="h-96 rounded-xl" />
          <div className="space-y-6">
            <Skeleton className="h-40 rounded-xl" />
            <Skeleton className="h-48 rounded-xl" />
          </div>
        </div>
      ) : settings ? (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <Card>
            <CardHeader
              title="Paramètres généraux"
              description="Ces informations sont utilisées par le site public."
            />
            <div className="space-y-5 p-5">
              <TextField
                label="Titre du site"
                name="siteTitle"
                required
                maxLength={120}
                value={siteTitle}
                onChange={(event) => {
                  setSiteTitle(event.target.value);
                  setTitleError(null);
                  setSuccess(false);
                }}
                hint="Affiché dans l'onglet du navigateur et les résultats de recherche."
                error={titleError ?? undefined}
                disabled={saving}
              />

              <SelectField
                label="Langue par défaut"
                name="defaultLang"
                value={defaultLang}
                onChange={(event) => {
                  setDefaultLang(event.target.value === "en" ? "en" : "fr");
                  setSuccess(false);
                }}
                options={[
                  { value: "fr", label: "Français" },
                  { value: "en", label: "English" },
                ]}
                hint="Langue utilisée à l'ouverture du site public."
                disabled={saving}
              />

              {saveError && (
                <Alert tone="error" title="Enregistrement impossible">
                  {saveError}
                </Alert>
              )}

              {success && (
                <Alert tone="success" title="Paramètres enregistrés">
                  Les paramètres généraux ont été mis à jour.
                </Alert>
              )}

              <div className="flex flex-wrap items-center gap-2 border-t border-slate-200 pt-4">
                <Button
                  onClick={() => void save()}
                  loading={saving}
                  disabled={!isDirty}
                  icon={<Save className="h-4 w-4" aria-hidden="true" />}
                >
                  Enregistrer
                </Button>
                <Button
                  variant="secondary"
                  onClick={resetForm}
                  disabled={!isDirty || saving}
                >
                  Réinitialiser
                </Button>
                <p className="ml-auto text-xs text-slate-400">
                  Dernière mise à jour : {formatDateTime(settings.updatedAt)}
                </p>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <Card>
              <CardHeader
                title="Apparence"
                description="Design publié sur le site."
                action={
                  <Link
                    to="/apparence"
                    className="text-sm font-medium text-blue-700 hover:text-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    Modifier
                  </Link>
                }
              />
              <div className="flex items-center justify-between gap-3 p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600">
                    <Palette className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      {designLabel(settings.activeDesign)}
                    </p>
                    <p className="text-xs text-slate-500">Design actif</p>
                  </div>
                </div>
                <Badge tone="green">En ligne</Badge>
              </div>
            </Card>

            <Card>
              <CardHeader
                title="API"
                description="Point d'accès utilisé par cette interface."
                action={<Server className="h-4 w-4 text-slate-400" aria-hidden="true" />}
              />
              <div className="space-y-3 p-5">
                <code className="block overflow-x-auto rounded-lg bg-slate-900 px-3 py-2.5 font-mono text-xs text-slate-100">
                  {API_URL}
                </code>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs leading-5 text-slate-500">
                    Les requêtes authentifiées utilisent un jeton Bearer stocké
                    dans le navigateur.
                  </p>
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => void copyApiUrl()}
                    icon={
                      copyState === "copied" ? (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )
                    }
                  >
                    {copyState === "copied" ? "Copié" : "Copier"}
                  </Button>
                </div>
                {copyState === "error" && (
                  <p role="alert" className="text-xs font-medium text-red-600">
                    La copie dans le presse-papiers a échoué.
                  </p>
                )}
              </div>
            </Card>

            <Card>
              <CardHeader
                title="Session"
                description="Votre connexion actuelle."
                action={<Badge tone="green">Active</Badge>}
              />
              <dl className="space-y-3 p-5 text-sm">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Administrateur
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900">
                    {user?.displayName ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Adresse e-mail
                  </dt>
                  <dd className="mt-0.5 break-words text-slate-700">
                    {user?.email ?? "—"}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Expiration du jeton
                  </dt>
                  <dd className="mt-0.5 text-slate-700">
                    {formatDateTime(session?.expiresAt)}
                  </dd>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  Jeton d'authentification actif
                </div>
              </dl>
              <div className="border-t border-slate-200 p-5">
                <Button
                  variant="secondary"
                  icon={<LogOut className="h-4 w-4" aria-hidden="true" />}
                  onClick={handleLogout}
                >
                  Se déconnecter
                </Button>
              </div>
            </Card>
          </div>
        </div>
      ) : null}
    </div>
  );
}
