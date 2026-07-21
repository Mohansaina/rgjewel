const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');

const returnStart = content.indexOf('return (\n    <div className="max-w-7xl mx-auto');
const returnEnd = content.indexOf('export default function DiamondsPage()');

const jsxPart = content.substring(returnStart, returnEnd);

let braces = 0;
let inComment = false;

for (let i = 0; i < jsxPart.length; i++) {
  const char = jsxPart[i];
  if (jsxPart[i] === '/' && jsxPart[i+1] === '*') {
    inComment = true;
    i++;
    continue;
  }
  if (jsxPart[i] === '*' && jsxPart[i+1] === '/') {
    inComment = false;
    i++;
    continue;
  }
  if (inComment) continue;

  if (char === '{') {
    braces++;
  }
  if (char === '}') {
    braces--;
    if (braces < 0) {
      const line = content.substring(0, returnStart + i).split('\n').length;
      console.log(`Braces went negative at line ${line}!`);
      // Print the surrounding code
      const lines = content.split('\n');
      for (let j = Math.max(0, line - 10); j < Math.min(lines.length, line + 5); j++) {
        console.log(`${j + 1}: ${lines[j]}`);
      }
      break;
    }
  }
}
