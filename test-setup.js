#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🔍 Testing TradingView Chart POC Setup...\n');

// Check if package.json exists
const packageJsonPath = path.join(__dirname, 'package.json');
if (!fs.existsSync(packageJsonPath)) {
  console.error('❌ package.json not found');
  process.exit(1);
}
console.log('✅ package.json found');

// Check if src directory exists
const srcPath = path.join(__dirname, 'src');
if (!fs.existsSync(srcPath)) {
  console.error('❌ src directory not found');
  process.exit(1);
}
console.log('✅ src directory found');

// Check key files
const keyFiles = [
  'src/App.tsx',
  'src/main.tsx',
  'src/components/ChartContainer.tsx',
  'src/components/IndicatorToggles.tsx',
  'src/services/binance.ts',
  'src/stores/useChartStore.ts',
  'src/utils/indicators.ts',
  'src/types/index.ts',
  'vite.config.ts',
  'tailwind.config.js',
  'tsconfig.json'
];

let allFilesExist = true;
keyFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.error('\n❌ Some required files are missing');
  process.exit(1);
}

// Check package.json dependencies
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
const requiredDeps = [
  'react',
  'react-dom',
  'lightweight-charts',
  'technicalindicators',
  'zustand'
];

console.log('\n📦 Checking dependencies...');
let allDepsExist = true;
requiredDeps.forEach(dep => {
  if (packageJson.dependencies && packageJson.dependencies[dep]) {
    console.log(`✅ ${dep} - ${packageJson.dependencies[dep]}`);
  } else {
    console.log(`❌ ${dep} - MISSING`);
    allDepsExist = false;
  }
});

if (!allDepsExist) {
  console.error('\n❌ Some required dependencies are missing');
  process.exit(1);
}

console.log('\n🎉 Setup verification complete!');
console.log('\nNext steps:');
console.log('1. Run: npm install');
console.log('2. Run: npm run dev');
console.log('3. Open: http://localhost:3000');
console.log('\n✨ Your TradingView Chart POC is ready to go!');
