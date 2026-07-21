const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');

let braces = 0;
let parens = 0;

for (let i = 0; i < content.length; i++) {
  const char = content[i];
  if (char === '{') braces++;
  if (char === '}') braces--;
  if (char === '(') parens++;
  if (char === ')') parens--;
}

console.log("Braces count (should be 0 if balanced):", braces);
console.log("Parens count (should be 0 if balanced):", parens);
