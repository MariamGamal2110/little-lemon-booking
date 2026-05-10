import Nav from "./Nav.jsx";

export default function Header({ onHome, onBooking }) {
  return (
    <header className="site-header">
      <div className="container header-content">
        <button className="logo-button" onClick={onHome} aria-label="Little Lemon home">
          <span className="logo-mark" aria-hidden="true">LL</span>
          <span className="logo-text">Little Lemon</span>
        </button>

        <Nav onHome={onHome} onBooking={onBooking} />
      </div>
    </header>
  );
}
