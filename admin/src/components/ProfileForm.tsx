import { useEffect, useState } from "react";
import type { ProfileContent } from "../types";
import { isRecord } from "../lib/content";
import { initials } from "../lib/format";
import { TextAreaField, TextField } from "./ui";

interface ProfileFormProps {
  profile: ProfileContent;
  onChange: (field: string, value: string) => void;
  disabled?: boolean;
}

const text = (value: unknown): string => (typeof value === "string" ? value : "");

export function ProfileForm({ profile, onChange, disabled = false }: ProfileFormProps) {
  const avatarKey = "avatar" in profile && !("avatarUrl" in profile) ? "avatar" : "avatarUrl";
  const avatarUrl = text(profile[avatarKey]);
  const [avatarFailed, setAvatarFailed] = useState(false);

  // Certaines versions de l'API regroupent les liens sous `socials`.
  const socials = isRecord(profile.socials) ? profile.socials : null;
  const socialValue = (key: string): string => {
    const nested = socials?.[key];
    if (typeof nested === "string" && nested.trim().length > 0) return nested;
    return text(profile[key]);
  };

  useEffect(() => {
    setAvatarFailed(false);
  }, [avatarUrl]);

  return (
    <div className="space-y-5 p-5">
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        Ces informations constituent l'en-tête du site public : identité,
        présentation et liens de contact.
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          label="Nom complet"
          name="name"
          autoComplete="name"
          placeholder="Prénom Nom"
          value={text(profile.name)}
          onChange={(event) => onChange("name", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="Titre professionnel"
          name="title"
          placeholder="Développeur backend"
          value={text(profile.title)}
          onChange={(event) => onChange("title", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="Localisation"
          name="location"
          placeholder="Ville, pays"
          value={text(profile.location)}
          onChange={(event) => onChange("location", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="Téléphone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+227 00 00 00 00"
          value={text(profile.phone)}
          onChange={(event) => onChange("phone", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="Adresse e-mail"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="vous@exemple.com"
          value={socialValue("email")}
          onChange={(event) => onChange("email", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="WhatsApp"
          name="whatsapp"
          type="tel"
          inputMode="tel"
          placeholder="+227 00 00 00 00"
          value={socialValue("whatsapp")}
          onChange={(event) => onChange("whatsapp", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="GitHub"
          name="github"
          type="url"
          placeholder="https://github.com/utilisateur"
          value={socialValue("github")}
          onChange={(event) => onChange("github", event.target.value)}
          disabled={disabled}
        />
        <TextField
          label="LinkedIn"
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/in/utilisateur"
          value={socialValue("linkedin")}
          onChange={(event) => onChange("linkedin", event.target.value)}
          disabled={disabled}
        />
        <div className="sm:col-span-2">
          <TextAreaField
            label="Biographie"
            name="bio"
            rows={5}
            placeholder="Quelques phrases de présentation…"
            hint="Texte affiché dans la section « À propos » du portfolio."
            value={text(profile.bio)}
            onChange={(event) => onChange("bio", event.target.value)}
            disabled={disabled}
          />
        </div>
        <div className="sm:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-lg font-semibold text-slate-500">
              {avatarUrl && !avatarFailed ? (
                <img
                  src={avatarUrl}
                  alt="Aperçu de l'avatar"
                  className="h-full w-full object-cover"
                  onError={() => setAvatarFailed(true)}
                />
              ) : (
                <span aria-hidden="true">{initials(text(profile.name))}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <TextField
                label="Avatar (URL)"
                name="avatarUrl"
                type="url"
                placeholder="https://…/avatar.jpg"
                hint="URL absolue ou chemin relatif vers l'image, par exemple /images/avatar.jpg."
                value={avatarUrl}
                onChange={(event) => onChange(avatarKey, event.target.value)}
                disabled={disabled}
              />
              <TextField
                label="CV (URL)"
                name="cvUrl"
                type="url"
                placeholder="/cv_koffi_levis_akalete.pdf"
                hint="URL absolue ou chemin relatif vers le CV, par exemple /cv_koffi_levis_akalete.pdf."
                value={text(profile.cvUrl)}
                onChange={(event) => onChange("cvUrl", event.target.value)}
                disabled={disabled}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
