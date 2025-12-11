import { z } from "zod";

// Person model - represents each person to rate
export interface Person {
  id: number;
  name: string;
  isVip: boolean;
}

// Rating model - stores ratings for each person
export interface Rating {
  id: string;
  personId: number;
  appearance: number;
  humor: number;
  intelligence: number;
  personality: number;
  comment: string;
  createdAt: string;
}

// Insert rating schema for validation
export const insertRatingSchema = z.object({
  personId: z.number(),
  appearance: z.number().min(1).max(10),
  humor: z.number().min(1).max(10),
  intelligence: z.number().min(1).max(10),
  personality: z.number().min(1).max(10),
  comment: z.string().optional().default(""),
});

export type InsertRating = z.infer<typeof insertRatingSchema>;

// Person with aggregated ratings
export interface PersonWithRatings extends Person {
  averageAppearance: number;
  averageHumor: number;
  averageIntelligence: number;
  averagePersonality: number;
  overallScore: number;
  totalRatings: number;
  comments: { comment: string; createdAt: string }[];
}

// Category type for filtering
export type RatingCategory = "overall" | "appearance" | "humor" | "intelligence" | "personality";

// All persons data
export const PERSONS: Person[] = [
  // Normal persons
  { id: 1, name: "TRAVIER Axel", isVip: false },
  { id: 2, name: "VENARD Aurore", isVip: false },
  { id: 3, name: "HERVO Gladys", isVip: false },
  { id: 4, name: "JARDE Léa", isVip: false },
  { id: 5, name: "LEQUEUX-PEZARD Lyloo", isVip: false },
  { id: 6, name: "MAIGROT Zoïa", isVip: false },
  { id: 7, name: "MAITRET Elisa", isVip: false },
  { id: 8, name: "MARCHAL Jules", isVip: false },
  { id: 9, name: "MASSET Magdaléna", isVip: false },
  { id: 10, name: "MOUCHY Lilie", isVip: false },
  { id: 11, name: "MULLOT Marie", isVip: false },
  { id: 12, name: "NORMAND Eva", isVip: false },
  { id: 13, name: "PATIENT Kymia", isVip: false },
  { id: 14, name: "PAUTRAT Clarysse", isVip: false },
  { id: 15, name: "REYNIER Solène", isVip: false },
  { id: 16, name: "RIGNIER Valentin", isVip: false },
  { id: 17, name: "ARFEUX Médérik", isVip: false },
  { id: 18, name: "Theo le plus fort de la terre entiere", isVip: false },
  { id: 19, name: "BLEIN PUAUD Maël", isVip: false },
  { id: 20, name: "BOUTEILLE Manon", isVip: false },
  { id: 21, name: "CABY Maëwen", isVip: false },
  { id: 22, name: "CAILLON Séléna", isVip: false },
  { id: 23, name: "COUSSEMENT Jean-Noël", isVip: false },
  { id: 24, name: "COUTURIER Zoé", isVip: false },
  { id: 25, name: "DO RIO Maxence", isVip: false },
  { id: 26, name: "DOS SANTOS Luis", isVip: false },
  { id: 27, name: "DUCATEZ Maelle", isVip: false },
  { id: 28, name: "FERRAZ Dylan", isVip: false },
  { id: 29, name: "FUMEY Pablo", isVip: false },
  { id: 30, name: "GOMEZ Tom", isVip: false },
  // VIP persons
  { id: 31, name: "ANTHONY-GERROLDT Laure-Hélène", isVip: true },
  { id: 32, name: "BARRE Sophie", isVip: true },
  { id: 33, name: "BOUILLOUX Caroline", isVip: true },
  { id: 34, name: "CETRE Karine", isVip: true },
  { id: 35, name: "GREGOIRE", isVip: true },
  { id: 36, name: "GENTY Thibault", isVip: true },
  { id: 37, name: "GRESSIEN Laurence", isVip: true },
  { id: 38, name: "REB Sébastien", isVip: true },
  { id: 39, name: "FANNY", isVip: true },
];
