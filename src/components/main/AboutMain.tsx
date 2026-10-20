import AboutSection2 from "@/components/about/AboutSection2";
import MainLayout from "@/components/layout/MainLayout";
import BreadcrumbSection from "../breadcrumb/BreadcrumbSection";

const AboutMain = () => {
  return (
    <MainLayout>
      <BreadcrumbSection title="About Us" />
      <AboutSection2 />

    </MainLayout>
  );
};

export default AboutMain;
