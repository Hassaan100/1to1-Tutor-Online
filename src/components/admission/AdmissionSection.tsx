import Link from "next/link";
import AdmissionForm from "../form/AdmissionForm";
import Image from "next/image";

const AdmissionSection = () => {
  return (
    <section className="home-admission-area pt-[115px] pb-[115px]">
      <div className="w-[90vw] m-auto">
        <div className="flex flex-wrap">
          <div className="w-full lg:w-1/2">
            <div className="home-admission-copy mb-50">
              <div className="section-area mb-35">
                <span className="section-subtitle">Start your journey</span>
                <h2 className="section-title mb-15">
                  Free Learning{" "}
                  <span className="relative inline-block">
                    Assessment
                    <Image
                      src="/assets/img/banner/2/line.png"
                      alt=""
                      width={196}
                      height={10}
                      className="absolute left-0 -bottom-2 w-full"
                    />
                  </span>{" "}
                </h2>
                {/* <h2 className="section-title mb-25">Assessment</h2> */}
                <p className="section-text">
                  Take the first step toward academic success with a free
                  learning assessment. Our expert tutors evaluate each student's
                  strengths, identify learning gaps, and create a personalised
                  one-to-one tutoring plan designed to improve confidence,
                  performance, and long-term results.
                </p>
              </div>
              <div className="home-admission-points mb-35">
                <div className="flex flex-wrap">
                  <div className="w-full sm:w-1/2">
                    <span>
                      <i className="fa-regular fa-check"></i>Personalised
                      Learning Plan
                    </span>
                  </div>
                  <div className="w-full sm:w-1/2">
                    <span>
                      <i className="fa-regular fa-check"></i>Qualified Subject
                      Specialists
                    </span>
                  </div>
                  <div className="w-full sm:w-1/2">
                    <span>
                      <i className="fa-regular fa-check"></i>Flexible Online
                      Classes
                    </span>
                  </div>
                  <div className="w-full sm:w-1/2">
                    <span>
                      <i className="fa-regular fa-check"></i>Regular progress
                      updates
                    </span>
                  </div>
                </div>
              </div>
              <div className="home-admission-button">
                <Link href="/sign-up" className="theme-btn theme-btn-medium">
                  Apply Now &nbsp;<i className="fa-light fa-arrow-up-right"></i>
                </Link>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="home-admission-form mb-50">
              <h5 className="home-admission-form-title">
                Book Your Free Assessment
              </h5>
              <AdmissionForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionSection;
