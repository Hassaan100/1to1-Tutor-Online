"use client";

import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const stories = [
  {
    quote:
      "The personalised lessons gave our daughter the confidence to approach every maths problem with a clear plan. Her progress has been wonderful.",
    name: "Ayesha Khan",
    role: "Parent of a Year 8 student",
  },
  {
    quote:
      "My tutor makes every lesson engaging and easy to follow. I now feel prepared for my exams and much more confident in class.",
    name: "Sophia Johnson",
    role: "GCSE student",
  },
  {
    quote:
      "The flexible online classes fit perfectly around our schedule, and the regular feedback has helped our son build excellent study habits.",
    name: "James Thompson",
    role: "Parent of a secondary student",
  },
  {
    quote:
      "The focused revision plan helped me understand the topics I struggled with and turn them into my strongest areas before exam day.",
    name: "Hamza Ahmed",
    role: "A-Level student",
  },
  {
    quote:
      "Our tutor quickly understood how our child learns best and created lessons that were both supportive and challenging.",
    name: "Emily Carter",
    role: "Parent of a primary student",
  },
];

export default function HomeTestimonialSection() {
  return (
    <section className="home-testimonial-area pt-115 pb-120">
      <div className="container">
        <div className="home-testimonial-header">
          <div>
            <span className="section-subtitle">Student Reviews</span>
            <h2 className="section-title mb-15">Client Success Stories</h2>
            <p>
              Don&apos;t just take our word for it. Here&apos;s what our
              students and families say about learning with us.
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
