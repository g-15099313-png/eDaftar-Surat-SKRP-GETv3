#!/usr/bin/env node

/**
 * Setup script for eDaftar Surat SKRP GET
 * This script helps verify the configuration and setup the application
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🚀 eDaftar Surat SKRP GET - Setup Script');
console.log('========================================\n');

// Check if .env file exists
function checkEnvFile() {
  const envPath = path.join(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    console.log('✅ .env file found');
    return true;
  } else {
    console.log('❌ .env file not found');
    console.log('Please copy env.example to .env and configure it');
    return false;
  }
}

// Check if node_modules exists
function checkDependencies() {
  const nodeModulesPath = path.join(__dirname, 'node_modules');
  if (fs.existsSync(nodeModulesPath)) {
    console.log('✅ Dependencies installed');
    return true;
  } else {
    console.log('❌ Dependencies not installed');
    console.log('Please run: npm install');
    return false;
  }
}

// Check if required directories exist
function checkDirectories() {
  const requiredDirs = ['views', 'public', 'public/js', 'apps-script'];
  let allExist = true;
  
  requiredDirs.forEach(dir => {
    const dirPath = path.join(__dirname, dir);
    if (fs.existsSync(dirPath)) {
      console.log(`✅ ${dir}/ directory exists`);
    } else {
      console.log(`❌ ${dir}/ directory missing`);
      allExist = false;
    }
  });
  
  return allExist;
}

// Check if required files exist
function checkFiles() {
  const requiredFiles = [
    'server.js',
    'package.json',
    'views/index.ejs',
    'public/js/app.js',
    'apps-script/Code.gs',
    'README.md'
  ];
  let allExist = true;
  
  requiredFiles.forEach(file => {
    const filePath = path.join(__dirname, file);
    if (fs.existsSync(filePath)) {
      console.log(`✅ ${file} exists`);
    } else {
      console.log(`❌ ${file} missing`);
      allExist = false;
    }
  });
  
  return allExist;
}

// Validate Google Sheets ID format
function validateSheetsId(sheetsId) {
  const sheetsIdPattern = /^[a-zA-Z0-9-_]{44}$/;
  return sheetsIdPattern.test(sheetsId);
}

// Validate Google Drive folder ID format
function validateDriveId(driveId) {
  const driveIdPattern = /^[a-zA-Z0-9-_]{33}$/;
  return driveIdPattern.test(driveId);
}

// Interactive setup
async function interactiveSetup() {
  console.log('\n📋 Interactive Setup');
  console.log('===================\n');
  
  const questions = [
    {
      name: 'sheetsId',
      question: 'Enter Google Sheets ID (15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw): ',
      default: '15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw',
      validator: validateSheetsId
    },
    {
      name: 'driveId',
      question: 'Enter Google Drive folder ID (11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT): ',
      default: '11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT',
      validator: validateDriveId
    },
    {
      name: 'serviceAccountEmail',
      question: 'Enter Google Service Account Email: ',
      validator: (email) => email.includes('@') && email.includes('.iam.gserviceaccount.com')
    },
    {
      name: 'port',
      question: 'Enter server port (default: 3000): ',
      default: '3000',
      validator: (port) => !isNaN(port) && port > 0 && port < 65536
    }
  ];
  
  const answers = {};
  
  for (const q of questions) {
    const answer = await askQuestion(q.question, q.default);
    
    if (q.validator && !q.validator(answer)) {
      console.log(`❌ Invalid ${q.name}. Please try again.`);
      process.exit(1);
    }
    
    answers[q.name] = answer;
  }
  
  return answers;
}

// Ask a question and return the answer
function askQuestion(question, defaultValue = '') {
  return new Promise((resolve) => {
    const fullQuestion = defaultValue ? `${question}${defaultValue} ` : question;
    rl.question(fullQuestion, (answer) => {
      resolve(answer || defaultValue);
    });
  });
}

// Generate .env file content
function generateEnvContent(answers) {
  return `# Google API Configuration
GOOGLE_SHEETS_ID=${answers.sheetsId}
GOOGLE_DRIVE_FOLDER_ID=${answers.driveId}

# Google Service Account (Create this in Google Cloud Console)
GOOGLE_SERVICE_ACCOUNT_EMAIL=${answers.serviceAccountEmail}
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nYour Private Key Here\\n-----END PRIVATE KEY-----\\n"

# Server Configuration
PORT=${answers.port}
NODE_ENV=development

# Apps Script Web App URL (Deploy your Apps Script as web app)
APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
`;
}

// Main setup function
async function main() {
  console.log('🔍 Checking current setup...\n');
  
  const envExists = checkEnvFile();
  const depsInstalled = checkDependencies();
  const dirsExist = checkDirectories();
  const filesExist = checkFiles();
  
  console.log('\n📊 Setup Summary:');
  console.log('================');
  console.log(`Environment file: ${envExists ? '✅' : '❌'}`);
  console.log(`Dependencies: ${depsInstalled ? '✅' : '❌'}`);
  console.log(`Directories: ${dirsExist ? '✅' : '❌'}`);
  console.log(`Files: ${filesExist ? '✅' : '❌'}`);
  
  if (!envExists) {
    console.log('\n🔄 Starting interactive setup...');
    const answers = await interactiveSetup();
    
    const envContent = generateEnvContent(answers);
    const envPath = path.join(__dirname, '.env');
    
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ .env file created successfully!');
    console.log('⚠️  Please update the GOOGLE_PRIVATE_KEY with your actual private key');
  }
  
  if (!depsInstalled) {
    console.log('\n📦 Installing dependencies...');
    const { execSync } = require('child_process');
    try {
      execSync('npm install', { stdio: 'inherit' });
      console.log('✅ Dependencies installed successfully!');
    } catch (error) {
      console.log('❌ Failed to install dependencies');
      console.log('Please run: npm install');
    }
  }
  
  console.log('\n🎉 Setup completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Update the GOOGLE_PRIVATE_KEY in .env file');
  console.log('2. Deploy the Google Apps Script (apps-script/Code.gs)');
  console.log('3. Update APPS_SCRIPT_URL in .env file');
  console.log('4. Run: npm start');
  
  rl.close();
}

// Run setup
main().catch(console.error);

