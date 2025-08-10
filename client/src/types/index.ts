export interface FileUploadProps {
  onFileUpload: (file: File, settings: GenerationSettings) => void;
  isUploading: boolean;
}

export interface GenerationSettings {
  language: string;
  seoLevel: string;
  documentationStyle: string;
  targetMarketplaces: string[];
}

export interface AnalysisData {
  complexity: string;
  performance: string;
  marketDemand: string;
  suggestedPrice: string;
  features: Feature[];
  marketplaceCompatibility: MarketplaceCompatibility[];
  seoKeywords: string[];
}

export interface Feature {
  name: string;
  description: string;
}

export interface MarketplaceCompatibility {
  marketplace: string;
  match: number;
  category: string;
  ready: boolean;
}

export interface GenerationTask {
  id: string;
  taskType: string;
  status: string;
  progress: number;
  result?: any;
}

export interface OutputPackageData {
  id: string;
  marketplace: string;
  packageData: any;
  files: Record<string, string>;
  isReady: boolean;
}

export interface ProgressBarProps {
  progress: number;
  label: string;
  icon: string;
  color?: string;
}
