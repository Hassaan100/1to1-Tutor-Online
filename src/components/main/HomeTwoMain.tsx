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
import FreeQuranPopup from "@/components/modal/FreeQuranPopup";
import FreeQuranSection from "@/components/quran/FreeQuranSection";
import CountriesWeServe from "@/components/curriculum/CountriesWeServe";

const HomeTwoMain = () => {
  return (
    <>
      <main>
        <FreeQuranPopup />
        <BannerSection2 />
        <CategorySection2 />
        <CounterSection style="py-[50px]" />
        <FreeQuranSection />
        <CountriesWeServe />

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
