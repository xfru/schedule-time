const fs = require('fs');
const path = require('path');
const historyPath = path.join(process.env.APPDATA, 'Code', 'User', 'History');
if (!fs.existsSync(historyPath)) { console.log('No history'); process.exit(0); }

let results = [];
function searchDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            searchDir(fullPath);
        } else if (stat.isFile() && stat.size > 80000 && stat.size < 120000 && file !== 'entries.json') {
            try {
                const content = fs.readFileSync(fullPath, 'utf8');
                if (content.includes('function App()') && content.includes('activeTab === ''dashboard''')) {
                    results.push({ path: fullPath, mtime: stat.mtimeMs, size: stat.size });
                }
            } catch(e) {}
        }
    }
}
searchDir(historyPath);
results.sort((a,b) => b.mtime - a.mtime);
results.slice(0, 5).forEach(r => console.log(new Date(r.mtime).toISOString() + ' - ' + r.size + ' - ' + r.path));
