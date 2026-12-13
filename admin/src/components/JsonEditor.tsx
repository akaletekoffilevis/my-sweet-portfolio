import { Braces, RotateCcw } from "lucide-react";
import { useId } from "react";
import { Badge, Button } from "./ui";

interface JsonEditorProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | null;
  description?: string;
  onReset?: () => void;
}

export function JsonEditor({
  id,
  label,
  value,
  onChange,
  error,
  description,
  onReset,
}: JsonEditorProps) {
  const descriptionId = useId();
  const errorId = useId();

  const format = () => {
    try {
      const parsed: unknown = JSON.parse(value);
      onChange(JSON.stringify(parsed, null, 2));
    } catch {
      // L'erreur de validation est déjà affichée sous l'éditeur.
    }
  };

  const describedBy =
    [description ? descriptionId : null, error ? errorId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2">
        <div className="flex items-center gap-2">
          <label
            htmlFor={id}
            className="text-xs font-semibold uppercase tracking-wide text-slate-500"
          >
            {label}
          </label>
          {error ? (
            <Badge tone="red">JSON invalide</Badge>
          ) : (
            <Badge tone="green">JSON valide</Badge>
          )}
        </div>
        <div className="flex items-center gap-1">
          {onReset && (
            <Button
              size="sm"
              variant="ghost"
              icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
              onClick={onReset}
              aria-label="Réinitialiser cette section à partir de la dernière version enregistrée"
            >
              Réinitialiser
            </Button>
          )}
          <Button
            size="sm"
            variant="secondary"
            icon={<Braces className="h-3.5 w-3.5" aria-hidden="true" />}
            onClick={format}
          >
            Formater
          </Button>
        </div>
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className="min-h-[420px] w-full resize-y border-0 bg-slate-950 px-4 py-3 font-mono text-xs leading-6 text-slate-100 outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-inset focus:ring-blue-500 [tab-size:2]"
      />
      {description && !error && (
        <p id={descriptionId} className="border-t border-slate-200 px-3 py-2 text-xs text-slate-500">
          {description}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="border-t border-red-200 bg-red-50 px-3 py-2 font-mono text-xs text-red-700"
        >
          {error}
        </p>
      )}
    </div>
  );
}
