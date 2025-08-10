import { AnalysisData, GenerationTask } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProgressBar } from "./ProgressBar";
import { Search, Code, Zap, TrendingUp, DollarSign, Target, CheckCircle, Cpu, AlertCircle } from "lucide-react";

interface AnalysisResultsProps {
  analysis: AnalysisData | null;
  generationTasks: GenerationTask[];
  isLoading: boolean;
}

export function AnalysisResults({ analysis, generationTasks, isLoading }: AnalysisResultsProps) {
  if (isLoading) {
    return (
      <div className="flex-1 bg-slate-900 p-6 overflow-y-auto">
        <div className="space-y-6">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="flex-1 bg-slate-900 p-6 overflow-y-auto">
        <div className="space-y-6">
          <div className="flex items-center justify-center h-64 text-slate-400">
            <div className="text-center">
              <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Upload a file to see analysis results</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-900 p-6 overflow-y-auto">
      <div className="space-y-6">
        
        {/* Analysis Results Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-50 flex items-center">
            <Search className="w-6 h-6 mr-2 text-blue-400" />
            Analysis Results
          </h2>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
            <span>Analysis Complete</span>
          </div>
        </div>

        {/* Effect Overview Card */}
        <Card className="bg-slate-800 border-slate-700 animate-fade-in">
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-50">Visual Effect Analysis</h3>
                <p className="text-slate-400 text-sm">Advanced JavaScript Effect</p>
              </div>
              <span className="bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-sm font-medium">
                High Potential
              </span>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Code className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-medium text-slate-300">Complexity</span>
                </div>
                <p className="text-xl font-bold text-slate-50">{analysis.complexity}</p>
                <p className="text-xs text-slate-400">Advanced features</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span className="text-sm font-medium text-slate-300">Performance</span>
                </div>
                <p className="text-xl font-bold text-slate-50">{analysis.performance}</p>
                <p className="text-xs text-slate-400">Mid-range+ devices</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium text-slate-300">Market Demand</span>
                </div>
                <p className="text-xl font-bold text-slate-50">{analysis.marketDemand}</p>
                <p className="text-xs text-slate-400">Trending category</p>
              </div>
              
              <div className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-2">
                  <DollarSign className="w-4 h-4 text-violet-400" />
                  <span className="text-sm font-medium text-slate-300">Suggested Price</span>
                </div>
                <p className="text-xl font-bold text-slate-50">{analysis.suggestedPrice}</p>
                <p className="text-xs text-slate-400">Individual license</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Target Marketplaces */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-50 flex items-center">
              <Target className="w-5 h-5 mr-2 text-violet-400" />
              Target Marketplaces
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analysis.marketplaceCompatibility.map((marketplace, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${marketplace.ready ? 'bg-emerald-400' : 'bg-amber-400'}`}></div>
                    <span className="font-medium text-slate-200">{marketplace.marketplace}</span>
                    <span className="text-sm text-slate-400">{marketplace.category}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`font-semibold ${marketplace.match >= 90 ? 'text-emerald-400' : marketplace.match >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
                      {marketplace.match}% match
                    </span>
                    {marketplace.ready ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-400" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Content Generation Progress */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-50 flex items-center">
              <Cpu className="w-5 h-5 mr-2 text-blue-400" />
              AI Content Generator
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {generationTasks.map((task) => {
                const taskConfig = {
                  marketing_copy: { label: "Generating marketing copy...", icon: "edit-3", color: "blue" },
                  installation_guides: { label: "Creating installation guides...", icon: "book-open", color: "emerald" },
                  seo_optimization: { label: "SEO optimization...", icon: "search", color: "amber" },
                  video_scripts: { label: "Video script generation...", icon: "video", color: "purple" }
                };

                const config = taskConfig[task.taskType as keyof typeof taskConfig] || 
                  { label: task.taskType, icon: "file", color: "blue" };

                return (
                  <ProgressBar
                    key={task.id}
                    progress={task.progress}
                    label={config.label}
                    icon={config.icon}
                    color={config.color}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Featured Analysis */}
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-50 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2 text-emerald-400" />
              Key Features Detected
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {analysis.features.map((feature, index) => (
                <div key={index} className="bg-slate-700/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    <span className="font-medium text-slate-200">{feature.name}</span>
                  </div>
                  <p className="text-sm text-slate-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
