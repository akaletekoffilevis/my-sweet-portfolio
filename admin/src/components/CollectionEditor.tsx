import { useState, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button, Card } from "./ui";
import { SlidePanel } from "./SlidePanel";

interface CollectionEditorProps<T> {
  title: string;
  description?: string;
  itemsFr: T[];
  itemsEn: T[];
  onChange: (fr: T[], en: T[]) => void;
  createEmpty: () => T;
  renderItem: (itemFr: T, itemEn: T, index: number) => ReactNode;
  renderForm: (fr: T, en: T, onChange: (fr: T, en: T) => void) => ReactNode;
  addLabel?: string;
  disabled?: boolean;
}

export function CollectionEditor<T>({
  title,
  description,
  itemsFr,
  itemsEn,
  onChange,
  createEmpty,
  renderItem,
  renderForm,
  addLabel = "Ajouter",
  disabled = false,
}: CollectionEditorProps<T>) {
  const [open, setOpen] = useState(false);
  const [draftFr, setDraftFr] = useState<T | null>(null);
  const [draftEn, setDraftEn] = useState<T | null>(null);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [pendingDelete, setPendingDelete] = useState<number | null>(null);

  const len = Math.max(itemsFr.length, itemsEn.length);

  const openAdd = () => {
    setDraftFr(createEmpty());
    setDraftEn(createEmpty());
    setEditingIndex(null);
    setOpen(true);
  };

  const openEdit = (index: number) => {
    setDraftFr(structuredClone(itemsFr[index] ?? createEmpty()));
    setDraftEn(structuredClone(itemsEn[index] ?? createEmpty()));
    setEditingIndex(index);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setDraftFr(null);
    setDraftEn(null);
    setEditingIndex(null);
  };

  const save = () => {
    if (!draftFr || !draftEn) return;
    const nextFr = [...itemsFr];
    const nextEn = [...itemsEn];
    if (editingIndex === null) {
      nextFr.push(draftFr);
      nextEn.push(draftEn);
    } else {
      // pad arrays if needed
      while (nextFr.length <= editingIndex) nextFr.push(createEmpty());
      while (nextEn.length <= editingIndex) nextEn.push(createEmpty());
      nextFr[editingIndex] = draftFr;
      nextEn[editingIndex] = draftEn;
    }
    onChange(nextFr, nextEn);
    close();
  };

  const doDelete = () => {
    if (pendingDelete === null) return;
    const nextFr = itemsFr.filter((_, i) => i !== pendingDelete);
    const nextEn = itemsEn.filter((_, i) => i !== pendingDelete);
    onChange(nextFr, nextEn);
    setPendingDelete(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          {description ? <p className="mt-0.5 text-sm text-slate-500">{description}</p> : null}
        </div>
        <Button type="button" size="sm" icon={<Plus className="h-4 w-4" aria-hidden="true" />} onClick={openAdd} disabled={disabled}>
          {addLabel}
        </Button>
      </div>

      {len === 0 ? (
        <Card className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">Aucun élément pour le moment.</p>
          <p className="text-xs text-slate-400">Cliquez sur « {addLabel} » pour créer le premier.</p>
        </Card>
      ) : (
        <ul className="space-y-3">
          {Array.from({ length: len }).map((_, index) => {
            const fr = itemsFr[index];
            const en = itemsEn[index];
            if (!fr && !en) return null;
            return (
              <li key={index}>
                <Card className="flex items-start justify-between gap-6 px-6 py-5 transition-colors hover:border-slate-300">
                  <div className="min-w-0 flex-1">{renderItem(fr ?? createEmpty(), en ?? createEmpty(), index)}</div>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button type="button" variant="ghost" size="sm" icon={<Pencil className="h-4 w-4" aria-hidden="true" />} onClick={() => openEdit(index)} disabled={disabled} aria-label="Modifier">
                      <span className="hidden sm:inline">Modifier</span>
                    </Button>
                    <Button type="button" variant="ghost" size="sm" icon={<Trash2 className="h-4 w-4" aria-hidden="true" />} onClick={() => setPendingDelete(index)} disabled={disabled} aria-label="Supprimer">
                      <span className="hidden sm:inline">Supprimer</span>
                    </Button>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}

      <SlidePanel
        open={open}
        title={editingIndex === null ? `Nouveau — ${title}` : `Modifier — ${title}`}
        onClose={close}
        footer={
          <div className="flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={close} disabled={disabled}>Annuler</Button>
            <Button type="button" onClick={save} disabled={disabled}>Enregistrer</Button>
          </div>
        }
      >
        {draftFr && draftEn ? renderForm(draftFr, draftEn, (fr, en) => { setDraftFr(fr); setDraftEn(en); }) : null}
      </SlidePanel>

      {pendingDelete !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <Card className="w-full max-w-md p-5">
            <h3 className="text-base font-semibold text-slate-900">Supprimer cet élément ?</h3>
            <p className="mt-1 text-sm text-slate-500">Cette action est irréversible.</p>
            <div className="mt-4 flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={() => setPendingDelete(null)}>Annuler</Button>
              <Button type="button" variant="danger" onClick={doDelete}>Supprimer</Button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
