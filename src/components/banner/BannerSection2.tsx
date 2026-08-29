import Image from "next/image";
import Link from "next/link";

const BannerSection2 = () => {
  return (
    <section className="h2_banner-area">
      <div className="h2_single-banner">
        <div className="container">
          <div className="flex flex-wrap items-center">
            <div className="w-full md:w-full lg:w-1/2">
              <div className="h2_banner-content">
                <div className="section-area-2 mb-45 ">
                  <h1 className="section-title">
                    World-Class Tutoring for{" "}
                    <span>
                      1to1 Online{" "}
                      <Image
                        width={215}
                        height={11}
                        src="/assets/img/banner/2/line.png"
                        alt="img"
                      />
                    </span>{" "}
                  </h1>
                  <p className="section-text">
                    Unlock your full academic potential with personalised
                    one-to-one Tutor Onlineing from experienced subject
                    specialists. Our live, interactive lessons help students
                    improve grades, build confidence, and achieve their learning
                    goals through flexible, engaging, and results-driven
                    education for learners around the world.
                  </p>
                </div>
                <div className="h2_banner-actions">
                  <Link href="/sign-up" className="theme-btn theme-btn-big">
                    Book Free Trial Lesson{" "}
                    <i className="fa-regular fa-arrow-right" />
                  </Link>
                  <Link
                    href="/sign-up"
                    className="theme-btn theme-btn-big2 "
                    style={{}}
                  >
                    Talk to an Advisor{" "}
                    <i className="fa-regular fa-arrow-right" />
                  </Link>
                </div>
                <div
                  className="h2_banner-review-badges mt-7 flex items-center gap-3"
                  aria-label="Customer reviews"
                >
                  <div className="h2_banner-review-badge flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <img
                      src="https://cdn.simpleicons.org/trustpilot/00B67A"
                      alt="Trustpilot"
                      className="h-8 w-8"
                    />
                    <span>
                      <span className="block text-xs font-bold text-slate-500">
                        Trustpilot
                      </span>
                      <span className="block text-sm font-bold text-slate-800">
                        Excellent <span className="text-[#00b67a]">★★★★★</span>
                      </span>
                    </span>
                  </div>
                  <div className="h2_banner-review-badge flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                    <i
                      className="fa-brands fa-google text-2xl text-[#4285f4]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-xs font-bold text-slate-500">
                        Google Reviews
                      </span>
                      <span className="block text-sm font-bold text-slate-800">
                        4.9 <span className="text-[#fbbc04]">★★★★★</span>
                      </span>
                    </span>
                  </div>
                </div>
                {/* <span className="h2_banner-content-text">
                  Have any questions ? <a href="#">Get Free Example</a>
                </span> */}
                {/* <div className="h2_banner-tutor">
                  <div className="h2_banner-tutor-img">
                    <div className="h2_banner-inner-img">
                      <Image
                        width={45}
                        height={45}
                        src="/assets/img/banner/2/tutor-1.webp"
                        alt="img"
                      />
                    </div>
                    <div className="h2_banner-inner-img">
                      <Image
                        width={45}
                        height={45}
                        src="/assets/img/banner/2/tutor-2.webp"
                        alt="img"
                      />
                    </div>
                    <div className="h2_banner-inner-img">
                      <Image
                        width={45}
                        height={45}
                        src="/assets/img/banner/2/tutor-3.webp"
                        alt="img"
                      />
                    </div>
                    <div className="h2_banner-inner-img">
                      <Image
                        width={45}
                        height={45}
                        src="/assets/img/banner/2/tutor-4.webp"
                        alt="img"
                      />
                      <span>2k+</span>
                    </div>
                  </div>
                  <div className="h2_banner-tutor-text">
                    <span>More Than</span>
                    <span>2k+ Tutors</span>
                  </div>
                </div> */}
              </div>
            </div>
            <div className="w-full md:w-full lg:w-1/2">
              <div className="h2_banner-right pl-[80px]">
                <div className="h2_banner-img">
                  <Image
                    width={550}
                    height={530}
                    src="/assets/img/banner/2/banner-bg.webp"
                    alt="img"
                    priority={true}
                  />
                </div>
                <div className="h2_banner-right-shape">
                  <Image
                    width={34}
                    height={34}
                    className="h2_banner-shape-1"
                    src="/assets/img/banner/2/shape_1.png"
                    alt="img"
                  />
                  <div className="inner-shpae-1">
                    <Image
                      width={118}
                      height={71}
                      className="h2_banner-shape-2"
                      src="/assets/img/banner/2/shape_2.png"
                      alt="img"
                    />
                  </div>
                </div>
                <div className="h2_banner-meta">
                  <div className="h2_banner-meta-info">
                    <span>Popular Course</span>
                    <h5>Start Learning Today!!</h5>
                  </div>
                  <div className="h2_banner-meta-rating">
                    <span>
                      <i className="fa-solid fa-star"></i>4.5 (3.4k Reviews)
                    </span>
                    <h5>Congratulations</h5>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection2;
