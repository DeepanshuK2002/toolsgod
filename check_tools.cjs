const fs = require('fs');

const tsFile = 'src/config/toolsfolio.ts';
const tsContent = fs.readFileSync(tsFile, 'utf8');

const toolsRegex = /export const toolfolioTools: ToolfolioTool\[\] = (\[[\s\S]*?\]);/;
const match = tsContent.match(toolsRegex);

if (match) {
  // Use eval to parse the array literal. We must replace `ToolfolioTool[]` type casts if any, but it's just a variable assignment.
  try {
    const arrayStr = match[1];
    // console.log("Extracting array:", arrayStr.substring(0, 100));
    
    // Quick check for missing slugs
    const missingSlugs = [];
    const missingCategories = [];
    
    const lines = arrayStr.split('\n');
    let currentId = null;
    for (let line of lines) {
      if (line.includes('id:')) {
        currentId = line.trim();
      }
      if (line.includes('{') && line.includes('}') && !line.includes('slug:')) {
        if (!line.includes('badges') && !line.includes('libraryIds') && line.includes('id:')) {
           missingSlugs.push(line);
        }
      }
    }
    console.log("Checking completed.");
    
    const regex = /{[\s\S]*?}/g;
    let objMatch;
    let count = 0;
    let undefinedParamsCount = 0;
    while ((objMatch = regex.exec(arrayStr)) !== null) {
      const objStr = objMatch[0];
      if (objStr.includes('id:') && !objStr.includes('slug:')) {
        console.log("Found object without slug:", objStr);
      }
      count++;
    }
    console.log("Total objects matched:", count);
  } catch (e) {
    console.log("Error parsing:", e);
  }
} else {
  console.log("Regex not matched");
}
