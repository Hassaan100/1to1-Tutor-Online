import AboutSection2 from "@/components/about/AboutSection2";
import MainLayout from "@/components/layout/MainLayout";
import BreadcrumbSection from "../breadcrumb/BreadcrumbSection";

const AboutMain = () => {
  return (
    <MainLayout>
      <BreadcrumbSection badge="About Us"
        title="Learning Made "
        highlight="Simple"
        description="We provide personalized tutoring that helps students understand more, stress less, and achieve their goals." />
      <AboutSection2 />

    </MainLayout>
  );
};

export default AboutMain;
