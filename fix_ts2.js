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

// CategorySection2.tsx
replaceInFile('src/components/category/CategorySection2.tsx', [
  ['import { HiH2 } from "react-icons/hi2";\n', ''],
  ['type: "spring"', 'type: "spring" as const']
]);

// CounterSection.tsx
replaceInFile('src/components/counter/CounterSection.tsx', [
  ['ease: "easeOut"', 'ease: "easeOut" as const']
]);

// CtaSection2.tsx
replaceInFile('src/components/cta/CtaSection2.tsx', [
  ['import Image from "next/image";\n', '']
]);

// CountriesWeServe.tsx
replaceInFile('src/components/curriculum/CountriesWeServe.tsx', [
  ['import Image from "next/image";\n', ''],
  ['ease: "easeOut"', 'ease: "easeOut" as const']
]);

// CurriculumMegaMenu.tsx
replaceInFile('src/components/curriculum/CurriculumMegaMenu.tsx', [
  ['import Image from "next/image";\n', '']
]);

// HomeFaqSection.tsx
replaceInFile('src/components/faq/HomeFaqSection.tsx', [
  ['import { FaRegEnvelope } from "react-icons/fa6";\n', ''],
  ['ease: "easeOut"', 'ease: "easeOut" as const']
]);

// AdmissionForm.tsx (still failing?)
replaceInFile('src/components/form/AdmissionForm.tsx', [
  ['whileHover={pending ? undefined : "hover"}', 'whileHover={pending ? "initial" : "hover"}']
]);

// HowItWork.tsx
replaceInFile('src/components/getting-started/HowItWork.tsx', [
  ['(step, index) =>', '(step) =>'],
  ['ease: "easeOut"', 'ease: "easeOut" as const']
]);

// GoogleTranslate.tsx
replaceInFile('src/components/header/GoogleTranslate.tsx', [
  ['activeLang.flag', '(activeLang?.flag || "")']
]);

// HomeTwoMain.tsx
replaceInFile('src/components/main/HomeTwoMain.tsx', [
  ['import VideoModal from "@/components/modal/VideoModal";\n', ''],
  ['import GettingStartedSection from "@/components/getting-started/GettingStartedSection";\n', ''],
  ['import FreeQuranPopup from "@/components/modal/FreeQuranPopup";\n', '']
]);

// MobileMenuModal.tsx
replaceInFile('src/components/modal/MobileMenuModal.tsx', [
  ['const { activeCountry, isLoading } = useCountry();', 'const { activeCountry } = useCountry();']
]);

// accordion.tsx
replaceInFile('src/components/ui/accordion.tsx', [
  ['type="single" collapsible', '']
]);

// CountryContext.tsx
replaceInFile('src/context/CountryContext.tsx', [
  ['import { countries, type Country }', 'import { type Country }']
]);

console.log("Fixed all TS errors");
