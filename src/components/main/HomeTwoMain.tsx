import AboutSection2 from "@/components/about/AboutSection2";
import BannerSection2 from "@/components/banner/BannerSection2";
import CategorySection2 from "@/components/category/CategorySection2";
import CounterSection from "@/components/counter/CounterSection";
import CtaSection2 from "@/components/cta/CtaSection2";

import HomeFaqSection from "@/components/faq/HomeFaqSection";
import HomeTestimonialSection from "@/components/testimony/HomeTestimonialSection";
import ParentVideoReviews from "@/components/testimony/ParentVideoReviews";
import HomeLearningPlans from "@/components/education/HomeLearningPlans";
import AdmissionSection from "../admission/AdmissionSection";

import FreeQuranSection from "@/components/quran/FreeQuranSection";
import CountriesWeServe from "@/components/curriculum/CountriesWeServe";
import HowItWork from "../getting-started/HowItWork";
import HassleFreeRelationship from "../getting-started/HassleFreeRelationship";
import PricingSection from "../pricing/PricingSection";

const HomeTwoMain = () => {
  return (
    <>
      <main>
        {/* <FreeQuranPopup /> */}
        <BannerSection2 />
        <CategorySection2 />
        <CounterSection style="py-[50px]" />
        <FreeQuranSection />
        <CountriesWeServe />

        {/* <CourseSection2 /> */}
        <AboutSection2 />
        {/* <BrandSection variant style="h6_brand-area pt-120" /> */}

        {/* <VideoModal /> */}
        {/* <GettingStartedSection /> */}
        <HowItWork />
        <HassleFreeRelationship />
        <PricingSection hideTabs />
        <AdmissionSection />
        {/* <TeamSection /> */}
        <HomeTestimonialSection />
        <ParentVideoReviews />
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
