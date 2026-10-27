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
  - below 950px  -> mobile/tablet version: centered content, NO image, NO decorations
  - 950px and up -> content on the left, girl image + decorations on the right
*/
const BreadcrumbSection = ({
  badge = "Contact Us",
  title = "We’re Here to",
  highlight = "Support You",
  description = "Have a question or need assistance? Our team is always ready to help you with any queries about our tutoring programs.",
  image = "/assets/img/breadcrumb/1to1tutoronline.png",
}: Props) => {
  return (
    <section className="relative overflow-hidden bg-[#f8fbff] font-sans min-[950px]:min-h-[340px] lg:min-h-[400px]">
      {/* ---------- Left decorations (950px+) ---------- */}
      {/* bottom-left mint blob */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 hidden h-[190px] w-[260px] min-[950px]:block"
        viewBox="0 0 260 190"
        fill="none"
      >
        <path
          d="M0 60C50 20 120 30 160 80c30 38 40 80 40 110H0V60Z"
          fill="#d9f5ee"
          opacity=".8"
        />
      </svg>

      {/* ---------- Right decorations (950px+) ---------- */}
      {/* dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[1.5%] top-[10%] hidden h-[100px] w-[120px] min-[950px]:block"
        style={{
          backgroundImage: "radial-gradient(#19c3a1 2px, transparent 2.5px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* big mint blob behind the girl */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-0 hidden h-[110%] w-[420px] lg:w-[560px] min-[950px]:block"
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

      {/* girl photo: hidden below 950px */}
      <Image
        src={image}
        alt="Student smiling while learning online"
        width={420}
        height={440}
        priority
        className="pointer-events-none absolute bottom-0 right-0 hidden h-[88%] w-auto object-contain object-bottom min-[950px]:block lg:h-[98%]"
      />

      {/* ---------- Content ---------- */}
      <div className="container relative z-10 mx-auto px-4 sm:px-6">
        {/* Keep text clear of the image on 950px+ */}
        <div className="flex flex-col items-center py-12 text-center sm:py-14 min-[950px]:max-w-[56%] min-[950px]:items-start min-[950px]:py-20 min-[950px]:text-left lg:max-w-[58%]">
          {/* badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b9ecde] bg-[#e6f9f3] px-4! py-1.5! text-[12px]! font-bold uppercase text-[#10b48f] sm:px-5! sm:py-2! sm:text-[13px]!">
            <span className="h-2 w-2 rounded-full bg-[#10b48f] tracking-normal" />
            {badge}
          </span>

          {/* heading */}
          <h2 className="mt-4! sm:mt-6! text-[28px]! sm:text-[36px]! min-[950px]:text-[38px]! lg:text-[45px]! xl:text-[54px]! font-bold leading-[1.15] tracking-normal text-[#1e1e1e]">
            {title}{" "}
            <span className="text-[#0fbf97]">{highlight}</span>
          </h2>

          {/* description */}
          <p className="mt-2 max-w-[590px] text-center! min-[950px]:text-left! text-[14px] sm:text-[16px] leading-[1.8] sm:leading-[1.9] text-[#5d6785]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default BreadcrumbSection;