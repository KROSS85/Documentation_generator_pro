import { OutputPackageData } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Package, Download, Eye, Archive, FileText, Code, ShoppingCart, Video, Globe, BarChart3, TrendingUp } from "lucide-react";

interface OutputPackagesProps {
  packages: OutputPackageData[];
  onExport: (format: string) => void;
  onPreview: (packageId: string) => void;
  onDownload: (packageId: string) => void;
}

export function OutputPackages({ packages, onExport, onPreview, onDownload }: OutputPackagesProps) {
  const marketplaceIcons = {
    CodeCanyon: ShoppingCart,
    MotionElements: Video,
    VideoHive: Video,
    WordPress: Globe,
    ThemeForest: Globe
  };

  const marketplaceColors = {
    CodeCanyon: "blue",
    MotionElements: "violet", 
    VideoHive: "emerald",
    WordPress: "emerald",
    ThemeForest: "amber"
  };

  return (
    <div className="w-1/3 bg-slate-800 border-l border-slate-700 p-6 overflow-y-auto">
      <div className="space-y-6">
        
        {/* Output Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-50 flex items-center">
            <Package className="w-6 h-6 mr-2 text-violet-400" />
            Output Packages
          </h2>
          <Button 
            onClick={() => onExport("zip")}
            className="flex items-center space-x-2 px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-sm"
          >
            <Download className="w-4 h-4" />
            <span>Export All</span>
          </Button>
        </div>

        {/* Generated Packages */}
        <div className="space-y-4">
          {packages.length === 0 ? (
            <Card className="bg-slate-700 border-slate-600">
              <CardContent className="p-8 text-center">
                <Package className="w-12 h-12 mx-auto mb-4 text-slate-400 opacity-50" />
                <p className="text-slate-400">No packages generated yet</p>
                <p className="text-sm text-slate-500 mt-1">Upload a file and generate documentation to see packages here</p>
              </CardContent>
            </Card>
          ) : (
            packages.map((pkg) => {
              const IconComponent = marketplaceIcons[pkg.marketplace as keyof typeof marketplaceIcons] || Package;
              const color = marketplaceColors[pkg.marketplace as keyof typeof marketplaceColors] || "blue";
              
              return (
                <Card key={pkg.id} className={`bg-slate-700 border-slate-600 hover:border-${color}-500 transition-colors`}>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 bg-${color}-500/20 rounded-lg flex items-center justify-center`}>
                          <IconComponent className={`w-5 h-5 text-${color}-400`} />
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-200">{pkg.marketplace}</h4>
                          <p className="text-xs text-slate-400">
                            {pkg.isReady ? "Ready for upload" : "Processing..."}
                          </p>
                        </div>
                      </div>
                      <span className={`w-2 h-2 rounded-full ${pkg.isReady ? 'bg-emerald-400' : 'bg-amber-400'}`}></span>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      {Object.keys(pkg.files).map((fileName) => (
                        <div key={fileName} className="flex items-center justify-between text-sm">
                          <span className="text-slate-300 flex items-center">
                            <FileText className="w-3 h-3 mr-2" />
                            {fileName}
                          </span>
                          {pkg.isReady ? (
                            <Eye className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <div className="w-3 h-3 animate-spin rounded-full border-2 border-amber-400 border-t-transparent"></div>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        variant="default"
                        size="sm"
                        onClick={() => onPreview(pkg.id)}
                        disabled={!pkg.isReady}
                        className={`flex-1 bg-${color}-600 hover:bg-${color}-700 text-white`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        Preview
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDownload(pkg.id)}
                        disabled={!pkg.isReady}
                        className="flex-1 bg-slate-600 hover:bg-slate-500 text-slate-200 border-slate-500"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>

        {/* Export Options */}
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader>
            <CardTitle className="font-medium text-slate-200 flex items-center">
              <Download className="w-5 h-5 mr-2 text-blue-400" />
              Export Options
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button
                variant="outline"
                onClick={() => onExport("zip")}
                className="w-full flex items-center justify-between p-3 bg-slate-600 hover:bg-blue-600 border-slate-500 text-left"
              >
                <div className="flex items-center space-x-3">
                  <Archive className="w-4 h-4 text-slate-300" />
                  <span className="text-sm font-medium text-slate-200">Complete ZIP Package</span>
                </div>
                <Download className="w-4 h-4 text-slate-400" />
              </Button>
              
              <Button
                variant="outline"
                onClick={() => onExport("pdf")}
                className="w-full flex items-center justify-between p-3 bg-slate-600 hover:bg-violet-600 border-slate-500 text-left"
              >
                <div className="flex items-center space-x-3">
                  <FileText className="w-4 h-4 text-slate-300" />
                  <span className="text-sm font-medium text-slate-200">PDF Documentation</span>
                </div>
                <Download className="w-4 h-4 text-slate-400" />
              </Button>
              
              <Button
                variant="outline"
                onClick={() => onExport("html")}
                className="w-full flex items-center justify-between p-3 bg-slate-600 hover:bg-emerald-600 border-slate-500 text-left"
              >
                <div className="flex items-center space-x-3">
                  <Code className="w-4 h-4 text-slate-300" />
                  <span className="text-sm font-medium text-slate-200">HTML Demo Pages</span>
                </div>
                <Download className="w-4 h-4 text-slate-400" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analytics Dashboard */}
        <Card className="bg-slate-700 border-slate-600">
          <CardHeader>
            <CardTitle className="font-medium text-slate-200 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-amber-400" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Estimated Revenue</span>
                <span className="text-lg font-bold text-emerald-400">$2,450/mo</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Market Competition</span>
                <span className="text-sm font-medium text-amber-400">Medium</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">SEO Score</span>
                <span className="text-sm font-medium text-emerald-400">94/100</span>
              </div>
              
              <div className="pt-2 border-t border-slate-600">
                <Button className="w-full px-3 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Full Report
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
