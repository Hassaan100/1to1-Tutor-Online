import HeaderSection from "../header/HeaderSection";
import CtaSection from "../cta/CtaSection";
import FooterSection from "../footer/FooterSection";
import MobileMenuModal from "../modal/MobileMenuModal";
import type { ReactNode } from "react";
interface Props {
  children: ReactNode;
}
const MainLayout = ({ children }: Props) => {
  return (
    <>
      <HeaderSection />
      <main>
        {children}
        <CtaSection />
      </main>
      <FooterSection />
      {/* Modals */}
      <MobileMenuModal />
    </>
  );
};

export default MainLayout;
