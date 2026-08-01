import AboutSection from "@/components/about/AboutSection";
import BlogSection2 from "@/components/blog/BlogSection2";
import AboutValues from "@/components/about/AboutValues";
import BreadcrumbSection from "@/components/breadcrumb/BreadcrumbSection";
import MainLayout from "@/components/layout/MainLayout";

const AboutMain = () => {
  return (
    <MainLayout>
      <BreadcrumbSection title="About Us" />
      <AboutSection />
      <AboutValues />
      {/* <BlogSection2 /> */}
    </MainLayout>
  );
};

export default AboutMain;
