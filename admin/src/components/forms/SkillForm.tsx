import { SelectField, TextField, TextAreaField } from "../ui";
import { ICON_OPTIONS } from "../../lib/icons";

interface Props {
  fr: Record<string, unknown>;
  en: Record<string, unknown>;
  onChange: (fr: Record<string, unknown>, en: Record<string, unknown>) => void;
}

const text = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : Number(v) || 0);

export function SkillForm({ fr, en, onChange }: Props) {
  const setFr = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, en);
  const setEn = (key: string, value: unknown) => onChange(fr, { ...en, [key]: value });
  const setBoth = (key: string, value: unknown) => onChange({ ...fr, [key]: value }, { ...en, [key]: value });
  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Nom (FR)" name="nameFr" value={text(fr.name)} onChange={(e) => setFr("name", e.target.value)} />
        <TextField label="Nom (EN)" name="nameEn" value={text(en.name)} onChange={(e) => setEn("name", e.target.value)} />
      </div>
      <SelectField
        label="Catégorie (partagée)"
        name="category"
        value={text(fr.category) || "languages"}
        onChange={(e) => setBoth("category", e.target.value)}
        options={[
          { value: "languages", label: "Langages" },
          { value: "frameworks", label: "Frameworks" },
          { value: "databases", label: "Bases de données" },
          { value: "devops", label: "DevOps" },
        ]}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Niveau (0-100)" name="level" type="number" value={String(num(fr.level))} onChange={(e) => setBoth("level", Number(e.target.value))} />
        <TextField label="Années d'expérience" name="experienceYears" type="number" value={String(num(fr.experienceYears))} onChange={(e) => setBoth("experienceYears", Number(e.target.value))} />
      </div>
      <SelectField
        label="Icône (partagée)"
        name="icon"
        value={text(fr.icon) || "Code2"}
        onChange={(e) => setBoth("icon", e.target.value)}
        options={ICON_OPTIONS.map((name) => ({ value: name, label: name }))}
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Description (FR)" name="descFr" rows={3} value={text(fr.description)} onChange={(e) => setFr("description", e.target.value)} />
        <TextAreaField label="Description (EN)" name="descEn" rows={3} value={text(en.description)} onChange={(e) => setEn("description", e.target.value)} />
      </div>
    </div>
  );
}
