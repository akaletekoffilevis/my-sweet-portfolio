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

export type TabKey = "profile" | ContentSectionKey | "raw";

interface TabDefinition {
  key: TabKey;
  label: string;
  icon: LucideIcon;
}

const TABS: TabDefinition[] = [
  { key: "profile", label: "Profil", icon: UserRound },
  { key: "skills", label: "Compétences", icon: Wrench },
  { key: "projects", label: "Projets", icon: FolderKanban },
  { key: "services", label: "Services", icon: Briefcase },
  { key: "certifications", label: "Certifications", icon: Award },
  { key: "timeline", label: "Parcours", icon: History },
  { key: "method", label: "Méthode", icon: Workflow },
  { key: "softSkills", label: "Soft skills", icon: HeartHandshake },
  { key: "ui", label: "Textes UI", icon: Type },
  { key: "raw", label: "JSON brut", icon: Braces },
];

interface DualContent {
  fr: SiteContent | null;
  en: SiteContent | null;
}

const createEmptyDrafts = (): Record<string, string> => {
  const drafts = { raw: "" } as Record<string, string>;
  for (const section of SECTION_DEFINITIONS) drafts[section.key] = "";
  return drafts;
};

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

export function ContentPage({ section }: { section?: TabKey } = {}) {
  const [activeTab, setActiveTab] = useState<TabKey>(() => section ?? "profile");
  useEffect(() => {
    if (section) setActiveTab(section);
  }, [section]);

  const [content, setContent] = useState<DualContent>({ fr: null, en: null });
  const [saved, setSaved] = useState<DualContent>({ fr: null, en: null });
  const [updatedAt, setUpdatedAt] = useState<{ fr: string | null; en: string | null }>({ fr: null, en: null });
  const [drafts, setDrafts] = useState<{ fr: Record<string, string>; en: Record<string, string> }>({
    fr: createEmptyDrafts(),
    en: createEmptyDrafts(),
  });
  const [draftErrors, setDraftErrors] = useState<{ fr: Record<string, string | null>; en: Record<string, string | null> }>({
    fr: {},
    en: {},
  });

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "success" | "error">("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const tabRefs = useRef(new Map<TabKey, HTMLButtonElement>());

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError(null);
    setSaveState("idle");
    setSaveError(null);
    setSavedAt(null);
    setContent({ fr: null, en: null });
    setSaved({ fr: null, en: null });
    setUpdatedAt({ fr: null, en: null });
    setDrafts({ fr: createEmptyDrafts(), en: createEmptyDrafts() });
    setDraftErrors({ fr: {}, en: {} });

    Promise.all([
      api.getContent("fr", controller.signal),
      api.getContent("en", controller.signal),
    ])
      .then(([frDoc, enDoc]) => {
        if (controller.signal.aborted) return;
        const frNorm = normalizeContent(frDoc);
        const enNorm = normalizeContent(enDoc);
        setContent({ fr: frNorm, en: enNorm });
        setSaved({ fr: contentPayload(frDoc), en: contentPayload(enDoc) });
        setUpdatedAt({ fr: frDoc.updatedAt, en: enDoc.updatedAt });
        setDrafts({ fr: createDrafts(frNorm), en: createDrafts(enNorm) });
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setLoadError(toErrorMessage(error));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [reloadKey]);

  const createDrafts = (c: SiteContent) => ({ ...buildSectionDrafts(c), raw: buildRawDraft(c) });

  const isDirty = useMemo(() => {
    if (!content.fr || !content.en || !saved.fr || !saved.en) return false;
    return (
      JSON.stringify(contentPayload(content.fr)) !== JSON.stringify(saved.fr) ||
      JSON.stringify(contentPayload(content.en)) !== JSON.stringify(saved.en)
    );
  }, [content, saved]);

  const hasDraftErrors = useMemo(() => {
    return (
      Object.values(draftErrors.fr).some((v) => typeof v === "string" && v.length > 0) ||
      Object.values(draftErrors.en).some((v) => typeof v === "string" && v.length > 0)
    );
  }, [draftErrors]);

  const handleProfileChange = (lang: Lang, field: string, value: string) => {
    setContent((prev) => {
      const cur = prev[lang];
      if (!cur) return prev;
      const socialFields = new Set(["email", "github", "linkedin", "whatsapp"]);
      const socials = isRecord(cur.profile.socials) ? cur.profile.socials : null;
      const nextProfile =
        socials && socialFields.has(field)
          ? { ...cur.profile, socials: { ...socials, [field]: value } }
          : { ...cur.profile, [field]: value };
      const next: SiteContent = { ...cur, profile: nextProfile };
      setDrafts((d) => ({ ...d, [lang]: { ...d[lang], raw: buildRawDraft(next) } }));
      setSaveState("idle");
      setSaveError(null);
      return { ...prev, [lang]: next };
    });
  };

  const handleSectionChange = (lang: Lang, key: ContentSectionKey, value: string) => {
    if (!content[lang]) return;
    setSaveState("idle");
    setSaveError(null);
    setDrafts((prev) => ({ ...prev, [lang]: { ...prev[lang], [key]: value } }));

    try {
      const parsed: unknown = JSON.parse(value);
      const section = SECTION_DEFINITIONS.find((s) => s.key === key);
      if (section?.kind === "array" && !Array.isArray(parsed)) throw new Error("Un tableau JSON est attendu.");
      if (section?.kind === "object" && !isRecord(parsed)) throw new Error("Un objet JSON est attendu.");

      setContent((prev) => {
        const cur = prev[lang];
        if (!cur) return prev;
        const next: SiteContent = { ...cur, [key]: parsed };
        setDrafts((d) => ({ ...d, [lang]: { ...d[lang], [key]: value, raw: buildRawDraft(next) } }));
        return { ...prev, [lang]: next };
      });
      setDraftErrors((prev) => ({ ...prev, [lang]: { ...prev[lang], [key]: null } }));
    } catch (error) {
      setDraftErrors((prev) => ({
        ...prev,
        [lang]: { ...prev[lang], [key]: error instanceof Error ? error.message : "JSON invalide." },
      }));
    }
  };

  const handleRawChange = (lang: Lang, value: string) => {
    setSaveState("idle");
    setSaveError(null);
    setDrafts((prev) => ({ ...prev, [lang]: { ...prev[lang], raw: value } }));

    try {
      const parsed: unknown = JSON.parse(value);
      if (!isRecord(parsed)) throw new Error("Un objet JSON est attendu.");
      const normalized = normalizeContent(parsed as unknown as ContentDocument);
      setContent((prev) => ({ ...prev, [lang]: normalized }));
      setDrafts((prev) => ({ ...prev, [lang]: { ...createDrafts(normalized), raw: value } }));
      setDraftErrors((prev) => ({ ...prev, [lang]: { ...prev[lang], raw: null } }));
    } catch (error) {
      setDraftErrors((prev) => ({
        ...prev,
        [lang]: { ...prev[lang], raw: error instanceof Error ? error.message : "JSON invalide." },
      }));
    }
  };

  const handleResetSection = (lang: Lang, key: ContentSectionKey) => {
    if (!content[lang] || !saved[lang]) return;
    const section = SECTION_DEFINITIONS.find((s) => s.key === key);
    const next: SiteContent = { ...content[lang]!, [key]: saved[lang]![key] };
    setContent((prev) => ({ ...prev, [lang]: next }));
    setDrafts((prev) => ({
      ...prev,
      [lang]: { ...prev[lang], [key]: serializeSection(saved[lang]![key], section?.kind ?? "array"), raw: buildRawDraft(next) },
    }));
    setDraftErrors((prev) => ({ ...prev, [lang]: { ...prev[lang], [key]: null } }));
    setSaveState("idle");
    setSaveError(null);
  };

  const handleResetRaw = (lang: Lang) => {
    if (!saved[lang]) return;
    const s = saved[lang]!;
    setContent((prev) => ({ ...prev, [lang]: s }));
    setDrafts((prev) => ({ ...prev, [lang]: createDrafts(s) }));
    setDraftErrors((prev) => ({ ...prev, [lang]: {} }));
    setSaveState("idle");
    setSaveError(null);
  };

  const handleSave = async () => {
    if (!content.fr || !content.en || saveState === "saving" || hasDraftErrors) return;
    setSaveState("saving");
    setSaveError(null);
    try {
      await api.updateContent("fr", contentPayload(content.fr));
      await api.updateContent("en", contentPayload(content.en));
      const [freshFr, freshEn] = await Promise.all([api.getContent("fr"), api.getContent("en")]);
      const nFr = normalizeContent(freshFr);
      const nEn = normalizeContent(freshEn);
      setContent({ fr: nFr, en: nEn });
      setSaved({ fr: contentPayload(freshFr), en: contentPayload(freshEn) });
      setUpdatedAt({ fr: freshFr.updatedAt, en: freshEn.updatedAt });
      setDrafts({ fr: createDrafts(nFr), en: createDrafts(nEn) });
      setDraftErrors({ fr: {}, en: {} });
      setSavedAt(new Date().toISOString());
      setSaveState("success");
    } catch (error) {
      setSaveState("error");
      setSaveError(toErrorMessage(error));
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const navigationKeys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
    if (!navigationKeys.includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    else if (event.key === "ArrowDown" || event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else nextIndex = (index - 1 + TABS.length) % TABS.length;
    const nextTab = TABS[nextIndex];
    if (!nextTab) return;
    setActiveTab(nextTab.key);
    tabRefs.current.get(nextTab.key)?.focus();
  };

  const activeDefinition = TABS.find((t) => t.key === activeTab) ?? TABS[0];
  const activeSection = SECTION_DEFINITIONS.find((s) => s.key === activeTab);

  const panelDescription =
    activeTab === "profile"
      ? "Informations d'identité et de contact, en français et en anglais."
      : activeTab === "raw"
        ? "Objet complet envoyé à l'API. Les champs lang et updatedAt sont gérés automatiquement."
        : (activeSection?.description ?? "");

  const renderCollection = (lang: Lang, key: ContentSectionKey) => {
    if (!content[lang]) return null;
    const c = content[lang]!;
    const disabled = saveState === "saving";
    const setArr = (items: Record<string, unknown>[]) =>
      handleSectionChange(lang, key, JSON.stringify(items, null, 2));

    if (key === "skills")
      return (
        <CollectionEditor title="Compétences" items={(c.skills as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ name: "", category: "languages", level: 50, experienceYears: 1, icon: "", description: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.name ?? "")}</p><p className="text-xs text-slate-500">{String(item.category ?? "")} · niveau {String(item.level ?? "")}</p></div>)} renderForm={(item, setItem) => <SkillForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    if (key === "projects")
      return (
        <CollectionEditor title="Projets" items={(c.projects as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ id: "", category: "web", title: "", period: "", description: "", techStack: [], githubUrl: "", demoUrl: "", liveUrl: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.category ?? "")} · {String(item.period ?? "")}</p></div>)} renderForm={(item, setItem) => <ProjectForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    if (key === "services")
      return (
        <CollectionEditor title="Services" items={(c.services as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ title: "", icon: "", desc: "", tech: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.tech ?? "")}</p></div>)} renderForm={(item, setItem) => <ServiceForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    if (key === "certifications")
      return (
        <CollectionEditor title="Certifications" items={(c.certifications as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ id: "", issuer: "", title: "", date: "", kind: "image", file: "", url: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.issuer ?? "")} · {String(item.date ?? "")}</p></div>)} renderForm={(item, setItem) => <CertificationForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    if (key === "timeline")
      return (
        <CollectionEditor title="Parcours" items={(c.timeline as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ period: "", title: "", desc: "", tags: [], current: false })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.period ?? "")}</p></div>)} renderForm={(item, setItem) => <TimelineForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    if (key === "method")
      return (
        <CollectionEditor title="Méthode" items={(c.method as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ step: "", title: "", desc: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.step ?? "")}</p></div>)} renderForm={(item, setItem) => <MethodForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    if (key === "softSkills")
      return (
        <CollectionEditor title="Soft skills" items={(c.softSkills as unknown as Record<string, unknown>[]) ?? []} onChange={setArr} createEmpty={() => ({ icon: "", title: "", desc: "" })} renderItem={(item) => (<div><p className="font-medium text-slate-900">{String(item.title ?? "")}</p><p className="text-xs text-slate-500">{String(item.icon ?? "")}</p></div>)} renderForm={(item, setItem) => <SoftSkillForm item={item} onChange={setItem} />} addLabel="Ajouter" disabled={disabled} />
      );
    return null;
  };

  const isDualSection = activeTab !== "profile" && activeTab !== "raw" && activeTab !== "ui";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contenu"
        description="Gérez l'ensemble des sections du portfolio, en français et en anglais, côte à côte."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" icon={<RefreshCw className="h-4 w-4" aria-hidden="true" />} onClick={() => setReloadKey((k) => k + 1)} disabled={loading}>
              Recharger
            </Button>
            <Button icon={<Save className="h-4 w-4" aria-hidden="true" />} onClick={handleSave} loading={saveState === "saving"} disabled={!isDirty || hasDraftErrors || loading}>
              Enregistrer
            </Button>
          </div>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500">
          <span>FR : <strong className="font-medium text-slate-700">{updatedAt.fr ? formatDateTime(updatedAt.fr) : "—"}</strong></span>
          <span className="hidden text-slate-300 sm:inline" aria-hidden="true">·</span>
          <span>EN : <strong className="font-medium text-slate-700">{updatedAt.en ? formatDateTime(updatedAt.en) : "—"}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          {hasDraftErrors && <Badge tone="red">JSON à corriger</Badge>}
          {isDirty ? <Badge tone="amber">Modifications non enregistrées</Badge> : <Badge tone="green">À jour</Badge>}
        </div>
      </div>

      {saveState === "error" && saveError && (
        <Alert tone="error" title="Enregistrement impossible">{saveError}</Alert>
      )}
      {saveState === "success" && (
        <Alert tone="success" title="Contenu enregistré">
          Les modifications ont été enregistrées{savedAt ? ` (${formatDateTime(savedAt)})` : ""}.
        </Alert>
      )}
      {loadError && !loading && (
        <Alert tone="error" title="Impossible de charger le contenu">
          <p>{loadError}</p>
          <Button variant="secondary" size="sm" className="mt-3" onClick={() => setReloadKey((k) => k + 1)}>Réessayer</Button>
        </Alert>
      )}

      {loading ? (
        <ContentSkeleton />
      ) : content.fr && content.en ? (
        <div className="grid gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
          {!section && (
          <nav role="tablist" aria-label="Sections du contenu" className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm lg:sticky lg:top-24 lg:flex-col lg:self-start lg:overflow-visible">
            {TABS.map((tab, index) => {
              const Icon = tab.icon;
              const isActive = tab.key === activeTab;
              return (
                <button
                  key={tab.key}
                  ref={(el) => { if (el) tabRefs.current.set(tab.key, el); else tabRefs.current.delete(tab.key); }}
                  type="button"
                  role="tab"
                  id={`content-tab-${tab.key}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveTab(tab.key)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={clsx(
                    "flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:w-full",
                    isActive ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                  )}
                >
                  <Icon className={clsx("h-4 w-4 shrink-0", isActive ? "text-blue-300" : "text-slate-400")} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
          )}

          <Card className="min-w-0 overflow-hidden">
            <div role="tabpanel" id={`content-panel-${activeTab}`} tabIndex={0} className="outline-none">
              <CardHeader title={activeDefinition.label} description={panelDescription} />

              {activeTab === "profile" && (
                <div className="grid gap-6 p-5 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇫🇷 Français</h3>
                    <ProfileForm profile={content.fr.profile} onChange={(f, v) => handleProfileChange("fr", f, v)} disabled={saveState === "saving"} />
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇬🇧 English</h3>
                    <ProfileForm profile={content.en.profile} onChange={(f, v) => handleProfileChange("en", f, v)} disabled={saveState === "saving"} />
                  </div>
                </div>
              )}

              {isDualSection && (
                <div className="grid gap-6 p-5 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇫🇷 Français</h3>
                    {renderCollection("fr", activeTab as ContentSectionKey)}
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇬🇧 English</h3>
                    {renderCollection("en", activeTab as ContentSectionKey)}
                  </div>
                </div>
              )}

              {activeTab === "ui" && (
                <div className="grid gap-6 p-5 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇫🇷 Français</h3>
                    <JsonEditor id="ui-fr" label="Textes UI (FR)" value={drafts.fr.ui} onChange={(v) => handleSectionChange("fr", "ui", v)} error={draftErrors.fr.ui ?? null} onReset={() => handleResetSection("fr", "ui")} />
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇬🇧 English</h3>
                    <JsonEditor id="ui-en" label="Textes UI (EN)" value={drafts.en.ui} onChange={(v) => handleSectionChange("en", "ui", v)} error={draftErrors.en.ui ?? null} onReset={() => handleResetSection("en", "ui")} />
                  </div>
                </div>
              )}

              {activeTab === "raw" && (
                <div className="grid gap-6 p-5 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇫🇷 Français</h3>
                    <JsonEditor id="raw-fr" label="JSON brut (FR)" value={drafts.fr.raw} onChange={(v) => handleRawChange("fr", v)} error={draftErrors.fr.raw ?? null} onReset={() => handleResetRaw("fr")} />
                  </div>
                  <div>
                    <h3 className="mb-3 text-sm font-semibold text-slate-900">🇬🇧 English</h3>
                    <JsonEditor id="raw-en" label="JSON brut (EN)" value={drafts.en.raw} onChange={(v) => handleRawChange("en", v)} error={draftErrors.en.raw ?? null} onReset={() => handleResetRaw("en")} />
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      ) : null}

    </div>
  );
}
