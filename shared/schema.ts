import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, json } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const cardAnalyses = pgTable("card_analyses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  imageUrl: text("image_url").notNull(),
  overallGrade: real("overall_grade").notNull(),
  cornersScore: real("corners_score").notNull(),
  edgesScore: real("edges_score").notNull(),
  centeringScore: real("centering_score").notNull(),
  surfaceScore: real("surface_score").notNull(),
  gradeDescription: text("grade_description").notNull(),
  analysisDetails: json("analysis_details").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`).notNull(),
});

export const psaCertificates = pgTable("psa_certificates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  certNumber: varchar("cert_number").notNull().unique(),
  grade: integer("grade"),
  cardDetails: json("card_details").notNull(),
  verifiedAt: timestamp("verified_at").default(sql`now()`).notNull(),
});

export const insertCardAnalysisSchema = createInsertSchema(cardAnalyses).omit({
  id: true,
  createdAt: true,
});

export const insertPsaCertificateSchema = createInsertSchema(psaCertificates).omit({
  id: true,
  verifiedAt: true,
});

export type InsertCardAnalysis = z.infer<typeof insertCardAnalysisSchema>;
export type CardAnalysis = typeof cardAnalyses.$inferSelect;
export type InsertPsaCertificate = z.infer<typeof insertPsaCertificateSchema>;
export type PsaCertificate = typeof psaCertificates.$inferSelect;
