"use client";
import Link from "next/link";
import { menuData } from "@/data";
import { useCustomContext } from "@/context/context";

const MobileMenuModal = () => {
  const { isMenuOpen, toggleMobileMenu } = useCustomContext();
  return (
    <>
      <div
        className={`ar-modal-overlay ${isMenuOpen ? "active" : ""}`}
        role="button"
        onClick={toggleMobileMenu}
      ></div>
      <nav
        className={`main-menu mobile-menu d-block d-xl-none ${
          isMenuOpen ? "active" : ""
        }`}
        id="mobile-menu"
      >
        <div className="row align-items-center d-xl-none d-flex">
          <div className="col-xl-6 col-8">
            <div className="sidebar-logo">
              <Link href="/" role="button" onClick={toggleMobileMenu}>
                <h4 style={{ color: "white" }}>
                  <span style={{ color: "#1268eb" }}>1to1 </span>
                  TutorOnline
                </h4>
              </Link>
            </div>
          </div>
          <div className="col-xl-6 col-4">
            <div className="sidebar-close-wrapper text-end">
              <button
                className="sidebar-close side-info-close"
                onClick={toggleMobileMenu}
              >
                <i className="fal fa-times"></i>
              </button>
            </div>
          </div>
        </div>
        <ul>
          {menuData.map((menu) => (
            <li key={menu.key}>
              <Link
                href={menu.link}
                className="main-nav"
                role="button"
                onClick={toggleMobileMenu}
              >
                <span>{menu.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mobile-menu-cta">
          <Link
            href="/contact?trial=true"
            className="theme-btn"
            role="button"
            onClick={toggleMobileMenu}
          >
            Book a Free Trial
          </Link>
        </div>
      </nav>
    </>
  );
};

export default MobileMenuModal;
