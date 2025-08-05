import { type CardAnalysis, type InsertCardAnalysis, type PsaCertificate, type InsertPsaCertificate } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Card Analysis methods
  createCardAnalysis(analysis: InsertCardAnalysis): Promise<CardAnalysis>;
  getCardAnalysis(id: string): Promise<CardAnalysis | undefined>;
  getRecentAnalyses(limit?: number): Promise<CardAnalysis[]>;

  // PSA Certificate methods
  createPsaCertificate(cert: InsertPsaCertificate): Promise<PsaCertificate>;
  getPsaCertificate(certNumber: string): Promise<PsaCertificate | undefined>;
}

export class MemStorage implements IStorage {
  private cardAnalyses: Map<string, CardAnalysis>;
  private psaCertificates: Map<string, PsaCertificate>;

  constructor() {
    this.cardAnalyses = new Map();
    this.psaCertificates = new Map();
  }

  async createCardAnalysis(insertAnalysis: InsertCardAnalysis): Promise<CardAnalysis> {
    const id = randomUUID();
    const analysis: CardAnalysis = { 
      ...insertAnalysis, 
      id,
      createdAt: new Date()
    };
    this.cardAnalyses.set(id, analysis);
    return analysis;
  }

  async getCardAnalysis(id: string): Promise<CardAnalysis | undefined> {
    return this.cardAnalyses.get(id);
  }

  async getRecentAnalyses(limit = 10): Promise<CardAnalysis[]> {
    return Array.from(this.cardAnalyses.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
      .slice(0, limit);
  }

  async createPsaCertificate(insertCert: InsertPsaCertificate): Promise<PsaCertificate> {
    const id = randomUUID();
    const cert: PsaCertificate = { 
      ...insertCert, 
      id,
      grade: insertCert.grade ?? null,
      verifiedAt: new Date()
    };
    this.psaCertificates.set(insertCert.certNumber, cert);
    return cert;
  }

  async getPsaCertificate(certNumber: string): Promise<PsaCertificate | undefined> {
    return this.psaCertificates.get(certNumber);
  }
}

export const storage = new MemStorage();
