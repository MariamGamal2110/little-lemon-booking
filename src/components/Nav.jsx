export default function Nav({ onHome, onBooking }) {
  return (
    <nav aria-label="Main navigation">
      <ul className="nav-list">
        <li>
          <button onClick={onHome}>Home</button>
        </li>
        <li>
          <a href="#about">About</a>
        </li>
        <li>
          <button onClick={onBooking}>Reservations</button>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </nav>
  );
}
