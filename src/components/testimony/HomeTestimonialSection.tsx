"use client";

import Image from "next/image";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const stories = [
  {
    quote:
      "My daughter struggled with Mathematics for months, but after joining 1to1TutorOnline, her confidence and grades improved significantly. The tutor was patient, supportive, and always kept us updated on her progress.",
    name: "Sarah Thompson",
    role: "Parent of a Grade 8 Student | United Kingdom",
  },
  {
    quote:
      "The lessons were interactive, well-structured, and tailored to my learning style. I achieved higher exam scores and felt much more confident in Science and English.",

    name: "Daniel Roberts",
    role: "GCSE Student | Australia",
  },
  {
    quote:
      "Finding a qualified Tutor Online was easy with 1to1TutorOnline. The flexible class schedule fit perfectly with our family's routine, and the regular progress reports gave us complete peace of mind.",
    name: "Emily Johnson",
    role: "Parent of a High School Student | Canada",
  },
  ...Array.from({ length: 17 }, (_, index) => ({
    quote: [
      "The tutor made every lesson clear and engaging. I now feel confident tackling difficult topics on my own.",
      "Our son's confidence has grown so much since starting lessons. The regular feedback has been invaluable.",
      "Flexible one-to-one lessons fit perfectly around our family schedule and delivered real progress.",
    ][index % 3],
    name: [
      "Olivia Wilson",
      "James Anderson",
      "Mia Williams",
      "Noah Taylor",
      "Sophie Brown",
    ][index % 5],
    role: "Student / Parent | Online learner",
  })),
];

export default function HomeTestimonialSection() {
  return (
    <section className="home-testimonial-area pt-[115px] pb-[120px]">
      <div className="w-[90vw] m-auto">
        <div className="home-testimonial-header">
          <div>
            <span className="section-subtitle">REVIEWS</span>
            <h2 className="section-title mb-15">
              Student{" "}
              <span className="relative inline-block  ">
                Success
                <Image
                  src="/assets/img/banner/2/line.png"
                  alt=""
                  width={196}
                  height={10}
                  className="absolute left-0 -bottom-2 w-full"
                />
              </span>{" "}
              Stories
            </h2>
            <p>
              Discover how our personalised one-to-one Tutor Onlineing has
              helped students improve their grades, build confidence, and
              achieve their academic goals.
            </p>
          </div>
          <div className="home-testimonial-arrows">
            <button
              className="home-testimonial-prev"
              aria-label="Previous testimonial"
            >
              <i className="fa-regular fa-arrow-left" />
            </button>
            <button
              className="home-testimonial-next"
              aria-label="Next testimonial"
            >
              <i className="fa-regular fa-arrow-right" />
            </button>
          </div>
        </div>
        <Swiper
          className="home-testimonial-slider"
          modules={[Navigation]}
          navigation={{
            prevEl: ".home-testimonial-prev",
            nextEl: ".home-testimonial-next",
          }}
          spaceBetween={28}
          slidesPerView={1}
          loop
          speed={700}
          breakpoints={{
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >
          {stories.map((story, index) => (
            <SwiperSlide key={`${story.name}-${index}`}>
              <article className="home-testimonial-card">
                <div className="home-testimonial-quote">&ldquo;</div>
                <p className="home-testimonial-text">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <h4>{story.name}</h4>
                <span>{story.role}</span>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
