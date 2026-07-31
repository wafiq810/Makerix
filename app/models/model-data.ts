export type ModelSource = "MakerWorld" | "Printables" | "Thingiverse";

export type PublicModel = {
  title: string;
  creator: string;
  source: ModelSource;
  category: string;
  url: string;
  image: string;
  summary: string;
  featured?: boolean;
};

export const publicModels: PublicModel[] = [];
export const featuredModels: PublicModel[] = [];
