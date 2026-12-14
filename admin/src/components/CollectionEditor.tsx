import { useState, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button, Card } from "./ui";
import { SlidePanel } from "./SlidePanel";

interface CollectionEditorProps<T> {
  title: string;
  description?: string;
  items: T[];
  onChange: (items: T[]) => void;
  createEmpty: () => T;
  renderItem: (item: T, index: number) => ReactNode;
  renderForm: (item: T, onChange: (next: T) => void) => ReactNode;
  itemLabel?: (item: T, index: number) => string;
  disabled?: boolean;
  addLabel?: string;
}

export function CollectionEditor<T>({
  title,
  description,
  items,
  onChange,
  createEmpty,
  renderItem,
  renderForm,
  itemLabel,
  disabled = false,
  addLabel = "Ajouter",
}: CollectionEditorProps<T>) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<T | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);

  const openAdd = () => {
    setDraft(createEmpty());
    setEditingIndex(null);
    setOpen(true);
  };

  const openEdit = (index: number) => {
    setDraft(structuredClone(items[index]));
    setEditingIndex(index);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setDraft(null);
    setEditingIndex(null);
  };

  const save = () => {
    if (!draft) return;
    if (editingIndex === null) {
      onChange([...items, draft]);
    } else {
      const next = [...items];
      next[editingIndex] = draft;
      onChange(next);
    }
    close();
  };

  const confirmDelete = (index: number) => {
    setPendingDelete(index);
  };

  const doDelete = () => {
    if (pendingDelete === null) return;
    const next = items.filter((_, i) => i !== pendingDelete);
    onChange(next);
    setPendingDelete(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          {description ? (
            <p className="mt-0.5 text-sm text-slate-500">{description}</p>
          ) : null}
        </div>
        <Button
          type="button"
          size="sm"
          icon={<Plus className="h-4 w-4" aria-hidden="true" />}
          onClick={openAdd}
          disabled={disabled}
        >
          {addLabel}
        </Button>
      </div>

      {items.length === 0 ? (
        <Card className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">Aucun élément pour le moment.</p>
          <p className="text-xs text-slate-400">
            Cliquez sur « {addLabel} » pour créer le premier.
          </p>
        </Card>
      ) : (
        <ul className="space-y-3">
          {items.map((item, index) => (
            <li key={index}>
              <Card className="flex items-start justify-between gap-4 px-5 py-4 transition-colors hover:border-slate-300">
                <div className="min-w-0 flex-1">{renderItem(item, index)}</div>
                <div className="flex shrink-0 items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    icon={<Pencil className="h-4 w-4" aria-hidden="true" />}
                    onClick={() => openEdit(index)}
                    disabled={disabled}
                    aria-label="Modifier"
                  >
                    <span className="hidden sm:inline">Modifier</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    icon={<Trash2 className="h-4 w-4" aria-hidden="true" />}
                    onClick={() => confirmDelete(index)}
                    disabled={disabled}
                    aria-label="Supprimer"
                  >
                    <span className="hidden sm:inline">Supprimer</span>
                  </Button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}

      <SlidePanel
        open={open}
        title={editingIndex === null ? `Nouveau — ${title}` : `Modifier — ${title}`}
        description={itemLabel && draft ? itemLabel(draft, editingIndex ?? items.length) : undefined}
        onClose={close}
        footer={
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={close} disabled={disabled}>
              Annuler
            </Button>
            <Button type="button" onClick={save} disabled={disabled}>
              Enregistrer
            </Button>
          </div>
        }
      >
        {draft ? renderForm(draft, setDraft) : null}
      </SlidePanel>

      {pendingDelete !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <Card className="w-full max-w-md p-5">
            <h3 className="text-base font-semibold text-slate-900">Supprimer cet élément ?</h3>
            <p className="mt-1 text-sm text-slate-500">
              Cette action est irréversible. L'élément sera retiré du contenu.
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setPendingDelete(null)}>
                Annuler
              </Button>
              <Button type="button" variant="danger" onClick={doDelete}>
                Supprimer
              </Button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
