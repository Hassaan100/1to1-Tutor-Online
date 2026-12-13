"use client";

import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import { useCountry } from "@/context/CountryContext";

interface CtaSection2Props {
  countryName?: string;
  countryCode?: string;
}

const CtaSection2 = ({ countryName, countryCode }: CtaSection2Props) => {
  const { activeCountry } = useCountry();
  const resolvedCode = (countryCode || activeCountry?.code || "gb").toLowerCase();
  const curriculumUrl = `/curriculum/${resolvedCode}`;
  return (
    <section className="bg-[var(--clr-theme-primary)] px-2! py-10 sm:py-12 lg:py-16 relative overflow-hidden! rounded-none">
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! sm:px-6 lg:px-8 max-w-[1250px] relative z-10">
        <div className="relative z-10 flex flex-col items-center text-center! max-w-4xl mx-auto!">
          {/* Heading: scales from phones to large desktops */}
          <h2 className="text-[24px] min-[400px]:text-[26px] sm:text-[30px] md:text-[34px] lg:text-[45px]! font-bold text-white! ff-heading leading-[1.2] text-balance mb-4! sm:mb-4">
            Are You {" "}
            <span className="relative inline-block mt-1! sm:mt-0 text-[var(--clr-theme-secondary)] font-bold!">
              Ready To Start {" "}
            </span>
            {" "}Your Course?
          </h2>

          {/* Paragraph */}
          <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-relaxed text-white/90! font-medium mb-7 sm:mb-8 lg:mb-10 max-w-xs min-[480px]:max-w-md sm:max-w-xl lg:max-w-2xl mx-auto!">
            {countryName
              ? `Join thousands of students across ${countryName} and embark on a transformative learning journey tailored just for you.`
              : "Join thousands of students globally and embark on a transformative learning journey tailored just for you."}
          </p>

          {/* Buttons: stacked & full width on mobile, side by side from sm */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4! sm:gap-4 w-full max-w-xs min-[480px]:max-w-sm sm:max-w-none sm:w-auto">
            <Link
              href={curriculumUrl}
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto justify-center"
            >
              <span>View All Subjects</span>
              <FaArrowRightLong />
            </Link>

            <Link
              href="/contact"
              className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:2px_solid_#ffffff]! bg-transparent! text-white! [box-shadow:0_10px_15px_-3px_rgba(0,0,0,0.15)]! hover:bg-white! hover:[border-color:#ffffff]! hover:text-[var(--clr-theme-primary,#012454)]! hover:[box-shadow:0_20px_25px_-5px_rgba(0,0,0,0.25)]! focus-visible:[outline:3px_solid_rgba(255,255,255,0.5)]! focus-visible:[outline-offset:3px]! w-full sm:w-auto justify-center"
            >
              <span>Contact Us</span>
              <FaArrowRightLong />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection2; 