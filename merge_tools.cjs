const fs = require('fs');

const rawData = fs.readFileSync('tools.txt', 'utf8');

const mapping = {
  "AI": {
    "Images & Video": { lib: "lib-ai", sub: "ai-image-video" },
    "LLM Ecosystem": { lib: "lib-ai", sub: "ai-llm" },
    "Productivity & Utility": { lib: "lib-ai", sub: "ai-productivity" },
    "Text & Speech": { lib: "lib-ai", sub: "ai-text-speech" }
  },
  "Coding": {
    "Components": { lib: "lib-coding", sub: "coding-components" },
    "Dev Tools": { lib: "lib-coding", sub: "coding-dev-tools" },
    "Frontend": { lib: "lib-coding", sub: "coding-frontend" },
    "Resources": { lib: "lib-coding", sub: "coding-resource" }
  },
  "Design": {
    "Colors": { lib: "lib-design", sub: "design-colors" },
    "Icons": { lib: "lib-design", sub: "design-icons" },
    "Inspiration": { lib: "lib-design", sub: "design-inspiration" },
    "Mockups & Assets": { lib: "lib-design", sub: "design-mockups" },
    "Typography": { lib: "lib-design", sub: "design-typography" },
    "UI/UX": { lib: "lib-design", sub: "design-ui-ux" },
    "Utility & Software": { lib: "lib-design", sub: "design-utility" }
  },
  "E-Commerce": {
    "Operations": { lib: "lib-ecommerce", sub: "ecommerce-ops" },
    "Product Sourcing": { lib: "lib-ecommerce", sub: "ecommerce-sourcing" },
    "Research": { lib: "lib-ecommerce", sub: "ecommerce-research" }
  },
  "Library": {
    "Apple": { lib: "lib-library", sub: "lib-apple" },
    "Chrome Extension": { lib: "lib-library", sub: "lib-chrome" },
    "Figma": { lib: "lib-library", sub: "lib-figma" },
    "Framer": { lib: "lib-library", sub: "lib-framer" },
    "Notion": { lib: "lib-library", sub: "lib-notion" },
    "Webflow": { lib: "lib-library", sub: "lib-webflow" }
  },
  "Marketing": {
    "Influencer & Affiliate": { lib: "lib-marketing", sub: "marketing-influencer" },
    "Organic & Email": { lib: "lib-marketing", sub: "marketing-organic" },
    "Paid": { lib: "lib-marketing", sub: "marketing-paid" },
    "Resources": { lib: "lib-marketing", sub: "marketing-resource" },
    "SEO": { lib: "lib-marketing", sub: "marketing-seo" }
  },
  "No-Code": {
    "Automations": { lib: "lib-nocode", sub: "nocode-automation" },
    "Integrations": { lib: "lib-nocode", sub: "nocode-integration" },
    "Website & Apps": { lib: "lib-nocode", sub: "nocode-website-app" }
  },
  "Social Media": {
    "Analytics & Management": { lib: "lib-social", sub: "social-analytics" },
    "Content Creation": { lib: "lib-social", sub: "social-creation" },
    "Link-in-Bio": { lib: "lib-social", sub: "social-link" }
  },
  "Startup": {
    "Domains": { lib: "lib-startup", sub: "startup-domains" },
    "Internet Tools": { lib: "lib-startup", sub: "startup-internet" },
    "Legal & Payments": { lib: "lib-startup", sub: "startup-legal" }
  },
  "Video": {
    "Editing & Assets": { lib: "lib-video", sub: "video-editing" },
    "Software": { lib: "lib-video", sub: "video-software" },
    "YouTube": { lib: "lib-video", sub: "video-youtube" }
  }
};

const lines = rawData.split('\n');
const tools = [];
let currentMain = '';
let currentSub = '';

const slugify = (text) => {
  return text.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');
};

let counter = 100;

for (let line of lines) {
  if (!line.trim()) continue;
  
  if (line.startsWith('  ') && !line.startsWith('    ')) {
    currentSub = line.trim();
  } else if (line.startsWith('    ')) {
    const parts = line.trim().split(': ');
    const name = parts[0];
    const rest = parts.slice(1).join(': ').split(' | ');
    const url = rest[0].trim();
    const description = rest.slice(1).join(' | ').trim();
    
    const m = mapping[currentMain] && mapping[currentMain][currentSub];
    if (m) {
      const tool = {
        id: `t-${counter++}`,
        slug: slugify(name),
        name: name,
        description: description,
        category: currentSub,
        url: url,
        libraryIds: [m.lib],
        subcategoryIds: [m.sub],
        badges: []
      };
      
      if (currentMain === 'AI') {
        tool.badges.push('ai');
      }
      
      if (description.includes('professional tool designed for')) {
        tool.isPremiumVerified = true;
      }
      
      tools.push(tool);
    }
  } else {
    currentMain = line.trim();
  }
}

const tsFile = 'src/config/toolsfolio.ts';
let tsContent = fs.readFileSync(tsFile, 'utf8');

// Create the TS string for the new tools
const newToolsStr = tools.map(t => {
  let str = `  { id: "${t.id}", slug: "${t.slug}", name: "${t.name}", description: "${t.description}", category: "${t.category}", url: "${t.url}", libraryIds: ${JSON.stringify(t.libraryIds)}, subcategoryIds: ${JSON.stringify(t.subcategoryIds)}, badges: ${JSON.stringify(t.badges)}`;
  if (t.isPremiumVerified) {
    str += `, isPremiumVerified: true`;
  }
  str += ` }`;
  return str;
}).join(',\n');


// Find the end of the toolfolioTools array
const arrayEndIndex = tsContent.indexOf('];', tsContent.indexOf('export const toolfolioTools: ToolfolioTool[] = ['));

if (arrayEndIndex !== -1) {
  // Check if there's already items in the array, add a comma if so
  const arrayStart = tsContent.indexOf('export const toolfolioTools: ToolfolioTool[] = [');
  const innerContent = tsContent.substring(arrayStart + 48, arrayEndIndex).trim();
  
  const insertString = innerContent ? ',\n' + newToolsStr + '\n' : '\n' + newToolsStr + '\n';
  
  const updatedTsContent = tsContent.substring(0, arrayEndIndex) + insertString + tsContent.substring(arrayEndIndex);
  
  fs.writeFileSync(tsFile, updatedTsContent, 'utf8');
  console.log('Successfully added tools to src/config/toolsfolio.ts');
} else {
  console.log('Could not find the toolfolioTools array in the file.');
}
