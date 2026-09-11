"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import HeaderMenu from "./HeaderMenu";
// import GoogleTranslate from "./GoogleTranslate";
import { useCustomContext } from "@/context/context";
import Image from "next/image";

interface Props {
  variant?: boolean;
}

const HeaderSection2 = ({ variant }: Props) => {
  const { toggleMobileMenu } = useCustomContext();
  const [isSticky, setIsSticky] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 120);
    };

    const updateHeaderHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    updateHeaderHeight();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", updateHeaderHeight);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateHeaderHeight);
    };
  }, []);

  return (
    <>
      <header>
        <div
          ref={headerRef}
          className={`h2_header-area ${
            variant ? "h4_header-area" : ""
          } header-sticky ${isSticky ? "sticky" : ""}`}
        >
          <div className="container">
            <div className="h2_header-shell">
              <div className="h2_header-left">
                <div className="h2_header-logo">
                  <Image
                    width={250}
                    height={150}
                    src="/assets/img/logo.webp"
                    alt="logo"
                  />
                  {/* <Link href="/">
                    <h4>
                      <span style={{ color: "#012454" }}>1to1 </span>
                      TutorOnline
                    </h4>
                  </Link> */}
                </div>
              </div>

              <div className="d-none d-xl-flex h2_header-middle gap-5">
                <HeaderMenu
                  menuStyle={`h2_main-menu ${variant ? "h4_main-menu" : ""}`}
                />
              </div>

              <div className="h2_header-right flex gap-3">
                {/* <GoogleTranslate /> */}
                <div className="h2_header-btn d-none d-sm-block">
                  <Link
                    href="/contact?trial=true"
                    className="header-btn theme-btn theme-btn-medium header-trial-btn"
                  >
                    Book a Free Trial
                  </Link>
                </div>
                <div className="h2_header-btn d-none d-sm-block">
                  <Link
                    href="/sign-up"
                    className={`header-btn theme-btn ${
                      variant ? "theme-btn-4" : "theme-btn-medium"
                    } header-secondary-btn`}
                  >
                    {variant ? "Sign Up Now" : "Sign Up"}
                  </Link>
                </div>
                <div
                  className="header-menu-bar d-xl-none ml-10"
                  role="button"
                  tabIndex={0}
                  onClick={toggleMobileMenu}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      toggleMobileMenu();
                    }
                  }}
                >
                  <span className="header-menu-bar-icon side-toggle">
                    <i className="fa-light fa-bars"></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {isSticky && <div style={{ height: `${headerHeight}px` }} />}
    </>
  );
};

export default HeaderSection2;
