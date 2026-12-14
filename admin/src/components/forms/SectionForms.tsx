import { TextField, TextAreaField, SelectField } from "../ui";
import { FileUploadField } from "../FileUploadField";
import { ICON_OPTIONS } from "../../lib/icons";

interface Props {
  fr: Record<string, unknown>;
  en: Record<string, unknown>;
  onChange: (fr: Record<string, unknown>, en: Record<string, unknown>) => void;
}
const text = (v: unknown) => (typeof v === "string" ? v : "");

export function ServiceForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });
  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => setFr("title", e.target.value)} />
        <TextField label="Titre (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <SelectField label="Icône (partagée)" name="icon" value={text(fr.icon) || "Briefcase"} onChange={(e) => setBoth("icon", e.target.value)} options={ICON_OPTIONS.map((n) => ({ value: n, label: n }))} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Description (FR)" name="descFr" rows={3} value={text(fr.desc)} onChange={(e) => setFr("desc", e.target.value)} />
        <TextAreaField label="Description (EN)" name="descEn" rows={3} value={text(en.desc)} onChange={(e) => setEn("desc", e.target.value)} />
      </div>
      <TextField label="Technologies (partagées)" name="tech" value={text(fr.tech)} onChange={(e) => setBoth("tech", e.target.value)} />
    </div>
  );
}

export function CertificationForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });
  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="ID" name="id" value={text(fr.id)} onChange={(e) => setBoth("id", e.target.value)} />
        <TextField label="Organisme" name="issuer" value={text(fr.issuer)} onChange={(e) => setBoth("issuer", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => setFr("title", e.target.value)} />
        <TextField label="Titre (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Date" name="date" value={text(fr.date)} onChange={(e) => setBoth("date", e.target.value)} />
        <select value={text(fr.kind) || "image"} onChange={(e) => setBoth("kind", e.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
          <option value="image">Image</option>
          <option value="pdf">PDF</option>
        </select>
      </div>
      <FileUploadField label="Fichier" value={text(fr.file)} onChange={(url) => setBoth("file", url)} accept="image/*,application/pdf" hint="Image ou PDF du certificat." preview="image" />
      <TextField label="URL de vérification (partagée)" name="url" type="url" value={text(fr.url)} onChange={(e) => setBoth("url", e.target.value)} />
    </div>
  );
}

export function TimelineForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });
  const tagsFr = Array.isArray(fr.tags) ? (fr.tags as unknown[]).filter((x): x is string => typeof x === "string").join(", ") : "";
  const tagsEn = Array.isArray(en.tags) ? (en.tags as unknown[]).filter((x): x is string => typeof x === "string").join(", ") : "";
  return (
    <div className="space-y-6">
      <TextField label="Période (partagée)" name="period" value={text(fr.period)} onChange={(e) => setBoth("period", e.target.value)} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => setFr("title", e.target.value)} />
        <TextField label="Titre (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Description (FR)" name="descFr" rows={3} value={text(fr.desc)} onChange={(e) => setFr("desc", e.target.value)} />
        <TextAreaField label="Description (EN)" name="descEn" rows={3} value={text(en.desc)} onChange={(e) => setEn("desc", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Tags FR (virgules)" name="tagsFr" value={tagsFr} onChange={(e) => setFr("tags", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
        <TextField label="Tags EN (virgules)" name="tagsEn" value={tagsEn} onChange={(e) => setEn("tags", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
      </div>
      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" checked={Boolean(fr.current)} onChange={(e) => setBoth("current", e.target.checked)} />
        En cours
      </label>
    </div>
  );
}

export function MethodForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });
  return (
    <div className="space-y-6">
      <TextField label="Étape (partagée)" name="step" value={text(fr.step)} onChange={(e) => setBoth("step", e.target.value)} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => setFr("title", e.target.value)} />
        <TextField label="Titre (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Description (FR)" name="descFr" rows={3} value={text(fr.desc)} onChange={(e) => setFr("desc", e.target.value)} />
        <TextAreaField label="Description (EN)" name="descEn" rows={3} value={text(en.desc)} onChange={(e) => setEn("desc", e.target.value)} />
      </div>
    </div>
  );
}

export function SoftSkillForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });
  return (
    <div className="space-y-6">
      <SelectField label="Icône (partagée)" name="icon" value={text(fr.icon) || "Star"} onChange={(e) => setBoth("icon", e.target.value)} options={ICON_OPTIONS.map((n) => ({ value: n, label: n }))} />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => setFr("title", e.target.value)} />
        <TextField label="Titre (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Description (FR)" name="descFr" rows={3} value={text(fr.desc)} onChange={(e) => setFr("desc", e.target.value)} />
        <TextAreaField label="Description (EN)" name="descEn" rows={3} value={text(en.desc)} onChange={(e) => setEn("desc", e.target.value)} />
      </div>
    </div>
  );
}
