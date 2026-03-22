import { pgTable, text, serial, integer, real, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const resumeAnalysesTable = pgTable("resume_analyses", {
  id: serial("id").primaryKey(),
  jobRole: text("job_role").notNull(),
  fileName: text("file_name").notNull(),
  resumeText: text("resume_text").notNull(),
  careerReadinessScore: integer("career_readiness_score").notNull(),
  matchPercentage: real("match_percentage").notNull(),
  resumeSections: jsonb("resume_sections").notNull(),
  matchedSkills: jsonb("matched_skills").notNull(),
  missingSkills: jsonb("missing_skills").notNull(),
  skillGaps: jsonb("skill_gaps").notNull(),
  atsFeedback: jsonb("ats_feedback").notNull(),
  aiResumeFeedback: text("ai_resume_feedback").notNull(),
  actionVerbSuggestions: jsonb("action_verb_suggestions").notNull(),
  learningRoadmap: jsonb("learning_roadmap").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertResumeAnalysisSchema = createInsertSchema(resumeAnalysesTable).omit({ id: true, createdAt: true });
export type InsertResumeAnalysis = z.infer<typeof insertResumeAnalysisSchema>;
export type ResumeAnalysis = typeof resumeAnalysesTable.$inferSelect;
