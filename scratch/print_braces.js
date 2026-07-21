const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');
const lines = content.split('\n');

for (let i = 350; i < 1318; i++) {
  const line = lines[i];
  if (line.includes('{') || line.includes('}')) {
    console.log(`${i + 1}: ${line.trim()}`);
  }
}
