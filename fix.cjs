const fs = require('fs');
let content = fs.readFileSync('src/App.jsx', 'utf8');

const comments = [
  "// --- Initialization Helpers ---",
  "// --- Modern UI Components ---",
  "// --- States ---",
  "// Login State",
  "// System States",
  "// Data States",
  "// Schedule States",
  "// Modals",
  "// Load/Save LocalStorage",
  "// --- Helpers ---",
  "// --- Analytics & Auto-Recommendations ---",
  "// --- Auth Handlers ---",
  "// --- Modals ---",
  "// Robust Native Blob Excel Download",
  "// Robust BinaryString read for maximum compatibility",
  "// --- Automated Scheduler Logic ---",
  "// Lab Info strictly for Informatika",
  "// --- Shared Schedule Table Component ---",
  "// --- Landing Page & Public View ---"
];

for (const c of comments) {
  content = content.replace(c, '\n/* ' + c.replace('// ', '') + ' */\n');
}

content = content.replace(/\/\/ Updated .*/, '');

fs.writeFileSync('src/App.jsx', content, 'utf8');
