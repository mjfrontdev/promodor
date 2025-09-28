#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');

console.log('🍅 Pomodoro Timer - Build Script');
console.log('=================================\n');

// Clean previous builds
if (fs.existsSync('dist')) {
  console.log('🧹 Cleaning previous build...');
  fs.rmSync('dist', { recursive: true, force: true });
}

if (fs.existsSync('release')) {
  console.log('🧹 Cleaning previous release...');
  fs.rmSync('release', { recursive: true, force: true });
}

console.log('🔨 Building application...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build completed successfully!\n');
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

console.log('📦 Creating distribution packages...');
try {
  execSync('npm run dist', { stdio: 'inherit' });
  console.log('✅ Distribution packages created successfully!\n');
} catch (error) {
  console.error('❌ Distribution failed:', error.message);
  process.exit(1);
}

console.log('🎉 Build process completed!');
console.log('   Check the "release" folder for your distributable packages.');
