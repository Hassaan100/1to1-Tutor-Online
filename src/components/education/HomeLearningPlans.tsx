import Image from "next/image";
import Link from "next/link";
const plans = [
  {
    eyebrow: "For teachers, students, and families",
    text: "Get the support, resources, and expert guidance needed to make learning clearer, more engaging, and more effective.",
    points: [
      "Expert one-to-one tutoring",
      "Practice built around mastery",
      "Flexible lessons for busy families",
      "Progress tracking and regular feedback",
      "Support across core subjects",
    ],
    action: "Start learning",
    href: "/sign-up",
  },
  {
    eyebrow: "For partner schools & learning communities",
    text: "Give your school community access to trusted tutors, structured programmes, and the tools needed to help every student progress.",
    points: [
      "Consistent support across classrooms",
      "Subject specialists for every level",
      "Secure and flexible learning plans",
      "Dedicated onboarding and guidance",
      "Clear progress insights for educators",
    ],
    action: "Explore partnerships",
    href: "/contact",
  },
];
export default function HomeLearningPlans() {
  return (
    <section className="home-learning-area pt-[115px] pb-[120px]">
      <div className="w-[90vw] m-auto">
        <div className="home-learning-heading">
          <span className="section-subtitle">Learn with confidence</span>

          <h2 className="section-title mb-15">
            More support for every learning
            <span className="relative inline-block  ">
              journey
              <Image
                src="/assets/img/banner/2/line.png"
                alt=""
                width={196}
                height={10}
                className="absolute left-0 -bottom-2 w-full"
              />
            </span>{" "}
          </h2>
          <p>
            Whether you are learning at home or supporting a whole school, our
            programmes are designed to help students move forward.
          </p>
        </div>
        <div className="home-learning-grid">
          {plans.map((plan, index) => (
            <article
              className={`home-learning-card ${index === 1 ? "is-accent" : ""}`}
              key={plan.eyebrow}
            >
              <h3>{plan.eyebrow}</h3>
              <p className="home-learning-card-text">{plan.text}</p>
              <ul>
                {plan.points.map((point) => (
                  <li key={point}>
                    <i className="fa-solid fa-check" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.href}
                className={`theme-btn ${index === 1 ? "" : "theme-btn-border"}`}
              >
                {plan.action}
                <i className="fa-regular fa-arrow-right" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
