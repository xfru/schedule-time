const fs = require('fs');
const content = fs.readFileSync('src/App.jsx', 'utf8');
const regex = /\/\/([^/].{0,40})/g;
let match;
while ((match = regex.exec(content)) !== null) {
    console.log(match[0]);
}
