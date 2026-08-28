import BreadcrumbSection from "@/components/breadcrumb/BreadcrumbSection";
import BecomeTutorForm from "@/components/tutor/BecomeTutorForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Become a Tutor | 1to1 Online Tutor",
  description:
    "Apply to become a tutor at 1TO1 Online Tutor. Share your subjects, experience and availability — our team will get back to you shortly.",
};

const page = () => {
  return (
    <div>
      <section className="tutor-apply-area pt-[100px] pb-[100px]">
        <div className="container">
          <div className="flex flex-wrap justify-center">
            <div className="w-full lg:w-9/12">
              <BecomeTutorForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default page;
