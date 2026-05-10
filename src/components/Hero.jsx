export default function Hero({ onBooking }) {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Fresh Mediterranean dining</p>
          <h1 id="hero-title">Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            We are a family owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist.
          </p>
          <button className="primary-button" onClick={onBooking}>
            Reserve a Table
          </button>
        </div>

        <div className="hero-card" aria-label="Featured restaurant dish">
          <div className="dish-illustration" aria-hidden="true">🍋</div>
          <h3>Today&apos;s Special</h3>
          <p>Greek salad, bruschetta, lemon dessert and seasonal favorites.</p>
        </div>
      </div>
    </section>
  );
}
