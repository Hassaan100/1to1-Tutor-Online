const fs = require('fs');

const replaceInFile = (file, replacements) => {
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

// HomeTwoMain.tsx
replaceInFile('src/components/main/HomeTwoMain.tsx', [
  ['import VideoModal from "@/components/modal/VideoModal";\n', ''],
  ['import GettingStartedSection from "@/components/getting-started/GettingStartedSection";\n', ''],
  ['import FreeQuranPopup from "@/components/modal/FreeQuranPopup";\n', '']
]);

// GoogleTranslate.tsx
replaceInFile('src/components/header/GoogleTranslate.tsx', [
  ['import Image from "next/image";\n', ''],
  [/activeLang\.flag/g, '(activeLang?.flag || "")'],
  [/activeLang\.name/g, '(activeLang?.name || "")']
]);

// PricingSection.tsx
replaceInFile('src/components/pricing/PricingSection.tsx', [
  ['import BreadcrumbSection from "../breadcrumb/BreadcrumbSection";\n', '']
]);

// FreeQuranSection.tsx
replaceInFile('src/components/quran/FreeQuranSection.tsx', [
  ['import { FaCheckCircle, FaStar } from "react-icons/fa";', 'import { FaCheckCircle } from "react-icons/fa";'],
  ['import { FaArrowRightLong } from "react-icons/fa6";\n', '']
]);

// HomeTestimonialSection.tsx
replaceInFile('src/components/testimony/HomeTestimonialSection.tsx', [
  ['import Image from "next/image";\n', ''],
  [/story\.name\.charAt/g, '(story.name || "").charAt'],
  [/story\.name/g, '(story.name || "")']
]);

// accordion.tsx
replaceInFile('src/components/ui/accordion.tsx', [
  ['type="single" collapsible', '']
]);

// CountryContext.tsx
replaceInFile('src/context/CountryContext.tsx', [
  ['import { countries, type Country }', 'import { type Country }']
]);

// MobileMenuModal.tsx
replaceInFile('src/components/modal/MobileMenuModal.tsx', [
  ['const { activeCountry, isLoading } = useCountry();', 'const { activeCountry } = useCountry();']
]);

// AdmissionForm.tsx
replaceInFile('src/components/form/AdmissionForm.tsx', [
  ['whileHover={pending ? undefined : "hover"}', 'whileHover={pending ? "initial" : "hover"}']
]);

// HowItWork.tsx
replaceInFile('src/components/getting-started/HowItWork.tsx', [
  ['(step, index) =>', '(step) =>'],
  ['ease: "easeOut"', 'ease: "easeOut" as const']
]);

// HomeFaqSection.tsx
replaceInFile('src/components/faq/HomeFaqSection.tsx', [
  ['ease: "easeOut"', 'ease: "easeOut" as const']
]);

// HassleFreeRelationship.tsx
replaceInFile('src/components/getting-started/HassleFreeRelationship.tsx', [
  ['type: "spring"', 'type: "spring" as const']
]);

console.log("Fixed all TS errors");
