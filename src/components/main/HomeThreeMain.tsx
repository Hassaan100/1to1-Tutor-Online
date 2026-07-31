import AboutSection3 from "@/components/about/AboutSection3";
import BannerSection3 from "@/components/banner/BannerSection3";
import BlogSection3 from "@/components/blog/BlogSection3";
import CategorySection3 from "@/components/category/CategorySection3";
import CourseSection3 from "@/components/course/CourseSection3";
import CtaSection from "@/components/cta/CtaSection";
import TeamSection2 from "@/components/team/TeamSection2";
import TestimonySection2 from "@/components/testimony/TestimonySection2";

const HomeThreeMain = () => {
  return (
    <>
      <main>
        <BannerSection3 />
        <AboutSection3 />
        <CategorySection3 />
        <CourseSection3 />

        <TeamSection2 />
        <TestimonySection2 />
        <BlogSection3 />
        <CtaSection style="h3_cta-area" />
      </main>
    </>
  );
};

export default HomeThreeMain;
