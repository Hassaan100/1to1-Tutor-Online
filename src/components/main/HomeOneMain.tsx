import AboutSection from "@/components/about/AboutSection";
import BannerSection from "@/components/banner/BannerSection";
import BlogSection from "@/components/blog/BlogSection";
import BrandSection from "@/components/brands/BrandSection";
import CategorySection from "@/components/category/CategorySection";
import CounterSection from "@/components/counter/CounterSection";
import CourseSection from "@/components/course/CourseSection";
import EventSection from "@/components/event/EventSection";
import MainLayout from "@/components/layout/MainLayout";
import TestimonySection from "@/components/testimony/TestimonySection";
import HeaderSection2 from "../header/HeaderSection2";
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
import FooterSection from "../footer/FooterSection";
import MobileMenuModal from "../modal/MobileMenuModal";

const HomeOneMain = () => {
  return (
    <MainLayout>
      <HeaderSection2 />
      <main>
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
      <FooterSection style="h2_footer-area" whiteLogo />
      {/* Modals */}
      <MobileMenuModal />
    </MainLayout>
  );
};

export default HomeOneMain;
