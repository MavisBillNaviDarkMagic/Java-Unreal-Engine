const fs = require('fs');

function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    keyword: null,
    minStars: 0,
    file: ''
  };

  if (args.length === 0) {
    console.error('Usage: node interactive_filter.js <unreal|java> [--min-stars <number>] [--keyword <string>]');
    process.exit(1);
  }

  options.file = args[0].toLowerCase() === 'unreal' ? 'unreal_engine_repos.csv' : 'java_repos.csv';

  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--min-stars' && args[i + 1]) {
      options.minStars = parseInt(args[i + 1], 10);
      i++;
    }
    if (args[i] === '--keyword' && args[i + 1]) {
      options.keyword = args[i + 1].toLowerCase();
      i++;
    }
  }

  return options;
}

function filterRepositories(filePath, { keyword, minStars }) {
  console.log(`\n--- Filtering ${filePath} with criteria: minStars=${minStars}, keyword=${keyword || 'none'} ---`);
  const content = fs.readFileSync(filePath, 'utf-8');
  const lines = content.split('\n').slice(1);

  const results = [];

  lines.forEach(line => {
    try {
      const parts = line.split(',');
      // A simple CSV parser: assumes name and description are the first two fields and might contain commas
      const url = parts[parts.length - 1];
      const forks = parts[parts.length - 2];
      const stars = parseInt(parts[parts.length - 3], 10);
      
      // Re-assemble full name and description that might have been split by commas
      const metadataEndIndex = parts.length - 3;
      const nameAndDesc = parts.slice(0, metadataEndIndex).join(',');
      const firstQuote = nameAndDesc.indexOf('"');
      const secondQuote = nameAndDesc.indexOf('"', firstQuote + 1);
      const fullName = nameAndDesc.substring(firstQuote + 1, secondQuote);

      const thirdQuote = nameAndDesc.indexOf('"', secondQuote + 1);
      const fourthQuote = nameAndDesc.indexOf('"', thirdQuote + 1);
      const description = nameAndDesc.substring(thirdQuote + 1, fourthQuote);

      const starMatch = stars >= minStars;
      const keywordMatch = !keyword || (description.toLowerCase().includes(keyword) || fullName.toLowerCase().includes(keyword));

      if (starMatch && keywordMatch) {
        results.push({ fullName, description, stars, forks, url });
      }
    } catch (e) {
        // Ignore parse errors for simplicity
    }
  });

  if (results.length > 0) {
    console.log(`Found ${results.length} matching repositories:`);
    results.forEach(repo => {
        console.log(`- ${repo.fullName} (${repo.stars} stars): ${repo.description}`);
    });
  } else {
    console.log('No matching repositories found.');
  }
}

const options = parseArgs();
filterRepositories(options.file, options);
