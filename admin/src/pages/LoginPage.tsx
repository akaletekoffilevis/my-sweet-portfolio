import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { ApiError, toErrorMessage } from "../lib/api";
import { API_URL } from "../lib/config";
import { Alert, Button, TextField, controlClass } from "../components/ui";

interface LoginLocationState {
  from?: string;
}

export function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LoginLocationState | null;
  const from =
    state?.from && state.from.startsWith("/") && !state.from.startsWith("/login")
      ? state.from
      : "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError("Renseignez votre adresse e-mail et votre mot de passe.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await login(trimmedEmail, password);
      navigate(from, { replace: true });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setError("Email ou mot de passe incorrect.");
      } else {
        setError(toErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-slate-900 p-10 lg:flex xl:p-14">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-white/5"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-48 -left-24 h-[32rem] w-[32rem] rounded-full border border-white/5"
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-sm font-bold text-slate-900">
            P
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Portfolio</p>
            <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
              Administration
            </p>
          </div>
        </div>

        <div className="relative max-w-md">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            Back-office
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white xl:text-4xl">
            Gérez votre portfolio,
            <br />
            sans friction.
          </h1>
          <p className="mt-5 text-sm leading-6 text-slate-400">
            Un espace unique pour mettre à jour votre contenu, suivre les
            messages reçus et ajuster l'apparence du site public.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Contenu éditable en français et en anglais
            </li>
            <li className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Boîte de réception des messages de contact
            </li>
            <li className="flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
              Choix du design du site public
            </li>
          </ul>
        </div>

        <p className="relative font-mono text-xs text-slate-500">API · {API_URL}</p>
      </div>

      <div className="flex flex-col justify-center bg-slate-50 px-4 py-12 sm:px-8 lg:px-16">
        <div className="mx-auto w-full max-w-sm">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-900 text-sm font-bold text-white">
              P
            </span>
            <div>
              <p className="text-sm font-semibold text-slate-900">Portfolio</p>
              <p className="text-[11px] font-medium uppercase tracking-widest text-slate-500">
                Administration
              </p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Connexion
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Connectez-vous pour gérer le contenu et les messages du portfolio.
          </p>

          {error && (
            <Alert tone="error" className="mt-6">
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            <TextField
              label="Adresse e-mail"
              type="email"
              name="email"
              autoComplete="username"
              autoFocus
              required
              placeholder="vous@exemple.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              disabled={submitting}
            />

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-slate-700"
              >
                Mot de passe
                <span className="ml-0.5 text-red-500" aria-hidden="true">
                  *
                </span>
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={submitting}
                  className={controlClass(false, "pr-11")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={
                    showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"
                  }
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-slate-400 transition-colors hover:text-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" loading={submitting}>
              Se connecter
            </Button>
          </form>

          {import.meta.env.DEV && (
            <div className="mt-8 rounded-lg border border-dashed border-slate-300 bg-white px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                Environnement local
              </p>
              <p className="mt-1 font-mono text-xs text-slate-600">
                admin@portfolio.local · ChangeMe123!
              </p>
            </div>
          )}

          <p className="mt-8 text-center font-mono text-[11px] text-slate-400 lg:hidden">
            API · {API_URL}
          </p>
        </div>
      </div>
    </div>
  );
}
