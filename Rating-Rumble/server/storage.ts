import { 
  type Rating, 
  type InsertRating, 
  type PersonWithRatings,
  PERSONS 
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createRating(rating: InsertRating): Promise<Rating>;
  getRatings(): Promise<Rating[]>;
  getRatingsByPersonId(personId: number): Promise<Rating[]>;
  getLeaderboard(): Promise<PersonWithRatings[]>;
}

export class MemStorage implements IStorage {
  private ratings: Map<string, Rating>;

  constructor() {
    this.ratings = new Map();
  }

  async createRating(insertRating: InsertRating): Promise<Rating> {
    const id = randomUUID();
    const rating: Rating = {
      ...insertRating,
      id,
      comment: insertRating.comment || "",
      createdAt: new Date().toISOString(),
    };
    this.ratings.set(id, rating);
    return rating;
  }

  async getRatings(): Promise<Rating[]> {
    return Array.from(this.ratings.values());
  }

  async getRatingsByPersonId(personId: number): Promise<Rating[]> {
    return Array.from(this.ratings.values()).filter(
      (rating) => rating.personId === personId
    );
  }

  async getLeaderboard(): Promise<PersonWithRatings[]> {
    const allRatings = await this.getRatings();
    
    return PERSONS.map((person) => {
      const personRatings = allRatings.filter((r) => r.personId === person.id);
      
      if (personRatings.length === 0) {
        return {
          ...person,
          averageAppearance: 0,
          averageHumor: 0,
          averageIntelligence: 0,
          averagePersonality: 0,
          overallScore: 0,
          totalRatings: 0,
          comments: [],
        };
      }

      const avgAppearance = personRatings.reduce((acc, r) => acc + r.appearance, 0) / personRatings.length;
      const avgHumor = personRatings.reduce((acc, r) => acc + r.humor, 0) / personRatings.length;
      const avgIntelligence = personRatings.reduce((acc, r) => acc + r.intelligence, 0) / personRatings.length;
      const avgPersonality = personRatings.reduce((acc, r) => acc + r.personality, 0) / personRatings.length;
      const overall = (avgAppearance + avgHumor + avgIntelligence + avgPersonality) / 4;

      return {
        ...person,
        averageAppearance: avgAppearance,
        averageHumor: avgHumor,
        averageIntelligence: avgIntelligence,
        averagePersonality: avgPersonality,
        overallScore: overall,
        totalRatings: personRatings.length,
        comments: personRatings
          .filter((r) => r.comment && r.comment.trim() !== "")
          .map((r) => ({ comment: r.comment, createdAt: r.createdAt })),
      };
    }).sort((a, b) => b.overallScore - a.overallScore);
  }
}

export const storage = new MemStorage();
