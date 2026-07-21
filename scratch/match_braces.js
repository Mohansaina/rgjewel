const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');
const lines = content.split('\n');

const stack = [];

for (let i = 0; i < lines.length; i++) {
  const lineContent = lines[i];
  for (let j = 0; j < lineContent.length; j++) {
    const char = lineContent[j];
    if (char === '{') {
      stack.push({ line: i + 1, char: j + 1 });
    } else if (char === '}') {
      if (stack.length === 0) {
        console.log(`Unmatched } at line ${i + 1}:${j + 1}`);
      } else {
        stack.pop();
      }
    }
  }
}

while (stack.length > 0) {
  const popped = stack.pop();
  console.log(`Unmatched { at line ${popped.line}:${popped.char}`);
}
