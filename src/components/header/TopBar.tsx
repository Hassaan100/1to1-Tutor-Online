import GoogleTranslate from "./GoogleTranslate";

export default function TopBar() {
  return (
    <div className="w-full bg-[#012454]">
      <div className="mx-auto w-[90vw] max-w-[1440px]">
        <div
          className="
            flex
            
            w-full
            items-center
            justify-between
            gap-4
            py-1

            max-md:flex-wrap

            max-sm:justify-center
          "
        >
          {/* =====================================================
              LEFT SIDE - CONTACT
              ===================================================== */}

          <div
            className="
              flex
              items-center
              gap-5

              max-md:gap-4

              max-sm:w-full
              max-sm:justify-center
              max-sm:gap-4
            "
          >
            {/* Phone */}

            <a
              href="tel:+1234567890"
              className="
                inline-flex
                items-center
                gap-2

                whitespace-nowrap

                text-[16px]
                font-normal
                leading-none

                text-white

                transition-opacity
                hover:opacity-80

                max-md:text-[15px]

                max-sm:text-[13px]
              "
            >
              <i
                className="
                  fa-solid
                  fa-phone

                  text-[12px]

                  max-sm:text-[11px]
                  xl:text-[13px]
                "
              />

              <span className="sm:tet-[11px] xl:text-[13px]">
                +1 (234) 567-890
              </span>
            </a>

            {/* Email */}

            <a
              href="mailto:info@1to1TutorOnline.com"
              className="
                flex
                items-center1
                gap-2

                whitespace-nowrap
                justify-center

                text-[16px]
                font-normal
                leading-none

                text-white

                transition-opacity
                hover:opacity-80

                max-md:text-[15px]

                max-sm:text-[13px]
              "
            >
              <i
                className="
                  fa-solid
                  fa-envelope

                  text-[12px]

                  max-sm:text-[11px]
                  xl:text-[13px]
                 
                "
              />

              <span className="sm:tet-[11px] xl:text-[13px]">
                info@1to1TutorOnline.com
              </span>
            </a>
          </div>

          {/* =====================================================
              RIGHT SIDE
              ===================================================== */}

          <div
            className="
              flex
              items-center
              justify-end
              gap-4

              max-md:gap-3

              max-sm:w-full
              max-sm:justify-center
            "
          >
            {/* Language */}

            <div className="shrink-0">
              <GoogleTranslate />
            </div>

            {/* Message */}

            <p
              className="
                m-0
                whitespace-nowrap

                text-[16px]
                font-normal
                leading-none

                text-white

               
                xl:text-[13px]!

                max-sm:hidden
              "
            >
              Learn today. Grow tomorrow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
