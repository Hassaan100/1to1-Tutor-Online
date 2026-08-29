import GoogleTranslate from "./GoogleTranslate";

export default function TopBar() {
  return (
    <div className="site-topbar">
      <div className="container">
        <div className="flex min-h-[40px] items-center justify-between">
          {/* Left Contact */}
          <div className="flex items-center gap-5">
            <a
              href="tel:+1234567890"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm leading-none text-white"
            >
              <i className="fa-solid fa-phone text-[12px]" />
              <span>+1 (234) 567-890</span>
            </a>

            <a
              href="mailto:info@1to1TutorOnline.com"
              className="inline-flex items-center gap-2 whitespace-nowrap text-sm leading-none text-white"
            >
              <i className="fa-solid fa-envelope text-[12px]" />
              <span>info@1to1TutorOnline.com</span>
            </a>
          </div>

          {/* Right Side */}
          <div className="flex items-center justify-end gap-3">
            {/* Language */}
            <GoogleTranslate />

            {/* Message */}
            <p className="m-0 whitespace-nowrap text-sm font-normal leading-none text-white">
              Learn today. Grow tomorrow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
