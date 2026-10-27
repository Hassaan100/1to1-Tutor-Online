import Image from "next/image";

interface Props {
  badge?: string;
  title?: string;
  highlight?: string;
  description?: string;
  /** Path to the girl photo (crop it from your reference and put it in /public) */
  image?: string;
}

const BreadcrumbSection = ({
  badge = "Contact Us",
  title = "We’re Here to",
  highlight = "Support You",
  description = "Have a question or need assistance? Our team is always ready to help you with any queries about our tutoring programs.",
  image = "/assets/img/breadcrumb/1to1tutoronline.png",
}: Props) => {
  return (
    <section className="relative overflow-hidden bg-[#f8fbff] font-sans">
      {/* ---------- Left decorations ---------- */}
      {/* bottom-left mint blob */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 hidden h-[190px] w-[260px] md:block"
        viewBox="0 0 260 190"
        fill="none"
      >
        <path
          d="M0 60C50 20 120 30 160 80c30 38 40 80 40 110H0V60Z"
          fill="#d9f5ee"
          opacity=".8"
        />
      </svg>



      {/* paper plane + dashed loop path */}
      <svg
        aria-hidden
        className="pointer-events-none absolute bottom-[6%] left-[9%] hidden h-[200px] w-[200px] md:block"
        viewBox="0 0 200 200"
        fill="none"
      >
        {/* <path
          d="M6 190c25-4 40-20 52-36 8-10 2-24-12-26-16-2-26 10-22 24 4 12 22 12 44-4 28-20 46-38 76-58"
          stroke="#19c3a1"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="6 8"
        /> */}
        {/* plane */}
        {/* <path d="M118 28 198 4l-48 78-14-30-18-24Z" fill="#17b38f" />
        <path d="M118 28 198 4 136 52l-18-24Z" fill="#32d1ae" />
        <path d="m136 52 14 30 4-24-18-6Z" fill="#0f8f72" /> */}
      </svg>

      {/* ---------- Right decorations ---------- */}
      {/* dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[1.5%] top-[10%] hidden h-[100px] w-[120px] md:block"
        style={{
          backgroundImage: "radial-gradient(#19c3a1 2px, transparent 2.5px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* big mint blob behind the girl */}
      <svg
        aria-hidden
        className="pointer-events-none absolute -right-10 bottom-0 hidden h-[110%] w-[560px] md:block"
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

      {/* yellow spark lines */}

      {/* girl photo */}
      <Image
        src={image}
        alt="Student smiling while learning online"
        width={420}
        height={440}
        priority
        className=" h-[75%] pointer-events-none absolute bottom-0 right-0 hidden lg:h-[98%] w-auto object-contain object-bottom md:block"
      />

      {/* ---------- Centre content ---------- */}
      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col items-center py-16 text-center md:items-start md:py-20 md:text-left">
          {/* badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b9ecde] bg-[#e6f9f3] px-5! py-2! text-[13px]! font-bold uppercase  text-[#10b48f]">
            <span className="h-2 w-2 rounded-full bg-[#10b48f] tracking-normal" />
            {badge}
          </span>

          {/* heading */}
          <h2 className="mt-6! text-[30px]! md:text-[30px]! lg:text-[45px]! font-bold leading-[1.1] tracking-normal text-[#1e1e1e] md:text-[54px]!">
            {title}{" "}

            <span className="text-[#0fbf97]">{highlight}</span>
          </h2>

          {/* description */}
          <p className="mt-6 max-w-[590px] text-center! md:text-left! text-[16px] leading-[1.9] text-[#5d6785]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default BreadcrumbSection;