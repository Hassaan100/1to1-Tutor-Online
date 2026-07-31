"use client";

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const stories = [
  {
    quote:
      "My daughter struggled with Mathematics for months, but after joining 1to1OnlineTutor, her confidence and grades improved significantly. The tutor was patient, supportive, and always kept us updated on her progress.",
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
      "Finding a qualified online tutor was easy with 1to1OnlineTutor. The flexible class schedule fit perfectly with our family's routine, and the regular progress reports gave us complete peace of mind.",
    name: "Emily Johnson",
    role: "Parent of a High School Student | Canada",
  },
];

export default function HomeTestimonialSection() {
  return (
    <section className="home-testimonial-area pt-115 pb-120">
      <div className="container">
        <div className="home-testimonial-header">
          <div>
            <span className="section-subtitle">REVIEWS</span>
            <h2 className="section-title mb-15">Student Success Stories</h2>
            <p>
              Discover how our personalised one-to-one online tutoring has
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
          {stories.map((story) => (
            <SwiperSlide key={story.name}>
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
