const fs = require('fs');

function processRepositories(filePath) {
  console.log(`\n--- Analyzing ${filePath} ---`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').slice(1); // Skip header

  lines.forEach(line => {
    // This is a simplified parser. It assumes the first comma separates the name,
    // and the second comma starts the metadata. It finds the description between the first two quotes.
    try {
      const firstQuote = line.indexOf('"');
      const secondQuote = line.indexOf('"', firstQuote + 1);
      const fullName = line.substring(firstQuote + 1, secondQuote);

      const thirdQuote = line.indexOf('"', secondQuote + 1);
      const fourthQuote = line.indexOf('"', thirdQuote + 1);
      const description = line.substring(thirdQuote + 1, fourthQuote);

      if (fullName && description) {
        // --- AI EXTENSION POINT ---
        // Here we could call an AI to analyze the description.
        // For now, we'll just print it.
        console.log(`[AI Analysis] Repo: ${fullName}`);
        console.log(`  Description: ${description}`);
        // Simulate a simple keyword-based analysis
        if (description.toLowerCase().includes('plugin') || description.toLowerCase().includes('framework')) {
            console.log("  AI Suggestion: This seems to be a foundational library or tool. Might be useful for building new projects.");
        }
        if (description.toLowerCase().includes('guide') || description.toLowerCase().includes('tutorial')) {
            console.log("  AI Suggestion: This is likely a learning resource. Good for getting started.");
        }
      }
    } catch (e) {
      // Ignore lines that can't be parsed with this simple logic
    }
  });
}

console.log('Creating an AI-powered analyzer extension...');
processRepositories('unreal_engine_repos.csv');
processRepositories('java_repos.csv');
console.log('\nAnalysis complete. This script can be extended with more powerful AI capabilities.');
