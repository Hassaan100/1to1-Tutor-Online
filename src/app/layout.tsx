import { roboto, sansita_swashed } from "./fonts";
import "@/styles/tailwind.css";
import "@/styles/css/bootstrap.min.css";
import "@/styles/css/fontawesome-all.min.css";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "@/styles/scss/main.scss";
import { ToastContainer } from "react-toastify";
import { ContextProvider } from "@/context/context";
import HeaderSection2 from "@/components/header/HeaderSection2";
import FooterSection from "@/components/footer/FooterSection";
import MobileMenuModal from "@/components/modal/MobileMenuModal";
import TopBar from "@/components/header/TopBar";
import ScrollToTop from "@/components/utils/ScrollToTop";
import { Toaster } from "sonner";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${sansita_swashed.variable}`}>
        <ContextProvider>
          <ScrollToTop />
          <TopBar />
          <HeaderSection2 />
          {children}
          <Toaster position="top-right" richColors />

          <FooterSection style="h2_footer-area" whiteLogo />
          <MobileMenuModal />
        </ContextProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
