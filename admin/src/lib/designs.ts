import type { DesignId } from "../types";

export interface DesignDefinition {
  id: DesignId;
  letter: string;
  name: string;
  tagline: string;
  description: string;
  traits: string[];
}

export const DESIGNS: DesignDefinition[] = [
  {
    id: "playful",
    letter: "A",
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
