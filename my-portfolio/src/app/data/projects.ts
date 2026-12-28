// Die Inhalte liegen in src/content/site.json und werden über das CMS (Ordner /cms) bearbeitet.
import site from "../../content/site.json";
import orangeBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_orange.png";
import blueBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_blau.png";
import redBeanie from "../../imports/3d_Cartoon_MB_redBeanie.png";
import greenBeanie from "../../imports/3d_Cartoon_MB_Beanieonly_green.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: string;
  category: string;
  comingSoon?: boolean;
  link?: string;
  links?: { url: string; label: string }[];
  tools?: string[];
  role?: string;
  client?: string;
  duration?: string;
  fullDescription?: {
    overview: string;
    challenge?: string;
    solution?: string;
    results?: string;
  };
  additionalImages?: string[];
  videos?: { url: string; title: string; type: string }[];
  collaborators?: Array<string | { name: string; url: string }>;
}

export interface Category {
  key: string;
  /** Name in der Menüleiste */
  label: string;
  /** Überschrift der Kategorieseite */
  title: string;
  description: string;
  color: string;
  beanie: string;
  /** "gallery" = grosses Foto-Layout, "standard" = Projektseite mit Text */
  layout: string;
  visible: boolean;
  projects: Project[];
}

export const beanies: Record<string, string> = {
  orange: orangeBeanie,
  blue: blueBeanie,
  red: redBeanie,
  green: greenBeanie,
};

export const categories: Category[] = (site.categories as Category[]).filter(
  (category) => category.visible,
);

export const skills: string[] = site.skills;

export function findCategory(key: string | undefined) {
  return categories.find((category) => category.key === key);
}
