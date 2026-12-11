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
  console.log('Source changed, rebuilding ./lib/index with esbuild...');
  execSync(
    'npx --yes esbuild src/index.ts --bundle --platform=node --format=cjs --external:uWebSockets.js --outfile=lib/index.js',
    { stdio: 'inherit', cwd: __dirname }
  );
}

module.exports = require('./lib/index');

