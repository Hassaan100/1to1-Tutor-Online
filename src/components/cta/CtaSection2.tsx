"use client";

import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

interface CtaSection2Props {
  countryName?: string;
}

const CtaSection2 = ({ countryName }: CtaSection2Props) => {
  return (
    <section className="bg-[var(--clr-theme-primary)] px-2 py-12 lg:py-16 relative overflow-hidden rounded-none">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1250px] relative z-10">
        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
          <h2 className="text-[32px] sm:text-[40px] lg:text-[46px] font-extrabold text-white! ff-heading leading-[1.15] mb-4">
            Are You Ready To Start{" "}
            <span className="relative inline-block mt-2 sm:mt-0 text-white">
              Your Course?
            </span>
          </h2>

          <p className="text-[16px] leading-relaxed text-white/90! font-medium mb-10 max-w-2xl mx-auto">
            {countryName
              ? `Join thousands of students across ${countryName} and embark on a transformative learning journey tailored just for you.`
              : "Join thousands of students globally and embark on a transformative learning journey tailored just for you."}
          </p>

          {/* Buttons Row - Modern Brand Responsive Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mt-2">
            <Link
              href="/courses"
              className="btn-secondary"
            >
              <span>View All Courses</span>
              <FaArrowRightLong />
            </Link>

            <Link
              href="/contact"
              className="btn-outline-white"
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
