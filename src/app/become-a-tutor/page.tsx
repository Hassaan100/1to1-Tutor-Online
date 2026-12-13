import BecomeTutorForm from "@/components/tutor/BecomeTutorForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Tutor | 1to1 Tutor Online",
  description:
    "Apply to become a tutor at 1TO1 Tutor Online. Share your subjects, experience and availability — our team will get back to you shortly.",
};

const BecomeTutorPage = () => {
  return (
    <div className="relative min-h-screen bg-[#F8FAFC]">
      {/* Breadcrumb Top */}
      {/* <BreadcrumbSection title="Become a Tutor" /> */}

      {/* Main Section with Subtle Background Image & Pattern like Pricing / About Us */}
      <section className="relative overflow-hidden! py-14 sm:py-20 lg:py-24">
        {/* Background Image Overlay from assets */}
        <div className="pointer-events-none absolute inset-0 bg-[url('/images/banners/section-bg.webp')] bg-cover bg-center opacity-[0.045]" />

        {/* Ambient Decorative Glows */}
        <div className="pointer-events-none absolute -left-48 top-1/4 h-96 w-96 rounded-full bg-[#07B79A]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-48 bottom-1/4 h-96 w-96 rounded-full bg-[#012454]/10 blur-3xl" />

        <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! relative z-10 max-w-6xl sm:px-6 lg:px-8">
          <BecomeTutorForm />
        </div>
      </section>
    </div>
  );
};

export default BecomeTutorPage;
