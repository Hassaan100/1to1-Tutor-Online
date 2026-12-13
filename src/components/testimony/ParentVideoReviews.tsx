"use client";

import { PiArrowLeftBold, PiArrowRightBold } from "react-icons/pi";
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { motion } from "framer-motion";

const videos = [
  {
    id: 1,
    url: "https://www.youtube.com/embed/tgbNymZ7vqY", // Replace with actual YouTube link
  },
  {
    id: 2,
    url: "https://www.youtube.com/embed/tgbNymZ7vqY", // Replace with actual YouTube link
  },
  {
    id: 3,
    url: "https://www.youtube.com/embed/tgbNymZ7vqY", // Replace with actual YouTube link
  },
  {
    id: 4,
    url: "https://www.youtube.com/embed/tgbNymZ7vqY", // Replace with actual YouTube link
  },
];

const ParentVideoReviews = () => {
  return (
    <section className="bg-white! py-10! relative overflow-hidden! px-2!">
      <div className="w-full mx-auto! max-w-full! px-[50px]! max-[1200px]:px-[20px]! max-[768px]:px-[10px]! max-w-[1250px] ] sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2! lg:gap-8 mb-8 lg:mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center gap-2! rounded-full bg-[#108E85]/10 px-6! py-2! mb-6! w-fit!"
            >
              <span className="h-2 w-2 rounded-full bg-[#108E85]" />
              <span className="text-sm font-bold uppercase! tracking-wider text-[#108E85]">
                Parent Stories
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[36px]  sm:text-[44px] lg:text-[50px] font-bold text-[var(--clr-theme-primary)] ff-heading leading-[1.15]"
            >
              Hear directly from{" "}
              <span className="text-[var(--clr-theme-secondary)] font-bold! font-[DM Sans]!">
                Parents
              </span>
            </motion.h2>
          </div>

          {/* Custom Navigation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex gap-6!"
          >
            <button className="video-prev flex items-center justify-center w-12 h-12 rounded-full border-2 border-slate-200 bg-[var(--clr-theme-secondary)] text-white! hover:border-[var(--clr-theme-secondary)] hover:text-white transition-all duration-300 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!">
              <PiArrowLeftBold className="text-lg align-[-0.125em]!" aria-hidden="true" />
            </button>
            <button className="video-next flex items-center justify-center w-12 h-12 rounded-full border-2 border-slate-200 bg-[var(--clr-theme-secondary)] text-white! hover:bg-[var(--clr-theme-secondary)] hover:border-[var(--clr-theme-secondary)] hover:text-white transition-all duration-300 [box-shadow:0_.125rem_.25rem_rgba(0,0,0,.075)]!">
              <PiArrowRightBold className="text-lg align-[-0.125em]!" aria-hidden="true" />
            </button>
          </motion.div>
        </div>

        {/* Video Slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Swiper
            modules={[Navigation, Pagination]}
            navigation={{
              prevEl: ".video-prev",
              nextEl: ".video-next",
            }}
            pagination={{ clickable: true, el: ".video-pagination" }}
            spaceBetween={30}
            slidesPerView={1}
            loop={true}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className=""
          >
            {videos.map((video) => (
              <SwiperSlide key={video.id} className="h-auto!">
                <div className="w-full aspect-video overflow-hidden! [border:1px_solid_#dee2e6]! border-slate-200 bg-white! ">
                  <iframe
                    className="w-full h-full"
                    src={video.url}
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* <div className="video-pagination flex justify-center gap-2 mt-6"></div> */}
        </motion.div>
      </div>
    </section>
  );
};

export default ParentVideoReviews;
