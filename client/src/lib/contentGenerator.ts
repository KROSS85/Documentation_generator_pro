export class ContentGenerator {
  static generateREADME(projectName: string, features: any[], complexity: string): string {
    return `# ${projectName}

## Overview
Professional visual effect created with advanced JavaScript and optimized for modern web browsers.

## Features
${features.map(f => `- **${f.name}**: ${f.description}`).join('\n')}

## Installation
1. Include the script in your HTML file
2. Initialize the effect with your desired parameters
3. Customize colors and settings as needed

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Performance
- **Complexity**: ${complexity}
- **Optimization**: Requestanimationframe for smooth 60fps
- **Memory**: Efficient resource management

## License
Commercial license included. Use in unlimited projects.

## Support
For questions and support, please contact our team.
`;
  }

  static generateMarketplaceDescription(marketplace: string, projectName: string, features: any[]): string {
    const templates = {
      CodeCanyon: `🚀 Premium ${projectName} - Professional Visual Effect

Transform your website with this stunning visual effect! Perfect for modern web applications and creative projects.

✨ KEY FEATURES:
${features.map(f => `• ${f.name} - ${f.description}`).join('\n')}

🎯 PERFECT FOR:
• Web developers looking for premium effects
• Creative agencies and studios
• E-commerce and business websites
• Portfolio and showcase sites

📦 WHAT YOU GET:
• Clean, optimized JavaScript code
• Complete documentation
• Easy integration guide
• Browser compatibility chart
• Lifetime updates

💡 EASY INTEGRATION:
Just include the script and initialize - no complex setup required!

🔧 CUSTOMIZATION:
Fully customizable colors, timing, and behavior to match your brand.

⚡ PERFORMANCE:
Optimized for 60fps smooth animations on all modern devices.

🌟 SUPPORT:
Professional support and updates included with your purchase.`,

      MotionElements: `Professional ${projectName} - Premium Web Animation

High-quality visual effect perfect for modern websites and applications. Created with performance and compatibility in mind.

Features:
${features.map(f => `• ${f.name}`).join('\n')}

Technical Specifications:
• JavaScript/HTML5 based
• 60fps smooth animation
• Responsive design
• Cross-browser compatible
• Mobile optimized

Perfect for:
• Website headers and banners  
• Product showcases
• Interactive presentations
• Creative portfolios

Package includes complete source code, documentation, and integration guide.`,

      VideoHive: `${projectName} - Web Animation Effect

Premium visual effect for web developers and designers. Easy to integrate and customize.

What's Included:
• Source JavaScript files
• HTML demo page
• CSS styling
• Documentation
• Integration guide

Features:
${features.slice(0, 3).map(f => `• ${f.name}`).join('\n')}

Requirements:
• Modern web browser
• Basic HTML/CSS knowledge
• Text editor or IDE

Compatible with all major frameworks and CMS platforms.`
    };

    return templates[marketplace as keyof typeof templates] || templates.CodeCanyon;
  }

  static generateInstallationGuide(projectName: string): string {
    return `# Installation Guide - ${projectName}

## Quick Start (2 minutes)

### Step 1: Include Files
Add the script to your HTML file:
\`\`\`html
<script src="${projectName.toLowerCase()}.js"></script>
\`\`\`

### Step 2: Create Container
Add a container element:
\`\`\`html
<div id="effect-container"></div>
\`\`\`

### Step 3: Initialize
Initialize the effect:
\`\`\`javascript
const effect = new VisualEffect({
  container: '#effect-container',
  // Add your customization options here
});
\`\`\`

## Advanced Configuration

### Customization Options
\`\`\`javascript
const options = {
  color: '#3498db',
  speed: 1.0,
  particles: 100,
  responsive: true
};
\`\`\`

### CSS Styling
Add custom CSS for positioning and sizing:
\`\`\`css
#effect-container {
  width: 100%;
  height: 400px;
  position: relative;
}
\`\`\`

## Framework Integration

### React
\`\`\`jsx
useEffect(() => {
  const effect = new VisualEffect({
    container: '#effect-container'
  });
  
  return () => effect.destroy();
}, []);
\`\`\`

### Vue.js
\`\`\`javascript
mounted() {
  this.effect = new VisualEffect({
    container: this.$refs.container
  });
},
beforeDestroy() {
  this.effect.destroy();
}
\`\`\`

## Troubleshooting

**Effect not showing?**
- Check browser console for errors
- Ensure container has proper dimensions
- Verify all files are loaded correctly

**Performance issues?**
- Reduce particle count
- Lower animation speed
- Check device capabilities

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+
`;
  }

  static generateVideoScript(projectName: string, features: any[]): string {
    return `# Video Demo Script - ${projectName}

## Opening (0-5 seconds)
"Introducing ${projectName} - a premium visual effect that will transform your website"

## Feature Showcase (5-25 seconds)
${features.map((f, i) => `${i + 1}. Show ${f.name} - "${f.description}"`).join('\n')}

## Customization Demo (25-35 seconds)
"Easily customize colors, speed, and behavior to match your brand"
- Demonstrate color changes
- Show different configuration options
- Highlight responsive behavior

## Integration Demo (35-45 seconds)
"Simple integration - just include the script and initialize"
- Show HTML code snippet
- Demonstrate initialization
- Quick customization example

## Closing (45-50 seconds)
"Get ${projectName} today and create stunning visual experiences for your users"

## Call to Action (50-60 seconds)
"Download now with full documentation, support, and lifetime updates"

## Technical Notes:
- Record in 1080p minimum
- Show real browser environment
- Include mobile responsiveness
- Demonstrate smooth 60fps animation
- Use professional voice-over
- Add subtle background music
`;
  }

  static generateSEOMetadata(projectName: string, keywords: string[]): any {
    return {
      title: `${projectName} - Premium JavaScript Visual Effect | Professional Web Animation`,
      description: `Download ${projectName}, a stunning JavaScript visual effect perfect for modern websites. Easy integration, customizable, and optimized for performance. Includes documentation and support.`,
      keywords: keywords.join(', '),
      openGraph: {
        title: `${projectName} - Premium Visual Effect`,
        description: `Transform your website with this professional JavaScript animation effect. Easy to integrate and customize.`,
        type: 'product'
      },
      structuredData: {
        "@context": "https://schema.org/",
        "@type": "SoftwareApplication",
        "name": projectName,
        "description": `Professional JavaScript visual effect for websites`,
        "applicationCategory": "Web Development Tool",
        "operatingSystem": "Any modern web browser",
        "offers": {
          "@type": "Offer",
          "price": "35",
          "priceCurrency": "USD"
        }
      }
    };
  }
}
