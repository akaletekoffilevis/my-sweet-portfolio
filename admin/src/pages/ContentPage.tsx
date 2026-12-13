import clsx from "clsx";
import {
  Award,
  Braces,
  Briefcase,
  FolderKanban,
  HeartHandshake,
  History,
  RefreshCw,
  Save,
  Type,
  UserRound,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { ConfirmDialog } from "../components/ConfirmDialog";
import { JsonEditor } from "../components/JsonEditor";
import { ProfileForm } from "../components/ProfileForm";
import { CollectionEditor } from "../components/CollectionEditor";
import { SkillForm } from "../components/forms/SkillForm";
import { ProjectForm } from "../components/forms/ProjectForm";
import {
  ServiceForm,
  CertificationForm,
  TimelineForm,
  MethodForm,
  SoftSkillForm,
} from "../components/forms/SectionForms";
import {
  Alert,
  Badge,
  Button,
  Card,
  CardHeader,
  PageHeader,
  Skeleton,
} from "../components/ui";
import { api, toErrorMessage } from "../lib/api";
import {
  SECTION_DEFINITIONS,
  buildRawDraft,
  buildSectionDrafts,
  contentPayload,
  describeSectionSize,
  isRecord,
  normalizeContent,
  serializeSection,
} from "../lib/content";
import { formatDateTime } from "../lib/format";
import type {
  ContentDocument,
  ContentSectionKey,
  Lang,
  SiteContent,
} from "../types";

type TabKey = "profile" | ContentSectionKey | "raw";
type EditorKey = ContentSectionKey | "raw";

interface TabDefinition {
  key: TabKey;
  label: string;
  icon: LucideIcon;
}

const TABS: TabDefinition[] = [
  { key: "profile", label: "Profil", icon: UserRound },
  { key: "skills", label: "CompÃ©tences", icon: Wrench },
  { key: "projects", label: "Projets", icon: FolderKanban },
  { key: "services", label: "Services", icon: Briefcase },
  { key: "certifications", label: "Certifications", icon: Award },
  { key: "timeline", label: "Parcours", icon: History },
  { key: "method", label: "MÃ©thode", icon: Workflow },
  { key: "softSkills", label: "Soft skills", icon: HeartHandshake },
  { key: "ui", label: "Textes UI", icon: Type },
  { key: "raw", label: "JSON brut", icon: Braces },
];

type PendingAction = { type: "lang"; lang: Lang } | { type: "reload" };

const createEmptyDrafts = (): Record<EditorKey, string> => {
  const drafts = { raw: "" } as Record<EditorKey, string>;
  for (const section of SECTION_DEFINITIONS) {
    drafts[section.key] = "";
  }
  return drafts;
};

const createDrafts = (content: SiteContent): Record<EditorKey, string> => ({
  ...buildSectionDrafts(content),
  raw: buildRawDraft(content),
});

function ContentSkeleton() {
  return (
    <Card className="p-6" aria-busy="true" aria-label="Chargement du contenu">
      <div className="space-y-5">
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-4 w-2/3" />
        <div className="grid gap-4 sm:grid-cols-2">
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
        <Skeleton className="h-28 w-full" />
      </div>
    </Card>
  );
}

export function ContentPage() {
  const [searchParams] = useSearchParams();

  const [lang, setLang] = useState<Lang>(() =>
    searchParams.get("lang") === "en" ? "en" : "fr",
  );
  const [activeTab, setActiveTab] = useState<TabKey>(() => {
    const requested = searchParams.get("tab");
    return TABS.find((tab) => tab.key === requested)?.key ?? "profile";
  });

  const [content, setContent] = useState<SiteContent | null>(null);
  const [savedContent, setSavedContent] = useState<SiteContent | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [drafts, setDrafts] = useState<Record<EditorKey, string>>(createEmptyDrafts);
  const [draftErrors, setDraftErrors] = useState<Record<string, string | null>>({});

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">(
    "idle",
  );
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);

  const tabRefs = useRef(new Map<TabKey, HTMLButtonElement>());

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError(null);
    setSaveState("idle");
    setSaveError(null);
    setSavedAt(null);
    setContent(null);
    setSavedContent(null);
    setUpdatedAt(null);
    setDrafts(createEmptyDrafts());
    setDraftErrors({});

    api
      .getContent(lang, controller.signal)
      .then((document) => {
        if (controller.signal.aborted) return;
        const normalized = normalizeContent(document);
        setContent(normalized);
        setSavedContent(contentPayload(document));
        setUpdatedAt(document.updatedAt);
        setDrafts(createDrafts(normalized));
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setLoadError(toErrorMessage(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [lang, reloadKey]);

  const currentJson = useMemo(
    () => (content ? JSON.stringify(contentPayload(content)) : ""),
    [content],
  );
  const savedJson = useMemo(
    () => (savedContent ? JSON.stringify(savedContent) : ""),
    [savedContent],
  );
  const isDirty = content !== null && savedContent !== null && currentJson !== savedJson;
  const hasDraftErrors = Object.values(draftErrors).some(
    (value) => typeof value === "string" && value.length > 0,
  );

  const activeDefinition = TABS.find((tab) => tab.key === activeTab) ?? TABS[0];
  const activeSection = SECTION_DEFINITIONS.find(
    (section) => section.key === activeTab,
  );

  const handleProfileChange = (field: string, value: string) => {
    if (!content) return;

    const socialFields = new Set(["email", "github", "linkedin", "whatsapp"]);
    const socials = isRecord(content.profile.socials) ? content.profile.socials : null;
    const nextProfile =
      socials && socialFields.has(field)
        ? { ...content.profile, socials: { ...socials, [field]: value } }
        : { ...content.profile, [field]: value };

    const next: SiteContent = { ...content, profile: nextProfile };
    setContent(next);
    setDrafts((previous) => ({ ...previous, raw: buildRawDraft(next) }));
    setSaveState("idle");
    setSaveError(null);
  };

  const handleSectionChange = (key: ContentSectionKey, value: string) => {
    if (!content) return;
    setSaveState("idle");
    setSaveError(null);
    setDrafts((previous) => ({ ...previous, [key]: value }));

    try {
      const parsed: unknown = JSON.parse(value);
      const section = SECTION_DEFINITIONS.find((item) => item.key === key);
      if (section?.kind === "array" && !Array.isArray(parsed)) {
        throw new Error("Un tableau JSON est attendu (par exemple [ â€¦ ]).");
      }
      if (section?.kind === "object" && !isRecord(parsed)) {
        throw new Error("Un objet JSON est attendu (par exemple { â€¦ }).");
      }

      const next: SiteContent = { ...content, [key]: parsed };
      setContent(next);
      setDrafts((previous) => ({
        ...previous,
        [key]: value,
        raw: buildRawDraft(next),
      }));
      setDraftErrors((previous) => ({ ...previous, [key]: null }));
    } catch (error) {
      setDraftErrors((previous) => ({
        ...previous,
        [key]: error instanceof Error ? error.message : "JSON invalide.",
      }));
    }
  };

  const handleRawChange = (value: string) => {
    setSaveState("idle");
    setSaveError(null);
    setDrafts((previous) => ({ ...previous, raw: value }));

    try {
      const parsed: unknown = JSON.parse(value);
      if (!isRecord(parsed)) {
        throw new Error("Un objet JSON est attendu (par exemple { â€¦ }).");
      }
      const normalized = normalizeContent(parsed as unknown as ContentDocument);
      setContent(normalized);
      setDrafts((previous) => ({
        ...previous,
        raw: value,
        ...buildSectionDrafts(normalized),
      }));
      setDraftErrors((previous) => ({ ...previous, raw: null }));
    } catch (error) {
      setDraftErrors((previous) => ({
        ...previous,
        raw: error instanceof Error ? error.message : "JSON invalide.",
      }));
    }
  };

  const handleResetSection = (key: ContentSectionKey) => {
    if (!content || !savedContent) return;
    const section = SECTION_DEFINITIONS.find((item) => item.key === key);
    const next: SiteContent = { ...content, [key]: savedContent[key] };
    setContent(next);
    setDrafts((previous) => ({
      ...previous,
      [key]: serializeSection(savedContent[key], section?.kind ?? "array"),
      raw: buildRawDraft(next),
    }));
    setDraftErrors((previous) => ({ ...previous, [key]: null }));
    setSaveState("idle");
    setSaveError(null);
  };

  const handleResetRaw = () => {
    if (!savedContent) return;
    setContent(savedContent);
    setDrafts(createDrafts(savedContent));
    setDraftErrors({});
    setSaveState("idle");
    setSaveError(null);
  };

  const handleSave = async () => {
    if (!content || saveState === "saving" || hasDraftErrors) return;

    setSaveState("saving");
    setSaveError(null);

    try {
      await api.updateContent(lang, contentPayload(content));

      let fresh: ContentDocument;
      try {
        fresh = await api.getContent(lang);
      } catch (error) {
        setSaveState("error");
        setSaveError(
          `Le contenu a Ã©tÃ© enregistrÃ©, mais sa relecture a Ã©chouÃ©. ${toErrorMessage(error)}`,
        );
        return;
      }

      const normalized = normalizeContent(fresh);
      setContent(normalized);
      setSavedContent(contentPayload(fresh));
      setUpdatedAt(fresh.updatedAt);
      setDrafts(createDrafts(normalized));
      setDraftErrors({});
      setSavedAt(new Date().toISOString());
      setSaveState("success");
    } catch (error) {
      setSaveState("error");
      setSaveError(toErrorMessage(error));
    }
  };

  const requestLang = (next: Lang) => {
    if (next === lang) return;
    if (isDirty) {
      setPendingAction({ type: "lang", lang: next });
      return;
    }
    setLang(next);
  };

  const requestReload = () => {
    if (isDirty) {
      setPendingAction({ type: "reload" });
      return;
    }
    setReloadKey((key) => key + 1);
  };

  const confirmPending = () => {
    const action = pendingAction;
    setPendingAction(null);
    if (!action) return;
    if (action.type === "lang") {
      setLang(action.lang);
    } else {
      setReloadKey((key) => key + 1);
    }
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const navigationKeys = [
      "ArrowDown",
      "ArrowRight",
      "ArrowUp",
      "ArrowLeft",
      "Home",
      "End",
    ];
    if (!navigationKeys.includes(event.key)) return;

    event.preventDefault();
    let nextIndex = index;
    if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = TABS.length - 1;
    } else if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % TABS.length;
    } else {
      nextIndex = (index - 1 + TABS.length) % TABS.length;
    }

    const nextTab = TABS[nextIndex];
    if (!nextTab) return;
    setActiveTab(nextTab.key);
    tabRefs.current.get(nextTab.key)?.focus();
  };

  const panelDescription =
    activeTab === "profile"
      ? "Informations d'identitÃ© et de contact affichÃ©es sur le site public."
      : activeTab === "raw"
        ? "Objet complet envoyÃ© Ã  l'API. Les champs lang et updatedAt sont gÃ©rÃ©s automatiquement."
        : (activeSection?.description ?? "");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contenu"
        description="GÃ©rez l'ensemble des sections du portfolio, en franÃ§ais et en anglais."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Langue du contenu"
              className="inline-flex rounded-lg border border-slate-300 bg-white p-0.5 shadow-sm"
            >
              {(
                [
                  { value: "fr", label: "FranÃ§ais" },
                  { value: "en", label: "English" },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => requestLang(option.value)}
                  disabled={loading}
                  aria-pressed={lang === option.value}
                  className={clsx(
                    "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-60",
                    lang === option.value
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <Button
              variant="secondary"
              icon={<RefreshCw className="h-4 w-4" aria-hidden="true" />}
              onClick={requestReload}
              disabled={loading}
            >
              Recharger
            </Button>
            <Button
              icon={<Save className="h-4 w-4" aria-hidden="true" />}
              onClick={handleSave}
              loading={saveState === "saving"}
              disabled={!isDirty || hasDraftErrors || loading}
            >
              Enregistrer
            </Button>
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500">
          <span>
            Langue :{" "}
            <strong className="font-medium text-slate-700">
              {lang === "fr" ? "FranÃ§ais" : "English"}
            </strong>
          </span>
          <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
            Â·
          </span>
          <span>
            DerniÃ¨re mise Ã  jour :{" "}
            <strong className="font-medium text-slate-700">
              {updatedAt ? formatDateTime(updatedAt) : "â€”"}
            </strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          {hasDraftErrors && <Badge tone="red">JSON Ã  corriger</Badge>}
          {isDirty ? (
            <Badge tone="amber">Modifications non enregistrÃ©es</Badge>
          ) : (
            <Badge tone="green">Ã€ jour</Badge>
          )}
        </div>
      </div>

      {saveState === "error" && saveError && (
        <Alert tone="error" title="Enregistrement impossible">
          {saveError}
        </Alert>
      )}

      {saveState === "success" && (
        <Alert tone="success" title="Contenu enregistrÃ©">
          Les modifications ont Ã©tÃ© enregistrÃ©es et le contenu a Ã©tÃ© rechargÃ©
          {savedAt ? ` (${formatDateTime(savedAt)})` : ""}.
        </Alert>
      )}

      {hasDraftErrors && (
        <Alert tone="warning" title="JSON invalide">
          Corrigez la section en erreur avant d'enregistrer. Les modifications
          invalides ne sont pas appliquÃ©es au contenu.
        </Alert>
      )}

      {loadError && !loading && (
        <Alert tone="error" title="Impossible de charger le contenu">
          <p>{loadError}</p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-3"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            RÃ©essayer
          </Button>
        </Alert>
      )}

      {loading ? (
        <ContentSkeleton />
      ) : content ? (
        <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          <nav
            role="tablist"
            aria-label="Sections du contenu"
            className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible"
          >
            {TABS.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  ref={(element) => {
                    if (element) tabRefs.current.set(tab.key, element);
                    else tabRefs.current.delete(tab.key);
                  }}
                  type="button"
                  role="tab"
                  id={`content-tab-${tab.key}`}
                  aria-selected={isActive}
                  aria-controls={`content-panel-${tab.key}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.key)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={clsx(
                    "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:w-full",
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  )}
                >
                  <Icon
                    className={clsx(
                      "h-4 w-4 shrink-0",
                      isActive ? "text-blue-300" : "text-slate-400",
                    )}
                    aria-hidden="true"
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <Card className="min-w-0 overflow-hidden">
            <div
              role="tabpanel"
              id={`content-panel-${activeTab}`}
              aria-labelledby={`content-tab-${activeTab}`}
              tabIndex={0}
              className="outline-none"
            >
              <CardHeader
                title={activeDefinition.label}
                description={panelDescription}
                action={
                  activeSection && content ? (
                    <Badge tone="neutral">
                      {describeSectionSize(content[activeSection.key])}
                    </Badge>
                  ) : activeTab === "raw" ? (
                    <Badge tone="neutral">Tout le contenu</Badge>
                  ) : undefined
                }
              />

              {activeTab === "profile" && (
                <ProfileForm
                  profile={content.profile}
                  onChange={handleProfileChange}
                  disabled={saveState === "saving"}
                />
              )}

              {activeTab === "raw" && (
                <div className="space-y-3 p-5">
                  <JsonEditor
                    id="content-editor-raw"
                    label="JSON brut"
                    value={drafts.raw}
                    onChange={handleRawChange}
                    error={draftErrors.raw ?? null}
                    description="Astuce : les sections Â« TÃ©moignages Â» et Â« Articles Â» sont Ã©galement modifiables ici."
                    onReset={handleResetRaw}
                  />
                  <p className="text-xs text-slate-400">
                    L'objet doit contenir les sections du portfolio. Les champs
                    manquants seront initialisÃ©s avec des valeurs vides.
                  </p>
                </div>
              )}

               {activeSection && activeSection.key !== "ui" && content && (
                 <div className="p-5">
                   {activeSection.key === "skills" && (
                     <CollectionEditor title="CompÃ©tences" description="Ajoutez, modifiez ou supprimez des compÃ©tences." items={(content.skills as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("skills", JSON.stringify(items, null, 2))} createEmpty={() => ({ name: "", category: "languages", level: 50, experienceYears: 1, icon: "", description: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.name ?? "")}</p><p className="text-xs text-slate-500">{String(item.category ?? "")} Â· niveau {String(item.level ?? "")}</p></div>)} renderForm={(item, setItem) => <SkillForm item={item} onChange={setItem} />} addLabel="Ajouter une compÃ©tence" disabled={saveState === "saving"} />
                    )}
                   {activeSection.key === "projects" && (
                     <CollectionEditor title="Projets" description="Ajoutez, modifiez ou supprimez des projets." items={(content.projects as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("projects", JSON.stringify(items, null, 2))} createEmpty={() => ({ id: "", category: "web", title: "", period: "", description: "", techStack: [], githubUrl: "", demoUrl: "", liveUrl: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.category ?? "")} Â· {String(item.period ?? "")}</p></div>)} renderForm={(item, setItem) => <ProjectForm item={item} onChange={setItem} />} addLabel="Ajouter un projet" disabled={saveState === "saving"} />
                    )}
                   {activeSection.key === "services" && (
                     <CollectionEditor title="Services" description="Ajoutez, modifiez ou supprimez des services." items={(content.services as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("services", JSON.stringify(items, null, 2))} createEmpty={() => ({ title: "", icon: "", desc: "", tech: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.tech ?? "")}</p></div>)} renderForm={(item, setItem) => <ServiceForm item={item} onChange={setItem} />} addLabel="Ajouter un service" disabled={saveState === "saving"} />
                    )}
                   {activeSection.key === "certifications" && (
                     <CollectionEditor title="Certifications" description="Ajoutez, modifiez ou supprimez des certifications." items={(content.certifications as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("certifications", JSON.stringify(items, null, 2))} createEmpty={() => ({ id: "", issuer: "", title: "", date: "", kind: "image", file: "", url: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.issuer ?? "")} Â· {String(item.date ?? "")}</p></div>)} renderForm={(item, setItem) => <CertificationForm item={item} onChange={setItem} />} addLabel="Ajouter une certification" disabled={saveState === "saving"} />
                    )}
                   {activeSection.key === "timeline" && (
                     <CollectionEditor title="Parcours" description="Ajoutez, modifiez ou supprimez des Ã©tapes." items={(content.timeline as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("timeline", JSON.stringify(items, null, 2))} createEmpty={() => ({ period: "", title: "", desc: "", tags: [], current: false })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.period ?? "")}</p></div>)} renderForm={(item, setItem) => <TimelineForm item={item} onChange={setItem} />} addLabel="Ajouter une Ã©tape" disabled={saveState === "saving"} />
                    )}
                   {activeSection.key === "method" && (
                     <CollectionEditor title="MÃ©thode" description="Ajoutez, modifiez ou supprimez des Ã©tapes." items={(content.method as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("method", JSON.stringify(items, null, 2))} createEmpty={() => ({ step: "", title: "", desc: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.step ?? "")}</p></div>)} renderForm={(item, setItem) => <MethodForm item={item} onChange={setItem} />} addLabel="Ajouter une Ã©tape" disabled={saveState === "saving"} />
                    )}
                   {activeSection.key === "softSkills" && (
                     <CollectionEditor title="Soft skills" description="Ajoutez, modifiez ou supprimez des soft skills." items={(content.softSkills as unknown as Record<string, unknown>[]) ?? []} onChange={(items) => handleSectionChange("softSkills", JSON.stringify(items, null, 2))} createEmpty={() => ({ icon: "", title: "", desc: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.icon ?? "")}</p></div>)} renderForm={(item, setItem) => <SoftSkillForm item={item} onChange={setItem} />} addLabel="Ajouter un soft skill" disabled={saveState === "saving"} />
                    )}
                 </div>
               )} 
               {activeSection && activeSection.key === "ui" && (
                 <div className="space-y-3 p-5">
                   <JsonEditor id={`content-editor-${activeSection.key}`} label={activeDefinition.label} value={drafts[activeSection.key]} onChange={(value) => handleSectionChange(activeSection.key, value)} error={draftErrors[activeSection.key] ?? null} onReset={() => handleResetSection(activeSection.key)} />
                   <p className="text-xs text-slate-400">Les textes d'interface restent Ã©ditables en JSON (structure imbriquÃ©e). La sauvegarde envoie l'intÃ©gralitÃ© du contenu de la langue sÃ©lectionnÃ©e.</p>
                 </div>
               )} 
            </div>
          </Card>
        </div>
      ) : null}

      <ConfirmDialog
        open={pendingAction !== null}
        title="Abandonner les modifications ?"
        description="Des modifications non enregistrÃ©es seront perdues si vous continuez. Cette action ne peut pas Ãªtre annulÃ©e."
        confirmLabel="Abandonner"
        tone="danger"
        onConfirm={confirmPending}
        onClose={() => setPendingAction(null)}
      />
    </div>
  );
}
