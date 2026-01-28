const fs = require('fs');
const path = require('path');

const KNOWLEDGE_TREE_PATH = 'java_guide_knowledge_tree.json';
// The user chose 'Concurrency', which is '并发' in the knowledge tree
const TARGET_TOPIC = 'Java';
const TARGET_SUB_TOPIC = '并发';

function runSummaryExtractor() {
  console.log(`--- Starting AI Summary Extractor for topic: ${TARGET_SUB_TOPIC} ---`);

  // -- Step 1: Load the knowledge map --
  console.log(`[AI Step 1/4] Loading knowledge map from ${KNOWLEDGE_TREE_PATH}...`);
  let knowledgeTree;
  try {
    const treeData = fs.readFileSync(KNOWLEDGE_TREE_PATH, 'utf-8');
    knowledgeTree = JSON.parse(treeData);
  } catch (error) {
    console.error(`Failed to load knowledge map: ${error.message}`);
    process.exit(1);
  }

  // -- Step 2: Find the relevant articles --
  console.log(`[AI Step 2/4] Finding articles for '${TARGET_TOPIC} -> ${TARGET_SUB_TOPIC}'...`);
  const articles = knowledgeTree[TARGET_TOPIC]?.sub_topics[TARGET_SUB_TOPIC]?.articles;
  if (!articles || articles.length === 0) {
    console.error(`Could not find any articles for the topic '${TARGET_SUB_TOPIC}'.`);
    process.exit(1);
  }
  console.log(`Found ${articles.length} articles.`);

  // -- Step 3: Read each article and extract key points (headings) --
  console.log('[AI Step 3/4] Reading articles and extracting key concepts...');
  let summary = `\n--- AI-Generated Summary for: ${TARGET_SUB_TOPIC} ---\n`;
  for (const article of articles) {
    summary += `\n- From article: "${article.title}"\n`;
    try {
      // The paths in the JSON are relative like './docs/...'. We need to make them relative to the JavaGuide dir.
      const correctPath = path.join('JavaGuide', article.path.replace('./', ''));
      const content = fs.readFileSync(correctPath, 'utf-8');
      const lines = content.split('\n');
      let conceptsFound = 0;
      for (const line of lines) {
        // Extract markdown headings as key concepts
        if (line.startsWith('## ') || line.startsWith('### ')) {
          summary += `  - ${line.replace(/#+\s/, '').trim()}\n`;
          conceptsFound++;
        }
      }
       if(conceptsFound === 0) summary += '  - (No specific sub-topics found, review content directly.)\n';

    } catch (e) {
      summary += `  - Error processing article: ${e.message}\n`;
    }
  }

  // -- Step 4: Present the final summary --
  console.log('[AI Step 4/4] Consolidating and presenting the summary.');
  console.log(summary);

  console.log('\n--- AI Insights ---');
  console.log('The summary provides a high-level overview of the key concepts in the Concurrency section.');
  console.log('This allows a developer to quickly grasp the scope of the topic before diving into specific articles.');
  console.log('Next step: You could now ask the AI to get the full content of a specific article that seems interesting from the summary.');

}

runSummaryExtractor();
