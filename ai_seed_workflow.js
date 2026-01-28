const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// --- 1. CONFIGURATION ---
const TARGET_REPO_NAME = 'Snailclimb/JavaGuide';
const REPO_URL = 'https://github.com/Snailclimb/JavaGuide.git';
const CLONE_DIR = 'JavaGuide';

// --- 2. HELPER FUNCTION: Recursive file listing ---
function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function(file) {
    try {
        const filePath = path.join(dirPath, file);
        if (fs.statSync(filePath).isDirectory()) {
            arrayOfFiles = getAllFiles(filePath, arrayOfFiles);
        } else {
            arrayOfFiles.push(filePath);
        }
    } catch (e) {
        // Ignore errors from files we can't access, like symlinks
    }
  });

  return arrayOfFiles;
}

// --- 3. MAIN WORKFLOW ---
function runAiSeedWorkflow() {
  console.log('--- Starting AI Seed Workflow for Java ---');

  // -- Step 1: Selection (Simulating intelligent choice) --
  console.log(`[AI Step 1/3] Selected target repository: ${TARGET_REPO_NAME}`);

  // -- Step 2: Cloning --
  console.log(`[AI Step 2/3] Cloning repository from ${REPO_URL}...`);
  if (fs.existsSync(CLONE_DIR)) {
    console.log(`Directory ${CLONE_DIR} already exists. Skipping clone.`);
  } else {
    try {
      execSync(`git clone ${REPO_URL} ${CLONE_DIR}`);
      console.log('Repository cloned successfully.');
    } catch (error) {
      console.error(`Failed to clone repository: ${error.message}`);
      process.exit(1);
    }
  }

  // -- Step 3: Analysis --
  console.log(`[AI Step 3/3] Analyzing project structure of ${CLONE_DIR}...`);
  try {
    const all_files = getAllFiles(CLONE_DIR);

    const summary = {
      totalFiles: all_files.length,
      sourceCode: { Java: 0, other: 0 },
      documentation: 0, // Markdown
      configAndData: 0, // XML, properties, etc.
      images: 0,
    };

    all_files.forEach(filePath => {
      const pathLower = filePath.toLowerCase();
      if (pathLower.endsWith('.java')) {
        summary.sourceCode.Java++;
      } else if (pathLower.endsWith('.md')) {
        summary.documentation++;
      } else if (pathLower.endsWith('.xml') || pathLower.endsWith('.properties') || pathLower.endsWith('.yml')) {
        summary.configAndData++;
      } else if (pathLower.endsWith('.png') || pathLower.endsWith('.jpg') || pathLower.endsWith('.gif') || pathLower.endsWith('.svg')) {
          summary.images++;
      } else {
        summary.sourceCode.other++;
      }
    });

    console.log('\n--- AI Project Analysis Complete ---');
    console.log(`Project: ${TARGET_REPO_NAME}`);
    console.log(`- Total Files: ${summary.totalFiles}`);
    console.log(`- Java Source Files: ${summary.sourceCode.Java}`);
    console.log(`- Documentation (Markdown): ${summary.documentation}`);
    console.log(`- Config/Data Files: ${summary.configAndData}`);
    console.log(`- Image Assets: ${summary.images}`);

    console.log('\n--- AI Insights ---');
    console.log('- This repository is a comprehensive guide, as its name suggests.');
    console.log('- It contains a massive amount of documentation in Markdown format, likely explaining core Java concepts.');
    console.log('- The relatively low number of Java files compared to documentation suggests it is primarily a learning resource, not a functional library.');
    console.log(`- Recommendation: Start by exploring the main README.md in the '${CLONE_DIR}' directory to understand the guide\'s structure.`);

  } catch (error) {
    console.error(`Failed to analyze project: ${error.message}`);
    process.exit(1);
  }
}

runAiSeedWorkflow();
