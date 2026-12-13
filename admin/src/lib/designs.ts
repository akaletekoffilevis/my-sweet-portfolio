import type { DesignId } from "../types";

export interface DesignDefinition {
  id: DesignId;
  letter: "A" | "B";
  name: string;
  tagline: string;
  description: string;
  traits: string[];
}

export const DESIGNS: DesignDefinition[] = [
  {
    id: "editorial",
    letter: "A",
    name: "Éditorial",
    tagline: "Sobre, typographique, intemporel.",
    description:
      "Une mise en page proche de la presse : grande typographie, beaucoup de blanc, palette neutre et hiérarchie très lisible.",
    traits: ["Typographie serif", "Palette neutre", "Mise en page aérée"],
  },
  {
    id: "playful",
    letter: "B",
    name: "Playful",
    tagline: "Coloré, arrondi, expressif.",
    description:
      "Une interface plus vivante : formes arrondies, accents colorés et micro-interactions, sans sacrifier la lisibilité.",
    traits: ["Formes arrondies", "Accents colorés", "Ton dynamique"],
  },
];

export const getDesign = (id: DesignId): DesignDefinition =>
  DESIGNS.find((design) => design.id === id) ?? DESIGNS[0];

export const designLabel = (id: DesignId): string => {
  const design = getDesign(id);
  return `Design ${design.letter} — ${design.name}`;
};
