const values = [
  ["01", "Personal by design", "Every lesson is shaped around a student’s level, learning style, and goals."],
  ["02", "Experts who care", "Our tutors bring subject expertise, patience, and a genuine commitment to progress."],
  ["03", "Progress you can see", "Clear feedback and purposeful practice help students build lasting confidence."],
];

const AboutValues = () => (
  <section className="about-values-area pb-[120px]">
    <div className="container">
      <div className="about-values-grid">
        {values.map(([number, title, text]) => (
          <article className="about-value-card" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default AboutValues;
