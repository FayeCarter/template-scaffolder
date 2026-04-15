#!/usr/bin/env node
import prompts from 'prompts';
import { execSync } from 'child_process';

async function main() {
  console.log("🚀 Internal Site Scaffolder");

  const response = await prompts([
    {
      type: 'text',
      name: 'projectName',
      message: 'What is your project name?',
      initial: 'my-new-site'
    },
    {
      type: 'password', // Masked input
      name: 'token',
      message: 'Enter your Access Password (GitHub PAT):'
    }
  ]);

  if (!response.token) {
    console.error("❌ Password required.");
    process.exit(1);
  }

  const repoUrl = `https://${response.token}@github.com/FayeCarter/template`;

  console.log("📂 Downloading template...");

  try {
    execSync(`git clone --depth=1 ${repoUrl} ${response.projectName}`, { stdio: 'inherit' });
    execSync(`rm -rf ${response.projectName}/.git ${response.projectName}/internal-scaffolder`, { stdio: 'inherit' });
    execSync(`rm -rf ${response.projectName}/.git ${response.projectName}/internal-scaffolder`, { stdio: 'inherit' });console.log("✅ Project created! Running install...");

    execSync(`cd ${response.projectName} && npm install`, { stdio: 'inherit' });

    console.log(`\nSuccess! Run: cd ${response.projectName} && npm run dev`);
  } catch (err) {
    console.error("❌ Error: Could not clone repo. Check your password/token.");
  }
}

main();