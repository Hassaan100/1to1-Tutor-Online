import Image from "next/image";
import Link from "next/link";

const AboutSection = () => {
  return (
    <section className="about-area pt-140 pb-90">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-xl-6 col-lg-6">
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
          <div className="col-xl-6 col-lg-6 col-md-10">
            <div className="about-content mb-50">
              <div className="section-area mb-20">
                <h2 className="section-title mb-15">
                  Helping every learner move forward with confidence
                </h2>
                <p className="section-text">
                  1to1OnlineTutor connects students with experienced online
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
                  className="theme-btn about-btn theme-btn-medium"
                >
                  Join Us Now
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
