import * as ts from 'typescript';

const fileName = 'src/app/diamonds/page.tsx';
const program = ts.createProgram([fileName], {
  jsx: ts.JsxEmit.React,
  noEmit: true
});

const diagnostics = ts.getPreEmitDiagnostics(program);

for (const diag of diagnostics) {
  if (diag.file) {
    const { line, character } = ts.getLineAndCharacterOfPosition(diag.file, diag.start!);
    const message = ts.flattenDiagnosticMessageText(diag.messageText, '\n');
    console.log(`${diag.file.fileName} (${line + 1},${character + 1}): ${message}`);
  } else {
    console.log(ts.flattenDiagnosticMessageText(diag.messageText, '\n'));
  }
}
