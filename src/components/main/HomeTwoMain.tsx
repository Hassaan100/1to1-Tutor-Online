import AboutSection2 from "@/components/about/AboutSection2";
import BannerSection2 from "@/components/banner/BannerSection2";
import CategorySection2 from "@/components/category/CategorySection2";
import CounterSection from "@/components/counter/CounterSection";
import CtaSection2 from "@/components/cta/CtaSection2";
import VideoModal from "@/components/modal/VideoModal";
import GettingStartedSection from "@/components/getting-started/GettingStartedSection";
import HomeFaqSection from "@/components/faq/HomeFaqSection";
import HomeTestimonialSection from "@/components/testimony/HomeTestimonialSection";
import HomeLearningPlans from "@/components/education/HomeLearningPlans";
import AdmissionSection from "../admission/AdmissionSection";
import BrandSection from "../brands/BrandSection";

const HomeTwoMain = () => {
  return (
    <>
      <main>
        <BannerSection2 />
        <CategorySection2 />
        <CounterSection style="pt-50 pb-50" />

        {/* <CourseSection2 /> */}
        <AboutSection2 />
        {/* <BrandSection variant style="h6_brand-area pt-120" /> */}

        <VideoModal />
        <GettingStartedSection />
        {/* <PricingSection /> */}
        <AdmissionSection />
        {/* <TeamSection /> */}
        <HomeTestimonialSection />
        <HomeLearningPlans />
        <HomeFaqSection />
        <CtaSection2 />
        {/* <BlogSection2 /> */}
        {/* <CtaSection /> */}
      </main>
    </>
  );
};

export default HomeTwoMain;
