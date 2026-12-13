import clsx from "clsx";
import type { DesignId } from "../types";

export function DesignPreview({
  design,
  className,
}: {
  design: DesignId;
  className?: string;
}) {
  if (design === "editorial") {
    return (
      <div
        aria-hidden="true"
        className={clsx(
          "overflow-hidden rounded-lg border border-stone-200 bg-[#faf8f3] p-5",
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
          <div className="h-2 w-16 rounded-sm bg-stone-800" />
          <div className="flex gap-1.5">
            <div className="h-1 w-6 rounded-full bg-stone-300" />
            <div className="h-1 w-6 rounded-full bg-stone-300" />
            <div className="h-1 w-6 rounded-full bg-stone-300" />
          </div>
        </div>
        <p className="mt-5 font-serif text-2xl leading-tight text-stone-900">
          Concevoir
          <br />
          avec rigueur.
        </p>
        <div className="mt-4 space-y-1.5">
          <div className="h-1 w-full rounded-full bg-stone-300/80" />
          <div className="h-1 w-4/5 rounded-full bg-stone-300/80" />
          <div className="h-1 w-2/3 rounded-full bg-stone-300/70" />
        </div>
        <div className="mt-5 flex items-center gap-3">
          <div className="border border-stone-800 px-2 py-1 text-[9px] uppercase tracking-[0.18em] text-stone-800">
            Projets
          </div>
          <div className="h-1 w-10 rounded-full bg-stone-300" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={clsx(
        "relative overflow-hidden rounded-lg border border-indigo-100 bg-[#eef2ff] p-5",
        className,
      )}
    >
      <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-indigo-200/60" />
      <div className="absolute -bottom-10 left-8 h-20 w-20 rounded-full bg-sky-200/50" />
      <div className="relative flex items-center justify-between">
        <div className="h-2.5 w-14 rounded-full bg-indigo-600" />
        <div className="flex gap-1.5">
          <div className="h-2 w-8 rounded-full bg-indigo-200" />
          <div className="h-2 w-8 rounded-full bg-indigo-200" />
        </div>
      </div>
      <p className="relative mt-6 text-2xl font-bold leading-tight tracking-tight text-indigo-950">
        Créer des
        <br />
        <span className="rounded-md bg-indigo-300/60 px-1">expériences</span>.
      </p>
      <div className="relative mt-4 flex items-center gap-2">
        <div className="rounded-full bg-indigo-600 px-3 py-1.5">
          <div className="h-1 w-10 rounded-full bg-white/90" />
        </div>
        <div className="h-2 w-12 rounded-full bg-indigo-200" />
      </div>
    </div>
  );
}
