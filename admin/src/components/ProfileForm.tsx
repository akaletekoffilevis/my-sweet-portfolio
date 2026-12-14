import { useEffect, useState } from "react";
import type { ProfileContent } from "../types";
import { isRecord } from "../lib/content";
import { initials } from "../lib/format";
import { TextField, TextAreaField } from "./ui";
import { FileUploadField } from "./FileUploadField";

interface ProfileFormProps {
  fr: ProfileContent;
  en: ProfileContent;
  onChange: (fr: ProfileContent, en: ProfileContent) => void;
  disabled?: boolean;
}

const text = (value: unknown): string => (typeof value === "string" ? value : "");

export function ProfileForm({ fr, en, onChange }: ProfileFormProps) {
  const socialsFr = isRecord(fr.socials) ? fr.socials : null;
  const socialValue = (profile: ProfileContent, socials: Record<string, unknown> | null, key: string): string => {
    const nested = socials?.[key];
    if (typeof nested === "string" && nested.trim().length > 0) return nested;
    return text(profile[key]);
  };

  const avatarKeyFr = "avatar" in fr && !("avatarUrl" in fr) ? "avatar" : "avatarUrl";
  const avatarKeyEn = "avatar" in en && !("avatarUrl" in en) ? "avatar" : "avatarUrl";
  const avatarUrlFr = text(fr[avatarKeyFr]);
  const avatarUrlEn = text(en[avatarKeyEn]);

  const [avatarFailedFr, setAvatarFailedFr] = useState(false);
  const [avatarFailedEn, setAvatarFailedEn] = useState(false);
  useEffect(() => setAvatarFailedFr(false), [avatarUrlFr]);
  useEffect(() => setAvatarFailedEn(false), [avatarUrlEn]);

  const setFr = (field: string, value: string) => {
    const socialFields = new Set(["email", "github", "linkedin", "whatsapp"]);
    const socials = isRecord(fr.socials) ? fr.socials : null;
    const nextProfile =
      socials && socialFields.has(field)
        ? { ...fr, socials: { ...socials, [field]: value } }
        : { ...fr, [field]: value };
    onChange(nextProfile, en);
  };
  const setEn = (field: string, value: string) => {
    const socialFields = new Set(["email", "github", "linkedin", "whatsapp"]);
    const socials = isRecord(en.socials) ? en.socials : null;
    const nextProfile =
      socials && socialFields.has(field)
        ? { ...en, socials: { ...socials, [field]: value } }
        : { ...en, [field]: value };
    onChange(fr, nextProfile);
  };
  const setBoth = (field: string, value: string) => {
    const socialFields = new Set(["email", "github", "linkedin", "whatsapp"]);
    const socialsFr = isRecord(fr.socials) ? fr.socials : null;
    const socialsEn = isRecord(en.socials) ? en.socials : null;
    const nextFr =
      socialsFr && socialFields.has(field)
        ? { ...fr, socials: { ...socialsFr, [field]: value } }
        : { ...fr, [field]: value };
    const nextEn =
      socialsEn && socialFields.has(field)
        ? { ...en, socials: { ...socialsEn, [field]: value } }
        : { ...en, [field]: value };
    onChange(nextFr, nextEn);
  };

  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
        Ces informations constituent l'en-tête du site public : identité, présentation et liens de contact.
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Nom complet (FR)" name="nameFr" value={text(fr.name)} onChange={(e) => setFr("name", e.target.value)} />
        <TextField label="Nom complet (EN)" name="nameEn" value={text(en.name)} onChange={(e) => setEn("name", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Titre professionnel (FR)" name="titleFr" value={text(fr.title)} onChange={(e) => setFr("title", e.target.value)} />
        <TextField label="Titre professionnel (EN)" name="titleEn" value={text(en.title)} onChange={(e) => setEn("title", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Localisation (FR)" name="locationFr" value={text(fr.location)} onChange={(e) => setFr("location", e.target.value)} />
        <TextField label="Localisation (EN)" name="locationEn" value={text(en.location)} onChange={(e) => setEn("location", e.target.value)} />
      </div>
      <TextField label="Téléphone (partagé)" name="phone" type="tel" value={text(fr.phone)} onChange={(e) => setBoth("phone", e.target.value)} />

      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="Adresse e-mail (partagée)" name="email" type="email" value={socialValue(fr, socialsFr, "email")} onChange={(e) => setBoth("email", e.target.value)} />
        <TextField label="WhatsApp (partagé)" name="whatsapp" type="tel" value={socialValue(fr, socialsFr, "whatsapp")} onChange={(e) => setBoth("whatsapp", e.target.value)} />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <TextField label="GitHub (partagé)" name="github" type="url" value={socialValue(fr, socialsFr, "github")} onChange={(e) => setBoth("github", e.target.value)} />
        <TextField label="LinkedIn (partagé)" name="linkedin" type="url" value={socialValue(fr, socialsFr, "linkedin")} onChange={(e) => setBoth("linkedin", e.target.value)} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <TextAreaField label="Biographie (FR)" name="bioFr" rows={5} value={text(fr.bio)} onChange={(e) => setFr("bio", e.target.value)} />
        <TextAreaField label="Biographie (EN)" name="bioEn" rows={5} value={text(en.bio)} onChange={(e) => setEn("bio", e.target.value)} />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-lg font-semibold text-slate-500">
              {avatarUrlFr && !avatarFailedFr ? (
                <img src={avatarUrlFr} alt="Aperçu" className="h-full w-full object-cover" onError={() => setAvatarFailedFr(true)} />
              ) : (
                <span aria-hidden="true">{initials(text(fr.name))}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <FileUploadField label="Avatar" value={avatarUrlFr} onChange={(url) => setFr(avatarKeyFr, url)} accept="image/*" hint="Image de profil (JPG, PNG, WebP)." preview="image" />
            </div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-slate-200 bg-slate-100 text-lg font-semibold text-slate-500">
              {avatarUrlEn && !avatarFailedEn ? (
                <img src={avatarUrlEn} alt="Aperçu" className="h-full w-full object-cover" onError={() => setAvatarFailedEn(true)} />
              ) : (
                <span aria-hidden="true">{initials(text(en.name))}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <FileUploadField label="Avatar (EN)" value={avatarUrlEn} onChange={(url) => setEn(avatarKeyEn, url)} accept="image/*" hint="Image de profil (JPG, PNG, WebP)." preview="image" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <FileUploadField label="CV (FR)" value={text(fr.cvUrl)} onChange={(url) => setFr("cvUrl", url)} accept=".pdf,application/pdf" hint="Fichier PDF du CV." preview="none" />
        <FileUploadField label="CV (EN)" value={text(en.cvUrl)} onChange={(url) => setEn("cvUrl", url)} accept=".pdf,application/pdf" hint="Fichier PDF du CV." preview="none" />
      </div>
    </div>
  );
}
