import { useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { uploadFile } from "../lib/api";
import { TextField } from "./ui";

interface FileUploadFieldProps {
  label: string;
  value: string;
  onChange: (url: string) => void;
  accept?: string;
  hint?: string;
  preview?: "image" | "none";
}

export function FileUploadField({
  label,
  value,
  onChange,
  accept,
  hint,
  preview = "image",
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const result = await uploadFile(file);
      onChange(result.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Échec de l'upload.");
    } finally {
      setUploading(false);
    }
  };

  const isImage = preview === "image" && value && /\.(png|jpe?g|webp|gif|svg)$/i.test(value);

  return (
    <div className="space-y-2">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          const file = event.dataTransfer.files?.[0];
          if (file) void handleFile(file);
        }}
        className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors ${
          dragging ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-slate-50"
        }`}
      >
        {isImage ? (
          <img src={value} alt="Aperçu" className="h-20 w-20 rounded-lg object-cover" />
        ) : (
          <Upload className="h-6 w-6 text-slate-400" aria-hidden="true" />
        )}
        <div className="text-sm">
          {uploading ? (
            <span className="text-slate-500">Upload en cours…</span>
          ) : (
            <>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="font-semibold text-blue-600 hover:underline"
              >
                Choisir un fichier
              </button>
              <span className="text-slate-500"> ou glisser-déposer</span>
            </>
          )}
        </div>
        {hint ? <p className="text-xs text-slate-400">{hint}</p> : null}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleFile(file);
            event.target.value = "";
          }}
        />
      </div>
      {value ? (
        <div className="flex items-center gap-2">
          <TextField
            label={label}
            name="fileUrl"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            hint="URL du fichier (modifiable manuellement)."
          />
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Effacer"
            className="mt-6 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      ) : null}
      {error ? <p className="text-xs text-red-600">{error}</p> : null}
    </div>
  );
}
