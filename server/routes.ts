import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertAnalysisSchema, insertGenerationTaskSchema, insertOutputPackageSchema } from "@shared/schema";
import multer from "multer";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Upload and create project
  app.post("/api/projects", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const { generationSettings } = req.body;
      
      const projectData = {
        name: req.file.originalname.replace(/\.[^/.]+$/, ""),
        fileName: req.file.originalname,
        fileContent: req.file.buffer.toString('utf8'),
        fileSize: req.file.size,
        generationSettings: JSON.parse(generationSettings || '{}'),
        status: "analyzing"
      };

      const validatedData = insertProjectSchema.parse(projectData);
      const project = await storage.createProject(validatedData);

      // Start analysis process
      setTimeout(async () => {
        await performAnalysis(project.id);
      }, 100);

      res.json(project);
    } catch (error) {
      console.error("Error creating project:", error);
      res.status(500).json({ message: "Failed to create project" });
    }
  });

  // Get project
  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ message: "Failed to get project" });
    }
  });

  // Get analysis results
  app.get("/api/projects/:id/analysis", async (req, res) => {
    try {
      const analysis = await storage.getAnalysisResultByProjectId(req.params.id);
      if (!analysis) {
        return res.status(404).json({ message: "Analysis not found" });
      }
      res.json(analysis);
    } catch (error) {
      res.status(500).json({ message: "Failed to get analysis" });
    }
  });

  // Get generation tasks
  app.get("/api/projects/:id/tasks", async (req, res) => {
    try {
      const tasks = await storage.getGenerationTasksByProjectId(req.params.id);
      res.json(tasks);
    } catch (error) {
      res.status(500).json({ message: "Failed to get generation tasks" });
    }
  });

  // Get output packages
  app.get("/api/projects/:id/packages", async (req, res) => {
    try {
      const packages = await storage.getOutputPackagesByProjectId(req.params.id);
      res.json(packages);
    } catch (error) {
      res.status(500).json({ message: "Failed to get output packages" });
    }
  });

  // Start generation process
  app.post("/api/projects/:id/generate", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }

      await storage.updateProject(req.params.id, { status: "generating" });
      
      // Start generation process
      setTimeout(async () => {
        await performGeneration(req.params.id);
      }, 100);

      res.json({ message: "Generation started" });
    } catch (error) {
      res.status(500).json({ message: "Failed to start generation" });
    }
  });

  // Export package
  app.get("/api/projects/:id/export/:format", async (req, res) => {
    try {
      const { format } = req.params;
      const packages = await storage.getOutputPackagesByProjectId(req.params.id);
      
      if (format === "zip") {
        // Return ZIP file
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', 'attachment; filename="documentation-package.zip"');
        res.send(Buffer.from("ZIP content would be generated here"));
      } else if (format === "pdf") {
        // Return PDF file
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="documentation.pdf"');
        res.send(Buffer.from("PDF content would be generated here"));
      } else {
        res.status(400).json({ message: "Invalid export format" });
      }
    } catch (error) {
      res.status(500).json({ message: "Failed to export" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

// Analysis simulation
async function performAnalysis(projectId: string) {
  try {
    const project = await storage.getProject(projectId);
    if (!project) return;

    // Simulate code analysis
    const analysisData = {
      projectId,
      complexity: "High",
      performance: "Medium",
      marketDemand: "HIGH",
      suggestedPrice: "$35-50",
      features: [
        { name: "3D DNA Helix Animation", description: "Advanced mathematical modeling for realistic DNA structure" },
        { name: "Particle System", description: "Dynamic particle effects for enhanced visual appeal" },
        { name: "Customizable Colors", description: "Full color customization with preset palettes" },
        { name: "Responsive Design", description: "Automatic adaptation to different screen sizes" }
      ],
      marketplaceCompatibility: [
        { marketplace: "CodeCanyon", match: 96, category: "Text Effects", ready: true },
        { marketplace: "MotionElements", match: 94, category: "Motion Graphics", ready: true },
        { marketplace: "VideoHive", match: 89, category: "After Effects", ready: true },
        { marketplace: "ThemeForest", match: 67, category: "needs CSS wrapper", ready: false }
      ],
      seoKeywords: ["DNA", "helix", "biology", "animation", "3D", "particles", "organic", "science"]
    };

    await storage.createAnalysisResult(analysisData);
    await storage.updateProject(projectId, { status: "analyzed" });
  } catch (error) {
    console.error("Analysis failed:", error);
    await storage.updateProject(projectId, { status: "error" });
  }
}

// Generation simulation
async function performGeneration(projectId: string) {
  const tasks = [
    { taskType: "marketing_copy", name: "Generating marketing copy..." },
    { taskType: "installation_guides", name: "Creating installation guides..." },
    { taskType: "seo_optimization", name: "SEO optimization..." },
    { taskType: "video_scripts", name: "Video script generation..." }
  ];

  try {
    // Create generation tasks
    for (const task of tasks) {
      await storage.createGenerationTask({
        projectId,
        taskType: task.taskType,
        status: "running",
        progress: 0
      });
    }

    // Simulate progress updates
    const taskIds = await storage.getGenerationTasksByProjectId(projectId);
    
    for (let i = 0; i < taskIds.length; i++) {
      const task = taskIds[i];
      
      // Simulate progress
      for (let progress = 10; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 500));
        await storage.updateGenerationTask(task.id, { progress });
      }
      
      await storage.updateGenerationTask(task.id, { 
        status: "completed",
        result: { content: "Generated content would be here" }
      });
    }

    // Create output packages
    const marketplaces = ["CodeCanyon", "MotionElements", "VideoHive", "WordPress"];
    
    for (const marketplace of marketplaces) {
      await storage.createOutputPackage({
        projectId,
        marketplace,
        packageData: {
          name: `${marketplace} Package`,
          description: `Documentation package for ${marketplace}`,
          files: ["README.md", "preview.html", "documentation.pdf"]
        },
        files: {
          "README.md": "Generated README content",
          "preview.html": "Generated preview HTML",
          "documentation.pdf": "Generated documentation"
        },
        isReady: true
      });
    }

    await storage.updateProject(projectId, { status: "completed" });
  } catch (error) {
    console.error("Generation failed:", error);
    await storage.updateProject(projectId, { status: "error" });
  }
}
