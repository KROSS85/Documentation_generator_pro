import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { FileUpload } from "@/components/FileUpload";
import { AnalysisResults } from "@/components/AnalysisResults";
import { OutputPackages } from "@/components/OutputPackages";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ExportUtils } from "@/lib/exportUtils";
import { GenerationSettings, AnalysisData, GenerationTask, OutputPackageData } from "@/types";
import { FileText, Globe, BarChart3, Brain, Cpu, CheckCircle, Clock } from "lucide-react";

export default function Home() {
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // File upload mutation
  const uploadMutation = useMutation({
    mutationFn: async ({ file, settings }: { file: File; settings: GenerationSettings }) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('generationSettings', JSON.stringify(settings));
      
      const response = await apiRequest('POST', '/api/projects', formData);
      return response.json();
    },
    onSuccess: (project) => {
      setCurrentProjectId(project.id);
      toast({
        title: "File uploaded successfully",
        description: "Analysis is now in progress...",
      });
    },
    onError: (error) => {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Generation mutation
  const generateMutation = useMutation({
    mutationFn: async (projectId: string) => {
      const response = await apiRequest('POST', `/api/projects/${projectId}/generate`);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Generation started",
        description: "Documentation is being generated...",
      });
      // Refetch tasks to see progress
      queryClient.invalidateQueries({ queryKey: ['/api/projects', currentProjectId, 'tasks'] });
    },
    onError: (error) => {
      toast({
        title: "Generation failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Queries
  const { data: project } = useQuery({
    queryKey: ['/api/projects', currentProjectId],
    enabled: !!currentProjectId,
    refetchInterval: 2000, // Poll every 2 seconds for status updates
  });

  const { data: analysis, isLoading: isAnalysisLoading } = useQuery({
    queryKey: ['/api/projects', currentProjectId, 'analysis'],
    enabled: !!currentProjectId && project?.status !== 'uploading',
    refetchInterval: (data) => data ? false : 2000, // Stop polling once we have data
  });

  const { data: generationTasks = [] } = useQuery({
    queryKey: ['/api/projects', currentProjectId, 'tasks'],
    enabled: !!currentProjectId && project?.status === 'generating',
    refetchInterval: 1000, // Poll every second during generation
  });

  const { data: outputPackages = [] } = useQuery({
    queryKey: ['/api/projects', currentProjectId, 'packages'],
    enabled: !!currentProjectId && project?.status === 'completed',
    refetchInterval: 2000,
  });

  // Auto-start generation when analysis is complete
  useState(() => {
    if (currentProjectId && project?.status === 'analyzed' && !generateMutation.isPending) {
      generateMutation.mutate(currentProjectId);
    }
  });

  const handleFileUpload = (file: File, settings: GenerationSettings) => {
    uploadMutation.mutate({ file, settings });
  };

  const handleExport = async (format: string) => {
    if (!currentProjectId) return;

    try {
      let blob: Blob;
      let filename: string;

      if (format === 'zip') {
        blob = await ExportUtils.exportAsZip(outputPackages);
        filename = 'documentation-package.zip';
      } else if (format === 'pdf') {
        blob = await ExportUtils.exportAsPDF(outputPackages);
        filename = 'documentation.pdf';
      } else if (format === 'html') {
        blob = await ExportUtils.exportAsHTML(outputPackages);
        filename = 'documentation.html';
      } else {
        // Use API endpoint for other formats
        await ExportUtils.downloadFile(`/api/projects/${currentProjectId}/export/${format}`, `documentation.${format}`);
        return;
      }

      ExportUtils.downloadBlob(blob, filename);
      
      toast({
        title: "Export successful",
        description: `Downloaded ${filename}`,
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Unable to export documentation",
        variant: "destructive",
      });
    }
  };

  const handlePreview = (packageId: string) => {
    // TODO: Implement preview modal
    toast({
      title: "Preview",
      description: "Preview functionality would open here",
    });
  };

  const handleDownload = (packageId: string) => {
    // TODO: Implement individual package download
    toast({
      title: "Download",
      description: "Individual package download would start here",
    });
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-violet-600 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-50">Documentation Generator Pro</h1>
              <p className="text-sm text-slate-400">Professional Visual Effects Documentation Suite</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors">
              <Brain className="w-4 h-4" />
              <span className="text-sm font-medium">AI Assistant</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">Multi-Lang</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors">
              <BarChart3 className="w-4 h-4" />
              <span className="text-sm font-medium">Analytics</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1 h-[calc(100vh-80px)]">
        <FileUpload 
          onFileUpload={handleFileUpload}
          isUploading={uploadMutation.isPending}
        />
        
        <AnalysisResults 
          analysis={analysis}
          generationTasks={generationTasks}
          isLoading={isAnalysisLoading || uploadMutation.isPending}
        />
        
        <OutputPackages
          packages={outputPackages}
          onExport={handleExport}
          onPreview={handlePreview}
          onDownload={handleDownload}
        />
      </div>

      {/* Footer Status Bar */}
      <footer className="bg-slate-800 border-t border-slate-700 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-slate-400">
            <span className="flex items-center">
              <Cpu className="w-4 h-4 mr-1" />
              AI Engine: Active
            </span>
            {project?.status === 'completed' && (
              <span className="flex items-center">
                <CheckCircle className="w-4 h-4 mr-1 text-emerald-400" />
                Documentation Ready
              </span>
            )}
            {project && (
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                Status: {project.status}
              </span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <span>Version 2.1.0</span>
            <span>•</span>
            <a href="#" className="hover:text-blue-400 transition-colors">Help</a>
            <span>•</span>
            <a href="#" className="hover:text-blue-400 transition-colors">API Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
