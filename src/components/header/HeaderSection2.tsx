"use client";

import Link from "next/link";
import Image from "next/image";
import HeaderMenu from "./HeaderMenu";
import { useCustomContext } from "@/context/context";

interface Props {
  variant?: boolean;
}

const HeaderSection2 = ({ variant }: Props) => {
  const { toggleMobileMenu } = useCustomContext();

  return (
    <header
      className="
        sticky
        top-0
        z-[9999]
        w-full
        bg-white
        shadow-[0_1px_8px_rgba(1,36,84,0.06)]
      "
    >
      <div
        className="
          relative
          mx-auto
          flex
          min-h-[64px]
          w-[90vw]
          items-center

          sm:min-h-[68px]
          md:min-h-[70px]
          lg:min-h-[72px]
        "
      >
        {/* ========================================= */}
        {/* LOGO - LEFT */}
        {/* ========================================= */}

        <div className="flex shrink-0 items-center">
          <Link href="/" aria-label="1to1 Tutor Online" className="block">
            <Image
              src="/assets/img/1to1tutoronline.png"
              alt="1to1 Tutor Online"
              width={250}
              height={150}
              priority
              className="
                block
                h-auto
                w-[115px]
                object-contain

                sm:w-[130px]
                md:w-[140px]
                lg:w-[150px]
                xl:w-[170px]
                2xl:w-[185px]
              "
            />
          </Link>
        </div>

        {/* ========================================= */}
        {/* CENTER MENU */}
        {/* ========================================= */}

        <div
          className="
            absolute
            left-1/2
            top-1/2
            hidden
            -translate-x-1/2
            -translate-y-1/2
            lg:flex
            items-center
            justify-center
            whitespace-nowrap
          "
        >
          <HeaderMenu
            menuStyle={`
              h2_main-menu
              ${variant ? "h4_main-menu" : ""}
            `}
          />
        </div>

        {/* ========================================= */}
        {/* RIGHT SIDE */}
        {/* ========================================= */}

        <div
          className="
            ml-auto
            flex
            shrink-0
            items-center
            justify-end
            gap-3

            sm:gap-1.5
            lg:gap-2
            
          "
        >
          {/* ========================================= */}
          {/* BOOK FREE TRIAL */}
          {/* ========================================= */}

          <Link
            href="/contact?trial=true"
            className="
            theme-btn
              hidden
              h-9
              items-center
              justify-center
              whitespace-nowrap
              rounded-[7px]
              bg-[#012454]
             
              px-3
              text-[13px]!
              font-semibold
              text-white
              transition-all
              duration-200
             

              lg:inline-flex

              xl:h-10
              xl:px-3
              xl:text-[11px]

              2xl:px-4
              2xl:text-[12px]
            "
          >
            Book a Free Trial
          </Link>

          {/* ========================================= */}
          {/* SIGN UP */}
          {/* ========================================= */}

          <Link
            href="/sign-up"
            className="
              hidden
             theme-btn 
              h-9
              items-center
              justify-center
              whitespace-nowrap
              rounded-[7px]
              bg-[#07B79A]!
           
              font-semibold
              text-white
              transition-all
              duration-200
               px-3
              text-[13px]!

              sm:inline-flex

              xl:h-10
              xl:px-3
              xl:text-[11px]

              2xl:px-4
              
              2xl:text-[12px]
            "
          >
            {variant ? "Sign Up Now" : "Sign Up"}
          </Link>

          {/* ========================================= */}
          {/* MOBILE BURGER */}
          {/* ========================================= */}

          <button
            type="button"
            aria-label="Open mobile menu"
            aria-haspopup="true"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              toggleMobileMenu();
            }}
            className="
              flex
              h-9
              w-9
              shrink-0
              cursor-pointer
              items-center
              justify-center
              rounded-md
              border-0
              bg-transparent
              p-0
              text-[21px]
              text-[#012454]
              transition-colors
              duration-200
              hover:text-[#07B79A]

              lg:hidden
            "
          >
            <i className="fa-light fa-bars" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeaderSection2;
