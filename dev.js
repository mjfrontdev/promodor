#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🍅 Pomodoro Timer - Development Setup');
console.log('=====================================\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
  } catch (error) {
    console.error('❌ Failed to install dependencies:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed\n');
}

// Check if dist directory exists
if (!fs.existsSync('dist')) {
  console.log('🔨 Building application...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Application built successfully!\n');
  } catch (error) {
    console.error('❌ Failed to build application:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Application already built\n');
}

console.log('🚀 Starting development server...');
console.log('   - Main window will open automatically');
console.log('   - Press Ctrl+C to stop the server');
console.log('   - Use Ctrl+Shift+I to open DevTools\n');

try {
  execSync('npm run dev', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Development server stopped:', error.message);
}
