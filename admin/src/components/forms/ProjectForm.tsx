import { TextField, TextAreaField, SelectField } from "../ui";

interface Props {
  fr: Record<string, unknown>;
  en: Record<string, unknown>;
  onChange: (fr: Record<string, unknown>, en: Record<string, unknown>) => void;
}
const text = (v: unknown) => (typeof v === "string" ? v : "");
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

export function ProjectForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });

  const slugify = (title: string) =>
    title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => {
          const title = e.target.value;
          const next: Record<string, unknown> = { ...fr, title };
          if (!text(fr["id"])) next["id"] = slugify(title);
          onChange(next, en);
        }} />
        <TextField label="Titre (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="ID (slug)" name="id" value={text(fr["id"])} onChange={(e) => setBoth("id", e.target.value)} />
        <SelectField label="Catégorie (partagée)" name="category" value={text(fr.category) || "web"} onChange={(e) => setBoth("category", e.target.value)} options={[
          { value: "web", label: "Web" }, { value: "mobile", label: "Mobile" }, { value: "api", label: "API" },
          { value: "outils", label: "Outils" }, { value: "desktop", label: "Desktop" },
        ]} />
      </div>
      <TextField label="Période (partagée)" name="period" value={text(fr.period)} onChange={(e) => setBoth("period", e.target.value)} />
      <TextField label="Technologies (séparées par des virgules, partagées)" name="techStack" value={arr(fr.techStack).join(", ")} onChange={(e) => setBoth("techStack", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Description (FR)" name="descFr" rows={4} value={text(fr.description)} onChange={(e) => setFr("description", e.target.value)} />
        <TextAreaField label="Description (EN)" name="descEn" rows={4} value={text(en.description)} onChange={(e) => setEn("description", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        <TextField label="GitHub URL" name="githubUrl" type="url" value={text(fr.githubUrl)} onChange={(e) => setBoth("githubUrl", e.target.value)} />
        <TextField label="Demo URL" name="demoUrl" type="url" value={text(fr.demoUrl)} onChange={(e) => setBoth("demoUrl", e.target.value)} />
        <TextField label="Live URL" name="liveUrl" type="url" value={text(fr.liveUrl)} onChange={(e) => setBoth("liveUrl", e.target.value)} />
      </div>
    </div>
  );
}
