export default function About() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <p className="eyebrow">About us</p>
          <h2 id="about-title">A warm place for family, friends and great food.</h2>
          <p>
            Little Lemon brings bright flavors, welcoming service and a relaxed
            atmosphere to every table. Book a reservation online and we will prepare
            the best available table for your visit.
          </p>
        </div>

        <div className="feature-list" aria-label="Restaurant highlights">
          <article>
            <h3>Fresh ingredients</h3>
            <p>Seasonal produce and classic Mediterranean recipes.</p>
          </article>
          <article>
            <h3>Easy booking</h3>
            <p>Choose a date, time, guests and occasion in a few seconds.</p>
          </article>
          <article>
            <h3>Accessible design</h3>
            <p>Clear labels, helpful errors and mobile-friendly layout.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
