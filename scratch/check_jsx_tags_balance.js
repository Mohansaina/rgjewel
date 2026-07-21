const fs = require('fs');
const content = fs.readFileSync('src/app/diamonds/page.tsx', 'utf8');

const returnStart = content.indexOf('return (\n    <div className="max-w-7xl mx-auto');
const returnEnd = content.indexOf('export default function DiamondsPage()');

const jsxPart = content.substring(returnStart, returnEnd);
const lines = content.split('\n');

const stack = [];

// Match JSX tags: <TagName ...> or </TagName>
// We also need to ignore self-closing tags <TagName ... />
const tagRegex = /<(\/?[a-zA-Z0-9.]+)(?:\s+[^>]*?)?(\/?)>/g;

let match;
while ((match = tagRegex.exec(jsxPart)) !== null) {
  const tagName = match[1];
  const isClosing = tagName.startsWith('/');
  const isSelfClosing = match[2] === '/';
  
  if (isSelfClosing) continue;
  
  const name = isClosing ? tagName.substring(1) : tagName;
  
  // Ignore tags that are not React/HTML tags or are lowercase and we don't care,
  // but actually it's safer to trace all structural tags: div, section, p, h1-6, button, form, select, option, label, span, Link, Suspense, and custom components.
  // Let's filter out common self-closing html tags if they were not marked as self-closing: img, input, hr, br.
  if (['img', 'input', 'hr', 'br'].includes(name.toLowerCase())) continue;
  
  const absIndex = returnStart + match.index;
  const line = content.substring(0, absIndex).split('\n').length;
  
  if (isClosing) {
    if (stack.length === 0) {
      console.log(`Unmatched closing tag </${name}> at line ${line}`);
    } else {
      const popped = stack.pop();
      if (popped.name !== name) {
        console.log(`Mismatch: Opened <${popped.name}> at line ${popped.line}, but closed </${name}> at line ${line}`);
        // Put it back to keep tracking
        stack.push(popped);
      }
    }
  } else {
    stack.push({ name, line });
  }
}

console.log("Unclosed tags remaining at the end:");
while (stack.length > 0) {
  const popped = stack.pop();
  console.log(`  <${popped.name}> opened at line ${popped.line}`);
}
