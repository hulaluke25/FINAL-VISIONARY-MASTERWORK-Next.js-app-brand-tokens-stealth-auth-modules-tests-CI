#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Stealth trigger phrases
const STEALTH_TRIGGERS = [
  'TLGT Operations',
  'TLGT Operations Center',
  'TLGT Command Center',
  'TLGT MCC',
  'TLGT Mission Control',
  'TLGT Control Center'
];

// Additional triggers for non-production (when ENABLE_EXTRA_STEALTH_TRIGGERS=true)
const EXTRA_STEALTH_TRIGGERS = [
  'TLGT Alpha',
  'TLGT Beta',
  'TLGT Gamma',
  'TLGT Delta',
  'TLGT Echo',
  'TLGT Foxtrot',
  'TLGT Golf',
  'TLGT Hotel',
  'TLGT India',
  'TLGT Juliet',
  'TLGT Kilo',
  'TLGT Lima',
  'TLGT Mike',
  'TLGT November',
  'TLGT Oscar',
  'TLGT Papa',
  'TLGT Quebec',
  'TLGT Romeo',
  'TLGT Sierra',
  'TLGT Tango',
  'TLGT Uniform',
  'TLGT Victor',
  'TLGT Whiskey',
  'TLGT X-Ray',
  'TLGT Yankee',
  'TLGT Zulu'
];

// Directories to scan
const SCAN_DIRECTORIES = [
  'app',
  'components'
];

// File extensions to scan
const SCAN_EXTENSIONS = ['.tsx', '.ts', '.js', '.jsx'];

let totalFiles = 0;
let filesWithTriggers = 0;
let foundTriggers = [];
let errors = [];

function scanFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    totalFiles++;
    
    // Check for stealth triggers
    const allTriggers = [...STEALTH_TRIGGERS, ...EXTRA_STEALTH_TRIGGERS];
    const foundInFile = allTriggers.filter(trigger => 
      content.includes(trigger)
    );
    
    if (foundInFile.length > 0) {
      filesWithTriggers++;
      foundTriggers.push({
        file: filePath,
        triggers: foundInFile
      });
    }
    
    // Check for proper implementation
    if (content.includes('TLGT Operations') && !content.includes('onAuthTrigger')) {
      errors.push(`${filePath}: Found "TLGT Operations" but missing onAuthTrigger handler`);
    }
    
    if (content.includes('stealth') && !content.includes('fuzzyMatch')) {
      errors.push(`${filePath}: Found stealth logic but missing fuzzyMatch function`);
    }
    
  } catch (err) {
    errors.push(`${filePath}: Error reading file - ${err.message}`);
  }
}

function scanDirectory(dirPath) {
  try {
    const items = fs.readdirSync(dirPath);
    
    items.forEach(item => {
      const fullPath = path.join(dirPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        scanDirectory(fullPath);
      } else if (SCAN_EXTENSIONS.some(ext => item.endsWith(ext))) {
        scanFile(fullPath);
      }
    });
  } catch (err) {
    errors.push(`${dirPath}: Error scanning directory - ${err.message}`);
  }
}

// Main execution
console.log('🔍 Scanning for stealth trigger phrases...\n');

SCAN_DIRECTORIES.forEach(dir => {
  if (fs.existsSync(dir)) {
    scanDirectory(dir);
  } else {
    console.warn(`⚠️  Directory ${dir} not found`);
  }
});

// Check if primary trigger is implemented
const primaryTriggerFound = foundTriggers.some(file => 
  file.triggers.includes('TLGT Operations')
);

// Results
console.log('📊 Stealth Trigger Scan Results:');
console.log('================================');
console.log(`Total files scanned: ${totalFiles}`);
console.log(`Files with triggers: ${filesWithTriggers}`);
console.log(`Primary trigger found: ${primaryTriggerFound ? '✅' : '❌'}`);

if (foundTriggers.length > 0) {
  console.log('\n🎯 Found triggers:');
  foundTriggers.forEach(file => {
    console.log(`  ${file.file}:`);
    file.triggers.forEach(trigger => {
      const isPrimary = STEALTH_TRIGGERS.includes(trigger);
      console.log(`    ${isPrimary ? '✅' : '🔧'} ${trigger}`);
    });
  });
}

if (errors.length > 0) {
  console.log('\n⚠️  Issues found:');
  errors.forEach(error => console.log(`  - ${error}`));
}

if (primaryTriggerFound && errors.length === 0) {
  console.log('\n✅ Stealth triggers are properly implemented!');
  process.exit(0);
} else {
  console.log('\n❌ Stealth trigger scan failed');
  process.exit(1);
}