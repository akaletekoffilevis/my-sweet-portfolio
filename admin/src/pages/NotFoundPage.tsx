import { Link } from "react-router-dom";
import { buttonClass } from "../components/ui";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
        Erreur 404
      </p>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        Page introuvable
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        La page demandée n'existe pas ou a été déplacée. Revenez au tableau de
        bord pour continuer.
      </p>
      <Link to="/" className={buttonClass("primary", "md")} style={{ marginTop: 24 }}>
        Retour au tableau de bord
      </Link>
    </div>
  );
}
