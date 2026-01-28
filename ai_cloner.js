const fs = require('fs');
const { execSync } = require('child_process');

function parseArgs() {
  const args = process.argv.slice(2);
  if (args.length !== 1) {
    console.error('Usage: node ai_cloner.js <unreal|java>');
    process.exit(1);
  }
  return args[0].toLowerCase() === 'unreal' ? 'unreal_engine_repos.csv' : 'java_repos.csv';
}

function findAndCloneTopRepo(filePath) {
  console.log(`\n--- AI Action: Finding and cloning the top repository from ${filePath} ---`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').slice(1);

  let topRepo = null;
  let maxScore = -1;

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

      let score = (stars * 0.7) + (forks * 0.3);
      if (description.includes('plugin')) score += 500;
      if (description.includes('framework')) score += 800;
      if (description.includes('official')) score += 1000;

      if (score > maxScore) {
        maxScore = score;
        topRepo = { fullName, url, score };
      }
    } catch (e) {
        // Ignore parse errors
    }
  });

  if (topRepo) {
    console.log(`Top repository identified: ${topRepo.fullName} (Score: ${topRepo.score.toFixed(0)})`);
    console.log(`Cloning repository from ${topRepo.url}...`);
    try {
      execSync(`git clone ${topRepo.url}`);
      console.log(`Repository ${topRepo.fullName} cloned successfully.`);
    } catch (error) {
      console.error(`Failed to clone repository: ${error.message}`);
    }
  } else {
    console.log('Could not determine the top repository to clone.');
  }
}

const fileToProcess = parseArgs();
findAndCloneTopRepo(fileToProcess);
