"use client";

import { FaArrowRight, FaRegEnvelope, FaTwitter, FaFacebookF, FaLinkedinIn, FaYoutube } from "react-icons/fa6";
import { PiPhoneLight } from "react-icons/pi";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import ContactForm from "../form/ContactForm";
import SubmitQueryModal from "../modal/SubmitQueryModal";

const EASE = [0.22, 1, 0.36, 1] as const;

const infoItems = [
  {
    label: "Phone",
    value: "+44 7538 023657",
    href: "tel:+123548645850",
    icon: PiPhoneLight,
    bg: "bg-[#dcf6ee]",
    color: "text-[#10b48f]",
  },
  {
    label: "Email",
    value: "info@1to1tutoronline.com",
    href: "mailto:info@1to1tutoronline.com",
    icon: FaRegEnvelope,
    bg: "bg-[#e8ebff]",
    color: "text-[#4458ee]",
  }
];

const socials = [
  { icon: FaTwitter, label: "Twitter", href: "#" },
  { icon: FaFacebookF, label: "Facebook", href: "#" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
];

const ContactSection2 = () => {
  const [isQueryModalOpen, setIsQueryModalOpen] = useState(false);
  const reduce = useReducedMotion();
  const dist = reduce ? 0 : 28;

  const card: Variants = {
    hidden: { opacity: 0, y: dist },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: EASE, staggerChildren: 0.12 },
    },
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: dist },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  const fromRight: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : 32 },
    show: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: EASE, staggerChildren: 0.12 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, x: reduce ? 0 : 20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
  };

  const pop: Variants = {
    hidden: { opacity: 0, scale: reduce ? 1 : 0.85 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: EASE } },
  };

  return (
    <section
      className="contact-area pt-[20px] pb-[60px] md:pt-[40px] md:pb-[90px] lg:pt-[40px] lg:pb-[110px]"
      aria-labelledby="contact-heading"
    >
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]!">
        <motion.div
          variants={card}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="rounded-[20px] [border:1px_solid_#dee2e6]! border-[#eef1f7] bg-white! p-12! shadow-[0_20px_60px_rgba(13,33,89,.06)] sm:p-8 md:rounded-[28px] md:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_1px_minmax(0,340px)] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_1px_360px] xl:gap-14">
            {/* ================= Left: form ================= */}
            <motion.div variants={fadeUp} className="min-w-0">
              <h3
                id="contact-heading"
                className="!m-0 !text-[26px] !font-bold !leading-[1.15] !tracking-tight text-[#1e1e1e]! sm:!text-[30px] md:!text-[34px]"
              >
                Send Us a Message
              </h3>
              <p className="!mb-0 !mt-3 !text-[15px] !leading-[1.6] !text-[#6b7595] md:!text-[16px]">
                Fill out the form below and we&apos;ll get back to you as soon as
                possible.
              </p>

              <div className="mt-8 md:mt-10">
                <ContactForm />
              </div>
            </motion.div>

            {/* ================= Divider ================= */}
            <motion.div
              variants={{
                hidden: { scaleY: reduce ? 1 : 0, opacity: 0 },
                show: {
                  scaleY: 1,
                  opacity: 1,
                  transition: { duration: 0.8, ease: EASE },
                },
              }}
              style={{ originY: 0 }}
              className="hidden bg-[#eef1f7] lg:block"
              aria-hidden
            />

            {/* ================= Right: info ================= */}
            <motion.aside
              variants={fromRight}
              className="min-w-0 border-t border-[#eef1f7] pt-[10px]! lg:border-t-0 lg:pt-0"
              aria-label="Contact information"
            >
              <h3 className="!m-0 !text-[26px] !font-bold !leading-[1.15] !tracking-tight text-[#1e1e1e]! sm:!text-[30px] md:!text-[34px]">
                Get In Touch
              </h3>
              <p className="!mb-0 !mt-3 max-w-[340px] !text-[15px] !leading-[1.6] !text-[#6b7595] md:!text-[16px]">
                You can also reach us directly through the information below.
              </p>

              <ul className="!m-0 !mt-8 grid list-none gap-6 !p-0 sm:grid-cols-2 lg:grid-cols-1 lg:gap-7">
                {infoItems.map((info) => (
                  <motion.li
                    key={info.label}
                    variants={item}
                    className="!m-0 flex items-center gap-6! !p-0"
                  >
                    <motion.span
                      {...(!reduce && { whileHover: { scale: 1.08, rotate: -4 } })}
                      transition={{ type: "spring", stiffness: 300, damping: 16 }}
                      className={`flex h-[58px]! w-[58px] shrink-0 items-center justify-center rounded-full text-[20px] md:h-[54px]! md:w-[54px]! md:text-[22px] ${info.bg} ${info.color}`}
                    >
                      <info.icon className="align-[-0.125em]!" aria-hidden="true" />
                    </motion.span>

                    <div className="min-w-0">
                      <span className="block !text-[15px] !font-bold !leading-tight !text-[#1e1e1e] md:!text-[16px]">
                        {info.label}
                      </span>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="mt-1! block break-words !text-[15px] !leading-snug !text-[#1e1e1e] transition-colors hover:!text-[#10b48f] md:!text-[17px]"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="!m-0 !mt-1 !text-[15px] !leading-snug !text-[#1e1e1e] md:!text-[17px]">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                variants={item}
                className="mt-8 border-t border-[#eef1f7] pt-7"
              >
                <span className="block !text-[15px] !font-bold !text-[#0d2159] md:!text-[16px]">
                  Follow Us
                </span>

                <motion.ul
                  variants={{ show: { transition: { staggerChildren: 0.08 } } }}
                  className="!m-0 !mt-4 flex list-none flex-wrap! gap-4! !p-0"
                >
                  {socials.map((s) => (
                    <motion.li key={s.label} variants={pop} className="!m-0 !p-0">
                      <motion.a
                        href={s.href}
                        aria-label={s.label}
                        target="_blank"
                        rel="noopener noreferrer"
                        {...(!reduce && {
                          whileHover: { y: -4 },
                          whileTap: { scale: 0.94 },
                        })}
                        className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] [border:1px_solid_#dee2e6]! border-[#e6ebf4] bg-[#f9fbfe] text-[17px] !text-[#0d2159] transition-colors duration-200 hover:border-[#10b48f] hover:!bg-[#10b48f] hover:!text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#10b48f]/25 md:h-[54px] md:w-[54px]"
                      >
                        <s.icon className="align-[-0.125em]!" aria-hidden="true" />
                      </motion.a>
                    </motion.li>
                  ))}
                </motion.ul>

                {/* Submit Your Query Button directly after social links */}
                <div className="mt-8 pt-7 border-t border-[#eef1f7]">
                  <button
                    type="button"
                    onClick={() => setIsQueryModalOpen(true)}
                    className="inline-flex! items-center! justify-center! gap-[12px]! w-full! sm:w-auto! px-[20px]! py-[12px]! sm:px-[24px]! rounded-[12px]! font-['Lexend',sans-serif]! font-bold! text-[14px]! leading-[20px]! no-underline! text-center! cursor-pointer! [outline:none]! touch-manipulation! [transition:all_0.3s_cubic-bezier(0.4,0,0.2,1)]! select-none! whitespace-nowrap! box-border! [&_svg]:text-[14px]! [&_i]:text-[14px]! [&_svg]:shrink-0! [&_i]:shrink-0! [&_svg]:[transition:transform_0.3s_ease]! [&_i]:[transition:transform_0.3s_ease]! hover:[transform:translateY(-2px)]! hover:no-underline! [&:hover_svg]:[transform:translateX(4px)]! [&:hover_i]:[transform:translateX(4px)]! active:[transform:translateY(0)]! disabled:opacity-[0.65]! disabled:cursor-not-allowed! disabled:[transform:none]! disabled:[box-shadow:none]! [&:disabled_svg]:[transform:none]! [&:disabled_i]:[transform:none]! after:hidden! [border:1px_solid_#07B79A]! bg-[#07B79A]! text-white! [box-shadow:0_10px_15px_-3px_rgba(7,183,154,0.151),0_4px_6px_-4px_rgba(7,183,154,0.25)]! hover:bg-[#059e85]! hover:[border-color:#059e85]! hover:text-white! hover:[box-shadow:0_20px_25px_-5px_rgba(7,183,154,0.19),0_8px_10px_-6px_rgba(7,183,154,0.245)]! focus-visible:[outline:3px_solid_rgba(7,183,154,0.4)]! focus-visible:[outline-offset:3px]! w-full"
                  >
                    <span>Submit Your Query</span>
                    <FaArrowRight className="align-[-0.125em]!" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </motion.aside>
          </div>
        </motion.div>
      </div>

      <SubmitQueryModal
        isOpen={isQueryModalOpen}
        onClose={() => setIsQueryModalOpen(false)}
      />
    </section>
  );
};

export default ContactSection2;