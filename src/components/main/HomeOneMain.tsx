import CounterSection from "@/components/counter/CounterSection";
import MainLayout from "@/components/layout/MainLayout";
import BannerSection2 from "../banner/BannerSection2";
import GettingStartedSection from "../getting-started/GettingStartedSection";
import CategorySection2 from "../category/CategorySection2";
import CourseSection2 from "../course/CourseSection2";
import AboutSection2 from "../about/AboutSection2";
import VideoModal from "../modal/VideoModal";
import CtaSection2 from "../cta/CtaSection2";
import PricingSection from "../pricing/PricingSection";
import TeamSection from "../team/TeamSection";
import BlogSection2 from "../blog/BlogSection2";
import CtaSection from "../cta/CtaSection";

const HomeOneMain = () => {
  return (
    <MainLayout>
      <main className="home-one-page">
        <BannerSection2 />
        <CounterSection style="pt-120 pb-110" />
        <GettingStartedSection />
        <CategorySection2 />
        <CourseSection2 />
        <AboutSection2 />
        <VideoModal />
        <CtaSection2 />
        <PricingSection />
        <TeamSection />
        <BlogSection2 />
        <CtaSection />
      </main>
    </MainLayout>
  );
};

export default HomeOneMain;
