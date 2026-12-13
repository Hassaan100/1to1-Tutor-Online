import Image from "next/image";

interface Props {
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
  /** Path to the girl photo (crop it from your reference and put it in /public) */
  image?: string;
}

/*
  Breakpoint logic:
  - below 768px (Mobile) -> clean compact centered text, NO image
  - 768px and up (Tablet & Desktop) -> content on left, full uncropped girl image on right flush to bottom
*/
const BreadcrumbSection = ({
  badge = "Contact Us",
  title = "We’re Here to",
  highlight = "Support You",
  description = "Have a question or need assistance? Our team is always ready to help you with any queries about our tutoring programs.",
  image = "/images/banners/page-header.png",
}: Props) => {
  return (
    <section className="relative overflow-hidden! bg-[#f8fbff] font-sans md:min-h-[280px] lg:min-h-[310px]">
      {/* ---------- Left decorations (768px+) ---------- */}
      {/* bottom-left mint blob */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 hidden h-[180px] w-[240px] md:block"
        viewBox="0 0 260 190"
        fill="none"
      >
        <path
          d="M0 60C50 20 120 30 160 80c30 38 40 80 40 110H0V60Z"
          fill="#d9f5ee"
          opacity=".8"
        />
      </svg>

      {/* ---------- Right decorations (768px+) ---------- */}
      {/* dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[2%] lg:right-[4%] top-[12%] hidden h-[70px] w-[90px] md:block opacity-80"
        style={{
          backgroundImage: "radial-gradient(#19c3a1 2px, transparent 2.5px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* big mint blob behind the girl */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-6 bottom-0! hidden h-[92%] w-[340px] md:block md:w-[420px] lg:w-[480px] xl:w-[520px]"
        viewBox="0 0 560 400"
        fill="none"
      >
        <path
          d="M120 60C190 0 330 0 400 50c60 44 100 110 160 120v230H60C20 330 30 120 120 60Z"
          fill="#dcf6ef"
          opacity=".75"
        />
        <ellipse cx="470" cy="270" rx="110" ry="100" fill="#c9f0e6" opacity=".6" />
      </svg>

      {/* girl photo: Desktop & Tablet (768px+) - Full uncropped photo flush to bottom */}
      <Image
        src={image}
        alt="Student smiling while learning online"
        width={420}
        height={350}
        priority
        className="pointer-events-none absolute bottom-0! right-2 md:right-4 lg:right-8 xl:right-14 hidden md:block h-[220px] md:h-[300px]! lg:h-[320px]! xl:h-[310px] w-auto! max-w-[48%] object-contain object-bottom drop-shadow-xs"
      />

      {/* ---------- Content ---------- */}
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! relative z-10 sm:px-6">
        {/* Keep text clear of the image on md+ */}
        <div className="flex flex-col items-center py-6 text-center! sm:py-8 md:max-w-[55%] md:items-start md:py-9 lg:py-11 md:text-left">
          {/* badge */}
          <span className="inline-flex items-center gap-2! rounded-full [border:1px_solid_#dee2e6]! border-[#b9ecde] bg-[#e6f9f3] px-3.5! py-1! text-[11px]! font-bold uppercase! text-[#10b48f] sm:px-4! sm:py-1.5! sm:text-[12px]!">
            <span className="h-2 w-2 rounded-full bg-[#10b48f] tracking-normal" />
            {badge}
          </span>

          {/* heading */}
          <h2 className="mt-3! sm:mt-4! text-[26px]! sm:text-[34px]! md:text-[36px]! lg:text-[42px]! xl:text-[50px]! font-bold leading-[1.15] tracking-normal text-[#1e1e1e] mb-0!">
            {title}{" "}
            <span className="text-[#0fbf97]">{highlight}</span>
          </h2>

          {/* description */}
          <p className="mt-2! mb-0! max-w-[580px] text-center! md:text-left! text-[13px] sm:text-[15px] leading-[1.7] sm:leading-[1.8] text-[#5d6785]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default BreadcrumbSection;
