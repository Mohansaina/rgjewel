const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');

const returnStart = content.indexOf('return (', content.indexOf('if (!isMounted)'));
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
    const line = content.substring(0, returnStart + i).split('\n').length;
    console.log(`Open { at line ${line}, current braces level: ${braces}`);
  }
  if (char === '}') {
    braces--;
    const line = content.substring(0, returnStart + i).split('\n').length;
    console.log(`Close } at line ${line}, current braces level: ${braces}`);
  }
}

console.log("Final braces balance inside JSX:", braces);
