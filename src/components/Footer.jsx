export default function Footer({ onHome, onBooking }) {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div>
          <span className="footer-logo">Little Lemon</span>
          <p>Fresh Mediterranean food served daily in Chicago.</p>
        </div>

        <div>
          <h2>Navigation</h2>
          <ul>
            <li>
              <button onClick={onHome}>Home</button>
            </li>
            <li>
              <button onClick={onBooking}>Reservations</button>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
          </ul>
        </div>

        <address>
          <h2>Contact</h2>
          123 Lemon Street<br />
          Chicago, IL<br />
          <a href="tel:+13125550124">+1 312 555 0124</a>
        </address>
      </div>
    </footer>
  );
}
