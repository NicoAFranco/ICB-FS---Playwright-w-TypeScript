#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up ICB Playwright TypeScript project...\n');

// Create necessary directories
const directories = [
  'test-results',
  'test-results/screenshots',
  'allure-results',
  'allure-reports'
];

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Create .env file if it doesn't exist
if (!fs.existsSync('.env')) {
  if (fs.existsSync('env.example')) {
    fs.copyFileSync('env.example', '.env');
    console.log('✅ Created .env file from env.example');
  }
}

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Error installing dependencies:', error.message);
  process.exit(1);
}

// Install Playwright browsers
console.log('\n🌐 Installing Playwright browsers...');
try {
  execSync('npx playwright install', { stdio: 'inherit' });
  console.log('✅ Playwright browsers installed successfully');
} catch (error) {
  console.error('❌ Error installing Playwright browsers:', error.message);
  process.exit(1);
}

// Create .gitignore if it doesn't exist
if (!fs.existsSync('.gitignore')) {
  const gitignoreContent = `
# Playwright
test-results/
playwright-report/
playwright/.cache/

# Allure
allure-results/
allure-reports/

# Environment
.env

# Node modules
node_modules/

# Logs
*.log
npm-debug.log*

# OS generated files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/
*.swp
*.swo
  `.trim();

  fs.writeFileSync('.gitignore', gitignoreContent);
  console.log('✅ Created .gitignore file');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\nNext steps:');
console.log('1. Review and update .env file with your configurations');
console.log('2. Run tests: npm test');
console.log('3. Open UI mode: npm run test:ui');
console.log('\nHappy testing! 🧪');
