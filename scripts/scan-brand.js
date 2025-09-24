#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// TLGT Brand tokens that must be used
const REQUIRED_BRAND_TOKENS = [
  '--tlgt-bg-space',
  '--tlgt-bg-navy',
  '--tlgt-primary',
  '--tlgt-royal',
  '--tlgt-accent',
  '--tlgt-text',
  '--tlgt-text-muted',
  '--tlgt-sidebar-width',
  '--tlgt-topbar-height',
  '--tlgt-panel-radius',
  '--tlgt-card-radius'
];

// Directories to scan
const SCAN_DIRECTORIES = [
  'app',
  'components',
  'styles'
];

// File extensions to scan
const SCAN_EXTENSIONS = ['.tsx', '.ts', '.css', '.scss'];

let totalFiles = 0;
let filesWithBrandTokens = 0;
let missingTokens = [];
let errors = [];

function scanFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    totalFiles++;
    
    const foundTokens = REQUIRED_BRAND_TOKENS.filter(token => 
      content.includes(token)
    );
    
    if (foundTokens.length > 0) {
      filesWithBrandTokens++;
    }
    
    // Check for hardcoded colors that should use brand tokens
    const hardcodedColors = content.match(/#[0-9A-Fa-f]{6}|#[0-9A-Fa-f]{3}|rgb\([^)]+\)|rgba\([^)]+\)/g);
    if (hardcodedColors) {
      hardcodedColors.forEach(color => {
        if (!content.includes('--tlgt-') && !color.includes('transparent')) {
          errors.push(`${filePath}: Found hardcoded color ${color} - should use brand token`);
        }
      });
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
console.log('🔍 Scanning for TLGT brand token usage...\n');

SCAN_DIRECTORIES.forEach(dir => {
  if (fs.existsSync(dir)) {
    scanDirectory(dir);
  } else {
    console.warn(`⚠️  Directory ${dir} not found`);
  }
});

// Check if all required tokens are used
const allTokensUsed = REQUIRED_BRAND_TOKENS.every(token => {
  const found = SCAN_DIRECTORIES.some(dir => {
    if (!fs.existsSync(dir)) return false;
    
    try {
      const content = fs.readdirSync(dir, { recursive: true })
        .filter(file => SCAN_EXTENSIONS.some(ext => file.endsWith(ext)))
        .map(file => {
          try {
            return fs.readFileSync(path.join(dir, file), 'utf8');
          } catch {
            return '';
          }
        })
        .join('\n');
      
      return content.includes(token);
    } catch {
      return false;
    }
  });
  
  if (!found) {
    missingTokens.push(token);
  }
  
  return found;
});

// Results
console.log('📊 Brand Token Scan Results:');
console.log('============================');
console.log(`Total files scanned: ${totalFiles}`);
console.log(`Files using brand tokens: ${filesWithBrandTokens}`);
console.log(`Required tokens: ${REQUIRED_BRAND_TOKENS.length}`);
console.log(`Missing tokens: ${missingTokens.length}`);

if (missingTokens.length > 0) {
  console.log('\n❌ Missing brand tokens:');
  missingTokens.forEach(token => console.log(`  - ${token}`));
}

if (errors.length > 0) {
  console.log('\n⚠️  Issues found:');
  errors.forEach(error => console.log(`  - ${error}`));
}

if (allTokensUsed && errors.length === 0) {
  console.log('\n✅ All brand tokens are properly implemented!');
  process.exit(0);
} else {
  console.log('\n❌ Brand token scan failed');
  process.exit(1);
}