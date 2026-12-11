const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const libPath = path.join(__dirname, 'lib', 'index.js');

if (!fs.existsSync(libPath)) {
  console.log('Building ./lib/index first...');
  execSync('npm run build', { stdio: 'inherit', cwd: __dirname });
}

module.exports = require('./lib/index');
