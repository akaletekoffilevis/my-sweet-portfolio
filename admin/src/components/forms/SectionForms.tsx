import { TextField, TextAreaField, SelectField } from "../ui";
import { FileUploadField } from "../FileUploadField";
import { ICON_OPTIONS } from "../../lib/icons";

interface Props { item: Record<string, unknown>; onChange: (next: Record<string, unknown>) => void; }
const text = (v: unknown) => (typeof v === "string" ? v : "");

export function ServiceForm({ item, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  return (
    <div className="grid gap-4">
      <TextField label="Titre" name="title" value={text(item.title)} onChange={(e) => set("title", e.target.value)} />
      <SelectField label="Icône" name="icon" value={text(item.icon) || "Briefcase"} onChange={(e) => set("icon", e.target.value)} options={ICON_OPTIONS.map((name) => ({ value: name, label: name }))} />
      <TextAreaField label="Description" name="desc" rows={3} value={text(item.desc)} onChange={(e) => set("desc", e.target.value)} />
      <TextField label="Technologies" name="tech" value={text(item.tech)} onChange={(e) => set("tech", e.target.value)} />
    </div>
  );
}

export function CertificationForm({ item, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField label="ID" name="id" value={text(item.id)} onChange={(e) => set("id", e.target.value)} />
      <TextField label="Organisme" name="issuer" value={text(item.issuer)} onChange={(e) => set("issuer", e.target.value)} />
      <div className="sm:col-span-2">
        <TextField label="Titre" name="title" value={text(item.title)} onChange={(e) => set("title", e.target.value)} />
      </div>
      <TextField label="Date" name="date" value={text(item.date)} onChange={(e) => set("date", e.target.value)} />
      <select
        value={text(item.kind) || "image"}
        onChange={(e) => set("kind", e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm"
      >
        <option value="image">Image</option>
        <option value="pdf">PDF</option>
      </select>
      <div className="sm:col-span-2">
        <FileUploadField
          label="Fichier"
          value={text(item.file)}
          onChange={(url) => set("file", url)}
          accept="image/*,application/pdf"
          hint="Image ou PDF du certificat."
          preview="image"
        />
      </div>
      <div className="sm:col-span-2">
        <TextField label="URL de vérification" name="url" type="url" value={text(item.url)} onChange={(e) => set("url", e.target.value)} />
      </div>
    </div>
  );
}

export function TimelineForm({ item, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  const tags = Array.isArray(item.tags) ? (item.tags as unknown[]).filter((x): x is string => typeof x === "string").join(", ") : "";
  return (
    <div className="grid gap-4">
      <TextField label="Période" name="period" value={text(item.period)} onChange={(e) => set("period", e.target.value)} />
      <TextField label="Titre" name="title" value={text(item.title)} onChange={(e) => set("title", e.target.value)} />
      <TextAreaField label="Description" name="desc" rows={3} value={text(item.desc)} onChange={(e) => set("desc", e.target.value)} />
      <TextField label="Tags (séparés par des virgules)" name="tags" value={tags} onChange={(e) => set("tags", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" checked={Boolean(item.current)} onChange={(e) => set("current", e.target.checked)} />
        En cours
      </label>
    </div>
  );
}

export function MethodForm({ item, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  return (
    <div className="grid gap-4">
      <TextField label="Étape" name="step" value={text(item.step)} onChange={(e) => set("step", e.target.value)} />
      <TextField label="Titre" name="title" value={text(item.title)} onChange={(e) => set("title", e.target.value)} />
      <TextAreaField label="Description" name="desc" rows={3} value={text(item.desc)} onChange={(e) => set("desc", e.target.value)} />
    </div>
  );
}

export function SoftSkillForm({ item, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  return (
    <div className="grid gap-4">
      <SelectField label="Icône" name="icon" value={text(item.icon) || "Briefcase"} onChange={(e) => set("icon", e.target.value)} options={ICON_OPTIONS.map((name) => ({ value: name, label: name }))} />
      <TextField label="Titre" name="title" value={text(item.title)} onChange={(e) => set("title", e.target.value)} />
      <TextAreaField label="Description" name="desc" rows={3} value={text(item.desc)} onChange={(e) => set("desc", e.target.value)} />
    </div>
  );
}
