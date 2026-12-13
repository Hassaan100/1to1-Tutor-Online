"use client";
import { homeTwoCategories } from "@/data";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  FaArrowRightLong,
  FaBookOpen,
  FaCalculator,
  FaFlaskVial,
  FaGraduationCap,
  FaLaptopCode,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import Link from "next/link";
import { useCountry } from "@/context/CountryContext";

/* Pick an icon from the category title so it works with your existing data */
const getIcon = (title: string): IconType => {
  const t = title.toLowerCase();
  if (/math/.test(t)) return FaCalculator;
  if (/sci|bio|chem|phys/.test(t)) return FaFlaskVial;
  if (/eng|lang|lit|read|writ/.test(t)) return FaBookOpen;
  if (/comput|cod|tech|ict|program/.test(t)) return FaLaptopCode;
  return FaGraduationCap;
};

const getSubjectSlug = (title: string, slug?: string): string => {
  if (slug) return slug;
  const t = title.toLowerCase().trim();
  if (t === "science" || t.includes("science")) return "general-science";
  if (t === "mathematics" || t === "maths" || t === "math") return "mathematics";
  if (t === "english") return "english";
  if (t === "biology") return "biology";
  if (t === "chemistry") return "chemistry";
  if (t === "physics") return "physics";
  return t.replace(/\s+/g, "-");
};

const CategorySection2 = () => {
  const { activeCountry } = useCountry();
  const countryCode = activeCountry?.code?.toLowerCase() || "gb";
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
  };

  const card: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 40, scale: reduce ? 1 : 0.96 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 16 },
    },
  };

  const fadeDown: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: (d: number = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, delay: d, ease: [0.2, 0.7, 0.2, 1] },
    }),
  };

  return (
    <section className="relative overflow-hidden! bg-[#f6fafc] px-2! py-10! md:py-10! lg:py-10">
      {/* Background decoration */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#d9f5f1]/70"
        animate={reduce ? false : { y: [0, 14, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-10 top-24 hidden h-52 w-52 rounded-full [border:1px_solid_#dee2e6]! border-[#bfece6] md:block"
        animate={reduce ? false : { scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#d9f5f1]/70"
        animate={reduce ? false : { y: [0, -14, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-8 top-24 hidden h-28 w-32 opacity-70 lg:block"
        style={{
          backgroundImage: "radial-gradient(#5fd3c4 2.5px, transparent 2.5px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! relative z-10 max-w-[1200px] sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto! mb-[10px]! max-w-2xl text-center! lg:mb-12">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto! mb-6 block h-[3px] w-16 origin-center rounded-full bg-[#14b8a6]"
          />

          <motion.h2
            variants={fadeDown}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0.05}
            className="ff-heading m-0! text-[30px]! font-bold! leading-[1.15]! tracking-tight text-[#1E1E1E]! sm:text-[38px]! lg:text-[46px]!"
          >
            Master Every Subject with
            <br />
            <span className="text-[#14b8a6]! font-bold!">Expert Tutors</span>
          </motion.h2>

          <motion.p
            variants={fadeDown}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            custom={0.2}
            className="mx-auto! mt-4! max-w-xl text-balance text-[15px]! font-medium leading-relaxed! text-slate-600! sm:text-base!"
          >
            Unlock your full academic potential with personalised one-to-one
            tutoring dedicated to your absolute success.
          </motion.p>
        </div>

        {/* Cards: 1 column on mobile, 2 on tablet (sm+), 4 on desktop (lg+) */}
        <motion.div
          className="grid grid-cols-1 gap-6! sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5 pt-4!"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {homeTwoCategories.map((category) => {
            const Icon = getIcon(category.title);
            const subjectSlug = getSubjectSlug(category.title, (category as { slug?: string }).slug);
            const subjectUrl = `/curriculum/${countryCode}/${subjectSlug}`;

            return (
              <motion.div key={category.id} variants={card} className="h-full">
                <motion.article
                  initial="initial"
                  whileHover="hover"
                  className="group relative flex h-full flex-col overflow-hidden! rounded-2xl bg-white! shadow-[0_10px_30px_-12px_rgba(10,35,88,0.18)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_-16px_rgba(10,35,88,0.3)]"
                >
                  {/* Image */}
                  <Link href={subjectUrl} className="relative block w-full overflow-hidden! h-48">
                    <motion.div
                      variants={{
                        initial: { scale: 1 },
                        hover: { scale: 1.08, transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] } },
                      }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={category.image}
                        alt={category.title}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </motion.div>
                    <motion.div
                      variants={{
                        initial: { opacity: 0 },
                        hover: { opacity: 1, transition: { duration: 0.5 } },
                      }}
                      className="absolute inset-0 bg-[#0a2358]/15"
                    />
                  </Link>

                  {/* Content */}
                  <div className="relative flex flex-1 flex-col bg-white! pb-12! px-6! pt-1! text-left! lg:px-4 lg:pb-6">
                    {/* notch that blends the icon tile into the image */}
                    <span
                      aria-hidden
                      className="absolute -top-4 left-0 h-5 w-20 rounded-tr-2xl bg-white!"
                    />

                    <Link href={subjectUrl} className="inline-block w-fit">
                      <motion.span
                        variants={{
                          initial: { rotate: 0, scale: 1 },
                        }}
                        className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl bg-[#d9f5f1] text-[#14b8a6] transition-colors duration-300 group-hover:bg-[#14b8a6] group-hover:text-white"
                      >
                        <Icon className="h-5 w-5" />
                      </motion.span>
                    </Link>

                    <h3 className="ff-heading m-0! mt-3! text-[20px]! font-extrabold! leading-tight! text-[#0a1f4d]!">
                      <Link href={subjectUrl} className="transition-colors hover:text-[#14b8a6]">
                        {category.title}
                      </Link>
                    </h3>

                    <p className="m-0! mt-2! line-clamp-3! text-[14px]! font-medium leading-relaxed! text-slate-600!">
                      {category.items}
                    </p>

                    <div className="mt-auto! pt-4!">
                      <Link
                        href={subjectUrl}
                        className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! font-['Lexend',sans-serif]! font-bold! leading-[1.5]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! px-[18px]! py-[10px]! text-[14px]! rounded-[10px]! [border:1px_solid_var(--clr-theme-primary,#012454)]! bg-[var(--clr-theme-primary,#012454)]! text-white! [box-shadow:0_10px_15px_-3px_rgba(1,36,84,0.25),0_4px_6px_-4px_rgba(1,36,84,0.25)]! hover:bg-[rgba(0,24,59,0.9294117647)]! hover:[border-color:rgba(0,24,59,0.9294117647)]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(1,36,84,0.197),0_8px_10px_-6px_rgba(1,36,84,0.35)]! focus-visible:[outline:3px_solid_rgba(1,36,84,0.4)]! focus-visible:[outline-offset:3px]! w-fit"
                      >
                        <span>View Topics</span>
                        <FaArrowRightLong className="text-sm! transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              </motion.div>
            );
          })}
        </motion.div>
        <div className="mt-10! flex justify-center">
          <Link
            href={`/curriculum/${countryCode}`}
            className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]!"
          >
            <span>View All Subjects</span>
            <FaArrowRightLong />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategorySection2;