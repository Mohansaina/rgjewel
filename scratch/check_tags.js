const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');

// Simple regex to find HTML/JSX tags
const tagRegex = /<(\/?[a-zA-Z][a-zA-Z0-9:-]*)(?:\s+[^>]*?)?\/?>/g;
let match;
const stack = [];

// Lines array to map char index to line number
const lines = content.split('\n');
function getLineNumber(index) {
  let count = 0;
  for (let i = 0; i < lines.length; i++) {
    count += lines[i].length + 1; // +1 for newline
    if (count > index) return i + 1;
  }
  return lines.length;
}

while ((match = tagRegex.exec(content)) !== null) {
  const fullTag = match[0];
  const tagName = match[1];
  const isClosing = tagName.startsWith('/');
  const isSelfClosing = fullTag.endsWith('/>');
  const line = getLineNumber(match.index);

  if (isSelfClosing) {
    continue;
  }

  const name = isClosing ? tagName.substring(1) : tagName;

  // Ignore standard lowercase html tags unless they are structural like div, section, button, form
  if (!['div', 'section', 'button', 'form', 'Link', 'Suspense', 'iframe', 'select', 'option', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'label', 'input'].includes(name)) {
    // If it's a custom React component, we still want to trace it
    if (name[0] !== name[0].toUpperCase()) continue; 
  }

  if (isClosing) {
    if (stack.length === 0) {
      console.log(`Unmatched closing tag: </${name}> at line ${line}`);
    } else {
      const popped = stack.pop();
      if (popped.name !== name) {
        console.log(`Mismatch: Opened <${popped.name}> at line ${popped.line}, but closed </${name}> at line ${line}`);
      }
    }
  } else {
    stack.push({ name, line });
  }
}

while (stack.length > 0) {
  const popped = stack.pop();
  console.log(`Unclosed tag: <${popped.name}> opened at line ${popped.line}`);
}
