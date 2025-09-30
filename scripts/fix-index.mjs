import { readFileSync, writeFileSync } from 'fs';

const path = 'dist/index.html';
let s = readFileSync(path, 'utf8');
// Remplace href="./output.css" (quotes simples ou doubles) par href="./styles.css"
s = s.replace(/href=['"]\.\/output\.css['"]/g, 'href="./styles.css"');
writeFileSync(path, s);
console.log('Updated CSS href in dist/index.html');
