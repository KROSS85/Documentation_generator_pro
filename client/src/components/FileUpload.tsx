import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { FileUploadProps, GenerationSettings } from "@/types";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Settings, FileText, Globe, BarChart3, Brain } from "lucide-react";

export function FileUpload({ onFileUpload, isUploading }: FileUploadProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [settings, setSettings] = useState<GenerationSettings>({
    language: "en",
    seoLevel: "max",
    documentationStyle: "professional",
    targetMarketplaces: ["codecanyon", "motionelements", "videohive"]
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setUploadedFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/javascript': ['.js'],
      'application/javascript': ['.js']
    },
    maxFiles: 1
  });

  const handleGenerate = () => {
    if (uploadedFile) {
      onFileUpload(uploadedFile, settings);
    }
  };

  const marketplaces = [
    { id: "codecanyon", name: "CodeCanyon", match: 96 },
    { id: "motionelements", name: "MotionElements", match: 94 },
    { id: "videohive", name: "VideoHive", match: 89 },
    { id: "themeforest", name: "ThemeForest", match: 67 },
    { id: "wordpress", name: "WordPress", match: null }
  ];

  return (
    <div className="w-1/3 bg-slate-800 border-r border-slate-700 p-6 overflow-y-auto">
      <div className="space-y-6">
        
        {/* File Upload Zone */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-50 flex items-center">
            <Upload className="w-5 h-5 mr-2 text-blue-400" />
            Input Files
          </h3>
          
          <div 
            {...getRootProps()} 
            className={`border-2 border-dashed ${isDragActive ? 'border-blue-500' : 'border-slate-600'} hover:border-blue-500 rounded-xl p-8 text-center transition-colors cursor-pointer group`}
          >
            <input {...getInputProps()} />
            <div className="space-y-4">
              <div className="w-16 h-16 bg-slate-700 group-hover:bg-blue-500/20 rounded-full flex items-center justify-center mx-auto transition-colors">
                <FileText className="w-8 h-8 text-slate-400 group-hover:text-blue-400" />
              </div>
              <div>
                <p className="text-slate-300 font-medium">
                  {isDragActive ? "Drop the file here" : "Drag Visual Effect Source"}
                </p>
                <p className="text-sm text-slate-500 mt-1">Drop your .js effect file here</p>
              </div>
              <Button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium">
                Browse Files
              </Button>
            </div>
          </div>

          {/* Uploaded File Preview */}
          {uploadedFile && (
            <Card className="bg-slate-700 border-slate-600 animate-fade-in">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-200">{uploadedFile.name}</p>
                      <p className="text-xs text-slate-400">{(uploadedFile.size / 1024).toFixed(1)} KB • JavaScript</p>
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => setUploadedFile(null)}
                    className="text-slate-400 hover:text-red-400"
                  >
                    ×
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Configuration Settings */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-50 flex items-center">
            <Settings className="w-5 h-5 mr-2 text-violet-400" />
            Generation Settings
          </h3>

          <div className="space-y-4">
            {/* Language Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Language</label>
              <Select value={settings.language} onValueChange={(value) => setSettings({...settings, language: value})}>
                <SelectTrigger className="w-full bg-slate-700 border-slate-600 text-slate-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                  <SelectItem value="de">Deutsch</SelectItem>
                  <SelectItem value="zh">中文</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* SEO Level */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">SEO Optimization</label>
              <div className="flex space-x-2">
                {["basic", "max", "pro"].map((level) => (
                  <Button
                    key={level}
                    variant={settings.seoLevel === level ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSettings({...settings, seoLevel: level})}
                    className="flex-1"
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </Button>
                ))}
              </div>
            </div>

            {/* Documentation Style */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Documentation Style</label>
              <Select value={settings.documentationStyle} onValueChange={(value) => setSettings({...settings, documentationStyle: value})}>
                <SelectTrigger className="w-full bg-slate-700 border-slate-600 text-slate-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="professional">Professional</SelectItem>
                  <SelectItem value="creative">Creative</SelectItem>
                  <SelectItem value="technical">Technical</SelectItem>
                  <SelectItem value="marketing">Marketing-Focused</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Target Marketplaces */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Target Marketplaces</label>
              <div className="space-y-2">
                {marketplaces.map((marketplace) => (
                  <label key={marketplace.id} className="flex items-center space-x-3 cursor-pointer">
                    <Checkbox 
                      checked={settings.targetMarketplaces.includes(marketplace.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSettings({
                            ...settings,
                            targetMarketplaces: [...settings.targetMarketplaces, marketplace.id]
                          });
                        } else {
                          setSettings({
                            ...settings,
                            targetMarketplaces: settings.targetMarketplaces.filter(id => id !== marketplace.id)
                          });
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-slate-300">{marketplace.name}</span>
                    {marketplace.match && (
                      <span className={`text-xs px-2 py-1 rounded ${
                        marketplace.match >= 90 ? 'text-emerald-400 bg-emerald-400/20' : 
                        marketplace.match >= 70 ? 'text-amber-400 bg-amber-400/20' : 
                        'text-red-400 bg-red-400/20'
                      }`}>
                        {marketplace.match}% match
                      </span>
                    )}
                    {!marketplace.match && (
                      <span className="text-xs text-blue-400 bg-blue-400/20 px-2 py-1 rounded">
                        requires wrapper
                      </span>
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Generate Button */}
        <Button 
          onClick={handleGenerate}
          disabled={!uploadedFile || isUploading}
          className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
        >
          {isUploading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              <span>Generate Documentation</span>
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
