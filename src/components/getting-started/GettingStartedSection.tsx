const steps = [
  {
    icon: "fa-headset",
    title: "BOOK FREE LESSON",
    description:
      "Book a free assessment lesson with our expert tutor by filling out the form.",
  },
  {
    icon: "fa-glasses",
    title: "SET YOUR GOAL",
    description:
      "Next, you can set your study plan and define your goal. We will help you achieve.",
  },
  {
    icon: "fa-graduation-cap",
    title: "START LEARNING!",
    description:
      "Get a Lesson at the time of your choice or reschedule. With practice & material.",
  },
];

const GettingStartedSection = () => {
  return (
    <section className="getting-started-section">
      <div className="container">
        <div className="getting-started-heading">
          <h2>Getting Started is as Simple as 123</h2>
          <p>
            Everything is simple and seamless with the best online Private
            Tutoring platform. Enjoy effortless access to expert tutors,
            flexible lessons, and a smooth learning experience.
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
          <a href="/contact" className="getting-started-button theme-btn theme-btn-medium">
            Book Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default GettingStartedSection;
