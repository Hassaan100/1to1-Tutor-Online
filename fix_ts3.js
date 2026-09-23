const fs = require('fs');

const replaceInFile = (file, replacements) => {
  if (!fs.existsSync(file)) return;
  let content = fs.readFileSync(file, 'utf8');
  for (let [search, replace] of replacements) {
    if (typeof search === 'string') {
      content = content.split(search).join(replace);
    } else {
      content = content.replace(search, replace);
    }
  }
  fs.writeFileSync(file, content);
};

replaceInFile('src/components/faq/HomeFaqSection.tsx', [
  ['import { FaRegEnvelope } from "react-icons/fa6";', ''],
  ['ease: "easeOut" as const as const', 'ease: "easeOut"'],
  ['ease: "easeOut" as const', 'ease: "easeOut"'],
  ['const containerVariants = {', 'const containerVariants: any = {'],
  ['const itemVariants = {', 'const itemVariants: any = {'],
  ['} as any as any', '} as any'],
  ['} as any', '}']
]);

replaceInFile('src/components/getting-started/HowItWork.tsx', [
  ['(item, index) =>', '(item) =>']
]);

console.log("Fixed remaining TS errors");
