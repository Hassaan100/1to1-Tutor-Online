import BreadcrumbSection from "@/components/breadcrumb/BreadcrumbSection";
import MainLayout from "@/components/layout/MainLayout";
import FaqPageSection from "@/components/faq/FaqPageSection";
import CtaSection2 from "@/components/cta/CtaSection2";

const FaqMain = () => {
  return (
    <MainLayout>
      <BreadcrumbSection
        badge="FAQ"
        title="Frequently Asked "
        highlight="Questions"
        description="Find answers to common questions about our personalised online tutoring services, lesson structure, and how we help students succeed."
      />
      <FaqPageSection />
      <CtaSection2 />
    </MainLayout>
  );
};

export default FaqMain;
