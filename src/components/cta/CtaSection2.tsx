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
    <section className="bg-[var(--clr-theme-primary)] px-2 py-10 sm:py-12 lg:py-16 relative overflow-hidden rounded-none">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1250px] relative z-10">
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Heading: scales from phones to large desktops */}
          <h2 className="text-[24px] min-[400px]:text-[26px] sm:text-[30px] md:text-[34px] lg:text-[45px]!  font-bold text-white! ff-heading leading-[1.2] text-balance mb-3 sm:mb-4">
            Are You {" "}
            <span className="relative inline-block mt-1 sm:mt-0 text-[var(--clr-theme-secondary)] font-bold!">
              Ready To Start {" "}
            </span>
            {" "}Your Course?
          </h2>

          {/* Paragraph */}
          <p className="text-[14px] sm:text-[15px] lg:text-[16px] leading-relaxed text-white/90! font-medium mb-7 sm:mb-8 lg:mb-10 max-w-xs min-[480px]:max-w-md sm:max-w-xl lg:max-w-2xl mx-auto">
            {countryName
              ? `Join thousands of students across ${countryName} and embark on a transformative learning journey tailored just for you.`
              : "Join thousands of students globally and embark on a transformative learning journey tailored just for you."}
          </p>

          {/* Buttons: stacked & full width on mobile, side by side from sm */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-xs min-[480px]:max-w-sm sm:max-w-none sm:w-auto">
            <Link
              href={curriculumUrl}
              className="btn-secondary w-full sm:w-auto justify-center"
            >
              <span>View All Subjects</span>
              <FaArrowRightLong />
            </Link>

            <Link
              href="/contact"
              className="btn-outline-white w-full sm:w-auto justify-center"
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