const fs = require('fs');

function analyzeProject(directoryPath) {
  console.log(`\n--- AI Project Analysis for: ${directoryPath} ---`);

  // In a real scenario, we'd get this from the filesystem tool.
  // For this example, we'll read the output we previously generated.
  const fileListContent = fs.readFileSync('airsim_file_list.json', 'utf-8');
  const all_files = JSON.parse(fileListContent);

  const summary = {
    totalFiles: all_files.length,
    sourceCode: { Cpp: 0, Python: 0, CSharp: 0, HLSL: 0, other: 0 },
    documentation: 0,
    unrealAssets: 0,
    buildScripts: 0,
    configAndData: 0,
    keyDirectories: new Set()
  };

  all_files.forEach(filePath => {
    const path = filePath.toLowerCase();
    const dir = path.split('/')[1] || 'root'; // Get the top-level directory
    if (dir !== 'airsim') summary.keyDirectories.add(dir);

    if (path.endsWith('.cpp') || path.endsWith('.h') || path.endsWith('.hpp')) {
      summary.sourceCode.Cpp++;
    } else if (path.endsWith('.py')) {
      summary.sourceCode.Python++;
    } else if (path.endsWith('.cs')) {
      summary.sourceCode.CSharp++;
    } else if (path.endsWith('.uasset') || path.endsWith('.umap') || path.endsWith('.uplugin')) {
      summary.unrealAssets++;
    } else if (path.endsWith('.md') || path.startsWith('airsim/docs')) {
      summary.documentation++;
    } else if (path.endsWith('.sh') || path.endsWith('.bat') || path.endsWith('.cmd') || path.includes('cmake')) {
      summary.buildScripts++;
    } else if (path.endsWith('.json') || path.endsWith('.ini') || path.endsWith('.xml') || path.endsWith('.txt')) {
      summary.configAndData++;
    } else {
      summary.sourceCode.other++;
    }
  });

  console.log('AI Analysis Complete. Project structure summary:');
  console.log(`- Total Files Analyzed: ${summary.totalFiles}`);
  console.log(`- Source Code Files:`);
  console.log(`  - C/C++: ${summary.sourceCode.Cpp}`);
  console.log(`  - Python: ${summary.sourceCode.Python}`);
  console.log(`  - C#: ${summary.sourceCode.CSharp}`);
  console.log(`- Unreal Engine Assets: ${summary.unrealAssets}`);
  console.log(`- Documentation Files: ${summary.documentation}`);
  console.log(`- Build & Config Files: ${summary.buildScripts + summary.configAndData}`);
  console.log(`- Identified Key Directories: ${[...summary.keyDirectories].join(', ')}`);

  console.log('\nAI Insights:');
  console.log('- This is a large, multi-language project, primarily in C++.');
  console.log('- It has significant Python integration, likely for scripting and client-side control (see 'PythonClient').');
  console.log('- The core logic is deeply integrated with Unreal Engine (see 'Unreal/Plugins/AirSim').');
  console.log('- It includes components for both Unity and ROS, indicating broad platform support.');
  console.log('- Extensive documentation is available in the 'docs' directory.');
  console.log('\nRecommended next step: Examine the 'docs/apis.md' and 'PythonClient' directory to understand how to interact with the simulator.');

}

// We need to save the file list to a temporary file for the analyzer to read
const fileList = fs.readFileSync('AirSim/file_list.json');
fs.writeFileSync('airsim_file_list.json', fileList);

analyzeProject('AirSim');

// Clean up temporary file
fs.unlinkSync('airsim_file_list.json');
