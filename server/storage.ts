import { type Project, type InsertProject, type AnalysisResult, type InsertAnalysisResult, type GenerationTask, type InsertGenerationTask, type OutputPackage, type InsertOutputPackage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Projects
  createProject(project: InsertProject): Promise<Project>;
  getProject(id: string): Promise<Project | undefined>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project>;
  
  // Analysis Results
  createAnalysisResult(analysis: InsertAnalysisResult): Promise<AnalysisResult>;
  getAnalysisResultByProjectId(projectId: string): Promise<AnalysisResult | undefined>;
  
  // Generation Tasks
  createGenerationTask(task: InsertGenerationTask): Promise<GenerationTask>;
  getGenerationTasksByProjectId(projectId: string): Promise<GenerationTask[]>;
  updateGenerationTask(id: string, updates: Partial<GenerationTask>): Promise<GenerationTask>;
  
  // Output Packages
  createOutputPackage(packageData: InsertOutputPackage): Promise<OutputPackage>;
  getOutputPackagesByProjectId(projectId: string): Promise<OutputPackage[]>;
  updateOutputPackage(id: string, updates: Partial<OutputPackage>): Promise<OutputPackage>;
}

export class MemStorage implements IStorage {
  private projects: Map<string, Project> = new Map();
  private analysisResults: Map<string, AnalysisResult> = new Map();
  private generationTasks: Map<string, GenerationTask> = new Map();
  private outputPackages: Map<string, OutputPackage> = new Map();

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const project: Project = {
      ...insertProject,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.set(id, project);
    return project;
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project> {
    const existing = this.projects.get(id);
    if (!existing) throw new Error("Project not found");
    
    const updated: Project = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.projects.set(id, updated);
    return updated;
  }

  async createAnalysisResult(insertAnalysis: InsertAnalysisResult): Promise<AnalysisResult> {
    const id = randomUUID();
    const analysis: AnalysisResult = {
      ...insertAnalysis,
      id,
      createdAt: new Date(),
    };
    this.analysisResults.set(id, analysis);
    return analysis;
  }

  async getAnalysisResultByProjectId(projectId: string): Promise<AnalysisResult | undefined> {
    return Array.from(this.analysisResults.values()).find(a => a.projectId === projectId);
  }

  async createGenerationTask(insertTask: InsertGenerationTask): Promise<GenerationTask> {
    const id = randomUUID();
    const task: GenerationTask = {
      ...insertTask,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.generationTasks.set(id, task);
    return task;
  }

  async getGenerationTasksByProjectId(projectId: string): Promise<GenerationTask[]> {
    return Array.from(this.generationTasks.values()).filter(t => t.projectId === projectId);
  }

  async updateGenerationTask(id: string, updates: Partial<GenerationTask>): Promise<GenerationTask> {
    const existing = this.generationTasks.get(id);
    if (!existing) throw new Error("Generation task not found");
    
    const updated: GenerationTask = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.generationTasks.set(id, updated);
    return updated;
  }

  async createOutputPackage(insertPackage: InsertOutputPackage): Promise<OutputPackage> {
    const id = randomUUID();
    const packageData: OutputPackage = {
      ...insertPackage,
      id,
      createdAt: new Date(),
    };
    this.outputPackages.set(id, packageData);
    return packageData;
  }

  async getOutputPackagesByProjectId(projectId: string): Promise<OutputPackage[]> {
    return Array.from(this.outputPackages.values()).filter(p => p.projectId === projectId);
  }

  async updateOutputPackage(id: string, updates: Partial<OutputPackage>): Promise<OutputPackage> {
    const existing = this.outputPackages.get(id);
    if (!existing) throw new Error("Output package not found");
    
    const updated: OutputPackage = {
      ...existing,
      ...updates,
    };
    this.outputPackages.set(id, updated);
    return updated;
  }
}

export const storage = new MemStorage();
