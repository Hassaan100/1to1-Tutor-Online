"use client";

import { FaArrowRight } from "react-icons/fa";
import { useCustomContext } from "@/context/context";

interface BookConsultationBtnProps {
  countryName?: string;
}

export default function BookConsultationBtn({ countryName }: BookConsultationBtnProps) {
  const { openAssessmentModal } = useCustomContext();

  return (
    <button
      type="button"
      onClick={() =>
        openAssessmentModal({
          country: countryName || undefined,
          pricingPlan: "Book a Free Consultation",
        })
      }
      className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! cursor-pointer text-[14px]! leading-[20px]! px-[20px]! sm:px-[24px]! py-[12px]!"
    >
      <span>Book a Free Consultation</span>
      <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}
