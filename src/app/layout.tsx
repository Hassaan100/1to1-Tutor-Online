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
import { CountryProvider } from "@/context/CountryContext";
import HeaderSection2 from "@/components/header/HeaderSection2";
import FooterSection from "@/components/footer/FooterSection";
import MobileMenuModal from "@/components/modal/MobileMenuModal";
import AssessmentModal from "@/components/modal/AssessmentModal";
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
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Lato:ital,wght@0,100;0,300;0,400;0,700;0,900;1,100;1,300;1,400;1,700;1,900&family=Oswald&display=swap" rel="stylesheet" />
        <style>{`
          h1, h2, h3, h4, h5, h6, .section-title, .ff-heading {
            font-family: 'Oswald', sans-serif !important;
            font-optical-sizing: auto;
            font-style: normal;
            color: #1e1e1e !important
          }
          p, span {
            font-family: 'Inter', sans-serif !important;
            font-optical-sizing: auto;
            font-weight: 500;
            font-style: normal;
          }
        `}</style>
      </head>
      <body className={`${roboto.variable} ${sansita_swashed.variable}`}>
        <CountryProvider>
          <ContextProvider>
            <ScrollToTop />
            <TopBar />
            <HeaderSection2 />
            {children}
            <Toaster position="top-right" richColors />

            <FooterSection />
            <MobileMenuModal />
            <AssessmentModal />
          </ContextProvider>
        </CountryProvider>
        <ToastContainer />
      </body>
    </html>
  );
}
