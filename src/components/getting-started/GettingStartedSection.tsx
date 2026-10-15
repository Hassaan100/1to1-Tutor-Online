import Image from "next/image";

const steps = [
  {
    icon: "fa-headset",
    title: "BOOK A FREE TRIAL",
    description:
      "Schedule your complimentary trial lesson and meet an experienced tutor who will understand your learning needs and answer your questions.",
  },
  {
    icon: "fa-glasses",
    title: "SET YOUR LEARNING GOALS",
    description:
      "Work with your tutor to create a personalised learning plan based on your academic level, strengths, and future goals.",
  },
  {
    icon: "fa-graduation-cap",
    title: "START LEARNING",
    description:
      "Join engaging live online lessons, receive continuous feedback, and build the confidence to achieve better grades and long-term success.",
  },
];

const GettingStartedSection = () => {
  return (
    <section className="">
      <div className="w-[90vw] m-auto">
        <div className="getting-started-heading section-area-2">
          <span className="section-subtitle">Your next steps</span>
          <h2 className="section-title mb-15">
            Getting{" "}
            <span className="relative inline-block">
              Started
              <Image
                src="/assets/img/banner/2/line.png"
                alt=""
                width={196}
                height={10}
                className="absolute left-0 -bottom-2 w-full"
              />
            </span>{" "}
            is Easy
          </h2>

          <p className="section-text">
            Start your learning journey in three simple steps. Book a free
            trial, share your academic goals, and begin personalised one-to-one
            Tutor Onlineing with expert teachers who help you succeed.
          </p>
        </div>
        <div className="getting-started-steps">
          <svg
            className="getting-started-path"
            viewBox="0 0 1000 145"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M70 74 C145 140 190 5 270 74 S395 140 470 74 S595 5 670 74 S795 140 875 74" />
          </svg>
          {steps.map((step, index) => (
            <article className="getting-started-step" key={step.title}>
              <div className="getting-started-icon">
                <i className={`fa-light ${step.icon}`} aria-hidden="true" />
                <span>{index + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>

        <div className="getting-started-action">
          <a
            href="/contact"
            className="btn-secondary"
          >
            <span>Book Your Free Trial</span>
            <i className="fa-solid fa-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default GettingStartedSection;
