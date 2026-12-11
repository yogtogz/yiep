const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const libPath = path.join(__dirname, 'lib', 'index.js');
const srcDir = path.join(__dirname, 'src');

function needsBuild() {
  if (!fs.existsSync(libPath)) return true;
  const libMtime = fs.statSync(libPath).mtimeMs;

  const checkDir = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (checkDir(full)) return true;
      } else if (fs.statSync(full).mtimeMs > libMtime) {
        return true;
      }
    }
    return false;
  };

  return checkDir(srcDir);
}

if (needsBuild()) {
  console.log('Source changed, rebuilding ./lib/index...');
  const localTsup = path.join(__dirname, 'node_modules', '.bin', 'tsup');
  const parentTsup = path.join(__dirname, '..', 'node_modules', '.bin', 'tsup');
  const tsupCmd = fs.existsSync(localTsup) ? localTsup : fs.existsSync(parentTsup) ? parentTsup : 'npx tsup';
  execSync(tsupCmd, { stdio: 'inherit', cwd: __dirname });
}

module.exports = require('./lib/index');
