import { SelectField, TextField, TextAreaField } from "../ui";
import { ICON_OPTIONS } from "../../lib/icons";

interface SkillFormProps {
  item: Record<string, unknown>;
  onChange: (next: Record<string, unknown>) => void;
}

const text = (v: unknown) => (typeof v === "string" ? v : "");
const num = (v: unknown) => (typeof v === "number" ? v : Number(v) || 0);

export function SkillForm({ item, onChange }: SkillFormProps) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField label="Nom" name="name" value={text(item.name)} onChange={(e) => set("name", e.target.value)} />
      <SelectField
        label="Catégorie"
        name="category"
        value={text(item.category) || "languages"}
        onChange={(e) => set("category", e.target.value)}
        options={[
          { value: "languages", label: "Langages" },
          { value: "frameworks", label: "Frameworks" },
          { value: "databases", label: "Bases de données" },
          { value: "devops", label: "DevOps" },
        ]}
      />
      <TextField label="Niveau (0-100)" name="level" type="number" value={String(num(item.level))} onChange={(e) => set("level", Number(e.target.value))} />
      <TextField label="Années d'expérience" name="experienceYears" type="number" value={String(num(item.experienceYears))} onChange={(e) => set("experienceYears", Number(e.target.value))} />
      <SelectField
        label="Icône"
        name="icon"
        value={text(item.icon) || "Code2"}
        onChange={(e) => set("icon", e.target.value)}
        options={ICON_OPTIONS.map((name) => ({ value: name, label: name }))}
      />
      <div className="sm:col-span-2">
        <TextAreaField label="Description" name="description" rows={3} value={text(item.description)} onChange={(e) => set("description", e.target.value)} />
      </div>
    </div>
  );
}
