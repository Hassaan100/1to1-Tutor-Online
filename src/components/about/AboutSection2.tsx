"use client";
import Link from "next/link";
import Image from "next/image";

const AboutSection2 = () => {
  return (
    <section className="h2_about-area pt-[120px] pb-[50px]">
      <Image
        width={12}
        height={12}
        src="/assets/img/about/2/shape-5.png"
        alt="img"
        className="h2_about-top-shape"
      />
      <div className="container">
        <div className="flex flex-wrap items-center">
          <div className="w-full lg:w-1/2">
            <div className="h2_about-img mb-50">
              <div className="h2_about-inner-img">
                <Image
                  width={330}
                  height={390}
                  src="/assets/img/about/2/1.webp"
                  alt="img"
                  className="h2_inner-img"
                />
                <Image
                  width={330}
                  height={390}
                  src="/assets/img/about/2/shape-4.png"
                  alt="img"
                  className="h2_inner-img-shape"
                />
              </div>
              <div className="h2_about-inner-img2">
                <Image
                  width={330}
                  height={390}
                  src="/assets/img/about/2/2.webp"
                  alt="img"
                />
              </div>
              <div className="h2_about-rating hidden sm:block">
                <span>
                  <i className="fa-solid fa-star"></i>4.5 (3.4k Reviews)
                </span>
                <h5>Congratulations</h5>
              </div>
              <div className="h2_about-img-shape hidden sm:block">
                <Image
                  width={234}
                  height={73}
                  className="h2_about-shape-1"
                  src="/assets/img/about/2/shape-1.png"
                  alt="img"
                />
                <Image
                  width={14}
                  height={14}
                  className="h2_about-shape-2"
                  src="/assets/img/about/2/shape-2.png"
                  alt="img"
                />
                <Image
                  width={17}
                  height={16}
                  className="h2_about-shape-3"
                  src="/assets/img/about/2/shape-3.png"
                  alt="img"
                />
              </div>
            </div>
          </div>
          <div className="mb-50 w-full md:w-10/12 lg:w-1/2">
            <div className="section-area-2 mb-35">
              <span className="section-subtitle">Why choose us</span>
              <h2 className="section-title mb-20">
                Expert Online Tutors Helping{" "}
                <span>
                  Students{" "}
                  <Image
                    width={194}
                    height={10}
                    src="/assets/img/banner/2/line.png"
                    alt="img"
                  />
                </span>{" "}
                Learn, Grow & Succeed{" "}
              </h2>
              <p className="section-text">
                At <b> 1to1TutorOnline </b>, our dedicated tutors inspire
                confidence, strengthen subject knowledge, and help students
                achieve their academic goals. Every live online lesson is
                tailored to individual learning needs, ensuring engaging,
                flexible, and results-driven education for students across the
                world.
              </p>
            </div>
            <div className="h2_about-button">
              <Link href="/about" className="theme-btn theme-btn-medium">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection2;
