import { Check, ExternalLink, Palette, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Alert,
  Badge,
  Button,
  Card,
  PageHeader,
  Skeleton,
  buttonClass,
} from "../components/ui";
import { api, toErrorMessage } from "../lib/api";
import { PUBLIC_SITE_DESIGN_URL } from "../lib/config";
import { DESIGNS, designLabel, getDesign } from "../lib/designs";
import type { DesignId, SiteSettings } from "../types";

export function AppearancePage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [selected, setSelected] = useState<DesignId>("editorial");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError(null);

    api
      .getSettings(controller.signal)
      .then((response) => {
        if (controller.signal.aborted) return;
        setSettings(response);
        setSelected(response.activeDesign);
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setLoadError(toErrorMessage(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const apply = async () => {
    if (!settings || saving) return;
    setSaving(true);
    setSaveError(null);
    setSuccess(false);

    try {
      await api.updateSettings({
        activeDesign: selected,
        defaultLang: settings.defaultLang,
        siteTitle: settings.siteTitle,
      });
      const fresh = await api.getSettings();
      setSettings(fresh);
      setSelected(fresh.activeDesign);
      setSuccess(true);
    } catch (error) {
      setSaveError(toErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Apparence"
        description="Choisissez le design appliqué au site public. L'aperçu s'ouvre avec le design sélectionné."
        actions={
          <a
            href={PUBLIC_SITE_DESIGN_URL(selected)}
            target="_blank"
            rel="noreferrer"
            className={buttonClass("secondary")}
          >
            Prévisualiser le site
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      {loadError && !loading && (
        <Alert tone="error" title="Impossible de charger les paramètres d'apparence">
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

      {saveError && (
        <Alert tone="error" title="Impossible d'appliquer le design">
          {saveError}
        </Alert>
      )}

      {success && (
        <Alert tone="success" title="Design appliqué">
          Le site public utilise désormais {designLabel(selected)}.
        </Alert>
      )}

      {loading || !settings ? (
        loading ? (
          <div className="grid gap-5 lg:grid-cols-2">
            <Skeleton className="h-[420px] rounded-xl" />
            <Skeleton className="h-[420px] rounded-xl" />
          </div>
        ) : null
      ) : (
        <>
          <Card className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-slate-600">
                <Palette className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Design actif : {designLabel(settings.activeDesign)}
                </p>
                <p className="text-xs text-slate-500">
                  Ce choix s'applique immédiatement à l'ensemble du site public.
                </p>
              </div>
            </div>
            <Badge tone="green">En ligne</Badge>
          </Card>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void apply();
            }}
          >
            <fieldset>
              <legend className="sr-only">Design du site public</legend>
              <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Design actif à appliquer
                  </span>
                  <select
                    value={selected}
                    onChange={(event) => {
                      setSelected(event.target.value as DesignId);
                      setSuccess(false);
                      setSaveError(null);
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  >
                    {DESIGNS.map((design) => (
                      <option key={design.id} value={design.id}>
                        {design.letter} — {design.name} · {design.tagline}
                      </option>
                    ))}
                  </select>
                </label>
                {settings.activeDesign === selected ? (
                  <Badge tone="green" className="justify-self-start sm:justify-self-end">
                    Actif
                  </Badge>
                ) : null}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {getDesign(selected).description}
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {getDesign(selected).traits.map((trait) => (
                  <li
                    key={trait}
                    className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600"
                  >
                    {trait}
                  </li>
                ))}
              </ul>
            </fieldset>

            <Card className="mt-5 flex flex-wrap items-center justify-between gap-4 px-4 py-4">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  Appliquer la sélection
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Les visiteurs verront le design « {designLabel(selected)} ».
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={PUBLIC_SITE_DESIGN_URL(selected)}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonClass("secondary")}
                >
                  Prévisualiser
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <Button
                  type="submit"
                  loading={saving}
                  disabled={selected === settings.activeDesign}
                  icon={<Check className="h-4 w-4" aria-hidden="true" />}
                >
                  Appliquer le design
                </Button>
              </div>
            </Card>
          </form>
        </>
      )}
    </div>
  );
}
