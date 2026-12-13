"use client";

import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa6";

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show button when user scrolls down more than 250px
      if (window.scrollY > 250) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToHeader = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToHeader}
      aria-label="Scroll to top of page"
      className={`fixed bottom-6 right-6 z-[999] flex h-12 w-12 items-center justify-center rounded-full! bg-[#108E85] text-white! [box-shadow:0_1rem_3rem_rgba(0,0,0,.175)]! shadow-[#108E85]/35 transition-all duration-300 ease-out hover:bg-[#0d736b] hover:shadow-xl hover:shadow-[#108E85]/45 hover:-translate-y-1 active:translate-y-0 focus:outline-hidden focus:ring-2 focus:ring-[#108E85] focus:ring-offset-2 ${isVisible
        ? "opacity-100! scale-100 translate-y-0 pointer-events-auto"
        : "opacity-0! scale-90 translate-y-4 pointer-events-none"
        } group`}
    >
      <FaArrowUp className="text-base transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
