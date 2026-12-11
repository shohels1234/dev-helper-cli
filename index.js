#!/usr/bin/env node

const { execSync } = require('child_process');
const args = process.argv.slice(2);
const command = args[0];

function run(cmd) {
  console.log(`> Running: ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

switch (command) {
  case 'build':
    run('npm run build');
    break;
  case 'test':
    run('npm test');
    break;
  case 'clean':
    run('rm -rf dist build node_modules/.cache');
    console.log('Clean complete.');
    break;
  default:
    console.log('Usage: dev-helper <build | test | clean>');
}
