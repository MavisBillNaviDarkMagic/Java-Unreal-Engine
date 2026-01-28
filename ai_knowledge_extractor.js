const fs = require('fs');
const path = require('path');

const README_PATH = path.join('JavaGuide', 'README.md');
const OUTPUT_PATH = 'java_guide_knowledge_tree.json';

function runKnowledgeExtractor() {
  console.log('--- Starting AI Knowledge Extractor Seed ---');

  // -- Step 1: Read the main guide map (the README) --
  console.log(`[AI Step 1/3] Reading knowledge map from ${README_PATH}...`);
  let readmeContent;
  try {
    readmeContent = fs.readFileSync(README_PATH, 'utf-8');
  } catch (error) {
    console.error(`Failed to read README.md: ${error.message}`);
    process.exit(1);
  }

  // -- Step 2: Parse the structure to build a knowledge tree --
  console.log('[AI Step 2/3] Parsing Markdown and building knowledge tree...');
  const knowledgeTree = {};
  let currentMajorTopic = null;
  let currentMinorTopic = null;

  const lines = readmeContent.split('\n');

  for (const line of lines) {
    const majorTopicMatch = line.match(/^##\s+(.+)/); // Matches ## Topic
    const minorTopicMatch = line.match(/^###\s+(.+)/); // Matches ### Topic
    const articleMatch = line.match(/-\s+\[(.+?)\]\((.+?\.md)\)/); // Matches - [Title](path/to/file.md)

    if (majorTopicMatch) {
      currentMajorTopic = majorTopicMatch[1].trim();
      knowledgeTree[currentMajorTopic] = { articles: [], sub_topics: {} };
      currentMinorTopic = null;
    } else if (minorTopicMatch && currentMajorTopic) {
      currentMinorTopic = minorTopicMatch[1].trim();
      if (!knowledgeTree[currentMajorTopic].sub_topics[currentMinorTopic]) {
          knowledgeTree[currentMajorTopic].sub_topics[currentMinorTopic] = { articles: [] };
      }
    } else if (articleMatch && currentMajorTopic) {
        const title = articleMatch[1].trim();
        const filePath = articleMatch[2].trim();
        const article = { title, path: filePath };

        if (currentMinorTopic) {
             knowledgeTree[currentMajorTopic].sub_topics[currentMinorTopic].articles.push(article);
        } else {
             knowledgeTree[currentMajorTopic].articles.push(article);
        }
    }
  }

  // -- Step 3: Save the structured knowledge and present summary --
  console.log(`[AI Step 3/3] Saving knowledge tree to ${OUTPUT_PATH}...`);
  try {
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(knowledgeTree, null, 2));
    console.log('Knowledge tree saved successfully.');
  } catch (error) {
    console.error(`Failed to save knowledge tree: ${error.message}`);
    process.exit(1);
  }

  console.log('\n--- AI Knowledge Extraction Complete ---');
  console.log('Identified the following major learning paths:');
  for (const topic in knowledgeTree) {
    const articleCount = knowledgeTree[topic].articles.length + Object.values(knowledgeTree[topic].sub_topics).reduce((acc, sub) => acc + sub.articles.length, 0);
    console.log(`- ${topic} (${articleCount} articles)`);
  }

  console.log('\n--- AI Insights ---');
  console.log('A structured map of the repository has been created as java_guide_knowledge_tree.json.');
  console.log('This map can now be used by other AI seeds to perform targeted tasks, like summarizing a specific section.');
  console.log('Recommendation: Choose one of the learning paths above (e.g., \'JVM\', \'并发\') for a targeted summary.');
}

runKnowledgeExtractor();
