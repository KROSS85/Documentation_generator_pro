import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  fileName: text("file_name").notNull(),
  fileContent: text("file_content").notNull(),
  fileSize: integer("file_size").notNull(),
  analysisResults: jsonb("analysis_results"),
  generationSettings: jsonb("generation_settings").notNull(),
  generatedPackages: jsonb("generated_packages"),
  status: text("status").notNull().default("uploading"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const analysisResults = pgTable("analysis_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  complexity: text("complexity").notNull(),
  performance: text("performance").notNull(),
  marketDemand: text("market_demand").notNull(),
  suggestedPrice: text("suggested_price").notNull(),
  features: jsonb("features").notNull(),
  marketplaceCompatibility: jsonb("marketplace_compatibility").notNull(),
  seoKeywords: jsonb("seo_keywords").notNull(),
  createdAt: timestamp("created_at").default(sql`now()`),
});

export const generationTasks = pgTable("generation_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  taskType: text("task_type").notNull(),
  status: text("status").notNull().default("pending"),
  progress: integer("progress").notNull().default(0),
  result: jsonb("result"),
  createdAt: timestamp("created_at").default(sql`now()`),
  updatedAt: timestamp("updated_at").default(sql`now()`),
});

export const outputPackages = pgTable("output_packages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  projectId: varchar("project_id").notNull().references(() => projects.id),
  marketplace: text("marketplace").notNull(),
  packageData: jsonb("package_data").notNull(),
  files: jsonb("files").notNull(),
  isReady: boolean("is_ready").notNull().default(false),
  createdAt: timestamp("created_at").default(sql`now()`),
});

// Insert schemas
export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAnalysisSchema = createInsertSchema(analysisResults).omit({
  id: true,
  createdAt: true,
});

export const insertGenerationTaskSchema = createInsertSchema(generationTasks).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOutputPackageSchema = createInsertSchema(outputPackages).omit({
  id: true,
  createdAt: true,
});

// Types
export type Project = typeof projects.$inferSelect;
export type InsertProject = z.infer<typeof insertProjectSchema>;
export type AnalysisResult = typeof analysisResults.$inferSelect;
export type InsertAnalysisResult = z.infer<typeof insertAnalysisSchema>;
export type GenerationTask = typeof generationTasks.$inferSelect;
export type InsertGenerationTask = z.infer<typeof insertGenerationTaskSchema>;
export type OutputPackage = typeof outputPackages.$inferSelect;
export type InsertOutputPackage = z.infer<typeof insertOutputPackageSchema>;
