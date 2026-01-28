const https = require('https');
const fs = require('fs');

function searchGitHub(query) {
  const options = {
    hostname: 'api.github.com',
    path: `/search/repositories?q=${encodeURIComponent(query)}`,
    method: 'GET',
    headers: {
      'User-Agent': 'Node.js',
      'Accept': 'application/vnd.github.v3+json'
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.get(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(data));
        } else {
          reject(new Error(`Request failed with status code ${res.statusCode}: ${data}`));
        }
      });
    });

    req.on('error', (e) => {
      reject(e);
    });
  });
}

function convertToCsv(repos) {
  const header = ['Full Name', 'Description', 'Stars', 'Forks', 'URL'];
  const rows = repos.map(repo => [
    `"${repo.full_name}"`,
    `"${(repo.description || '').replace(/"/g, '""')}"`,
    repo.stargazers_count,
    repo.forks_count,
    repo.html_url
  ]);
  return [header.join(','), ...rows.map(row => row.join(','))].join('\n');
}

async function main() {
  try {
    // Search for repositories related to "Unreal Engine"
    const unrealEngineRepos = await searchGitHub('Unreal Engine');
    const unrealCsv = convertToCsv(unrealEngineRepos.items);
    fs.writeFileSync('unreal_engine_repos.csv', unrealCsv);
    console.log('Unreal Engine repositories saved to unreal_engine_repos.csv');

    // Search for repositories related to "Java"
    const javaRepos = await searchGitHub('Java');
    const javaCsv = convertToCsv(javaRepos.items);
    fs.writeFileSync('java_repos.csv', javaCsv);
    console.log('Java repositories saved to java_repos.csv');

  } catch (error) {
    console.error('Error:', error.message);
  }
}

main();
