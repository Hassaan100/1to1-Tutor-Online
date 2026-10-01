"use client";
import { homeTwoCategories } from "@/data";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaArrowRightLong } from "react-icons/fa6";

const CategorySection2 = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section className="relative overflow-hidden bg-slate-50/50 py-16 sm:py-20 md:py-24 lg:py-28">
      {/* Dynamic Background Accents */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[500px] w-[500px] rounded-full bg-[#108E85]/5 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[500px] w-[500px] rounded-full bg-[#10386D]/5 blur-[100px]" />

      <div className="container relative mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-2xl text-center mb-10!"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#108E85]/10 px-4 py-2 mb-4 w-fit!"
          >
            <span className="h-2 w-2 rounded-full bg-[#108E85]" />
            <span className="text-sm font-bold uppercase tracking-wider text-[#108E85]">
              Explore Our Subjectss
            </span>
          </motion.div>
          <h2 className="text-[36px] font-extrabold  tracking-tight text-[#10386D] sm:text-4xl lg:text-[52px] ff-heading">
            Master Every Subject with{" "}
            <span className="relative inline-block text-[var(--clr-theme-secondary)]! font-[Oswald]! ">
              Expert Tutors
            </span>
          </h2>
          <p className=" text-[16px] leading-relaxed text-slate-500 sm:text-[18px] max-w-xl mx-auto font-medium">
            Unlock your full academic potential with personalised one-to-one
            tutoring dedicated to your absolute success.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-3 lg:gap-4 xl:gap-5!"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {homeTwoCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={itemVariants}
              className="h-full"
            >
              <motion.div
                initial="initial"
                whileHover="hover"
                className="group relative z-10 flex h-full flex-col gap-0 overflow-hidden border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#10386D]/10"
              >
                {/* Animated Top Border */}
                {/* <motion.div
                  variants={{
                    initial: {
                      width: "0%",
                    },
                    hover: {
                      width: "100%",
                      transition: {
                        duration: 0.7,
                        ease: [0.23, 1, 0.32, 1],
                      },
                    },
                  }}
                  className="absolute bottom-0 left-0 z-20 h-1 bg-[var(--clr-theme-secondary)]"
                /> */}

                {/* Image */}
                <div className="relative h-30 lg:h-52 w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                  <motion.div
                    variants={{
                      initial: { scale: 1 },
                      hover: {
                        scale: 1.1,
                        transition: {
                          duration: 0.7,
                          ease: [0.25, 1, 0.5, 1],
                        },
                      },
                    }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="object-cover"
                    />
                  </motion.div>

                  {/* Overlay */}
                  <motion.div
                    variants={{
                      initial: { opacity: 0 },
                      hover: {
                        opacity: 1,
                        transition: { duration: 0.5 },
                      },
                    }}
                    className="absolute inset-0 bg-[#10386D]/20 mix-blend-multiply"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 flex flex-1 flex-col bg-white px-2 lg:px-6! py-3! lg:py-6! text-start">
                  <h3 className="mb-3  text-[16px]! lg:text-2xl! font-extrabold text-[#10386D] ff-heading">
                    {category.title}
                  </h3>

                  <p className="mb-0! line-clamp-3! text-[10px]! lg:text-[13px]! font-medium l text-slate-500  leading-relaxed!">
                    {category.items}
                  </p>

                  {/* Button */}
                  <div className="mt-auto">
                    <motion.button
                      variants={{
                        initial: {
                          scale: 1,
                        },
                        hover: {
                          scale: 1.03,
                          transition: {
                            duration: 0.3,
                            ease: "easeOut",
                          },
                        },
                      }}
                      className="
            relative mt-3 lg:mt-4 flex shrink-0 items-center justify-center gap-3
            overflow-hidden rounded-md  py-[10px]
            bg-[var(--clr-theme-primary)]
            px-5! lg:py-[12px]!
            text-[12px]! font-semibold leading-none text-white
            shadow-lg shadow-[#10386D]/20
          "
                    >
                      {/* Button Background */}
                      <motion.span
                        variants={{
                          initial: {
                            x: "-100%",
                          },
                          hover: {
                            x: "0%",
                            transition: {
                              duration: 0.45,
                              ease: [0.23, 1, 0.32, 1],
                            },
                          },
                        }}
                        className="absolute inset-0 bg-[var(--clr-theme-secondary)]"
                      />

                      {/* Text */}
                      <motion.span
                        variants={{
                          initial: { x: 0 },
                          hover: {
                            x: 3,
                            transition: {
                              duration: 0.3,
                            },
                          },
                        }}
                        className="relative z-10 leading-none"
                      >
                        Get Started
                      </motion.span>

                      {/* Arrow */}
                      <motion.span
                        variants={{
                          initial: { x: 0 },
                          hover: {
                            x: 6,
                            transition: {
                              duration: 0.3,
                            },
                          },
                        }}
                        className="relative z-10 flex"
                      >
                        <FaArrowRightLong className="text-sm" />
                      </motion.span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategorySection2;
