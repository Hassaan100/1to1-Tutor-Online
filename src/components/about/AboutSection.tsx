import Image from "next/image";
import Link from "next/link";

const AboutSection = () => {
  return (
    <section className="about-area pt-[140px] pb-[90px]">
      <div className="container">
        <div className="flex flex-wrap items-center">
          <div className="w-full lg:w-1/2">
            <div className="about-img mb-50">
              <Image
                width={590}
                height={554}
                src="/assets/img/about/1/1.webp"
                alt="img"
              />
              <div className="about-img-meta">
                <span>
                  <i className="fa-solid fa-star"></i>4.5 (3.4k Reviews)
                </span>
                <h5>Congratulations</h5>
              </div>
            </div>
          </div>
          <div className="w-full md:w-10/12 lg:w-1/2">
            <div className="about-content mb-50">
              <div className="section-area mb-20">
                <span className="section-subtitle">About our support</span>
                <h2 className="section-title mb-15">
                  Helping every learner move forward with confidence
                </h2>
                <p className="section-text">
                  1to1TutorOnline connects students with experienced online
                  tutors for focused, live lessons built around the way they
                  learn best. We combine expert teaching, thoughtful guidance,
                  and flexible scheduling to make high-quality education more
                  personal and accessible.
                </p>
              </div>
              <div className="about-content-list">
                <ul>
                  <li>
                    Personalised lessons shaped around each student’s goals
                  </li>
                  <li>
                    Experienced tutors who explain clearly and encourage
                    progress
                  </li>
                  <li>
                    Flexible one-to-one learning from anywhere in the world
                  </li>
                </ul>
              </div>
              <div className="about-content-button">
                <Link
                  href="/about"
                  className="btn-primary"
                >
                  <span>Join Us Now</span>
                  <i className="fa-solid fa-arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
