export default function ConfirmedBooking({ booking, onHome }) {
  return (
    <section className="confirmation-section" aria-labelledby="confirmed-title">
      <div className="container confirmation-card">
        <p className="success-icon" aria-hidden="true">✓</p>
        <h1 id="confirmed-title">Booking confirmed</h1>
        <p>
          Thank you. Your table reservation at Little Lemon has been confirmed.
        </p>

        {booking && (
          <dl className="booking-summary" aria-label="Booking summary">
            <div>
              <dt>Date</dt>
              <dd>{booking.date}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{booking.time}</dd>
            </div>
            <div>
              <dt>Guests</dt>
              <dd>{booking.guests}</dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{booking.occasion}</dd>
            </div>
          </dl>
        )}

        <button className="secondary-button" onClick={onHome}>
          Back to home
        </button>
      </div>
    </section>
  );
}
