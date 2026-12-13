import { TextField, TextAreaField, SelectField } from "../ui";

interface Props { item: Record<string, unknown>; onChange: (next: Record<string, unknown>) => void; }
const text = (v: unknown) => (typeof v === "string" ? v : "");
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);

export function ProjectForm({ item, onChange }: Props) {
  const set = (key: string, value: unknown) => onChange({ ...item, [key]: value });
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <TextField label="ID (slug)" name="id" value={text(item.id)} onChange={(e) => set("id", e.target.value)} />
      <SelectField label="Catégorie" name="category" value={text(item.category) || "web"} onChange={(e) => set("category", e.target.value)} options={[
        { value: "web", label: "Web" }, { value: "mobile", label: "Mobile" }, { value: "api", label: "API" },
        { value: "outils", label: "Outils" }, { value: "desktop", label: "Desktop" },
      ]} />
      <div className="sm:col-span-2">
        <TextField
          label="Titre"
          name="title"
          value={text(item.title)}
          onChange={(e) => {
            const title = e.target.value;
            const next: Record<string, unknown> = { ...item, title };
            if (!text(item.id)) {
              next.id = title
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\\u0300-\\u036f]/g, "")
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "");
            }
            onChange(next);
          }}
        />
      </div>
      <TextField label="Période" name="period" value={text(item.period)} onChange={(e) => set("period", e.target.value)} />
      <TextField label="Technologies (séparées par des virgules)" name="techStack" value={arr(item.techStack).join(", ")} onChange={(e) => set("techStack", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))} />
      <div className="sm:col-span-2">
        <TextAreaField label="Description" name="description" rows={4} value={text(item.description)} onChange={(e) => set("description", e.target.value)} />
      </div>
      <TextField label="GitHub URL" name="githubUrl" type="url" value={text(item.githubUrl)} onChange={(e) => set("githubUrl", e.target.value)} />
      <TextField label="Demo URL" name="demoUrl" type="url" value={text(item.demoUrl)} onChange={(e) => set("demoUrl", e.target.value)} />
      <TextField label="Live URL" name="liveUrl" type="url" value={text(item.liveUrl)} onChange={(e) => set("liveUrl", e.target.value)} />
    </div>
  );
}
