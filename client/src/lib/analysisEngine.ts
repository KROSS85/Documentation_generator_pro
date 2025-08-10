export class AnalysisEngine {
  static analyzeJavaScriptCode(code: string) {
    const lines = code.split('\n').length;
    const functions = (code.match(/function\s+\w+/g) || []).length;
    const classes = (code.match(/class\s+\w+/g) || []).length;
    const imports = (code.match(/import\s+/g) || []).length;
    const dependencies = (code.match(/require\(/g) || []).length;
    
    // Analyze complexity
    const complexity = this.calculateComplexity(lines, functions, classes);
    
    // Analyze performance indicators
    const performance = this.analyzePerformance(code);
    
    // Extract features
    const features = this.extractFeatures(code);
    
    // Generate SEO keywords
    const seoKeywords = this.generateSEOKeywords(code, features);
    
    return {
      complexity,
      performance,
      features,
      seoKeywords,
      metrics: {
        lines,
        functions,
        classes,
        imports: imports + dependencies
      }
    };
  }

  private static calculateComplexity(lines: number, functions: number, classes: number): string {
    const complexityScore = lines * 0.1 + functions * 2 + classes * 5;
    
    if (complexityScore > 100) return "High";
    if (complexityScore > 50) return "Medium";
    return "Low";
  }

  private static analyzePerformance(code: string): string {
    const heavyOperations = [
      'requestAnimationFrame',
      'setInterval',
      'setTimeout',
      'WebGL',
      'canvas',
      'getContext',
      'drawImage',
      'fillRect',
      'strokeRect'
    ];

    const heavyCount = heavyOperations.reduce((count, op) => {
      return count + (code.match(new RegExp(op, 'g')) || []).length;
    }, 0);

    if (heavyCount > 20) return "Heavy";
    if (heavyCount > 10) return "Medium";
    return "Light";
  }

  private static extractFeatures(code: string) {
    const features = [];
    
    // Animation detection
    if (code.includes('requestAnimationFrame') || code.includes('animation')) {
      features.push({
        name: "Smooth Animations",
        description: "High-performance animation system using requestAnimationFrame"
      });
    }

    // Canvas/WebGL detection
    if (code.includes('canvas') || code.includes('getContext')) {
      features.push({
        name: "Canvas Rendering",
        description: "Advanced canvas-based rendering for visual effects"
      });
    }

    // Interactive elements
    if (code.includes('addEventListener') || code.includes('onClick')) {
      features.push({
        name: "Interactive Controls",
        description: "User interaction support with mouse and keyboard events"
      });
    }

    // Responsive design
    if (code.includes('resize') || code.includes('window.innerWidth')) {
      features.push({
        name: "Responsive Design",
        description: "Automatic adaptation to different screen sizes"
      });
    }

    // Customization
    if (code.includes('color') || code.includes('Color') || code.includes('#')) {
      features.push({
        name: "Customizable Colors",
        description: "Full color customization with multiple options"
      });
    }

    return features;
  }

  private static generateSEOKeywords(code: string, features: any[]): string[] {
    const baseKeywords = ["javascript", "animation", "effect", "visual", "web"];
    const codeKeywords = [];

    // Extract keywords from comments and variable names
    const comments = code.match(/\/\*[\s\S]*?\*\/|\/\/.*/g) || [];
    const variables = code.match(/(?:var|let|const)\s+(\w+)/g) || [];

    // Add feature-based keywords
    features.forEach(feature => {
      const words = feature.name.toLowerCase().split(' ');
      codeKeywords.push(...words);
    });

    // Add technical keywords based on code analysis
    if (code.includes('canvas')) codeKeywords.push('canvas', 'html5');
    if (code.includes('WebGL')) codeKeywords.push('webgl', '3d', 'graphics');
    if (code.includes('particle')) codeKeywords.push('particle', 'particles');
    if (code.includes('transform')) codeKeywords.push('transform', 'css3');

    return [...new Set([...baseKeywords, ...codeKeywords])];
  }

  static generateMarketplaceCompatibility() {
    return [
      {
        marketplace: "CodeCanyon",
        match: 96,
        category: "JavaScript / Visual Effects",
        ready: true
      },
      {
        marketplace: "MotionElements", 
        match: 94,
        category: "Motion Graphics",
        ready: true
      },
      {
        marketplace: "VideoHive",
        match: 89,
        category: "Web Elements",
        ready: true
      },
      {
        marketplace: "ThemeForest",
        match: 67,
        category: "needs CSS wrapper",
        ready: false
      }
    ];
  }

  static generatePricingSuggestion(complexity: string, features: number): string {
    const basePrice = {
      "Low": 15,
      "Medium": 25,
      "High": 35
    };

    const complexityPrice = basePrice[complexity as keyof typeof basePrice] || 25;
    const featureBonus = features * 3;
    const finalPrice = complexityPrice + featureBonus;

    return `$${finalPrice}-${finalPrice + 15}`;
  }
}
