"use client";

import { FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa6";
import { PiEnvelopeThin, PiPhoneThin } from "react-icons/pi";
import Image from "next/image";
import Link from "next/link";
import { countries } from "@/components/curriculum/countries";
import { useCountry } from "@/context/CountryContext";

const SECONDARY = "#07B79A";
const PRIMARY_BG = "#1e1e1e"; // "black like our headings" as requested

export default function Footer() {
  const { setCountry, activeCountry, isLoading } = useCountry();

  const phone = isLoading ? "+44 7538 023657" : activeCountry?.phone || "+44 7538 023657";
  const email = isLoading ? "info@1to1tutoronline.com" : activeCountry?.email || "info@1to1tutoronline.com";
  const telLink = `tel:${phone.replace(/[^\d+]/g, "")}`;

  return (
    <footer className="w-full text-white!" style={{ backgroundColor: PRIMARY_BG }}>
      {/* =========================
          FOOTER MAIN
      ========================== */}
      <div className="w-[90vw] mx-auto! py-12 sm:py-16 lg:py-20">
        <div
          className="
            grid
            grid-cols-1
            gap-12!
            sm:grid-cols-2
            lg:grid-cols-[1.2fr_0.7fr_0.85fr_1.1fr_1.15fr]
            lg:gap-6!
            xl:gap-10!
          "
        >
          {/* =========================
              BRAND
          ========================== */}
          <div className="min-w-0">
            <Link
              href="/"
              aria-label="1to1 Tutor Online"
              className="inline-block mb-6!"
            >
              <Image
                src="/images/brand/logo-footer.png"
                alt="1to1 Tutor Online"
                width={350}
                height={250}
                priority
                className="
 block
 h-auto!
 w-[180px]
 object-contain
 sm:w-[190px]!
 lg:w-[200px]!
 xl:w-[215px]!
 bg-white! rounded-lg p-2!
 "
              />
            </Link>

            <p className=" max-w-[380px] text-[15px]! leading-8! text-gray-300!">
              Through a combination of lectures, readings and discussions,
              students build a solid foundation for their academic goals.
            </p>

            {/* Social Icons */}
            <div className="mt-8 flex items-center gap-4!">
              {/* Twitter */}
              <a
                href="#"
                aria-label="Twitter"
                className="
                  flex h-11! w-11! items-center justify-center
                  rounded-full!
                  bg-white/10!
                  text-white!
                  transition-all duration-300!
                  hover:bg-[#07B79A]!
                  hover:text-white!
                  hover:-translate-y-1!
                "
              >
                <FaTwitter className="text-lg! align-[-0.125em]!" aria-hidden="true" />
              </a>

              {/* Facebook */}
              <a
                href="#"
                aria-label="Facebook"
                className="
                  flex h-11! w-11! items-center justify-center
                  rounded-full!
                  bg-white/10!
                  text-white!
                  transition-all duration-300!
                  hover:bg-[#07B79A]!
                  hover:text-white!
                  hover:-translate-y-1!
                "
              >
                <FaFacebookF className="text-lg! align-[-0.125em]!" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="
                  flex h-11! w-11! items-center justify-center
                  rounded-full!
                  bg-white/10!
                  text-white!
                  transition-all duration-300!
                  hover:bg-[#07B79A]!
                  hover:text-white!
                  hover:-translate-y-1!
                "
              >
                <FaLinkedinIn className="text-lg! align-[-0.125em]!" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* =========================
              USEFUL LINKS
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-8! inline-block text-[22px]! font-bold text-white! ff-heading!">
              Useful Links
              <span
                className="absolute -bottom-3 left-0 h-[3px]! w-12! rounded-full!"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <ul className="space-y-4! text-[15px]!">
              <li>
                <Link
                  href="/about"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">About Us</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/pricing"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Pricing</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/curriculum"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Curriculum</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Contact</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/faq"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">FAQ</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            </ul>
          </div>

          {/* =========================
              POLICIES
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-8! inline-block text-[22px]! font-bold text-white! ff-heading!">
              Policies
              <span
                className="absolute -bottom-3 left-0 h-[3px]! w-12! rounded-full!"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <ul className="space-y-4! text-[15px]!">
              <li>
                <Link
                  href="/trial-lesson-policy"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Trial Lesson Policy</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/service-agreement"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Service Agreement</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/refund-policy"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Refund Policy</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/makeup-lesson-policy"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Makeup Lesson Policy</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>

              <li>
                <Link
                  href="/privacy-statement"
                  className="group relative inline-block text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                >
                  <span className="relative z-10">Privacy Statement</span>
                  <span className="absolute left-0 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              </li>
            </ul>
          </div>

          {/* =========================
              COUNTRIES
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-8! inline-block text-[22px]! font-bold text-white! ff-heading!">
              Countries
              <span
                className="absolute -bottom-3 left-0 h-[3px]! w-12! rounded-full!"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <ul className="space-y-2.5! text-[15px]!">
              {countries.map((country) => (
                <li key={country.code}>
                  <Link
                    href={`/curriculum/${country.code}`}
                    onClick={() => setCountry(country.code)}
                    className="group relative inline-flex items-center gap-2.5! text-gray-300! transition-colors duration-200 hover:text-[#07B79A]!"
                  >
                    <Image
                      src={country.flagImage}
                      alt={country.name}
                      width={20}
                      height={14}
                      className="h-3.5! w-5! object-cover rounded-[2px] shrink-0"
                      unoptimized
                    />
                    <span className="relative z-10 whitespace-nowrap">{country.name}</span>
                    <span className="absolute left-7 -bottom-1 h-[2px] bg-[#07B79A] w-0 transition-all duration-300 group-hover:w-[calc(100%-28px)]"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* =========================
              GET IN TOUCH
          ========================== */}
          <div className="min-w-0">
            <h3 className="relative mb-8! inline-block text-[22px]! font-bold text-white! ff-heading!">
              Get in Touch
              <span
                className="absolute -bottom-3 left-0 h-[3px]! w-12! rounded-full!"
                style={{ backgroundColor: SECONDARY }}
              />
            </h3>

            <div className="space-y-6!">
              {/* Email */}
              <div className="flex items-start gap-4!">
                <div className="mt-1! flex h-10! w-10! items-center justify-center rounded-full! bg-white/10! text-[#07B79A]! flex-shrink-0!">
                  <PiEnvelopeThin className="text-lg! align-[-0.125em]!" aria-hidden="true" />
                </div>
                <div>
                  <p className="mb-1! text-[13px]! font-medium uppercase! tracking-wider text-gray-400!">
                    Email us
                  </p>
                  <a
                    href={`mailto:${email}`}
                    className="block break-all text-[15px]! text-gray-200! transition-colors duration-200 hover:text-[#07B79A]!"
                  >
                    {email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4!">
                <div className="mt-1! flex h-10! w-10! items-center justify-center rounded-full! bg-white/10! text-[#07B79A]! flex-shrink-0!">
                  <PiPhoneThin className="text-lg! align-[-0.125em]!" aria-hidden="true" />
                </div>
                <div>
                  <p className="mb-1! text-[13px]! font-medium uppercase! tracking-wider text-gray-400!">
                    Call us
                  </p>
                  <a
                    href={telLink}
                    className="block text-[15px]! text-gray-200! transition-colors duration-200 hover:text-[#07B79A]!"
                  >
                    {phone}
                  </a>
                </div>
              </div>
              {/* Address */}
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          COPYRIGHT
      ========================== */}
      <div className="w-full bg-[#07B79A]! grid place-items-center! py-2!">
        <div
          className="
 mx-auto!
 flex
 w-[90vw]
 flex-col
 items-center!
 justify-center
 gap-4!
 text-center!
 sm:flex-row
 
 sm:text-center!
 "
        >
          <p className="text-[14px]! font-medium! text-white! m-0!">
            © 2026 1to1 TutorOnline. All rights reserved.
          </p>

          {/* <div className="flex flex-wrap justify-center items-center! gap-6! text-[14px]! font-medium!">
            <Link
              href="/privacy-statement"
              className="text-white! transition-colors hover:text-white/80!"
            >
              Privacy Statement
            </Link>

            <Link
              href="/service-agreement"
              className="text-white! transition-colors hover:text-white/80!"
            >
              Service Agreement
            </Link>
          </div> */}
        </div>
      </div>
    </footer >
  );
}
