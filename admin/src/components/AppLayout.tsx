import clsx from "clsx";
import {
  Award,
  Braces,
  Briefcase,
  ExternalLink,
  FolderKanban,
  HeartHandshake,
  History,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Palette,
  Settings,
  Type,
  UserRound,
  Wrench,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PUBLIC_SITE_URL } from "../lib/config";
import { initials } from "../lib/format";
import type { AdminUser } from "../types";
import { Button } from "./ui";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/messages", label: "Messages", icon: Mail },
  { to: "/apparence", label: "Apparence", icon: Palette },
  { to: "/parametres", label: "Paramètres", icon: Settings },
];

const CONTENT_ITEMS: NavItem[] = [
  { to: "/contenu?tab=profile", label: "Profil", icon: UserRound },
  { to: "/contenu?tab=skills", label: "Compétences", icon: Wrench },
  { to: "/contenu?tab=projects", label: "Projets", icon: FolderKanban },
  { to: "/contenu?tab=services", label: "Services", icon: Briefcase },
  { to: "/contenu?tab=certifications", label: "Certifications", icon: Award },
  { to: "/contenu?tab=timeline", label: "Parcours", icon: History },
  { to: "/contenu?tab=method", label: "Méthode", icon: Workflow },
  { to: "/contenu?tab=softSkills", label: "Soft skills", icon: HeartHandshake },
  { to: "/contenu?tab=ui", label: "Textes UI", icon: Type },
  { to: "/contenu?tab=raw", label: "JSON brut", icon: Braces },
];

const PAGE_TITLES: Record<string, string> = {
  "/": "Tableau de bord",
  "/contenu": "Contenu",
  "/messages": "Messages",
  "/apparence": "Apparence",
  "/parametres": "Paramètres",
};

interface SidebarContentProps {
  user: AdminUser | null;
  onNavigate?: () => void;
  mobile?: boolean;
  onClose?: () => void;
  closeButtonRef?: RefObject<HTMLButtonElement | null>;
}

function SidebarContent({
  user,
  onNavigate,
  mobile = false,
  onClose,
  closeButtonRef,
}: SidebarContentProps) {
  const { pathname, search } = useLocation();
  return (
    <div className="flex h-full flex-col bg-slate-900">
      <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-white/10 px-5">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-sm font-bold text-slate-900">
            P
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-white">
              Portfolio
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-widest text-slate-400">
              Administration
            </span>
          </span>
        </Link>
        {mobile && onClose && (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer la navigation"
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      <nav
        aria-label="Navigation principale"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
          Gestion
        </p>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                clsx(
                  "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                  isActive
                    ? "bg-slate-800 text-white shadow-sm"
                    : "text-slate-400 hover:bg-slate-800/70 hover:text-white",
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={clsx(
                      "h-[18px] w-[18px] shrink-0 transition-colors",
                      isActive
                        ? "text-blue-400"
                        : "text-slate-500 group-hover:text-slate-300",
                    )}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
        <p className="px-3 pb-2 pt-4 text-[11px] font-semibold uppercase tracking-widest text-slate-500">
          Contenu
        </p>
        {CONTENT_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === "/contenu" && new URLSearchParams(search).get("tab") === item.to.split("tab=")[1];
          return (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={clsx(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400",
                isActive
                  ? "bg-slate-800 text-white shadow-sm"
                  : "text-slate-400 hover:bg-slate-800/70 hover:text-white",
              )}
            >
              {({ isActive: _ }) => (
                <>
                  <Icon
                    className={clsx(
                      "h-[18px] w-[18px] shrink-0 transition-colors",
                      isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300",
                    )}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-800 text-xs font-semibold text-slate-200 ring-1 ring-white/10">
            {initials(user?.displayName)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">
              {user?.displayName ?? "Administrateur"}
            </p>
            <p className="truncate text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">Session administrateur</p>
      </div>
    </div>
  );
}

export function AppLayout() {
  const { user, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const tab = new URLSearchParams(useLocation().search).get("tab");
  const CONTENT_TITLES: Record<string, string> = {
    profile: "Profil",
    skills: "Compétences",
    projects: "Projets",
    services: "Services",
    certifications: "Certifications",
    timeline: "Parcours",
    method: "Méthode",
    softSkills: "Soft skills",
    ui: "Textes UI",
    raw: "JSON brut",
  };
  const title =
    pathname === "/contenu" && tab && CONTENT_TITLES[tab]
      ? CONTENT_TITLES[tab]
      : (PAGE_TITLES[pathname] ?? "Administration");

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 20);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const panel = drawerRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-900 focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        Aller au contenu principal
      </a>

      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <SidebarContent user={user} />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-slate-950/60"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div
            ref={drawerRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation mobile"
            className="relative h-full w-64 max-w-[85vw] shadow-2xl"
          >
            <SidebarContent
              user={user}
              mobile
              onClose={() => setMobileOpen(false)}
              onNavigate={() => setMobileOpen(false)}
              closeButtonRef={closeButtonRef}
            />
          </div>
        </div>
      )}

      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 lg:hidden"
              aria-label="Ouvrir la navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="min-w-0 flex-1">
              <p className="hidden text-[11px] font-semibold uppercase tracking-widest text-slate-400 lg:block">
                Administration
              </p>
              <p className="truncate text-sm font-semibold text-slate-900">{title}</p>
            </div>

            <a
              href={PUBLIC_SITE_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 sm:inline-flex"
            >
              Voir le site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <div className="hidden text-right md:block">
                <p className="max-w-[180px] truncate text-sm font-medium text-slate-900">
                  {user?.displayName}
                </p>
                <p className="max-w-[180px] truncate text-xs text-slate-500">
                  {user?.email}
                </p>
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 md:hidden">
                {initials(user?.displayName)}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                icon={<LogOut className="h-4 w-4" aria-hidden="true" />}
                aria-label="Se déconnecter"
              >
                <span className="hidden sm:inline">Déconnexion</span>
              </Button>
            </div>
          </div>
        </header>

        <main
          id="main"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8 lg:py-8"
        >
          <Outlet />
        </main>

        <footer className="border-t border-slate-200 px-4 py-4 text-center text-xs text-slate-400 sm:px-6 lg:px-8">
          Portfolio Admin · Interface d'administration
        </footer>
      </div>
    </div>
  );
}
