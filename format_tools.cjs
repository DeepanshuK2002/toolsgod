const fs = require('fs');
const tools = JSON.parse(fs.readFileSync('generated_tools.json', 'utf8'));

console.log('export const toolfolioTools: ToolfolioTool[] = [');
tools.forEach((tool, index) => {
  const comma = index === tools.length - 1 ? '' : ',';
  console.log(`  { id: "${tool.id}", slug: "${tool.slug}", name: "${tool.name}", description: "${tool.description}", category: "${tool.category}", url: "${tool.url}", libraryIds: ${JSON.stringify(tool.libraryIds)}, subcategoryIds: ${JSON.stringify(tool.subcategoryIds)} }${comma}`);
});
console.log('];');
