import fs from 'fs';
const files = [
  'tailwind.config.ts',
  'app/globals.css',
  'app/layout.tsx',
  'app/studio/page.tsx',
  'app/creator/page.tsx',
  'app/vault/page.tsx',
  'app/profile/page.tsx'
];
const map = {
  '#00f0ff': '#aa00ff',
  '#006970': '#4a0072',
  '#dbfcff': '#e8c9ff',
  '#00dbe9': '#9d00ff'
};
files.forEach(f => {
  try {
    let content = fs.readFileSync(f, 'utf8');
    for (const [key, value] of Object.entries(map)) {
      content = content.replace(new RegExp(key, 'gi'), value);
    }
    fs.writeFileSync(f, content);
  } catch (e) {
    console.error(`Failed on ${f}:`, e.message);
  }
});
console.log('Colors replaced successfully');
