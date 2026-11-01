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
      className="btn-primary cursor-pointer text-[14px]! px-5! py-4!"
    >
      <span>Book a Free Consultation</span>
      <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}
