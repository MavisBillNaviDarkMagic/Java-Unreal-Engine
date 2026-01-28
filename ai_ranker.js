const fs = require('fs');

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.length !== 1) {
    console.error('Usage: node ai_ranker.js <unreal|java>');
    process.exit(1);
  }
  return args[0].toLowerCase() === 'unreal' ? 'unreal_engine_repos.csv' : 'java_repos.csv';
}

function rankRepositories(filePath) {
  console.log(`\n--- AI Ranking for ${filePath} ---`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').slice(1);

  const rankedRepos = [];

  lines.forEach(line => {
    try {
      const parts = line.split(',');
      const url = parts[parts.length - 1];
      const forks = parseInt(parts[parts.length - 2], 10);
      const stars = parseInt(parts[parts.length - 3], 10);
      
      const metadataEndIndex = parts.length - 3;
      const nameAndDesc = parts.slice(0, metadataEndIndex).join(',');
      const firstQuote = nameAndDesc.indexOf('"');
      const secondQuote = nameAndDesc.indexOf('"', firstQuote + 1);
      const fullName = nameAndDesc.substring(firstQuote + 1, secondQuote);

      const thirdQuote = nameAndDesc.indexOf('"', secondQuote + 1);
      const fourthQuote = nameAndDesc.indexOf('"', thirdQuote + 1);
      const description = nameAndDesc.substring(thirdQuote + 1, fourthQuote).toLowerCase();

      // --- AI RANKING LOGIC ---
      let score = (stars * 0.7) + (forks * 0.3);
      if (description.includes('plugin')) score += 500;
      if (description.includes('framework')) score += 800;
      if (description.includes('official')) score += 1000;
      if (description.includes('guide')) score -= 200; // Learning resources are useful, but ranked differently

      if (fullName) {
        rankedRepos.push({ fullName, description, stars, forks, score });
      }
    } catch (e) {
        // Ignore parse errors
    }
  });

  // Sort by score descending
  rankedRepos.sort((a, b) => b.score - a.score);

  console.log('Top 10 most relevant repositories based on AI ranking:');
  rankedRepos.slice(0, 10).forEach((repo, index) => {
    console.log(`${index + 1}. ${repo.fullName} (Score: ${repo.score.toFixed(0)}) - ${repo.stars} stars, ${repo.forks} forks`);
  });
}

const fileToRank = parseArgs();
rankRepositories(fileToRank);
