"use client";

import { useState, useEffect, useRef } from "react";
import HeaderMenu from "./HeaderMenu";
import { useCustomContext } from "@/context/context";
import Link from "next/link";
import GoogleTranslate from "./GoogleTranslate";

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
      if (window.scrollY > 120) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    const updateHeaderHeight = () => {
      if (headerRef.current) {
        setHeaderHeight(headerRef.current.offsetHeight);
      }
    };

    // Get initial header height
    updateHeaderHeight();

    // Listen for scroll
    window.addEventListener("scroll", handleScroll);

    // Listen for resize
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
            <div className="row align-items-center">
              {/* =====================================================
                  LOGO
              ====================================================== */}

              <div className="col-xl-3 col-sm-7 col-6">
                <div className="h2_header-left">
                  <div className="h2_header-logo">
                    <Link href="/">
                      <h4>
                        <span
                          style={{
                            color: "#1268eb",
                          }}
                        >
                          1to1{" "}
                        </span>
                        TutorOnline
                      </h4>
                    </Link>
                  </div>
                </div>
              </div>

              {/* =====================================================
                  DESKTOP MENU
              ====================================================== */}

              <div className="col-xl-6 d-none d-xl-block">
                <div className="h2_header-middle header-menu-fixed">
                  <HeaderMenu
                    menuStyle={`h2_main-menu ${variant ? "h4_main-menu" : ""}`}
                  />
                </div>
              </div>

              {/* =====================================================
                  RIGHT SIDE
              ====================================================== */}

              <div className="col-xl-3 col-sm-5 col-6">
                <div className="h2_header-right">
                  {/* LANGUAGE */}

                  <GoogleTranslate />

                  {/* SIGN UP */}

                  <div className="h2_header-btn d-none d-sm-block">
                    <Link
                      href="/sign-up"
                      className={`header-btn theme-btn ${
                        variant ? "theme-btn-4" : "theme-btn-medium"
                      }`}
                    >
                      {variant ? "Sign Up Now" : "Sign Up"}
                    </Link>
                  </div>

                  {/* MOBILE MENU */}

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
        </div>
      </header>

      {/* =====================================================
          STICKY HEADER SPACER
      ====================================================== */}

      {isSticky && (
        <div
          style={{
            height: `${headerHeight}px`,
          }}
        />
      )}

      {/* =====================================================
          DESKTOP MENU STYLING
      ====================================================== */}

      <style jsx global>{`
        /* =====================================================
           DESKTOP 1200px+
        ====================================================== */

        @media (min-width: 1200px) {
          /* -----------------------------------------------
             MENU CONTAINER
          ------------------------------------------------ */

          .header-menu-fixed {
            width: 100% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            overflow: visible !important;
          }

          /* -----------------------------------------------
             MAIN MENU
          ------------------------------------------------ */

          .header-menu-fixed .h2_main-menu {
            width: 100% !important;

            display: flex !important;
            align-items: center !important;
            justify-content: center !important;

            white-space: nowrap !important;

            overflow: visible !important;
          }

          /* -----------------------------------------------
             MENU UL
          ------------------------------------------------ */

          .header-menu-fixed .h2_main-menu > ul {
            display: flex !important;

            align-items: center !important;
            justify-content: center !important;

            flex-wrap: nowrap !important;

            width: auto !important;
            max-width: 100% !important;

            margin: 0 !important;
            padding: 0 !important;

            white-space: nowrap !important;

            /*
             * Space between menu items
             */
            gap: 25px !important;
          }

          /* -----------------------------------------------
             MENU ITEMS
          ------------------------------------------------ */

          .header-menu-fixed .h2_main-menu > ul > li {
            display: flex !important;
            align-items: center !important;

            flex: 0 0 auto !important;

            margin: 0 !important;
            padding: 0 !important;

            white-space: nowrap !important;
          }

          /* -----------------------------------------------
             MENU LINKS
          ------------------------------------------------ */

          .header-menu-fixed .h2_main-menu > ul > li > a {
            display: block !important;

            margin: 0 !important;
            padding: 0 !important;

            white-space: nowrap !important;

            font-size: 16px !important;
          }

          /* -----------------------------------------------
             RIGHT SIDE
          ------------------------------------------------ */

          .h2_header-right {
            display: flex !important;

            align-items: center !important;

            justify-content: flex-end !important;

            gap: 10px !important;

            white-space: nowrap !important;
          }
        }

        /* =====================================================
           1400px+
        ====================================================== */

        @media (min-width: 1400px) {
          .header-menu-fixed .h2_main-menu > ul {
            gap: 28px !important;
          }
        }

        /* =====================================================
           1200px - 1399px
        ====================================================== */

        @media (min-width: 1200px) and (max-width: 1399px) {
          .header-menu-fixed .h2_main-menu > ul {
            gap: 17px !important;
          }

          .header-menu-fixed .h2_main-menu > ul > li > a {
            font-size: 15px !important;
          }
        }

        /* =====================================================
           TABLET / MOBILE
        ====================================================== */

        @media (max-width: 1199px) {
          .h2_header-area .row {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </>
  );
};

export default HeaderSection2;
