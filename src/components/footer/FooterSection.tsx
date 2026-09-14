import Image from "next/image";
import Link from "next/link";

const PRIMARY = "#012454";
const SECONDARY = "#07B79A";

export default function Footer() {
  return (
    <footer className="w-full text-white" style={{ backgroundColor: PRIMARY }}>
      {/* =========================
          FOOTER MAIN
      ========================== */}
      <div className="w-[90vw] mx-auto py-5 sm:py-14 lg:py-12">
        <div
          className="
            grid
            grid-cols-1
            gap-12!
            sm:grid-cols-2
            lg:grid-cols-[1.4fr_0.8fr_0.9fr_1.2fr]
            lg:gap-10!
            xl:gap-16!
          "
        >
          {/* =========================
              BRAND
          ========================== */}
          <div className="min-w-0">
            <Link
              href="/"
              aria-label="1to1 Tutor Online"
              className="inline-block"
            >
              <Image
                src="/assets/img/logo.png"
                alt="1to1 Tutor Online"
                width={350}
                height={250}
                priority
                className="
                  block
                  h-auto
                  w-[180px]
                  object-contain
                  sm:w-[190px]!
                  lg:w-[200px]!
                  xl:w-[215px]!
                "
              />
            </Link>

            <p className=" mt-4 max-w-[380px] text-[14px] leading-7 text-white!">
              Through a combination of lectures, readings and discussions,
              students build a solid foundation for their academic goals.
            </p>

            {/* Social Icons */}
            <div className="mt-7 flex items-center gap-3">
              {/* Twitter */}
              <a
                href="#"
                aria-label="Twitter"
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-lg
                  border border-white/20
                  text-white/80
                  transition-all duration-200
                  hover:border-[#07B79A]
                  hover:bg-[#07B79A]
                  hover:text-[#012454]
                "
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M23 4.9c-.8.4-1.7.6-2.6.8a4.5 4.5 0 0 0 2-2.5c-.9.5-1.9.9-2.9 1.1a4.5 4.5 0 0 0-7.7 4.1A12.8 12.8 0 0 1 2.5 3.7a4.5 4.5 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.6v.1a4.5 4.5 0 0 0 3.6 4.4 4.5 4.5 0 0 1-2 .1 4.5 4.5 0 0 0 4.2 3.1A9 9 0 0 1 1 19.5a12.7 12.7 0 0 0 6.9 2c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.6 1.6-1.4 2.3-2.2z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-lg
                  border border-white/20
                  text-white/80
                  transition-all duration-200
                  hover:border-[#07B79A]
                  hover:bg-[#07B79A]
                  hover:text-[#012454]
                "
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M13.5 22v-8.4h2.8l.4-3.3h-3.2V8.1c0-.9.3-1.6 1.7-1.6h1.7V3.5C16.6 3.4 15.5 3.3 14.3 3.3c-2.5 0-4.3 1.5-4.3 4.4v2.6H7.2v3.3H10V22h3.5z" />
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-lg
                  border border-white/20
                  text-white/80
                  transition-all duration-200
                  hover:border-[#07B79A]
                  hover:bg-[#07B79A]
                  hover:text-[#012454]
                "
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" />
                </svg>
              </a>
            </div>
          </div>

          {/* =========================
              USEFUL LINKS
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-6 inline-block text-[20px]! font-bold text-white">
              Useful Links
              <span
                className="absolute -bottom-2 left-0 h-[2px] w-9 rounded-full"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <ul className="space-y-4 text-[14px]">
              <li>
                <Link
                  href="/about"
                  className="group flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="text-[12px]" style={{ color: SECONDARY }}>
                    ›
                  </span>
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  href="/pricing"
                  className="group flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="text-[12px]" style={{ color: SECONDARY }}>
                    ›
                  </span>
                  Pricing
                </Link>
              </li>

              <li>
                <Link
                  href="/curriculum"
                  className="flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="text-[12px]" style={{ color: SECONDARY }}>
                    ›
                  </span>
                  Curriculum
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="text-[12px]" style={{ color: SECONDARY }}>
                    ›
                  </span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* =========================
              CATEGORIES
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-6 inline-block text-[20px]! font-bold text-white">
              Countries
              <span
                className="absolute -bottom-2 left-0 h-[2px] w-9 rounded-full"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <ul className="space-y-4 text-[14px]">
              {(
                [
                  ["United Kingdom", "/curriculum/gb"],
                  ["United States", "/curriculum/us"],
                  ["United Arab Emirates", "/curriculum/aeh"],
                  ["New Zealand", "/curriculum/nz"],
                  ["Australia", "/curriculum/au"],
                  ["Qatar", "/curriculum/qa"],
                ] as const
              ).map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-white/70 transition-colors duration-200 hover:text-[#07B79A]!"
                  >
                    <span className="text-[12px]" style={{ color: SECONDARY }}>
                      ›
                    </span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =========================
              GET IN TOUCH
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-6 inline-block text-[20px]! font-bold text-white">
              Get in Touch
              <span
                className="absolute -bottom-2 left-0 h-[2px] w-9 rounded-full"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <div className="space-y-6">
              {/* Email */}
              <div>
                <p className="mb-1 text-[12px] font-medium uppercase tracking-wider text-white">
                  Email us
                </p>

                <a
                  href="mailto:support@1to1tutoronline.com"
                  className="break-all text-[14px] text-white/75 transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  support@1to1tutoronline.com
                </a>
              </div>

              {/* Phone */}
              <div>
                <p className="mb-1 text-[12px] font-medium uppercase tracking-wider text-white">
                  Call us
                </p>

                <a
                  href="tel:+15551234567"
                  className="text-[14px] text-white/75 transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  +1 (555) 123-4567
                </a>
              </div>

              {/* CTA */}
              <Link
                href="/contact"
                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-md
                  px-5
                  py-2.5
                  text-[13px]
                  font-semibold
                  text-white
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                "
                style={{ backgroundColor: SECONDARY }}
              >
                Contact Us
                <span className="ml-2">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          COPYRIGHT
      ========================== */}
      <div className="border-t border-white/10">
        <div
          className="
            mx-auto
            flex
            w-[90vw]
            flex-col
            items-center
            justify-between
            gap-3
            py-2
            text-center
            sm:flex-row
            sm:text-left
          "
        >
          <p className="text-[14px]! text-white/60!">
            © 2026 1to1 TutorOnline. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-5 text-[12px]">
            <Link
              href="/privacy-policy"
              className="text-white/50 transition-colors hover:text-[#07B79A]!"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms-and-conditions"
              className="text-white/50 transition-colors hover:text-[#07B79A]!"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
