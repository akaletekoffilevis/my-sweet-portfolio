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
  {
    id: "minimal",
    letter: "C",
    name: "Minimal",
    tagline: "Variante minimal.",
    description: "Une déclinaison minimal du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "brutalist",
    letter: "D",
    name: "Brutalist",
    tagline: "Variante brutalist.",
    description: "Une déclinaison brutalist du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "corporate",
    letter: "E",
    name: "Corporate",
    tagline: "Variante corporate.",
    description: "Une déclinaison corporate du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "swiss",
    letter: "F",
    name: "Swiss",
    tagline: "Variante swiss.",
    description: "Une déclinaison swiss du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "magazine",
    letter: "G",
    name: "Magazine",
    tagline: "Variante magazine.",
    description: "Une déclinaison magazine du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "terminal",
    letter: "H",
    name: "Terminal",
    tagline: "Variante terminal.",
    description: "Une déclinaison terminal du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "soft",
    letter: "I",
    name: "Soft",
    tagline: "Variante soft.",
    description: "Une déclinaison soft du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "glass",
    letter: "J",
    name: "Glass",
    tagline: "Variante glass.",
    description: "Une déclinaison glass du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "retro",
    letter: "K",
    name: "Retro",
    tagline: "Variante retro.",
    description: "Une déclinaison retro du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
  {
    id: "earthy",
    letter: "L",
    name: "Earthy",
    tagline: "Variante earthy.",
    description: "Une déclinaison earthy du portfolio, avec sa propre palette et typographie.",
    traits: ["Palette dédiée", "Typographie propre", "Mise en page adaptée"],
  },
];

export const getDesign = (id: DesignId): DesignDefinition =>
  DESIGNS.find((design) => design.id === id) ?? DESIGNS[0];

export const designLabel = (id: DesignId): string => {
  const design = getDesign(id);
  return `Design ${design.letter} — ${design.name}`;
};
