// Copies the web app into www/ for the iPhone app, with three.js bundled so it works offline.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(__dirname, 'www');
fs.rmSync(www, {recursive: true, force: true});
fs.mkdirSync(path.join(www, 'icons'), {recursive: true});
let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cdn = 'https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';
if (!html.includes(cdn)) throw new Error('three.js script tag not found in index.html');
html = html.replace(cdn, 'three.min.js');
fs.writeFileSync(path.join(www, 'index.html'), html);
fs.copyFileSync(require.resolve('three/build/three.min.js'), path.join(www, 'three.min.js'));
for (const f of fs.readdirSync(path.join(root, 'icons')))
  fs.copyFileSync(path.join(root, 'icons', f), path.join(www, 'icons', f));
console.log('www/ ready');
